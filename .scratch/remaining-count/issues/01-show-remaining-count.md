# Show how many items are left to buy

Status: in-progress
Owner: atlas-implement (Claude Code session)

## Problem

In the store, a shopper can't tell at a glance how much of the list is still
unchecked. With a long list, they have to scan every row to see whether
they're done.

## Outcome

A line below the list shows how many items are still unchecked, for example
`2 items left`, and updates as items are added, checked, or unchecked.

## Acceptance criteria

- With an empty list, the counter reads `0 items left`.
- Adding an item increases the count by one.
- Checking an item decreases the count by one; unchecking it increases it again.
- Singular wording when exactly one item is left: `1 item left`.
- The counter is exposed to assistive technology as a live region
  (`aria-live="polite"`) so screen-reader users hear the change.

## Out of scope

- Persisting the list across reloads.
- Removing or clearing items.

## Comments

### [EXECUTION PLAN] 2026-12-09

- Repository delivery: `atlas-setup-test`, branch `feat/remaining-count`,
  comparison SHA `7e891dd`. Direct checkout: one deliverable, clean tree, no
  concurrency, so a worktree adds no safety.
- Structure: sequential, one deliverable.
  - **D1**: remaining-items counter in `index.html` plus Playwright tests in
    `tests/list.spec.js` (AC-1 to AC-5). Frontend and e2e stay with one worker.
- No technical plan existed. The contract is complete (problem, outcome,
  testable ACs, scope), so this execution plan is derived from it without new
  product decisions.
- Run surface: local only (`index.html` opened via `file://` in Chromium).
- Evidence mode `ci-artifact`: `test-results/` is gitignored. Screenshots go in
  `test-results/<test-name>/`, and the PR description's proof table is the
  durable record. This repo has no CI workflow yet, so the proof table carries
  no CI run link (a known gap).

| Criterion | Command | Expected result | Evidence | Earliest checkpoint | Invalidated by |
|---|---|---|---|---|---|
| AC-1 empty list reads `0 items left` | `npm run test:e2e` | dedicated test passes | list reporter output + `test-results/<test>/` screenshot | D1 integrated | change to `index.html` or `tests/` |
| AC-2 add increments | `npm run test:e2e` | dedicated test passes | same | D1 integrated | same |
| AC-3 check decrements, uncheck increments | `npm run test:e2e` | dedicated test passes | same | D1 integrated | same |
| AC-4 singular `1 item left` | `npm run test:e2e` | dedicated test passes | same | D1 integrated | same |
| AC-5 counter is `aria-live="polite"` | `npm run test:e2e` | attribute assertion passes | same | D1 integrated | same |
| DoD-1 the whole e2e suite passes, including the existing test | `npm run test:e2e` | 0 failures | list reporter output | D1 integrated | any source/test change |
| DoD-2 proof recorded per `testing.md` | PR proof table | table lists each criterion, command, result, SHA, environment | PR description | closeout | any re-run |

Human gates: none. The PR path (`gh auth status`) was rechecked before dispatch
and passed.
