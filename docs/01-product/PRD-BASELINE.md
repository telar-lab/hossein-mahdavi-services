# Product Requirements Document (PRD)

**Product:** Hussein Mahdavi Service Platform  
**Project ID:** HM-SERVICE-001  
**Version:** 1.1.0 — reconciled baseline  
**Status:** Baseline for design and technical refinement  
**Source:** User-supplied PRD v1.0; reconciled against Project Charter and API/DB notes.

## 1. Product vision

Provide a trustworthy Persian online presence for Hossein Mahdavi's technical-services business, help prospective customers discover verified services and submit service requests, and provide the business owner with a basic admin panel for requests and public content.

The Phase 1 product consists of a public website and a protected admin panel. It must be architected so future modules can be added without implementing them prematurely.

## 2. Roles

### Visitor
Can browse public pages, use phone/WhatsApp links, and submit a service request. No account is required.

### Customer
In Phase 1 this is a visitor who submits a request; no customer account or self-service portal is included.

### Administrator
One administrator account for Hossein. Can review requests, update statuses, manage services, portfolio, articles, and general business settings. Multi-user access, technicians, and advanced roles are out of scope.

## 3. Public website requirements

Required routes:
- /
- /about
- /services
- /services/[slug]
- /portfolio
- /portfolio/[slug]
- /blog
- /blog/[slug]
- /contact
- /request-service

Home page sections may include Header, Hero, service overview, verified differentiators, business introduction, real portfolio preview, service process, service areas, FAQ where confirmed content exists, CTA, contact summary, and Footer.

Service listing shows only active and published services. Service detail includes title, summary, full content, relevant imagery, process/benefits where verified, FAQ where real answers exist, related services/portfolio where available, and request/contact CTAs. A service CTA preselects the relevant service in the request form, while allowing the visitor to change it.

Portfolio items must represent real work and have client permission for publication. Blog supports draft and published states. Contact details and service areas are centrally managed and must be confirmed by the client.

## 4. Service request form

Fields:
- Full name: required
- Phone: required
- Service: required in the submitted form; service may be preselected from a detail page
- City: required
- Area/neighborhood: required
- Exact address: optional
- Problem description: optional
- Preferred contact time: optional Select with stable enum values `morning` (08:00–12:00), `midday` (12:00–16:00), `afternoon` (16:00–20:00), Asia/Tehran; null means no preference and is not an appointment

Flow:
1. Visitor opens the form.
2. Enters the required contact/location/service fields and optional address, description and callback-time preference.
3. Client-side feedback is provided; server validation remains authoritative.
4. Backend validates and normalizes the allowlisted fields and requires an `Idempotency-Key` UUID for each logical submission.
5. Backend atomically persists the request, its non-guessable reference, idempotency metadata and exactly one initial `new` history event.
6. A transactional notification outbox intent is committed with the request; provider delivery runs asynchronously and never blocks request persistence.
7. Only after confirmed persistence does the UI show success and the 22-character request reference. The acceptance SMS includes the same reference when SMS is enabled.

Customer request-image uploads are excluded from the Phase 1 contract. Do not render an attachment control or accept attachment fields. Validation includes normalized phone validation, valid active/published service selection, required city/area, safe text handling, anti-spam controls and idempotent retry behavior.

The historical JPEG/PNG/WebP, 5 MB/file and max-three request-image proposal is superseded and unapproved. Customer request-image uploads and all request-attachment delivery are excluded from Phase 1. Separately, admin shared content-media upload is in Phase 1; its decoded MIME allowlist, byte/dimension/body limits, processing and cleanup policy remain gated by verified host/proxy/PHP evidence and a separate approved content-media policy.

Calls and WhatsApp conversations are external contact channels and are not automatically captured in Phase 1.

## 5. Request management

Admin list fields: request reference, customer name, phone, service, city/area, created time, and status.

Admin capabilities: search by name/phone; filter by service/status/date; sort by creation time; inspect authorized request details; update status only through the approved transition graph; view append-only status history and request-specific notification delivery history. General mutable admin notes and customer request attachments are excluded from Phase 1.

Statuses:
- new
- reviewing
- contact_needed
- in_progress
- completed
- cancelled

Status history records previous/new status, explicit actor type (`system` or `admin`), optional administrator user reference, immutable role-label snapshot, server timestamp and optional event-scoped note. Initial request history uses actor type `system`; admin transitions use `admin`. State changes and history insertion are atomic.

The approved Phase 1 graph is `new → reviewing/cancelled`; `reviewing → contact_needed/in_progress/cancelled`; `contact_needed → reviewing/in_progress/cancelled`; `in_progress → contact_needed/completed/cancelled`. `completed` and `cancelled` are terminal; reopening is excluded from Phase 1.

