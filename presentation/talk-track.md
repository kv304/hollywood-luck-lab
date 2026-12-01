# Hollywood Luck Lab: 4 minute 30 second talk

Prepared December 1, 2026. Six slides. Target 4:30 with a 30-second buffer before the professor’s five-minute maximum. 496 spoken words. At 125 words/minute the script takes about 4.0 minutes before pauses. Rehearse with a timer; timing is a plan, not a measured rehearsal. Use screenshots for the main run. If you choose a live action, replace the corresponding narration rather than adding another demo.

## 1. Hollywood Luck Lab (0:00-0:35)

I chose this project because I want to combine entertainment, data science, and communication. Film reputations often come down to a hit, a flop, or a famous name. I wanted to build an experience where people make that judgment, inspect evidence, and notice what the original impression leaves out. Hollywood Luck Lab grew from my learning blog proposal into an interactive product.

Sources and boundaries: Project direction and implementation: README.md and DESIGN_NOTES.md. Inception reference artwork: public/assets/inception.jpg; source and rights recorded in public/assets/manifest.json. Independent educational use, no studio endorsement.

## 2. One forecast, then a second look (0:35-1:20)

The first interaction asks one concrete question: what chance does this film have of grossing two and a half times its production budget? A user makes a call, can open model evidence, and then sees the historical result beside the original forecast. Familiar posters provide an entry point. The sequence draws on intuitive and deliberate thinking, while optional explanations let readers choose how much detail to inspect. The score rewards probabilities across outcomes. Five familiar films cannot establish forecasting skill.

Sources and boundaries: Screenshot: current local forecast game, captured December 1, 2026. Course source: COMM 502 Week 3 cognition slides; Kahneman (2011), Thinking, Fast and Slow, chapter 1. Target definition and scoring: public/studio.js and methodology.html. Poster rights remain with their owners.

## 3. Framing in the career explorer (1:20-2:05)

The career explorer asks what happens when we change the yardstick. In this historical Tom Cruise selection, Ghost Protocol has the largest reported gross, while Top Gun has the largest gross-to-budget multiple. The records stay the same, but the metric changes what stands out. A separate shuffle draws five real credits from the same career, making selective evidence visible. That connects to availability and confirmation bias. It demonstrates selection variability, without diagnosing a person or measuring their talent or luck.

Sources and boundaries: Screenshot and figures: current local career explorer, TMDB 5000 historical snapshot, 30 selected Tom Cruise credits from 1983-2015. Not a complete or current filmography. Career source: public/data/people.json and research-catalog.json. Framing reference: Tversky & Kahneman (1981), https://doi.org/10.1126/science.7455683. Different financial metrics are not equivalent formulations in a replication of that study.

## 4. Theory shapes the interaction (2:05-3:10)

I have organized the design around Professor Morten’s three questions. For engagement, recognition and a short challenge invite someone to begin. For interaction, the metric switch and film reel put framing and selective evidence into something the user can manipulate. For understanding, forecasts remain beside outcomes and executive files unfold chronologically. An appointment, a development decision, and a release can happen years apart. The new theory guide explains these connections after the interaction, and a three-question reflection checks probability, profit, and causal credit. These are design hypotheses. I have prepared a volunteer review, but I have not yet collected evidence of a learning benefit.

Sources and boundaries: Professor Morten’s A/B/C feedback supplied by the user. Course: Week 3 cognition slides; Kahneman (2011), assigned chapters 1, 14-15. Design mapping and limitations: research/theory-design-map.md. Executive source reporting is linked in each public case. No completed participant review or causal effect is claimed.

## 5. Evidence and remaining uncertainty (3:10-3:50)

The prototype also lets users inspect the model’s limitations. I ran a separate chronological calibration experiment, comparing unchanged probabilities with two mapping methods. At the standard target, the selected method raises the probability score from about seventy-four point nine four to seventy-five point two six. Both arms use the same frozen base model. At the harder five-times target, the result gets slightly worse. These historical test films have already appeared in the project, so I still need an external sample. The game’s existing forecasts remain unchanged.

Sources and boundaries: public/data/calibration-experiment.json. Fixed richer logistic C=0.1. Mapping selection: base <=2000, mapping 2001-04, validation 2005-08. Final: base <=2004, mapping 2005-08, test 2009-13 (538 films). Equal-weight decreasing projection applied to both arms. Score = 100*(1-Brier error), higher is better. Default target 2.5x: 74.93544 vs 75.26075. Calibration reference: https://scikit-learn.org/stable/modules/calibration.html. Test reuse, retrospective records, sample size, shared teams/franchises, and incomplete coverage limit interpretation.

## 6. What remains (3:50-4:30)

My next step is to run the prepared volunteer tasks and identify where people get confused. Can they explain probability without turning it into certainty, distinguish gross from profit, and ask for evidence before assigning executive credit? I will revise the explanations from that feedback and seek a new dated sample for model evaluation. I developed the prototype with AI assistance and documented the source and checks. The main question I want feedback on is whether the interactions make the communication concepts clear enough.

Sources and boundaries: research/usability-protocol.md: prepared, not yet run. Source repository: https://github.com/kv304/hollywood-luck-lab. Published overview: https://kv304.github.io/hollywood-luck-lab/portfolio.html. At preparation time, public v0.4.0 and local work/comm502-final differ. New work remains local, as requested. AI assisted research, implementation, debugging, and tests; Karan defined questions and iterated the experience.
