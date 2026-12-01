# Hollywood Luck Lab: curiosity, evidence, and interpretation

Six slides. Target 4:35 including transitions, with a 25-second buffer. 522 spoken words (about 4.2 minutes at 125 words/minute before pauses). Rehearse aloud with a timer. Each demo action replaces its screenshot walkthrough; do not narrate both. Participant feedback follows the presentation.

## 1. Hollywood Luck Lab (0:00-0:30)

Demo cue: Open on the title. State the personal question before describing features.

I have always been curious about the entertainment industry: why some films become hits, why certain people acquire reputations for success, and who gets the credit. Hollywood Luck Lab is one way of exploring that curiosity. I wanted to understand how data and communication theory can help examine the stories we hear about Hollywood. The demo follows three questions: would I back this film, what counts as success, and who deserves credit?

Sources and boundaries: Personal motivation supplied by Karan in this conversation. Project is a working USC COMM 502 prototype. Cover artwork: public/assets/avengers.jpg, original source and rights in public/assets/manifest.json.

## 2. Would you back Inception? (0:30-1:25)

Demo cue: Demo: take the chair, make one forecast, reveal, then open “Why this forecast?” and “Rebuild this 39% estimate.” Use the slide as the offline fallback.

Start with Inception. Recognizing the film immediately brings an opinion to mind. The game asks for a probability of clearing two and a half times production budget. Its historical outcome was about 5.2 times budget, but the model estimated 39 percent. I can open the actual calculation: a synthetic reference, then learned associations for budget, genre, release information, and earlier credits. Those associations explain the number without explaining what caused the result. This sequence draws on intuitive and deliberate thinking: make an initial call, then inspect the evidence.

Sources and boundaries: Default-target current model: richer logistic C=0.1 fitted through 2008. Source: public/data/model-audit.json, exact grouped intercept/coefficient/standardized-input reconstruction for Inception. Model reference is the training-mean feature vector, not a real movie or empirical base rate. Percentage steps depend on order. Original financial outcome: public/data/movies.json, FiveThirtyEight historical snapshot. Gross/budget is not profit. Course: COMM 502 Week 3 cognition slides and Kahneman (2011), chapter 1.

## 3. What counts as a hit? (1:25-2:15)

Demo cue: Demo: Data room, Same question. Later films. Compare the 2.5× target, then change to 5×. The slide shows all three targets together.

The model needs scrutiny too. I froze the existing choices and tested them on 256 later films from 2014 and 2015. Read across each row: a higher probability score is better. At two and a half times budget, richer context scores slightly worse than giving every film the earlier overall chance. At five times budget, it scores better. Those are different questions, so their scores should not be compared directly. The evidence changes with the definition of a hit. This is a historical stress test using a different financial source, with uncertainty and incomplete coverage.

Sources and boundaries: public/data/model-audit.json and research/later-period-protocol.md, recorded before this cohort’s first performance calculation. All models/thresholds reported in app. Original choices selected on 2005-08; main models fitted through 2008. Later cohort: 256 of 454 TMDB catalog records in 2014-15 with positive finances; 198 excluded for missing/nonpositive financial fields. Financial source changes from FiveThirtyEight to TMDB; the catalog was previously used in the career explorer. This is a later-period stress test, not a new independent source. Score=100*(1-Brier error), higher is better; yes/no cutoff=0.5. Paired richer-minus-constant score interval includes zero. No dated expert forecasts were collected and no model is promoted after this test.

## 4. What makes a career look successful? (2:15-3:00)

Demo cue: Demo: People, Tom Cruise, switch “Chart metric” between reported gross and gross/budget. A five-film shuffle is optional if time remains.

That raises a second question: what do we mean by success? In the selected Tom Cruise filmography, Ghost Protocol has the largest reported gross, while Top Gun has the largest gross-to-budget multiple. Changing the yardstick changes the standout. That is where framing becomes part of the interface. The five-film shuffle also makes selective evidence visible. A few familiar examples can shape a reputation. These views invite a broader look, while keeping clear that the catalog is incomplete and neither metric establishes profit or talent.

Sources and boundaries: Current TMDB career snapshot: 30 selected Tom Cruise credits, 1983-2015. Largest reported gross in this selection: Mission: Impossible - Ghost Protocol, $694.7M. Largest gross/budget: Top Gun, 23.8×. Source: public/data/people.json and research-catalog.json. Course: Week 3 availability/representativeness, confirmation bias; Kahneman (2011), assigned chapters. Tversky & Kahneman (1981), https://doi.org/10.1126/science.7455683. Different metrics are not equivalent descriptions in a framing-experiment replication. Screenshot: presentation/assets/career.png.

## 5. Who gets the credit? (3:00-3:55)

Demo cue: Demo: use the pre-opened Rich Ross executive timeline. Point to 2011 planning, April 2012 departure, and May 2012 release.

Then there is the story we tell about the person in charge. Rich Ross left Disney in April 2012 after John Carter. The Avengers reached theaters the following month. But Disney’s own investor presentation had discussed the Avengers production plan in February 2011. The timeline makes a simple credit-or-blame headline harder to sustain. It does not prove that an executive was unlucky or reveal what would have happened under different leadership. The design asks users to make a judgment and then inspect the chronology, distinguishing a convincing narrative from evidence of individual responsibility.

Sources and boundaries: Primary source: Disney 2011 Investor Conference transcript, February 17, 2011, pp.19-20 (Kevin Feige describes planned April production and May 2012 release): https://thewaltdisneycompany.com/app/uploads/ir/2011/events/ic/2011_Investor_Conference_Transcript_FINAL.pdf. Contemporary departure reporting with Ross/company statement, April 20, 2012: https://www.thewrap.com/rich-ross-out-walt-disney-studios-chairman-37166/. Disney May 8, 2012 earnings report discusses Avengers opening and the studio loss primarily reflecting John Carter: https://thewaltdisneycompany.com/press-releases/y12-q2-earnings/. These selected facts do not estimate Ross’s causal contribution. Portrait: public/assets/rich-ross.jpg, source D23/Disney, rights recorded in media manifest.

## 6. Curiosity, with evidence (3:55-4:35)

Demo cue: Close with what exists and what you will learn from classmates after the presentation. Do not add a second live demonstration.

The project brings me back to my original curiosity. Data can support an intuition, complicate it, or expose weaknesses in my own model. Communication theory helps me design how someone encounters and interprets that evidence. Familiar films invite engagement, interactive choices give the user control, and explanations make the limits visible. After this presentation, I will gather participant feedback and revise what remains confusing. A genuinely independent financial source and dated expert forecasts would let me ask stronger research questions. This is a working prototype developed with documented AI assistance.

Sources and boundaries: Implemented local prototype: v0.6.0-local on work/comm502-final. Public demo remains v0.4.0 until explicitly published. The volunteer protocol and reflection are prepared; no participant sessions or learning effect are claimed. AI assisted research, implementation, debugging, and tests; Karan shaped questions, use cases, and design iteration. Public source: https://github.com/kv304/hollywood-luck-lab. Public overview: https://kv304.github.io/hollywood-luck-lab/portfolio.html.
