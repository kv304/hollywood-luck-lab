# Saved versions

## v0.1.0 — Original prototype — November 12, 2026

Four fictional executives, a reproducible probability sandbox, CSV exports, and three independently sourced executive case files. Git tag `v0.1.0` and ZIP in `artifacts/hollywood-luck-lab-v0.1.0.zip`. A playable copy is also kept at `public/classic/index.html`.

## v0.2.0-data — Audited historical data and baseline

Publisher snapshot and SHA-256 provenance; 1,726 retained records from 1,794 input rows; 51 ambiguous financial signatures and 17 missing financial rows excluded. Logistic baseline trained on 1,188 films through 2008 and tested on 538 from 2009–2013. Default 2.5× threshold holdout Brier score: 0.2540; constant baseline: 0.2543. Five checks cover chronology, identity collisions, labels, reproducibility, and evaluation. The original UI is still available in this checkpoint.

## v0.2.0 — Entertainment redesign and real-data game

Coral/violet/mint/yellow visual direction; 18 cached poster references and three executive portraits with visible source and license credits. Adds five-round probability scoring, poster-blind mode, optional model help, preserved forecast/outcome receipts, local best, replay, copyable scorecards, and CSV export. Executive dossiers retain their sourced timelines. A searchable 538-film backlot supports sorting, 1×/2.5×/5× definitions, and per-film comparisons of budget/year, base-rate, and budget-cohort estimates. The data room reports the baseline's weak held-out performance. Original version remains playable under `public/classic/`.

Validated with five Python model checks, 1,614 independent JavaScript probability comparisons, score/shuffle/interval checks, and retained original simulation checks. Browser QA completed a five-round run, scoring and replay, blind mode, model help, export activation, search, target changes and detail dialogs, mobile game/dossier layout at 390px, executive sources, and navigation to the saved original. Design research and dated reach evidence are in `DESIGN_NOTES.md`.

Limits: historical 1970–2013 selected financial sample, not live box office or a representative market census; archived budgets are not point-in-time greenlight inputs. Probabilities concern gross multiples, not profit or executive skill. Recognizable curated game films and repeated play do not establish forecasting ability or learning. Most archive titles lack a bundled poster and use a title fallback. Local best-score storage may be unavailable in some browser contexts. No causal effect or successful user study is claimed.

## v0.3.0 — Career replay, explainable models, and story flow

- Fix scorecard, dialog, preview, and dossier image dimensions; preserve portrait and landscape reference art. Verified artwork mappings for 528/538 archive films, many cached locally; remaining mapped artwork loads lazily from the source. All eight case-file portraits are cached with attribution.
- Connect the journey from five movie forecasts to executive timelines, credited careers, individual films, and model evidence. Replace the random marquee and inactive “File opened” button with descriptive navigation and a reconsider action.
- Expand three cases to eight: Lansing/Grey, Ross, Horn, Pascal, Rothman, Feige, Shaye/Lynne, and Rhimes/Shondaland. Add company/name browsing, company badges, sources, and year chapters. No automated executive performance ranking or inferred greenlight credit.
- Build a 4,802-film historical TMDB catalog and 2,671 searchable actor/director profiles, covering selected 1916–2017 credits. Add decade/role filters, gross/multiple chart switching, missing-value counts, data-derived contrasts, credited-film CSV, and a five-film highlight-reel sampling interaction. Careers are selective and dated, not complete or live.
- Join exact title/year metadata to 1,564 original films (496/538 test films). Compare six richer models using earlier validation years; freeze career-history features at training cutoffs; exclude future outcomes, ratings, and popularity. Retain the same financial targets and final 538-film evaluation set.
- Default target accuracy improves from 49.44% to 56.13%; Brier error improves from 0.2540 to 0.2472 after threshold-consistency adjustment. A paired-bootstrap interval includes no gain, so predictive superiority beyond this historical sample remains unproven. Some confidence bands remain poorly calibrated.
- Add per-film sensitivity explanations, earlier budget/genre comparables, a plain-language comparison of three prediction approaches, an accessible calibration table, downloadable join/model audits, and explicit licensing/source boundaries.

Validation: five original Python model checks, four new research checks with independent model refits and explanation verification, 1,614 JavaScript legacy probability checks plus scoring/shuffling/interval checks, retained original simulation checks, syntax checks, decoded cached media, and desktop/mobile browser QA. Browser checks include all five rounds and thumbnail sizing, model help, Sony chapter reveal and reconsider action, formerly missing Tiny Furniture art, career search/filters, metric switching, highlight-reel sampling, and a 390px layout. Existing saved scores were preserved during QA.