Transactional customer SMS is sent for accepted, contact-needed, in-progress, completed and cancelled events. Internal new-request alerts are sent only to verified recipients after provider activation. SMS is asynchronous and never blocks request intake/status changes. Technician assignment, appointment scheduling, invoice, payment and work-order workflows remain out of scope.

## 6. Dashboard

Show real database counts for total, new, reviewing, in-progress, and completed requests, plus recent requests. Charts are optional and only justified when real data exists. No advanced analytics, forecasts, or financial reporting.

## 7. Content management

### Services
Create/edit/list, activate/deactivate, draft/publish, display order, image and content. Slugs must be unique. Deactivation is not the same as draft status. Historical requests must remain valid if a service is later deactivated or archived.

### Portfolio
Create/edit/list, images/gallery, service relation, project date, publication status, display order, and delete confirmation. Only real approved items may be published.

### Blog
Create/edit, draft/publish, category, cover image, slug, SEO title/description, publication date. Drafts are not public.

### Business settings
Centralized business/display name, introduction, phone, WhatsApp, address if any, city/areas, hours, social links, and logo. Do not hardcode unconfirmed values.

## 8. Authentication and security

No public registration. One administrator account created through a secure deployment/administrative process; no public default password. Use secure session-based authentication, HttpOnly cookies, HTTPS, CSRF protection for cookie-authenticated mutations, server-side authorization, rate limiting, secure password hashing, safe file storage, and secrets outside Git. Frontend route protection never replaces backend authorization.

Exact cookie, domain, CORS, CSRF, session, and Sanctum configuration depends on the selected architecture and host.

## 9. UI/UX and accessibility

Persian RTL, mobile-first, readable typography (Vazirmatn candidate), clear hierarchy, real imagery, accessible controls, visible focus, keyboard support, meaningful errors, and responsive layouts. Target WCAG 2.2 AA. Public and admin may have distinct visual density while sharing Design System foundations.

## 10. SEO and performance

Public pages must render crawlable HTML through SSR/SSG/ISR or another verified server-rendered approach. Include metadata, canonical URLs, sitemap, robots, Open Graph, semantic headings, internal links, alt text, appropriate structured data, 404 handling, image optimization, caching of public content, and pagination where needed. Admin and private pages must not be indexed or publicly cached. No ranking or customer-volume guarantee is made.

## 11. Data and conceptual entities

Admin Users, Services, Service Categories, Service Requests, Request Status History, Notifications/Outbox, Notification Attempts/Provider Receipts, verified internal notification recipients, Portfolio Projects, Portfolio Images, Articles, Article Categories, Content Media Files, Business Settings, Redirects, and operational/security logs as required. Customer request-attachment entities are excluded from Phase 1.

Files live in storage, not as binary DB blobs. Use explicit foreign keys, deletion rules, indexes, timestamps, and publication states. Keep request data private and avoid unnecessary personal data in logs.

## 12. Acceptance criteria

- All agreed public routes render correctly and expose crawlable content.
- Public content is verified, active, and published.
- Form validation is consistent client/server; city and area are required; address/description/preferred callback time are optional; customer image upload is absent.
- A valid submission is persisted with a unique request reference and exactly one initial history event, and appears in admin with New status.
- A transactional receipt intent is committed atomically; SMS delivery is asynchronous and provider failure never blocks request acceptance.
- Approved customer-relevant status changes generate exactly one logical notification intent; reviewing/no-op/invalid transitions do not.
- Failed submission never produces a false success state.
- Unauthorized users cannot access admin data/actions.
- Admin can inspect requests and manage agreed content.
- Draft/inactive content is excluded from public pages and sitemap.
- Responsive, RTL, accessibility, SEO, security, and backup checks pass.
- Staging acceptance and explicit Production authorization are recorded.

## 13. Out of scope

Full CRM, customer account, technician dispatch, work orders, appointment scheduling, accounting, inventory, ecommerce, payments, marketing/bulk SMS, automatic WhatsApp/call ingestion, mobile application, AI/advanced automation, advanced analytics, ongoing SEO services, and advertising.

## 14. Open decisions

Final brand/logo/palette; verified service catalogue and content; phone/WhatsApp/areas/hours/address; images and permissions; domain and target host; exact PHP/DB/Node support; frontend rendering architecture; Sanctum cookie/CSRF/CORS configuration; request/notification/audit retention and deletion/anonymization; provider account/sender-line provisioning; hosting/worker support; and security/backup evidence. Customer request-image uploads are excluded from Phase 1.


## 15. Initial client brand/content update — 2026-12-08

