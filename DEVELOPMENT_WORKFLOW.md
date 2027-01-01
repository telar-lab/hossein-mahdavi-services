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

1. Feature/fix branch and pull request.
2. Exact-head GitHub-hosted CI and source/browser/documentation regression.
3. Review and integration into a non-Production integration branch.
4. Staging deployment after Issue #42's applicable privacy/security/runtime/hosting prerequisites are satisfied.
5. Behavioral Staging regression, synthetic-data acceptance, independent review and defect closure.
6. Explicit owner Production approval for the exact SHA and release plan.
7. Production-branch merge/deployment, then post-deployment smoke checks and monitoring.

The owner has delegated all ordinary pre-Production engineering, branch/PR, CI, Preview and Staging execution decisions to the technical agent when judged correct and compliant with the project standards. **Explicit owner approval is required only for the Production release gate**, after successful Staging validation, defect closure, independent review and final product acceptance. No Production-branch merge, Production deployment/promotion, Production DNS/domain/alias cutover, production data migration or live provider activation may occur before that approval.

Preview/Staging must remain isolated and fail-closed: synthetic data only; no unapproved public content/intake/media; no real SMS/provider action. Keep a rollback plan and record the exact deployed SHA for every Staging release.

## 6. Documentation
Update documentation in the same PR as the behavior or architecture change. Record decisions that materially affect product scope, architecture, data, security, deployment, or commercial commitments.

## 7. Release record
Each release record should include version/tag, commit SHA, scope, migrations, CI result, staging verification, approval, production result, known issues, and rollback reference.
