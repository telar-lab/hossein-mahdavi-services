# Project Control Register — HM-SERVICE-001

Repository: telar-lab/hossein-mahdavi-services
Profile: docs/project-profile.md
Central baseline: v1.0.0 — 66d6cc02784a8145c165dcae26908dd74da2dedc (Approved baseline — untagged)
Register version: 1.0.0
Assessment date: 2026-12-24
Overall result: PARTIAL — initial baseline; project execution evidence remains incomplete.

Status meanings: Not Assessed; Planned; Implemented; Verified; Exception. Implemented is not Verified. A document is not a technical enforcement control.

| Control ID | Requirement / application | Applicability | Status | Enforcement | Evidence / finding |
|---|---|---|---|---|---|
| GOV-01 | Project identity, scope, owners and source of truth | Applicable | Implemented | Manual | Project Profile and repo identity; client approver / technical owner still UNKNOWN |
| GOV-02 | Risk classification per change | Applicable | Planned | Manual | Baseline R2 recorded; current Issues/PRs need per-change risk labels |
| GOV-03 | Exact approval for R3 actions | Applicable | Implemented | Manual | AGENTS and project rules require explicit Production authorization; no R3 operation performed |
| GOV-04 | Time-bounded risk exceptions | Applicable | Not Assessed | Manual | No approved exception register/evidence yet |
| GOV-05 | Immutable central standard reference | Applicable | Implemented | Manual | Profile pins v1.0.0 SHA 66d6cc...; adoption PR evidence pending merge |
| GOV-06 | Capability profile and exclusions | Applicable | Implemented | Manual | Profile records corporate website, request intake, admin; ecommerce/AI/SaaS excluded |
| GOV-07 | Requirement-to-Issue/PR/SHA/check traceability | Applicable | Implemented | Manual | Issues #35/#36/#39/#42/#44 and PR #37/#38/#40/#43/#45 exist; end-to-end traceability incomplete |
| GOV-08 | Independent baseline / periodic conformance audit | Applicable | Planned | Manual | This is initial baseline review; independent follow-up audit not yet completed |
| GOV-09 | POL-20 local agent-operating protocol adoption | Applicable | Planned | Manual | Central POL-20 v1.0.0 and `agent-operating-protocol` Skill are approved; local project adoption is proposed in open PR #58 head `cf6423f6d2ca104be1386ac9ec787ff532cde9d4`; no exact-head workflow run returned; do not claim local adoption until merged and verified |
| DATA-01 | Data inventory, classification, ownership and lifecycle | Applicable | Planned | Manual | Request data fields documented; retention/deletion and exact data-owner duties pending |
| ARC-01 | Stable architecture decisions in ADR | Applicable | Verified | Repository / PR | ADR-0001 merged in PR #37; main SHA 1220bf...; exact-head docs CI run #48833900582 passed |
| ARC-02 | R2/R3 design and failure review | Applicable | Planned | Manual | Contract register PR #43 open; threat, failure, recovery and privacy decisions incomplete |
| DEV-01 | Issue → branch → PR for material changes | Applicable | Implemented | Manual | Current material changes use PRs; branch protection remains disabled |
| DEV-02 | Independent review proportionate to risk | Applicable | Planned | Manual | No independent human reviewer requirement enforced; review evidence to be recorded per PR |
| DEV-03 | Exact-SHA CI | Applicable | Verified (limited scope) | CI | Docs run #48833900582 on PR #37 exact head; post-merge #48964568665. Web Quality run #48950483920 on PR #45 exact head. PR #61 merged to main at `a03d92bcb0641ef04a9918cb415603df199d483a`; exact-head Documentation Quality run #50778828916 passed on MSI WSL runner ID 21. This verifies docs CI only; PR #63 application workflows remain queued. No backend CI yet |
| DEV-04 | Secret and restricted-data handling | Applicable | Implemented | Manual | AGENTS / security docs prohibit committing secrets and private customer data; automated secret scan not evidenced |
| DEV-05 | Dependency audit and patching | Applicable | Not Assessed | CI / Unknown | PR #45 now contains package-lock.json and uses npm ci; npm audit is defined in Web Quality but current exact-head run failed before steps, so no current audit result is evidenced |
| QA-01 | Acceptance criteria and test plan | Applicable | Implemented | Manual | Issue #44 and PR #45 contain scope and acceptance; coverage remains limited |
| QA-02 | Critical regression coverage | Applicable | Implemented (limited) | CI | PR #45 contains source-level Node tests; not merged. Current exact-head runs have no executable steps; PR #63 attempts full Web/Browser/Docs validation on private runner |
| QA-03 | PASS / FAIL / BLOCKED / NOT RUN reported distinctly | Applicable | Implemented | Manual / CI | PR #45 body records failed, cancelled and successful runs; stale pending wording requires correction |
| QA-04 | Measurable NFRs and acceptance evidence | Applicable | Planned | Manual | UX/performance/accessibility criteria exist; rendered evidence not yet captured |
| SEC-01 | Data classification and access owner | Applicable | Planned | Manual | Personal request data and admin data identified; named owner and lifecycle policy pending |
| SEC-02 | Least privilege, MFA and access review | Applicable | Planned | Manual | Admin auth not implemented; no access review evidence |
| SEC-03 | Threat review for R2/R3 | Applicable | Planned | Manual | Security contract and threat review remain open under #42/#43 |
| SEC-04 | Vulnerability ownership and severity evidence | Applicable | Not Assessed | Manual | No security issue/triage evidence sampled |
| OPS-01 | Release tied to exact SHA/artifact | Applicable | Planned | Manual | No release/deployment evidence |
| OPS-02 | Backup and restore tested | Applicable | Planned | Absent | No live database or restore evidence |
| OPS-03 | Health, logs, alerts and runbook | Applicable | Planned | Absent | No Staging/Production operations evidence |
| OPS-04 | Incident timeline and postmortem process | Applicable | Planned | Manual | Incident owner, escalation path and postmortem process not yet established |
| OPS-05 | Operational readiness before release | Applicable | Planned | Manual | Hosting, backup, monitoring and support ownership unresolved |
| DOC-01 | Current context and handoff | Applicable | Implemented | Manual | Project handoff is present but dated snapshot is being refreshed in PR #64 |
| DOC-02 | Runbook owner and review date | Applicable | Planned | Manual | Operations runbook and named system owner pending |
| UX-01 | User roles, jobs and critical journeys | Applicable | Implemented | Manual | PRD / user-flow and UX documents exist; independent audit pending |
| UX-02 | IA, navigation and terminology | Applicable | Implemented | Manual | Sitemap and UX specifications exist; audit tracked by #35 |
| UX-03 | Form and record semantics | Applicable | Implemented | Manual | Form fields documented; DB/API status and preferred-contact semantics unresolved |
| UX-04 | Design tokens and reusable components | Applicable | Implemented (provisional) | Manual | Design System and Art Direction V2 are proposals; G4 blocked pending complete direction, responsive compositions, rendered QA and owner acceptance |
| UX-05 | Responsive behavior verified | Applicable | Planned | Manual | Public UX implementation is in PR #48; exact-head Browser run failed before steps; PR #63 browser run queued; responsive QA not verified |
| UX-06 | Accessibility baseline verified | Applicable | Planned | Manual | Source contains accessibility foundations and tests, but exact-head Browser QA and manual keyboard/screen-reader/contrast review remain unverified |
| UX-07 | Empty/loading/error/success/permission states | Applicable | Implemented (limited) | App / Tests | PR #45 has explicit empty states and disabled request submission; comprehensive state matrix pending |
| UX-08 | Design-to-code and visual regression review | Applicable | Not Assessed | Manual / CI | No accepted rendered visual QA/owner sign-off; PR #63 browser/screenshot workflow queued |
| UX-09 | Critical UX defects resolved or approved exception | Applicable | Not Assessed | Manual | Issue #35 remains open; G4 design handoff is blocked |
| UX-10 | Design source/version/handoff owner | Applicable | Planned | Manual | Figma/MagicPath explorations exist; no accepted visual source/handoff is recorded |
| DEL-01 | Scope and acceptance/change control | Applicable | Implemented | Manual | Project rules, charter, Issue #44 and backlog Issue #39; signed agreement still governs |
| DEL-02 | Customer handover and exit | Applicable | Planned | Manual | Handover/acceptance artifacts not yet evidenced |
| AI-01 | Agent scope, tool permissions and approval boundaries | Not Applicable to Phase 1 | Not Assessed | N/A | AI/agent capabilities are explicitly excluded from Phase 1; reassess only after approved scope change |
| AI-02 | AI evaluation, cost and latency controls | Not Applicable to Phase 1 | Not Assessed | N/A | No AI provider or AI feature is in the approved Phase 1 scope |
| AI-03 | Agent autonomy and human approval verification | Not Applicable to Phase 1 | Not Assessed | N/A | No autonomous agent or agent tool use is in the approved Phase 1 scope |

