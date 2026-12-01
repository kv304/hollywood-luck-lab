# Volunteer usability and comprehension review

Status: prepared December 1, 2026. No sessions or participant results have been collected.

## Purpose

Find confusing navigation and explanations before the final submission. This small, formative review cannot establish a causal learning effect or population engagement rate. The in-app quiz provides feedback, not an experiment.

## Setup and consent

Invite 3-5 willing peers with different levels of film/data familiarity. Use anonymous session labels P01, P02, etc. Do not collect names, emails, age, account information, or identifying comments. Participation is voluntary and may stop at any time. Ask permission before taking anonymous written notes. Do not record audio/video or upload responses by default.

Suggested introduction: “I am reviewing a class prototype. I am testing the interface, not your film knowledge. You may skip anything. May I take anonymous notes about confusing steps? Please avoid sharing personal information.”

Use the local working branch at http://127.0.0.1:8766/index.html. The public GitHub demo still contains v0.4.0 until this iteration is approved for publishing. Allow about 10 minutes per person. Start a fresh tab for each person. Do not clear anyone else's saved scores. Do not describe the theories or explain the controls before the first tasks.

## Initial open questions

Ask for a brief answer without correcting it yet:

1. What would “70% chance of clearing a box-office mark” mean?
2. Does gross three times production budget establish profit? Why?
3. What evidence would you need before crediting a newly appointed executive for a hit?

Record the gist only. Mark each answer 0 (missing/incorrect), 1 (partial), or 2 (distinction explained). Use the same criteria below, without telling the participant the scoring rule.

## Tasks and observations

1. Find the game and make one forecast without model help. Ask what they expected the slider and score to mean. After the reveal, ask them to find the model explanation and reliability check. Record whether they find each independently, need a hint, or cannot find it.
2. Find a familiar person. Ask them to compare total gross with gross/budget and explain whether the standout film changes. Ask them to draw a five-film reel and identify what the selection omits. Record if they treat a credited film's gross as personal earnings or causal achievement.
3. Choose an executive case. Ask them to reveal the timeline and identify the distinction between appointment, development, and release. Record whether they infer individual causal responsibility from timing alone.
4. Let them find the optional theory guide and reflection. Record how they navigate before offering the four-stop tour. If they choose the tour, note any confusion with next, previous, finish, or close.

Record approximate task duration only when useful for identifying friction. Do not turn the small convenience sample into a conversion funnel or general success rate.

## Debrief and interpretation

Repeat the three initial open questions, then ask: “What was confusing?”, “What evidence changed your initial impression?”, and “What would make you stop using this?” Ask whether the quiz wording or answer choices gave away the distinction.

Scoring anchors:

- Probability: 0 means certain outcome, profit percentage, or a single result validating the estimate. 1 recognizes uncertainty. 2 explains that reliability concerns outcomes across relevant repeated forecasts.
- Gross/profit: 0 equates the gross multiple with profit. 1 says costs are missing. 2 identifies at least one missing category or distribution share and avoids a profit conclusion.
- Causal credit: 0 assigns credit from appointment/release dates alone. 1 asks for the production timeline. 2 also recognizes teams, other decisions, or a counterfactual comparison would be needed for causal attribution.

Record before/after answers descriptively. Same-question practice, prompting, self-selection, prior knowledge, and exposure to feedback prevent a causal learning claim. Report missing tasks and dropouts, and avoid claiming learning from the quiz score alone. Do not invent responses or fill in a sample success rate.

## Notes template

Copy this section per session after consent:

- Session label:
- Version/commit:
- Anonymous note-taking consent: yes/no
- Prior familiarity volunteered in broad terms, if relevant:
- Initial probability / profit / credit interpretation (0-2 each, with short evidence):
- Task 1 independent / hint / blocked; confusion:
- Task 2 independent / hint / blocked; confusion:
- Task 3 independent / hint / blocked; confusion:
- Task 4 navigation and optional tour observations:
- Debrief interpretation and explanation:
- Most consequential issue:
- Severity: 1 cosmetic, 2 friction, 3 blocks understanding, 4 misleading data/claim
- Proposed change:
- Follow-up check:

Keep raw notes outside the public repository (for example under ignored `artifacts/private-review/`). A report may contain a de-identified summary only after reviewing it for identifying details. Exporting the app's reflection is optional and initiated by its user; the app sends no responses to the owner.
