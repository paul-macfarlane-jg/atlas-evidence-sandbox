# Show how many items are left to buy

Status: human-review
PR: https://github.com/paul-macfarlane-jg/atlas-evidence-sandbox/pull/5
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

### [AI CODE REVIEW] 2026-12-09

The range `7e891dd..f50ff49` was reviewed on two axes by independent reviewer
agents (Opus), and the orchestrator ruled on each finding. Neither axis found
anything blocking.

**Technical implementation and spec conformity**

- *Resolved (orchestrator fix, `f50ff49`):* the starting `0 items left` was
  written in the HTML as well as computed in code (`index.html`). The code now
  computes it on load, so the wording lives in one place.
- *Resolved (orchestrator fix, `f50ff49`):* the AC-1 test only checked the text
  written into the page (`tests/list.spec.js`). It now also adds an item,
  checks it, and expects `0 items left`.
- *Open, non-blocking:* no test proves that a blank submit leaves the count
  unchanged. Blank input was already ignored before this change.
- *Open, non-blocking:* the step from 0 to 1 is covered only indirectly, by the
  singular-wording test.

**Coding standards**

- *Resolved (orchestrator fix, `f50ff49`):* the change listener was a crowded
  one-liner (`index.html`). It is now split across lines.
- *Open, non-blocking:* the tests check and uncheck items with a CSS selector,
  not `getByRole('checkbox')` (`tests/list.spec.js`).
- *Open, non-blocking:* the existing test doesn't use the new `addItem` helper
  (`tests/list.spec.js`).
- *Open, non-blocking:* `role="status"` would be more idiomatic than a bare
  `aria-live` (`index.html`).

### [CLOSEOUT] 2026-12-09

- **Repository delivery:** `atlas-setup-test`, branch `feat/remaining-count`.
  - D1 (counter and tests): Sonnet worker, commit `b9c2844`, accepted.
  - Orchestrator review fixes: commit `f50ff49`.
- **Verified run command:** `npm run test:e2e`. 6 passed, 0 failed, exit 0, at
  `f50ff49`, in local Chromium (Playwright 1.63.0, `file://` `index.html`).
  Screenshots are in `test-results/<test-name>/`, which is gitignored and not
  committed.
- **Verdicts:**
  - AC-1 to AC-5: PASS.
  - DoD-1: PASS.
  - DoD-2: PASS (proof table in the PR description).
- **Deviations:**
  1. Scope addition, at the requester's direction: `.github/workflows/e2e.yml`
     (adapted from `example/option-4-ci`) is added so the ci-artifact mode
     works. CI run
     https://github.com/paul-macfarlane-jg/atlas-evidence-sandbox/actions/runs/48198772049
     passed at `1c0cb52`: all 6 tests passed and all screenshots were
     uploaded.
  2. The tracker's "ready to implement" rule asks for an approved plan, and none
     existed. The contract was complete, so `/atlas-implement` derived the
     execution plan from it.
- **Isolation:** a direct checkout. Parallelism was never considered because
  there was only one deliverable.
- **Database:** none. The environment list is empty, so there are no notices.
- **PR:** https://github.com/paul-macfarlane-jg/atlas-evidence-sandbox/pull/5 (base `main`). Status moved to `human-review`; a human moves it to `done`.
