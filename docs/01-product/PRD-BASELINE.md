# Product Requirements Document (PRD)

**Product:** Hussein Mahdavi Service Platform  
**Project ID:** HM-SERVICE-001  
**Version:** 1.0.0 — reconciled baseline  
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
- Image attachment: optional
- Preferred contact time: optional; exact data type to be finalized

Flow:
1. Visitor opens the form.
2. Enters data and optional attachment.
3. Client-side feedback is provided.
4. Backend validates all fields and files.
5. Backend persists the request and its attachment references.
6. Only after confirmed persistence does the UI show success.
7. A reference/tracking code is shown only if implemented and returned by the final API contract.

Validation includes length limits, normalized phone validation, valid service selection, backend validation, safe file content/type checks, request-size limits, anti-spam controls, and safe output handling. Preserve valid input after recoverable failures. Prevent duplicate submissions and define safe retry/idempotency behavior.

Allowed image types and limits must be consistent across UI, API, and security specification. Initial security proposal: JPEG/PNG/WebP, max 5 MB per image, max 3 images; confirm these limits during implementation planning.

Calls and WhatsApp conversations are external contact channels and are not automatically captured in Phase 1.

## 5. Request management

Admin list fields: request reference, customer name, phone, service, city/area, created time, and status.

Admin capabilities: search by name/phone; filter by service/status/date; sort by creation time; inspect full details and attachments; update status; add internal notes where approved; view status history if implemented.

Statuses:
- new
- reviewing
- contact_needed
- in_progress
- completed
- cancelled

Status history should record previous/new status, actor, timestamp, and optional note. State changes and history insertion should be atomic.

No customer notification, technician assignment, appointment scheduling, invoice, payment, or work-order workflow is included.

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

Admin Users, Services, Service Categories, Service Requests, Request Attachments, Request Status History, Portfolio Projects, Portfolio Images, Articles, Article Categories, Media Files, Business Settings, Redirects, and operational/security logs as required.

Files live in storage, not as binary DB blobs. Use explicit foreign keys, deletion rules, indexes, timestamps, and publication states. Keep request data private and avoid unnecessary personal data in logs.

## 12. Acceptance criteria

- All agreed public routes render correctly and expose crawlable content.
- Public content is verified, active, and published.
- Form validation is consistent client/server; city and area are required; address/description/image/preferred time are optional.
- A valid submission is persisted and appears in admin with New status.
- Failed submission never produces a false success state.
- Unauthorized users cannot access admin data/actions.
- Admin can inspect requests and manage agreed content.
- Draft/inactive content is excluded from public pages and sitemap.
- Responsive, RTL, accessibility, SEO, security, and backup checks pass.
- Staging acceptance and explicit Production authorization are recorded.

## 13. Out of scope

Full CRM, customer account, technician dispatch, work orders, appointment scheduling, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp/call ingestion, mobile application, AI/advanced automation, advanced analytics, ongoing SEO services, and advertising.

## 14. Open decisions

Final brand spelling/tagline and About-copy approval; verified service catalogue and content; final service-area coverage and public-display approval; WhatsApp enablement, email, public address, and social links; domain and target host; exact PHP/DB/Node support; frontend rendering architecture; Sanctum cookie/CSRF/CORS configuration; preferred-contact-time representation; request retention/deletion; and final file upload limits.


## 15. Client brand/content approvals and publication gates — reviewed 2026-12-12

The source and approval history is recorded in `DAMA-GOSTAR-CONTENT-BASELINE.md` and the open content PRs #32, #34, and #41. The supplied public display name is «دما گستر» and the supplied tagline is «مهندسی دمای مطلوب، آسایش پایدار»; final spelling/style and tagline approval remain open.

Owner-confirmed facts: primary phone 09054945338; business-hours interval 08:00–20:00 (Asia/Tehran) on working days excluding holidays; unrestricted public use/adaptation of the two supplied brand images. The source assets and approval record remain in open PR #32; preserve canonical originals and store derivatives separately. The hours must not be interpreted as emergency support or a guaranteed response time.

The city list (ساری، قائم‌شهر، نکا، بهشهر، بابل، جویبار و مناطق نزدیک ساری) was received, but actual service coverage and permission for public display remain unconfirmed. It is therefore withheld from all public routes and the shared footer. WhatsApp enablement, email, public address, and social links are not confirmed and must not be invented.

The actual service catalogue, final About-copy approval, equipment/brand claims, credentials, warranties, and portfolio publication permissions remain open. Do not publish unverified data or infer years of experience, legal registration, warranties, or guaranteed results.
