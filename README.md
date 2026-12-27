# SAT Daily

Free SAT practice website. Open `index.html` through any static host.

- `index.html`: the app
- `questions.js`: generated math questions (built by `bank/generate.py`; do not edit by hand)
- `bank/math.json`: the same questions with difficulty and template ids

Generated questions are number variations of a small set of templates and need review before a public launch. Reading and Writing questions are only the original prototype set.

Rebuild: `cd bank && python3 generate.py`

## Atlas interface

The current app includes personalized daily plans and skill evidence. Build and test from the repository root:

```sh
cd atlas
python -B build.py
node test.cjs
```

This regenerates the root index.html. Scores, preferences and practice history are kept in local browser storage. Use the Settings backup tools to transfer your data across browsers or hosting origins.
