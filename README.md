# HTS Navigator

A bilingual prototype with three main tasks: ask HIV questions, explore risk factors and a model score group, and find services. The app lives in [`prototype/`](prototype/).

The English and Kiswahili About page is linked from the header beside the language switcher and explains the curated answers, score limits, service search, sources, and pilot status. Privacy remains a main tab and is linked beside the score questions.

## Run

```powershell
cd prototype
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe server.py
```

Open <http://localhost:8000>. FAQ and support information remain available when the prediction service is unavailable. The score form has two steps, with Back and Skip controls; skipping clears answers in that step. The three saved files required for scoring are included under `prototype/model_package/model/`; the source job package and other training artifacts are excluded. The saved model, preprocessor and calibrator come from job `job_1796722320_01f01304a60e3e41`; `package_provenance.json` records their hashes.

Set `PORT` if 8000 is unavailable. `GET /api/health` reports whether the model is ready. The model category and score are exploratory comparisons of recorded test-result patterns. They are not an HIV test result, a diagnosis, or a validated estimate of someone's current status or future chance of acquiring HIV. The service checks the model's positive-class, artifact hashes and feature-order contracts before scoring. This job's preprocessor represents skipped Sex answers explicitly, so the app can score when Sex is unanswered but another model question is answered. The four score bands retain the user-specified cutoffs (`<0.0175`, `0.0175–<0.0292`, `0.0292–<0.0470`, `≥0.0470`); they are not clinical thresholds or exact quartiles for the new run. The result shows the number as model points, its score group, and all four colour-coded ranges. It explicitly says the number is not a percentage chance of HIV and gives the same guideline-based testing and prevention next steps in every group. The API returns the actual cutoffs used for the display.

## Curated HIV testing answers

The testing and prevention FAQs summarize the supplied *Kenya Integrated Guidelines on the Treatment and Prevention of HIV, STI and VH* (2026), especially HIV Testing Services on PDF pages 35–47, PEP on page 48, PrEP on page 51, and child care on page 76. Other public answers summarize the [WHO HIV and AIDS fact sheet](https://www.who.int/news-room/fact-sheets/detail/hiv-aids) and [WHO HIV questions and answers](https://www.who.int/news-room/questions-and-answers/item/hiv-aids). Every answer links to its source. The attached local PDF was the source used for guideline review; it is not included in this repository.

The supported answer concepts are:

| Area | Curated answer IDs |
| --- | --- |
| HIV, transmission and prevention | `hiv_basics`, `hiv_aids_difference`, `hiv_transmission`, `casual_contact`, `hiv_prevention`, `condoms`, `hiv_and_stis`, `needle_safety`, `hiv_vaccine`, `pep`, `prep`, `prep_eligibility` |
| Symptoms, treatment and support | `hiv_symptoms`, `hiv_treatment`, `hiv_cure`, `treatment_adherence`, `viral_load`, `undetectable`, `stigma_support` |
| Testing fundamentals | `hiv_testing_basics`, `testing_process`, `where_test`, `voluntary_private`, `self_test`, `testing_window`, `routine_retesting` |
| Test results | `negative_test`, `negative_self_test`, `reactive_test`, `inconclusive_test`, `positive_result_meaning`, `positive_test` |
| People and relationships | `hiv_children`, `pregnancy_testing`, `pregnancy_prevention`, `family_planning`, `infant_testing`, `adolescent_testing`, `partner_testing` |
| Testing while using prevention medicine | `prep_testing`, `pep_testing` |

Each ID maps to one fixed answer and its cited source. The shared router recognizes curated phrases and related wording; its test matrix includes every answer concept. Mixed, personal, or unsupported questions receive a fallback. The app does not retrieve guideline passages or generate new answers. No finite FAQ can cover every possible question. Clinical and Kiswahili review are still required before public deployment.

FAQ searches stay in the browser. Optional feedback sends a FAQ ID and helpful/not-helpful vote; counts stay in server memory. Model answers are sent to the server for scoring and are not persisted by this app. The separate support questions show next steps immediately in the browser, do not affect the score, and are not sent with model answers. An online host may keep separate request logs. Facility search results also require verification before public deployment.

## Facility search

The Find services tab searches a pilot directory built from the supplied `MFLCODE_FacilityExportMaterialList_26022026_Recent.xlsx` workbook. The supplied list is treated as HIV-service facilities. The build includes operational, approved, public-visible, non-closed facilities and deduplicates MFL codes. The workbook's `Latitude` and `Longitude` values are reversed for Kenya-shaped coordinates, so the build corrects them and omits unusable coordinates. The committed directory has 14,517 facilities, of which 13,909 have usable coordinates. Searches and optional distance sorting happen in the browser; Google Maps opens only when a user selects a facility link. Hours and current service availability should be confirmed with the facility.

The server sends the directory compressed when the browser supports gzip. The browser loads it from `GET /api/facilities`, an API path excluded by both current and older service workers, so a stale offline cache cannot interrupt searches.

To refresh the directory from an updated workbook, run `python scripts/build-facility-directory.py path/to/workbook.xlsx` from the repository root. This build tool requires `openpyxl`; the runtime server serves only the generated `prototype/facilities.json`.

## Checks

From `prototype/`, run `python -m unittest discover -s tests -v` for model-service checks. When Node.js is available, run `node tests/faq-router.test.js` for FAQ routing checks.

## Commit and push

From a Git checkout, run `bash scripts/git-clean-commit-push.sh "Your commit message"` in Git Bash or another Bash shell. The script removes Python cache files, stages all non-ignored changes, commits them, rebases on the current remote branch, and pushes. Review `git status` first because it stages every non-ignored change in the checkout.
