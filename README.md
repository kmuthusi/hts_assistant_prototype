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

The FAQ summarizes the supplied *Kenya Integrated Guidelines on the Treatment and Prevention of HIV, STI and VH* (2026), especially HIV Testing Services on PDF pages 35–47, PEP on page 48, and PrEP on page 51. Every answer links to its source page in a [public copy of the guideline](https://www.prescribingcompanion.com/media/2112/kenya-integrated-guidelines-on-the-treatment-and-p_260430_164333.pdf). The attached local PDF was the source used for review; it is not included in this repository.

The FAQ covers basic HIV prevention, what HIV testing is, testing consent and privacy, where and how to test, test timing, negative/reactive/positive/inconclusive results, self-testing, testing in pregnancy and infancy, adolescent and partner testing, routine retesting, and testing while using PrEP or PEP. Search uses one shared topic vocabulary and a cached index of all reviewed questions and aliases. It returns a fixed answer only for a clear match; mixed or unsupported questions receive a fallback. It does not retrieve guideline passages or generate new answers. A finite FAQ cannot answer every possible personal or clinical question. Clinical and Kiswahili review are still required before public deployment.

FAQ searches stay in the browser. Optional feedback sends a FAQ ID and helpful/not-helpful vote; counts stay in server memory. Model answers are sent to the server for scoring and are not persisted by this app. An online host may keep separate request logs. Facility search results also require verification before public deployment.

## Checks

From `prototype/`, run `python -m unittest discover -s tests -v` for model-service checks. When Node.js is available, run `node tests/faq-router.test.js` for FAQ routing checks.

## Commit and push

From a Git checkout, run `bash scripts/git-clean-commit-push.sh "Your commit message"` in Git Bash or another Bash shell. The script removes Python cache files, stages all non-ignored changes, commits them, rebases on the current remote branch, and pushes. Review `git status` first because it stages every non-ignored change in the checkout.
