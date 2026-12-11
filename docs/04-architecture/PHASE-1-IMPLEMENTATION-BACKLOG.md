# Phase 1 Implementation Backlog — HM-SERVICE-001

**Project:** Dama Gostar Service Platform  
**Project ID:** HM-SERVICE-001  
**Version:** 1.0.0  
**Status:** Approved implementation sequence; execution gated by environment and client inputs  
**Related issue:** #39  
**Architecture authority:** ADR-0001 on PR #37  
**Last reviewed:** 2026-12-11

## 1. Purpose and rules

This backlog converts the approved product, UX, architecture, database, API, and security baselines into dependency-ordered implementation work. It is not evidence that code, environments, tests, or deployments already exist.

Fixed architecture (do not reopen): Modular Monolith; Next.js App Router + TypeScript; SSR/SSG/ISR; Laravel 13 + PHP 8.4; MySQL 8; REST JSON `/api/v1`; Laravel Sanctum; target hosting direction AzarOnline cPanel. Hosting-plan checks determine deployment feasibility/configuration, not a silent stack substitution. Any architecture deviation requires a new ADR and explicit owner approval.

Non-negotiable delivery rules:
- Issue-first, isolated branch, PR, review, exact-head CI.
- No Done without required tests, review, docs, and acceptance evidence.
- Never delete, skip, weaken, or bypass tests to obtain green CI.
- Public content is factual and owner-approved; no invented claims, portfolio projects, testimonials, credentials, or metrics.
- Private request data and attachments are never publicly cached or served.
- Staging before Production; Production, DNS cutover, destructive operations, and paid activations require explicit owner authorization.
- Phase 1 scope exclusions remain binding.

## 2. Current verified baseline

- Public UX textual specifications: stages 10.1–10.8; 10.4–10.8 have repository artifacts and recorded PR history.
- Admin UX textual specifications: Login, Shell, Dashboard, Requests, Services, Portfolio, Blog, General Settings.
- Visual handoff/component specification for Portfolio and Blog is in PR #38; this is not Figma, app code, or browser QA.
- Approved architecture ADR-0001 is in PR #37.
- Documentation integrity workflow and validator tests are in PR #37; successful exact-head run #29 validates documentation only.
- PR #32 contains two owner-approved brand images. Public use and adaptation are approved; canonical originals remain preserved and derivatives are separate.
- Confirmed hours: 08:00–20:00 Asia/Tehran on working days except holidays.
- The default branch tree currently contains documentation; no application source/manifests, app tests, staging, or deployment evidence have been verified.
- Exact purchased hosting plan, domain/DNS, and credentials are not present in the repository. Never place secrets in Git or chat.

## 3. Workstream A — Project and client inputs

### A1. Client content and publication approvals
**Outputs:** verified service catalogue, service-area wording, approved About copy, approved contact details, public hours, portfolio/media permissions, final public copy.
**Acceptance:** every public fact has source/approval; unknown values are omitted rather than fabricated; all public pages have a content-ready or explicitly blocked state.
**Tests/review:** content integrity checklist; Persian copy review; external link and phone formatting checks.
**Dependencies:** client response and existing content baseline.

### A2. Hosting and domain evidence
**Outputs:** exact AzarOnline plan/product, PHP 8.4, Composer, MySQL 8, Node persistent process/Next.js SSR, SSH/Git, cron/queue, storage/upload limits, SSL, subdomains, rewrite/reverse proxy, outbound networking, resource limits, backups/restore, logs, staging capability.
**Acceptance:** each capability marked verified/not supported/unknown with provider evidence; operational topology documented; no secrets recorded.
**Blocker owner:** project owner/provider.
**Important:** if plan cannot host an approved runtime, stop deployment planning and present a documented compatible hosting option for explicit approval; do not silently change architecture.

### A3. Origin and environment topology
**Outputs:** local/staging/production hostnames, frontend/API origin mapping, cookie domain, Sanctum stateful domains, CORS allowlist, CSRF bootstrap, trusted proxy rules, SSL.
**Acceptance:** threat-reviewed origin diagram and executable configuration matrix.
**Dependencies:** domain/DNS and hosting evidence.

