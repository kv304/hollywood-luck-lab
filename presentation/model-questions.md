# Short answers for questions after the presentation

## Why does Inception receive only 39%?

The historical logistic model combines the fitted budget/era, genre/language, timing/availability, and earlier-credit associations. The exact calculation is inspectable, beginning at a synthetic training-mean reference. It does not observe every factor people know about the film, and a 39% event can occur. Its calibration must be evaluated across films. Explaining a calculation does not validate the model or identify why the film succeeded.

## Why logistic regression?

The earlier project compared six predefined candidates using a validation period before the original test years. Richer logistic C=0.1 won at the default 2.5x target. Different targets selected different algorithms. A transparent model is useful for this prototype, but simplicity alone does not prove predictive quality.

## Did the model beat a simple baseline?

On the 256-film later cohort at 2.5x, it makes 147 correct calls versus 140 for the constant-rate baseline, yet its probability score is lower, 74.62 versus 75.22/100. At 5x, the richer model scores 84.44 versus 82.37. Compare models within each target. Different event rates make direct score comparisons across targets misleading. The data room reports all thresholds and pipelines, including less favorable results.

## Is this an independent external benchmark?

No. These are new modeling-evaluation rows from the existing historical TMDB catalog. Both time period and financial source differ from the original FiveThirtyEight evaluation. We included all 256 records with positive finances from 2014-2015, excluding 198 records without usable finances. Selection and retrospective reporting limit generalization. The cohort protocol predates its first metric calculation.

## Did prior star/director history help?

At 2.5x, adding the earlier cast/director history features changes the probability score by only about +0.02 points against the fixed-model ablation, with an interval spanning no difference. This does not mean talent has no value. It concerns a limited set of historical features in a specific selected sample and pipeline; production-company history remains in the ablation.

## Did the project test Hollywood experts?

No dated expert-forecast dataset has been collected. The game lets users inspect their current judgments, but recognizable films and knowledge of outcomes prevent it from measuring general forecasting skill. The lab can operationalize common intuitions and document historical executive cases. A fair expert comparison would require forecasts recorded before outcomes, matched information, targets, and scoring rules.

## Does the project quantify luck or prove an executive was unfairly judged?

No. Residual error also includes omitted factors, measurement error, and model limitations. A release after an executive's departure does not establish their causal role or what would have happened under different leadership. “Luck Lab” names the question being explored, not a computed amount of luck.

## Why call 2.5x a hit?

It is an explicit, adjustable comparison mark, not an industry-wide profit definition. Distribution shares, marketing, financing, and ancillary revenue are not measured. That is why the interface also offers 1x and 5x and labels gross and production budget separately.

## Where do the communication theories enter?

They shape the experience: recognizable films invite an intuitive judgment; optional evidence supports deliberate inspection; metric switching exposes framing choices; sampling makes selective evidence visible; chronological executive stories complicate attribution. They are design hypotheses, not features that automatically increase the model's accuracy. Participant feedback comes after the presentation.

## What did AI do?

AI assisted research, implementation, debugging, and tests. Karan defined the project direction, use cases, and design iterations. The code, source provenance, exact calculations, and validation checks are inspectable. Do not imply that a user study or an expert benchmark has been completed.
