from __future__ import annotations

import hashlib
import json
import math
from pathlib import Path
from typing import Any

import joblib
import pandas as pd


def _band_for_probability(probability: float, thresholds: dict[str, float]) -> str:
    if probability < thresholds["medium"]:
        return "Low"
    if probability < thresholds["high"]:
        return "Medium"
    if probability < thresholds["highest"]:
        return "High"
    return "Highest"


class ModelService:
    """Loads and scores the supplied CatBoost deployment package."""

    def __init__(self, package_dir: str | Path):
        self.root = Path(package_dir)
        self.model_dir = self.root / "model"
        self.features = self._json("feature_columns.json")
        self.categories = self._json("categorical_features.json")
        positive_class = self._json("positive_class.json")
        self.positive_index = int(positive_class["index"])
        if positive_class["label"] != "Positive" or self.positive_index != 1:
            raise ValueError("Unexpected positive-class contract")
        deployment_contract = self._json("deployment/deployment_conformance.json")
        if (
            deployment_contract["status"] != "passed"
            or deployment_contract["artifact_path"] != "model/deployment/catboost.joblib"
            or deployment_contract["feature_count"] != len(self.features)
        ):
            raise ValueError("Unexpected deployment model contract")
        band_config = json.loads(
            Path(__file__).with_name("exploratory_thresholds.json").read_text()
        )
        thresholds = band_config["thresholds"]
        self.band_thresholds = {
            "medium": float(thresholds["T1"]),
            "high": float(thresholds["T2"]),
            "highest": float(thresholds["T3"]),
        }
        self.band_source = band_config["source"]
        provenance = self._json("package_provenance.json")
        if provenance["artifact_version"] != deployment_contract["artifact_version"]:
            raise ValueError("Model package version does not match deployment contract")
        expected_artifacts = {
            "deployment/catboost.joblib",
            "preprocessor.joblib",
            "probability_calibrator.joblib",
        }
        if set(provenance["sha256"]) != expected_artifacts:
            raise ValueError("Model package provenance is incomplete")
        self.job_id = provenance["job_id"]
        self.version = f"{deployment_contract['artifact_version']} / {self.job_id}"
        self.guideline_version = "pending_official_source_review"
        self.model = None
        self.preprocessor = None
        self.calibrator = None
        self.load_error = None
        try:
            for name, expected in provenance["sha256"].items():
                if hashlib.sha256((self.model_dir / name).read_bytes()).hexdigest() != expected:
                    raise RuntimeError(f"Model package artifact checksum mismatch: {name}")
            self.model = joblib.load(self.model_dir / "deployment" / "catboost.joblib")
            self.preprocessor = joblib.load(self.model_dir / "preprocessor.joblib")
            self.calibrator = joblib.load(self.model_dir / "probability_calibrator.joblib")
            if list(self.model.classes_) != [0, 1]:
                raise RuntimeError("Unexpected model class order")
            if not self.model.feature_names_:
                raise RuntimeError("Deployment model has no feature names")
        except Exception as exc:
            self.load_error = f"{type(exc).__name__}: {exc}"

    def _json(self, name: str):
        return json.loads((self.model_dir / name).read_text())

    def health(self) -> dict[str, Any]:
        return {
            "ready": self.load_error is None and self.model is not None and self.preprocessor is not None and self.calibrator is not None,
            "model": "catboost",
            "model_version": self.version,
            "job_id": self.job_id,
            "guideline_version": self.guideline_version,
            "feature_count": len(self.features),
            "load_error": self.load_error,
        }

    def validate(self, payload: dict[str, Any]) -> dict[str, Any]:
        values = {}
        for feature in self.features:
            value = payload.get(feature)
            if feature == "MonthsSinceLastTest":
                if value is None or value == "":
                    value = float("nan")
                else:
                    if isinstance(value, bool):
                        raise ValueError("MonthsSinceLastTest must be numeric or blank")
                    try:
                        value = float(value)
                    except (TypeError, ValueError, OverflowError):
                        raise ValueError("MonthsSinceLastTest must be numeric or blank")
                    if not math.isfinite(value) or value < 0:
                        raise ValueError("MonthsSinceLastTest must be a finite non-negative number")
            else:
                if value is None or value == "":
                    value = "__missing__"
                if (
                    feature in self.categories
                    and value not in self.categories[feature]
                ):
                    raise ValueError(f"Invalid value for {feature}")
            values[feature] = value
        if not any(
            not pd.isna(value) and value != "__missing__"
            for value in values.values()
        ):
            raise ValueError("Answer at least one screening question to receive an estimate")
        return values

    def predict(self, payload: dict[str, Any]) -> dict[str, Any]:
        safety = {
            "recent_possible_exposure": payload.get("recent_possible_exposure") == "Yes",
            "reactive_hiv_test": payload.get("reactive_hiv_test") == "Yes",
            "inconclusive_hiv_test": payload.get("inconclusive_hiv_test") == "Yes",
            "sexual_assault_or_gbv": payload.get("sexual_assault_or_gbv") == "Yes",
        }
        values = self.validate(payload)
        if self.load_error:
            raise RuntimeError("Model runtime is not ready: " + self.load_error)
        frame = pd.DataFrame([values], columns=self.features)
        transformed = self.preprocessor.transform(frame)
        if list(transformed.columns) != list(self.model.feature_names_):
            raise RuntimeError("Preprocessor output does not match the model feature order")
        raw = self.model.predict_proba(transformed)[:, self.positive_index]
        calibrated = self.calibrator.predict_proba(raw)[:, 1]
        probability = float(calibrated[0])
        if not math.isfinite(probability) or not 0 <= probability <= 1:
            raise RuntimeError("Model returned an invalid calibrated probability")
        band = _band_for_probability(probability, self.band_thresholds)
        answered_count = sum(
            not pd.isna(value) and value != "__missing__"
            for value in values.values()
        )
        safety_actions = []
        if safety["recent_possible_exposure"]:
            safety_actions.append(
                "If a possible exposure was within the past 72 hours, contact a health professional as soon as you can to ask whether PEP may be right for you. PEP works best when started promptly."
            )
        if safety["reactive_hiv_test"]:
            safety_actions.append(
                "A reactive result needs follow-up testing; it does not by itself confirm HIV. A trained provider can explain the next steps."
            )
        if safety["inconclusive_hiv_test"]:
            safety_actions.append(
                "An inconclusive result does not give a clear answer. A health professional can explain the result and arrange the recommended follow-up test."
            )
        if safety["sexual_assault_or_gbv"]:
            safety_actions.append(
                "You can ask a health professional or local support service about care and support options. You can decide what support feels right for you."
            )
        return {
            "risk_band": band,
            "model_score": probability * 100,
            "model_score_scale": 100,
            "score_group_cutoffs": [
                round(self.band_thresholds["medium"] * 100, 2),
                round(self.band_thresholds["high"] * 100, 2),
                round(self.band_thresholds["highest"] * 100, 2),
            ],
            "answered_feature_count": answered_count,
            "feature_count": len(self.features),
            "risk_band_status": "exploratory_not_clinically_validated",
            "risk_band_method": self.band_source,
            "prediction_target": "positive_recorded_test_result",
            "universal_guidance": "HIV testing is available to anyone who wants to know their status, whatever this estimate says.",
            "safety_actions": safety_actions,
            "safety_action_codes": [
                key for key, selected in safety.items() if selected
            ],
            "model_version": self.version,
            "guideline_version": self.guideline_version,
            "message": "This experimental category reflects patterns associated with recorded test results in the model's training data. It is not a diagnostic result or a validated estimate of future HIV acquisition.",
        }
