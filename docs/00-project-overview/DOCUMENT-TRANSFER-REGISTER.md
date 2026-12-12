# Document Transfer Register

**Project:** HM-SERVICE-001  
**Version:** 2.20.0  
**Status:** Public/Admin UX baseline established; approved architecture and documentation CI merged; frontend foundation on Draft PR #45 with last code-bearing SHA green; docs-only current branch CI attempts have no executable steps/logs; Phase 1 contract register on Draft PR #43; Vercel Preview identity remains unverified  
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
| 10 | Dama Gostar initial client content and brand assets | Received 2026-12-08; usage/adaptation approval recorded 2026-12-11 | 01-product/DAMA-GOSTAR-CONTENT-BASELINE.md; source assets in PR #32 | Phone, working hours/day rule, and brand-image usage confirmed in open PRs #32/#34/#41; service-area list received but coverage/publication approval and remaining copy approvals pending |
| 11 | Approved Phase 1 architecture (ADR-0001) | Approved and merged through PR #37 | 04-architecture/ADR-0001-approved-phase-1-architecture.md | Approved baseline on main |
| 12 | Phase 1 contract decision register v1.2.0 | Reconciled 2026-12-12 | 04-architecture/PHASE-1-CONTRACT-DECISION-REGISTER.md in PR #43 | Draft/open; Documentation quality exact-head run #48969277961 passed; Issue #42 remains open |
| 13 | Frontend application foundation | Implemented on feature branch | src/, public/brand/dama-gostar-emblem.jpeg, public/fonts/, package.json, package-lock.json, tests/ and e2e/ in PR #45 | Draft/open; last validated code-bearing head 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e; docs-only record commits after the validated code SHA; last observed runner-failure snapshot 69a95392e4fd07682d9f1ea4fb06a7ff6999724a; subsequent documentation-only updates remain on PR #45; npm ci, 25 source tests, ESLint, TypeScript, Production Build and npm audit (0 vulnerabilities) passed in Web Quality #129; Documentation Quality #153 passed; Browser Quality #43 passed (20 passed, 4 intentional skips), including all-WCAG-tag axe checks with zero violations and 18 screenshots (artifact #16630760872). About/service catalogue content is withheld pending client approval; service detail slugs return 404; manual screen-reader/contrast/design review remains open. Browser test tools remain unpinned (DEP-013). Vercel Preview identity is unresolved (DEP-014). |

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

- PR #37 merged ADR-0001 and the documentation-integrity workflow to main.
- PR #45 contains the first executable Next.js/TypeScript frontend foundation on its feature branch; it remains Draft/open and unmerged. Historical exact-head Web Quality #48970035813 and Documentation quality #48970035797 passed on `8197681c5307653961cf05f8af05b77f68249e08`; these do not validate later commits.
- The frontend includes initial public routes, shared service catalog, RTL shell, SEO handlers, source-level tests, approved emblem and banner assets, self-hosted licensed Vazirmatn variable font, mobile disclosure navigation, contact-first conversion paths, and Playwright/axe browser quality with screenshot artifacts. Breadcrumbs use semantic ordered-list navigation; unconfirmed service-area claims are withheld from all public routes and the shared footer.
- A deterministic package-lock.json (lockfileVersion 3) is committed on PR #45 and the Web Quality workflow uses npm ci. Application-code commit `612f167a4306351b0527598135c9d9c9b1e2a1f2` passed Web Quality #48980490828, Documentation Quality #48980490810, and Browser Quality #48980490817. The latest PR head including documentation, `983e0f6f5d2ac2d6d11eac3903f4a1fc5b94641d`, independently passed Web Quality #48981671451, Documentation Quality #48981671535, and Browser Quality #48981671456. Browser Quality route rendering, responsive overflow, and keyboard navigation passed in Chromium, Firefox, and WebKit; axe and screenshot capture ran in Chromium. Latest exact-head browser run: https://github.com/telar-lab/hossein-mahdavi-services/actions/runs/48981671456.
- Vercel account check on 2026-12-12 found no existing projects. Preview deployment remains a next setup step, not completed evidence. The app is at repository root; the current main branch is documentation-only, so import/preview must target the frontend feature branch and must not accidentally designate it as a Production release. Competitive UX benchmark and quality gates are recorded in `docs/02-ux/COMPETITIVE-UX-QUALITY-BENCHMARK.md`. ESLint 9.39.5 remains pinned as an explicit EOL compatibility exception because the currently resolved Next.js lint plugins declare peer ranges only through ESLint 9; see Issue #44 discussion.
- Breadcrumbs use semantic ordered-list navigation, the current page is marked with `aria-current="page"`, and keyboard focus is visible. The benchmark includes qualitative reference research plus Chromium screenshots and automated responsive/keyboard/axe checks. Manual screen-reader testing, rendered contrast sampling, final brand palette approval, and full design sign-off remain open. Automated Firefox/WebKit coverage passed on the latest exact head; manual browser and assistive-technology review remains necessary.
- Backend/API integration, migrations, admin authentication, request persistence, Staging, and Production are not evidenced.

This register distinguishes branch implementation from merged main content and must be refreshed when PRs merge or new evidence is produced.

## 7. Rules

- Owner-confirmed brand-image usage/adaptation, phone, service areas, and business hours are recorded in the open content PRs; do not treat unmerged PR content as canonical main content or publish unapproved copy.

- Never label reconstructed/reconciled files as verbatim originals.
- User-supplied source text is the requirements source of truth, subject to recorded conflict resolution.
- Record provenance, version, status, and unresolved decisions.
- Do not turn logical database design into migrations until the API, privacy, retention, security, and host-dependent decisions are sufficiently settled.
- The approved frontend architecture is Next.js App Router + TypeScript; verify target-host capabilities before finalizing runtime/deployment topology.
- Keep the public design sequence 10.4 -> 10.5 -> 10.6 -> 10.7 -> 10.8, then Admin UX.
- Update this register when a document is recovered, reconciled, approved, superseded, or split.


## Current branch validation note — 2026-12-12

The latest application-code-bearing SHA 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e passed Web Quality #129, Documentation Quality #153 and Browser Quality #43. Subsequent commits changed project documentation only. On docs-only head 69a95392e4fd07682d9f1ea4fb06a7ff6999724a, GitHub Actions attempts #138/#52/#162 returned failure before runner allocation; job metadata shows runner_id=0, empty runner_name and zero steps, with no logs available; root cause remains unknown. Do not classify the new branch snapshot as green or attribute the failures to application code without logs. Re-run all applicable workflows on the current exact PR head before merge.
