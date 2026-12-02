# Hollywood Luck Lab: curiosity, evidence, and interpretation

Six slides. Target 4:40 including transitions, with a 20-second buffer. 439 spoken words (about 3.5 minutes at 125 words/minute before pauses). Rehearse aloud with a timer. Each demo action replaces its screenshot walkthrough; do not narrate both. Participant feedback follows the presentation.

## 1. Fired before the hits arrived (0:00-0:55)

Demo cue: OPEN ON SLIDE 1 — Keep the three posters and the 1996 dismissal visible. Pause after the three film names, then briefly after the contract joke. Point to “Over $1.1B” at the combined-gross sentence. At “Before judging Hollywood’s executives,” switch to the prepared Inception game in TAB 1. Canton is an opening vignette on the slide; do not search for a Canton case in the app.

Imagine getting fired for being bad at picking movies—and then watching your studio release Jerry Maguire, Men in Black, and Air Force One. Sony executive Mark Canton was fired in 1996. Those films were already in the pipeline and eventually grossed over 1.1 billion dollars worldwide combined. Apparently, Hollywood’s most important executive skill is timing your employment contract. But these hits alone don’t prove firing him was a mistake. They made me curious about how we judge skill, success, and randomness. That curiosity became Hollywood Luck Lab, combining data and communication theory. Before judging Hollywood’s executives, let’s make a prediction ourselves.

Sources and boundaries: Opening vignette from Leonard Mlodinow, The Drunkard’s Walk (2008), chapter 1, printed p.16: Mark Canton’s departure and inherited film pipeline; historical worldwide grosses reported there: Men in Black $589M, Air Force One $315M, Jerry Maguire $274M; total $1,178M (over $1.1B), not profit or sole executive credit. Contemporary corroboration of inherited slate: Dan Turner, Sony, Los Angeles Business Journal, April 20, 1997, https://labusinessjournal.com/news/sony-3/. Canton’s dismissal in September 1996 and subsequent film successes: Claudia Eller and James Bates, The Plot Twist: Canton Wins New Praise, Los Angeles Times, July 11, 1997, https://www.latimes.com/archives/la-xpm-1997-jul-11-fi-11649-story.html. Current local TMDB catalog independently sums these three historical grosses to $1,178,099,540. This selected case does not establish an industry-wide firing rate, managerial causality, or that the firing was a mistake. Poster source/rights/asset hashes: presentation/assets/opening-media-sources.json. Karan supplied the entertainment-curiosity motivation. Canton is a presentation vignette, not an implemented app dossier.

## 2. Would you back Inception? (0:55-1:50)

Demo cue: TAB 1 — Inception forecast already prepared (Take the chair clicked before class). At “I enter 60 percent,” click 60%, then Lock my forecast. Point to Your forecast and Model forecast. At “recorded outcome,” point to 5.2×. At “inspect the calculation,” click Why this forecast? and expand Rebuild this 39% estimate. Do not read every step. Slide 2 is the fallback.

A is engagement. Familiar posters and a five-film challenge give users an easy way in. Take Inception. I enter 60 percent; the model independently estimates 39 percent. We’re forecasting whether gross reaches two and a half times budget, not Leonardo’s acting grade. The app reveals the recorded outcome, then lets us inspect the calculation. One hit cannot validate a probability. This sequence draws on intuitive and deliberate thinking: make a call, then take a second look.

Sources and boundaries: Default-target current model: richer logistic C=0.1 fitted through 2008. Source: public/data/model-audit.json, exact grouped intercept/coefficient/standardized-input reconstruction for Inception. Model reference is the training-mean feature vector, not a real movie or empirical base rate. Percentage steps depend on order. Original financial outcome: public/data/movies.json, FiveThirtyEight historical snapshot. Gross/budget is not profit. Course: COMM 502 Week 3 cognition slides and Kahneman (2011), chapter 1.

## 3. What counts as a hit? (1:50-2:30)

Demo cue: TAB 2 — Same question. Later films. Start at 2.5×: point across Same chance (75.22) and Current richer context (74.62). At “better at five times,” select 5× and point to 82.37 versus 84.44. Do not read all models. Slide 3 is the fallback.

My model also needs a performance review. The baseline gives every film the earlier overall chance. On 256 later films, richer context scores slightly worse at two and a half times budget, but better at five times. These are probability scores, not accuracy percentages. Compare models within each target. The sample has uncertainty and a different financial source; extra complexity doesn’t guarantee better predictions.

