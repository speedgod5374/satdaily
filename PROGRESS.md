# SAT Daily

## Resume here

index.html is the complete, editable standalone app. No build or server is required. Open as a web page with JavaScript enabled. The app uses the Home, Practice, Review, Progress and Settings tabs from ee8a4180. Choose a course in the header. Home includes a study plan and All lessons. Practice opens adaptive sets, the set builder and timed assessments. Progress opens detailed analytics, including the all-course view. To move existing activity across file paths or origins, export in SAT Daily settings and restore in SAT Daily settings. Old backups contain SAT records only. Export a SAT Daily backup to include courses and new sessions. Browser storage does not sync across devices.

## Interactive article pilot · December 25, 2026

Systems of equations (SAT lesson 12) uses articles, articleBody and mountArticle. Blocks contain a heading, math paragraphs, step arrays and an optional graph initializer. Checks use prompt, choices, zero-based key and reasoning. Five ungraded checks replace one another. folio.v1 articles[12] now stores section-relative position, check index and choices. Retry clears only these choices. Go to checkpoint skips them. The original checkpoint, saved completion and practice bank are unchanged.

Refinement adds scoped reading styles, disguised systems, parameter cases and original SAT-style checks. Checked algebra and keys, including both exceptional parameter values. Node with simulated DOM verified position and answer recovery on reload, the three graph presets, intercept slider, five checks, checkpoint handoff and shortcut, and standard rendering for lesson 13. The graph uses a square SVG and equal axis units. Physical phone layout remains unverified.

## Question bank and attempts · December 25, 2026

The standalone bank combines bundled items with satnb_courses on startup. Use Settings → Add course → Import SAT Daily course JSON. Existing question arrays still work. A unit title supplies the domain. Its questions array can also contain objects like these:

```json
[
  {"prompt":"Solve $2x=5$.","skill":"Equations","difficulty":2,"answer":2.5,"explanation":"Divide by two.","hints":["Isolate $x$."],"methods":["Check by substitution."]},
  {"prompt":"Which number is even?","skill":"Parity","difficulty":1,"choices":["3","4"],"answer":"4","explanation":"4 is divisible by 2."}
]
```

Use difficulty 1–3, a matching string answer for choices or a finite number for numeric entry (decimal, exact numeric equality). Hints and methods are optional string arrays. questionData normalizes fixed, generated and imported questions. Keep course and question order stable. Full backups include the custom bank.

showQ replaces the current question on Next. Untimed practice saves revealed hints and shows methods after checking. folio.v1 log entries include id, ok, answer, seconds, hintsUsed (count) and timestamp (Unix milliseconds at grading, submission for timed sets). Old entries remain unchanged. Fixed a pipe delimiter inside absolute-value notation that shifted the sine/cosine lesson's question and skill fields. Existing saved snapshots retain their original text.

Targeted Node checks with simulated DOM/storage covered 342 distinct fixed IDs, 31 generators, mixed course formats, old session resume, sequential practice, hints across reload, numerical and choice grading, checkpoint, review and timed submission. No live browser check for this update.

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

Search inside the final script. The CSS and first script bundle Geist (Google Fonts, OFL) and KaTeX 0.16.11. Do not rewrite the encoded assets. The last script is plain JavaScript.

- Q, STEPS, PRECALC, LESSONS, MORE and LQ retain SAT Daily item order. The original application is the shell. courseModel maps lessons to original SAT topic indices or the selected course’s units. path, dash, show and navigation render the main tabs. window.study contains the expanded engine, with draw rendering secondary screens in #view.
- add, block, lessonSet, applied and readingSets construct lessons. item uses the first choice as the key. Display order is shuffled. gen validates the solution and rejects ambiguous distractors. New generators must supply a numerical check.
- Never reorder stored lesson IDs, question IDs, course indices or generator keys. Before adding built-in entries, migrate existing custom course indices and IDs or introduce permanent string IDs. Back up before testing changes.
- satnb holds original SAT records. satnb_courses holds course JSON. folio.v1 contains attempts, completion, tests, active sessions, module queues and course scope. Progress is local. Avoid simultaneously editing in multiple tabs.
- record schedules errors for the following day and correct responses after two days. Successive correct reviews double the interval up to 60 days. queue uses latest attempts. Mastery is the mean of per-skill correct counts divided by attempts with a minimum denominator of four. Coverage means lessons attempted. Checkpoints are excluded from speed calculations.
- plan prioritizes due, weak and untouched lessons. pick and adjust select exercises. showQ and finish handle navigation, marking, handwritten work and wall-clock deadlines. fullSAT uses 27/27/22/22 questions with 32/32/35/35 minutes. Fixed modules, no scaled score or official adaptive routing. Score estimates are unofficial.
- analytics uses actual logs. Historic SAT summaries lack detailed timing and are used only for supported aggregates. A full backup restore replaces state, while original imports replace only satnb.

## Restoration verification · December 25, 2026

