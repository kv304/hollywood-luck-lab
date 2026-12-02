# Hollywood Luck Lab: curiosity, evidence, and interpretation

Six slides. Target 4:35 including transitions, with a 25-second buffer. 458 spoken words (about 3.7 minutes at 125 words/minute before pauses). Rehearse aloud with a timer. Each demo action replaces its screenshot walkthrough; do not narrate both. Participant feedback follows the presentation.

## 1. Hollywood Luck Lab (0:00-0:30)

Demo cue: TAB 1 — Home hero. Stay here for the opening. Pause briefly after “run a studio.” At the three questions, point to the site rather than touring every section.

I’ve always been curious about entertainment: why films become hits, how people acquire reputations, and who gets the credit. Unfortunately, watching movies has not yet qualified me to run a studio. So I built Hollywood Luck Lab to explore that curiosity through data and communication theory. It follows three questions: would I back this film, what counts as success, and who deserves credit?

Sources and boundaries: Personal motivation supplied by Karan in this conversation. Project is a working USC COMM 502 prototype. Cover artwork: public/assets/avengers.jpg, original source and rights in public/assets/manifest.json.

## 2. Would you back Inception? (0:30-1:25)

Demo cue: TAB 1 — Scroll to Play the slate. At “A is engagement,” show the poster and short challenge. Before “Take Inception,” choose 60% and Lock my forecast (Take the chair first if not already prepared). At “open the calculation,” click Why this forecast? then expand Rebuild this 39% estimate. Point to 39%; do not read every step. Slide 2 is the fallback.

A is engagement. Familiar posters and a five-film challenge give people an easy way in. The entry fee is an opinion, which movie fans usually have ready. Take Inception: the model gives it a 39 percent chance of clearing two and a half times budget. That is a financial comparison mark, not Leonardo’s acting grade. I can open the calculation and inspect the learned associations. One hit cannot validate a probability. This sequence draws on intuitive and deliberate thinking: make a call, then take a second look.

Sources and boundaries: Default-target current model: richer logistic C=0.1 fitted through 2008. Source: public/data/model-audit.json, exact grouped intercept/coefficient/standardized-input reconstruction for Inception. Model reference is the training-mean feature vector, not a real movie or empirical base rate. Percentage steps depend on order. Original financial outcome: public/data/movies.json, FiveThirtyEight historical snapshot. Gross/budget is not profit. Course: COMM 502 Week 3 cognition slides and Kahneman (2011), chapter 1.

## 3. What counts as a hit? (1:25-2:15)

Demo cue: TAB 2 — Same question. Later films. Start at 2.5×: point across Same chance (75.22) and Current richer context (74.62). At “better at five times,” select 5× and point to 82.37 versus 84.44. Compare within rows. Use slide 3 if the table is hard to display.

Of course, my model also needs a performance review. The baseline simply gives every film the earlier overall chance. On 256 later films, richer context scores slightly worse at the two-and-a-half-times mark and better at five times. Read across each row; these are different prediction questions. A high score needs a clearly defined question. These historical results have uncertainty and a different financial source. Explaining a number and establishing that it is useful are separate jobs.

Sources and boundaries: public/data/model-audit.json and research/later-period-protocol.md, recorded before this cohort’s first performance calculation. All models/thresholds reported in app. Original choices selected on 2005-08; main models fitted through 2008. Later cohort: 256 of 454 TMDB catalog records in 2014-15 with positive finances; 198 excluded for missing/nonpositive financial fields. Financial source changes from FiveThirtyEight to TMDB; the catalog was previously used in the career explorer. This is a later-period stress test, not a new independent source. Score=100*(1-Brier error), higher is better; yes/no cutoff=0.5. No dated expert forecasts were collected and no model is promoted after this test. The 2.5x interval spans zero. At 5x the nominal paired gain interval excludes zero, but it is a secondary exploratory result without multiplicity correction. Different target models were separately selected before evaluation. Baseline probabilities are target-specific training rates, not 50/50 guesses.

## 4. What makes a career look successful? (2:15-3:00)

