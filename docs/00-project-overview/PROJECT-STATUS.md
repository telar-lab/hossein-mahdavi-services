# Project Status and Baseline

**Version:** 2.16.0  
**Status:** Phase 1 frontend foundation implemented on Draft PR #45; exact-head Web, Documentation, and three-engine Browser Quality checks pass; manual UX, security, contract, and hosting gates remain open  
**Last reviewed:** 2026-12-12  
**Project:** Dama Gostar Service Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otagh Lab

## 1. Purpose

Build a Persian, RTL, responsive website for the Dama Gostar service brand, with a basic admin panel for service-request intake and public content management.

## 2. Client and business context

Content source: Amirhossein Mahdavi. The client/brand owner and final publication approver remain as defined in the project agreement.

Public brand/display name: «دما گستر»; tagline: «مهندسی دمای مطلوب، آسایش پایدار». Owner approval for public use and adaptation of both supplied brand images is recorded in PR #32. Preserve canonical originals unchanged; create and document derivatives separately. The approved emblem is used in the frontend.

Client-supplied service domains include building mechanical installations, HVAC, cooling/heating systems, installation/commissioning, servicing, troubleshooting, and specialized repair of air conditioners, heating packages, and related equipment. Edited draft and provenance are recorded in `docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md`.

Received service-area list: Sari, Qaemshahr, Neka, Behshahr, Babol, Juybar, and areas near Sari. Working hours: 08:00–20:00 Asia/Tehran on working days excluding holidays. Primary phone: 09054945338. These owner-confirmed details are recorded in open content PRs and are not yet merged to main. Public service coverage, final service catalogue and About copy remain unapproved. WhatsApp enablement, email, public address, social links, credentials, and project publication permissions remain pending.

Target audiences: household and commercial customers.

## 3. Commercial baseline

- Phase 1 development agreement: 30,000,000 toman.
- Domain, hosting/server, and third-party service charges are separate.
- Estimated Phase 1 duration: 18–28 working days, dependent on timely client inputs and approvals.
- Technical warranty: 60 days after handover, limited to defects in agreed and delivered functionality.
- Optional monthly support was discussed at 1,200,000 toman with limited scope; binding only if present in the final agreement.
- The signed/final agreement takes precedence over this project summary.

## 4. Phase 1 scope

Included scope: public Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, Service Request; admin Login, Dashboard, Requests/Details, Services, Portfolio, Blog, General Settings; server-validated request intake; content management; basic technical SEO; responsive implementation; Production deployment.

Request fields: full name, phone, service, city, and area required; exact address, description, image, and preferred contact time optional.

Initial statuses: New, Reviewing, Contact Needed, In Progress, Completed, Cancelled.

Excluded: full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp/call capture, mobile app, AI/advanced automation, ongoing SEO services, monthly content production, and advertising.

Calls and WhatsApp conversations are not automatically captured. Only website-submitted requests are stored.

## 5. Document baseline

See DOCUMENT-TRANSFER-REGISTER.md and BASELINE-RECONCILIATION-REPORT.md. Reconciled documents are not represented as verbatim transcripts.

## 6. Approved architecture and open contracts

ADR-0001 is approved and merged through PR #37. Approved Phase 1 architecture: Modular Monolith; Next.js App Router + TypeScript for public pages; Laravel 13 + PHP 8.4 target; MySQL 8; REST API under /api/v1; Laravel Sanctum for SPA/session authentication. Exact hosting plan/domain topology remain unverified and are deployment gates.

Issue #42 / PR #43 cover database, API, privacy, and security contracts. They must be resolved before backend implementation and migrations. Host-dependent cookie domain, CORS, CSRF, Sanctum stateful domains, storage, and runtime decisions require verified host/domain evidence.

## 7. Client inputs still pending

Final approval of edited About copy, exact service catalogue, public coverage of the proposed cities, verified contact channels/address/social links, brands/equipment/credentials, real portfolio evidence and publication permissions, domain and hosting details. No unconfirmed claims may reach Production.

## 8. UX and design progress

Public and Admin textual UX specifications are recorded in the repository (public sequence 10.1–10.8; Admin Login, shell, dashboard, requests, services, portfolio, blog, settings). Textual specifications are not Figma source files or high-fidelity visual artifacts. See `docs/02-ux/COMPETITIVE-UX-QUALITY-BENCHMARK.md`.

## 9. Engineering delivery controls