Limits: retrospectively assembled, selected historical records; final credits and release timing may not have been known at greenlight; test-set reuse during development; incomplete finances and careers; gross is not profit. The TV expansion currently consists of a sourced Shondaland/Netflix story, not a complete TV performance dataset. Some remote artwork requires a network connection or can fall back to titles. No causal attribution, prospective forecasting performance, or engagement-study result is claimed.

## v0.3.1 — Make visible career comparisons legible

Scale career-chart bars to the films currently shown and label that scale. Previously an early-career outlier could shrink every bar in the latest-12 view even though that outlier was not visible. Showing all films restores the full-career scale. This changes presentation only; records, aggregates, probabilities, and model metrics are unchanged. Saved separately from v0.3.0.

## v0.4.0 — Public portfolio and probability interpretation — November 15, 2026

Add a recruiter-facing project overview, a readable methodology page, and a one-page PDF with a real interface screenshot and clickable demo/code/methodology links. Explain implemented features, engineering, contribution and AI assistance, proposed next steps, and the limits of the historical evidence. Link the overview and methodology from the playable lab. Prepare GitHub Pages deployment of only the static public directory, with automated logic and local-link checks.

Add a per-film reliability disclosure: compare the relevant forecast band's average prediction with the observed rate and sample size on the same historical evaluation sample. Explain that these descriptive groups are neither independent validation nor a per-film confidence interval. Outcome reveals now explain why one result cannot validate a probability. Probability values, model training, and evaluation metrics are unchanged.

Validation: original model checks, independent richer-model refits and leakage/explanation checks, JavaScript probability/calibration-band and simulation checks, portable asset/link checks, browser checks of reliability disclosures and outcome guidance, responsive portfolio review, and a rendered one-page PDF inspection. Earlier saved versions remain available.

## v0.5.0-local — Theory, comprehension, and calibration investigation — December 1, 2026

Preserve published v0.4.0 at annotated tag `checkpoint-2026-12-01-before-final` and ZIP before editing. Work on local branch `work/comm502-final`; do not push or change the public release during review.

- Add a four-stop tour with previous/next/close controls and keyboard escape, retaining the user's current game and filter state.
- Add optional concept-to-affordance disclosures after the core experience: intuitive/deliberate thinking, framing, availability/confirmation, and chronological attribution. Distinguish a metric change from a replication of equivalent-choice framing experiments.
- Add a voluntary three-question reflection on probability, gross/profit, and causal credit, with explanatory feedback, reset, and a minimal JSON download. Responses stay in memory, clear on reload, and never upload to the owner. Feedback/export clear when an answer changes.
- Prepare a volunteer protocol and explicit theory/design map. No participant sessions, study results, or learning effect are claimed.
- Add a separate calibration pipeline and data-room investigation. Selection uses base <=2000, mapping 2001–04, validation 2005–08. Final evaluation uses base <=2004, mapping 2005–08, and 538 films from 2009–13. Both arms share the same base model and receive outcome-free monotonic target projection. At 2.5×, sigmoid selection improves probability score from 74.94 to 75.26/100; the 5× result deteriorates slightly. The historical test is reused. Preserve incumbent game predictions and source hashes.
- Prepare six presentation slides, 496 spoken words, and a 4:30 timing plan. Actual volunteer evaluation and a genuinely new external model sample remain future work. Cloud deck saves failed, so the presentation is delivered as an editable local PowerPoint.

Validation: existing model/research/forecast/simulation checks; new mapping refits, independent projection and metric checks; reflection and export-schema checks; static assets and JavaScript syntax. Browser review covers all tour steps and previous/close/finish, correct and revised reflection responses, minimal export, reset/reload, calibration disclosure, and 390px layout. Artificial QA responses are not participant findings.

## v0.6.0-local — Curiosity, model scrutiny, and one demo story — December 1, 2026

Preserve v0.5.0-local at `checkpoint-2026-12-01-before-model-story`. Continue locally on `work/comm502-final`; no push or production deployment.

