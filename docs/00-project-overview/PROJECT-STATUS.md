# Project Status and Baseline

**Version:** 1.1.0  
**Status:** Active baseline — document reconciliation and design preparation  
**Last reviewed:** 2026-12-07  
**Project:** Hussein Mahdavi Services Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otagh Lab

## 1. Purpose

Build a Persian, RTL, responsive website for Hossein Mahdavi's technical-services business, with a basic admin panel for service-request intake and public content management.

## 2. Client and business context

Client: Hossein Mahdavi, Sari, Iran.

Initial reported services include installation, servicing, and repair of heating packages/boilers, air conditioners, heating systems, plumbing, and building installations. The final public service list, equipment/brands, geographic coverage, hours, address, contact details, and portfolio must be confirmed by the client.

Target audiences: household and commercial customers.

## 3. Commercial baseline

- Phase 1 development agreement: 30,000,000 toman.
- Domain, hosting/server, and third-party service charges are separate.
- Estimated Phase 1 duration: 18–28 working days, dependent on timely client inputs and approvals.
- Technical warranty: 60 days after handover, limited to defects in agreed and delivered functionality.
- Optional monthly support was discussed at 1,200,000 toman with limited scope; treat it as binding only if present in the final agreement.
- Production setup/deployment work is part of Phase 1; domain and hosting purchases are separate.
- Future phases are optional and require separate discovery, scope, and pricing.
- Do not record payment collection arrangements in client-facing documents.
- The signed/final agreement takes precedence over this project summary.

## 4. Phase 1 scope

### Included
- Public pages: Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, Service Request.
- Admin: Login, Dashboard, Requests, Request Detail, Services, Portfolio, Blog, General Settings.
- Request form: full name, phone, service type, city and area required; exact address, description, image, and preferred contact time optional.
- Initial statuses: New, Reviewing, Contact Needed, In Progress, Completed, Cancelled.
- Content management for services, portfolio entries, and articles.
- Basic technical SEO, responsive implementation, and Production deployment.

Calls and WhatsApp conversations are not automatically captured in Phase 1. Website form submissions are stored; other interactions may be manually recorded outside the automated workflow.

### Excluded
Full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, payment gateway, automated SMS, automatic WhatsApp/call capture, mobile app, AI/advanced automation, ongoing SEO services, monthly content production, and advertising.

## 5. Original documents and repository reconciliation

The original source texts for documents 1–9 have now been supplied in the project conversation. Several repository files were previously reconstructed from retained summaries and must not be mistaken for verbatim copies.

See:
- DOCUMENT-TRANSFER-REGISTER.md
- BASELINE-RECONCILIATION-REPORT.md
- DESIGN-SYSTEM-SPECIFICATION.md
- ../04-architecture/OTRAGH-STACK-VERIFICATION.md

## 6. Verified technical evidence

The Otragh repository was inspected on 2026-12-07:
- Backend: Laravel 13.8, Sanctum 4.3, PHP constraint ^8.3, Composer platform PHP 8.4.1.
- Otragh environment template selects MySQL; config also supports SQLite and other DB drivers. The template does not prove the live Production DB.
- Frontend: React 19, TypeScript, Vite 6, Tailwind CSS 4.
- Otragh frontend is a React/Vite SPA with a documented static cPanel deployment workflow.

Implication: Laravel + Sanctum + MySQL is the preferred backend direction for HM-SERVICE-001, subject to target-host verification. Otragh's SPA frontend must not be copied blindly because this project requires crawlable SEO pages. Next.js SSR/SSG/ISR is a candidate only if the target hosting plan supports it.

## 7. Technical decisions still open

- Verify the actual target hosting plan: PHP/MySQL versions, Node runtime and persistence, SSH/Composer, cron, storage, rewrite rules, and resource limits.
- Select an SEO-capable frontend rendering/deployment architecture based on verified host capabilities.
- Finalize frontend/API cookie domain, CORS, CSRF, and Sanctum stateful-domain behavior.
- Finalize private file serving, session policy, and request retention/deletion.
- Define preferred-contact-time representation.
- Do not infer the live Otragh Production database driver/version from environment templates alone.

These decisions do not block continued wireframe design.

## 8. Client information pending

- Approved business/display name and logo
- Real introduction and history
- Final service catalogue and descriptions
- Equipment, brands, specialties, and substantiated credentials
- Confirmed service areas
- Phone, WhatsApp, working hours, address if any
- Real work photographs/captions and permission to publish
- Prices, only if the client wants them public
- Domain and hosting account details
- Final copy and image approval before Production

No unconfirmed content may reach Production.

## 9. Design progress and next step

Prepared for continuation:
- 10.1 Home
- 10.2 Service Request Form
- 10.3 Services Listing and Service Detail

Next: 10.4 Portfolio Listing and Portfolio Detail.

Subsequent proposed stages: Blog/Article, About, Contact, shared navigation/footer and global responsive states, then Admin Login/Dashboard and admin modules.

## 10. Engineering and release rules

- Every change needs an Issue, explicit testable acceptance criteria, and appropriate tests.
- Never delete, skip, weaken, or bypass tests to make CI green.
- Failed tests/CI block completion until investigated, fixed, and rerun.
- Report only tests actually executed and inspected.
- Use branches and PRs; do not develop directly on main.
- Staging precedes Production.
- Production requires explicit authorization from the project owner.
- Keep requirements, design, code, tests, and release records synchronized.

## 11. Current implementation state

This repository is currently used for project documentation and preparation. No application feature implementation is confirmed here. The current branch contains documentation updates only; no application build, test, staging deployment, or Production deployment is claimed.
