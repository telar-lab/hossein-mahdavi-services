# Technical Architecture — HM-SERVICE-001

**Version:** 1.2.0  
**Status:** Approved architecture baseline; deployment configuration remains subject to environment verification.

## 1. Architecture goals

- Crawlable public HTML and reliable technical SEO.
- Secure service-request intake and protected admin operations.
- Maintainable modular structure without premature microservices.
- Low operational complexity and compatibility with the actual hosting plan.
- Reuse proven backend patterns from Otragh where appropriate, without blindly copying its SPA or business schema.

## 2. Architectural shape

**Approved:** Modular Monolith. The backend exposes a versioned REST API; the Next.js frontend owns public and admin route/layout boundaries. Public content and private admin/request data must have different caching and authorization rules. Microservices are explicitly out of scope for Phase 1.

Do not introduce microservices in Phase 1.

## 3. Backend direction

**Approved backend:** Laravel 13 on PHP 8.4, Eloquent, MySQL 8, REST API under `/api/v1`, and Laravel Sanctum for authentication/session handling. Runtime compatibility checks are deployment-readiness checks; they do not reopen the selected stack.

This direction aligns with inspected Otragh repository evidence. Target-host PHP, database, and Node.js compatibility checks are deployment-readiness gates; they do not reopen the approved architecture. Do not use Express/PostgreSQL/Prisma as the default after the Otragh verification unless a documented and approved ADR establishes a better reason.

Approved implementation baseline: Laravel 13 + PHP 8.4; MySQL 8; Sanctum; REST `/api/v1`. These are fixed Phase 1 architecture decisions, not candidates. Runtime compatibility is checked during deployment readiness only.

Suggested modules:
- Auth and Admin Users
- Services and Service Categories
- Service Requests, Attachments, and Status History
- Portfolio and Portfolio Images
- Articles and Article Categories
- Media
- Business Settings
- Redirects and SEO metadata
- Shared validation, API response, logging, and audit support

## 4. Frontend and rendering

The public site must expose meaningful crawlable HTML. Client-only SPA rendering is not an acceptable default.

**Approved frontend:** Next.js App Router with TypeScript. Rendering policy:
- Public pages: static generation/revalidation or server rendering according to content freshness.
- Request form: server-rendered page with interactive client behavior as needed.
- Admin: dynamic, authenticated, uncached private routes.

The final hosting provider and plan for Dama Gostar are not locked by the provider used for Otragh. The same provider company may be selected, or another provider may be chosen; in either case Dama must have an independently selected account/plan/server and isolated application resources. Otragh's architecture and operational experience are reference inputs only, not proof of Dama host capabilities. Before deployment, verify Dama's actual supported Node.js version, persistent process/application manager, resource limits, build/runtime behavior, and routing configuration. If an operational constraint is found, document a deployment adaptation that preserves the approved Next.js architecture and SEO requirements; do not silently replace the frontend stack.

## 5. API and authentication integration

Use REST JSON and a versioned API. If frontend and API are on separate subdomains, explicitly design:
- Sanctum stateful domains
- Session cookie domain, Secure, HttpOnly, SameSite
- CORS allowlist with credentials
- CSRF cookie and mutation flow
- Local development origins vs staging/production origins

Never put privileged bearer/session tokens in localStorage. Backend authorization is mandatory even when frontend routes are protected.

## 6. Data and storage

Approved database: MySQL 8. Verify the exact version offered by the purchased hosting plan before deployment; any incompatibility is a deployment blocker to resolve without silently changing the approved data platform. Use migrations, foreign keys, explicit indexes, and transaction boundaries.

Store media files outside database blobs. Public content media may be served publicly after approval; customer request attachments remain private and authorization-checked.

## 7. Environments and delivery

Environments: Local, Staging, Production. Use environment-specific configuration and secrets. Never commit credentials or real customer data.

Workflow: Issue → branch → documentation/implementation → tests → PR → CI → Staging → acceptance → explicit Production approval → deployment → smoke checks and monitoring.

## 8. Hosting verification gates

Before finalizing deployment architecture, verify:
- PHP and Composer versions
- MySQL/MariaDB version and availability
- Node.js version and persistent process/application-manager support required by the approved Next.js deployment
- SSH and Git support
- Cron and queue support
- Storage permissions and capacity
- Rewrite rules, SSL, headers, and subdomain configuration
- CPU/RAM/process limits and backup/restore facilities

## 9. Decision status

The approved Phase 1 architecture is **Modular Monolith; Next.js App Router + TypeScript with SSR/SSG/ISR; Laravel 13 + PHP 8.4; MySQL 8; REST API `/api/v1`; Laravel Sanctum**. Hosting provider and plan are **to be independently selected for Dama Gostar**; the Otragh provider company may be reused as a vendor, but the same account/server/resources are not assumed. Architecture selection is closed. Remaining tasks are operational verification of the purchased plan, deployment topology/configuration, secrets, storage, backups, and release runbooks. See `ADR-0001-approved-phase-1-architecture.md`.