- Reconstruct the default logistic estimate from the fitted intercept, standardized inputs, and coefficients. A synthetic reference plus four ordered groups exactly reproduces each of the 538 raw estimates; target-order adjustments remain explicit. Add “Why this forecast?” after a round so explanations remain accessible without completing five films.
- Record a fixed cohort/protocol before its first metric calculation, then evaluate frozen pipelines on all 256 positive-finance TMDB films from 2014–15. Preserve and display the 198 missing-finance exclusions. All methods and 1×/2.5×/5× targets remain visible. This is a new modeling cohort from an existing catalog, not an independent financial source.
- Add a fixed-model earlier cast/director history ablation, paired intervals, and full prediction/protocol/source exports. At 2.5×, richer context makes 147/256 correct calls versus 140 for the constant rule but scores slightly worse on probability quality, 74.62 versus 75.22/100. At 5× its probability score is higher, 84.44 versus 82.37. Compare pipelines within each target, not raw scores across different event rates. No model is promoted or tuned after this test.
- Replace the data-room promise of gains with a question about whether the forecast holds up. Show scope, uncertainty, and the distinction between prediction, causality, and expert judgment. No dated expert forecasts have been collected.
- Rebuild the six-slide presentation as a 4:35 story grounded in Karan's entertainment curiosity. Connect a film judgment, exact probability explanation, target definitions, career framing, and an executive timeline. Native editable evidence tables and speaker notes derive from the audited data. Add timed live-demo cues and short answers for model questions. Retain the earlier deck separately.
- Fingerprint root-page JS/CSS assets and check their hashes to prevent stale mixed scripts during local review and future releases.

Validation: 17 Python model/research/calibration/audit checks, independent legacy JavaScript probability verification, reflection/simulation/score checks, static links and asset hashes, and JavaScript syntax. Browser review covers the post-outcome dialog, exact Inception reconstruction, all target selectors, ablation intervals, and desktop/mobile layout. Original game predictions and prior calibration outputs retain their recorded hashes. Participant feedback is planned after the presentation; an independent source and dated expert forecasts remain future research.

## v0.6.1-local — Presenter coaching and synchronized demo cues — December 1, 2026

Refine the six-scene narration to 458 spoken words with light humor, explicit A/B/C signposts, and a staged future roadmap. Add four-tab preparation instructions and exact actions aligned to each passage. Share the same script source between the clean rehearsal copy, evidence notes, and PowerPoint speaker notes. Add a plain-English modeling guide covering Inception’s reconstructed 39%, the synthetic reference versus constant baseline, probability scores versus accuracy, later-period comparisons, and uncertainty. Predictions, data, and app behavior are unchanged. This presentation-only checkpoint remains local and is not published.

Validation: all six slide renders reviewed; PowerPoint package, layout, font, native-table, and first-party import checks passed. Six speaker-note scripts and action cues match the JSON source; displayed stress-test scores checked against the exported audit. Timings remain planned pending an aloud rehearsal.

## v0.6.2-local — Canton opening and shorter live script — December 2, 2026

Replace the introduction with the documented Mark Canton dismissal/inherited-slate reversal, three sourced movie posters, and combined historical worldwide gross over $1.1B. Connect the hook to Karan’s entertainment curiosity and immediately to the Inception forecast. Tighten the other scenes to 439 spoken words; retain explicit A/B/C, model limitations, and future stages. Synchronize all script copies and slide notes to a 4:40 plan with 20 seconds of buffer. Update the four-tab setup, exact spoken/action triggers, slide fallbacks, and an emergency close. The opening is a presentation vignette; no Canton app case or new model functionality is claimed. Previous versions remain saved; no push.

Validation: six slide renders reviewed; package/layout/font/native-table/import checks passed. All six note texts and action cues match the shared script; 439 words and 280 planned seconds verified. Poster hashes and the three-film gross sum checked. Actual duration still requires an aloud rehearsal.

## v0.6.3-local — Theory and data development notes — December 2, 2026

Update the existing editable presentation Page in place, preserving its six slides and element IDs. The final speaker notes now include a 72-word theory/data closing and a fuller Q&A reference: intuitive/deliberate reasoning, framing, available/selective evidence, attribution, A/B/C, target definitions, chronological evaluation, leakage, baselines, probability scoring/calibration, causality, source gaps, and reproducibility. The full timed script is 449 words and retains the 4:40 plan; detailed supporting notes are not spoken. Synchronize the local script, runbook, and source builder, and record the saved Page revision and notes hash. Earlier PowerPoint copies remain preserved at v0.6.2; no app/model changes or push.

Verification: saved Page state 2 read back; exact final notes match, slide/element IDs retained, six slide renders inspected. Script copies, 449-word count, and 280 planned seconds checked. Timing remains a rehearsal estimate.

## v0.6.4-local — Named theories and reference slide — December 2, 2026

