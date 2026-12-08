# atlas-evidence-sandbox

A tiny app used to compare ways Atlas can keep test evidence visible to
reviewers. The base branch is a shopping list page with one Playwright test.

Each example pull request adds the same feature ("Clear completed" button)
and handles its test evidence a different way:

- Option 2, default: evidence committed under `test-results/`.
- Option 3: evidence kept local (gitignored), proof written as text in the PR.
- Option 4: option 3 plus screenshots uploaded from CI as artifacts.

Run the tests: `npm install && npx playwright install chromium && npm run test:e2e`.
