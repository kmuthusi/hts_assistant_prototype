# HTS Navigator prototype

This mobile-friendly app offers draft English and Kiswahili FAQs, optional model information, support guidance, map searches, anonymous FAQ feedback, and a PWA shell. Clinical content, translations, model use, and facility results require review before public deployment.

## Run

```powershell
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe server.py
```

Open <http://localhost:8000>. Set `PORT` if 8000 is unavailable. The FAQ, support questions, and service search work without model artifacts. To enable the optional score, install the authorized saved model package under `model_package/`; the artifacts are not included in this public repository. `GET /api/health` reports whether the model is ready.

The score and Low, Medium, High, and Highest groups are exploratory. They are not an HIV test result or a validated estimate of an individual's status or future risk. The service checks the package's positive-class and feature-order contracts before scoring, and declines to score an unanswered Sex field that the saved model cannot represent faithfully. Support guidance is available even if scoring is unavailable.

FAQ searches stay in the browser. Optional feedback sends a FAQ ID and helpful/not-helpful vote; counts stay in server memory. Model answers are sent to the server for scoring and are not persisted by this app. An online host may keep separate request logs.

Run `python -m unittest discover -s tests -v` for model-service checks. When Node.js is available, run `node tests/faq-router.test.js` for FAQ routing checks.
