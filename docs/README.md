# Project Documentation

This directory contains the version-controlled product, design, architecture, engineering, delivery, and handover documentation.

## Status conventions
- **Approved:** explicitly accepted baseline.
- **Draft:** proposed and awaiting review.
- **Needs Verification:** depends on facts not yet verified (for example repository source, hosting capabilities, or client input).
- **Reconstructed:** rebuilt from available conversation records because the original complete artifact was not available at transfer time. It must not be represented as a verbatim copy of the original.

Each substantial document should include version, status, last-reviewed date, source, and verification notes.

## Document map
| Directory | Purpose |
|---|---|
| `00-project-overview` | Charter, project status, decisions, commercial baseline |
| `01-product` | PRD, requirements, sitemap, user flows |
| `02-ux` | UX specifications and wireframe specifications |
| `03-design-system` | Visual tokens, components, accessibility |
| `04-architecture` | System architecture and hosting decisions |
| `05-database` | Data model and migrations |
| `06-api` | API contracts and integration standards |
| `07-security` | Authentication, privacy, threat model |
| `08-engineering-governance` | Workflow, standards, decision records |
| `09-testing-qa` | Test strategy, QA plans, evidence |
| `10-roadmap` | Milestones, dependencies, release plan |
| `11-deployment` | Environments, CI/CD, operations, rollback |
| `12-client-handover` | Acceptance, credentials handover process, support |

## Current transfer note
The project was designed in conversation before this repository was created. Some original documents were represented in the available project record only by summaries and approval status. Any rebuilt document must be labelled **Reconstructed** until compared with the original full text. No Figma file, source code, test execution, or deployment is implied by a textual specification.


## Engineering System adoption records

- [Project Engineering Profile](project-profile.md) — identity, scope, authority, architecture, data, risk and central baseline.
- [Project Control Register](engineering/control-register.md) — tailored controls and exact evidence.
- [Dependency and Blocker Register](engineering/dependencies.md) — client, design, contract, hosting, CI and operational blockers.
- [Engineering Event Log](engineering/event-log.md) — append-only project events and merge/check evidence.
- [Current Engineering Handoff](handoff/current.md) — portable current state, dependencies and next safe actions.

Central standard: Telar Otragh Lab Engineering System v1.0.0, immutable approved baseline 66d6cc02784a8145c165dcae26908dd74da2dedc (Approved baseline — untagged). The initial project-local adoption records were merged through PR #46. Conformance remains PARTIAL until an independent follow-up audit and verification of applicable controls.


- [Phase 1 Client / Project Owner Decision Request](04-architecture/PHASE-1-CLIENT-DECISION-REQUEST-2026-12-14.md) — unsent draft for the remaining business/privacy decisions; not an approval record.

- [Phase 1 API Contract Test Matrix](06-api/PHASE-1-CONTRACT-TEST-MATRIX.md) — test-design baseline; no automated tests have been created or executed by this document.

- [Phase 1 Admin API Resource Decomposition](06-api/PHASE-1-ADMIN-API-RESOURCE-DECOMPOSITION.md) — proposed resource-level endpoint capabilities and open contract decisions; not frozen OpenAPI.

- [Phase 1 Admin API Operation Inventory](06-api/PHASE-1-ADMIN-API-OPERATION-INVENTORY.md) — reconciled against Admin UX Roadmap and detailed screen specifications; candidate operations only.

- [Architecture Evolution and Future-Phase Readiness](04-architecture/ARCHITECTURE-EVOLUTION-AND-FUTURE-PHASE-READINESS.md) — mandatory design constraints for Phase 1 and later approved phases; evolutionary architecture, no speculative implementation.

- [Phase 1 Future Capability Compatibility Matrix](04-architecture/PHASE-1-FUTURE-CAPABILITY-COMPATIBILITY-MATRIX.md) — maps Phase 1 bounded areas to already-documented future capability pressures and required extension safeguards; review baseline only.


- [Phase 1 API Field-Level Contract Register](06-api/PHASE-1-API-FIELD-CONTRACT-REGISTER.md) — Draft field allowlists and privacy boundaries for Phase 1 API resources; reconciliation input for OpenAPI 3.1, not a frozen contract or implementation authorization.


- [Phase 1 Media and Redirect Operation Coverage](06-api/PHASE-1-MEDIA-AND-REDIRECT-OPERATION-COVERAGE.md) — candidate shared-media upload, public/private lifecycle and atomic slug-redirect operation contract; proposal only, not implementation authorization.


- [Phase 1 Admin API Operation Inventory](06-api/PHASE-1-ADMIN-API-OPERATION-INVENTORY.md) and [Contract Test Matrix](06-api/PHASE-1-CONTRACT-TEST-MATRIX.md) now include operation-to-test traceability proposals in Draft PR #66 / Issue #65; these are not executable tests or implementation authorization.


- [Phase 1 Customer Notifications and SMS Architecture](04-architecture/PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md) — owner-authorized provider-neutral transactional SMS design, event catalogue, outbox/retry/security model and Persian provider-panel templates; implementation/procurement remain gated.
- [Admin Notifications & SMS UX Specification](02-ux/ADMIN-NOTIFICATIONS-SMS-UX-SPECIFICATION.md) — Settings controls, buttons, delivery history, test/retry/resend, pause/resume and accessibility requirements.

- [Data Lifecycle and Privacy Controls](07-security/DATA-LIFECYCLE-AND-PRIVACY-CONTROLS.md) — Phase 1 data inventory, classification, purpose/access boundaries, retention/deletion, legal-hold, backup/restore and privacy evidence gates.

- [Phase 1 Threat Model](07-security/PHASE-1-THREAT-MODEL.md) — preliminary STRIDE register for public intake, admin, media, SMS, shared hosting, CI and recovery risks; not runtime evidence.


- [Phase 1 Remaining Delivery Roadmap, Sprints and Acceptance](10-roadmap/PHASE-1-REMAINING-SPRINTS-AND-ACCEPTANCE-2026-12-29.md) — current sprint plan, dependencies, acceptance criteria, release blockers and progress-measurement rules.


- [Final Phase 1 Continuation Report — 2026-12-29](10-roadmap/FINAL-CONTINUATION-REPORT-2026-12-29.md) — weighted progress, exact PR/CI evidence, scope boundaries, release blockers and sprint handoff.
