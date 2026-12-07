# Document Transfer Register

**Project:** HM-SERVICE-001  
**Version:** 1.4.0  
**Status:** Reconciled baseline documents created; textual wireframe specifications 10.1–10.5 prepared  
**Last reviewed:** 2026-12-07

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

## 3. Wireframe register

| Stage | Artifact | Status |
|---|---|---|
| 10.1 | Home page | Prepared and accepted for continuation; textual specification |
| 10.2 | Service Request Form | Prepared and accepted for continuation; requirements aligned to PRD |
| 10.3 | Services Listing and Service Detail | Prepared and accepted for continuation |
| 10.4 | Portfolio Listing and Portfolio Detail | Textual structural wireframe specification completed; visual design/Figma is a separate pending deliverable |
| 10.5 | Blog Listing and Article Detail | Textual wireframe specification prepared in WIREFRAME-10-5-BLOG.md; visual design/Figma is a separate pending deliverable |
| 10.6 | About page | Next design stage |

Wireframe documents are textual design specifications, not Figma source files or exported high-fidelity mockups. A stage may be marked complete at the textual specification level while its separate visual-design/Figma deliverable remains pending.

## 4. Rules

- Never label reconstructed/reconciled files as verbatim originals.
- User-supplied source text is the requirements source of truth, subject to recorded conflict resolution.
- Record provenance, version, status, and unresolved decisions.
- Do not turn logical database design into migrations until architecture, retention, and API decisions are sufficiently settled.
- Do not finalize frontend rendering/deployment until target hosting capabilities are verified.
- Update this register when a document is recovered, reconciled, approved, superseded, or split.
