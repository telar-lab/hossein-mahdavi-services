---
name: release-management
version: 1.0.0
description: "Use when preparing, approving, executing or reviewing a release, rollout, rollback, deployment readiness, release notes or handoff."
owner: Technical Lead + Authorized System Owner
reviewed: 2026-12-13
---
# Release Management

1. Confirm release scope, target environment, version/SHA and release owner.
2. Verify acceptance criteria, review independence, exact-head CI and required tests.
3. Review security, migrations, dependencies, configuration and operational readiness.
4. Confirm monitoring, backup/restore, rollback and incident contact.
5. For Preview and Staging, follow the standing owner-delegated non-Production execution authorization and applicable safety gates.
6. Before Production, obtain explicit owner approval for the exact SHA, target, action, timing/operator, migration and rollback plan.
7. Execute only authorized steps; record operator, time and evidence.
8. Verify smoke tests, key journeys, logs and health.
9. Communicate outcome, known issues and rollback decision; close with evidence.

**Guardrails:** A green build is not release approval. Never infer approval from a previous release. Do not migrate Production data, send real messages/payments, activate a live provider or publish to Production without explicit owner approval. Preview/Staging must use isolated resources and synthetic data and must not expose unapproved content or customer intake.

## 10. Owner authorization and environment gates — effective 2027-01-01

- Normal engineering, feature-branch pushes, PR updates, GitHub-hosted CI, Preview and eligible Staging actions are delegated when judged correct and compliant.
- Issue #42 privacy/security/runtime/isolation prerequisites must be evidenced before Staging uses connected application services.
- Staging behavioral regression is required and cannot be replaced by local tests or CI.
- Production branch merge and Production release require explicit owner approval only after Staging acceptance, defect closure, independent review and final product acceptance.
- The 2026-12-26 exact-SHA approval requirement for each pre-Production push/Preview is superseded by the owner's 2027-01-01 standing authorization.
