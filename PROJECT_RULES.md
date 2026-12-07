# Project Rules

**Version:** 1.0.0  
**Status:** Approved baseline  
**Last reviewed:** 2026-12-07  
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
- Next.js is a candidate, subject to verifying the actual hosting plan's deployment support.
- Backend and database choices are not final until the Otragh repository's actual configuration and the target cPanel/hosting capabilities are inspected.
- Do not assume Express/PostgreSQL or assume the Otragh stack without repository evidence.
- The proposed Laravel/PHP/MySQL alignment remains **Needs Verification** until checked against source files and hosting constraints.
- API contracts, database design, and authentication specifications must be reconciled with the selected implementation before coding.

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
