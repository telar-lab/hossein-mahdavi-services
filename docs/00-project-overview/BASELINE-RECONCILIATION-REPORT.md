# Baseline Reconciliation Report

**Project:** HM-SERVICE-001 — Hussein Mahdavi Service Platform  
**Repository:** telar-lab/hossein-mahdavi-services  
**Reviewed:** 2026-12-07  
**Status:** Reconciliation in progress; documentation-only branch.

## 1. Purpose and source integrity

The original texts of documents 1–9 have been supplied by the user in the project conversation. Several files already present in this repository were reconstructed from retained summaries and are not verbatim copies of those originals. This report records the difference and the evidence-based decisions required to restore a reliable baseline.

Do not label reconstructed or consolidated documents as verbatim originals. Keep provenance visible in each document. This branch is for documentation only; it does not implement application code or claim any product tests/deployments.

## 2. Confirmed project and commercial baseline

- Client: Hossein Mahdavi, Sari, Iran.
- Delivery team: Telar Otragh Lab.
- Project ID: HM-SERVICE-001.
- Phase 1: Persian RTL responsive public website, initial admin panel, service-request intake.
- Development agreement: 30,000,000 toman.
- Domain, hosting/server, and third-party service charges are separate.
- Estimated duration: 18–28 working days, dependent on timely client inputs and approvals.
- Technical warranty: 60 days after handover, limited to defects in agreed and delivered functionality.
- Production setup/deployment work is included in Phase 1; domain and hosting purchases are separate.
- Signed/final agreement takes precedence over internal summaries.
- Do not record payment collection arrangements in client-facing documents.

## 3. Phase 1 scope

### Public routes
- / — Home
- /about
- /services
- /services/[slug]
- /portfolio
- /portfolio/[slug]
- /blog
- /blog/[slug]
- /contact
- /request-service

### Admin routes
- /admin/login
- /admin
- /admin/requests
- /admin/requests/[id]
- /admin/services
- /admin/services/new
- /admin/services/[id]/edit
- /admin/portfolio
- /admin/portfolio/new
- /admin/portfolio/[id]/edit
- /admin/blog
- /admin/blog/new
- /admin/blog/[id]/edit
- /admin/settings

Only Hossein uses the Phase 1 admin panel. Customer accounts, technician roles, and multi-user access are out of scope.

### Request form baseline
- Full name: required
- Phone: required
- Service type: required in the submitted form; generic CTA vs preselected service behavior is a UX decision
- City: required
- Area/neighborhood: required
- Exact address: optional
- Problem description: optional
- Image: optional
- Preferred contact time: optional; exact representation remains open

Only a server-confirmed persisted submission may show success. Preserve valid input after recoverable failures. Calls and WhatsApp conversations are not automatically captured; only website-submitted forms are stored.

Initial statuses: New, Reviewing, Contact Needed, In Progress, Completed, Cancelled.

### Excluded from Phase 1
Full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, cart/payment, automated SMS, automatic WhatsApp/call ingestion, mobile app, AI/advanced automation, ongoing SEO services, monthly content production, and advertising.

## 4. Document transfer status

| # | Original document | Original text received | Existing repository baseline before reconciliation |
|---|---|---|---|
| 1 | Project Charter | Yes | Reconstructed across PROJECT-STATUS and PROJECT_RULES |
| 2 | PRD v1.0 | Yes | PRD-BASELINE is reconstructed v0.1.0 |
| 3 | Sitemap & User Flow v1.0 | Yes | Reconstructed |
| 4 | Technical Architecture v1.0 | Yes | Requires evidence-based reconciliation |
| 5 | Database Design v1.0 | Yes | Requires correction and implementation alignment |
| 6 | API Contract v1.0 | Yes | Requires correction and implementation alignment |
| 7 | Authentication & Security v1.0 | Yes | Reconstructed summary; needs full reconciliation |
| 8 | UI/UX Specification v1.0 | Yes | Reconstructed summary; needs full reconciliation |
| 9 | Design System v1.0 | Yes | Reconstructed baseline; detailed spec now recorded separately |

## 5. Cross-document conflicts and resolutions

### Request form required/optional mismatch
PRD and Project Charter define city and area as required, exact address optional, and description optional. The earlier API draft incorrectly made area optional and description required. Correct API, DB, and UI definitions accordingly.

Request attachments need an explicit relation to media records. Temporary uploads must be unguessable, expire, be bound to the relevant request flow, be consumed safely, and be cleaned up if abandoned.

### Service activation vs publication
These are separate dimensions:
- active + published: public and selectable in request form
- inactive + published: neither public nor selectable
- active + draft: neither public nor selectable
- inactive + draft: neither public nor selectable

Apply this consistently in DB, API, Admin UI, public rendering, sitemap, and tests.

