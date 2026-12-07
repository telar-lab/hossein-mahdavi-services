# Document Transfer Register

**Version:** 1.0.0  
**Status:** Active  
**Last reviewed:** 2026-12-07

This register distinguishes documents recreated from retained project records from original full-text artifacts. It prevents reconstructed summaries from being mistaken for verbatim archival copies.

| Prior artifact | Repository record | Transfer status | Notes |
|---|---|---|---|
| Project Charter | `PROJECT-STATUS.md` and `PROJECT_RULES.md` | Reconstructed | Commercial and scope baseline retained; original full wording not available here |
| PRD | `01-product/PRD-BASELINE.md` | Reconstructed | Functional scope and non-functional requirements summarized |
| Sitemap & User Flow | `01-product/SITEMAP-AND-USER-FLOWS.md` | Reconstructed | Route inventory and primary journeys retained |
| Technical Architecture & Stack | Pending under `04-architecture/` | Needs Verification | Must verify Otragh repository and hosting capabilities before finalizing |
| Database Design | Pending under `05-database/` | Needs Verification | Earlier conceptual model exists in project notes; reconcile with confirmed backend |
| API Contract | Pending under `06-api/` | Needs Verification | Earlier REST/API outline depends on backend and auth decisions |
| Authentication & Security | Pending under `07-security/` | Reconstructed / Needs Verification | Security requirements summarized; implementation-specific controls remain open |
| UI/UX Specification | Pending under `02-ux/` | Reconstructed | High-level approved direction; recover detailed original text if available |
| Design System | `03-design-system/DESIGN-SYSTEM-BASELINE.md` | Reconstructed | Exact tokens and measurements need recovery or re-approval |
| Wireframe 10.1 Home | `02-ux/WIREFRAME-SPECIFICATIONS-10-1-TO-10-3.md` | Reconstructed | Textual layout/behavior specification, not a Figma artifact |
| Wireframe 10.2 Request Form | Same file | Reconstructed | Field and validation behavior retained |
| Wireframe 10.3 Services | Same file | Reconstructed | Listing/detail structure and content model retained |
| Wireframe 10.4 Portfolio | Not yet created | Planned | Next design step |

## Transfer rules
- Never label a reconstructed file as an original or verbatim copy.
- Recover original full text from the source conversation/artifact when available and compare before replacing a reconstructed document.
- Record approval status and unresolved decisions in each document.
- Keep technical architecture, database, API, and security choices marked Needs Verification until evidence is collected.
- Update this register whenever a document is recovered, created, approved, superseded, or split.
