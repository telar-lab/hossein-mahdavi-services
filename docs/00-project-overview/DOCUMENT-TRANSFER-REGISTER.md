# Document Transfer Register

**Project:** HM-SERVICE-001  
**Version:** 1.1.0  
**Status:** Active — original texts received; repository reconciliation underway  
**Last reviewed:** 2026-12-07

## 1. Purpose

This register distinguishes original source texts supplied in the project conversation from repository documents that were previously reconstructed from summaries. It prevents reconstructed documents from being mistaken for verbatim source artifacts.

## 2. Transfer status

| # | Source document | Original source text received | Repository state before reconciliation | Current canonical/reconciliation record |
|---|---|---|---|---|
| 1 | Project Charter v1.0 | Yes | Reconstructed across PROJECT-STATUS and PROJECT_RULES | BASELINE-RECONCILIATION-REPORT; full source-specific file still to be transcribed/reconciled |
| 2 | PRD v1.0 | Yes | PRD-BASELINE v0.1.0 reconstructed | PRD-BASELINE plus reconciliation report; source-specific v1.0 still to be reconciled |
| 3 | Sitemap & User Flow v1.0 | Yes | Reconstructed | SITEMAP-AND-USER-FLOWS plus reconciliation report |
| 4 | Technical Architecture & Technology Stack v1.0 | Yes | Not fully transferred | OTRAGH-STACK-VERIFICATION records repository evidence; target architecture decision remains open |
| 5 | Database Design v1.0 | Yes | Not fully transferred | Reconciliation report records required corrections; source-specific schema doc remains to be finalized |
| 6 | API Contract & Communication Standards v1.0 | Yes | Not fully transferred | Reconciliation report records contract conflicts; source-specific API doc remains to be finalized |
| 7 | Authentication & Security Specification v1.0 | Yes | Summary only | Reconciliation report and security baseline notes; full source-specific reconciliation remains |
| 8 | UI/UX Design Specification v1.0 | Yes | Reconstructed summary | Existing wireframe specs and Design System; source-specific UX spec remains to be reconciled |
| 9 | Design System Specification v1.0 | Yes | Reconstructed baseline | DESIGN-SYSTEM-SPECIFICATION.md is a reconciled implementation baseline, not a verbatim transcript |

## 3. Wireframe transfer

| Stage | Artifact | Status |
|---|---|---|
| 10.1 | Home page | Prepared and accepted for continuation in project conversation; repository file is a reconstructed textual specification |
| 10.2 | Service Request Form | Prepared and accepted for continuation; repository file is a reconstructed textual specification |
| 10.3 | Services Listing and Service Detail | Prepared and accepted for continuation; repository file is a reconstructed textual specification |
| 10.4 | Portfolio Listing and Portfolio Detail | Next design stage |

These textual specifications are not Figma files or exported visual mockups.

## 4. Rules

- Never label a reconstructed file as an original or verbatim copy.
- The user-supplied source text is the source of truth for requirements, subject to recorded conflict resolution.
- When a source-specific document is rewritten, retain source version, provenance, reconciliation status, and unresolved decisions.
- Technical architecture, database, API, authentication, and security choices remain provisional where they depend on hosting or implementation evidence.
- Update this register when a document is recovered, reconciled, approved, superseded, or split.
