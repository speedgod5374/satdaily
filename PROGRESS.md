## Phase 6 — Guided practice, response entry and skill reports

This release adds 400 original SAT-style items to the 887 fixed prompts. The resulting 1,287 are distinct by prompt and ID. The supplement in depth.js spans the 30 mapped skills, with 276 Math and 124 Reading & Writing items. It has 139 independently written items plus 261 parameterized items in 29 families. The 150 typed Math items accept signed integers, terminating decimals and equivalent simple fractions. The interface includes sign and fraction keys, draft saving, and an answer format filter. The generator pool remains separate. Eight short sets join the existing twelve problem sets. The challenge pool now includes 163 questions.

Exposure filtering keeps answered, seen and reserved work out of fresh sets. Selection favors different families and de-emphasizes recent ones. Similar methods can recur as pools thin. A fresh full test aims for six entered answers per Math module, includes all four domains in each module, and groups related reading skills. Each subject routes once to an easier or harder second module. The local threshold is still 75%. Counts by type can vary with availability. Modules stay fixed after they start. Review shows answered, unanswered and flagged questions. Results can be filtered, and flags persist with timed attempts. Results are raw practice evidence. There is no scaled score model or claim of official calibration.

Learn now groups 27 lessons into 8 domains. workshop.js adds 54 guided decisions, changed conditions, feedback, three interactive plots and six cases comparing algebra and Desmos. A daily lesson can return to its active plan. Guided decisions and tool selection are saved separately from the scored attempt log. New optional studio6 and methods6 fields live alongside existing records in folio.v1. No account or server storage. Offline shell revision 60 includes the new code and styles. A previous offline installation may need to reconnect and close older tabs for the update to activate.

Progress has Overview, Skills, Pacing and Scores. Weekly accuracy uses consecutive seven-day blocks, with gaps left empty. Skills supports section and period filters, recent versus previous unaided counts once there are at least six attempts, a linked lesson, and unseen practice. Pacing compares accuracy by time and self-rated confidence, with notebook links for slow and confident misses. It excludes skips and zero-second observations from timing. The separate all-time charts retain their original scope.

### Validation and limits

Run `node prism-test.cjs`. Coverage includes the bank audit, substitutions for 270 new numerical Math items and alternatives, KaTeX rendering, workshop schemas, section forms and routes, 30 simulated study days with 300 distinct prompts, reloads, and existing migration checks. Chromium smoke tests used temporary profiles at 320, 375, 768 and 1300 CSS pixels, including offline reload, typing and restoring a fraction, lesson navigation, daily resume, progress filters and training. The 375 and 1300 passes visited all 27 lessons. Two full 98-item exam runs at 390 and 1280 pixels exercised opposite module routes, flagging, question navigation, results filters and reloading the log.

Remaining work includes independent editorial and difficulty review, broader long-term field testing, and physical Safari and VoiceOver checks. Question metadata retains its unreviewed status. Typed entry supports exact equivalents for this bank, with no attempt to simulate every Bluebook rounding convention. External calculators require a connection.

### References used for design

