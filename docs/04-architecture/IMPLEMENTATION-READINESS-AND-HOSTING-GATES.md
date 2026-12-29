# Implementation Readiness and Hosting Verification Gates

**Project:** HM-SERVICE-001  
**Version:** 1.2.0  
**Status:** UX design baseline complete; application implementation is gated on hosting and architecture verification  
**Last reviewed:** 2026-12-28

## 1. Current verified state

- Public UX specifications 10.4–10.8 are merged.
- Admin UX specifications for Login, Shell, Dashboard, Requests, Services, Portfolio, Blog, and General Settings are merged.
- Core project requirements, logical database design, API contract, security baseline, design system, and engineering delivery baseline are present.
- A Next.js App Router/TypeScript frontend candidate exists on PR #79 (`feature/79-original-blog-library`) with root `package.json`, `src/` application source, source tests, Browser Quality and frontend CI. PR #79 remains Draft/open/unmerged and is not integrated into `main`.
- Exact-head frontend evidence on 2026-12-28: PR #79 head `c670e9d9c2456cfd6cbfaaceb9fa00948e4a9861` passed 46/46 source tests, zero dependency vulnerabilities, lint/type-check/build, 19 static pages, and 44 browser tests with 4 documented skips. The browser suite includes 320–1440 CSS px reflow/overflow checks and fail-closed request CTA regression tests. This is candidate-branch evidence, not main integration or release.
- No Laravel backend source, migrations, runtime API, admin CMS, notification worker or live SMS implementation is evidenced. Root/backend `composer.json`, `artisan`, and `apps/api` manifests were not found at the inspected paths.
- Documentation Quality and frontend Web/Browser CI workflows are active. A backend-specific CI workflow is not present/evidenced.
- No Staging or Production deployment is claimed.

The current phase is G4 acceptance and Phase 1 product/contract closure. The owner has confirmed the exact shared AzarOnline cPanel account/server used by Otragh; its non-secret technical baseline is recorded below. Node.js/Passenger and persistent Next.js SSR remain unverified. Laravel runtime work remains gated by the approved privacy/security and operational contracts. Domain purchase is deferred to final release and is not a current development blocker.

## 2. Architecture candidates

### 2.1 Approved Phase 1 application baseline; deployment remains host-gated

- Product architecture: Modular Monolith.
- Frontend: Next.js App Router + TypeScript; the public frontend candidate is implemented under the repository-root `src/` tree on PR #79.
- Backend: Laravel 13 + PHP 8.4 target, REST JSON API under `/api/v1`, with Sanctum SPA/session authentication. Runtime implementation has not started.
- Database: MySQL 8 target; exact provider-supported version and limits remain unverified.
- Public pages: server-rendered/ISR behavior and cache revalidation must be finalized against verified host capabilities.
- Admin: authenticated Next.js application consuming protected Laravel APIs; admin runtime UI and API integration are not implemented.
- Media: private staged content media and relation/publication-aware public delivery for approved content. Customer request-image uploads and request-attachment delivery are explicitly excluded from Phase 1.
- Deployment: frontend/API origin topology, cookie, CORS, CSRF, Sanctum stateful domains and trusted proxy must match the actual verified host/domain.

Evidence: Laravel 13.8, Sanctum 4.3, PHP constraint ^8.3, and MySQL configuration were verified in the Otragh project. This is a useful team baseline, not proof that the target host supports the same stack.

### 2.2 Hosting-dependent alternatives

| Hosting capability | Recommended architecture direction | Risks/conditions |
|---|---|---|
| VPS with Node + PHP-FPM + MySQL | Next.js Node service + Laravel API + MySQL behind Nginx/Caddy | Requires server operations, patching, monitoring, backups, TLS, firewall, process supervision |
| Managed host with supported persistent Node app + PHP | Next.js + Laravel if provider documents SSR/process support | Verify port/reverse-proxy behavior, deploy hooks, runtime versions, process persistence, and limits |
| cPanel/shared hosting with Node app manager | Possible Next.js SSR + Laravel only if provider explicitly supports persistent Node processes and routing | Do not assume Node support from a Node version selector alone |
| PHP-only shared hosting | Laravel server-rendered frontend (Blade, optionally progressive React enhancement) + Laravel backend | Next.js SSR cannot be deployed on a PHP-only host; separate managed Node hosting is another option |
| Static-only hosting | Static frontend plus remote API only if dynamic content/SEO revalidation and admin flows are designed for it | Pure static export is not the default recommendation for database-driven content and authenticated admin |

