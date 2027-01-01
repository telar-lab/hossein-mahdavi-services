# Current Operational Snapshot — 2027-01-01

> This snapshot supersedes the older dated handoff below for current execution status. Refresh GitHub before any action.

- Repository: `telar-lab/hossein-mahdavi-services`; current main HEAD: `a03d92bcb0641ef04a9918cb415603df199d483a`.
- Phase 1 delivery remains active and quality-first; Issue #76 explicitly withdraws the previous seven-day target and defines no fixed Production date.
- Open coordination Issues: #42 runtime/privacy/security/hosting gates; #76 delivery roadmap; #94 local-first public/admin frontend sprint; #105 requirements-to-implementation evidence matrix; #108 content publication governance.
- PR #110 (Admin request list/detail/history) current head `54679100003e7db00b96a32b145d2e205eff5d48`: Documentation Quality #53158933209 PASS; Web Quality #53158933190 PASS; Browser Quality #53158933137 was IN PROGRESS at last verification.
- PR #119 (atomic slug redirects) current head `c83954e9e4bc45b9829fb70be3427ba5fa925f94`: Documentation Quality #53158892277 PASS; Backend Quality #53158892013 FAIL. Do not accept or merge until failure is understood, fixed and exact-head checks rerun; its redirect lifecycle must be reconciled with current PR #113 dependency.
- PRs #113–#115 implement revision-bound technical/editorial article approval controls; the eight educational articles remain non-public and CMS activation is not authorized. PR #86 is a backend foundation candidate, not proof of live Laravel integration.
- Issue #42 remains open. Hosting plan/runtime, database/API/privacy/security contracts and operational readiness must be closed before Staging release gates.
- Company standard: [POL-21 v1.0.0](https://github.com/telar-lab/engineering-system/blob/main/docs/34-project-operations-management.md). Company Portfolio record: https://app.notion.com/p/448b73a448ec8131b7a4fa4e6abf6485.
- GitHub Project execution board: NOT CREATED / NOT VERIFIED; central adoption tracker: https://github.com/telar-lab/engineering-system/issues/58.
- Notion Portfolio is management summary only; GitHub Issues/PRs remain canonical execution records. Do not create duplicate tasks.
- No Staging acceptance, Production readiness, fixed release date, client acceptance or new scope is inferred by this snapshot.

---

# Current Engineering Handoff — HM-SERVICE-001

Project: Dama Gostar Service Platform
Repository: https://github.com/telar-lab/hossein-mahdavi-services
Default branch: main
Main SHA at handoff update: 2ef150310348c7b585989d79f9edb0cfd68868ef
Current working branch: docs/engineering-system-adoption-hm-service-001
Central approved baseline: v1.0.0 — 66d6cc02784a8145c165dcae26908dd74da2dedc (Approved baseline — untagged)
Handoff date: 2026-12-12
Prepared by: Engineering reviewer

## Current approved scope and lifecycle gate

Phase 1 is the Dama Gostar public service website, single-admin panel, service-request intake and content management. Explicit exclusions are in PROJECT_RULES.md and docs/project-profile.md.

Lifecycle: G4 Build has started only for the public frontend foundation on Draft PR #45. Project-local Engineering System adoption records were merged through PR #46; conformance remains PARTIAL. Backend/API/database/auth implementation remains blocked by Issue #42 / PR #43 and the design/UX work in Issue #35 / PR #38. No Staging or Production action is authorized by this handoff.

## Current Issues / PRs / ADRs and dependency order

| Item | State | Next condition |
|---|---|---|
| PR #37 / ADR-0001 | Merged | Architecture and documentation CI baseline available on main |
| Issue #36 | Open | Documentation CI is now active; assess remaining enforcement/app-layer criteria and keep branch-protection gap in #33 |
| Issue #33 | Open | Main branch protection remains disabled; manual gate only |
| PR #32 | Open | Brand asset originals and approved usage recorded; review exact head before merge |
| PR #34 | Open | Confirmed business hours and asset-use approval; review before merge |
| PR #41 | Open, stacked on #34 | Primary phone approval; merge only after #34 |
| Issue #35 / PR #38 | Open | Complete UX/design audit; palette/font/contrast remain provisional |
| Issue #42 / PR #43 | Open / Draft | Resolve database/API/privacy/security contract decisions; no backend build before completion |
| Issue #39 / PR #40 | Open | Reconcile implementation backlog and status after dependencies |
| Issue #44 / PR #45 | Open / Draft | Frontend foundation; exact-head Web Quality run #48950483920 passed; lockfile and browser QA remain outstanding |

## Checks actually run

| Check | Exact SHA | Environment | Result | Evidence |
|---|---|---|---|---|
| Documentation quality | 801d4fe87345cf8c6966e64db3c01c8072e3dd01 | GitHub Actions | PASS | Run #48833900582 |
| Post-merge documentation quality | 1220bf834439c275330ee4f72526fd88bbd9048a | GitHub Actions | PASS | Run #48964568665 |
| Web Quality | 4676b33f0aabbeacb82118ca68beee6a45ae6b87 | GitHub Actions / PR #45 | PASS | Run #48950483920 |
| Browser / responsive / keyboard / screen-reader QA | N/A | Not run | NOT RUN | No evidence supplied |

## Risks, blockers and decisions

See docs/engineering/dependencies.md and docs/engineering/control-register.md. Key blockers: client approval authority, unresolved DB/API/privacy/security decisions, UX audit, missing deterministic lockfile, hosting plan, branch protection, operations readiness.

## Known limitations

- Project-local adoption documents are merged through PR #46; conformance remains PARTIAL and controls are not all verified.
- GitHub main.protected=false; manual PR/review/CI process is not platform enforcement.
- Documentation CI does not validate application behavior.
- Web Quality is currently on unmerged PR #45 only; no frontend CI workflow is on main yet.
- No backend source, migrations, Staging or Production environment is evidenced.
- No Production release, data migration, DNS change, purchase, access change or external customer communication is authorized.

## Next safe action

1. Complete the independent baseline audit follow-up and keep the control register current.
2. PR #45 has an updated CI status; add package-lock.json, switch to npm ci, and rerun exact-head Web Quality before accepting the frontend foundation.
3. Continue the design audit and contract decisions in #35/#42, with client-dependent choices explicitly pending until authorized.
4. Reconcile client content PRs #32/#34/#41 in dependency order after exact-head validation.
5. Refresh the Project Status, Document Transfer Register and handoff after those dependency PRs merge.

Separate human approval remains required for Production, DNS, spend, access/secrets, destructive data operations, client communications and contract/policy decisions reserved to the client.


## CI runner policy correction — 2027-01-01

- Central POL-19 v1.1.0 / GHU-11 requires GitHub-hosted standard runners only.
- Dama's former Documentation Quality run #53159728984 was queued with runner_id=0 on the old self-hosted labels. It is NOT VERIFIED and must not be treated as a check result.
- Corrective PR #121 merged to main at `3a8a08e9607aecaf4f9dddcae3457be5d4bfd141`; `.github/workflows/docs-quality.yml` now uses `ubuntu-24.04` while preserving all validation steps. Exact PR #121 head run #53160456013 passed: four unit tests and docs validator.
- Project-local CI inventory: [docs/engineering/github-usage.md](../engineering/github-usage.md).
- This POL-21 adoption PR must be validated again on its exact new head using the updated GitHub-hosted workflow; the old queued run is not evidence.
