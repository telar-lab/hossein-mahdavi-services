# Document Transfer Register

**Project:** HM-SERVICE-001  
**Version:** 3.0.0  
**Status:** Initial public frontend foundation in draft PR #45; backend/API and design approval gates remain open  
**Last reviewed:** 2026-12-12

## 1. Purpose and provenance

The original source texts for documents 1–9 were supplied by the user in the project conversation. Repository files are reconciled project baselines prepared from those source texts and subsequent evidence checks. They are not represented as byte-for-byte or verbatim archival transcripts unless explicitly stated.

The repository is the canonical source for approved requirements, decisions, design specifications, code, tests, and release records.

## 2. Source document register

| # | Source document | Original source text received | Current repository baseline | Status |
|---|---|---|---|---|
| 1 | Project Charter v1.0 | Yes | 01-product/PROJECT-CHARTER.md | Reconciled |
| 2 | PRD v1.0 | Yes | 01-product/PRD-BASELINE.md | Reconciled; field requirements aligned |
| 3 | Sitemap & User Flow v1.0 | Yes | 01-product/SITEMAP-AND-USER-FLOWS.md | Route/flow baseline retained |
| 4 | Technical Architecture v1.0 | Yes | 04-architecture/TECHNICAL-ARCHITECTURE.md; OTRAGH-STACK-VERIFICATION.md | Reconciled; host-dependent decisions open |
| 5 | Database Design v1.0 | Yes | 05-database/DATABASE-DESIGN.md | Logical model reconciled; migrations not approved |
| 6 | API Contract v1.0 | Yes | 06-api/API-CONTRACT.md | Reconciled; OpenAPI and implementation schemas pending |
| 7 | Authentication & Security v1.0 | Yes | 07-security/AUTHENTICATION-AND-SECURITY.md | Reconciled; origin/host details open |
| 8 | UI/UX Design Specification v1.0 | Yes | 02-ux/UI-UX-SPECIFICATION.md | Reconciled |
| 9 | Design System Specification v1.0 | Yes | 03-design-system/DESIGN-SYSTEM-SPECIFICATION.md | Reconciled; final visual values pending brand review |
| 10 | Dama Gostar initial client content | Received 2026-12-08; owner confirmations 2026-12-11 | 01-product/DAMA-GOSTAR-CONTENT-BASELINE.md | Core brand, phone, hours, service area and image adaptation permissions confirmed; ancillary contact details remain unconfirmed |

## 3. Public wireframe register

| Stage | Artifact | Repository evidence | Actual status |
|---|---|---|---|
| 10.1 | Home page | Existing project specification/history | Prepared textual baseline; visual artifact not independently verified in this register |
| 10.2 | Service Request Form | Existing project specification/history | Prepared textual baseline; visual artifact not independently verified in this register |
| 10.3 | Services Listing and Service Detail | Existing project specification/history | Prepared textual baseline; visual artifact not independently verified in this register |
| 10.4 | Portfolio Listing and Portfolio Detail | WIREFRAME-10-4-PORTFOLIO.md v2.0.0 | Merged in PR #8 |
| 10.5 | Blog Listing and Article Detail | WIREFRAME-10-5-BLOG.md v2.0.0 | Merged in PR #9 |
| 10.6 | About | WIREFRAME-10-6-ABOUT.md v1.0.0 | Merged in PR #11 |
| 10.7 | Contact | WIREFRAME-10-7-CONTACT.md v1.0.0 | Merged in PR #13 |
| 10.8 | Shared public shell and global states | WIREFRAME-10-8-SHARED-SHELL.md v1.0.0 | Merged in PR #15 |

## 4. Admin UX register

