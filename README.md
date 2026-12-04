# HTS Navigator prototype

The app is in [`prototype/`](prototype/README.md). Run it from that directory:

```powershell
cd prototype
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python server.py
```

Open <http://localhost:8000>. The prediction service needs the attached job package extracted into `prototype/model_package/`. The source repository omits serialized model artifacts. Without them, the information sections still run and the prediction endpoint returns HTTP 503. To enable prediction, extract `job_1796299383_d587a6db3494b56e_job_package.zip` so that `prototype/model_package/model/deployment/catboost.joblib`, `prototype/model_package/model/preprocessor.joblib`, and `prototype/model_package/model/probability_calibrator.joblib` exist.

The four score bands are exploratory: Low `<0.0175`, Medium `0.0175–<0.0292`, High `0.0292–<0.0470`, Highest `≥0.0470`. They describe calibrated scores for the **recorded HIV test result** target, not a diagnosis or a validated estimate of future acquisition. The app presents testing and support information regardless of band. See the [app README](prototype/README.md) for model and content limitations.

Run the included tests from `prototype/` with `python -m unittest discover -s tests -v`.
