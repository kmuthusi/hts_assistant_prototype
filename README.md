# HTS Navigator

A bilingual prototype for HIV testing questions, optional model information, and service searches. The app is in [`prototype/`](prototype/README.md).

```powershell
cd prototype
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe server.py
```

Open <http://localhost:8000>. FAQ and support information remain available when the optional prediction service is unavailable. The serialized model artifacts are supplied separately and are not in this public repository.

Run the Python tests from `prototype/` with `.venv\Scripts\python.exe -m unittest discover -s tests -v`.
