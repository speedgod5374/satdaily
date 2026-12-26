# SAT Daily • SAT Daily upgrade

## Resume here

index.html is the complete, editable standalone app. No build or server is required. Open as a web page with JavaScript enabled. The original upload was left unchanged. To move existing activity across file paths or origins, export in SAT Daily settings and restore in SAT Daily settings. Old backups contain SAT records only. Export a SAT Daily backup to include courses and new sessions. Browser storage does not sync across devices.

## Content inventory

| Course | Lessons | Fixed entries | Generator registrations |
|---|---:|---:|---:|
| Digital SAT | 27 | 122 | 4 |
| Honors Precalculus | 10 | 36 | 3 |
| AP Calculus AB | 13 | 52 | 9 |
| AP Calculus BC | 19 | 76 | 11 |
| Biology | 14 | 56 | 4 |

Totals are 83 lessons, 342 fixed entries (290 distinct prompts) and 31 generator registrations (22 distinct templates). BC incorporates AB. These are original practice materials and selected course topics. Coverage is incomplete, especially AP free response, experimental reasoning, deeper precalculus modeling and advanced SAT math. Difficulty labels are author estimates, not psychometric calibrations.

## Code landmarks

Search inside the final script. The CSS and first script bundle Allo and KaTeX 0.16.11. Do not rewrite the encoded assets. The last script is plain JavaScript.

- Q, STEPS, PRECALC, LESSONS, MORE and LQ retain SAT Daily item order. The original application is embedded in classic() for its path, score tracking, settings and mocks.
- add, block, lessonSet, applied and readingSets construct lessons. item uses the first choice as the key. Display order is shuffled. gen validates the solution and rejects ambiguous distractors. New generators must supply a numerical check.
- Never reorder stored lesson IDs, question IDs, course indices or generator keys. Before adding built-in entries, migrate existing custom course indices and IDs or introduce permanent string IDs. Back up before testing changes.
- satnb holds original SAT records. satnb_courses holds course JSON. folio.v1 contains attempts, completion, tests, active sessions, module queues and course scope. Progress is local. Avoid simultaneously editing in multiple tabs.
- record schedules errors for the following day and correct responses after two days. Successive correct reviews double the interval up to 60 days. queue uses latest attempts. Mastery is the mean of per-skill correct counts divided by attempts with a minimum denominator of four. Coverage means lessons attempted. Checkpoints are excluded from speed calculations.
- plan prioritizes due, weak and untouched lessons. pick and adjust select exercises. showQ and finish handle navigation, marking, handwritten work and wall-clock deadlines. fullSAT uses 27/27/22/22 questions with 32/32/35/35 minutes. Fixed modules, no scaled score or official adaptive routing. Classic estimates are unofficial.
- analytics uses actual logs. Historic SAT summaries lack detailed timing and are used only for supported aggregates. A full backup restore replaces state, while original imports replace only satnb.

## Verification completed

Chromium desktop 1280 × 850 and mobile viewport 390 × 844. Checked all lesson widths and fixed question KaTeX rendering, skill coverage, 31,000 generated variants, lesson checkpoints, practice feedback, scratchpad strokes, review due and resolution, timed flag and reload, expiry and grading, full test transitions with 98 distinct prompts, integer input grading, adaptive completion, analytics, creation and reload of custom courses, both backup formats and classic diagnostic rendering. Full-test transitions were accelerated. Physical iOS Safari was not tested.

## Framework references and next priorities

- [Digital SAT structure](https://satsuite.collegeboard.org/sat/whats-on-the-test/structure)
- [Precalculus framework used as a topic reference](https://apcentral.collegeboard.org/media/pdf/ap-precalculus-course-and-exam-description.pdf)
- [Calculus AB and BC](https://apcentral.collegeboard.org/courses/ap-calculus-bc)
- [NGSS life sciences](https://www.nextgenscience.org/)

Map remaining objectives against course descriptions and the student's local Honors syllabus. Add multi-step free responses, richer data interpretation, independent teacher review and test coverage for migrations. Test mobile Safari file handling and storage limits. Keep the current app portable and free of remote runtime dependencies except the optional Desmos link.
