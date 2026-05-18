# The Detective's Casebook

Seven mini-apps. Each one has exactly one problem. Find it, diagnose it, fix it.

## How to use this project

1. The home page lists seven mini-apps. Click into each one and try to use it normally.
2. Something will go wrong in each one. Your job is to figure out what, then fix it.
3. Use the templates from your participant guide. Don't freestyle today.
4. When you think you've fixed a case, run the tests for that case (see below).
5. Work the cases in order. They get harder as you go.

## Running the tests

To check whether you've fixed a case, run:

```
npm test
```

This runs all seven test files. A passing test means you've fixed that case.

To run a single case's tests:

```
npm test case3
```

## If you get stuck

Open `HINTS.md` for a brief hint per case (no spoilers). Use the templates first; the hints are a last resort.

## Project structure

- `src/pages/` — one file per mini-app
- `src/tests/` — one test file per mini-app
- `src/server/` — server-side code (only Case 2 uses this)
