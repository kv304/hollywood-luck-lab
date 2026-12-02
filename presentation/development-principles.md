# Development principles: closing notes and Q&A

The short recap is part of the timed closing. Everything below is supporting presenter material, not another section to read during the five-minute presentation. These are design intentions and analytical safeguards; participant benefits have not yet been demonstrated.

## Named theories and cognitive concepts

The lab connects a communication/persuasion theory with cognitive frameworks and biases. These are not all formal communication theories, and they are not interchangeable.

| Theory or concept | Main source | Application in Hollywood Luck Lab |
| --- | --- | --- |
| **Elaboration Likelihood Model (ELM)** | Petty & Cacioppo (1986); also used in Karan’s Week 4 persuasion assignment | Recognizable entertainment cues provide an entry point; optional explanations, comparisons, and sources make argument scrutiny possible for motivated users. |
| **Dual-process account: System 1 / System 2** | Kahneman (2011), assigned chapter 1 | Make an intuitive forecast first, then inspect evidence and reconsider. |
| **Framing effects** | Tversky & Kahneman (1981); Week 3 bias overview | Switch the performance metric and see a different aspect of success emphasized. |
| **Availability and representativeness heuristics** | Tversky & Kahneman; Week 3, slide 24; assigned chapters 14–15 | Begin with familiar films, then inspect broader histories and comparables rather than treating memorable examples as typical. |
| **Confirmation bias** | Week 3, slides 17–18 | Shuffle a different five-film selection to expose how selective evidence can support a favored impression. |
| **Attribution reasoning** | Applied to the Mlodinow executive cases and sourced production timelines | Separate development, tenure, and release dates before assigning personal credit or blame. This is an interpretive design lens, not an estimate of causal responsibility. |

## How these ideas shape the design

- **Elaboration Likelihood Model:** the design makes both quick cues and substantive evidence available. It does not assume that every user follows a particular route. Motivation and ability affect scrutiny; showing a poster or opening an explanation does not prove which route was used. ELM is a persuasion framework, not another name for System 1/System 2.

- **Intuitive and deliberate thinking:** recognizable posters invite an initial judgment; the optional model explanation gives users a reason to slow down and inspect evidence. This draws on Kahneman's distinction without claiming that the app measures either system.
- **Framing:** the career metric switch makes the choice of yardstick visible. The same catalog emphasizes different films when users compare total gross versus gross relative to budget. These are different measures, not equivalent descriptions in a replication of a framing experiment.
- **Availability and representativeness:** familiar films and people help users begin, but memorable hits may be unrepresentative. The broader film history, comparables, and missing-data labels provide context; the archive itself remains selective.
- **Confirmation bias and selective evidence:** the five-film shuffle lets users see how a different selection can support a different impression of the same career. It illustrates the risk of cherry-picking; it does not diagnose a user's bias or quantify talent.
- **Attribution and chronology:** executive timelines separate appointment, development, production, and release. A film opening during someone's tenure does not establish that person's causal contribution. The Canton opening motivates this question; it does not prove that firing him was wrong.
- **Attention, motivation, and comprehension:** a bounded five-film task, visible progress, immediate feedback, and optional detail are design choices intended to make participation manageable. A/B/C means inviting engagement, supporting thoughtful action, and making the result understandable. These intentions need participant feedback rather than being inferred from scores or clicks.

## Data principles and what they mean here

- **Define the event:** the default target is worldwide theatrical gross reaching 2.5 times reported production budget. It is not a movie-quality score, studio profit, or a measure of talent or luck.
- **Keep forecasts separate from outcomes:** a user's slider value does not enter the model. The app compares two separate forecasts with an archived outcome; it does not calculate the actual result from the user's guess.
- **Respect time and avoid leakage:** original model selection uses earlier validation years; the main model is fitted through 2008. Credited-film histories use earlier years and freeze at training cutoffs. The target film's eventual gross is not a predictive input. Retrospective budgets and final metadata still prevent a claim of genuine point-in-time greenlight forecasting.
- **Compare against simple rules:** the constant baseline uses the training event rate, not a 50/50 guess. Report richer models, simpler comparisons, and ablations even when extra context does not help.
- **Distinguish probability quality from correct labels:** probability scores penalize confident errors; accuracy counts yes/no calls at a cutoff. Calibration asks whether groups of similar forecasts match observed event frequencies. One film cannot establish calibration, and a prediction bucket is not a confidence interval for that film.
- **Explain the calculation without implying causes:** the synthetic reference is a training-average input combination, not a real film or the empirical base rate. Ordered log-odds contributions reconstruct the logistic estimate. Separate sensitivity checks replace one input at a time and cannot be added as percentage-point contributions.
- **Show scope and uncertainty:** the original 2009-2013 test set has been examined during development. The 256-film 2014-2015 stress test uses an existing catalog with a different financial source and excludes 198 records without usable finances. It is not an independent external benchmark. Report all targets; the stronger 5x result is exploratory, not universal predictive superiority.
- **Make the work inspectable:** retain source attribution, exclusions, reproducible scripts, version checkpoints, and documented AI assistance. Report data gaps and model failures. Do not turn credited-film associations into individual executive rankings or causal claims.

## What remains to establish

Participant feedback comes after the presentation. New independent data and forecasts locked before release are proposed next steps. No improved learning, industry-wide firing rate, or model-versus-expert advantage has been established.

## Supporting sources

- Private course source: COMM 502 Week 3 cognition slides and assigned Kahneman (2011), *Thinking, Fast and Slow*, chapters 1, 14, and 15.
- Petty, R. E., & Cacioppo, J. T. (1986). *The elaboration likelihood model of persuasion*. Advances in Experimental Social Psychology, 19, 123–205. https://doi.org/10.1016/S0065-2601(08)60214-2. Author-hosted original: https://richardepetty.com/wp-content/uploads/2019/01/1986-advances-pettycacioppo.pdf
- Private coursework context: Karan’s Week 4 persuasion assignment, `week4- persuasion and motivation/comm502-week4 persuasion and motivation.pdf`, p. 1.
- Tversky, A., & Kahneman, D. (1981). The framing of decisions and the psychology of choice. https://doi.org/10.1126/science.7455683
- Leonard Mlodinow (2008), *The Drunkard's Walk*, chapter 1. The opening is an illustrative case, not a causal estimate.
- Implementation map: `research/theory-design-map.md`.
- Evaluation scope: `research/later-period-protocol.md`, `research/modeling-findings.md`, and `public/data/model-audit.json`.
- Probability calibration: https://scikit-learn.org/stable/modules/calibration.html