Compared the parent of 5280caf4 with the restored app in Chromium at 390 × 844 and 1280 × 850, using the same Geist font for both. The dial, topic grid, winding path, navigation, radial chart and calendar retained their measured positions. The course selector, plan and analytics links are additions. Empty radial segments no longer show a minimum score. Checked the original entrance and SVG drawing durations, dark mode, theme changes, SAT topic answers, calendar controls, course switching, persistence and diagnostic entry.

The dial, streak, crystals, calendar and XP combine activity across courses. Topic accuracy, path mastery, and due counts use the selected course. Legacy satnb totals remain in place. New SAT answers use the shared folio.v1 log, including original topic rounds, diagnostics and mocks. A successful checkpoint or at least 60% in a completed lesson practice set advances the path. Older satnb-only backups still restore just those records.

Compared all 342 IDs, lesson and skill assignments, prompts and answer arrays with the upgraded app. Verified 31 generator registrations, all 83 lesson views at phone width, a slider and checkpoint, handwriting, custom and adaptive practice, due review, timed recovery and submission, accelerated transitions across all four SAT modules, analytics, course creation and both restore formats. Physical iPhone Safari remains untested.

## Earlier upgrade verification

Chromium desktop 1280 × 850 and mobile viewport 390 × 844. Checked all lesson widths and fixed question KaTeX rendering, skill coverage, 31,000 generated variants, lesson checkpoints, practice feedback, scratchpad strokes, review due and resolution, timed flag and reload, expiry and grading, full test transitions with 98 distinct prompts, integer input grading, adaptive completion, analytics, creation and reload of custom courses, both backup formats and classic diagnostic rendering. Full-test transitions were accelerated. Physical iOS Safari was not tested.

## Framework references and next priorities

- [Digital SAT structure](https://satsuite.collegeboard.org/sat/whats-on-the-test/structure)
- [Precalculus framework used as a topic reference](https://apcentral.collegeboard.org/media/pdf/ap-precalculus-course-and-exam-description.pdf)
- [Calculus AB and BC](https://apcentral.collegeboard.org/courses/ap-calculus-bc)
- [NGSS life sciences](https://www.nextgenscience.org/)

Map remaining objectives against course descriptions and the student's local Honors syllabus. Add multi-step free responses, richer data interpretation, independent teacher review and test coverage for migrations. Test mobile Safari file handling and storage limits. Keep the current app portable and free of remote runtime dependencies except the optional Desmos link.

## Atlas personalized learning release

- Ported the latest private preview source onto the existing GitHub Pages app. The preview's original input matched the previous production index exactly. Preserved the bank, original SVG artwork, Source Sans Pro, KaTeX, responsive design, curriculum and existing storage keys.
- Daily plans use duration selection, targeted instruction, one-question practice and review, with per-skill evidence, optional mistake labels, recency and retention.
- Public builds contain no prefilled personal score history. Existing local scores are retained. Learner preferences are editable under Progress > Skill evidence > Learner profile. The latest recorded score informs initial section balance and actual practice adjusts it further. Without a score the plan starts balanced.
- Browser-local data is preserved in place on GitHub Pages. Data from other origins can be transferred using Settings > Export backup and Restore backup. Export existing progress first before restoring a backup because restoration replaces local records.
- Rebuild and test with `cd atlas && python -B build.py && node test.cjs`. The builder writes the root index.html and uses the checked-in font assets in the repository root.
- Study durations are estimated. Confidence remains limited where distinct items or delayed reviews are scarce. No cross-device sync.

## Prism production release

- Ported the verified latest private Prism source (including shared light theme and square-root/open-book icons); retained full Atlas learning renderer and original persisted storage keys. Older Atlas source and question bank are retained; the root buildless app is now canonical.
- Public dashboard derives its score and milestones from locally recorded practice tests only. No score or identifiable learner baseline is seeded. The existing learner profile and manually chosen study priorities are retained. Device-aware practice adapts its initial mix to a locally recorded score and then actual performance.
- Existing Atlas scores, lesson completion, attempts, saved sets, review scheduling, scratchpad and custom courses remain on the same origin. A separate preview requires explicit export/restore; this does not silently merge histories.
- Run `node prism-test.cjs` from the repository root. Regression tests cover synthetic learner preferences, migration idempotence, saved set isolation, adaptation, explanation checks and scratchpad.
- Physical Safari and full timed SAT completion remain outstanding. No cross-device sync.

## 1600 rebrand and Allo release
- Production now uses the approved Allo variable font and contextual palette, score dial/history, neutral daily-session surfaces, and the original blue orbital-zero wordmark. Allo fonts are bundled with their SIL OFL license.
- Based on the latest public Prism revision. The existing public study engine, profile migration, user-configured study priorities, question bank, KaTeX, and localStorage keys remain in place. No private score report, test-specific weakness, or seeded personal baseline was copied.
- Tests cover empty and recorded score states, public profile privacy, migration, adaptive recommendations, saved attempts, teaching and scratchpad. No cross-device sync.
