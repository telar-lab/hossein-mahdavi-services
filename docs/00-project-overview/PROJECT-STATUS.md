# Project Status and Baseline

**Version:** 2.12.0  
**Status:** Phase 1 frontend foundation implemented on Draft PR #45; deterministic npm lockfile committed and CI moved to npm ci; final UX, contract, and hosting gates remain open  
**Last reviewed:** 2026-12-12  
**Project:** Dama Gostar Service Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otagh Lab

## 1. Purpose

Build a Persian, RTL, responsive website for the Dama Gostar service brand, with a basic admin panel for service-request intake and public content management.

## 2. Client and business context

Content source: Amirhossein Mahdavi (provided the initial business information). The client/brand owner and final publication approver remain as defined in the project agreement.

Public brand/display name: «دما گستر»; tagline: «مهندسی دمای مطلوب، آسایش پایدار». Owner approval for public use and adaptation of both supplied brand images is recorded in PR #32. Preserve canonical originals unchanged; create and document derivatives separately. The approved emblem has been copied into the frontend public assets on PR #45. The internal project ID HM-SERVICE-001 and repository name remain unchanged.

Client-supplied About copy describes building mechanical installations, HVAC, cooling/heating systems, installation/commissioning, servicing, troubleshooting, and specialized repair of air conditioners, heating packages, and related equipment. Edited draft and source provenance are recorded in docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md.

Service areas received: Sari, Qaemshahr, Neka, Behshahr, Babol, Juybar, and areas near Sari. Working hours are 08:00–20:00 Asia/Tehran on working days excluding holidays. Primary business phone is 09054945338. The owner-confirmed phone, operating hours/day rule, and brand-image usage permission are recorded in open PRs #32, #34, and #41 and are not yet merged to main. Service areas were received as a proposed list; final coverage and permission for public display remain unconfirmed. WhatsApp enablement, email, public address, social links, exact service catalogue, and final copy approval remain pending.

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

ADR-0001 is approved and merged through PR #37. The approved Phase 1 architecture is a Modular Monolith with Next.js App Router + TypeScript for crawlable public pages, Laravel 13 + PHP 8.4 target, MySQL 8, REST API under /api/v1, and Laravel Sanctum for SPA/session authentication. The exact AzarOnline cPanel plan and domain topology remain unverified; host compatibility is a deployment gate, not permission to change the approved architecture.

PR #45 contains the first Next.js/TypeScript frontend foundation on its feature branch; it is Draft/open and not merged. The backend source, migrations, API integration, and admin authentication have not started.

Open gates:
- Verify target hosting PHP/MySQL/Node capabilities, SSH/Composer, cron, storage, rewrites, SSL, backups, and resource limits.
- Finalize frontend/API cookie domain, CORS, CSRF, and Sanctum stateful-domain behavior using verified domain/host evidence.
- Finalize private file serving, session policy, request retention/deletion, and preferred-contact-time representation.
- Define production monitoring, log retention, backup/restore ownership, and incident/rollback procedure.

## 7. Client information pending

Still pending: final approval of edited About copy, exact service catalogue, and actual service coverage/publication of the supplied city list; verified WhatsApp/email/public address/social links if they should be public; brands/equipment/credentials and any portfolio/project publication permissions; domain and hosting details. Brand-image use/adaptation permission, primary phone, service areas, and working hours are recorded as owner-confirmed in the open content PRs. See DAMA-GOSTAR-CONTENT-BASELINE.md.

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

The default branch remains documentation-first; the application source is currently on Draft PR #45 and has not been merged. The latest verified application source snapshot is `1d14db5f9fce61fbbbe98cfaff139c8c49d35e56` on PR #45.

PR #45 source snapshot `1d14db5f9fce61fbbbe98cfaff139c8c49d35e56` passed exact-head Web Quality #48975308222, Documentation Quality #48975308252, and Browser Quality #48975308215. Web Quality covers npm ci, source tests, ESLint, TypeScript typecheck, and production build. Browser Quality covers Chromium route rendering, keyboard-operable mobile navigation, responsive overflow at 360/390/768/1024/1280/1440px, axe WCAG 2.2 A/AA/2.1/2.2 AA checks, and 18 screenshot captures (6 key routes × 3 viewports). The screenshot artifact was visually inspected; it exposed and led to correction of the text-heavy hero banner overlap. The homepage now uses the approved emblem as a subtle watermark and keeps the banner for social preview metadata. The increment also includes a self-hosted SIL OFL Vazirmatn variable font with license/author attribution, contact-first CTAs while the request form is inactive, expanded footer navigation, validated HTTPS canonical-origin handling, approval-aware canonical/robots/sitemap rules, baseline security response headers, and regression tests. The npm lockfile (lockfileVersion 3) is committed and CI installs with `npm ci --no-audit --no-fund`.

The competitive UX benchmark is recorded in `docs/02-ux/COMPETITIVE-UX-QUALITY-BENCHMARK.md`. It reviews Daikin, Carrier, Mitsubishi Electric HVAC, and KONE at the content/structure level and translates observed patterns into project-specific design gates. This is not a complete manual design sign-off. Chromium screenshots and automated responsive/keyboard/axe checks are now performed; the hero composition has been visually reviewed and refined. Cross-browser Firefox/WebKit checks, real screen-reader testing, manual contrast sampling, broader rendered-state review, and final brand palette sampling/approval remain open.

Dependency maintenance exception: the lockfile currently pins ESLint 9.39.5, which is EOL. The current eslint-config-next dependency tree includes eslint-plugin-import 2.32.0, eslint-plugin-jsx-a11y 6.10.2, and eslint-plugin-react 7.37.5, whose published peer ranges stop at ESLint 9. Do not force ESLint 10 with --legacy-peer-deps. Track a deliberate lint-stack migration when compatible plugin releases are available. No backend source, migrations, API integration, admin authentication, Staging, or Production deployment is evidenced. PR #45 remains Draft/open and must not be treated as production-ready. Main branch protection is not assumed to be active; follow the repository's documented manual PR/review/CI gate.

## 12. Immediate next actions

1. Keep Web Quality, Documentation Quality, and Browser Quality green on each subsequent PR #45 head; expand cross-browser coverage before final public release.
2. Complete Issue #35 / PR #38 visual design reconciliation, final token approval, and browser/accessibility QA for the public foundation.
3. Complete Issue #42 / PR #43 database, API, privacy, and security contracts, including OpenAPI and contract tests, before backend implementation.
4. Verify the actual AzarOnline plan/domain capabilities before locking runtime deployment details.
5. Continue implementation in reviewable vertical slices; use Staging and obtain explicit Production authorization before release.

## 13. Release and truthfulness rules

Every change needs an Issue, testable acceptance criteria, appropriate tests, review, and documentation updates. Never delete, skip, weaken, or bypass tests to make CI green. Failed tests/CI block completion until investigated, fixed, and rerun. Report only tests actually executed and inspected. Production requires explicit project-owner authorization.