- Issue-first scope, acceptance criteria, feature branches, pull requests, and diff review.
- Automated CI on the exact PR head; failed required checks block merge.
- Appropriate source/unit, integration, end-to-end, accessibility, SEO/rendering, security, and manual QA.
- Staging before Production; explicit owner authorization for Production.
- Backups, tested restore, monitoring, privacy-aware logs, rollback, and release records.
- Documentation, implementation, tests, and status updated together.

## 10. Current implementation and exact-head evidence

PR #45 is the first executable Next.js/TypeScript frontend foundation. It remains Draft/open and unmerged. Latest application-code commit: `612f167a4306351b0527598135c9d9c9b1e2a1f2`. Latest PR head including documentation: `983e0f6f5d2ac2d6d11eac3903f4a1fc5b94641d`.

All three workflows passed on that exact head:
- Web Quality run #48980490828 (run 100): npm ci, source tests, ESLint, TypeScript typecheck, production build.
- Documentation Quality run #48980490810 (run 124).
- Browser Quality run #48980490817 (run 14): Chromium, Firefox, and WebKit route smoke, responsive overflow at 360/390/768/1024/1280/1440px, keyboard mobile navigation; Chromium additionally runs axe accessibility checks and captures 18 screenshots across six routes and three viewport classes. Axe/screenshots are intentionally Chromium-only.

Browser run: https://github.com/telar-lab/hossein-mahdavi-services/actions/runs/48980490817

The connected Vercel account currently has no projects. The app is a Next.js project at repository root and can be deployed as a Preview once the repository is imported/authorized and the feature branch selected. Exact latest PR-head checks on `983e0f6f5d2ac2d6d11eac3903f4a1fc5b94641d` also passed: Web Quality #48981671451, Documentation Quality #48981671535, and Browser Quality #48981671456. Browser run: https://github.com/telar-lab/hossein-mahdavi-services/actions/runs/48981671456. Do not treat this as an existing deployment: no Vercel project or Preview URL exists yet. The repository main branch is still documentation-only; avoid triggering a main-branch Production deployment before the frontend branch is integrated.

The frontend includes the RTL public shell and initial routes, shared service catalogue, semantic breadcrumbs, native mobile disclosure navigation, skip link/focus/reduced-motion support, contact-first actions while the request form is inactive, approved emblem treatment, self-hosted Vazirmatn variable font with SIL OFL attribution, canonical-origin validation, approval-aware robots/sitemap gates, baseline response security headers, and regression tests. Screenshot review previously led to removal of the text-heavy hero banner and correction of a misleading CTA.

The competitive UX benchmark reviews Daikin, Carrier, Mitsubishi Electric HVAC, and KONE at content/structure level. It is not a full usability study or final visual sign-off.

## 11. Remaining release gates

- Manual screen-reader testing (including VoiceOver/NVDA), rendered contrast sampling, final brand palette sampling/approval, and full interaction-state visual review.
- Final About copy and service catalogue approval; unapproved routes remain noindex/out of sitemap.
- CSP nonce strategy; dependency/security review; full security verification.
- Resolve Issue #42 / PR #43 API, database, privacy, retention, upload, and security contracts before backend implementation.
- Verify actual hosting/domain capabilities, then staging and production security/release checks.
- Real service imagery and approved portfolio evidence; do not substitute stock imagery as company work.

## 12. Known technical exception and truthful status

ESLint 9.39.5 remains an explicitly tracked EOL compatibility exception because the currently resolved lint-plugin peer ranges stop at ESLint 9. Do not force ESLint 10 with legacy peer dependency bypasses; plan a deliberate compatible lint-stack migration.

No backend implementation, migrations, API integration, admin authentication, request persistence, Vercel Preview deployment, production deployment, or merge has been completed. PR #45 remains Draft/open. Green CI does not equal manual design sign-off, full accessibility conformance, security audit, or production readiness.

## 13. Next actions

1. Keep exact latest PR-head CI evidence synchronized in PR and transfer register.
2. Continue visual/accessibility manual review and design token approval.
3. Complete Issue #42 / PR #43 contracts and verify hosting before backend.
4. Implement backend vertical slices only after contracts; then staging and explicit Production approval.

## 14. Release and truthfulness rules

Never delete, skip, weaken, or bypass tests to make CI green. Report only tests actually executed and inspected. Production requires explicit project-owner authorization.
