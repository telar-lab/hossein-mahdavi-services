# Definition of Done

A work item is Done only when every applicable condition below is satisfied.

## Product and scope
- [ ] The work is linked to an approved Issue.
- [ ] Acceptance criteria are explicit, testable, and satisfied.
- [ ] The implementation remains within approved scope or has an approved change record.
- [ ] Empty, loading, success, error, and relevant edge states are handled.

## Engineering
- [ ] Code follows the agreed architecture and project conventions.
- [ ] No secrets, credentials, or unnecessary personal data are committed.
- [ ] Validation, authorization, error handling, and accessibility are addressed.
- [ ] No unrelated changes or unexplained generated files are included.

## Testing
- [ ] Appropriate unit, integration, end-to-end, or manual tests are added/updated.
- [ ] Regression coverage exists for the defect where practical.
- [ ] Relevant tests were actually executed and results inspected.
- [ ] All currently applicable required CI checks pass on the exact PR head commit using GitHub Actions GitHub-hosted `ubuntu-24.04`; local/self-hosted execution is not accepted as release evidence.
- [ ] No tests were removed, skipped, or weakened to conceal failures.

## Review and documentation
- [ ] Diff has been reviewed for regressions and security issues.
- [ ] Relevant product, UX, architecture, API, database, and security docs are updated.
- [ ] PR description includes commands and actual outcomes.
- [ ] Known limitations and follow-up work are recorded.

## Release
- [ ] Staging deployment and smoke checks are complete where applicable.
- [ ] Client acceptance is obtained where required.
- [ ] Production release has explicit authorization.
- [ ] Rollback and post-release verification are defined.

If any mandatory condition is unmet, the item is not Done.
