# HTS Navigator prototype

The app is in [`prototype/`](prototype/README.md). Run it from that directory:

```powershell
cd prototype
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python server.py
```

Open <http://localhost:8000>. The prediction service needs the committed CatBoost deployment model, frozen preprocessor, and probability calibrator. The repository contains only the artifacts needed for runtime; the full attached job package is not needed to run the app. The deployment model is stored with lossless gzip compression.

The four score bands are exploratory: Low `<0.0175`, Medium `0.0175–<0.0292`, High `0.0292–<0.0470`, Highest `≥0.0470`. They describe calibrated scores for the **recorded HIV test result** target, not a diagnosis or a validated estimate of future acquisition. The app presents testing and support information regardless of band. See the [app README](prototype/README.md) for model and content limitations.

Run the included tests from `prototype/` with `python -m unittest discover -s tests -v`.

