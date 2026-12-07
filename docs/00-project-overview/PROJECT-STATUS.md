# Project Status and Baseline

**Version:** 1.3.0  
**Status:** Active baseline — document reconciliation complete; textual wireframe stages 10.1–10.5 prepared  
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
- Optional monthly support was discussed at 1,200,000 toman with limited scope; binding only if present in the final agreement.
- Production setup/deployment work is part of Phase 1; domain and hosting purchases are separate.
- Future phases require separate discovery, scope, and pricing.
- Do not record payment collection arrangements in client-facing documents.
- The signed/final agreement takes precedence over this project summary.

## 4. Phase 1 scope

Included: public Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, Service Request; admin Login, Dashboard, Requests/Details, Services, Portfolio, Blog, General Settings; server-validated request intake; content management; basic technical SEO; responsive implementation; Production deployment.

Request fields: full name, phone, service, city, and area required; exact address, description, image, and preferred contact time optional.

Initial statuses: New, Reviewing, Contact Needed, In Progress, Completed, Cancelled.

Excluded: full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp/call capture, mobile app, AI/advanced automation, ongoing SEO services, monthly content production, and advertising.

Calls and WhatsApp conversations are not automatically captured. Only website-submitted requests are stored.

## 5. Document baseline

Original source texts 1–9 were supplied in the project conversation. Reconciled repository baselines are now present. See DOCUMENT-TRANSFER-REGISTER.md and BASELINE-RECONCILIATION-REPORT.md. Reconciled documents are not misrepresented as verbatim transcripts.

## 6. Verified Otragh technical evidence

Otragh repository inspection confirms Laravel 13.8, Sanctum 4.3, PHP constraint ^8.3, Composer platform PHP 8.4.1, MySQL selected in its environment template, and a React 19/Vite 6/Tailwind 4 SPA frontend.

Preferred backend direction for HM-SERVICE-001 is Laravel + Sanctum + MySQL, subject to target-host verification. Otragh's SPA rendering is not copied blindly because this project requires crawlable SEO pages. Next.js SSR/SSG/ISR is a candidate only if the target host supports it.

## 7. Technical decisions still open

- Verify target hosting PHP/MySQL/Node capabilities, SSH/Composer, cron, storage, rewrites, SSL, and resource limits.
- Select SEO-capable frontend rendering/deployment based on host evidence.
- Finalize frontend/API cookie domain, CORS, CSRF, and Sanctum stateful-domain behavior.
- Finalize private file serving, session policy, request retention/deletion, and preferred-contact-time representation.

These do not block continued wireframe design.

## 8. Client information pending

Approved business/display name and logo; real introduction/history; final services and descriptions; brands/equipment/credentials; confirmed service areas; phone/WhatsApp/hours/address; real portfolio photographs and publication permissions; prices only if desired; domain/hosting details; final copy and image approval.

No unconfirmed content may reach Production.

## 9. Design progress

The following stages have textual structural wireframe specifications prepared for review and visual-design progression:
- 10.1 Home — prepared.
- 10.2 Service Request Form — prepared and aligned with PRD.
- 10.3 Services Listing and Detail — prepared.
- 10.4 Portfolio Listing and Detail — textual structural specification completed; visual design/Figma remains a separate deliverable.
- 10.5 Blog Listing and Article Detail — specification prepared in `docs/02-ux/WIREFRAME-10-5-BLOG.md`; visual design/Figma remains a separate deliverable.

These textual wireframes are not Figma files or approved high-fidelity visual mockups. Do not treat visual design as completed until its actual deliverable is created and reviewed.

Next design stage: 10.6 About page.

## 10. Engineering and release rules

Every change needs an Issue, testable acceptance criteria, appropriate tests, review, and documentation updates. Never delete, skip, weaken, or bypass tests to make CI green. Failed tests/CI block completion until investigated, fixed, and rerun. Report only tests actually executed and inspected. Use branches and PRs. Staging precedes Production. Production requires explicit project-owner authorization.

## 11. Current implementation state

This repository is currently used for project documentation and preparation. No application feature implementation is confirmed here. The current PR changes documentation only; no application build, test, Staging deployment, or Production deployment is claimed.
