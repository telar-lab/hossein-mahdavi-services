# Document Transfer Register

**Project:** HM-SERVICE-001  
**Version:** 2.8.0  
**Status:** Core docs and ADR-0001 approved; partial unlinked mainline source; Next.js app foundation on Draft PR #45 (dirty base); Art Direction v2 implementation on Draft PR #48 (G4 blocked); contract reconciliation on Draft PR #43  
**Last reviewed:** 2026-12-14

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
| 10 | Dama Gostar initial client content | Received 2026-12-08 | 01-product/DAMA-GOSTAR-CONTENT-BASELINE.md | Recorded; client approval and asset intake pending |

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

At this review, main contains only a partial source footprint (`src/app/about/page.tsx` and `tests/editorial-activity-layout.test.mjs`) without a package manifest/lockfile or Web/Browser workflows. The complete Next.js foundation, package lock, Web/Browser workflows and tests are on Draft PR #45, not main. PR #48 contains further UI implementation and design documentation but remains Draft and G4-blocked. No backend/API/database/auth implementation, Staging or Production release is established. See `docs/engineering/MAINLINE-DRIFT-RECONCILIATION-2026-12-14.md` for exact SHA/PR/CI evidence.

## 7. Rules

- Client-supplied brand/content received on 2026-12-08 is recorded in DAMA-GOSTAR-CONTENT-BASELINE.md; do not treat it as Production-approved until confirmation is recorded.

- Never label reconstructed/reconciled files as verbatim originals.
- User-supplied source text is the requirements source of truth, subject to recorded conflict resolution.
- Record provenance, version, status, and unresolved decisions.
- Do not turn logical database design into migrations until architecture, retention, and API decisions are sufficiently settled.
- Do not finalize frontend rendering/deployment until target hosting capabilities are verified.
- Keep the public design sequence 10.4 -> 10.5 -> 10.6 -> 10.7 -> 10.8, then Admin UX.
- Update this register when a document is recovered, reconciled, approved, superseded, or split.


## 8. Live branch and implementation reconciliation — 2026-12-14

- Main SHA `33907cfbfaf1c43c4113af0ccab1c00b4fbdd73a` contains only a partial About page and an editorial test file, with no package manifest/lockfile or Web/Browser workflows. Two unlinked commits have no associated PRs; origin/approval remains unknown.
- PR #45 contains the complete initial Next.js foundation, package-lock and Web/Browser workflows, but is Draft and dirty/non-mergeable against current main. Current exact-head checks are not verified.
- PR #48 contains further Art Direction v2 UI implementation and design documents; it remains Draft and G4 handoff is blocked. Do not treat its code as accepted or add further material UI changes until handoff approval.
- PR #43 contains DB/API contract reconciliation on a separate Draft branch; these changes are not canonical on main. Admin article route is `/admin/blog` per merged PR #25, not `/admin/articles`; the draft documents were corrected.
- Exact live SHAs, workflow run IDs, source-read limitations and the full next-step sequence are recorded in `../engineering/MAINLINE-DRIFT-RECONCILIATION-2026-12-14.md`.