## 4. Workstream B — Engineering foundation

### B1. Monorepo scaffold
**Proposed structure:** `apps/web` (Next.js App Router + TypeScript), `apps/api` (Laravel 13), `docs`, `.github/workflows`.
**Acceptance:** pinned runtime/tool versions, lockfiles, reproducible local setup, safe `.env.example`, no secrets, health endpoints, baseline error handling, formatter/linter/type checks.
**Tests:** clean install and build in CI on supported runtimes.
**Dependencies:** hosting/runtime evidence is required for deployment, but local scaffolding can begin using the approved versions.

### B2. CI and quality gates
**Checks:** docs integrity; frontend install/lint/typecheck/unit/component/build; backend Composer install/format/static analysis/unit/feature tests; MySQL migration/integration tests; OpenAPI validation; dependency/security audit; E2E smoke; accessibility/SEO smoke where tooling is available.
**Acceptance:** required checks are stable, exact-head, least-privilege, pinned; failures block completion; no test weakening.
**Dependencies:** source manifests and test infrastructure.
**Branch protection:** owner/admin enables required checks; until verified, record as a governance risk, not a completed control.

### B3. Observability and operations baseline
**Outputs:** structured logs, correlation IDs, redaction policy, health/readiness endpoints, error reporting plan, backup/restore runbook, RPO/RTO, incident and rollback runbooks.
**Acceptance:** no secrets/needless personal data in logs; restore test evidence before Production.
**Dependencies:** host capabilities and operational owner.

## 5. Workstream C — Data, API, and security

### C1. Database schema and migrations
Implement only Phase 1 entities from DATABASE-DESIGN.md: administrator, service categories/services, service requests, request attachments, request status history, portfolio/categories/media, articles/categories, business settings, SEO/redirect support only as approved.
**Acceptance:** normalized schema, foreign keys, unique constraints, indexes, explicit delete/retention rules, UTC timestamps, transactions, reversible migrations where practical.
**Tests:** migration up/down or safe rollback strategy; constraints; request/status transaction; no public leakage of sequential IDs.
**Gate:** retention/deletion and preferred-contact-time representation resolved before migration freeze.

### C2. OpenAPI and API contract
**Outputs:** machine-readable OpenAPI for all public/admin endpoints; shared error envelope; validation rules; pagination/sorting allowlists; rate limits; cache policy; status codes.
**Acceptance:** OpenAPI validation in CI; frontend-generated or contract-checked types; integration tests cover request/response and error cases.
**Dependencies:** database model and API contract reconciliation.

### C3. Authentication and authorization
**Outputs:** secure single-admin provisioning, Sanctum SPA/session flow, CSRF/CORS, session rotation/expiry/logout, login rate limiting, generic errors, server-side authorization for every admin operation.
**Acceptance:** no public signup/default password; no privileged token in localStorage; 401/403 semantics; IDOR/BOLA tests for requests and attachments; audit actor/time.
**Dependencies:** origin topology and host session support.

### C4. Upload/media pipeline
**Outputs:** public approved media and private request attachments as distinct storage/delivery policies; generated filenames; content/MIME/signature checks; size/count limits; safe image processing; orphan cleanup; authorization checks.
**Acceptance:** malicious/malformed files rejected; private files inaccessible without authorization; published media cache policy verified; derivatives traceable to approved originals.
**Dependencies:** storage/limits and final media rules.

### C5. Privacy and abuse controls
**Outputs:** request retention/deletion/anonymization policy, privacy notice inputs, rate limiting, anti-bot/honeypot, duplicate submission handling, log redaction.
**Acceptance:** data minimization; no sensitive data in URLs/logs; tests for rate limits, retries, and access control.
**Dependencies:** owner/legal decisions where applicable.

## 6. Workstream D — Vertical-slice implementation order

Each slice must include UI, API, database, validation, authorization, automated tests, responsive/RTL/accessibility QA, SEO/cache rules, docs, and acceptance evidence.

