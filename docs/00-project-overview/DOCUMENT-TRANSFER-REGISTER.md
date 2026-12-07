# Document Transfer Register

**Project:** HM-SERVICE-001  
**Version:** 1.2.0  
**Status:** Reconciled baseline documents created; visual/client-dependent decisions remain open  
**Last reviewed:** 2026-12-07

## 1. Purpose and provenance

The original source texts for documents 1–9 were supplied by the user in the project conversation. The repository files below are reconciled project baselines prepared from those source texts and subsequent evidence checks. They are not represented as byte-for-byte or verbatim archival transcripts unless explicitly stated.

The repository remains the canonical source for approved requirements, decisions, design specifications, code, tests, and release records. When later source wording is needed, consult the original conversation artifacts.

## 2. Source document register

| # | Source document | Original source text received | Current repository baseline | Reconciliation status |
|---|---|---|---|---|
| 1 | Project Charter v1.0 | Yes | 01-product/PROJECT-CHARTER.md | Reconciled baseline |
| 2 | PRD v1.0 | Yes | 01-product/PRD-BASELINE.md | Reconciled baseline; required/optional form fields corrected |
| 3 | Sitemap & User Flow v1.0 | Yes | 01-product/SITEMAP-AND-USER-FLOWS.md | Reconstructed route/flow baseline; original source received |
| 4 | Technical Architecture v1.0 | Yes | 04-architecture/TECHNICAL-ARCHITECTURE.md and OTRAGH-STACK-VERIFICATION.md | Reconciled; host-dependent frontend/deployment decisions remain open |
| 5 | Database Design v1.0 | Yes | 05-database/DATABASE-DESIGN.md | Reconciled logical model; migrations not approved |
| 6 | API Contract v1.0 | Yes | 06-api/API-CONTRACT.md | Reconciled baseline; OpenAPI and implementation schemas remain to be completed |
| 7 | Authentication & Security v1.0 | Yes | 07-security/AUTHENTICATION-AND-SECURITY.md | Reconciled baseline; host/origin-specific controls remain open |
| 8 | UI/UX Design Specification v1.0 | Yes | 02-ux/UI-UX-SPECIFICATION.md | Reconciled baseline |
| 9 | Design System Specification v1.0 | Yes | 03-design-system/DESIGN-SYSTEM-SPECIFICATION.md | Reconciled baseline; final visual values depend on brand review |

## 3. Wireframe register

| Stage | Artifact | Status |
|---|---|---|
| 10.1 | Home page | Prepared and accepted for continuation; textual specification retained |
| 10.2 | Service Request Form | Prepared and accepted for continuation; requirements aligned to PRD |
| 10.3 | Services Listing and Service Detail | Prepared and accepted for continuation |
| 10.4 | Portfolio Listing and Portfolio Detail | Next design stage |

Wireframe documents are textual design specifications, not Figma source files or exported high-fidelity mockups.

## 4. Rules

- Never label a reconstructed/reconciled file as a verbatim original.
- User-supplied source text is the requirements source of truth, subject to recorded conflict resolution.
- Record provenance, version, status, and unresolved decisions in each material document.
- Do not turn logical database design into migrations until the architecture, data retention, and API decisions are sufficiently settled.
- Do not finalize frontend rendering/deployment until target hosting capabilities are verified.
- Update this register when a document is recovered, reconciled, approved, superseded, or split.
