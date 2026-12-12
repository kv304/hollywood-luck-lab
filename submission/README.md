# COMM 502 final submission

Instructions reviewed December 11, 2026. This folder records the submission requirements and the source of the final course-context paper. The user subsequently authorized publishing app release v0.7.0 and updating the paper's access links.

## Deliverables and deadline

- Due **December 11, 2026, at 11:59 p.m.**, through the final-assignment link on Brightspace. Use email only if the assignment link fails.
- Submit **PDF or DOC/DOCX**. Presentation materials are not required for upload.
- The main paper must be **10-15 pages**, excluding the title/front matter, references, and appendices.
- Use **12-point Times New Roman and double spacing throughout**, with APA writing, in-text citations, and references. The draft also uses US letter paper, one-inch margins, and student-paper page numbers.
- Include a project summary; a detailed product description; at least two theories covered in class, with why and how they apply; and an account of data collection, analysis methods, and tools.
- Include data ethics: collection practices, possible analytical harms, and possible misuse of the tool.
- Cite **class materials first**. Use outside sources where the class materials do not substantiate the specific claim.
- Put product images, visualizations, and tables in appendices, with cross-references in the main text.
- A working implementation is optional under the assignment. The paper must explain deliberate, audience-targeted design rather than merely list features or model scores.

Source pages: purpose and scope, p. 1; required content and theory/citation expectations, p. 2; format, data ethics, appendix placement and submission, p. 3; presentation guidance and theory categories, pp. 4-5. `requirements.json` records the source path, hash, and extracted requirements. A private source-PDF copy is preserved in the class workspace under `Final/Submission/`; it is not copied into the public repository.

The new instructions recommend at most 4-5 presentation slides, preferably fewer, within a strictly enforced five minutes. The earlier six-scene presentation and seventh reference slide predate receipt of this file. The user has already presented, and slides need not be submitted. Do not retroactively claim compliance with that slide-count recommendation.

## Current paper and requirement coverage

The private output folder is `/Users/karanverma/Documents/USC_classes/COMM502/Final/Submission/`.

| Requirement | Draft coverage |
| --- | --- |
| Introductory summary and rationale | Opening section and personal entertainment/data interests |
| Detailed product description | Forecast game, outcomes, model explanation, career explorer, executive timeline, data room |
| At least two class frameworks | Week 3 cognition / System 1-System 2 and Week 10 HMC / TIME-HAII; framing, heuristics, affect and the datafied self supply additional applications |
| Sources from class first | Nine verified Morten Bay lecture PDFs and assigned Kahneman readings anchor the theory discussion |
| Practical design mapping | Connected prose and Appendix B |
| Data collection, methods and tools | Source snapshots, exclusions, joins, chronology, Python/NumPy/scikit-learn and static interface pipeline |
| Data contribution and findings | Inception example, base-rate comparison and fixed later-period evaluation |
| Data ethics | Coverage, financial misinterpretation, reputational harm, media/data permissions, privacy and AI assistance |
| Body page limit | 14 pages, printed pages 2-15 |
| APA and required format | 12-point Times New Roman, double spacing, 19 references |
| Images and tables outside body | Three figures and two editable tables in Appendices A-C |
| Feedback | User-reported Kahneman attribution comment incorporated cautiously |
| Survey findings | No completed responses; no invented or simulated participant evidence |

The final file has 22 pages including title, references, and appendices. `review-status.json` records the inspected layout and output hashes. Both the Word and PDF versions contain the same text and evidence. Preparing these files is not a claim of submission.

## User perspective incorporated

- Difficulty accessing usable and comparable entertainment data.
- Greater uncertainty about personal forecasts when the outcome is unfamiliar.
- Caution about rich stories or complex models when a simple baseline is competitive.
- Interest in converting subjective debates into explicit, measurable questions, while keeping the definition of success and causal limits visible.
- Future interest in all three: marketing and actual profitability; aggregate streaming viewership/retention; executive greenlight decisions and production timelines. None is represented as an implemented or fully available dataset.

## Final review and upload

- [x] Read and visually inspect the complete assignment instructions.
- [x] Prepare a complete paper with no fabricated survey observations.
- [x] Verify the body length, required styles, numeric table values, and working document hyperlinks.
- [x] Render and inspect every page; retain earlier draft renders privately.
- [ ] Karan reviews the wording, especially personal reflection on printed pages 14-15.
- [ ] Karan uploads the chosen PDF or DOCX to Brightspace and checks its submission receipt.

The user chose to upload personally. No Brightspace action or email has been performed. The user separately authorized GitHub publication of v0.7.0 on December 11. The final paper describes this release and includes direct portfolio, demo, methodology, and code links, plus a short navigation sequence. Deployment verification is recorded separately from the paper-content review.

## Rebuild

Use the Codex bundled Python runtime with `python-docx` and the documents skill renderer. `build_final_paper.py` reads `paper-body.md`, the checked-in captures, and the current model audit. It writes the editable Word paper into the private output folder. Render it with `render_docx.py --emit_pdf`, inspect all pages, and copy only the verified PDF into the output folder. The final PDF must be checked again after content changes because page count and figure placement can shift.


## Expanded lecture review

The final outputs end in `Final_Paper.pdf` and `.docx`; both earlier draft pairs are preserved. The revision incorporates the supplied Week 9 CMC/AIMC deck (warranting), Week 11 privacy deck (aggregation, exclusion, privacy paradox and epistemic inequality), and Week 13 ethics deck (consequentialist, duty and virtue perspectives). Week 6 adds the knowledge illusion; Week 7 supports a clearly proposed collaboration-network extension. No network analysis or correction-request feature is claimed as implemented. The selected concepts and source hashes are in `lecture-review.json`. New course PDFs are preserved privately in the class folder, not committed to the repository. The Week 11 source retains its original COMM 513 cover; the paper cites its actual week/topic and institution without relabeling that cover.
