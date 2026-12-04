"""Apply the frozen sigmoid calibrator to model probabilities."""

class FrozenBinaryCalibrator:
    def predict_proba(self, probabilities):
        import numpy as np
        p = np.asarray(probabilities, dtype=float).reshape(-1)
        p = np.clip(p, 1e-12, 1.0 - 1e-12)
        log_odds = np.log(p) - np.log1p(-p)
        z = self.coefficient * log_odds + self.intercept
        calibrated = 1.0 / (1.0 + np.exp(-z))
        return np.column_stack([1.0 - calibrated, calibrated])

    def transform(self, probabilities):
        return self.predict_proba(probabilities)[:, 1]
