# Document Transfer Register

**Project:** HM-SERVICE-001  
**Version:** 2.7.0  
**Status:** Public/Admin UX design baseline merged; Dama Gostar client content baseline added in PR #31; implementation readiness gates in PR #29  
**Last reviewed:** 2026-12-08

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

At this review, the default branch contains project documentation. No application source tree/package manifests, CI workflow, completed application tests, or deployment evidence have been confirmed. This register must be updated when these artifacts are actually added and verified.

## 7. Rules

- Client-supplied brand/content received on 2026-12-08 is recorded in DAMA-GOSTAR-CONTENT-BASELINE.md; do not treat it as Production-approved until confirmation is recorded.

- Never label reconstructed/reconciled files as verbatim originals.
- User-supplied source text is the requirements source of truth, subject to recorded conflict resolution.
- Record provenance, version, status, and unresolved decisions.
- Do not turn logical database design into migrations until architecture, retention, and API decisions are sufficiently settled.
- Do not finalize frontend rendering/deployment until target hosting capabilities are verified.
- Keep the public design sequence 10.4 -> 10.5 -> 10.6 -> 10.7 -> 10.8, then Admin UX.
- Update this register when a document is recovered, reconciled, approved, superseded, or split.
 

## Current implementation and contract handoff — 2026-12-14

The branch-level PRD conformance audit and contract reconciliation supersede older statements in this register that the application source has not started. The public Next.js frontend exists on open Draft PR #48 (branch feat/35-premium-public-ux); it is not merged, and its visual/design, exact-head CI and browser QA gates remain incomplete. Phase 1 request intake, backend/API, persistence, administrator authentication and CMS are not implemented. Do not infer completion from UX specifications or static public pages.

PR #43 branch docs/42-phase1-contract-decision-register reconciles four product semantics against the PRD: six canonical request states, mandatory service selection, public /blog + admin /admin/blog + API /api/v1/articles, and optional preferred-contact time (not channel). Remaining decisions and host/validation blockers are listed in docs/04-architecture/CONTRACT-CONFLICT-RECONCILIATION-2026-12-14.md and docs/04-architecture/PHASE-1-CLIENT-DECISION-REQUEST-2026-12-14.md. The latter is unsent and is not approval evidence.

Hosting/server/domain were not purchased as of 2026-12-11; AzarOnline/cPanel is intended direction only. Contract freeze is BLOCKED; exact-head Docs validation NOT VERIFIED; no backend/migration/auth/persistence/private-upload implementation, merge or Production action is authorized. This addendum is the current transfer note; historical entries above remain preserved as dated history.


## Database query/index handoff — 2026-12-14

PR #54 adds `docs/05-database/ADMIN-QUERY-AND-INDEX-PLAN.md` as a candidate query/index design for Phase 1. It maps actual admin/public query patterns, proposes measured indexes, explains search limitations and requires EXPLAIN/ANALYZE plus write-cost evidence before migrations. No DB, migrations, queries, host or performance tests were executed. PR #54 remains Draft/open/unmerged and Issue #42 remains open.


## Featured-media FK index note — 2026-12-14

- PR #54 updates `ADMIN-QUERY-AND-INDEX-PLAN.md` with candidate IDX-23–IDX-25 for service, portfolio-project and article featured-media FK columns.
- Business-settings media reference remains undefined; its field/index is intentionally not guessed.
- No migration or database validation occurred. Candidates require engine/FK/composite-index review before implementation.


## Index candidate count reconciliation — 2026-12-24

PR #54's `ADMIN-QUERY-AND-INDEX-PLAN.md` now correctly states that the candidate register contains 25 entries (IDX-01–IDX-25), not 22. This corrects documentation arithmetic only; it does not recommend creating all 25 indexes. Engine-generated FK indexes, left-prefix composite coverage, duplicate indexes and actual query plans still require verification on the purchased MySQL-compatible host. No DB or performance tests ran.


## PR #54 query/index and contract consistency update — 2026-12-25

- PR #54 branch's copy of the Admin API Operation Inventory now aligns with Database Design and API Contract: general mutable admin notes are excluded from Phase 1; only an optional append-only status-history event note remains. The legacy Requests wireframe wording is stale.
- Query/index plan contains 25 candidate index rows and seven request-query patterns. These remain proposals only; no MySQL EXPLAIN/ANALYZE, migration, database provisioning or performance validation is claimed.
- Prior Docs run #51625688527 failed before steps/logs were available; exact-head validation was NOT VERIFIED. New head CI pending.


## PR #54 index candidate register completeness — 2026-12-25

- Updated `ADMIN-QUERY-AND-INDEX-PLAN.md` so every query-specific candidate in §5 is represented in the §8 candidate register. Added IDX-26–IDX-32; total candidate rows are now 32.
- Conditional entries remain proposals only. The portfolio list-order index must choose one ordering strategy after UX confirmation; category/filter/email indexes are conditional on the final query and existing FK/unique index coverage.
- No migrations, MySQL provisioning, EXPLAIN/ANALYZE or performance tests are claimed. Exact-head Docs CI pending.


## PR #54 FK index verification map — 2026-12-25

- Added an explicit FK index verification register in `ADMIN-QUERY-AND-INDEX-PLAN.md` §8.2. It maps 15 defined child-side FK columns plus one unresolved business-settings media relation to candidate coverage or engine-generated-index checks.
- This avoids treating all candidate indexes as mandatory and prevents inventing an index for an undefined settings relation. Exact engine/version and index coverage remain unverified; no MySQL execution or migration is claimed.
