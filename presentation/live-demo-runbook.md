# Hollywood Luck Lab: live presentation route

449 spoken words. Planned finish: 4:40, including clicks and brief pauses; maximum: 5:00. Rehearse aloud with the actual laptop and a timer. Read `rehearsal-script.md`; the bracketed cues are not spoken. `story-talk-track.md` adds sources and evidence boundaries.

## Prepare before class

Open the updated six-slide deck in presentation mode, starting on slide 1: Mark Canton, the three posters, and Over $1.1B. Keep slide 6 ready for the close. Canton is a presentation vignette, not an app dossier; do not search for him in the executive browser.

Use the current local demo, not the older public release. Start the server if needed:

```sh
python3 -m http.server 8766 --bind 127.0.0.1 --directory "/Users/karanverma/Documents/USC_classes/COMM502/hollywood-luck-lab/public"
```

Prepare four browser tabs, left to right:

1. **Inception game:** http://127.0.0.1:8766/index.html#play. Select Posters on and click Take the chair before class. Leave the first Inception forecast ready, without locking a prediction. Keep its probability controls visible; skip the homepage tour.
2. **Model check:** http://127.0.0.1:8766/index.html#model-stress-test. Start at 2.5x and position the Same chance and Current richer context rows with the gross-mark selector nearby.
3. **Career:** http://127.0.0.1:8766/index.html#people. Search Tom Cruise, open his profile, select Reported gross, and position the comparison insight with its metric selector nearby.
4. **Executive:** http://127.0.0.1:8766/index.html#case-files. Select Rich Ross, choose Need more evidence, and Reveal the next chapter before class. Position the 2011-2012 timeline in view. You are explaining this chronology, not running the separate Captain Nemo forecast question.

Do not refresh after preparing the tabs; refreshing clears these selections. Slide 7 is the theory/data reference for Q&A after the timed talk. Stop the narration on slide 6; do not add a seventh timed scene. Keep the deck available throughout. If a click stalls, switch to the corresponding slide and continue; do not narrate both versions.

## Script-to-screen cues

| Time / spoken cue | Screen and action | Limit |
| --- | --- | --- |
| **0:00-0:55:** “Imagine getting fired…” | **Slide 1.** Show the three posters while naming the films. Point to 1996 for the dismissal, then Over $1.1B for combined gross. Pause after the contract joke. At “Before judging Hollywood’s executives,” switch to browser **Tab 1**. | One slide, no audience vote or source browsing. |
| **0:55-1:50:** “A is engagement…” | **Tab 1: Inception.** At “I enter 60 percent,” choose 60% and Lock my forecast. Point to the separate user/model forecasts, then the recorded 5.2x outcome. At “inspect the calculation,” choose Why this forecast? and expand Rebuild this 39% estimate. | One movie only. Do not read every calculation row. **Slide 2** is the fallback. |
| **1:50-2:30:** “My model also needs a performance review…” | **Tab 2: later-film test.** At 2.5x compare Same chance 75.22 with richer context 74.62. At “better at five times,” change to 5x: 82.37 versus 84.44. Compare within each target. | Skip the other model rows and detailed intervals. **Slide 3** is the fallback. |
| **2:30-3:10:** “B is interaction…” | **Tab 3: Tom Cruise.** Point to the historical selection insight. At “Changing the measure,” switch from Reported gross to Gross / budget. Mention the five-film shuffle without running it. | Do not change actors, open films, or shuffle. **Slide 4** is the fallback. |
| **3:10-4:00:** “C is understanding…” | **Tab 4: Rich Ross.** Point to April 2012 departure, May 2012 release, and then the earlier February 2011 planning entry. Pause after the group-project joke. | No Nemo side task or external source pages. **Slide 5** is the fallback. |
| **4:00-4:40:** “The ideas behind the design…” | **Slide 6**, or stay on the timeline if switching would interrupt you. Briefly recap the theories and data rules. At “Next comes,” point to feedback, newer independent data, and future locked forecasts. End on the evidence question. | Finish with 20 seconds remaining. No reflection quiz during the talk. |

## Timing and recovery

The spoken script takes about 3:36 at 125 words per minute before clicks and pauses. The 4:40 plan allows roughly 64 seconds for those actions; this is a planning estimate, not an observed rehearsal. One short pause after each joke is enough. Continue if nobody laughs.

If you reach **3:50 before the executive scene**, use the short ending below from slide 5 and move straight to slide 6:

> “Rich Ross left Disney in April 2012; Avengers opened in May, after a production plan discussed in 2011. The timeline adds context without proving who caused the result. Next: participant feedback, better data, and forecasts locked before release.”

That is 38 words (about 20 seconds at 125 words/minute), leaving space to close before five minutes. If an action fails, switch to its slide immediately; do not troubleshoot during the presentation.

Keep the theory guide, reflection, full movie archive, all case files, downloads, and detailed model checks for questions afterward.

## Keep the claims precise

- The Canton example concerns a slate developed under an earlier team; the three hits do not prove he alone created their success, that dismissal was wrong, or that randomness was the only explanation.
- The $1.1B statement concerns combined worldwide theatrical gross, not studio revenue or profit. Source and historical totals are in slide 1 notes and `rehearsal-script.json`.
- Your slider choice does not enter the model. The app compares two separate forecasts with an already recorded historical outcome.
- Model explanations describe fitted associations, not causes. The later sample is a stress test from an existing catalog with a changed financial source, not an independent external benchmark.
- No dated expert forecast comparison or completed participant study is claimed. Gather participant feedback after the presentation using the prepared volunteer protocol.