Sources and boundaries: public/data/model-audit.json and research/later-period-protocol.md, recorded before this cohort’s first performance calculation. All models/thresholds reported in app. Original choices selected on 2005-08; main models fitted through 2008. Later cohort: 256 of 454 TMDB catalog records in 2014-15 with positive finances; 198 excluded for missing/nonpositive financial fields. Financial source changes from FiveThirtyEight to TMDB; the catalog was previously used in the career explorer. This is a later-period stress test, not a new independent source. Score=100*(1-Brier error), higher is better; yes/no cutoff=0.5. No dated expert forecasts were collected and no model is promoted after this test. The 2.5x interval spans zero. At 5x the nominal paired gain interval excludes zero, but it is a secondary exploratory result without multiplicity correction. Different target models were separately selected before evaluation. Baseline probabilities are target-specific training rates, not 50/50 guesses.

## 4. What makes a career look successful? (2:30-3:10)

Demo cue: TAB 3 — Tom Cruise preselected, Reported gross selected. At “Changing the measure,” switch once to Gross / budget. Point to the comparison insight. Mention the five-film shuffle without running it. Slide 4 is the fallback.

B is interaction. In the career explorer, users control the yardstick. In this historical Tom Cruise selection, Ghost Protocol leads on reported gross, while Top Gun leads relative to budget. Changing the measure changes the headline: framing becomes a control. A five-film shuffle also exposes how selective examples can shape an impression. The catalog is incomplete, and neither measure establishes profit or talent.

Sources and boundaries: Current TMDB career snapshot: 30 selected Tom Cruise credits, 1983-2015. Largest reported gross in this selection: Mission: Impossible - Ghost Protocol, $694.7M. Largest gross/budget: Top Gun, 23.8×. Source: public/data/people.json and research-catalog.json. Course: Week 3 availability/representativeness, confirmation bias; Kahneman (2011), assigned chapters. Tversky & Kahneman (1981), https://doi.org/10.1126/science.7455683. Different metrics are not equivalent descriptions in a framing-experiment replication. Screenshot: presentation/assets/career.png.

## 5. Who gets the credit? (3:10-4:00)

Demo cue: TAB 4 — Pre-opened Rich Ross timeline. Point to April 2012 departure and May 2012 release; at “February 2011,” point back to the earlier planning entry. Pause briefly after the group-project joke. Do not run the separate Nemo forecast or open source pages. Slide 5 is the fallback.

C is understanding. Back to our opening question: who gets the credit? Rich Ross left Disney in April 2012 after John Carter. The Avengers reached theaters the next month, but Disney had discussed its production plan in February 2011. It’s Hollywood’s version of a group project: the person presenting doesn’t necessarily deserve all the credit. The executive timeline makes that history visible, with sources. It adds context without proving who caused the outcome.

Sources and boundaries: Primary source: Disney 2011 Investor Conference transcript, February 17, 2011, pp.19-20 (Kevin Feige describes planned April production and May 2012 release): https://thewaltdisneycompany.com/app/uploads/ir/2011/events/ic/2011_Investor_Conference_Transcript_FINAL.pdf. Contemporary departure reporting with Ross/company statement, April 20, 2012: https://www.thewrap.com/rich-ross-out-walt-disney-studios-chairman-37166/. Disney May 8, 2012 earnings report discusses Avengers opening and the studio loss primarily reflecting John Carter: https://thewaltdisneycompany.com/press-releases/y12-q2-earnings/. These selected facts do not estimate Ross’s causal contribution. Portrait: public/assets/rich-ross.jpg, source D23/Disney, rights recorded in media manifest.

## 6. Curiosity, with evidence (4:00-4:40)

Demo cue: FINAL SLIDE — Switch to slide 6. Point to the three roadmap lines as you say feedback, newer data, and locked forecasts. If switching would interrupt you, stay on the timeline. Finish by 4:40; preserve the last 20 seconds before the five-minute maximum.

After this presentation, I’ll gather participant feedback and revise confusing parts. Next comes newer, independently sourced data. Later, I want to lock forecasts before release and compare audiences, models, and recorded expert judgments fairly. That comparison hasn’t happened yet. I developed this prototype with documented AI assistance. It’s my way of exploring entertainment while asking: what story does the evidence actually support?

Sources and boundaries: Implemented local prototype: v0.6.0-local on work/comm502-final. Public demo remains v0.4.0 until explicitly published. The volunteer protocol and reflection are prepared; no participant sessions or learning effect are claimed. AI assisted research, implementation, debugging, and tests; Karan shaped questions, use cases, and design iteration. Public source: https://github.com/kv304/hollywood-luck-lab. Public overview: https://kv304.github.io/hollywood-luck-lab/portfolio.html. Future versions are proposed, not implemented: after-class participant review, independently sourced newer data, and locked forecasts recorded before release under comparable targets, time windows, and scoring rules.
