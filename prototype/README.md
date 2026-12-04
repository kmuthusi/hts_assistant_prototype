# HTS Navigator prototype

This mobile-responsive prototype provides bilingual English/Kiswahili draft FAQs, an optional experimental model estimate, safety guidance, county/town map searches, anonymous FAQ feedback, and an installable PWA shell. The FAQ and Kiswahili content are drafts, not yet checked against the Kenya 2026 Integrated Guidelines. Map searches are not a verified facility directory.

The server exposes:

- `GET /api/health`
- `GET /api/analytics/feedback-summary` (aggregate in-memory counts)
- `POST /api/v1/predict-risk`
- `POST /api/feedback` (FAQ ID and helpful/not-helpful vote only)
- the mobile-first app at `/`

## Run

```bash
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
python server.py
```

Open `http://localhost:8000`.

FAQ searches are matched locally against the six curated questions. The router requires a distinguishing topic match and returns the draft no-match message for broad or ambiguous questions, including “what is HIV?” because this draft has no general HIV overview answer. Run its routing checks with `node tests/faq-router.test.js` when Node.js is available.

If port 8000 is unavailable or blocked, set `PORT` before starting the server, for example:

```powershell
$env:PORT="8080"
python server.py
```

The prediction API uses the package's ten-feature schema, frozen preprocessing, CatBoost deployment artifact, and probability calibrator. The calibrator applies its sigmoid to the log-odds of the model's positive-class probability. The model target is `FinalTestResult` (positive class: `Positive`), so the output reflects patterns associated with recorded positive test results; the package does not establish a future HIV-acquisition prediction or time horizon.

The API applies the prototype's four exploratory score ranges, configured in `exploratory_thresholds.json`, to the calibrated positive-class probability: Low `<0.0175`, Medium `0.0175–<0.0292`, High `0.0292–<0.0470`, and Highest `>=0.0470`. The ranges are based on cross-fitted validation probability quartiles; they are application-defined, not categories emitted by the trained model, and are not clinically validated. The package's separate validation-selected binary operating cutoff is `0.031`; the four-band UI does not use that cutoff. The response includes `model_score`, which is the calibrated positive-class probability multiplied by 100, as well as the score range and number of model questions answered. The UI rounds the score to two decimal places; the range always uses the unrounded value. The response does not expose a binary class. The score is not a validated estimate of an individual's HIV status or future acquisition risk. Do not use the score or category to diagnose HIV, restrict testing, or determine care.

The package reports locked-test precision of about 5.2%, recall of about 69.9%, and ROC-AUC of about 0.680. Its technical release certification is not a clinical recommendation or evidence that these categories are suitable for public decision-making.

The serialized artifacts are supplied separately in `job_1796299383_d587a6db3494b56e_job_package.zip` and must be extracted into `model_package/` to enable prediction. They require CatBoost and the compatible scientific-Python versions listed in `requirements.txt`; if those artifacts or dependencies are unavailable, the API returns HTTP 503 instead of producing a substitute score.

FAQ feedback totals are held in memory and cleared when the server stops; no question text or identifiers are submitted with feedback. Risk-screen answers are sent to the server for scoring and are not persisted by this application. A deployment host may have separate request logs.

This is a prototype. Before public deployment, attach the approved guideline and facility sources, professionally review Kiswahili and clinical content, validate the model and workflow, and add production authentication, HTTPS, privacy controls, and clinical governance.
