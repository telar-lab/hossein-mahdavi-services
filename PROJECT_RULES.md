# Project Rules

**Version:** 1.1.0  
**Status:** Approved baseline  
**Last reviewed:** 2026-12-25  
**Project:** Hossein Mahdavi Services Platform

## 1. Project principles
- Deliver the agreed Phase 1 scope before expanding into optional future modules.
- Prefer maintainable, secure, accessible, SEO-friendly solutions over shortcuts.
- Keep the architecture extensible, but do not implement out-of-scope future features prematurely.
- Keep business ownership of the domain and business data with the client, subject to the final written agreement.
- Do not place client secrets or sensitive personal data in Git.

## 2. Scope control
Phase 1 is a Persian, RTL, responsive service website with a basic administrator panel and service-request intake.

Included at baseline:
- Public pages: Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, and Service Request.
- Admin: Login, Dashboard, Requests and Request Detail, Services, Portfolio, Blog, and General Settings.
- Request form: full name, phone, service type, city/area, optional address, description, optional image, and optional preferred contact time.
- Initial request statuses: New, Under Review, Needs Contact, In Progress, Completed, Cancelled.
- Basic technical SEO and production deployment preparation.

Excluded from Phase 1:
- Full CRM, customer accounts, technician dispatch/work orders, accounting, inventory, online store, payment gateway, automated SMS, automatic WhatsApp ingestion, mobile application, AI/advanced automation, ongoing SEO services, and advertising.

Any change to this scope requires an explicit change record with impact on cost, schedule, dependencies, and acceptance criteria.

## 3. Client facts and content integrity
- Business services, brands, service areas, opening hours, contact details, credentials, prices, and portfolio entries must be confirmed by the client.
- Calls and WhatsApp conversations are not automatically captured in Phase 1. Only website-submitted requests are stored by the system.
- Never publish invented reviews, ratings, certifications, client logos, service areas, prices, or claims.
- Unconfirmed content must remain clearly marked as placeholder and must not reach Production.

## 4. Architecture constraints
- Frontend must produce crawlable server-rendered or statically generated HTML for public SEO pages; a client-only SPA is not an acceptable default.
- Approved architecture: Modular Monolith; Next.js App Router + TypeScript with SSR/SSG/ISR; Laravel 13 + PHP 8.4; MySQL 8; REST API under `/api/v1`; Laravel Sanctum.
- Target hosting direction: AzarOnline cPanel. Verify the exact purchased plan's runtime and operational limits before deployment; this is a deployment-readiness gate, not a reason to reopen the approved stack.
- Do not silently substitute another frontend/backend/database/authentication architecture. Any proposed deviation requires a documented ADR and explicit project-owner approval.
- API contracts, database design, authentication, cookies, CORS, and CSRF behavior must implement and remain consistent with the approved architecture.

## 5. Quality gates
- Every change needs acceptance criteria and appropriate tests.
- CI failures block merge and release.
- Tests must never be removed or weakened to make CI green.
- Defects should receive regression tests.
- Staging is required before Production.
- Production deployment requires explicit authorization.
- Record evidence for test runs and deployment outcomes.

## 6. Change management
For every material change, record:
- Context and reason
- Proposed change
- Alternatives considered where relevant
- Scope and affected documents/modules
- Risks and dependencies
- Approval and date
- Migration, test, and rollback implications

## 7. Delivery and commercial baseline
The agreed Phase 1 development amount is 30,000,000 toman. Domain, hosting/server, and third-party service charges are separate. The estimated delivery window is 18–28 working days, dependent on timely client inputs and approvals. The technical warranty is 60 days after handover for defects in agreed and delivered functionality. Any ongoing support or later phase must follow its separate agreed terms. Refer to the signed/final client agreement for binding terms.

## 8. CI execution policy — effective 2026-12-25

- All engineering workflows for this repository must run on GitHub-hosted standard runners, using `ubuntu-24.04` for the current project workflows.
- `self-hosted`, custom runner labels, Mac, MSI, UTM, WSL, local databases/services and external CI providers are prohibited for authoritative checks.
- GitHub Actions exact-head results are authoritative. Local checks are optional convenience only.
- Preserve workflow permissions, action pins, dependency audits, test assertions, browser matrices and artifacts. Never weaken or skip checks to accommodate runner selection.
- This policy applies to Docs, Web, Browser, Backend, API, Database, Security and approved deployment automation. Use GitHub Actions service containers for ephemeral DB/service dependencies.
- Repository visibility must not be changed automatically to alter runner eligibility. Any exception requires a separately approved security decision.
- The current hosted-only implementation is present in the PR #63 → #77 → #79 integration ancestry and must be validated on the exact final head before merge.
