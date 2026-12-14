# Project Status and Baseline

**Version:** 2.8.0  
**Status:** ADR-0001 architecture approved; partial unlinked source exists on main; Next.js foundation is Draft PR #45 (dirty base); Art Direction v2 code is Draft PR #48 (G4 blocked); contract work is Draft PR #43; exact-head CI NOT VERIFIED  
**Last reviewed:** 2026-12-14  
**Project:** Dama Gostar Service Platform  
**Project ID:** HM-SERVICE-001  
**Delivery team:** Telar Otagh Lab

## 1. Purpose

Build a Persian, RTL, responsive website for the Dama Gostar service brand, with a basic admin panel for service-request intake and public content management.

## 2. Client and business context

Content source: Amirhossein Mahdavi (provided the initial business information). The client/brand owner and final publication approver remain as defined in the project agreement.

Public brand/display name: «دما گستر»; tagline: «مهندسی دمای مطلوب، آسایش پایدار». Use the supplied logo/banner artwork unchanged; wording embedded in the images is not to be edited in this phase. The internal project ID HM-SERVICE-001 and repository name remain unchanged.

Client-supplied About copy describes building mechanical installations, HVAC, cooling/heating systems, installation/commissioning, servicing, troubleshooting, and specialized repair of air conditioners, heating packages, and related equipment. Edited draft and source provenance are recorded in docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md.

Service areas received: Sari, Qaemshahr, Neka, Behshahr, Babol, Juybar, and areas near Sari. Working hours and the all-working-days-except-holidays rule are confirmed in open PR #34; public use/adaptation permission for the two supplied brand images is also recorded in #34, with source assets in PR #32. Primary business phone is recorded in open PR #41, stacked on #34. These client-content changes are not yet merged to main. WhatsApp enablement, email, public address, social links, exact service catalogue, and final copy approval remain pending.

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

ADR-0001 approves the Phase 1 architecture: Modular Monolith; Next.js App Router + TypeScript with SSR/SSG/ISR; Laravel 13 + PHP 8.4; MySQL 8; REST `/api/v1`; Laravel Sanctum. Target hosting direction is AzarOnline cPanel. The purchased plan and deployment topology remain operational verification gates; they do not reopen architecture selection.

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

Current main (`33907cfbfaf1c43c4113af0ccab1c00b4fbdd73a`) has only a partial source footprint: `src/app/about/page.tsx` and `tests/editorial-activity-layout.test.mjs`; it has no package manifest/lockfile, Web Quality workflow or Browser Quality workflow. The only workflow on main is Documentation Quality. The editorial test references several page/CSS files absent from main; the About page imports components/libs absent from main. This is a source-read finding, not a claimed test execution.

The full Next.js application foundation, package.json/package-lock, Web/Browser workflows and tests are on Draft PR #45 (head `863a42e79ab88b879759bb9e8ba09314cf3de989`), not on main. PR #45 is dirty/non-mergeable because current main contains two unlinked commits absent from the PR base. Older green evidence at SHA `165ab6fac15ebd5feba79cf639ab4e4e04f69d5e` is historical and does not verify the current PR head.

PR #48 (head `b366b44f6bbb47700f2f6ecf7f441f332b7fb662`) is stacked on PR #45 and contains material Art Direction v2 UI changes. The visual direction is proposed, not accepted; G4 design handoff remains BLOCKED. PR #43 (head `2a4ba76ed0f7054db5aa0bda7f2bd9ac66a91f52`) contains documentation-only contract reconciliation; these changes are not on main.

Main Documentation Quality run #321 (`49145883929`) failed before executable steps/logs; the main Vercel status is a build-rate-limit failure. PR #43 Docs #430 and PR #48 Web #382 / Docs #429 / Browser #296 also failed before steps/logs. No current exact-head test/build/browser PASS is established. `main.protected=false`; manual PR controls are not platform enforcement. No backend, migrations, admin auth, request persistence, Staging or authorized Production release is established.

## 12. Immediate next actions

1. Resolve the two unlinked main commits through the approved Issue → branch → PR process; establish origin/approval and inspect the resulting source/test consistency.
2. Reconcile PR #45's dirty base against current main without blind rebase or merge; rerun exact-head Web/Docs/Browser checks when Actions exposes real execution evidence.
3. Keep PR #48 Draft and do not add material UI code until G4 design handoff is accepted.
4. Complete PR #43 / Issue #42 contract decisions, correct route mapping, OpenAPI schemas and executable contract tests before backend/migrations/auth.
5. Verify the purchased hosting plan, domain and operational capabilities; resolve the R3 Vercel production-target governance finding before any Production action.

## 13. Release and truthfulness rules

Every change needs an Issue, testable acceptance criteria, appropriate tests, review, and documentation updates. Never delete, skip, weaken, or bypass tests to make CI green. Failed tests/CI block completion until investigated, fixed, and rerun. Report only tests actually executed and inspected. Production requires explicit project-owner authorization.
