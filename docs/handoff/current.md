## Live repository checkpoint — 2026-12-24

- Current `main` head: `a03d92bcb0641ef04a9918cb415603df199d483a` (PR #61 squash merge).
- Documentation quality now runs on the private repository-scoped runner labels `self-hosted`, `linux-ci`, `hossein-mahdavi-services`; PR #61 exact-head run #50778828916 passed on MSI WSL runner ID 21.
- PR #61's separate Vercel status failure was caused by Vercel team-membership/deployment access and is not a Documentation quality failure. No Vercel settings or deployments were changed.
- PR #58 is synchronized with current main through merge commit `8be154abf8644bc616676efc5666f6a08cde0e3e`; POL-20 local adoption remains pending exact-head Documentation quality validation and merge.
- Branch protection remains unverified/inaccessible through the connected GitHub integration; retain manual PR/review/CI controls. No platform enforcement claim.
- Main still has no application source tree; frontend source remains in Draft PR #45 and stacked PR #48. Issue #42 continues to block backend/API/DB/auth implementation; G4 design acceptance remains blocked.

# Current Engineering Handoff — HM-SERVICE-001

## POL-20 adoption update — 2026-12-18

- Central policy and mandatory Skill: [POL-20](https://github.com/telar-lab/engineering-system/blob/main/docs/31-agent-operating-and-api-efficiency.md) and [agent-operating-protocol](https://github.com/telar-lab/engineering-system/blob/main/skills/agent-operating-protocol/SKILL.md).
- Local adoption branch: `docs/adopt-pol-20-agent-protocol`; [PR #58](https://github.com/telar-lab/hossein-mahdavi-services/pull/58) is open and awaiting review/merge. This is not yet merged or verified as adopted.
- Root `AGENTS.md` now requires documentation-first startup, no-repeat questions, autonomous safe in-scope execution, concise reporting and API/token efficiency. The docs index points to the central standard.
- Existing client approval, security, architecture, Staging/Production and quality gates remain unchanged.
- Conformance remains PARTIAL until local PR merge and independent evidence review.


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
