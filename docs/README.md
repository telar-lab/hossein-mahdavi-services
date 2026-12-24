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


## Company-wide agent operating standard
All contributors and assistants must follow [POL-20 — Agent Operating, Documentation-First and API Efficiency](https://github.com/telar-lab/engineering-system/blob/main/docs/31-agent-operating-and-api-efficiency.md) and the [agent-operating-protocol Skill](https://github.com/telar-lab/engineering-system/blob/main/skills/agent-operating-protocol/SKILL.md). Central adoption is tracked by [engineering-system PR #41](https://github.com/telar-lab/engineering-system/pull/41). Local adoption is proposed in [PR #58](https://github.com/telar-lab/hossein-mahdavi-services/pull/58), now synchronized with current main at merge commit `8be154abf8644bc616676efc5666f6a08cde0e3e`; exact-head CI and merge remain pending. Conformance remains PARTIAL until adoption is merged and controls are independently verified.
