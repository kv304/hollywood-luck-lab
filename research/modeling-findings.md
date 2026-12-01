# Modeling findings for the presentation

December 1, 2026. Participant feedback follows the presentation. All changes remain local.

## The question behind the implementation

Karan's continuing curiosity about the entertainment industry motivates the project: how do data and communication theory help examine the stories people tell about films, careers, and executives? The current evidence can investigate common intuitions and predictive signals. It cannot compare machines against industry experts without timestamped expert forecasts, and it does not measure luck or talent.

## What the current default estimate means

The current default model is regularized logistic regression, fitted through 2008 after earlier validation. The event is reported gross reaching 2.5 times reported production budget. Inputs include budget/era, genre/language, release information, and earlier credited-film histories. Historical grosses, future credits, ratings, and popularity are not direct inputs.

The new explanation reconstructs the actual model, rather than inventing an intuitive reason for a number. Inception's ordered path, rounded to whole percentages, is:

| Calculation | Running probability |
| --- | --- |
| Synthetic model reference at training-average inputs | 55% |
| Budget and release era | 40% |
| Genre and language | 28% |
| Release timing and metadata availability | 31% |
| Earlier credited-film history | 39% |

The model adds coefficient-weighted standardized inputs in log-odds and applies the logistic function. The reference is not a real film or an empirical base rate. Percentage changes depend on group order. This explains the fitted calculation, not the causes of Inception's outcome. A cross-target adjustment is shown for films where it changes the raw estimate.

## Later-period stress test

The written protocol predates the first performance calculation for the new modeling cohort. All 256 films with positive budget and gross from 2014-2015 are included. Those years contain 454 catalog rows; 198 lack usable financial fields. Models and target thresholds freeze before evaluation. Earlier histories remain frozen at the relevant training cutoff.

At the default 2.5x mark:

| Frozen comparison | Correct calls / 256 | Probability score / 100 |
| --- | --- | --- |
| Constant earlier outcome rate | 140 | 75.22 |
| Budget + year | 114 | 73.50 |
| Context without earlier cast/director history | 151 | 74.61 |
| Current richer context | 147 | 74.62 |
| Earlier calibrated candidate | 150 | 74.40 |

Higher probability score is better: `100 * (1 - Brier error)`. Yes/no calls use a fixed 50% probability threshold. The richer model makes more correct calls than the constant rule, yet scores worse on probability quality in this cohort. Therefore one accuracy number is an incomplete explanation of a probability model.

The richer-minus-constant probability-score difference is approximately -0.59 points per film. A paired film-level bootstrap interval is approximately -2.71 to +1.46 points and includes no difference. Adding earlier cast/director history improves the probability score by only about 0.02 points against the ablated model; its interval also spans no difference. Neither result establishes a general advantage or the causal value of casting a star.

At the 5x target, the richer model scores 84.44 versus 82.37 for the constant rule in this cohort. The nominal paired interval for that difference is about +0.70 to +3.39 points per film. This secondary result remains exploratory, unadjusted for multiple comparisons, and subject to the same source/selection/dependence limits. Compare models within each target; event-rate differences make direct score comparisons across targets misleading.

All methods and thresholds remain in the public-facing local data room. None is promoted based on this test. The earlier calibration experiment's modest improvement did not automatically translate into strong later-period performance.

## What this new test does not establish

- TMDB supplies the later financial targets, while FiveThirtyEight supplies the original targets. Time and source change together.
- These films were already in the career catalog. They are new modeling-evaluation rows, not an untouched external source.
- Known-finance selection, retrospective budgets/credits, franchise dependence, and incomplete coverage remain limitations.
- The study evaluates predictive pipelines, not expert ability, profit, executive causality, talent, or the amount of luck.
- No participant sessions have been run. The reflection is formative feedback, not a demonstrated learning gain.

## Evidence and reproducibility

- Protocol: `research/later-period-protocol.md` (its SHA-256 appears in the report).
- Rebuild: `.venv/bin/python scripts/build_model_audit.py`.
- Every prediction, model name, exclusion count, interval, source hash, and exact default-model explanation: `public/data/model-audit.json`.
- Checks: `.venv/bin/python tests/test_model_audit.py` and `node tests/model-audit.test.cjs`.
- The incumbent `movies.json`, `model-report.json`, `model-data.js`, and previous calibration experiment retain their hashes.
- Method references: https://scikit-learn.org/stable/common_pitfalls.html and https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html.
