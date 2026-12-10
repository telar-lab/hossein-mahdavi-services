# Development Workflow

**Version:** 1.0.0  
**Status:** Approved baseline

## 1. Branching
- `main` is the integration/release branch. GitHub branch protection must be enabled and verified before it is described as protected or merge-blocking; current enforcement status is tracked in the engineering quality-gates Issue.
- Use short-lived branches such as `feature/<issue-number>-<short-name>`, `fix/<issue-number>-<short-name>`, and `docs/<short-name>`.
- Do not develop directly on `main`.
- Use Pull Requests for all changes. Prefer squash merge unless the team adopts a documented alternative.
- Enable branch protection, require the applicable CI checks, disallow force pushes/deletion, and verify enforcement after repository settings and team permissions are reviewed. Until verified, record the protection gap as an active governance risk.

## 2. Issue-first work
Each Issue must include:
- Problem or user need
- Scope and explicit non-goals
- Acceptance criteria in observable terms
- Dependencies and risks
- Test plan
- Documentation impact

Do not begin ambiguous or materially underspecified work.

## 3. Pull Request requirements
A PR must:
- Link its Issue(s)
- Explain the implementation and user-visible impact
- List tests and exact commands executed
- Report actual results, including failures
- Include screenshots for relevant UI changes
- Update requirements/design/API/security documentation where applicable
- Include migration and rollback notes when relevant

## 4. CI and merge
- Required checks must pass on the PR head commit.
- Re-run checks after changes; do not rely on stale results.
- Do not bypass failing checks or weaken tests without a documented, approved reason unrelated to hiding a failure.
- Review changed files and dependency changes before merge.
- After merge, verify the resulting main branch checks.

## 5. Environments and releases
1. Local development
2. Pull Request checks
3. Staging deployment
4. Client acceptance / release approval
5. Production deployment
6. Post-deployment smoke checks and monitoring

Production deployment is prohibited without explicit authorization from the project owner. Keep a rollback plan for every production release.

## 6. Documentation
Update documentation in the same PR as the behavior or architecture change. Record decisions that materially affect product scope, architecture, data, security, deployment, or commercial commitments.

## 7. Release record
Each release record should include version/tag, commit SHA, scope, migrations, CI result, staging verification, approval, production result, known issues, and rollback reference.