| Area | Artifact | Repository evidence | Actual status |
|---|---|---|---|
| Admin UX roadmap | ADMIN-UX-ROADMAP.md v1.0.0 | PR #17 | Merged |
| Admin Login | WIREFRAME-ADMIN-LOGIN.md v1.0.0 | PR #17 | Merged |
| Admin Shared Shell | WIREFRAME-ADMIN-SHELL.md v1.0.0 | PR #17 | Merged |
| Admin Dashboard | WIREFRAME-ADMIN-DASHBOARD.md v1.0.0 | PR #17 | Merged |
| Requests list/detail/status workflow | WIREFRAME-ADMIN-REQUESTS.md v1.0.0 | PR #19 | Merged |
| Services management | WIREFRAME-ADMIN-SERVICES.md v1.0.0 | PR #21 | Merged |
| Portfolio management | WIREFRAME-ADMIN-PORTFOLIO.md v1.0.0 | PR #23 | Merged |
| Blog management | WIREFRAME-ADMIN-BLOG.md v1.0.0 | PR #25 | Merged |
| General Settings | WIREFRAME-ADMIN-SETTINGS.md v1.0.0 | PR #27 | Merged |

Wireframe documents are textual design specifications, not Figma source files or exported high-fidelity mockups. Do not infer the existence of image exports or editable design files unless exact repository artifacts are verified.

## 5. Architecture and implementation readiness

| Artifact | Repository evidence | Status |
|---|---|---|
| Engineering Delivery Baseline | docs/04-architecture/ENGINEERING-DELIVERY-BASELINE.md | Merged baseline |
| Implementation Readiness and Hosting Gates | docs/04-architecture/IMPLEMENTATION-READINESS-AND-HOSTING-GATES.md | Merged in PR #29 |

## 6. Repository implementation evidence

PR #45 (draft, unmerged; branch `feat/44-phase1-application-foundation`) adds the initial Next.js App Router + TypeScript frontend:
- `package.json`, TypeScript/Next/ESLint configuration, environment example, and root README setup instructions;
- shared RTL layout, public header/footer, page-intro component, and responsive global stylesheet;
- routes: Home, About, Services listing and generated service details, Portfolio, Blog, Contact, Service Request, and not-found;
- shared finite service catalog consumed by both Home and Services pages;
- source-level Node tests, Web Quality workflow, and production-indexing-gated robots/sitemap handlers;
- confirmed business content only, with explicit empty states for unpublished content and disabled request submission.

Evidence boundaries:
- PR #45 has not been merged. Workflow run #12 failed at Node setup because npm caching required a missing lockfile; the cache dependency was removed in commit `c088cb69ee213de189540dd36b8994002264b9f2`. Run #14 installed dependencies and passed all 6 source-level tests, then failed ESLint on a Persian digit used as a TypeScript numeric literal in `src/app/page.tsx`; typecheck and build were skipped. The code was corrected in commit `303dcfa1d05546a510520b815c8ac51ac5c89074`; exact-head CI rerun remains pending. A deterministic lockfile is still outstanding.
- No lockfile, Laravel application, database migrations, API integration, admin authentication, automated application tests beyond source-level checks, staging, or production deployment is confirmed.
- Brand palette/mark remain provisional; local licensed font asset integration remains pending.
- PR #37 (architecture/CI baseline), PR #38 (visual handoff), PR #43 (contract decisions), and Issue #42 remain dependencies for subsequent implementation work.


## 7. Rules

- Client-supplied brand/content received on 2026-12-08 is recorded in DAMA-GOSTAR-CONTENT-BASELINE.md; do not treat it as Production-approved until confirmation is recorded.

- Never label reconstructed/reconciled files as verbatim originals.
- User-supplied source text is the requirements source of truth, subject to recorded conflict resolution.
- Record provenance, version, status, and unresolved decisions.
- Do not turn logical database design into migrations until architecture, retention, and API decisions are sufficiently settled.
- Do not finalize frontend rendering/deployment until target hosting capabilities are verified.
- Keep the public design sequence 10.4 -> 10.5 -> 10.6 -> 10.7 -> 10.8, then Admin UX.
- Update this register when a document is recovered, reconciled, approved, superseded, or split.
