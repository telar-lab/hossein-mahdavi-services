# Current Engineering Handoff — HM-SERVICE-001

**Live checkpoint:** 2026-12-24  
**Current main:** `a03d92bcb0641ef04a9918cb415603df199d483a`  
**Repository:** [telar-lab/hossein-mahdavi-services](https://github.com/telar-lab/hossein-mahdavi-services)  
**Central baseline:** Engineering System v1.0.0, immutable SHA `66d6cc02784a8145c165dcae26908dd74da2dedc`; central POL-20 v1.0.0 approved, local adoption pending PR #58.

> The dated 2026-12-12 handoff below is retained as history. Use this live checkpoint and the linked current PR/Issue evidence for present work.

## Current product state

- Phase 1 scope remains the Persian RTL public website, single-admin panel, service-request intake and content management. No Phase 2 CRM, dispatch, scheduling, accounting, inventory, ecommerce, messaging automation, mobile app or AI features are authorized.
- Main remains documentation-only; no application source is merged.
- PR #45 is Draft/open/unmerged (head `863a42e79ab88b879759bb9e8ba09314cf3de989`, base `7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe`, 4 commits behind current main). It contains Next.js source, package-lock, source tests and Web/Browser workflows.
- PR #48 is Draft/open/unmerged (head `92b0a9fe5dc2e72c7080ada5ae991b9e0e6a04bb`, base PR #45). G4 remains BLOCKED: Art Direction V2 is not the accepted visual handoff; no owner sign-off is recorded.
- PR #63 is Draft/open and stacked on PR #48. It routes Documentation, Web and Browser workflows to private runner labels. Exact head `61f8f20091df18829186f544322fc0a267c726a1`; Web #51615139151, Docs #51615139170 and Browser #51615139537 were queued at last check. No PASS yet.
- PR #61 merged to main at current SHA; exact-head Documentation Quality run #50778828916 passed on MSI WSL runner ID 21. This is documentation-only validation.
- PR #58 local POL-20 adoption remains open/unmerged at head `cf6423f6d2ca104be1386ac9ec787ff532cde9d4`; synchronized with current main but no exact-head workflow run returned.

## Current gates and dependencies

| Gate / issue | State | Required next evidence |
|---|---|---|
| Issue #35 / G4 design | BLOCKED | Complete three-direction comparison, full desktop/mobile compositions and states, asset audit, rendered visual/accessibility QA and owner acceptance |
| Issue #42 / backend contracts | OPEN / BLOCKING | Resolve client policy decisions and host evidence; freeze DB/API/security contracts and OpenAPI; no backend/migrations/auth/request persistence yet |
| Issue #36 / CI controls | IN PROGRESS | Inspect PR #63 queued exact-head jobs; verify Node/npm/Playwright/browser OS dependencies on the private runner |
| Issue #44 / frontend foundation | OPEN | PR #45 exact-head CI and branch synchronization; do not merge stale branches |
| PR #32 / #34 / #41 client content | OPEN / UNMERGED | Review assets, hours and primary phone approvals in dependency order; do not publish unmerged facts as canonical main content |
| DEP-018 / Production deployment | R3 BLOCKED | Prior audit recorded a Production-target deployment from feature branch SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a`; approval/configuration not verified. No pause/rollback/promotion/alias/domain/settings action without exact authorization |
| Hosting/domain/operations | OPEN | Verify purchased host plan, domain/DNS/SSL, Sanctum topology, backup/restore, monitoring, incident and support ownership |

## Current contract work

- PR #43 (head `acf63ae91afed299b08b7caea6aed92278a2b8c9`) remains Draft/open and is four commits behind current main. Child PR #53 (field contracts), #54 (query/index plan) and #56 (media/redirect coverage) are documentation-only and remain unmerged/unverified.
- PR #56 latest head `575b35cc98611b13f4a1f209fe731178b5458bd8` corrects stale media test wording and distinguishes admin staged content media from request attachments. No schema, endpoint, migration or executable test was created.
- Issue #42 remains open; owner/client decisions include status transition/reopen policy, preferred-time representation, tracking-reference disclosure, retention/deletion/anonymization, upload policy, recovery/incident ownership, host/runtime and Sanctum topology.

## CI and validation evidence

- Main Documentation Quality: PR #61 exact-head run #50778828916 PASS; no post-merge run was returned.
- PR #45 current head: Web #49017972479, Browser #49017972514, Docs #49017972486 failed before executable steps (`steps=null`).
- PR #48 current head: Web #49282362567, Browser #49282362508, Docs #49282362536 failed before executable steps (`steps=null`).
- PR #63 current head: Web #51615139151, Docs #51615139170, Browser #51615139537 queued; no test results.
- A missing runner step/log is NOT VERIFIED, not PASS and not evidence of application test failure.
- Current branch-protection settings could not be read (403); last recorded observation 2026-12-12 was `protected=false`. Do not claim required checks are enforced.

## Non-negotiable boundaries

- No material UI implementation before accepted G4 visual handoff.
- No Laravel/API/DB/migrations/Sanctum/request persistence/private uploads before Issue #42 gates close.
- No Staging/Production, DNS/domain, access, spending, customer messaging/publication, destructive data operation or change to Vercel Production target without exact human approval.
- Preserve Phase 1 scope and future extensibility; do not implement speculative future modules.

## Next safe actions

1. Inspect PR #63's exact-head Web/Browser/Docs jobs once the queued runs complete; fix runner host provisioning or workflow defects without skipping tests.
2. Keep the CI branch stacked on PR #48; no UI or release merge until G4 is accepted.
3. Continue technical contract reconciliation under Issue #42 and record owner/host decisions without inventing them.
4. Synchronize stale PR branches only with explicit merge commits and preserved ancestry.
5. Keep Project Status, Transfer Register, Control/Dependency Registers, Event Log and Notion synchronized after verified milestones.

---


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


## Live CI execution update — 2026-12-24 19:02 UTC

PR #63 remains Draft/open at exact head `61f8f20091df18829186f544322fc0a267c726a1`.
- Web Quality #51615139151 / job #159536894126: completed cancelled; no executable application-quality step is evidenced.
- Documentation Quality #51615139170 / job #159536894903: setup and checkout passed, Python setup was cancelled, and the validator steps were skipped.
- Browser Quality #51615139537 / job #159536895673: still in progress at the last observation; checkout and Node setup passed, while `npm ci` remained in progress. Browser installation and tests had not started.
- Browser job log retrieval returned BlobNotFound/404. No cause is inferred. No test PASS or application defect is claimed.

**Next action:** wait for the active Browser job to conclude; inspect exact steps/logs; then correct any evidenced runner/dependency issue and retry only justified cancelled jobs. Do not duplicate active jobs, change browser coverage, or weaken tests.


## PR #63 cancellation outcome — 2026-12-24 19:05 UTC

All three private-runner workflows on exact head `61f8f20091df18829186f544322fc0a267c726a1` are now completed/cancelled:
- Web Quality #51615139151 / job #159536894126: only setup exposed; log retrieval BlobNotFound/404; no application validation step evidenced.
- Documentation Quality #51615139170 / job #159536894903: checkout passed; Python 3.12.16 setup was cancelled at 17:58:03 UTC; documentation validator steps skipped.
- Browser Quality #51615139537 / job #159536895673: Node 22.24.0 setup passed; `npm ci` was cancelled at 19:03:40 UTC; Playwright/browser install, E2E/axe and screenshot steps skipped; no artifact produced.

No cancellation initiator or cause is exposed by the retrieved metadata/logs. Do not infer a code defect, dependency failure or runner failure. Exact-head application validation is NOT VERIFIED, not PASS. Do not auto-rerun until checking whether the cancellation was intentional and confirming the runner is ready.


## Public repository and current release/security status — 2026-12-24

- Repository visibility is Public. Public fork PRs must route to ephemeral GitHub-hosted runners; persistent self-hosted MSI must run only trusted same-repository events. Issue #68, PR #69 (main Docs) and PR #63 (Docs/Web/Browser) implement this routing; exact-head runs are queued/in progress, so control verification is pending.
- Main is `a03d92bcb0641ef04a9918cb415603df199d483a`, with no application source. Vercel's latest main Production-target build failed `missing_root_layout` and missing module imports. A previous READY Production-target deployment still exists from feature branch `feat/44-phase1-application-foundation`, SHA `69a95392e4fd07682d9f1ea4fb06a7ff6999724a`, alias includes `hossein-mahdavi-services.vercel.app`. SSO protection is enabled with `all_except_custom_domains`; public reachability is not verified. No Production/domain action is authorized.
- PR #63 code branch has a READY Preview deployment on exact SHA `f02612702000071fbbef6e96d90ebbc17d959702`; this is Preview, not Production.
- Main branch protection is absent (`protected=false`, rulesets empty). GitHub Free public repositories support branch protection/rulesets; the connected integration cannot administer them (403).
- PR #67 Docs exact-head validation passed, but this does not establish API/OpenAPI/runtime readiness. G4 and Issue #42 remain open.

## Prepared source corrections — 2026-12-24 19:18 UTC

Branch `fix/phase1-content-integrity-mobile-nav` (base PR #63 exact head `61f8f20091df18829186f544322fc0a267c726a1`; latest commit `22031f4a84299a9918534b4ec1d9a46c7c57b614`) contains non-visual corrections: About placeholder/no unapproved tagline; Home/Services limited to broad recorded service domains; mobile menu CSS aligned to the button markup with an explicit hidden-state rule; header CTA selector corrected; Services and inactive request sections labelled; Persian hero tracking normalized; regression assertions updated. Source-level harness: 25/25 assertions passed against fetched branch files; referenced logo/font/license assets exist. This is not `npm test`, build, browser, axe or rendered visual evidence. No PR was opened, CI was not triggered, and no merge/deployment occurred while PR #63 cancellation intent remains unknown. G4 and Issue #42 remain blocked.


## Superseding engineering checkpoint — 2026-12-24

- Repository is Public; fork-safe runner routing is tracked in Issue #68, PR #69 (main Docs) and PR #63 (Docs/Web/Browser).
- PR #70 exact head `e8a6e9d1604b82bd8d6dd99017f6cd6fde50fc3d` contains bounded content-integrity/accessibility fixes and has Web #51650873757, Browser #51650873787 and Docs #51650873735 queued. Preview `dpl_jVv4ymuTB5bAcLwHcoVuESueKBVx` READY.
- PR #63 exact head `f02612702000071fbbef6e96d90ebbc17d959702`; Browser #51649680864 at npm ci; Web #51649681004 and Docs #51649680933 queued.
- PR #67 Docs exact-head PASS #51649469872 is documentation-only. Issue #42 and G4 remain blocked.
- Vercel env inventory is empty with decryption disabled; public indexing remains off by default. Existing READY Production-target deployment from feature branch remains unresolved; current main Production-target deployment is ERROR. Public reachability not verified.
- Main branch protection absent; public GitHub Free supports it, but integration admin permission unavailable.
- Documentation-only branches trigger failed Vercel preview builds because main lacks app source. No Vercel settings changed.

## Current runner identity and CI handoff — 2026-12-24 19:30 UTC

- Do not refer to the Dama trusted same-repository runner as MSI: completed PR #69 run #51649693681 reports `telar-private-ci-dama`, Linux/X64. Its physical host is not proven by job logs.
- PR #63 exact head `1c92c8caae1ebb99846dce84cf4e790e68e179fa`: Browser #51652643904 hosted and installing browsers; Web #51652644175 and Docs #51652643974 queued on the repository-scoped runner.
- PR #70 exact head `9b24613c0f0c3dc62650834d61bf95c38cb56369`: Browser #51652833514 hosted/in progress; Web #51652833457 and Docs #51652833446 queued.
- PR #69 exact head `f4bfca8910f80cd43cd239d29d78eba61601174a`: Docs run #51649693681 passed on `telar-private-ci-dama`.
- Browser is always hosted; Web/Docs trusted same-repo use the repo-scoped runner; public forks use hosted.
- No host/runner permission changes. Main security fix remains unmerged; owner approval required because main merge may trigger a Vercel Production-target build.

## Handoff checkpoint — 2026-12-24 19:47 UTC

Start from live GitHub, not older status notes. Inventory: 47 branches, 23 open PRs, 11 open Issues. Main SHA `a03d92bcb0641ef04a9918cb415603df199d483a`, public and unprotected (`protected=false`, no rulesets).

Current development chain: PR #45 → #48 → #63 → #70. PR #70 head `fd17ddde56afa591fe60d9cf8f09f357490c1e1c`; compare is 5 ahead / 1 behind PR #63 after parent commit `481ddcf`. Do not merge until current merge-ref checks pass and branch relation is reconciled.

PR #70 Web run #51654972658 on prior head: npm audit 0 vulnerabilities; npm test 39/39; lint failed due synchronous state reset in a pathname effect. Fixed with `popstate` listener in `fd17ddd`. Current Web #51655247680 queued; Browser #51655247671 in progress; Docs #51655247690 pending. Earlier axe runs found low-contrast labels on About and Home; light labels corrected to `#586b79`, dark-section labels preserved. No axe rule disabled.

PR #63 head `481ddcf`: Browser #51655070231 in progress; Web #51655070178 and Docs #51655070252 queued. Same-repository Web/Docs use self-hosted; fork jobs hosted; Browser hosted. Actual runner identity from PR #69 is `telar-private-ci-dama`, Linux/X64; physical host not established.

PR #64 previous Docs run #51653134485 passed. This evidence commit requires a new Docs run. PR #69 remains Draft; Issue #68 unresolved until fork routing is safely integrated and tested. Issue #33 main protection absent. Issue #42 and G4 remain blockers. Vercel daily free deployment cap reached; avoid repeated previews. No Production or irreversible changes.


## Handoff — parent branch validation complete (2026-12-24 20:00 UTC)

PR #70 was merged into PR #63 feature branch only via `cbbc419dc801c7a9dbbc760ea0f114b8eef6ae22`. PR #63 current exact head is that merge commit and all checks passed: Web #51657134948 (audit, 39 tests, lint, typecheck, build); Browser #51657134888 (20 passed, 4 skipped, all public-route axe checks and artifact upload); Docs #51657135009 (validator and repo docs). PR #63 remains Draft, 21 commits ahead / 0 behind PR #48. Do not merge to main; G4 and Issue #42 remain blocked.

Inventory after child merge: 47 branches; 44 PRs (22 open, 22 closed, 21 merged); 26 Issues (11 open). PR #62 Docs retry passed; PR #64 previous Docs run passed and this evidence update needs a new check. Main is unprotected; PR #69 remains Draft and main's fork runner exposure remains open. Do not accept public-fork PRs on main until safely secured. Vercel daily free deployment cap reached. No Production or irreversible action.
