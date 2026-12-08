# HTS Navigator

A bilingual prototype for HIV testing questions, an optional exploratory model category, and service searches. The app lives in [`prototype/`](prototype/).

## Run

```powershell
cd prototype
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe server.py
```

Open <http://localhost:8000>. FAQ and support information remain available when the optional prediction service is unavailable. The three saved files required for scoring are included under `prototype/model_package/model/`; the source job package and other training artifacts are excluded.

Set `PORT` if 8000 is unavailable. `GET /api/health` reports whether the model is ready. The model category and score are exploratory comparisons of recorded test-result patterns. They are not an HIV test result, a diagnosis, or a validated estimate of someone's current status or future chance of acquiring HIV. The service checks the model's positive-class and feature-order contracts before scoring and declines to score an unanswered Sex field that the saved model cannot represent faithfully.

## Curated HIV testing answers

The testing and prevention FAQs summarize the supplied *Kenya Integrated Guidelines on the Treatment and Prevention of HIV, STI and VH* (2026), especially HIV Testing Services on PDF pages 35–47, PEP on page 48, PrEP on page 51, and child care on page 76. The HIV basics, transmission, symptoms, treatment and cure answers summarize the [WHO HIV and AIDS fact sheet](https://www.who.int/news-room/fact-sheets/detail/hiv-aids). Every answer links to its source. The attached local PDF was the source used for guideline review; it is not included in this repository.

The supported answer concepts are:

| Area | Curated answer IDs |
| --- | --- |
| HIV, transmission, treatment and prevention | `hiv_basics`, `hiv_transmission`, `hiv_symptoms`, `hiv_treatment`, `hiv_cure`, `hiv_children`, `hiv_prevention`, `pep`, `prep` |
| Testing fundamentals | `hiv_testing_basics`, `testing_process`, `where_test`, `voluntary_private`, `self_test`, `testing_window`, `routine_retesting` |
| Test results | `negative_test`, `reactive_test`, `inconclusive_test`, `positive_result_meaning`, `positive_test` |
| People and relationships | `pregnancy_testing`, `infant_testing`, `adolescent_testing`, `partner_testing` |
| Testing while using prevention medicine | `prep_testing`, `pep_testing` |

Each ID maps to one fixed answer and its cited source. The shared router recognizes curated phrases and related wording; its test matrix includes every answer concept. Mixed, personal, or unsupported questions receive a fallback. The app does not retrieve guideline passages or generate new answers. No finite FAQ can cover every possible question. Clinical and Kiswahili review are still required before public deployment.

FAQ searches stay in the browser. Optional feedback sends a FAQ ID and helpful/not-helpful vote; counts stay in server memory. Model answers are sent to the server for scoring and are not persisted by this app. An online host may keep separate request logs. Facility search results also require verification before public deployment.

## Checks

From `prototype/`, run `python -m unittest discover -s tests -v` for model-service checks. When Node.js is available, run `node tests/faq-router.test.js` for FAQ routing checks.

## Commit and push

From a Git checkout, run `bash scripts/git-clean-commit-push.sh "Your commit message"` in Git Bash or another Bash shell. The script removes Python cache files, stages all non-ignored changes, commits them, rebases on the current remote branch, and pushes. Review `git status` first because it stages every non-ignored change in the checkout.
