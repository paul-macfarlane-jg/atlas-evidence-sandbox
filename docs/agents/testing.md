# Testing and proof of work

Excerpt of the evidence policy Atlas setup would generate in **local** mode.

## Evidence policy

- Evidence mode: `local`.
- Repository-local proof-artifact root: `test-results` (gitignored).
- Clear the entire proof-artifact root before capturing evidence for each work
  package. For UI screenshots and videos, use one directory per test name.
- Evidence files stay on the developer's machine and are never committed.
- The durable `PASS` record is a proof table in the PR description: criterion,
  command, result, tested commit SHA, and environment.
