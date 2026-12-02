# COMM 502 presentation

## Current story/demo revision

The current presentation is the existing editable Page at https://chatgpt.com/space/page_5ff726a6e2288191964080e07bf038ed. Its closing-slide notes were updated in place to include the theory/data recap and fuller supporting notes; the original six slides and their element IDs are preserved, with a seventh reference slide appended for Q&A. The earlier PowerPoint files remain saved copies of v0.6.2, before these updates. Export the current Page if a new PowerPoint copy is needed.

Use the 449-word `rehearsal-script.md` for the timed talk. The speaking copy includes exact tab/action cues. `live-demo-runbook.md` explains the four-tab setup and timed route; `modeling-in-plain-english.md` prepares you for model questions. `development-principles.md` explicitly names ELM, System 1/System 2, framing effects, availability/representativeness, confirmation bias, and attribution reasoning, with sources and design mappings. Slide 7 contains the concise theory/data reference for Q&A; `theory-reference-slide.json` preserves its content. The development-principles file contains the fuller theory/data notes for Q&A; these are not another spoken section. `story-talk-track.md` includes the same supporting material and evidence notes. `rehearsal-script.json` is the shared script source. The six-scene story targets 4:40 with a 20-second buffer. It opens with the Mark Canton vignette, follows one film forecast, the later-period model comparison, career framing, and executive chronology, and closes with the design principles and next steps. Participant feedback follows the presentation. `page-sync.json` records the saved Page revision and notes hash. `build_story_deck.mjs` and `add_theory_reference.mjs` preserve the local seven-slide rebuild source for future use; it was not used to replace the current Page or edit its earlier PowerPoint copies.

## Earlier v0.5.0 presentation

Six slides, a 496-word narration, and a target of 4 minutes 30 seconds. The professor's maximum is five minutes. The script covers the project, why Karan chose it, theory integration, current evidence, and remaining work. Timings are planned; rehearse aloud with a timer.

The final editable PowerPoint is versioned alongside this README, with an identical delivery copy in the private class workspace at `../Final/Hollywood_Luck_Lab_COMM502_Presentation.pptx` relative to the repository root. Source and image citations are in each slide's speaker notes. `talk-track.md` contains the timed script and evidence boundaries.

## Rehearsal sequence

1. Project and motivation, 0:00-0:35.
2. One forecast and optional evidence, 0:35-1:20.
3. Career framing and selective evidence, 1:20-2:05.
4. Course theory and the professor's A/B/C priorities, 2:05-3:10.
5. Separate calibration investigation and limits, 3:10-3:50.
6. Volunteer review, revisions, and external validation, 3:50-4:30.

Use the screenshots in the deck for the timed run. If you choose one short live interaction, replace a section's spoken walkthrough instead of adding time. Keep the final 30 seconds as a buffer, not an extra slide.

## Optional local demonstration

From the repository root, run `python3 -m http.server 8766 --bind 127.0.0.1 --directory public`.

- Forecast: http://127.0.0.1:8766/index.html#play
- Career explorer: http://127.0.0.1:8766/index.html#people
- Theory guide and reflection: http://127.0.0.1:8766/index.html#theory
- Calibration disclosure: http://127.0.0.1:8766/index.html#data-room

Suggested 20-second action: select a familiar career and switch gross/budget to reported gross. Explain what changed and why. Avoid completing all five forecast rounds during a five-minute presentation.

The published demo remains v0.4.0 until the user authorizes publishing this branch. It does not yet contain this local iteration's tour, reflection, theory guide, or separate calibration panel. The final slide labels that distinction. No completed user review or causal learning result is claimed.

## Rebuilding

`build_deck.mjs` uses the Codex bundled `@oai/artifact-tool`, with native editable text and embedded real interface screenshots. Set `LUCK_ARTIFACT_RUNTIME` to that package directory, then run it with the bundled Node executable from the repository root. Its captures are versioned under `presentation/assets/forecast.png` and `career.png`; refresh them through the browser before rebuilding. It writes previews, a candidate PowerPoint, and the narration. Final deliverables require visual review and package/layout validation. The cloud slide editor rejected saves during this session, so this iteration uses the local PowerPoint fallback.
