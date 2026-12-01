# Later-period stress test: protocol before metrics

Recorded December 1, 2026, before the first model-performance calculation for this cohort.

## Question

Do the already selected historical models remain useful on films released after the original 2009-2013 evaluation period? Does earlier cast/director history add predictive value relative to the same model without those features?

This addresses common intuitions about recognizable names and financial performance. It does not compare expert judgment with machine judgment: no dated expert forecast dataset has been collected.

## Fixed cohort and exclusions

- TMDB publisher catalog, release years **2014 and 2015**. Use the two complete calendar years following the original test period. Avoid the partly covered 2016 year in this historical snapshot.
- Include every catalog row in those years with positive reported production budget and positive reported gross. Zero/missing finances are exclusions, not commercial failures.
- Unique TMDB identifiers define films. No manual choice of recognizable titles, outcome thresholds, or budget bands determines cohort membership.
- A pre-metric availability count found 454 catalog records, of which 256 have usable financial fields (135 in 2014, 121 in 2015). The other 198 records lack usable finances. Keep those counts visible because financial coverage is selective.

## Frozen comparisons

Use the same target thresholds, 1x / 2.5x / 5x reported gross divided by production budget.

1. Constant training-set outcome rate from the original financial training sample through 2008.
2. Original budget/year logistic baseline, fitted through 2008.
3. Richer context model, using the winners previously selected on 2005-2008 and refitted through 2008. No new algorithm or hyperparameter selection on this cohort.
4. The same preselected richer model algorithms without director-history and leading-cast-history rate/coverage features. Keep the training sample, regularization, other metadata, company-history features, and cutoffs fixed. This is a predictive ablation, not an estimate of star talent or a causal effect of casting.
5. The already selected calibration candidate: fixed richer logistic C=0.1, base through 2004, mapping on 2005-2008. Its different base-training window must remain visible. Do not treat a difference against the 2008 refit as solely a calibration effect.

Apply the existing outcome-free decreasing projection across target thresholds to every arm before reporting metrics. The constant training rates are already coherent. Freeze career-history finances at each base model's training cutoff. Future film outcomes never enter the inputs.

Report every arm and every threshold, regardless of which performs best. No deployment choice, feature engineering, or threshold tuning follows from this test within this iteration. The protocol remains unchanged if the richer or calibrated models lose.

## Metrics and uncertainty

- Primary: Brier error and its readable score transformation, `100 * (1 - Brier error)`; higher score is better.
- Secondary: accuracy at a fixed probability threshold of 0.5 and clipped log loss.
- Use 2,000 paired bootstrap resamples, seed 502, to describe Brier differences against the constant rule and the full-vs-no-people-history comparison. Film dependence and selection still limit these intervals.
- Store all predictions, source hashes, protocol hash, cohort/exclusion counts, model names, cutoffs, and results. Never edit the incumbent game predictions as a side effect.

## Explanation audit

Independently reconstruct the current default-target logistic model from its intercept, standardized inputs, and coefficients. Sum log-odds contributions in fixed groups and convert them to probabilities. Show a model reference, not a fictitious real comparison film. Probability changes depend on the displayed group order. Contributions are fitted associations, not causal influences. If cross-target projection changes the raw probability, show the adjustment explicitly.

## Evidence boundaries

The TMDB catalog was already used for metadata and the career explorer; these are new modeling-evaluation rows, not an untouched external source. Financial targets switch from FiveThirtyEight to TMDB, so the result combines time and source differences. Archived final budgets/credits and selected known finances are retrospective. This remains a historical stress test, not proof of what could have been known at greenlight or how a current release will perform.

Neither the models nor this study quantify luck, profit, individual causal credit, or expert ability. Participant feedback is planned after the presentation.