- [College Board Math overview](https://satsuite.collegeboard.org/sat/whats-on-the-test/math/overview) and [student-produced responses](https://satsuite.collegeboard.org/sat/whats-on-the-test/math/student-produced)
- [College Board Reading and Writing overview](https://satsuite.collegeboard.org/sat/whats-on-the-test/reading-writing) and [question bank filters](https://satsuite.collegeboard.org/practice/student-question-bank)
- [IES practice guide on worked examples and retrieval](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf)
- [Desmos regression guidance](https://help.desmos.com/hc/en-us/articles/4406972958733-Regressions)

## Phase 5 — Schedule and offline access

Study preferences now include an optional exam date, recurring weekday durations, rest and fortnightly mock suggestions. Rest days supersede recurring mocks. Exam week suppresses automatic mock suggestions. Explicit per-date overrides take precedence except on exam day or an active session. Progress compares two rolling weeks of local attempts and any two recorded tests. Export or restore JSON for manual transfer. Restore replaces existing records after confirmation. No login or cloud sync.

The installable app caches a scoped static shell only. Bump sw.js revision with asset changes. External links need connectivity. Chromium checked offline reload, question interaction, score comparison, and JSON restoration with a saved session at 375 and 1300 px. Native iOS installation remains unverified.

## Session exits

Practice lists locally saved runs separately. Exit can save or discard the active run. Reserved prompts remain excluded from new sets. Timed deadlines keep running.

## Phase 4 — Adaptive practice exams and review

Each section routes independently after module one. 75% correct targets more level 4–5 items. This is an instructional heuristic, not official routing or score calibration. The reserved unseen form is the fallback for depleted pools. Session reports compare answered times to section budgets and link to the notebook. Mini-lessons use item rules, prior successes or lesson examples. Repeated reasons come only from self-reports. Progress shows 28-day activity, section results and recurring misses. Added 12 original challenges, now 44 of 887 fixed items. No storage migration or cloud service.

Verified both route levels, original bank regression suite and simulated four modules including reload at 375 and 1300 px with 98 distinct prompts. No independent editorial review of the entire bank.

## Phase 3 — Local planning and retention

Seven-day adaptive plan with date-specific durations, manual Bluebook domain priorities, recorded score milestones, linked notebook tools and optional confidence on untimed practice. Older logs need no confidence field. Plans are forecasts and depend on unseen inventory. Only the latest report influences recommendations. No account, remote storage or device sync. Tested planner and confidence in the VM and checked report persistence and responsive views in Chromium at 375 and 1300 px.

# SAT Daily

## Phase 2.5 · Private review

Dedicated Training and Tests, shared desktop and mobile navigation, searchable tools, filtered Question Bank, bookmarks and named sets, saved attempt reports, chart to practice links. Removed the legacy illustration renderer and redirected old standalone study entry. Eight new items bring fixed SAT inventory to 875. Local storage stays origin-specific. Run node ../prism-test.cjs inside dist. Responsive checks at 320, 375, 768, 970 and 1350 CSS pixels in Chromium. No physical device verification.

## Phase 2 · December 2026

Practice → Training adds seven Desmos Academy labs with local plots and numeric checks, five-question speed rounds with subject pacing and skill breakdowns, vocabulary practice and explicit recall, and cross-family transfer using recent misses first. Seven follow-ups and eight context items bring the bank to 867. Shared exposure rules apply. Lab checks are stored separately from SAT attempts.

The local guided models are limited to the lesson expressions. Free entry opens the official College Board Desmos calculator separately. Regression uses five fixed x values. Speed targets are training heuristics, not score predictions. Tested Chromium mobile and desktop widths, fits, transfer, timed launches and recall.

## Phase 1 · December 2026

Practice → Mistake Notebook groups prior and future misses by skill. Optional tags persist in the existing log. Later correct answers on different prompts without hints and new misses change the ordering. Fresh retries use existing exposure rules. No cause is inferred.

The fixed SAT bank grew from 840 to 852 with six original Math and six Reading & Writing challenges. Revised distractors in three Math families and reasoning across eight families. Before additions, the four Math domain counts were 200/152/152/135 (Algebra, Advanced Math, Data, Geometry). Reading & Writing counts were 69/61/43/28 (Conventions, Information, Craft, Expression). All eight domains are represented. Inventory is uneven and is not a test blueprint.

Compared with https://satsuite.collegeboard.org/sat/whats-on-the-test/reading-writing and https://satsuite.collegeboard.org/sat/whats-on-the-test/math/overview. Sixty existing verbal prompts were under 25 words even including instructions. Keep these drills for practice and exclude them from new full tests. This is a lower-bound screen only. Remaining work includes passage-only lengths, more Expression of Ideas items, student-produced responses, and independent editorial and difficulty review. Structural tests do not certify authenticity.

## Challenge rounds · December 2026

20 original level-five questions bring the fixed bank to 840. Math, Reading & Writing and Mixed draw up to five unseen questions per round from the same inventory as daily practice. Short rounds and All seen are intentional. Difficulty is editorial, pending learner data.

## Daily practice expansion · December 2026

The deployed dashboard is index.html and app.js. It loads study.html and practice-bank.js from the same directory. Serve the repository over HTTP. Run node prism-test.cjs from the repository root.

- 820 catalog entries across 30 curriculum skills. The 692 additions comprise 567 Math and 125 Reading & Writing questions across 156 authored prompts or template families, including numerical variants. Do not reorder variants or reuse IDs.
- Daily sessions teach a strategy, offer an ungraded quick check when available, adapt after answers and end with mixed or due review. The 27 lesson guides use the existing reader and preserve the in-depth systems lesson. Practice has 12 topic sets including two timed rounds.
- Older saved attempts, active sessions, scores and lesson records stay in place. The browser profile also records exposed IDs and generated prompt text. Spaced review links a new item to the earlier attempt by reviewOf. The mistake journal allows intentional retries.
- Tests cover 30 serialized daily sessions, exhausted selections, review links, 554 math variants, formula rendering, migrations, charts and practice routes. Browser checks at 390 and 1366 pixels covered all lessons, set resume, explanations and daily completion.
- Limits remain. Numerical variants can use the same strategy. A depleted pool can shorten a set or change the subject mix. Profiles are local to the browser and require a backup to transfer. Older unsubmitted exposures may be unknown. These are original practice materials with estimated difficulty. Independent editorial review, greater passage variety and additional constructed-response items remain future work.

## Earlier release notes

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

## 1600 dashboard release

# 1600 — SAT-only navigation

- Removed course switching, course creation/import, and all-course analytics from the interface.
- The learning library contains SAT Math and Reading & Writing lessons only. Practice and analytics default to SAT.
- Existing course records, lesson IDs, custom course definitions and progress remain in browser storage and exports for compatibility. Former non-SAT sessions are archived on load so they cannot block SAT practice. SAT sessions resume normally.
- Existing appearance preferences and personalization remain unchanged.
- To test: `node prism-test.cjs` (regression, privacy, and SAT-only migration checks).

## Flat appearance

- Replaced decorative gradients with solid surfaces and a solid blue primary action.
- The SAT goal display uses blue for progress, a gold target marker, and green when achieved. The sidebar ring has distinct, unblended progress and remainder segments.
- Subject colors, light/dark settings, and all learning data remain unchanged.

## Phase 1 — SAT curriculum foundation (v2)
- Added permanent skill IDs across the eight SAT content domains: 19 Math categories, 10 Reading & Writing categories with Command of Evidence split into textual/quantitative, for 30 internal skills. Reference: College Board Student Question Bank and SAT content domains. The IDs are local, not College Board IDs.
- Mapped all 128 active fixed SAT questions by their actual prompts, plus four SAT generators. 28 of 30 skills have at least one item; two-variable data and evaluating statistical claims have no Math items. Coverage is not mastery or sufficient question depth.
- Each skill has an instructional objective and prerequisite IDs (acyclic). New five-level instructional estimates are separate from the existing three-level difficulty field, which remains compatible with old custom sets and journals. Daily selection now considers the five-level estimate and a small cross-lesson skill signal; exact-level selection is available to the engine.
- Academic metadata is resolved by stable question ID for legacy snapshots and recorded on new attempts. Existing session objects, answers, lesson IDs, score history, original explanations and archived courses are not rewritten. No personal scores are embedded. Unknown provenance remains unknown, mappings provisional and all 128 questions unreviewed; labels are estimates, not calibrated SAT difficulty.
- Added curriculumEvidence() and curriculumReport() for future UI and content QA. The report checks ID/prompt duplication, structural completeness, mapping and coverage, not correctness or SAT authenticity. Next: review answers and distractors independently; add high-quality questions for uncovered and thin skills; calibrate difficulty from evidence; expose the curriculum when UI changes are agreed.
- Existing visual UI unchanged. Regression and new taxonomy/coverage/legacy/selection tests: `node prism-test.cjs`.
## Dashboard preview
Responsive sidebar and drawer, daily-first grid and real 7/14-day attempt chart. Same engine and storage schema. Separate origin requires backup transfer. Custom CSS, no Pro assets.

## Typography cleanup
- Removed all Allo font files, font-face declarations and custom ROND settings from the BoardUI preview. Renamed the shared theme stylesheet to theme-base.css to preserve component styling.
- Dashboard and study workspace use the existing Inter/system sans-serif stack; no additional font download or storage changes. KaTeX retains its math-specific families.
- Confirmed dashboard headings/buttons and a rendered math lesson use the new font stack, with KaTeX_Math still applied to formulas. Existing regression suite passed.

## Compact dashboard revision
- Added inset sidebar, navigable breadcrumb, searchable SAT lessons and pages (keyboard shortcut included), denser two-column desktop cards and phone stacking.
- Today's adaptive plan and section scores remain prominent. Added 6/12-week activity heatmap, 7/14-day attempt bars with correct counts, summary metrics, and recorded-test trend.
- Chart values are sourced from the existing browser-local attempt history and actual recorded test scores. A single recorded score is a single point; no forecast or fabricated historical scores.
- Preserved the existing engine, font stack, logo, data keys, settings, and progress. Custom CSS inspired by the reference, without proprietary template assets.
- Regression checks and live desktop/390px mobile checks passed; search and both date-range filters verified. Native iPhone testing still recommended.

### Progress insights (private preview)
- Added a proportional Sankey from SAT section to domain to correct/incorrect outcomes, including an explicit unmapped group. Domain totals are expandable.
- Added a nested curriculum funnel: total skills → practiced → at least three distinct recent prompts → 80% unaided recent accuracy (engine's Check retention label) → an unaided due review passed within the recent eight attempts and 21 days. This is evidence, not confirmed mastery or a score prediction.
- Added an eight-domain × five instructional difficulty accuracy matrix. Cell selection shows actual correct/attempted counts, dashed outlines denote 1–2 attempts, and empty cells show no evidence rather than zero accuracy. Unclassified records are excluded and counted.
- Read-only calculation from existing local attempt history, no new migration or storage. Existing practice, score and session data unchanged. Curriculum classifications and difficulty levels remain provisional instructional estimates. Sparse data naturally produces sparse charts.
- Regression and new analytics tests passed, including empty data, unknown mappings, funnel nesting, independent spaced-review qualification and actual outcome totals. Inspected desktop and 390px mobile layouts and exercised heatmap interaction in both; adjusted Sankey label sizing and empty vertical space. No production GitHub changes.

### Chart visual refinement
- Replaced the three-column, boxed Sankey with a two-column domain-to-outcome flow: slim proportional nodes, closed ribbons, fixed-size external labels, subject-color key and explicit outcome counts/percentages. Kept the underlying classification and expandable totals.
- Replaced centered vertical bars with a left-to-right tapered funnel with aligned percentage and count labels, using proportional ribbon height and no artificial fill for zero-count stages.
- Checked the actual desktop Progress page and a separate 390px fixture with six domains and sparse funnel stages; corrected an intrinsic SVG/grid row stretch issue. Fixtures removed; no user records changed. Existing regression suite passed.

### Dashboard chart and layout audit
- Updated activity bars, blue heat scale, score curves, Sankey and horizontal funnel. Centered percentages, responsive stage cards and improved dark label contrast. Scores remain actual observations with a smoothed connecting line.
- Checked five dashboard routes at 320, 390, 768, 1024 and 1440 CSS pixels. Fixed narrow percentage overflow, mobile plan wrapping, short sidebar scrolling and focus restoration. Updated score path assertions. Node regression suite passed. Browser checks used Chromium frames, not physical iOS or every lesson.

### Dark mode consistency and accessibility
- Shared dark-only theme loaded last in the dashboard and study engine; unified charcoal surfaces, readable text and controls, subject, outcome and chart colors. Updated browser theme metadata and bumped asset versions.
- Audited rendered text contrast on five dashboard routes, settings, a sample lesson and question, plus desktop Progress. No below-threshold non-disabled HTML text was detected in those tested states; desktop Progress had no horizontal overflow. Test uses Chromium and excludes SVG text, not a full accessibility certification or physical-device test.
- Existing learning data and persistence architecture unchanged. Full Node regression suite passed. Private preview only.

### Practice completion routing
- Fixed embedded practice completion and legacy topic/mock exit routes to return to the current dashboard instead of displaying the old engine's Practice menu. Daily results return to their originating dashboard page; standalone study.html retains its own navigation. Timed save-and-exit returns to its originating page without terminating the run.
- Regression tests passed. Chromium live flow at 390px and 1280px: answer a question, see results, Done, return to dashboard Practice; confirmed one saved attempt and no completed run left active. Other exit modes tested through route helper assertions; no production changes.

### Dashboard cleanup
- Compact score layout, flat goal text, single-test history row until a trend exists, consistent headings and inline counts. Moved priority reasons into an expandable section. Completed plans show recorded results instead of the next plan's mix.
- Checked five main routes in Chromium at 320, 390, 768, 1024 and 1440 pixels in both themes with a sample score. No measured horizontal overflow. Physical Safari and all session states were not tested.

### Responsive spacing
- Grouped study actions and score history in independent desktop columns. Mobile prioritizes the plan and score. Paired activity selectors with two-row headings to preserve a 2px label/value layout gap. Updated main pages, dialog sizes and study spacing.
- Chromium checks at 320, 390, 760, 768, 961, 1024 and 1440px across five routes and both themes found no measured overflow. Reviewed dashboard at 390 and 1240px. Regression suite passed. Embedded study screens and physical Safari were not exhaustively verified.

### Analytics visual pass
- Desktop horizontal navigation, compact mobile drawer, neutral chart surfaces, fine-grain score backdrop and hatched subject and outcome measures. Preserved chart calculations, session storage and study engine.
- Chromium width checks on five dashboard pages in both themes at 320, 390, 768, 961, 1200 and 1440px with sample data. Reviewed desktop and mobile screenshots. No physical Safari test.

- Fixed stacked activity bar width regression: both outcome fills now span the track, with clipping and bottom alignment; browser geometry checks passed at 320/390/768/961/1440 px in light and dark modes for 7- and 14-day charts.

- Removed the redundant Skill Priorities disclosure footer; recommendation logic, lesson links and analytics definitions remain unchanged.

- Removed the chart disclosure footers; domain totals and mastery definitions are available in accessible header-triggered dialogs (bottom sheets on phones). Study explanations, worked examples, results and learner settings retain their existing reveal behavior with a compact plus/minus control instead of the default disclosure triangle. No recommendations, scoring or storage changed.
- Browser-checked both chart dialogs and reveal controls; dialog layout passed at 320, 390, 768 and 1440 px in both themes.
