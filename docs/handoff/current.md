# Current Operational Snapshot — 2027-01-01

> This snapshot supersedes older dated handoff notes for current execution. Refresh live GitHub state before any action.

- Repository: `telar-lab/hossein-mahdavi-services`; main HEAD after CI correction PR #121: `3a8a08e9607aecaf4f9dddcae3457be5d4bfd141`.
- Phase 1 delivery remains active and quality-first. Issue #76 defines no fixed Production date.
- Open coordination Issues: #42 runtime/privacy/security/hosting gates; #76 delivery roadmap; #94 frontend sprint; #105 requirements-to-evidence matrix; #108 content publication governance.
- PR #110 head `54679100003e7db00b96a32b145d2e205eff5d48`: Docs and Web Quality PASS; Browser Quality was IN PROGRESS at last verification.
- PR #119 head `c83954e9e4bc45b9829fb70be3427ba5fa925f94`: Docs Quality PASS; Backend Quality FAIL. Do not accept until failure is understood and exact-head CI rerun succeeds.
- Central POL-19 v1.1.0 / GHU-11 requires GitHub-hosted standard runners only. PR #121 merged at `3a8a08e9607aecaf4f9dddcae3457be5d4bfd141`; Documentation Quality #53160456013 passed on `ubuntu-24.04`. Local record: [GitHub Usage and CI Budget](../engineering/github-usage.md).
- Old PR #120 Docs Quality run #53159728984 was queued on a prohibited self-hosted runner with runner_id=0; it is NOT evidence. The adoption changes are being rebased in a fresh branch against current main to obtain a valid GitHub-hosted run.
- Company POL-21 v1.0.0 is effective. Company Portfolio record: https://app.notion.com/p/448b73a448ec8131b7a4fa4e6abf6485.
- GitHub Project execution board remains NOT CREATED / NOT VERIFIED; central adoption tracker: https://github.com/telar-lab/engineering-system/issues/58.
- No Staging acceptance, Production readiness, fixed release date, client acceptance or new scope is inferred.

---

# Current CI and Governance Snapshot — 2027-01-01

> This snapshot supersedes older CI routing notes below. Verify live GitHub state before any CI or release action.

- Repository: `telar-lab/hossein-mahdavi-services`; main HEAD at audit: `a03d92bcb0641ef04a9918cb415603df199d483a`.
- Project policy and AGENTS.md require GitHub-hosted standard runners only under central POL-19 v1.1.0 / GHU-11.
- Audit found `.github/workflows/docs-quality.yml` still configured with `self-hosted`, `linux-ci`, `hossein-mahdavi-services`; this contradicts policy.
- Documentation Quality run #53159728984 for PR #120 remained QUEUED with runner_id=0; it is not a test result and provides no validation evidence.
- Correction is proposed in PR #121: change only the runner to `ubuntu-24.04`; keep triggers, permissions, timeout, pinned actions and validation steps intact.
- Project-local usage record: [docs/engineering/github-usage.md](../engineering/github-usage.md).
- Issue #36 tracks the CI baseline; no paid plan, paid runner, local/self-hosted runner or visibility change is authorized.
- PR #120 (POL-21 adoption) remains separate and must receive a fresh exact-head Documentation Quality run after the runner correction lands.
- No Staging/Production, host, DNS, client, billing or permission change is part of this correction.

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


## ACDP-01 — Continuous development checkpoint

The project follows [ACDP-01](https://github.com/telar-lab/engineering-system/blob/main/docs/35-autonomous-continuous-development.md) under [POL-20 v1.1.0](https://github.com/telar-lab/engineering-system/blob/main/docs/31-agent-operating-and-api-efficiency.md). Local adoption merged via [PR #123](https://github.com/telar-lab/hossein-mahdavi-services/pull/123) at `69f6ad99eab9cff51542949d2a88eb9dc8f59f13`; exact-head Documentation Quality #53161040864 and post-merge #53161222662 both PASS. This does not declare overall project conformance or Production readiness.

- Reconcile current GitHub state before resuming; dated snapshots are not live truth.
- After each completed or triaged item, select the next Ready/unblocked item in the approved queue. Do not stop after one Issue/PR/Sprint or wait for repeated “continue” instructions.
- Continue independent work when another item is blocked; do not bypass dependencies or acceptance criteria.
- At a real session limit, write a portable exact-SHA checkpoint with active work, completed evidence, prioritized queue, blockers, approvals and next safe action.
- This is session-bounded execution, not background or infinite execution. Existing client, Staging and Production approval boundaries remain unchanged.
