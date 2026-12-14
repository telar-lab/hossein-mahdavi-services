# Project Control Register — HM-SERVICE-001

**Reviewed:** 2026-12-14  
**Central baseline:** Engineering System v1.0.0 — `66d6cc02784a8145c165dcae26908dd74da2dedc`  
**Effective policy set:** POL-00…POL-18  
**Status:** PARTIAL — controls mapped; operational controls remain incomplete or unverified.  
**Detailed governance context:** [Engineering System Adoption and Project Control Map](ENGINEERING-SYSTEM-ADOPTION-AND-CONTROL-MAP-2026-12-14.md)

## 1. Register rules

This is the canonical project-local control register. It tailors the central Engineering Control Catalog to the actual Dama Gostar scope. Each row records applicability, implementation/verification status, enforcement mode, owner role, evidence and next action.

- **Implemented is not Verified.** Verified requires current evidence of operation.
- Enforcement mode must be explicit: platform/CI/application enforced, manual process, absent or unknown.
- A written rule is not a technical enforcement mechanism.
- Not Applicable requires rationale and authorized approval; scope exclusions are recorded but must be revalidated when scope changes.
- Exceptions require a risk owner, mitigation, approver, scope and expiry.
- Evidence from another project or a stale SHA does not establish this project's control.

## 2. Applicable control matrix