## Summary

- Controls recorded: 47 (44 Applicable; 3 Not Applicable to Phase 1)
- Verified: 2 (ARC-01 and DEV-03 within explicitly limited scope)
- Implemented but not fully verified: governance, UX and delivery controls as listed
- Planned / Not Assessed: material data, security, operations, design and release controls remain open
- Approved exceptions: none recorded
- Critical / High findings: no critical/high technical finding asserted by this documentation-only baseline; unresolved R2 data/security/hosting dependencies remain material blockers
- Overall audit outcome: PARTIAL

## Important limitations

1. This is a documentation and repository-metadata baseline, not a source-code, penetration, browser, runtime, hosting or Production audit.
2. DEV-03 does not mean all application layers have CI. Documentation CI is on main; Web Quality exists and passed only on the unmerged PR #45 head.
3. Last recorded main protection observation was `protected=false` on 2026-12-12; current branch-protection endpoint returned 403 to the connected integration. Current enforcement is NOT VERIFIED; manual review/merge controls remain the safe assumption.
4. Do not mark planned controls Verified without current exact evidence.
5. PR #61 merged the self-hosted Documentation Quality routing to main; exact-head run #50778828916 passed on MSI WSL. PR #63 is testing Web/Browser/Docs on the same runner; all three jobs were queued at last check. Mac UTM runner parity remains unverified.


