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

## Current engineering state — 2026-12-24

- [Project Status](00-project-overview/PROJECT-STATUS.md) and [Current Engineering Handoff](handoff/current.md) carry the live branch/CI/gate checkpoint; historical snapshots are explicitly labelled.
- [Project Engineering Profile](project-profile.md) and [Dependency and Blocker Register](engineering/dependencies.md) record current source, CI, client, host and R3 Production blockers.
- Local POL-20 adoption is proposed in [PR #58](https://github.com/telar-lab/hossein-mahdavi-services/pull/58), open/unmerged and not exact-head validated. Central POL-20 is approved; local adoption is not yet claimed.
- Main SHA: `a03d92bcb0641ef04a9918cb415603df199d483a`; PR #61 merged Documentation Quality routing to the private runner. PR #63 is testing application workflows on the same runner; exact-head runs remain queued at the latest checkpoint.
