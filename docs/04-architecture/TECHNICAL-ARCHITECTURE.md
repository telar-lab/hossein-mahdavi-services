# Technical Architecture — HM-SERVICE-001

**Version:** 1.0.0 — reconciled baseline  
**Status:** Architecture accepted in ADR-0001 (PR #37); hosting verification is an operational deployment gate.

## 1. Architecture goals

- Crawlable public HTML and reliable technical SEO.
- Secure service-request intake and protected admin operations.
- Maintainable modular structure without premature microservices.
- Low operational complexity and compatibility with the actual hosting plan.
- Reuse proven backend patterns from Otragh where appropriate, without blindly copying its SPA or business schema.

## 2. Architectural shape

Approved direction: Modular Monolith; Next.js App Router + TypeScript with SSR/SSG/ISR; Laravel 13 + PHP 8.4; MySQL 8; REST JSON under /api/v1; Laravel Sanctum; target hosting direction AzarOnline cPanel. Public content and private admin/request data must have different caching and authorization rules.

Do not introduce microservices in Phase 1.

## 3. Backend direction

Approved backend: Laravel 13, PHP 8.4, Eloquent, MySQL 8, REST API under /api/v1, and Laravel Sanctum for SPA/session authentication.

This direction aligns with inspected Otragh repository evidence and is fixed by ADR-0001. Verify actual PHP, Composer, and MySQL capabilities on the purchased host before deployment. Do not substitute Express/PostgreSQL/Prisma or another stack without a new owner-approved ADR.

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

Next.js App Router and TypeScript are approved:
- Public pages: static generation/revalidation or server rendering according to content freshness.
- Request form: server-rendered page with interactive client behavior as needed.
- Admin: dynamic, authenticated, uncached private routes.

Next.js runtime support on the exact purchased AzarOnline cPanel plan remains unverified. This is a deployment blocker, not permission to substitute a Laravel-rendered frontend or another stack. If the plan cannot operate the approved architecture, document the incompatibility and obtain an explicit owner-approved ADR before any change.

## 5. API and authentication integration

Use REST JSON and a versioned API. If frontend and API are on separate subdomains, explicitly design:
- Sanctum stateful domains
- Session cookie domain, Secure, HttpOnly, SameSite
- CORS allowlist with credentials
- CSRF cookie and mutation flow
- Local development origins vs staging/production origins

Never put privileged bearer/session tokens in localStorage. Backend authorization is mandatory even when frontend routes are protected.

## 6. Data and storage

Approved relational database: MySQL 8. Verify the actual server version and limits on the purchased host before deployment. Use migrations, foreign keys, explicit indexes, and transaction boundaries.

Store media files outside database blobs. Public content media may be served publicly after approval; customer request attachments remain private and authorization-checked.

## 7. Environments and delivery

Environments: Local, Staging, Production. Use environment-specific configuration and secrets. Never commit credentials or real customer data.

Workflow: Issue → branch → documentation/implementation → tests → PR → CI → Staging → acceptance → explicit Production approval → deployment → smoke checks and monitoring.

## 8. Hosting verification gates

Before configuring deployment on the approved stack, verify:
- PHP and Composer versions
- MySQL/MariaDB version and availability
- Node.js version and persistent process support, if Next.js is considered
- SSH and Git support
- Cron and queue support
- Storage permissions and capacity
- Rewrite rules, SSL, headers, and subdomain configuration
- CPU/RAM/process limits and backup/restore facilities

## 9. Decision status

ADR-0001 accepts the complete Phase 1 stack and Modular Monolith. Hosting-plan capabilities, origin topology, session/cookie configuration, and deployment mechanics remain operational gates. See ADR-0001 in PR #37, IMPLEMENTATION-READINESS-AND-HOSTING-GATES.md, and PHASE-1-IMPLEMENTATION-BACKLOG.md.
