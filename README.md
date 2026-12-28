# SAT Daily

Free SAT practice website. Open `index.html` through any static host.

- `index.html`: the app
- `questions.js`: generated math questions (built by `bank/generate.py`; do not edit by hand)
- `bank/math.json`: the same questions with difficulty and template ids

Generated questions are number variations of a small set of templates and need review before a public launch. Reading and Writing questions are only the original prototype set.

Rebuild: `cd bank && python3 generate.py`

## 1600 dashboard

The published app uses the 1600 dashboard and the full learning engine in `study.html`. It is buildless: edit the root HTML, JavaScript and CSS directly. Run `node prism-test.cjs` for adaptive selection, migration, answer explanations, scratchpad, analytics and curriculum regression checks.

Practice-test scores, study preferences and activity remain in local browser storage. Record a score from the dashboard or the learner profile. No personal baseline is included in the public source. Old Atlas source and builder are retained under `atlas/` for reference; do not run that builder over the 1600 entry point.

GitHub Pages retains data on the same browser and origin. For a separate private preview, export a backup there and restore it under Study preferences → More settings → Progress & courses. Restore replaces local progress, so export existing records first.
