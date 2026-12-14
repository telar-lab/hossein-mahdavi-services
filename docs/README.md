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
| `01-product` | PRD, requirements, sitemap, user flows, roadmap audit |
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

## Latest mainline audit

- [Mainline, PR and Governance Reconciliation — 2026-12-14](engineering/MAINLINE-DRIFT-RECONCILIATION-2026-12-14.md) — current live SHA/PR dependency map, unlinked main commits, route correction, design/contract/CI blockers and safe next actions.
- [Future-Phase Roadmap Audit — 2026-12-14](01-product/FUTURE-PHASE-ROADMAP-AUDIT-2026-12-14.md) — distinguishes Phase 1 UX stages 10.1–10.8 and admin UX roadmap from future domain concepts; records that a sequenced approved Phase 2+ plan was not found in the reviewed canonical records.