Explicitly name the Elaboration Likelihood Model alongside System 1/System 2, framing effects, availability/representativeness heuristics, confirmation bias, and attribution reasoning in the development-principles file, distinguishing formal theory from related cognitive concepts. Add sources and feature mappings. ELM is an interpretive framework for the existing design; no persuasion route or learning effect is claimed. Append an editable theory/data table as slide 7 in the existing presentation Page, with the detailed notes, while preserving all original slide/shape IDs. It is for Q&A after the six-scene 4:40 talk; the 449 spoken words are unchanged. Keep Page revision, notes, and reusable seven-slide source synchronized; no app/model changes or push.

Verification: Page revision 3 read back, original slide/shape IDs retained, reference table remains native/editable, and slides 6–7 rendered and inspected. The six timed paragraphs still total 449 words and 280 planned seconds.

## v0.6.5-local — Final paper submission draft — December 11, 2026

Record the five-page final-assignment instructions, source hash, deadline, required sections, course-first APA citations, formatting, and appendix rules. Prepare a complete paper with 13 pages of main text, 14 references, three figures and two editable appendix tables; 21 pages total. Anchor the theory argument in verified Week 3 cognition and Week 10 HMC/TIME-HAII material, with supplementary framing, ELM, affect and datafied-self applications. Incorporate the user's presentation feedback, lack of completed surveys, personal observations, and all three future data goals. Do not simulate respondents or claim a completed usability study.

Keep the final Word/PDF outputs and original assignment PDF in the private class submission folder; preserve reproducible source and a private draft snapshot. Inspect all rendered pages, verify the 10-15-page main-text requirement, Times New Roman 12/double spacing, reported model numbers, and document hyperlinks. The public demo remains the earlier release and is labeled accordingly. Karan will review and upload personally; nothing is submitted, emailed, pushed, or deployed.

## v0.6.6-local — Expanded class-theory paper — December 11, 2026

Review all pages of the newly supplied Week 9, 11 and 13 decks and the available Week 6-7 decks. Add warranted profile evidence, aggregation/exclusion and privacy paradox, epistemic inequality, normative ethics, and the knowledge illusion to the report with class-first references. Reserve social-network analysis for future work. Reassign same-year lecture citations consistently across nine decks. Expand the appendix theory matrix while retaining a one-page layout, preserve user reflections and zero-response survey status, and keep existing app/model claims unchanged.

Deliver a separately named revised Word/PDF draft: 14 pages of main text and 22 total, 19 references, three figures and two appendix tables. Preserve the original draft and private v1/v2 snapshots. Verify all rendered pages, fonts/spacing, citations, numeric values and links. Save lecture PDFs only in the private course folder. Karan retains upload responsibility; no Brightspace submission, push, deployment, or presentation edit.

## v0.7.0 — Publish the final classroom prototype — December 11, 2026

Publish the reviewed v0.5–v0.6 app additions to GitHub Pages: exact default-model explanations, the frozen 256-film later-period stress test and history ablation, separate calibration investigation, four-stop tour, theory disclosures, and optional comprehension reflection. Original game probabilities and the eight cases remain unchanged; no model is promoted and no participant or learning findings are invented.

Merge the newer remote roadmap commit without overwriting its plans. Update portfolio/methodology release labels, mixed-performance wording, and the one-page work sample. Add `public/release.json` and retain earlier Git tags and private snapshots. Public deployment is explicitly authorized by the user; Brightspace upload is not performed.

Finalize a separately named paper with direct portfolio/demo/methodology/source links and navigation instructions. Preserve both draft pairs. Verify 14 main-text pages and 22 total, 12pt Times New Roman/double spacing, class-first author–date references, appendix-only figures/tables, numbers, and all document links. `submission/final-checklist.md` maps the final instructions and professor's A/B/C brief to verified pages. Private paper PDFs and lecture PDFs remain outside the public site.

Validation: 17 Python checks, four JavaScript check files including 1,614 independently verified legacy estimates, portable static links and stamped assets, clean diff check, desktop and 390px browser review, all 22 final paper pages inspected, and the updated one-page brief rendered. Public deployment is checked after the push before handing over the final links.

## Restore or inspect a version

Every working milestone receives a Git tag and a ZIP. To inspect without replacing current work, extract the desired ZIP into a separate folder and serve its `public` directory. To restore a milestone into a new Git branch after saving current changes, use `git switch -c restore-v0.1.0 v0.1.0`. Do not use a hard reset. The version selector in the site links the playable original; ZIP files preserve the exact full source of each milestone.
