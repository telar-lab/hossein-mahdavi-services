# Project Control Register — HM-SERVICE-001

Repository: telar-lab/hossein-mahdavi-services
Profile: docs/project-profile.md
Central baseline: v1.0.0 — 66d6cc02784a8145c165dcae26908dd74da2dedc (Approved baseline — untagged)
Register version: 1.0.0
Assessment date: 2026-12-12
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
| DATA-01 | Data inventory, classification, ownership and lifecycle | Applicable | Planned | Manual | Request data fields documented; retention/deletion and exact data-owner duties pending |
| ARC-01 | Stable architecture decisions in ADR | Applicable | Verified | Repository / PR | ADR-0001 merged in PR #37; main SHA 1220bf...; exact-head docs CI run #48833900582 passed |
| ARC-02 | R2/R3 design and failure review | Applicable | Planned | Manual | Contract register PR #43 open; threat, failure, recovery and privacy decisions incomplete |
| DEV-01 | Issue → branch → PR for material changes | Applicable | Implemented | Manual | Current material changes use PRs; branch protection remains disabled |
| DEV-02 | Independent review proportionate to risk | Applicable | Planned | Manual | No independent human reviewer requirement enforced; review evidence to be recorded per PR |
| DEV-03 | Exact-SHA CI | Applicable | Verified (limited scope) | CI | Docs run #48833900582 on PR #37 exact head; post-merge #48964568665. Web Quality run #48950483920 on PR #45 exact head. PR #61 routes docs CI to the private MSI runner and passed exact-head run #50778117306; PR open/unmerged. No backend CI yet |
| DEV-04 | Secret and restricted-data handling | Applicable | Implemented | Manual | AGENTS / security docs prohibit committing secrets and private customer data; automated secret scan not evidenced |
| DEV-05 | Dependency audit and patching | Applicable | Not Assessed | CI / Unknown | No dependency audit evidence; PR #45 has no lockfile |
| QA-01 | Acceptance criteria and test plan | Applicable | Implemented | Manual | Issue #44 and PR #45 contain scope and acceptance; coverage remains limited |
| QA-02 | Critical regression coverage | Applicable | Implemented (limited) | CI | PR #45 has six source-level Node tests; not merged and not a substitute for browser/E2E/security tests |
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
| DOC-01 | Current context and handoff | Applicable | Implemented | Manual | Project handoff introduced in this adoption PR; update after merge |
| DOC-02 | Runbook owner and review date | Applicable | Planned | Manual | Operations runbook and named system owner pending |
| UX-01 | User roles, jobs and critical journeys | Applicable | Implemented | Manual | PRD / user-flow and UX documents exist; independent audit pending |
| UX-02 | IA, navigation and terminology | Applicable | Implemented | Manual | Sitemap and UX specifications exist; audit tracked by #35 |
| UX-03 | Form and record semantics | Applicable | Implemented | Manual | Form fields documented; DB/API status and preferred-contact semantics unresolved |
| UX-04 | Design tokens and reusable components | Applicable | Implemented (provisional) | Manual | Design System exists; PR #38 open; palette/font approval and contrast validation pending |
| UX-05 | Responsive behavior verified | Applicable | Planned | Manual | Responsive implementation in PR #45; browser/device QA not evidenced |
| UX-06 | Accessibility baseline verified | Applicable | Planned | Manual | Semantic/focus/reduced-motion foundation in PR #45; keyboard/screen-reader/contrast QA pending |
| UX-07 | Empty/loading/error/success/permission states | Applicable | Implemented (limited) | App / Tests | PR #45 has explicit empty states and disabled request submission; comprehensive state matrix pending |
| UX-08 | Design-to-code and visual regression review | Applicable | Not Assessed | Manual / CI | No visual QA or screenshot regression evidence |
| UX-09 | Critical UX defects resolved or approved exception | Applicable | Not Assessed | Manual | Issue #35 audit not complete |
| UX-10 | Design source/version/handoff owner | Applicable | Planned | Manual | No Figma handoff/source ownership evidence confirmed |
| DEL-01 | Scope and acceptance/change control | Applicable | Implemented | Manual | Project rules, charter, Issue #44 and backlog Issue #39; signed agreement still governs |
| DEL-02 | Customer handover and exit | Applicable | Planned | Manual | Handover/acceptance artifacts not yet evidenced |
| AI-01 | Agent scope, tool permissions and approval boundaries | Not Applicable to Phase 1 | Not Assessed | N/A | AI/agent capabilities are explicitly excluded from Phase 1; reassess only after approved scope change |
| AI-02 | AI evaluation, cost and latency controls | Not Applicable to Phase 1 | Not Assessed | N/A | No AI provider or AI feature is in the approved Phase 1 scope |
| AI-03 | Agent autonomy and human approval verification | Not Applicable to Phase 1 | Not Assessed | N/A | No autonomous agent or agent tool use is in the approved Phase 1 scope |
| DEV-06 | Public-repository CI runner isolation | Applicable | Planned — PR #71 exact-head PASS; main not integrated | GitHub Actions / static regression test | Main still uses self-hosted labels until PR #71 is integrated; exact-head Docs Quality #51704502960 passed on 9e123820df8460398841b4e0f37f470b0e4b7af1; intended policy is GitHub-hosted Ubuntu for every project workflow while public |
| SEC-05 | Prevent untrusted repository code from reaching persistent workstation runners | Applicable | Planned — PR #71 exact-head PASS; main not integrated | Workflow policy / GitHub-hosted isolation | No Mac/MSI/WSL runner is in this project's current CI scope; exact-head Docs Quality #51704502960 passed; main remains on old workflow until integration |

## Summary

- Controls recorded: 48 (45 Applicable; 3 Not Applicable to Phase 1)
- Verified: 2 (ARC-01 and DEV-03 within explicitly limited scope)
- Implemented but not fully verified: governance, UX and delivery controls as listed
- Planned / Not Assessed: material data, security, operations, design and release controls remain open
- Approved exceptions: none recorded
- Critical / High findings: no critical/high technical finding asserted by this documentation-only baseline; unresolved R2 data/security/hosting dependencies remain material blockers
- Overall audit outcome: PARTIAL

## Important limitations

1. This is a documentation and repository-metadata baseline, not a source-code, penetration, browser, runtime, hosting or Production audit.
2. DEV-03 does not mean all application layers have CI. Documentation CI is on main; Web Quality exists and passed only on the unmerged PR #45 head.
3. Branch protection is disabled (main.protected=false). Manual review/merge controls are not platform enforcement.
4. Do not mark planned controls Verified without current exact evidence.
5. Main's current Documentation Quality workflow still uses self-hosted labels at the base SHA. Draft PR #71 proposes GitHub-hosted `ubuntu-24.04` and static regression tests. Until it is merged and exact-head checks pass, the public-fork exposure remains open; do not run untrusted fork PRs against the current main workflow.


## Current public-repository runner policy — 2026-12-25

The owner has confirmed that this repository is intentionally public during the current development period to use GitHub-hosted Actions runners. All project workflows must use GitHub-hosted runners while public. Mac, MSI, UTM and WSL runner setup is a separate workstream and is explicitly excluded from this project's current CI scope. No automatic switch to self-hosted runners is permitted if repository visibility later changes; a separate security qualification and explicit decision are required. PR #71 implements the main documentation workflow change and a static regression test. Status remains Planned until exact-head CI evidence is inspected and the PR is integrated.
