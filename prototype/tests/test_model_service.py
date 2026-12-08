import json
import unittest
from pathlib import Path

import numpy as np
import pandas as pd

from model_service import ModelService, _band_for_probability


PROJECT_ROOT = Path(__file__).resolve().parents[1]


class RiskBandBoundaryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        configured = json.loads(
            (PROJECT_ROOT / "exploratory_thresholds.json").read_text()
        )["thresholds"]
        cls.thresholds = {
            "medium": configured["T1"],
            "high": configured["T2"],
            "highest": configured["T3"],
        }

    def test_configured_threshold_edges(self):
        cases = (
            (0.017499, "Low"), (0.0175, "Medium"),
            (0.029199, "Medium"), (0.0292, "High"),
            (0.046999, "High"), (0.047, "Highest"),
        )
        for score, expected in cases:
            with self.subTest(score=score):
                self.assertEqual(_band_for_probability(score, self.thresholds), expected)


class ScreeningInputTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.service = ModelService(PROJECT_ROOT / "model_package")

    def test_invalid_months_are_rejected(self):
        for value in ("NaN", "Infinity", "-Infinity", -1, True):
            with self.subTest(value=value), self.assertRaises(ValueError):
                self.service.validate({"MonthsSinceLastTest": value})

    def test_blank_months_are_unknown_and_zero_is_valid(self):
        with self.assertRaisesRegex(ValueError, "Answer at least one"):
            self.service.validate({"MonthsSinceLastTest": ""})
        self.assertEqual(
            self.service.validate({"MonthsSinceLastTest": 0, "Sex": "F"})["MonthsSinceLastTest"],
            0,
        )

    def test_new_job_scores_when_sex_is_skipped(self):
        self.assertTrue(self.service.health()["ready"], self.service.health()["load_error"])
        self.assertEqual(
            self.service.health()["job_id"], "job_1796722320_01f01304a60e3e41"
        )
        self.assertIn("Sex___missing__", self.service.model.feature_names_)
        result = self.service.predict({"AgeCategory": "25+", "Sex": "__missing__"})
        self.assertTrue(np.isfinite(result["model_score"]))
        self.assertEqual(result["answered_feature_count"], 1)


class PredictionResponseTests(unittest.TestCase):
    def test_score_and_band_use_one_calibrated_output(self):
        class FixedPreprocessor:
            def transform(self, frame):
                return pd.DataFrame(0.0, index=frame.index, columns=["a", "b"])

        class FixedProbability:
            feature_names_ = ["a", "b"]

            def predict_proba(self, _):
                return np.array([[0.9708, 0.0292]])

        service = ModelService(PROJECT_ROOT / "model_package")
        service.preprocessor = FixedPreprocessor()
        service.model = FixedProbability()
        service.calibrator = FixedProbability()
        service.load_error = None

        result = service.predict({
            "AgeCategory": "25+", "Sex": "F", "recent_possible_exposure": "Yes"
        })
        self.assertEqual(result["risk_band"], "High")
        self.assertAlmostEqual(result["model_score"], 2.92)
        self.assertEqual(result["model_score_scale"], 100)
        self.assertEqual(result["score_group_cutoffs"], [1.75, 2.92, 4.7])
        self.assertEqual(result["answered_feature_count"], 2)
        self.assertEqual(result["feature_count"], 10)
        self.assertEqual(result["safety_action_codes"], ["recent_possible_exposure"])

    def test_reordered_preprocessor_columns_are_rejected(self):
        class ReorderedPreprocessor:
            def transform(self, frame):
                return pd.DataFrame(0.0, index=frame.index, columns=["b", "a"])

        class ExpectedFeatures:
            feature_names_ = ["a", "b"]

        service = ModelService(PROJECT_ROOT / "model_package")
        service.preprocessor = ReorderedPreprocessor()
        service.model = ExpectedFeatures()
        service.load_error = None
        with self.assertRaisesRegex(RuntimeError, "feature order"):
            service.predict({"Sex": "F"})


if __name__ == "__main__":
    unittest.main()
