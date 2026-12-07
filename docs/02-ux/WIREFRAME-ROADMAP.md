# Project UX Roadmap — HM-SERVICE-001

**Project:** HM-SERVICE-001  
**Status:** Public UX stages 10.4–10.8 and Admin Login/Shell/Dashboard merged; Requests specification in PR #19  
**Last reviewed:** 2026-12-07

## 1. Public website design

| Stage | Page / deliverable | Status |
|---|---|---|
| 10.1 | Home | Existing structural/textual specification; verify during implementation readiness |
| 10.2 | Service Request Form | Existing structural/textual specification aligned with PRD |
| 10.3 | Services Listing and Detail | Existing structural/textual specification |
| 10.4 | Portfolio Listing and Detail | Implementation-ready specification merged in PR #8 |
| 10.5 | Blog Listing and Article Detail | Implementation-ready specification merged in PR #9 |
| 10.6 | About | Implementation-ready specification merged in PR #11 |
| 10.7 | Contact | Implementation-ready specification merged in PR #13 |
| 10.8 | Shared public shell and global states | Implementation-ready specification merged in PR #15 |

## 2. Admin UX design

### Completed — PR #17
- ADMIN-UX-ROADMAP.md
- WIREFRAME-ADMIN-LOGIN.md
- WIREFRAME-ADMIN-SHELL.md
- WIREFRAME-ADMIN-DASHBOARD.md

### Current — PR #19
- WIREFRAME-ADMIN-REQUESTS.md: request list, search/filter/sort/pagination, detail fields, private attachments, internal notes, status updates, and immutable history.

### Subsequent sequence
1. Services management.
2. Portfolio management.
3. Blog management.
4. General Settings.

Phase 1 has one administrator account only. No public registration, customer accounts, technician accounts, multi-user role matrix, or full CRM.

## 3. Engineering readiness gates

Before application implementation:
- Verify hosting/runtime, database, Node process support, SSH/Composer, cron, storage, rewrites, SSL, resource limits, backups, and deployment mechanism.
- Select frontend rendering/deployment architecture.
- Finalize Sanctum session, cookie, CSRF, CORS, and trusted proxy settings.
- Reconcile Database Design, API Contract, Authentication & Security, and UI behavior.
- Define private media delivery and retention.
- Establish CI, automated tests, Staging, monitoring, backups, restore, and rollback.
- Keep Production gated by explicit project-owner authorization.

## 4. Rules

- Every implementation task needs an Issue, scope, non-goals, acceptance criteria, dependencies, and test plan.
- Use isolated branches and reviewed PRs.
- Never bypass or weaken tests to make CI green.
- Do not claim tests/builds/deployments that have not actually run and been inspected.
- Keep docs, implementation, tests, and project status synchronized.