### Production security
HTTPS is mandatory for Production. If the hosting environment cannot provide a secure supported deployment, Production release is blocked. Admin pages and private request data must never be publicly cached. Customer attachments require private, authorization-checked access.

### Client content integrity
Services, brands, service areas, hours, contact details, prices, credentials, history, and portfolio entries require client confirmation. Never invent testimonials, ratings, certifications, work examples, or service coverage. Draft/inactive content must not appear publicly or in sitemap. Request retention/deletion policy must be decided before Production.

## 6. Verified Otragh repository evidence

The repository telar-lab/otragh was inspected on main.

- backend/composer.json: Laravel Framework ^13.8; Sanctum ^4.3; PHP constraint ^8.3; Composer platform PHP 8.4.1.
- backend/.env.example: DB_CONNECTION=mysql; MySQL host/port settings; database session driver; Sanctum stateful domains.
- backend/config/database.php: MySQL, SQLite, PostgreSQL, and SQL Server connection definitions. The config fallback is SQLite, while the checked-in env example selects MySQL. Do not confuse template configuration with proof of the live production DB.
- backend/routes/api.php: API routes grouped under /api/v1 and protected routes using auth:sanctum and role middleware.
- backend/bootstrap/app.php: statefulApi middleware, API middleware, throttling, and JSON exception handling.
- root package.json: React 19, TypeScript, Vite 6, Tailwind CSS 4 and frontend dependencies.
- root vite.config.ts: /api, /sanctum, and /storage proxy to Laravel backend; default local target is http://127.0.0.1:8000.
- README.md and docs/WIKI.md describe the frontend as a React/Vite SPA.
- docs/deployment/CPANEL_FRONTEND.md documents static Vite frontend deployment to cPanel.

### Technical conclusion
Laravel + Sanctum + MySQL is the preferred backend direction for HM-SERVICE-001 because it aligns with the verified Otragh backend. This is a preferred direction, not permission to reuse Otragh's schema or business logic without design.

Otragh's current frontend is a React/Vite SPA. Do not copy its client-only rendering approach blindly: HM-SERVICE-001 requires crawlable SEO pages. Next.js SSR/SSG/ISR is a candidate only if the target hosting plan supports the required Node runtime. Otragh's static Vite cPanel deployment does not prove that the Hussein Mahdavi hosting account supports persistent Node SSR.

The root Express dependency in Otragh is not evidence that Express is its primary backend; the dedicated backend application is Laravel.

## 7. Decisions still open

1. Verify the exact Hussein Mahdavi hosting plan: PHP version, MySQL/MariaDB version, Node runtime/persistence, SSH/Composer, cron, storage permissions, rewrite rules, resource limits.
2. Select a crawlable frontend rendering/deployment architecture based on verified host capabilities.
3. Finalize frontend-to-Laravel API cookie domain, CORS, CSRF, and Sanctum stateful-domain behavior.
4. Finalize session rules, administrator bootstrap, private file delivery, and retention policy.
5. Define preferred-contact-time representation.
6. Confirm actual production database/runtime settings only when evidence is available.

These open infrastructure decisions do not block continued wireframe design.

## 8. Client-provided information still pending

- Approved business/display name and logo
- Real business introduction and history
- Final service catalogue and service descriptions
- Equipment, brands, specialties, and substantiated credentials
- Confirmed service areas
- Phone, WhatsApp, working hours, address if any
- Real work photographs/captions and permission to publish
- Prices, only if the client wants them public
- Domain and hosting account details
- Final approval of copy and images before Production

Use clearly marked placeholders in design only; never publish unconfirmed information.

## 9. Design status and next step

Prepared and accepted for continuation:
- 10.1 Home
- 10.2 Service Request Form
- 10.3 Services Listing and Service Detail

Next design step: 10.4 Portfolio Listing and Portfolio Detail.

Proposed subsequent sequence: 10.5 Blog Listing and Article Detail; 10.6 About; 10.7 Contact; 10.8 shared navigation/footer and global responsive states; then Admin Login, Dashboard, and admin modules.

Each design stage must document desktop/mobile layouts, interaction states, loading/empty/error/success states, content requirements, API dependencies, accessibility, and testable acceptance criteria.

## 10. Engineering and release constraints

- No feature/bug fix/PR is complete without explicit acceptance criteria and appropriate passing tests.
- Never delete, skip, weaken, or bypass tests to obtain a green CI result.
- Failed tests/CI block completion until investigated, fixed, and rerun.
- Report only tests actually executed and inspected.
- Use Issues and PRs; do not develop directly on main.
- Staging precedes Production.
- Production requires explicit authorization from the project owner.
- Keep requirements, design, code, tests, and release records synchronized.

## 11. Current implementation status

This branch is documentation-only. No application feature has been implemented by this reconciliation. No application tests, build, staging deployment, or production deployment are claimed.
