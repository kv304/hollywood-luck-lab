# Modeling in plain English: presenter coaching sheet

## The explanation to remember

“The model learns associations from earlier films and estimates the chance of clearing a defined gross-to-budget mark. I compare it with a simple historical-rate rule, show how each estimate is calculated, and test where the extra context helps. A probability is neither a review nor a causal explanation.”

## 1. What did we ask the model?

The default event is worldwide theatrical gross reaching 2.5 times reported production budget. Inception's reported budget is $160 million, so the mark is $400 million. Its archived gross is about $832.6 million, or 5.2 times budget.

This does not establish profit. Cinemas retain some ticket revenue; marketing, financing, distribution arrangements, and other revenue are missing. It also says nothing directly about quality, views, ratings, or whether someone enjoyed the film.

## 2. How does it learn?

The richer model uses budget, release year, genre, language, release timing, metadata availability, and aggregates of earlier credited films. The history features include rates and sample coverage for directors, leading cast, and production companies. They use strictly earlier years and freeze at the training cutoff.

The original work compared six predefined algorithms on an earlier validation period, then refit selected models on 1,188 financial records through 2008. The default target selected regularized logistic regression. It learns a weighted score from those inputs and converts that score to a probability between zero and one.

The poster, title wording, actual later gross, ratings, and reviews are not direct predictive inputs. The interface can use a poster to engage a person without giving the picture to the model. Final metadata and budgets were collected retrospectively, so this is not a reconstruction of everything known at a real greenlight meeting.

## 3. Why does Inception get 39%?

This is the actual fitted calculation, rounded for display:

| What the calculation includes | Running probability |
| --- | --- |
| Synthetic reference at training-average inputs | 55% |
| Budget and release era | 40% |
| Genre and language | 28% |
| Release timing and metadata availability | 31% |
| Earlier credited-film history | 39% |

Think of a learned scoring sheet. The film's inputs move the score in different directions. The program adds those movements on its internal log-odds scale, then converts the running score into a percentage. The final unrounded prediction is about 39.41%.

In this fitted model, Inception's high budget and the science-fiction association are important negative contributions relative to the synthetic reference. Company-history sample coverage supplies an important positive contribution. These are associations in the selected historical training data. They do not mean that expensive films or science fiction are bad, or that a company caused the outcome. The history group combines companies, cast, and directors; do not attribute its whole increase to Nolan or DiCaprio.

The group order is fixed for explanation. Reordering groups changes the intermediate percentage movements but leaves the final logistic estimate unchanged. The reference is a synthetic combination of averaged inputs, not an actual film.

Important coincidence: the reference is about 54.94%, while the baseline's observed earlier rate is 54.55%. Both round to 55%, but they come from different calculations.

If asked whether it was wrong about Inception: at a fixed 50% yes/no cutoff, it would predict “below the mark,” and that binary call was wrong. A 39% event can still occur, however. One outcome does not tell us how reliable all 39%-type forecasts are. The realized miss still receives a penalty under the probability-scoring rule; this is not an excuse to ignore model errors.

Suggested short answer: “The historical model's learned associations produce 39%, which I can reconstruct. It underestimated this realized hit. That is why I show the outcome and evaluate the probabilities across films, rather than treating one percentage as an oracle.”

## 4. What is the baseline?

The constant-rate baseline gives every film the same probability, based on the earlier training set:

- 1x budget target: about 81.6%.
- 2.5x target: about 54.5%.
- 5x target: about 27.9%.

It is not a 50/50 coin flip. It ignores a particular film's cast, genre, and budget, but retains the historical event frequency. A useful film-specific model should be checked against this simple rule.

The project also retains a budget/year baseline. When using the presentation's “same chance” comparison, you are comparing against the constant-rate baseline, not that other model.

## 5. When does the richer model beat it?

On the 256-film 2014-2015 stress-test cohort:

| Target | Same-chance probability score / 100 | Richer-context score / 100 | Interpretation |
| --- | --- | --- | --- |
| 1x budget | 84.27 | 84.65 | Slightly higher observed score; interval includes no difference |
| 2.5x budget | 75.22 | 74.62 | Lower observed score; interval also includes no difference |
| 5x budget | 82.37 | 84.44 | Higher observed score; stronger evidence within this sample |

At 5x, the nominal paired bootstrap gain interval is about +0.70 to +3.39 score points per film. It is a secondary exploratory comparison without a multiple-comparison correction. Film dependence, sample selection, and financial-source differences remain limitations. Avoid claiming universal superiority.

Compare models within each row. Event rates differ between targets, and each target has its own model selected on the earlier validation period: a forest at 1x, richer logistic C=0.1 at 2.5x, and richer logistic C=1 at 5x. Raising the target does not magically improve the same predictor.

The later 256 films come from the existing TMDB catalog. Of 454 records in those years, 198 lack usable positive financial fields and are excluded. Time and financial source both differ from the original FiveThirtyEight evaluation. These are new model-evaluation rows, not an independent external data source or a current-release forecast.

## 6. What does the probability score mean?

The readable score is `100 * (1 - average squared probability error)`. Higher is better. This is a transformed Brier score. It measures overall probability quality, including reliability and discrimination, rather than calibration alone.

Imagine a film actually clears the mark:

- A 90% forecast earns 99 points.
- A 60% forecast earns 84 points.

Both make the same yes/no call, but their percentages receive different scores. Confident misses are costly too. That is how a model can make more correct labels yet receive a worse probability score.

At 2.5x on the later sample, the richer model makes 147/256 correct calls versus 140 for the constant rule, while receiving a lower probability score. Do not call 84.44 “84.44% accuracy.” It is a probability score out of 100.

## 7. Calibration, explanation, and winning are different checks

- Explanation: can we reconstruct why the fitted pipeline outputs this number?
- Calibration: among many forecasts near 70%, do roughly 70% of the relevant events occur?
- Overall prediction quality: how well do the complete probabilities score against outcomes and a baseline?

The separate calibration experiment improved the earlier-period probability score modestly at the default target, but its frozen candidate did not outperform the current richer model in the later stress test. It remains a documented experiment; it does not replace the game forecasts.

## 8. A, B, and C in the live presentation

| Professor's priority | What to show | What to say |
| --- | --- | --- |
| A: persuade engagement | Recognizable poster, five-film promise, one initial decision | Familiar media gives users a reason to begin; this is a design intention to test |
| B: design interaction around cognition and motivation | Probability choice, optional evidence, progress, metric switch, selective reel | Users control how deeply they inspect evidence; framing and available examples shape interpretation |
| C: communicate results for understanding | Original call beside outcome, exact explanation, baseline, executive dates and sources | Make the meaning and limits inspectable instead of presenting a percentage or headline as a verdict |

Theories shape the interface and the research questions. They are not extra numeric inputs that automatically improve the model. Participant feedback follows the presentation; no learning effect has been demonstrated.

## 9. Future versions, in a useful sequence

1. After the presentation: run the prepared volunteer tasks, find misunderstandings, and revise the wording and flow.
2. Next: refresh the historical catalog using independently sourced, comparable financial records; audit coverage and evaluate without retuning on the test set.
3. Later: offer a voluntary forecasting round that locks predictions before release, defines the gross measurement date and target, and later reveals results. Compare model, audience, and dated expert forecasts under matched information and scoring rules.

Today’s recognizable-film game cannot establish that users or the model beat experts. Nor do unexplained errors quantify luck. These remain future research questions.

## Sources to inspect

- Project calculations: `public/data/model-audit.json`, `model-report.json`, and `calibration-experiment.json`.
- Fixed protocol and limitations: `research/later-period-protocol.md` and `research/modeling-findings.md`.
- Logistic regression: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html.
- Calibration and the distinction between calibration and Brier performance: https://scikit-learn.org/stable/modules/calibration.html.