## Exact-head CI evidence correction — 2026-12-24 19:02 UTC

- **DEV-03 / QA-02 / QA-03:** Application-level exact-head validation is still NOT VERIFIED. PR #63 Web Quality #51615139151 was cancelled before executable application steps; Documentation Quality #51615139170 did not reach its validator; Browser Quality #51615139537 had only reached `npm ci` and had not started Playwright/axe when last inspected. Do not promote these controls to Verified for application code.
- **DEV-05:** No current npm audit result is evidenced for the PR #63 application head.
- **UX-05 / UX-08 / UX-09:** No new responsive, rendered visual or accessibility acceptance evidence is produced by these incomplete runs; G4 remains blocked.
- Browser log retrieval returned BlobNotFound/404; root cause remains unknown. Preserve the full browser matrix and investigate from final step evidence rather than weakening checks.


## PR #63 final run outcome — 2026-12-24 19:05 UTC

- **DEV-03 / QA-02 / QA-03:** Application-level exact-head validation remains NOT VERIFIED. Web, Documentation and Browser runs #51615139151, #51615139170 and #51615139537 all completed as cancelled. Web exposed no executable app steps; Docs validator was skipped after Python setup cancellation; Browser `npm ci` was cancelled before Playwright/browser installation or tests.
- **DEV-05:** No npm audit result exists for this exact source head.
- **UX-05 / UX-08 / UX-09:** No responsive, rendered visual or accessibility acceptance evidence was produced. G4 remains blocked.
- Logs do not identify the cancellation initiator or cause. Do not infer application failure or runner failure; do not auto-rerun until cancellation intent and runner readiness are checked.


## Public repository / self-hosted runner security — 2026-12-24

- Repository is Public. Untrusted fork PR code must never execute on persistent self-hosted MSI.
- Control under implementation: fork PRs use standard GitHub-hosted `ubuntu-24.04`; trusted same-repository PRs and push/workflow_dispatch retain MSI labels. Issue #68; Draft PR #69 covers main Documentation quality, Draft PR #63 covers Docs/Web/Browser. Both record runner identity.
- Exact-head runs remain queued/in progress; no security control is marked Verified until actual runner identity is read from completed job logs and the fork route is checked.
- GitHub documents standard hosted runners as free for public repositories and explicitly warns about public-fork code on persistent self-hosted runners.
- Main branch protection is currently absent (`protected=false`, no rulesets). Public GitHub Free supports branch protection/rulesets; the connected integration cannot administer/read protection details (403). Keep issue #33 open until an authorized admin configures and verifies the rule.
- Vercel R3: existing READY Production-target deployment from feature branch remains unresolved; no production action or public-reachability claim.

## Prepared content/accessibility correction evidence — 2026-12-24 19:18 UTC

Branch `fix/phase1-content-integrity-mobile-nav`, based on PR #63 head `61f8f20091df18829186f544322fc0a267c726a1`, latest commit `22031f4a84299a9918534b4ec1d9a46c7c57b614`. It addresses unapproved About/service-detail copy, mobile menu/header selector mismatch and hidden-state behavior, section labelling, and Persian heading tracking. The exact branch test assertions were executed in a source-level harness: 25/25 passed. **Do not mark DEV-03, QA-02, QA-03, DEV-05, UX-05, UX-08 or UX-09 Verified**: no actual Node/npm test runner, build, Browser/Playwright, axe, screenshot or rendered visual QA ran. No PR/CI/merge/deployment yet. G4 and Issue #42 remain open.