| Control | Requirement | Applicability / status | Enforcement mode | Owner role | Current evidence | Next action |
|---|---|---|---|---|---|---|
| GOV-01 | Project Profile, owner, scope and source of truth | Applicable — PARTIAL | Manual governance | Project Owner / Product Lead; project approver UNKNOWN | docs/project-profile.md; Issue #51; audit PR #50 | Verify named client/project authority against signed agreement. |
| GOV-02 | Risk classification for every material change | Applicable — IMPLEMENTED / VERIFY PER CHANGE | Manual issue workflow | Work Owner / Product Lead | Issue #51 (R0); Issue #42 (R2) | Record risk class and rationale on every new material Issue. |
| GOV-03 | Exact human approval for R3 actions | Applicable — CONTROL DEFINED / NOT TRIGGERED | Manual approval; no platform enforcement | Authorized System Owner; project owner UNKNOWN | PROJECT_RULES.md; DEP-018; no R3 execution in this PR | Obtain action/target/environment/SHA/window/operator/recovery-specific approval before any R3 action. |
| GOV-04 | Exception with mitigation and expiry | Applicable — NO EXCEPTION REQUESTED | Manual governance | Risk Owner; UNKNOWN until named | No exception record requested | If an exception becomes necessary, create a complete exception record and obtain authorized approval. |
| GOV-05 | Central standard version and compatibility review | Applicable — IMPLEMENTED | Manual repository/profile pin | Project Owner / Engineering System Owner | Project Profile; SKILLS-ADOPTION.md; central SHA 66d6cc0 | Re-review on central release; do not follow moving main. |
| GOV-06 | Project capability profiles and exclusions | Applicable — IMPLEMENTED / PARTIAL | Manual project profile | Product Lead / Project Owner | Project Profile; PROJECT_RULES.md; adoption map | Reassess only when scope or capabilities change. |
| GOV-07 | Requirement→Issue→PR→SHA→check→release traceability | Applicable — PARTIAL | Manual GitHub workflow; exact CI via Actions when available | Work Owner / Technical Authority | Issue #51→PR #52; Issue #42→PR #43; source audit PR #50 | Complete review, exact-head validation and event/handoff updates. |
| GOV-08 | Independent baseline or periodic conformance audit | Applicable — PARTIAL | Manual review | Project Owner / independent reviewer | Source-read audit PR #50; control map PR #52 | Obtain independent review; source-read work is not an independent certification. |
| DATA-01 | Data inventory, classification, ownership and lifecycle | Applicable — BLOCKED | Documentation/manual now; application enforcement absent | Data Owner / Client; named owner UNKNOWN | Project Profile; Issue #42; no approved data inventory yet | Approve data inventory, owner, purpose, retention, deletion/export and access rules. |
| QA-04 | Measurable NFRs and acceptance evidence | Applicable — PARTIAL | Documentation and CI/test evidence | Product + Technical Authority | PRD; NFR/UX documents; exact-head CI not verified | Define measurable acceptance and capture exact environment evidence. |
| OPS-05 | Operational readiness and go/no-go before release | Applicable — BLOCKED | Manual gate; no operational gate automation evidenced | System Owner / Client; UNKNOWN | DEP-007, DEP-012, DEP-018; no release record | Complete operations review, hosting evidence, recovery and exact approval. |
| AI-03 | Agent autonomy, tool permissions and approval boundary | Not Applicable to Phase 1 — scope exclusion; revisit on change | No AI agent in Phase 1 | AI Use-case Owner if scope changes | PROJECT_RULES.md; Project Profile exclusions | No action unless approved scope adds AI/agent autonomy. |
| ARC-01 | Material architecture decision recorded as ADR | Applicable — IMPLEMENTED (decision only) | Manual ADR governance | Technical Authority; project assignment pending | ADR-0001; source audit PR #50 | Verify source conformance separately; do not infer implementation from ADR. |
| ARC-02 | R2/R3 design, threat and failure review | Applicable — BLOCKED / PARTIAL | Manual design gate | Technical Authority + Security Owner | Issue #42; PR #43; source audit PR #50 | Complete API/DB/auth/upload threat and failure review before backend build. |
| DEV-01 | Issue and dedicated branch/PR for code changes | Applicable — IMPLEMENTED / PARTIAL | Manual GitHub process | Technical Authority / Work Owner | Issue #51; branch docs/51-engineering-system-governance-alignment; PR #52 | Continue using issue-linked branches and PRs; no direct main pushes. |
| DEV-02 | Independent review appropriate to risk | Applicable — NOT VERIFIED | Manual review; no native branch enforcement assumed | Qualified Reviewer not author; assignment pending | PR #52 review pending; no independent approval recorded | Obtain qualified review before merge; record any small-team reviewer gap. |
| DEV-03 | CI on exact candidate SHA | Applicable — BLOCKED / NOT VERIFIED | GitHub Actions check workflow; runner execution not evidenced | Technical Authority / QA Owner | PR #52 candidate 9b35eced... run #49329218378 job #151793409412 failed with steps=[] and logs_url=null; latest head c7467c8... has no Documentation Integrity run | Resolve runner/job availability; validate final exact head. Do not weaken checks. |
| DEV-04 | Secret and restricted-data handling | Applicable — NOT VERIFIED | Repository/process review; scanning not evidenced here | Technical Authority / Security Owner | AGENTS.md; PROJECT_RULES.md; no secret scan evidence in this audit | Run secret scanning/review on code-bearing PRs; never place secret values in repo. |
| DEV-05 | Dependency audit and patch management | Applicable — NOT VERIFIED | CI audit workflow; exact execution unavailable | Technical Authority | Web Quality history; current exact-head check not verified | Run dependency audit on exact application SHA and review findings. |
| QA-01 | Acceptance criteria and test plan | Applicable — PARTIAL | Issue/PR documentation | Product + Technical Authority | Issue #51 acceptance; Issue #42; PRD | Ensure each implementation Issue includes executable tests and acceptance. |
| QA-02 | Critical regression coverage | Applicable — NOT VERIFIED | Automated tests exist; current execution not evidenced | Technical Authority / QA Owner | tests/public-foundation.test.mjs; source audit PR #50 | Execute relevant suite on exact SHA; add regression tests for defects. |
| QA-03 | PASS/FAIL/BLOCKED/NOT RUN distinction | Applicable — IMPLEMENTED | Manual evidence/reporting rule | QA Owner / Documentation Owner | PR #50 and PR #52 evidence statements | Maintain status vocabulary in every QA report. |
| SEC-01 | Data classification and access owner | Applicable — PARTIAL | Documentation/manual; app controls absent | Security Owner + Data Owner; client owner UNKNOWN | Project Profile; Issue #42 | Approve data inventory and ownership before implementing persistence. |
| SEC-02 | Least privilege, MFA and access review | Applicable — NOT VERIFIED | Platform/application controls not demonstrated | Account Owner / System Owner | Project Profile; no current access-review evidence | Verify admin identity, MFA, least privilege and review process. |
| SEC-03 | Threat review for sensitive flows | Applicable — BLOCKED | Manual threat model before implementation | Technical Authority / Security Owner | Issue #42; PR #43; source audit PR #50 | Threat-model admin auth, request intake, uploads, API and personal data. |
| SEC-04 | Vulnerability owner, severity and remediation evidence | Applicable — NOT VERIFIED | Issue/security process | Technical Authority / Security Owner | No current project vulnerability register evidence in this increment | Name owner and triage process; link findings to Issues and fixes. |
| OPS-01 | Release tied to exact SHA and artifact | Applicable — NOT RELEASED | Release record; no current Phase 1 release | Technical Authority + Authorized System Owner | No approved Phase 1 release record | Create release record only after gates and approval. |
| OPS-02 | Backup and restore tested | Applicable — NOT VERIFIED | Operational process; no restore evidence | System Owner / Client | DEP-012; hosting plan unknown | Define backup scope/retention/encryption and perform a non-production restore drill. |
| OPS-03 | Health, logs, alerts and runbook | Applicable — NOT VERIFIED | Runtime instrumentation absent/not evidenced | Technical Authority / Operations Owner | DEP-012; no operational runbook evidence | Define health/log/alert/runbook and support ownership before operation. |
| OPS-04 | Incident timeline and postmortem | Applicable — NOT TRIGGERED | Manual incident process | Incident Lead; UNKNOWN | No incident declared in this workstream | Activate only if an incident occurs; preserve evidence and follow incident standard. |
| DOC-01 | Context and handoff refreshed | Applicable — IMPLEMENTED / VERIFY EACH CHANGE | Manual documentation process | Documentation Owner / Technical Lead | PR #52 updates Profile, registers, event log, status, transfer and handoff | Keep canonical records synchronized with every material change. |
| DOC-02 | Runbook owner and review date | Applicable — NOT VERIFIED | Manual operational ownership | System Owner / Operations Owner; UNKNOWN | No named support/runbook owner in Project Profile | Name owner and review cadence before Staging/Production operation. |
| AI-01 | Agent scope, tool permissions and approval | Not Applicable to Phase 1 — scope exclusion; revisit on change | No AI tool autonomy in scope | AI Use-case Owner if scope changes | PROJECT_RULES.md; Project Profile exclusions | Reassess only after explicit scope change. |
| AI-02 | AI evaluation, cost and latency controls | Not Applicable to Phase 1 — scope exclusion; revisit on change | No AI product capability in scope | Product + Technical Authority if scope changes | PROJECT_RULES.md; Project Profile exclusions | Reassess only after explicit scope change. |
| DEL-01 | Scope, acceptance and change control | Applicable — IMPLEMENTED / PARTIAL | Manual contract/project process | Product Lead + authorized client approver | PROJECT_RULES.md; PRD; Issue #42 | Verify signed agreement and named client approver; record every scope change. |
| DEL-02 | Customer handover and exit | Applicable — NOT READY | Manual handover process | Growth Ops + Technical Authority + Client | No Phase 1 acceptance/handover record | Prepare acceptance, data ownership/export, access and support handover at delivery. |
| UX-01 | User roles, jobs and critical journeys | Applicable — PARTIAL | Discovery/UX documentation | Product Lead | PRD; UX Foundation; Project Profile | Validate assumptions with client/users; preserve future journeys as non-scope. |
| UX-02 | Information architecture and terminology | Applicable — PARTIAL | UX review/handoff | Product + Design Owner | Sitemap, user flows, UX Foundation | Complete owner review and reconcile approved page/content labels. |
| UX-03 | User-facing forms and record semantics | Applicable — BLOCKED for operational flows | Design and API contract gates | Product + Design Owner + Technical Authority | Issue #42; PR #43; Admin UX | Freeze request semantics, validation, status transitions and permissions before implementation. |
| UX-04 | Visual tokens and reusable component patterns | Applicable — PARTIAL | Design system docs/code; final handoff not accepted | Design + Technical Lead | UX Foundation; design token/source records; G4 blocked | Accept final direction, tokens, typography, components and contrast evidence. |
| UX-05 | Responsive behavior at project viewports | Applicable — NOT VERIFIED | Browser/manual visual QA | Frontend + QA | PR #48; G4 blocked; current exact head has no visual QA evidence | Run approved viewport matrix on exact deployed preview and retain screenshots/results. |
| UX-06 | Accessibility baseline on critical journeys | Applicable — NOT VERIFIED | Automated + manual keyboard/screen-reader review | Frontend + QA | Browser workflow history; no exact-head execution evidence | Run axe and manual keyboard/screen-reader/zoom/reflow checks. |
| UX-07 | Empty/loading/error/success/permission states | Applicable — PARTIAL | UX specs and frontend tests | Frontend + Product | UX specs; request flow intentionally inactive | Verify each implemented state; design operational states only after contracts. |
| UX-08 | Design-to-code deviations and visual regression | Applicable — BLOCKED / NOT COMPARABLE | Manual visual QA and screenshot tests | Frontend + QA | No accepted final visual handoff; G4 blocked | Establish approved visual baseline then compare implementation. |
| UX-09 | Critical UX defects resolved or approved exception | Applicable — REVIEW PENDING | Issue/review/exception process | Product Owner; project approver UNKNOWN | No approved Critical/High exception; final review pending | Triage findings and close Critical/High defects before release. |
| UX-10 | Design source, version and handoff ownership | Applicable — PARTIAL | Design-source inventory and handoff docs | Product / Design Owner; final approver UNKNOWN | UX Foundation; Skills Adoption; project owner unknown | Record final source version, accountable handoff owner and approval. |

## 3. Current high-priority control gaps

1. **GOV-01 / DATA-01 / SEC-01:** verify project/client authority, data owner and approved data lifecycle against the signed agreement.
2. **ARC-02 / SEC-03 / Issue #42:** complete R2 design, threat and failure review before backend implementation.
3. **DEV-02 / DEV-03 / QA-02:** obtain independent review and executable exact-head CI evidence. Latest Documentation Integrity attempt on PR #52 candidate `9b35ecedafcf2aab72e05d2275e1f4410769d024` failed before any steps/logs; the latest head must be checked separately.
4. **UX-04…UX-10 / G4:** accepted design handoff and responsive/accessibility/visual evidence remain open.
5. **OPS-01…OPS-05 / DEP-018:** no release readiness claim; Production-target deployment authorization remains unverified and is a critical R3 owner-verification blocker.

## 4. Review cadence

Review applicable controls on each PR/release; dependencies and access monthly; the complete register quarterly and after any material scope, architecture, data, security, hosting or incident change.