Do not choose a deployment architecture from a hosting brand name alone. Confirm the exact purchased plan and provider documentation.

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

Keep project documentation at repository root. Current repository layout is not the earlier proposed `apps/web` layout:
- `src/` + root `package.json` — current Next.js public frontend candidate on PR #79.
- `apps/api` — potential Laravel 13 API location after Gate 0 and the approved host/security gates; no backend scaffold currently exists.
- `docs/` — product, UX, architecture, database, API, security, operations and handoff records.
- `.github/workflows/` — documentation and frontend quality workflows are present; backend/integration workflows must be added with the backend scaffold.

Do not move the existing frontend into `apps/web` or create a separate repository without a documented architecture decision.

If hosting/deployment ownership or release cadence requires separate repositories, split only through a documented decision; do not create duplicate sources of truth.

## 6. Implementation order

### Gate 0 — Environment and architecture
- Use the owner-confirmed shared AzarOnline cPanel host baseline; verify only remaining runtime capabilities (especially Node.js/Passenger/Next.js SSR), private storage, worker feasibility, upload/proxy limits and restore procedure.
- Defer Dama domain purchase, DNS mapping and final canonical origin to the final release checklist.
- Select deployment topology.
- Record Architecture Decision Records.
- Confirm supported runtime versions and operational constraints.

### Gate 1 — Repository and application scaffolding
- Next.js frontend scaffold exists at repository root on PR #79; it remains a Draft candidate and is not merged into `main`.
- After Gate 0, add the Laravel 13 API scaffold in the approved location; do not assume `apps/api` until the repository/ADR decision is recorded.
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

Documentation Quality and frontend Web/Browser Quality workflows are present and have exact-head successful evidence on the current PR branches. The frontend workflow runs source tests, dependency audit, ESLint, TypeScript, Next.js production build and Playwright browser checks. No Laravel/backend/database integration workflow is evidenced; the first backend code PR must introduce it.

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
| Shared hosting provider/account | Confirmed: same AzarOnline cPanel account/server as Otragh; transferable non-secret baseline documented below | Preserve strict Dama resource isolation |
| Domain/DNS | Deferred by owner until final release | No domain purchase or DNS work during development |
| Node.js/Passenger/Next.js SSR | Unverified | Verify runtime/version and persistent process support before choosing deploy mode |
| PHP/MySQL baseline | PHP 8.4 and MySQL 8.0.34 recorded from shared-host dossier | Recheck only if account state/provider plan changes |
| SSH/Terminal | No usable Terminal/SSH in account-specific dossier; HTTPS Git clone works; outbound SSH 22 blocked | CI handles Composer/build; verify any later account change |
| Cron/worker | Cron minimum one minute; persistent worker not confirmed | Design bounded scheduled jobs; do not assume daemon |
| Backups | cPanel full/partial backups available; off-host restore target unapproved | Define retention/RPO/RTO and test restore before Production |
| Staging environment | Not provisioned/verified | Decide after hosting gate |
| Frontend rendering architecture | Next.js App Router implementation candidate exists on PR #79; SSR/ISR/cache topology remains host-gated | Finalize deployment mode after host verification |
| API origin/cookie topology | Open | ADR after domain/host verification |
| CI workflow | Documentation and frontend workflows present; backend CI absent | Add Laravel/database/security/integration workflow with backend scaffold |
| Application code/tests | Frontend candidate exists on PR #79; no backend runtime code/tests | Continue frontend QA; backend scaffold after Gate 0 |
| Production monitoring/backups | Not configured/verified | Select after host decision |

## 11. Production authorization

Production deployment, DNS cutover, data migration, destructive operations, or paid-service activation require explicit project-owner authorization. Staging deployment may proceed only after the environment is provisioned and its access/security boundaries are verified.

## 12. Immediate next action

