---
name: release-management
version: 1.0.0
description: "Use when preparing, approving, executing or reviewing a release, rollout, rollback, deployment readiness, release notes or handoff."
owner: Technical Lead + Authorized System Owner
reviewed: 2026-12-13
---
# Release Management
1. Confirm release scope, target environment, version/SHA and release owner.
2. Verify acceptance criteria, review independence, CI and required tests.
3. Review security, migrations, dependencies, configuration and operational readiness.
4. Confirm monitoring, backup/restore, rollback and incident contact.
5. Obtain explicit approvals for the exact target/environment/version/action.
6. Execute only authorized steps; record operator, time and evidence.
7. Verify smoke tests, key journeys, logs and health.
8. Communicate outcome, known issues and rollback decision; close with evidence.
**Guardrails:** A green build is not release approval. Never infer approval from a previous release. Do not publish, deploy, migrate data, send real messages or payments without current explicit authorization.


## 9. Vercel deployment approval gate — effective 2026-12-26

- No new Preview or Production deployment without explicit owner approval for the exact project, SHA, target and action.
- A push or PR update on a Vercel-connected branch is deployment-affecting until automatic deployment suppression is verified. If uncertain, stop and request approval before pushing.
- Read-only deployment/project inspection is allowed; it is not release approval.
- Alias, DNS, domain, project settings, merge, promotion and Production release each remain separate approval gates.
- GitHub Actions CI is not a Vercel deployment, Staging or release.
- The owner's 2026-12-26 authorization was limited to requesting previewDeploymentsDisabled=true on hossein-mahdavi-services. The update API accepted the request, but the project read endpoint omits this field; do not claim independent verification. No deployment was created.
