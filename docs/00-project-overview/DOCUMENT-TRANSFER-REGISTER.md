# Document Transfer Register

**Project:** HM-SERVICE-001  
**Version:** 2.8.0  
**Status:** Textual UX baselines are merged; frontend source remains in Draft PRs #45/#48; main contains docs CI only; G4 and Issue #42 remain open  
**Last reviewed:** 2026-12-24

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

## 6. Repository implementation evidence — historical baseline superseded 2026-12-24

Main currently contains documentation and the Documentation Quality workflow; it does not contain the frontend application. The Next.js application, package manifests/lockfile, source tests, Web Quality and Browser Quality workflows exist on open Draft PR #45 and its stacked public UX PR #48. Neither PR is merged. Latest exact-head Actions runs on both PRs failed before executable steps (`steps=null`); no application test PASS is evidenced. PR #63 routes the three workflows to the private runner, but its exact-head runs are still queued. No backend source, migrations, API, admin authentication, Staging or Production evidence is present on main.

## 7. Rules

- Client-supplied brand/content received on 2026-12-08 is recorded in DAMA-GOSTAR-CONTENT-BASELINE.md; do not treat it as Production-approved until confirmation is recorded.

- Never label reconstructed/reconciled files as verbatim originals.
- User-supplied source text is the requirements source of truth, subject to recorded conflict resolution.
- Record provenance, version, status, and unresolved decisions.
- Do not turn logical database design into migrations until architecture, retention, and API decisions are sufficiently settled.
- Do not finalize frontend rendering/deployment until target hosting capabilities are verified.
- Keep the public design sequence 10.4 -> 10.5 -> 10.6 -> 10.7 -> 10.8, then Admin UX.
- Update this register when a document is recovered, reconciled, approved, superseded, or split.

## 8. Live transfer and branch evidence — 2026-12-24

| Artifact / workstream | Live repository evidence | Actual status |
|---|---|---|
| Main / Documentation CI | Main SHA `a03d92bcb0641ef04a9918cb415603df199d483a`; PR #61 merged; exact-head Documentation Quality run #50778828916 passed on MSI WSL | Merged / verified within docs-only scope |
| Frontend foundation | PR #45 head `863a42e79ab88b879759bb9e8ba09314cf3de989`; includes lockfile and app source | Draft/open/unmerged; exact-head Actions failed before steps |
| Premium public UX | PR #48 head `92b0a9fe5dc2e72c7080ada5ae991b9e0e6a04bb`; stacked on PR #45 | Draft/open/unmerged; G4 blocked; exact-head Actions failed before steps |
| Private-runner application CI | PR #63 head `61f8f20091df18829186f544322fc0a267c726a1`; Web #51615139151, Docs #51615139170, Browser #51615139537 queued | Draft/open; no PASS yet |
| POL-20 local adoption | PR #58 head `cf6423f6d2ca104be1386ac9ec787ff532cde9d4` synchronized with current main | Open/unmerged; no exact-head workflow run returned |
| Contract / database proposals | PR #43, #53, #54, #56; Issue #42 remains open | Documentation proposals only; no OpenAPI freeze, migrations, backend or executable contract tests |
| Client content approvals | PR #32, #34, #41 | Open/unmerged; do not treat as canonical main content |
| Contract baseline | PR #60 / `docs/08-legal-commercial/CONTRACT-RECORD-AND-REUSABLE-BASELINE.md` | Draft/open; derived from conversation; exact DOCX/PDF and signature/execution status not verified |
| Production / Staging | No authorized release evidence; prior R3 Vercel Production-target finding remains unresolved | No action performed; exact approval required |

This register supersedes the dated implementation statement in Section 6. Open PR branches are evidence of work in progress, not merged product capability or client publication approval.


## Public repository CI and deployment evidence — 2026-12-24 19:10 UTC