The owner has confirmed the shared AzarOnline cPanel account/server; do not ask again for provider/server identity or purchase evidence. Use the transferable non-secret baseline documented in the owner-confirmed section below. The next hosting verification is limited to account-specific Node.js/Passenger versions, persistent Next.js SSR/routing, private storage and worker feasibility; do not infer these from Application Manager presence. Domain purchase/DNS/canonical origin are deferred until final release and are not Gate 0 blockers for development. Continue G4 and contract closure; keep Staging/Production, DNS and release fail-closed.


### Cross-project hosting evidence isolation — 2026-12-28

A Library search surfaced the cPanel dossier under Otragh project records, but the owner has since explicitly confirmed that Dama Gostar uses the exact same AzarOnline cPanel hosting account/server. Therefore its non-secret account/server capabilities and constraints are transferable to Dama as a shared-host baseline. Otragh application resources remain isolated and must never be copied: domain, DB identifiers/users, app paths, credentials, repository/deployment paths, configuration and production data. Node.js/Passenger/Next.js SSR remain unverified; domain purchase/DNS are deferred to final release.

 
### Exact-head UX and host-evidence update — 2026-12-28

PR #79 current head: `c670e9d9c2456cfd6cbfaaceb9fa00948e4a9861`. Exact-head frontend evidence is now 46/46 source tests, zero dependency vulnerabilities, lint/type-check/build and 19 static pages; Browser Quality is 44 passed / 4 documented skips across Chromium, Firefox and WebKit, including 320 CSS px reflow/overflow coverage and fail-closed Contact/global-header CTA regression checks. Documentation Quality passed. See the current Project Status and Handoff for run IDs and artifact.

Dama's project-specific CI rule requires GitHub-hosted `ubuntu-24.04` and explicitly prohibits self-hosted/Mac/MSI/UTM/WSL runners for authoritative checks. The current workflows follow that rule.

Vercel's project read endpoint does not expose `previewDeploymentsDisabled`; after the 2026-12-28 branch commits, the deployment-history query returned zero records since 00:00 UTC. This is observed suppression evidence for those commits, not an independent read-back of the setting. No deployment, alias, DNS or Production action was performed.

The shared AzarOnline cPanel host/server is owner-confirmed. The Otragh dossier is transferable only for non-secret host capabilities/constraints; Otragh application resources and secrets remain excluded. Dama's Node.js/Passenger/Next.js SSR capability is still unverified. Domain purchase/DNS are intentionally deferred to final release.


## Latest exact-head frontend and governance checkpoint — 2026-12-28

PR #79 head `a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b` contains only the scope-documentation amendment in `OWNER-ACCEPTED-HOMEPAGE-BASELINE.md`; no frontend application code changed. Exact-head Web Quality #52272415486, Browser Quality #52272415400 and Documentation Quality #52272415424 all completed SUCCESS. Browser artifact #18041591075 (SHA-256 `18e7649fd0f3d562c0eacf73cef529faee0d74eb0084edb32891fafe52903cf3`).

PR #85's governance/API documentation branch had exact-head Documentation Quality #52272926850 SUCCESS on head `0aedb0ee83eacc0f7788a4f227fe8081fb8c162b` when this checkpoint was prepared. This validates documentation/OpenAPI/static checks only.

No backend runtime, migrations, admin UI, worker, provider procurement/activation, live SMS, host/domain changes, Staging, Production, merge or release occurred. Issue #42 remains OPEN/BLOCKING. G4 remains IN PROGRESS; automated CI does not replace manual screen-reader/200% zoom, interaction-state review or client/owner acceptance.

## Owner-confirmed hosting and deferred domain decision — 2026-12-28

**Owner confirmation:** Dama Gostar uses the exact same AzarOnline cPanel hosting account/server as Otragh. This is a confirmed infrastructure fact, not merely an intended provider direction. The non-secret capabilities and constraints recorded in the Otragh cPanel dossier are the transferable baseline for this shared host; this does not authorize reuse of Otragh application resources or secrets.

**Transferable host baseline from the shared server dossier:** cPanel 136.0.28; PHP 8.4 with Laravel-required extensions; MySQL 8.0.34; no usable Terminal/SSH; cPanel Application Manager, Cron Jobs, Git Version Control, File Manager and dashboard deployment controls; cron minimum interval one minute; PHP memory limit 128 MB; AutoSSL and custom document roots; full/partial cPanel backups; HTTPS GitHub clone works while outbound SSH port 22 is blocked. Composer and frontend compilation must run in CI, not on the host. Do not assume a persistent worker. Off-host backup retention/restore target is not approved.