Demo cue: TAB 3 — Preselected Tom Cruise career, Reported gross. At “users control the yardstick,” point to the metric selector. At “Changing the measure,” switch once to Gross / budget. Mention the five-film shuffle without playing it. Slide 4 is the fallback.

B is interaction. In the career explorer, users control the yardstick. In this historical Tom Cruise selection, Ghost Protocol has the largest reported gross, while Top Gun has the largest gross-to-budget multiple. Changing the measure changes the headline. That puts framing into the controls. The five-film shuffle also shows how a selective set of familiar examples can shape an impression, connecting to availability and confirmation bias. The catalog is incomplete, and neither metric establishes profit or talent.

Sources and boundaries: Current TMDB career snapshot: 30 selected Tom Cruise credits, 1983-2015. Largest reported gross in this selection: Mission: Impossible - Ghost Protocol, $694.7M. Largest gross/budget: Top Gun, 23.8×. Source: public/data/people.json and research-catalog.json. Course: Week 3 availability/representativeness, confirmation bias; Kahneman (2011), assigned chapters. Tversky & Kahneman (1981), https://doi.org/10.1126/science.7455683. Different metrics are not equivalent descriptions in a framing-experiment replication. Screenshot: presentation/assets/career.png.

## 5. Who gets the credit? (3:00-3:55)

Demo cue: TAB 4 — Pre-opened Rich Ross executive timeline. At the relevant phrases, point to April 2012 departure, May 2012 release, and February 2011 planning. Pause briefly after the group-project joke. Do not run the separate Nemo forecast question. Slide 5 is the fallback.

C is understanding. The executive files reveal a timeline after an initial judgment. Rich Ross left Disney in April 2012 after John Carter. The Avengers reached theaters the following month, but Disney had discussed its production plan in February 2011. It is Hollywood’s version of a group project: the person presenting does not necessarily deserve all the credit. The chronology adds context without proving who caused the outcome. Sources and explanations let users check the story instead of accepting a headline.

Sources and boundaries: Primary source: Disney 2011 Investor Conference transcript, February 17, 2011, pp.19-20 (Kevin Feige describes planned April production and May 2012 release): https://thewaltdisneycompany.com/app/uploads/ir/2011/events/ic/2011_Investor_Conference_Transcript_FINAL.pdf. Contemporary departure reporting with Ross/company statement, April 20, 2012: https://www.thewrap.com/rich-ross-out-walt-disney-studios-chairman-37166/. Disney May 8, 2012 earnings report discusses Avengers opening and the studio loss primarily reflecting John Carter: https://thewaltdisneycompany.com/press-releases/y12-q2-earnings/. These selected facts do not estimate Ross’s causal contribution. Portrait: public/assets/rich-ross.jpg, source D23/Disney, rights recorded in media manifest.

## 6. Curiosity, with evidence (3:55-4:35)

Demo cue: FINAL SLIDE — Switch to slide 6, or stay on the executive timeline if switching would interrupt you. Describe participant feedback, newer independent data, then locked forecasts. Finish by 4:35; the five-minute limit leaves a 25-second buffer.

After this presentation, I’ll gather participant feedback and revise confusing parts. Next, I want newer, independently sourced data. A later version could lock forecasts before a film opens, allowing a fairer comparison of audience, model, and recorded expert judgments. That comparison has not happened yet. I developed the prototype with documented AI assistance. The project remains a way to explore my entertainment curiosity while learning how data and communication shape the stories we believe.

Sources and boundaries: Implemented local prototype: v0.6.0-local on work/comm502-final. Public demo remains v0.4.0 until explicitly published. The volunteer protocol and reflection are prepared; no participant sessions or learning effect are claimed. AI assisted research, implementation, debugging, and tests; Karan shaped questions, use cases, and design iteration. Public source: https://github.com/kv304/hollywood-luck-lab. Public overview: https://kv304.github.io/hollywood-luck-lab/portfolio.html. Future versions are proposed, not implemented: after-class participant review, independently sourced newer data, and locked forecasts recorded before release under comparable targets, time windows, and scoring rules.
