# Project Rules

**Version:** 1.1.0  
**Status:** Approved baseline with owner-authorized Phase 1 scope amendment CHG-001  
**Last reviewed:** 2026-12-28  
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
- Request form: full name, phone, service type, city/area, optional address and description, and optional preferred callback-time window. Customer request-image uploads/attachments are excluded from Phase 1.
- Request status values: `new`, `reviewing`, `contact_needed`, `in_progress`, `completed`, and `cancelled`; terminal states and allowed transitions are defined in the owner-authorized lifecycle decision register.
- Provider-neutral transactional notifications, with SMS as the first channel, under scope amendment CHG-001.
- Basic technical SEO and production deployment preparation.

Excluded from Phase 1:
- Full CRM, customer accounts, technician dispatch/work orders, accounting, inventory, online store, payment gateway, marketing/promotional/bulk SMS, inbound SMS capture, automatic WhatsApp/call ingestion, mobile application, AI/advanced automation, ongoing SEO services, and advertising.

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


## 8. Owner-authorized scope amendment CHG-001 — transactional notifications (2026-12-27)

**Authority:** The project owner delegated product/technical decisions to the delivery team and authorized a provider-neutral transactional notification subsystem as part of Phase 1. The controlling decision record is `docs/04-architecture/PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md`, reflected in PR #85 and Issue #42. This amendment supersedes the earlier blanket exclusion of automated SMS in this file and any earlier Phase 1 document where that wording conflicts.

**Included scope:**
- Customer receipt SMS after a request is durably accepted.
- Customer SMS for the approved customer-relevant request status transitions.
- Internal operational alert for a newly accepted request, only to configured and verified recipients.
- Provider-neutral adapter, transactional outbox, bounded retry/deduplication, delivery status history, safe admin controls and approved templates.

**Still excluded:**
- Marketing, promotional, bulk, sales, cross-sell and satisfaction-campaign SMS.
- Inbound SMS capture, SMS-based login/recovery, public request lookup and customer accounts.
- Arbitrary free-form bulk sending.
- Automatic WhatsApp/call ingestion or appointment/arrival promises based on a callback-time preference.

**Alternatives considered:** Keep all automated SMS outside Phase 1, or include only transactional request/operations messages. The owner-authorized decision selects the latter; it does not authorize a general marketing platform.

**Commercial and schedule impact:** The existing documented development amount of 30,000,000 toman and original 18–28 working-day estimate remain the recorded commercial baseline; this technical scope decision does not itself amend the signed agreement, approve an additional fee, or promise the original schedule remains achievable. Provider account, sender-line, plan, message usage and other third-party charges remain separate. The incremental engineering effort and revised delivery forecast have not been commercially re-estimated; they must be assessed after actual hosting, provider and legal/security dependencies are verified. Any fee or contractual deadline change requires a separate written agreement.

**Dependencies and risks:**
- Client-owned provider account, verified sender line, plan/API credentials and approved live templates.
- Approved privacy notice/lawful basis, message purpose and retention policy for the actual operating jurisdiction.
- Verified hosting/runtime, persistent database, worker/cron capability, secure secret storage, monitoring and rollback.
- Provider outages, duplicate sends, message cost, recipient verification, delivery-status ambiguity and personal-data leakage.

**Acceptance criteria:**
1. Request persistence succeeds independently of SMS availability; SMS failure never rolls back an accepted request.
2. Request and outbox intent commit atomically; duplicate/idempotent submissions do not create duplicate notifications.
3. Only allowlisted transactional events and verified recipients can trigger messages.
4. Message templates use approved, minimal variables; no request description, address, internal note, password, OTP or session data is sent.
5. Delivery states, attempts, retries and manual resends are auditable and bounded.
6. Provider pause/feature-flag and admin-inbox fallback are tested; live sends require client-owned credentials and explicit test authorization.

**Approval and implementation boundary:** Owner authorization is recorded in the dated architecture decision above. This amendment authorizes the product scope, not provider procurement, credential entry, live sends, hosting changes, production deployment or release. Runtime implementation remains gated by Issue #42.