**Still unverified on this shared host:** Node.js runtime availability/version, Passenger support and version, and whether this account can run Next.js SSR/standalone persistently with the required routing. cPanel Application Manager alone is not proof of working Next.js SSR. These checks remain a Gate 0 deployment-architecture dependency; do not silently change the approved Next.js + Laravel architecture.

**Resource isolation:** Dama must use its own domain when purchased, DNS records, document root/app paths, database and DB user, environment variables/secrets, deployment branch/configuration and production data. Never reuse Otragh's domain, database identifiers, credentials, repository paths, deploy configuration or data. The shared server does not mean shared application state.

**Domain decision:** The owner explicitly deferred purchasing the Dama Gostar domain until the final release/launch stage. Domain purchase, DNS mapping, final canonical origin, SSL hostname binding and production callback/origin values are therefore NOT current development blockers. Keep them as a final-release checklist. Continue implementation planning and non-domain-dependent work now; use local/CI environments and temporary non-production test origins where appropriate. Do not invent or reserve a domain.

**Execution boundary:** This correction does not itself verify the live cPanel account during this session, establish Node/Passenger capability, provision a Dama database/app, authorize credential changes, DNS changes, Staging/Production deployment, merge or release. Issue #42 remains OPEN/BLOCKING until the remaining host/runtime, privacy/legal, security, provider and operational evidence is complete.


## 9. Privacy/data lifecycle implementation gate — 2026-12-28

The Phase 1 data inventory and control design is now centralized in [Data Lifecycle and Privacy Controls](../07-security/DATA-LIFECYCLE-AND-PRIVACY-CONTROLS.md), with explicit test IDs PRIV-001–PRIV-011 in the Contract Test Matrix.

Gate 0/3 must distinguish engineering-safe work from policy-dependent work:

- Engineering may proceed with data minimization, server-side authorization, safe DTO boundaries, secret/log redaction, append-only audit design and non-destructive test scaffolding.
- Do not set retention periods, legal basis, jurisdiction, controller identity, public privacy wording, legal-hold authority, backup expiry, RPO/RTO or incident reporting deadlines by assumption.
- Do not implement destructive retention/deletion jobs or automatic cleanup schedules until their policy triggers and durations are approved.
- Before Production, prove that deletion/anonymization covers linked request history and notification/provider metadata and that backup restore cannot silently reintroduce deleted records.
- The client/controller and appropriate legal reviewer must approve the jurisdiction-specific processing and telecom/privacy terms. The user's current physical location is not evidence of the project's operating jurisdiction.

This refinement does not close Issue #42 or authorize Production processing. Legal/privacy decisions and operational evidence remain blocking gates.


## 10. Shared-host security isolation gate — 2026-12-28

The owner-confirmed shared AzarOnline cPanel account/server creates a cross-project trust boundary. Follow the [Phase 1 Threat Model](../07-security/PHASE-1-THREAT-MODEL.md), especially TH-13. Before Production, verify whether Dama and Otragh have distinct OS/process identities or equivalent enforced isolation, whether one app can read the other's source/env/log/backup files, and whether DB grants, cron/app entries, writable paths and resource limits are isolated. Separate DB names/users and document roots are necessary but do not alone prove process/filesystem isolation. If the provider cannot demonstrate adequate isolation, Production remains blocked pending an approved separate hosting identity/account or another deployment boundary. Any cost/scope impact requires owner review; no hosting change is authorized here.


## Exact-head Documentation Quality validation — 2026-12-28

PR #85 head `a0d023f4ad8d253e9e9da3664d109b2f0e2ef91d` completed Documentation Quality run #52278279414 / run #990 with **SUCCESS**. Job #161674028268 completed successfully; all 8 workflow steps passed, including documentation validator tests, OpenAPI 3.1 validation and repository documentation validation. This result is tied to this exact SHA and validates documentation/schema/static integrity only. It does not validate runtime backend, host capabilities or process/filesystem isolation, accessibility acceptance, SMS delivery, backup restore, Staging or Production. PR #85 remains Draft/open/unmerged; Issue #42 remains OPEN/BLOCKING. No merge, deployment, DNS or hosting mutation occurred.