The initial client-supplied brand/content details are recorded in `DAMA-GOSTAR-CONTENT-BASELINE.md`. The current provisional display name is «دما گستر» with the tagline «مهندسی دمای مطلوب، آسایش پایدار». The supplied About copy covers building mechanical installations, HVAC, cooling/heating equipment, installation/commissioning, servicing, troubleshooting, and repairs.

Client-supplied service coverage: Sari, Qaemshahr, Neka, Behshahr, Babol, Juybar, and areas near Sari. The raw working-hours statement is «۸ تا ۸»; 08:00–20:00 is only a provisional interpretation pending confirmation of time range and operating days.

A logo image and a work/banner image are reported to exist, but their actual files are not yet available in the repository/project attachments. Phone, WhatsApp, email, exact public address, social links, and operating days remain unknown.

All supplied information remains pending final client approval. Do not publish unverified data or infer credentials, years of experience, legal registration, warranties, or guaranteed results.


## 12. Owner-authorized Phase 1 product addition — transactional notifications (2026-12-27)

The project owner has delegated product and technical decisions to the delivery team and authorized the team to select the best standard behaviors. Phase 1 therefore includes a provider-neutral transactional notification subsystem with SMS as its first delivery channel.

Customer notifications:
- Request accepted: send a receipt with the non-guessable request reference.
- Contact needed, in progress, completed and cancelled: send concise notices after the corresponding approved status transition.
- Internal reviewing state, no-op/invalid transitions and uncommitted operations do not generate customer SMS.
- Request reference is displayed on the success screen and returned in the accepted response; no public request lookup API or customer account is introduced.

Internal notifications:
- New accepted request alert to verified staff recipients only, after the recipient and provider are configured.
- Delivery failures are visible in the admin notification centre; do not recursively send failure alerts through the same unavailable provider.

Admin capability:
- Notification/SMS settings, event switches, template mapping/approval state, test-send to a verified admin number, delivery history, safe retry/resend and global pause/resume.

Scope exclusions:
- Marketing, promotions, bulk campaigns, arbitrary message composer, inbound SMS capture, WhatsApp automation and customer accounts remain excluded.
- Provider account, sender line, credentials, commercial plan and local legal/telecom compliance must be verified before live sends.

Authoritative design and Persian template pack: docs/04-architecture/PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md. Admin UX: docs/02-ux/ADMIN-NOTIFICATIONS-SMS-UX-SPECIFICATION.md. This product-scope addition does not authorize implementation, procurement or Production sends before contract/host/security gates close.


## 13. Phase 1 content API contract reconciliation — 2026-12-27

The authorized Phase 1 HTTP operation inventory is represented in OpenAPI 3.1 at docs/06-api/openapi.yaml with 62 unique operationIds across 52 paths. It covers public service/portfolio/article/settings reads; admin service/portfolio/article/settings CRUD and lifecycle; category lookups; portfolio gallery relation operations; shared content-media upload; request intake/admin lifecycle; dashboard; browser session/authentication; and transactional notification administration.

Content lifecycle baseline:
- Services use draft/published/archived plus independent is_active. Only published + active is public and selectable. Historical requests preserve service references.
- Portfolio contains only real owner-approved projects; gallery entries are shared media relations with alt text/caption/order. Detach never purges the shared file. Public list may be empty.
- Articles have one optional category_id under the current model; multi-category requires a formal schema/phase change. No author profiles, tags, comments or auto-posting.
- Business settings are typed, not a generic blob. Public output contains verified enabled contact methods, explicit public address only, confirmed areas/hours, official social links and approved logo/SEO defaults; secrets and private fields are excluded.
- Rich text is server-sanitized against a strict semantic allowlist; no scripts, inline event handlers, unsafe protocols, arbitrary iframes/embeds or raw untrusted HTML.
- Shared content-media is private by default; only approved published content relations may expose public delivery. No customer request-image or request-attachment API, schema, table, UI, storage or migration exists.
- Published slug changes persist redirect records atomically with the content mutation; Next.js resolves the redirect after commit. No manual redirect CRUD is in Phase 1.

The API contract is complete for the currently authorized HTTP operation inventory, but not implementation-complete. Runtime authorization, persistence, transactions, sanitizer, media decoder/storage, redirect resolution, admin UI, real content approvals and browser tests remain outstanding. Host/legal/provider/backup evidence gates remain release blockers.


## Article technical-review governance — Issue #108

Article publication requires two separate decisions: a qualified technical review tied to the exact current content revision, followed by editorial/content approval. Administrators are not automatically technical reviewers. Reviewer eligibility remains fail-closed until an explicit owner-approved qualification policy, reviewer qualification evidence and approval reference are registered. Editing material content invalidates prior approvals. Unreviewed legacy articles must not appear in public lists, details, categories, sitemap or canonical/indexing output. The existing eight educational articles remain non-public until each has its own evidence-backed review and editorial approval.
