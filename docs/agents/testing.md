# Testing and proof of work

Excerpt of the evidence policy Atlas setup would generate in **ci-artifact** mode.

## Evidence policy

- Evidence mode: `ci-artifact`.
- Repository-local proof-artifact root: `test-results` (gitignored).
- Clear the entire proof-artifact root before capturing evidence for each work
  package. For UI screenshots and videos, use one directory per test name.
- Evidence files stay on the developer's machine and are never committed.
- CI reruns the e2e tests on every PR and uploads `test-results/` as artifacts
  kept 14 days (`.github/workflows/e2e.yml`). The workflow posts a PR comment
  linking each screenshot.
- The durable `PASS` record is a proof table in the PR description: criterion,
  command, result, tested commit SHA, and environment.
