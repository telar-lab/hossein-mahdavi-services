# Project Status and Baseline

**Version:** 2.8.0  
**Status:** Initial public frontend foundation in draft PR #45; backend/API and design approval gates remain open  
**Last reviewed:** 2026-12-12  
**Project:** Dama Gostar Service Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otagh Lab

## 1. Purpose

Build a Persian, RTL, responsive website for the Dama Gostar service brand, with a basic admin panel for service-request intake and public content management.

## 2. Client and business context

Content source: Amirhossein Mahdavi (provided the initial business information). The client/brand owner and final publication approver remain as defined in the project agreement.

Owner-confirmed public brand/display name: «دما گستر»; tagline: «مهندسی دمای مطلوب، آسایش پایدار». The internal project ID HM-SERVICE-001 and repository name remain unchanged.

Client-supplied About copy describes building mechanical installations, HVAC, cooling/heating systems, installation/commissioning, servicing, troubleshooting, and specialized repair of air conditioners, heating packages, and related equipment. Edited draft and source provenance are recorded in docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md.

Service areas received: Sari, Qaemshahr, Neka, Behshahr, Babol, Juybar, and areas near Sari. Owner-confirmed working hours: 08:00–20:00 on working days except holidays. Owner-confirmed primary phone: 09054945338. Owner approved public use and adaptation of both supplied brand images; originals must remain unchanged and derivative provenance must be recorded. WhatsApp, email, public address, and social links remain unconfirmed and must not be invented.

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

Original source texts 1–9 were supplied in the project conversation. Reconciled repository baselines are present. See DOCUMENT-TRANSFER-REGISTER.md and BASELINE-RECONCILIATION-REPORT.md. Reconciled documents are not represented as verbatim transcripts.

## 6. Verified technical evidence and unresolved decisions

Otragh repository inspection confirms Laravel 13.8, Sanctum 4.3, PHP constraint ^8.3, Composer platform PHP 8.4.1, MySQL selected in its environment template, and a React 19/Vite 6/Tailwind 4 SPA frontend.

Approved target architecture is recorded in ADR-0001 on PR #37: Next.js App Router + TypeScript frontend, Laravel 13 + PHP 8.4 backend, MySQL 8, REST /api/v1, and Sanctum, using a modular monolith. PR #37 remains unmerged; the target hosting plan must still be verified as an operational deployment gate, not a reason to silently change the approved stack.

Open gates:
- Verify target hosting PHP/MySQL/Node capabilities, SSH/Composer, cron, storage, rewrites, SSL, backups, and resource limits.
- Select SEO-capable frontend rendering/deployment based on host evidence.
- Finalize frontend/API cookie domain, CORS, CSRF, and Sanctum stateful-domain behavior.
- Finalize private file serving, session policy, request retention/deletion, and preferred-contact-time representation.
- Define production monitoring, log retention, backup/restore ownership, and incident/rollback procedure.

## 7. Client information pending

Confirm exact «دما گستر» spelling and tagline; approve edited About copy; verify service areas and working days/hours; provide actual logo/banner files and usage rights; supply verified phone/WhatsApp/email/public address/social links if they should be public; confirm service catalogue, brands/equipment/credentials, portfolio permissions, domain/hosting details. See DAMA-GOSTAR-CONTENT-BASELINE.md.

No unconfirmed content may reach Production.

## 8. Public UX design progress

| Stage | Area | Actual status |
|---|---|---|
| 10.1 | Home | Existing structural/textual specification; prior acceptance is recorded in project history |
| 10.2 | Service Request Form | Existing structural/textual specification aligned with PRD |
| 10.3 | Services Listing and Detail | Existing structural/textual specification |
| 10.4 | Portfolio Listing and Detail | Implementation-ready UX specification merged in PR #8 |
| 10.5 | Blog Listing and Article Detail | Implementation-ready UX specification merged in PR #9 |
| 10.6 | About | Implementation-ready UX specification merged in PR #11 |
| 10.7 | Contact | Implementation-ready UX specification merged in PR #13 |
| 10.8 | Shared public shell and global states | Implementation-ready UX specification merged in PR #15 |