1. **Foundation + shared shell:** app shell, public/admin route boundaries, typography/tokens, navigation, error/404 states, health checks.
2. **Public Home + Services:** service categories/list/detail, active/published filtering, crawlable metadata and internal links.
3. **Service request end-to-end:** form → server validation → private attachment flow → persistence/status New/history → admin list/detail/status updates.
4. **Admin Services management:** CRUD, validation, publication state, ordering; public/request-form reflects active published services.
5. **Portfolio + media:** admin CRUD and safe media; public listing/detail only for approved published records.
6. **Blog + media:** admin CRUD/categories and public listing/article pages; safe rich-text handling and SEO.
7. **About, Contact, General Settings:** approved public facts and shared settings; cache revalidation; verified contact links and hours.
8. **SEO and release hardening:** sitemap/robots/canonical/metadata/structured data, redirects, performance, accessibility, security, backups/restore, monitoring.

No extra features are implied by this sequence.

## 7. Cross-cutting acceptance matrix

| Area | Required evidence |
|---|---|
| Functional | Acceptance tests for each approved user journey |
| Database | Migration tests, constraints, transaction and retention tests |
| API | OpenAPI validation, contract and error tests |
| Security | Auth, authorization, CSRF/CORS, rate-limit, upload, IDOR/BOLA tests |
| Privacy | Data minimization, private attachment access, retention and log redaction |
| UX | Responsive layouts, RTL/bidi, all loading/empty/error/success states |
| Accessibility | Keyboard, focus, labels/errors, contrast, semantic landmarks, zoom/reflow, reduced motion; WCAG 2.2 AA target |
| SEO | Crawlable HTML, correct status codes, canonical, sitemap, robots, metadata, published-only indexing |
| Performance | Optimized images/fonts, reserved dimensions, bounded payloads, caching rules |
| Operations | Health checks, monitoring, backups, restore rehearsal, rollback plan |
| Release | Staging smoke/acceptance, owner acceptance, explicit Production approval |

## 8. Release gates

### Staging
- Host and environment verified.
- Secrets configured outside Git.
- Migrations and non-sensitive seed data reviewed.
- Exact artifact/commit recorded.
- CI green and E2E smoke pass.
- Manual responsive, accessibility, security, and content QA complete.
- Backup/restore and rollback evidence recorded.
- Owner acceptance of staging behavior/content.

### Production
- Explicit written owner authorization.
- Domain/DNS and hosting purchase/account ownership confirmed.
- Production backup checkpoint and migration/rollback plan.
- Exact artifact SHA and deployment log.
- Smoke tests and monitoring after deployment.
- No deployment is authorized by this backlog itself.

## 9. Definition of Done for every backlog item

- Issue scope/non-goals and acceptance criteria met.
- Tests added and actually run; no skips/weakening to green.
- Exact final PR SHA has passing required CI.
- Diff/security/accessibility/RTL/responsive review complete as applicable.
- Documentation and register synchronized.
- No critical/high finding left unexplained.
- Staging verified for release-bound work.
- Owner approval recorded where business content or release authorization is required.

## 10. Open dependencies and ownership

| Dependency | Current status | Owner |
|---|---|---|
| Exact hosting plan/runtime evidence | Not verified | Project owner/provider |
| Domain/DNS purchase and ownership | Not verified | Project owner |
| Public phone/email/address/social links | Must be verified before publication | Project owner |
| Service catalogue and detailed copy | Must be approved before publication | Project owner |
| Request retention/deletion policy | Decision required before Production | Project owner + engineering |
| Final digital design tokens | Provisional; source sampling and rendered contrast QA required | Design + owner |
| Branch protection/required checks | Owner plans to enable; API verification pending | Repo owner/admin |
| Application source and CI | Not yet present on main | Engineering |
| Staging/Production environments | Not provisioned/verified | Project owner + engineering |

## 11. Explicit Phase 1 exclusions

Full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp/call capture, mobile app, AI/advanced automation, ongoing SEO services, monthly content production, advertising, and multi-admin role management remain excluded unless separately scoped and approved.