## Superseding CI/content and release evidence — 2026-12-24

- Issue #68 / PR #69: main Docs workflow routes fork PRs to `ubuntu-24.04`, trusted same-repo events to MSI.
- PR #63: Docs/Web/Browser workflows use the same fork-safe routing and record runner identity. Exact head `f02612702000071fbbef6e96d90ebbc17d959702`; Browser #51649680864 at npm ci; Web #51649681004 and Docs #51649680933 queued.
- PR #70: content-integrity and mobile accessibility corrections, exact head `e8a6e9d1604b82bd8d6dd99017f6cd6fde50fc3d`; Web #51650873757, Browser #51650873787 and Docs #51650873735 queued. Vercel Preview `dpl_jVv4ymuTB5bAcLwHcoVuESueKBVx` READY. No exact-head test pass.
- PR #67 docs exact-head PASS #51649469872 remains documentation-only evidence.
- Public fork CI control is implemented in Draft branches but not yet verified by completed exact-head jobs or a real fork test. No public-fork code is intentionally run on MSI.
- Main protection is absent (`protected=false`, rulesets empty); public GitHub Free supports branch protection/rulesets; connected integration lacks admin permission.
- Vercel env inventory (decrypt=false): `envs=[]`, `hiddenProductionEnvCount=0`; no indexing override, so source default keeps public indexing disabled.
- Production R3: READY old Production-target deployment remains from feature branch, latest main Production-target build is ERROR due missing root layout; public reachability not verified. No Production/domain action.

## Runner identity evidence — 2026-12-24

- Trusted same-repository Web/Docs runner identity is `telar-private-ci-dama` (Linux/X64), evidenced by completed PR #69 Documentation Quality run #51649693681.
- Assigned labels: `self-hosted`, `linux-ci`, `hossein-mahdavi-services`.
- The job log does not establish physical host/hardware. Do not describe this runner as MSI or Mac without separate host evidence.
- Browser Quality moved to GitHub-hosted `ubuntu-24.04` for all events, using free standard public-repository runners and avoiding host-specific browser dependencies.
- Public fork PRs use hosted runners. No fork PR is routed to a persistent self-hosted host.

## Control evidence refresh — 2026-12-24 19:47 UTC

- Branch inventory 47; PRs 44 total / 23 open; Issues 26 total / 11 open.
- Main `a03d92bcb0641ef04a9918cb415603df199d483a`: public, `protected=false`, rulesets empty, required status checks not enforced. Issue #33 remains open for owner/admin setup and read-back.
- Runner policy on PR #63 head `481ddcf`: trusted same-repository Web/Docs jobs use repository-scoped self-hosted labels; forks use hosted Ubuntu; Browser always hosted. Exact runner identity from PR #69 is `telar-private-ci-dama`, Linux/X64; physical host unknown.
- PR #69 exact Docs run #51649693681 passed; no actual fork PR test. Draft/unmerged, so main's old workflow remains in effect.
- PR #70 exact head `fd17ddd`: previous head source tests 39/39 and audit 0 vulnerabilities, lint issue fixed in latest commit; current Web queued, Browser in progress, Docs pending. Earlier axe contrast issues fixed at source; latest all-route scan not yet green.
- Vercel free deployment daily cap (>100/day) reached; do not generate repeated preview builds. No Production or settings change.
- Keep DEV/QA/UX controls NOT VERIFIED until exact-head CI and visual/browser evidence exist. G4 and Issue #42 remain open; no backend/data/production operation.


## Exact parent feature-branch evidence — 2026-12-24 20:00 UTC

- PR #70 is merged into PR #63 feature branch only (merge `cbbc419dc801c7a9dbbc760ea0f114b8eef6ae22`).
- PR #63 current exact head passed Web #51657134948, Browser #51657134888 and Docs #51657135009. Web: audit, 39 tests, lint, typecheck, build. Browser: 20 passed, 4 skipped, axe checks and artifacts. Docs: validator and repository docs.
- PR #63 remains Draft, 21 ahead / 0 behind PR #48. G4, Issue #42 and release controls remain open.
- Main branch protection absent (`protected=false`, no rulesets). PR #69 Draft/unmerged; do not accept public-fork PRs on main while its old self-hosted workflow is active.
- Vercel free daily cap reached; no Production/settings/secret/runner permission changes.