Textual specifications are not Figma source files, deployed UI, or proof of application implementation. The owner does not require separate visual previews in chat; implementation-ready design decisions are recorded in the specifications.

## 9. Admin UX design progress

- Admin Login, shared Admin Shell, and Dashboard: specifications merged in PR #17.
- Requests list/detail/status workflow: specification merged in PR #19.
- Services list/create/edit: specification merged in PR #21.
- Portfolio list/create/edit: specification merged in PR #23.
- Blog list/create/edit: specification merged in PR #25.
- General Settings: specification merged in PR #27.

Phase 1 has one administrator account. No public registration, customer accounts, multi-user role matrix, technician accounts, or full CRM are included.

## 10. Engineering delivery model

The project is led through explicit product, architecture, implementation, QA, CI, and DevOps gates. See `docs/04-architecture/ENGINEERING-DELIVERY-BASELINE.md`.

Required controls:
- Issue-first scope and acceptance criteria.
- Separate feature/fix branches and pull requests; no direct development on `main`.
- Diff review and security review for sensitive changes.
- Automated CI on the exact PR head commit; failed required checks block merge.
- Unit, integration, end-to-end, accessibility, SEO/rendering, security, and manual QA as applicable.
- Staging before Production; explicit owner authorization for Production.
- Backups, tested restore procedure, monitoring, logs, rollback, and release records.
- Documentation, implementation, tests, and project status updated together.

## 11. Current implementation and CI state

As of 2026-12-12, PR #45 (branch `feat/44-phase1-application-foundation`) introduces the first Next.js App Router + TypeScript frontend source:
- shared Persian RTL layout, header, footer, and responsive stylesheet;
- initial Home, About, Services, Portfolio, Blog, Contact, Service Request, and not-found routes;
- owner-confirmed phone, business hours, service areas, service scope, name, and tagline;
- explicit empty states for unpublished portfolio/blog content;
- request submission intentionally disabled pending secure API, persistence, privacy, and validation contracts.

This is an initial frontend foundation, not a complete or production-ready product. No Laravel API, migrations, admin authentication, content persistence, request submission, automated application tests, staging deployment, or production deployment is evidenced. PR #45 is draft and unmerged. Workflow run #12 failed at Node setup because npm caching was configured before a lockfile existed. The cache dependency was removed in commit `c088cb69ee213de189540dd36b8994002264b9f2`. Run #14 then completed dependency installation and all 6 source-level tests successfully, but ESLint failed on an invalid Persian digit used as a TypeScript numeric literal in `src/app/page.tsx`; typecheck and build were skipped. The expression was corrected in commit `303dcfa1d05546a510520b815c8ac51ac5c89074`; exact-head CI rerun is pending. A deterministic lockfile remains required. Remote font loading has been removed; licensed local font integration and brand token approval remain open.

The architecture baseline and implementation contracts remain tracked by PR #37, PR #43, and Issue #42. Do not treat unresolved host, privacy, retention, or API decisions as approved defaults.

## 12. Immediate next actions

1. Verify the numeric-literal correction with exact-head source tests, lint, typecheck, and production build. Generate and commit a deterministic npm lockfile, then switch CI from `npm install` to `npm ci`.
2. Reconcile visual tokens and brand source assets under PR #38 / Issue #35.
3. Finalize database/API/privacy/security contracts in Issue #42 and PR #43.
4. Implement Laravel API, migrations, contract tests, and admin authentication only after those contracts are merged/approved.
5. Implement the service request workflow end-to-end, then admin management screens.
6. Verify hosting plan capabilities before staging topology; use Preview only for isolated development/demo.
7. Release to Staging before any Production deployment; Production requires explicit owner authorization.

## 13. Release and truthfulness rules

Every change needs an Issue, testable acceptance criteria, appropriate tests, review, and documentation updates. Never delete, skip, weaken, or bypass tests to make CI green. Failed tests/CI block completion until investigated, fixed, and rerun. Report only tests actually executed and inspected. Production requires explicit project-owner authorization.