- Main documentation and the app CI branches now have a tracked public-fork runner security fix: Issue #68, Draft PR #69 (main docs workflow), and Draft PR #63 (Docs/Web/Browser workflows). Fork PRs route to GitHub-hosted `ubuntu-24.04`; trusted same-repository events route to MSI. Exact-head runs remain queued/in progress; no CI PASS is claimed.
- PR #67 contract docs exact-head Documentation Quality run #51649469872 passed; documentation-only evidence.
- Vercel: READY Production-target deployment `dpl_3E1ja1uV2516F1wFMTCe7rZzwjCJ` remains sourced from feature branch SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a` and has the verified alias `hossein-mahdavi-services.vercel.app`. SSO is enabled for `all_except_custom_domains`; public reachability is not verified. Latest main production-target deployment `dpl_GS5X7H3jAUSEMJqSJYDDiknURnzw` is ERROR with `missing_root_layout` because main lacks app source. PR #63 source branch has a READY Preview deployment `dpl_HrcQpGjSWzUeC2ifDSUuKP3KgjoR`.
- No Production/Preview setting, domain, alias, DNS or deployment was changed. DEP-018 remains owner-approval blocked.
- Main protection remains absent: `protected=false`, no rulesets. Public GitHub Free now supports branch protection/rulesets, but this integration cannot administer them (403).

## Transfer register — public CI security and content correction — 2026-12-24

- Issue #68: public-fork/self-hosted runner security.
- PR #69: main Documentation workflow routes fork PRs to GitHub-hosted and trusted same-repo events to MSI.
- PR #63: Docs/Web/Browser routing and runner identity evidence.
- PR #70: six-file content-integrity/accessibility correction stacked on PR #63; exact head `e8a6e9d1604b82bd8d6dd99017f6cd6fde50fc3d`.
- PR #67: contract documentation exact-head Documentation Quality PASS #51649469872; documentation-only.
- PR #64 current evidence branch has been updated; latest commit after this addendum requires fresh Documentation Quality CI.
- Vercel PR #70 Preview deployment READY `dpl_jVv4ymuTB5bAcLwHcoVuESueKBVx`; not production acceptance.
- Main protection absent; public GitHub Free supports branch protection/rulesets but connector admin access is unavailable.
- Existing Production-target deployment from feature branch remains owner-approval blocked; main Production-target build is ERROR because main lacks app source. Public reachability not verified.
- Notion Dama Gostar Project Engineering Profile updated with these findings; page: `432b73a4-48ec-81d7-8466-cbb61e80eccf`.

## Transfer checkpoint — 2026-12-24 19:47 UTC

Latest source of truth is the live GitHub audit recorded in the Project Status, Current Handoff, Dependency Register, Control Register and Event Log on this branch. Current main SHA `a03d92bcb0641ef04a9918cb415603df199d483a`; 47 branches; 23 open PRs; 11 open Issues. PR #70 is the active content/accessibility correction child of PR #63; head `fd17ddde56afa591fe60d9cf8f09f357490c1e1c`, currently Web queued, Browser in progress, Docs pending. PR #63 head `481ddcfdb15b2c0ba59ad9f18a28f09e14d5ca97`; Browser in progress, Web/Docs queued. Do not merge until exact-head checks pass and PR ancestry is reconciled. Main protection absent; PR #69 security change remains Draft. Vercel free daily limit reached. G4 and Issue #42 remain blocked. No Production or irreversible changes.


## Transfer checkpoint — 2026-12-24 20:00 UTC

Validated PR #70 was merged into PR #63 feature branch only, merge `cbbc419dc801c7a9dbbc760ea0f114b8eef6ae22`. PR #63 exact head passed Web #51657134948, Browser #51657134888 (20 passed, 4 skipped, axe and artifact upload) and Docs #51657135009. PR #63 remains Draft and stacked on PR #48; G4 remains blocked. Current inventory: 47 branches; 44 PRs (22 open, 22 closed, 21 merged); 26 Issues (11 open). Main unprotected; PR #69 Draft/unmerged; do not accept fork PRs on main until secured. Vercel daily free cap reached. No Production change.
