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


## Current handoff addendum — 2026-12-25

**This addendum supersedes earlier runner-routing statements above where they conflict.**

- Repository is intentionally public during the current development period to use standard GitHub-hosted Actions runners.
- All workflows in this project must use GitHub-hosted runners while the repository is public. Do not route trusted same-repository jobs to MSI, Mac, UTM, WSL or any other self-hosted runner.
- Mac/MSI runner construction and qualification is a separate workstream and is not part of Dama Gostar development.
- Issue #68 now records this policy. Draft PR #71 (`ci/71-public-github-hosted-runners`) changes the main Documentation Quality workflow to `ubuntu-24.04` and adds static regression tests. Final exact-head Documentation Quality #51704502960 passed on `9e123820df8460398841b4e0f37f470b0e4b7af1`; the PR is not merged.
- Until PR #71 is integrated, main still contains the old self-hosted workflow configuration. Do not run untrusted public-fork PRs against that base workflow.
- A future repository visibility change must not automatically switch runner type. Require a separate security review and explicit approval first.
- No runner host, registration, permissions, secrets, branch protection, DNS, deployment or Production changes were performed.

**Next action:** complete the independent diff/security review and resolve the main-merge/Vercel Production-target boundary for PR #71; then continue project design/API/DB readiness in dependency order. Do not treat this CI policy change as evidence that application code or backend is implemented.


## Application branch quality snapshot — 2026-12-25

- PR #63 current head `9d053ddd99a6ffaf4d9735cf9394b6106a18650c` includes the PR #70 content-integrity/accessibility corrections and all three CI workflows on GitHub-hosted Ubuntu 24.04. Exact-head checks: Web #51703951741 SUCCESS (39/39 source tests, npm audit 0 vulnerabilities, ESLint, TypeScript, Next.js build); Browser #51703951857 SUCCESS (20 passed, 4 intentional skips, Chromium axe WCAG 2.2 AA checks, artifact #17816506143); Docs #51703951715 SUCCESS (documentation validator and hosted-only runner policy regression tests).
- This is feature-branch evidence, not merged application source. PR #63 remains Draft and stacked on PR #48. G4 visual direction, manual screen-reader/zoom/visual review and owner sign-off remain open.
- PR #71 changes main's Documentation Quality runner to GitHub-hosted Ubuntu 24.04. Exact-head run #51703782658 passed on `cc08ade59fedcb580dabc76f217b11dcd0000262` (6 Python tests and docs validation). PR #71 remains Draft/unmerged because main integration may trigger the connected Vercel Production-target build.
- PR #69 was closed without merge as superseded. Main still has the old self-hosted workflow until PR #71 is integrated; no untrusted fork PRs should be run against current main.
- No Mac/MSI/UTM/WSL runner work, host/permission/secret change, Vercel setting, DNS, Production, billing or branch-protection change was made.


## Final PR #71 exact-head validation — 2026-12-25

PR #71 final head `2d30f3c138376fd42fa16116865ddba499299c9b` passed Documentation Quality #51704406051 on GitHub-hosted Ubuntu 24.04. Token permissions were `contents: read`; all 6 Python tests passed and the repository documentation validator passed (required files, UTF-8 and local links). The run also emitted a non-blocking Node.js 20 deprecation warning from the pinned checkout/setup-python actions. PR #71 remains Draft/unmerged; no main merge, Vercel/Production, DNS or settings change was performed.
