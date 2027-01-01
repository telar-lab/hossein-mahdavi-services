# GitHub Usage and CI Budget Record — HM-SERVICE-001

- Project: Dama Gostar Service Platform
- Repository: telar-lab/hossein-mahdavi-services
- Central standard: [POL-19 — GitHub Usage and CI Budget Control](https://github.com/telar-lab/engineering-system/blob/main/docs/30-github-usage-and-ci-cost-control.md)
- Central standard version: POL-19 v1.1.0; effective 2026-12-16; GitHub-hosted standard runners are exclusive under GHU-11.
- Central reference commit: `ca739da3de1b0d6511ea3a7702ba88357a8af22f`; Documentation Quality #53159867882 PASS.
- Adoption owner: Company Engineering System Owner / Project Technical Authority
- Last review: 2027-01-01
- Next review: 2027-02-01

## Workflow inventory

| Workflow | Trigger | Scope | Classification | Runner |
|---|---|---|---|---|
| `.github/workflows/docs-quality.yml` | `pull_request` + `push` to `main` | Markdown, scripts, tests and workflow file | Documentation validation | `ubuntu-24.04` (GitHub-hosted) |

## Rule compliance

- [x] GHU-01: Explicit pull_request paths and main push branches/paths.
- [x] GHU-02: Not applicable; pull_request has narrow paths and is not an unfiltered required gate.
- [x] GHU-03: No duplicate push to working branches; pull_request covers PR changes.
- [x] GHU-04: Documentation workflow validates docs only; no application build/test/deploy.
- [x] GHU-05: No deployment or heavy integration workflow exists in this repository baseline.
- [x] GHU-06: Concurrency group and cancel-in-progress are configured.
- [x] GHU-07: Documentation job timeout is five minutes.
- [x] GHU-08: contents:read; third-party actions pinned to full commit SHA.
- [x] GHU-09: No schedule or temporary workflow.
- [x] GHU-10: Exact-head GitHub Actions is the authoritative evidence.
- [x] GHU-11: GitHub-hosted ubuntu-24.04 only; self-hosted/custom/workstation runners prohibited.
- [x] GHU-12: No test, audit, scan or gate was weakened.
- [x] GHU-13: No local machine, self-hosted runner, external CI or local service dependency.

## Budget check

- Actions minutes / included allowance: NOT VERIFIED — no live Billing usage source was available in this audit.
- Top workflows: Documentation Quality only.
- Documentation-only runs: exact run IDs are recorded in GitHub Actions.
- Failed-before-start runs: prior self-hosted queue #53159728984 had runner_id=0 and remained queued; it is superseded by this migration.
- Storage usage: NOT VERIFIED.

## Correction history

On 2027-01-01, audit found that the existing Documentation Quality workflow still requested `self-hosted`, `linux-ci`, and `hossein-mahdavi-services` labels, despite project AGENTS.md, Issue #76 and central POL-19 GHU-11 requiring GitHub-hosted standard runners only. Exact PR #120 documentation check #53159728984 was queued with runner_id=0. This record and PR #121 correct the mismatch without changing validation steps.

## Outcome

- Status: IN REVIEW — becomes COMPLIANT after PR #121 merge and exact-head GitHub-hosted validation.
- Evidence: Issue #36; PR #121; workflow run to be recorded after validation.
- No paid plan, paid runner, repository visibility change or self-hosted exception is authorized.
