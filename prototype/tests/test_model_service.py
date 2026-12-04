import json
import unittest
from pathlib import Path

import joblib
import numpy as np

from model_service import ModelService, _band_for_probability


PROJECT_ROOT = Path(__file__).resolve().parents[1]


class RiskBandBoundaryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        config_path = PROJECT_ROOT / "exploratory_thresholds.json"
        configured = json.loads(config_path.read_text())["thresholds"]
        cls.thresholds = {
            "medium": configured["T1"],
            "high": configured["T2"],
            "highest": configured["T3"],
        }

    def test_configured_threshold_edges(self):
        cases = (
            (0.017499, "Low"),
            (0.0175, "Medium"),
            (0.029199, "Medium"),
            (0.0292, "High"),
            (0.030, "High"),
            (0.031, "High"),
            (0.046999, "High"),
            (0.047, "Highest"),
        )
        for score, expected in cases:
            with self.subTest(score=score):
                self.assertEqual(_band_for_probability(score, self.thresholds), expected)


class ScreeningInputTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.service = ModelService(PROJECT_ROOT / "model_package")

    def test_non_finite_and_negative_months_are_rejected(self):
        for value in ("NaN", "Infinity", "-Infinity", -1, True):
            with self.subTest(value=value), self.assertRaises(ValueError):
                self.service.validate({"MonthsSinceLastTest": value})

    def test_blank_months_are_unknown_and_zero_is_valid(self):
        with self.assertRaisesRegex(ValueError, "Answer at least one"):
            self.service.validate({"MonthsSinceLastTest": ""})
        self.assertEqual(
            self.service.validate({"MonthsSinceLastTest": 0})["MonthsSinceLastTest"],
            0,
        )


class PredictionResponseTests(unittest.TestCase):
    def test_score_and_band_use_the_same_calibrated_probability(self):
        class IdentityPreprocessor:
            def transform(self, frame):
                return frame

        class FixedProbability:
            def predict_proba(self, _):
                return np.array([[0.9708, 0.0292]])

        service = ModelService(PROJECT_ROOT / "model_package")
        service.preprocessor = IdentityPreprocessor()
        service.model = FixedProbability()
        service.calibrator = FixedProbability()
        service.load_error = None

        result = service.predict({
            "AgeCategory": "25+",
            "Sex": "F",
            "recent_possible_exposure": "Yes",
        })

        self.assertEqual(result["risk_band"], "High")
        self.assertAlmostEqual(result["model_score"], 2.92)
        self.assertEqual(result["model_score_scale"], 100)
        self.assertEqual(result["answered_feature_count"], 2)
        self.assertEqual(result["feature_count"], 10)
        self.assertEqual(result["safety_action_codes"], ["recent_possible_exposure"])
        self.assertNotIn("positive_class_probability", result)


class ProbabilityCalibratorTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        if not (PROJECT_ROOT / "model_package" / "model" / "probability_calibrator.joblib").exists():
            raise unittest.SkipTest("Install the attached job package to run calibration tests")

    def test_calibration_matches_saved_locked_test_probabilities(self):
        model_dir = PROJECT_ROOT / "model_package" / "model"
        calibrator = joblib.load(model_dir / "probability_calibrator.joblib")
        # Frozen examples from the attached package's locked-test predictions.
        raw_predictions = [0.0505196704029209, 0.08232365086248182,
                           0.013220504039463055, 0.032216140836219286,
                           0.025390653319562164]
        saved_predictions = [0.05148245651063175, 0.08978894484159722,
                             0.01108512188350716, 0.03076720652845804,
                             0.023421522251617668]
        calibrated = calibrator.predict_proba(raw_predictions)[:, 1]
        max_error = max(
            abs(float(actual) - float(expected))
            for actual, expected in zip(calibrated, saved_predictions)
        )
        self.assertLess(max_error, 1e-10)

    def test_low_model_probabilities_remain_low_after_calibration(self):
        calibrator = joblib.load(
            PROJECT_ROOT / "model_package" / "model" / "probability_calibrator.joblib"
        )
        calibrated = calibrator.predict_proba([0.03, 0.04])[:, 1]

        self.assertGreater(calibrated[0], 0.02)
        self.assertLess(calibrated[0], 0.05)
        self.assertGreater(calibrated[1], calibrated[0])
        self.assertLess(calibrated[1], 0.05)

    def test_extreme_probabilities_are_clipped_to_finite_values(self):
        calibrator = joblib.load(
            PROJECT_ROOT / "model_package" / "model" / "probability_calibrator.joblib"
        )
        calibrated = calibrator.predict_proba([0.0, 1.0])[:, 1]

        self.assertTrue(all(0.0 < probability < 1.0 for probability in calibrated))


if __name__ == "__main__":
    unittest.main()
