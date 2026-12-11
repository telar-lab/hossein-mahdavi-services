# Implementation Readiness and Hosting Verification Gates

**Project:** HM-SERVICE-001  
**Version:** 1.1.0  
**Status:** UX textual baseline established; architecture accepted in ADR-0001 (PR #37); implementation follows the dependency-ordered backlog in PHASE-1-IMPLEMENTATION-BACKLOG.md  
**Last reviewed:** 2026-12-11

## 1. Current verified state

- Public UX specifications 10.4–10.8 are merged.
- Admin UX specifications for Login, Shell, Dashboard, Requests, Services, Portfolio, Blog, and General Settings are merged.
- Core project requirements, logical database design, API contract, security baseline, design system, and engineering delivery baseline are present.
- The repository is currently documentation-first. No application source tree, runnable app package manifests, CI workflow, application test suite, Staging environment, or deployment evidence has been confirmed.
- No application build, automated application test, Staging deployment, or Production deployment is claimed.

The next phase is application architecture and environment readiness, followed by code scaffolding and vertical-slice implementation.

## 2. Approved architecture (ADR-0001)

The project owner accepted the Phase 1 architecture in ADR-0001 (PR #37): Modular Monolith; Next.js App Router + TypeScript with SSR/SSG/ISR; Laravel 13 + PHP 8.4; MySQL 8; REST JSON `/api/v1`; Laravel Sanctum; target hosting direction AzarOnline cPanel.

This decision is fixed for this implementation stream. Hosting checks below verify whether and how the purchased plan can operate the approved stack. They do not reopen architecture selection. A hosting incompatibility blocks deployment until a compatible operational configuration is approved; it does not authorize a silent stack substitution. Any architecture deviation requires a new ADR and explicit project-owner approval.

### 2.1 Deployment configuration for the approved stack

- Frontend: Next.js App Router with TypeScript and server rendering for crawlable public pages.
- Backend: Laravel 13.x API with Sanctum session authentication.
- Database: MySQL, with exact supported version confirmed from host.
- Public pages: server-rendered/ISR strategy chosen according to content freshness and host capabilities.
- Admin: authenticated Next.js application consuming protected Laravel APIs.
- Media: controlled storage and authorized delivery for private request attachments; public delivery for approved published media.
- Deployment: frontend and API may share a domain/subdomains or be deployed together; cookie, CORS, CSRF, and Sanctum stateful domains must match the final topology.

Evidence: Laravel 13.8, Sanctum 4.3, PHP constraint ^8.3, and MySQL configuration were verified in the Otragh project. This is a useful team baseline, not proof that the target host supports the same stack.

### 2.2 Hosting capability assessment (not stack alternatives)

| Hosting capability | Recommended architecture direction | Risks/conditions |
|---|---|---|
| VPS with Node + PHP-FPM + MySQL | Next.js Node service + Laravel API + MySQL behind Nginx/Caddy | Requires server operations, patching, monitoring, backups, TLS, firewall, process supervision |
| Managed host with supported persistent Node app + PHP | Next.js + Laravel if provider documents SSR/process support | Verify port/reverse-proxy behavior, deploy hooks, runtime versions, process persistence, and limits |
| cPanel/shared hosting with Node app manager | Possible Next.js SSR + Laravel only if provider explicitly supports persistent Node processes and routing | Do not assume Node support from a Node version selector alone |
| PHP-only shared hosting | Laravel server-rendered frontend (Blade, optionally progressive React enhancement) + Laravel backend | Next.js SSR cannot be deployed on a PHP-only host; separate managed Node hosting is another option |
| Static-only hosting | Static frontend plus remote API only if dynamic content/SEO revalidation and admin flows are designed for it | Pure static export is not the default recommendation for database-driven content and authenticated admin |

Do not infer capabilities from the AzarOnline brand name or a Node version selector alone. Confirm the exact purchased plan and provider documentation. Preserve the approved stack unless a formally approved ADR changes it.

## 3. Hosting verification checklist

### 3.1 Required facts

Before implementation, obtain:
- Provider name and exact hosting plan/product.
- Shared hosting, managed VPS, unmanaged VPS, or other environment.
- Server operating system/version if VPS.
- PHP version and ability to select/upgrade it (target PHP 8.3+ for Laravel 13).
- Composer availability and version.
- MySQL/MariaDB version and database limits.
- SSH access and deployment method.
- Node.js version support.
- Whether persistent Node processes are supported (not merely Node command execution).
- Whether the provider supports Next.js SSR/standalone server deployment and reverse proxy routing.
- Domain/subdomain and DNS capability.
- HTTPS/SSL issuance and renewal.
- Rewrite rules and web-server configuration access.
- Writable persistent storage and upload size limits.
- Cron/scheduled task support.
- Outbound network restrictions.
- Backup availability, retention, and restore procedure.
- CPU/RAM/process/storage/database limits.
- Staging environment support or ability to create one.

### 3.2 Useful but optional capabilities

- Git-based deployment hooks.
- Container/Docker support.
- Redis.
- Object storage/S3-compatible media storage.
- Separate database host.
- Error monitoring/uptime integration.
- WAF/CDN.
- Automated backup export to a separate provider/account.

Do not add Redis, queues, Docker, object storage, or paid monitoring solely because they are common in larger systems. Add only when the verified architecture and workload justify them.

### 3.3 Safe information to share

The user may provide provider name, plan name, public documentation links, runtime versions, feature screenshots, and non-secret control-panel details.

Never send passwords, private SSH keys, API tokens, database credentials, session cookies, or recovery codes in chat. Use the provider's secure account access and environment secret mechanisms.

## 4. Domain and environment plan

Target environments:
1. Local development.
2. Pull request CI.
3. Staging.
4. Production.

Possible domain topology (not final):
- Public website: root domain or www.
- API: api subdomain or same-origin /api route.
- Staging: separate staging hostname.
- Admin: protected route under the public site or dedicated admin hostname based on security/origin decision.

Before locking topology:
- Confirm domain ownership and DNS access.
- Decide same-origin vs cross-origin frontend/API.
- Define allowed CORS origins.
- Define Sanctum stateful domains.
- Define cookie domain, Secure, HttpOnly, SameSite, path, and session lifetime.
- Define CSRF bootstrap and trusted proxy behavior.
- Verify SSL across all environments.

## 5. Proposed repository/application structure

Keep project documentation at repository root and add applications only after the stack decision.

Preferred monorepo candidate:
- apps/web — Next.js public website and admin UI.
- apps/api — Laravel API.
- docs — product, UX, architecture, database, API, security, operations.
- .github/workflows — docs, frontend, backend, and integration CI.

Benefits: one reviewable project history, coordinated API/UI changes, shared Issues/PRs, and consistent release records.

If hosting/deployment ownership or release cadence requires separate repositories, split only through a documented decision; do not create duplicate sources of truth.

## 6. Implementation order

The detailed dependency graph, workstream acceptance criteria, test expectations, vertical-slice order, and release gates are maintained in `PHASE-1-IMPLEMENTATION-BACKLOG.md` (PR #39). The following gates are the controlling high-level sequence.

### Gate 0 — Environment and architecture
- Verify hosting plan and domain.
- Select deployment topology.
- Record Architecture Decision Records.
- Confirm supported runtime versions and operational constraints.

### Gate 1 — Repository and application scaffolding
- Add Next.js/Laravel application structure or the approved alternative.
- Pin supported runtime versions.
- Commit lockfiles.
- Add environment variable examples without secrets.
- Add local setup documentation.
- Add code formatting/lint/type/static-analysis configuration.
- Add baseline error handling and health checks.

### Gate 2 — CI and test foundation
- Documentation lint/link checks.
- Frontend lint, type check, unit/component tests, production build.
- Backend formatting/static analysis, unit and feature/integration tests.
- Database migration tests on a disposable test database.
- Security/dependency audits with triage policy.
- End-to-end Playwright smoke tests for critical public/admin journeys.
- CI required checks on exact PR head commit.

### Gate 3 — Data/API/security foundation
- Finalize migrations from logical DB design.
- Finalize OpenAPI contract and error model.
- Implement session auth, CSRF, CORS, rate limits, admin authorization.
- Implement private file upload/delivery and public media pipeline.
- Implement request status/history transaction rules.
- Add audit/logging and data-retention behavior.

### Gate 4 — Vertical slices
Build complete end-to-end flows rather than disconnected pages:
1. Public shell + Home + Services listing/detail.
2. Service request submission → DB persistence → admin request list/detail → status update/history.
3. Admin Services CRUD → public service pages and request-form options.
4. Admin Portfolio CRUD/media → public portfolio listing/detail.
5. Admin Blog CRUD/media → public blog/article pages.
6. About/Contact/General Settings → shared public data and cache revalidation.

Each slice includes UI, API, database, validation, authorization, tests, accessibility, SEO, and documentation.

### Gate 5 — Staging and release
- Provision Staging.
- Run migrations and seed only non-sensitive test data.
- Run automated CI and E2E smoke tests.
- Perform manual responsive/accessibility/security QA.
- Obtain client acceptance for content and behavior.
- Rehearse backup and restore.
- Record release commit/artifact and rollback plan.
- Obtain explicit Production authorization before deployment.

## 7. CI baseline

PR #37 introduces a documentation-integrity workflow and validator tests; exact-head run #29 passed on SHA `61bfc74e3a275fe8189cb3be143d689e0f274724`. This is documentation CI only. The first application scaffold PR must introduce frontend, backend, database, API, security, and E2E workflows appropriate to the accepted stack.

Minimum PR checks:
- Formatting/lint.
- Type checking/static analysis.
- Unit and integration tests.
- Database migration test.
- Frontend production build.
- Backend test suite.
- Dependency/security audit.
- Critical end-to-end smoke tests when the environment supports them.

Rules:
- Least-privilege GitHub Actions permissions.
- Pin actions and runtime versions according to current official guidance.
- No secrets in code, fixtures, logs, or artifacts.
- Failed required checks block merge.
- Never delete, skip, weaken, or bypass tests to make CI green.
- Re-run after the final change and inspect the new run.
- Documentation-only PRs may use documentation-specific checks; absence of application tests is not a passed application test.

## 8. Quality and security baseline

### Frontend
- RTL, semantic HTML, keyboard/focus, WCAG 2.2 AA target.
- Server-rendered public content and correct metadata/canonical/sitemap.
- Responsive images, reserved dimensions, optimized fonts, reduced motion.
- Loading/empty/error/success states.
- No fabricated business content or fake dashboard metrics.

### Backend
- Server-side validation and authorization.
- Secure session/CSRF/CORS/rate-limit behavior.
- IDOR/BOLA prevention for every object and attachment route.
- Safe rich-text sanitization and upload processing.
- Database constraints/indexes and transaction boundaries.
- Private data minimization and retention policy.

### Operations
- Structured logs with correlation/request IDs.
- No passwords/tokens/session cookies or unnecessary personal data in logs.
- Error monitoring and alert owner.
- Health checks and uptime/SSL monitoring where supported.
- Database/media backup policy and restore rehearsal.
- Incident, rollback, and escalation runbooks.

## 9. Backup and recovery decisions

Before Production, define:
- Database backup frequency and retention.
- Media backup strategy and consistency.
- Off-site/separate-account copy where feasible.
- Encryption and access control.
- Recovery Point Objective (RPO) and Recovery Time Objective (RTO).
- Restore test frequency and evidence.
- Who is responsible for monitoring backup success.

Do not claim backups are working until a restore test has been completed.

## 10. Current blockers and owners

| Item | Status | Owner/action |
|---|---|---|
| Exact hosting provider/plan | Unknown | Client/project owner to provide |
| Domain/DNS | Unknown | Confirm ownership and access |
| Node persistent-process support | Unknown | Verify with provider |
| PHP/Composer/MySQL versions | Unknown | Verify with provider |
| SSH/deploy access | Unknown | Verify plan and safe access method |
| Staging environment | Not provisioned/verified | Decide after hosting gate |
| Frontend rendering architecture | Accepted: Next.js App Router + TypeScript, SSR/SSG/ISR | Configure deployment after host verification; no stack substitution without new ADR |
| API origin/cookie topology | Open | ADR after domain/host verification |
| Documentation CI | Introduced in PR #37; exact-head run #29 passed | Keep docs validation; expand app CI with source scaffold |
| Application code/tests | Not present/verified | Start after Gate 0 |
| Production monitoring/backups | Not configured/verified | Select after host decision |

## 11. Production authorization

Production deployment, DNS cutover, data migration, destructive operations, or paid-service activation require explicit project-owner authorization. Staging deployment may proceed only after the environment is provisioned and its access/security boundaries are verified.

## 12. Immediate next action

Verify the exact purchased AzarOnline plan and domain/DNS evidence against the accepted ADR-0001. Then complete unresolved origin, retention, API, and media decisions and create the approved monorepo scaffold. Follow PHASE-1-IMPLEMENTATION-BACKLOG.md.
