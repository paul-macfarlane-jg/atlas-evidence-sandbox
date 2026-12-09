# atlas-evidence-sandbox

A tiny app used to compare ways Atlas can keep test evidence visible to
reviewers. The base branch is a shopping list page with one Playwright test.

Each example pull request adds the same feature ("Clear completed" button)
and handles its test evidence a different way:

- Option 2, default: evidence committed under `test-results/`.
- Option 3: evidence kept local (gitignored), proof written as text in the PR.
- Option 4: option 3 plus screenshots uploaded from CI as artifacts.

Run the tests: `npm install && npx playwright install chromium && npm run test:e2e`.

<!-- atlas-v3:readme:start -->
## Atlas

This repo uses Atlas, a Claude Code plugin that acts as a shared path for AI-assisted development — generated, customizable policies, guidelines, and guardrails that keep agent-driven work safe and consistent without locking teams into one rigid workflow. Read [`docs/atlas-operators-guide.md`](./docs/atlas-operators-guide.md) for how to work in this repo, in plain language, and the **Atlas** section in [`CLAUDE.md`](./CLAUDE.md) for the policy the agents follow.

Everything Atlas generated here — hooks, the `CLAUDE.md` section, `docs/agents/` — is a **base recommendation**, not fixed policy. Adapt it to this project's actual needs and processes.
<!-- atlas-v3:readme:end -->
