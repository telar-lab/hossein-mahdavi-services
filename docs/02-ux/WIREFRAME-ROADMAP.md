# Project UX Roadmap — HM-SERVICE-001

**Project:** HM-SERVICE-001  
**Status:** Public UX stages 10.4–10.8 and Admin Login/Shell/Dashboard/Requests and Services, Portfolio, Blog, and General Settings merged; implementation readiness gates in PR #29  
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

### Completed
- Login, shared Admin Shell, and Dashboard — PR #17.
- Requests list/detail/status workflow — PR #19.

### Completed — PR #21
- WIREFRAME-ADMIN-SERVICES.md: services list/create/edit, publication and activation lifecycle, categories, slugs, media, SEO, and historical relations.

### Completed — PR #23
- WIREFRAME-ADMIN-PORTFOLIO.md: project list/create/edit, publication, service relations, featured image, gallery, SEO, and retention.

### Completed — PR #25
- WIREFRAME-ADMIN-BLOG.md: article list/create/edit, categories, rich text, media, publication lifecycle, SEO, and preview security.

### Completed — PR #27
- WIREFRAME-ADMIN-SETTINGS.md: business identity, contact methods, address visibility, hours, service areas, social links, and SEO defaults.

### Admin UX package complete
All Phase 1 public/admin UX design specifications are integrated. The next phase is hosting verification, architecture approval, and application implementation.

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
