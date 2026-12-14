# Engineering System Adoption and Project Control Map

**Project:** HM-SERVICE-001 — Dama Gostar / Hossein Mahdavi Services  
**Record date:** 2026-12-14  
**Status:** Project governance alignment increment — review pending  
**Related:** Issue #51; PR #51; source audit PR #50; Issue #42; PRs #43, #48, #49  
**Central standard:** Telar Otragh Lab Engineering System v1.0.0 — Approved baseline, untagged  
**Immutable central SHA:** `66d6cc02784a8145c165dcae26908dd74da2dedc`

## 1. Authority and source hierarchy

Apply this order when sources conflict:

1. Explicit owner approval, signed client agreement and legal/contractual obligations.
2. Company Operating Model and effective company policies.
3. Approved Engineering System v1.0.0 and policies POL-00 through POL-18.
4. Project `AGENTS.md`, `PROJECT_RULES.md`, Project Engineering Profile and approved project ADRs.
5. Project PRD, UX, API, database, security and delivery documents, respecting each document's approval state.
6. Draft PRs, working documents, assumptions and agent proposals.

A conflict is recorded and escalated; it is not silently resolved by selecting the most convenient implementation. Client contract and customer approval boundaries remain above project convenience or tool access.

**Central repository is canonical** for shared standards, controls, templates and centrally released Skills. This repository is canonical for Dama Gostar product scope, implementation, project evidence, Issues, PRs, tests and releases. Notion is a connected project knowledge/operating record; it does not replace repository evidence. No secrets or unnecessary personal/customer data belong in either location.

## 2. Pinned standard and Skill release boundary

- Approved central baseline: v1.0.0, immutable SHA `66d6cc02784a8145c165dcae26908dd74da2dedc`.
- Effective policy set: POL-00 through POL-18, approved/effective 2026-12-12 per central Policy Register.
- Central `main` is moving; the immutable SHA above remains the project's approved baseline until a reviewed compatibility/adoption change is accepted.
- Central PR #27 proposes an expanded 15-Skill library and product-design workflow. At this review it remains Draft/open/unmerged at head `d6bad0bc57965a174a58f56970a874a0228d8081`. Its latest head is not a released company standard.
- Project-local Skills are an explicitly required, provisional project pilot pinned to `75b163b47a2a2ab358ecffee4de447a2992a29cb`. They may be followed because project `AGENTS.md` requires them, but they do not change central approval status or grant permissions.
- Do not copy or sync from a moving central branch. Synchronize only after central validation, independent review, merge, immutable release/tag and compatibility notes; then use a dedicated project Issue/Branch/PR and compare every local Skill against that exact released SHA.

### 2.1 Project-local pilot Skills

The repository currently contains these nine project-local pilot Skills:

1. `product-design-workflow` — orchestrates product design and design-to-code in the required sequence.
2. `product-management` — discovery, requirements, prioritization and acceptance.
3. `ux-ui-engineering` — user tasks, journeys, IA, responsive/RTL, accessibility and design handoff.
4. `design-system-engineering` — product-specific semantic tokens, typography, grids, components and states.
5. `frontend-engineering` — Next.js implementation, typed UI contracts, responsive states and frontend verification.
6. `visual-design-qa` — visual comparison only after an approved design source and rendered implementation exist.
7. `quality-engineering` — risk-based tests and exact-SHA evidence.
8. `documentation-engineering` — canonical documentation, traceability and handoff.
9. `release-management` — release readiness and authorization boundaries.

The central approved v1.0.0 catalogue has 12 Skills. Use the approved central copies for additional specialist needs: `software-architecture`, `backend-engineering`, `database-engineering`, `security-engineering`, `devops-sre`, and `ai-engineering` as applicable. The project does not need to duplicate all central Skill files locally. Central Skills guide work; they do not grant tool permissions, approve risk or override project/client authorization.

### 2.2 Skill selection by work type

| Work | Required Skills / standards |
|---|---|
| Product scope, acceptance and backlog | product-management; POL-02, POL-10, POL-16 |
| Material UX/UI or redesign | product-design-workflow → ux-ui-engineering → design-system-engineering → frontend-engineering → quality-engineering + visual-design-qa → documentation-engineering; POL-15 |
| Architecture and domain boundaries | software-architecture; POL-03; ADR-0001 |
| API/backend/auth | backend-engineering + software-architecture + security-engineering + quality-engineering |
| Data model/migrations/retention | database-engineering + backend-engineering + security-engineering |
| Web/SEO/RTL implementation | frontend-engineering + ux-ui-engineering + quality-engineering |
| Hosting/CI/observability/recovery | devops-sre + security-engineering + release-management |
| Documentation/adoption/handoff | documentation-engineering + quality-engineering |
| Release/deployment | release-management + devops-sre + security-engineering; exact R3 approval where triggered |
| AI/automation | ai-engineering only if a future approved scope introduces it; currently excluded from Phase 1 |

Every task must load only the Skills relevant to its stage, but must first read project instructions, current Issue, profile, relevant standards and existing implementation. Skill workflow steps are not permission grants.

## 3. Project capability profile and boundaries

**Applicable profiles:**
- Corporate / content website.
- Public lead and service-request intake.
- Internal administrator operations / CMS.
- File upload and private attachment handling (planned; not implemented).

**Explicitly excluded from Phase 1:** full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, online store, payment gateway, automated SMS, automatic WhatsApp ingestion, mobile application, AI/advanced automation, ongoing SEO services and advertising.

Future concepts documented in PRD/database planning remain compatibility constraints only. They are not approved implementation scope, numbered phases or permission to create future modules now.

## 4. Risk and ownership

- Project baseline risk: **R2** because intended operation includes personal contact/request data, administrator authentication/authorization and private request access. This is a planning classification, not proof controls are implemented.
- Each change receives its own risk class. Presentation-only bounded changes may be R1; API/database/auth/privacy/upload/integration changes are at least R2; Production, destructive data operations, access/secret changes, real customer messaging or public release are R3.
- R3 approval must name exact action, target, environment, SHA/version, scope/window, operator and recovery plan.
- Project Product Owner/day-to-day approver, client acceptance/publication authority, project Technical Owner/release operator, Data Owner/custodian and support/incident contact remain **UNKNOWN / require verification against the signed agreement and named delegation**. GitHub admin access does not establish those roles.
- No numeric SLO, RTO, RPO, retention period, support window or legal-compliance claim is inferred.

## 5. Lifecycle gate map

| Gate | Current assessment | Evidence / unblock |
|---|---|---|
| G0 Intake | PARTIAL | Project identity, baseline scope and repository known; contractual authority and named owners remain unknown. |
| G1 Discovery | PARTIAL | PRD, content and project research exist; client-approved service taxonomy/content and final approver remain open. |
| G2 Definition | PARTIAL / contract-blocked | Phase 1 scope and exclusions documented; Issue #42 has unresolved API/DB/privacy/security decisions. |
| G3 Design | PARTIAL | UX foundation and design direction work exist; final visual direction/design handoff is not accepted. |
| G4 Build | PARTIAL / UI gate BLOCKED | Public Next.js layer exists on stacked Draft PRs; no operational backend/admin/API/request persistence. No further material UI implementation before accepted design handoff. |
| G5 Verify | BLOCKED / NOT VERIFIED | Exact-head GitHub Actions runner/job execution has repeatedly failed before executable steps; visual/accessibility/functional evidence incomplete. |
| G6 Release | BLOCKED | Preview readiness is not Production readiness; no Production approval, release record, backup/restore or operational readiness evidence. |
| G7 Operate | BLOCKED | Monitoring, incident/support ownership and restore-tested backups are not established. |
| G8 Change/Retire | NOT APPLICABLE at current stage | Reassess when a live service or retirement event exists. |

A gate marked PARTIAL, BLOCKED or NOT VERIFIED must not be reported as passed. A documentation record does not prove runtime implementation.

## 6. Applicable central control map

The canonical per-control register, including applicability, status, enforcement mode, owner role, evidence and next action for each applicable central control, is maintained in [Project Control Register](control-register.md). The register covers GOV, DATA, ARC, DEV, QA, SEC, OPS, DOC, DEL, UX and AI controls and distinguishes implemented, verified, blocked, not verified and not applicable states.

The control map and control register must be updated together when a material control status, owner, evidence source, enforcement mode or next action changes. No control is Verified based solely on documentation or a PR being open.
 
## 7. Manual merge controls and platform limits

The company baseline records GitHub Free/private repository limitations. Native branch protection/rulesets are not assumed active. The compensating procedure is manual:

Issue → dedicated branch → PR → full diff review → exact-head CI → recorded review/owner decision → merge only when authorized → post-merge SHA/check → event log and handoff.

These controls do not technically prevent repository owner/admin bypass. Never call a branch protected or a check required without fresh platform evidence. A Draft PR, mergeable flag or green check alone is not review/approval.

## 8. Current repository workstream topology

At the 2026-12-14 review:
- PR #43: contract/DB/API/security planning, Draft/open/unmerged; Issue #42 remains contract gate.
- PR #48: public UX branch, Draft/open/unmerged, stacked on Phase 1 foundation PR #45.
- PR #49: mainline documentation reconciliation, Draft/open/unmerged.
- PR #50: source architecture audit, Draft/open/unmerged.
- Issue #51 / PR #51: this governance-alignment documentation increment, stacked on PR #50.
- Do not collapse these branches or merge by convenience. Verify exact base/head SHA and dependencies before any merge decision.

## 9. Definition of done for this adoption increment

- All project governance records point to the approved central immutable baseline.
- Applicable controls have explicit status, evidence, owner/unknown and next action.
- Skills release state and project-local pilot source are not conflated.
- Lifecycle gates, risk and capability profiles agree with project scope.
- Issue/branch/PR/SHA/check/event/handoff links resolve.
- No application, data, access, hosting, billing, Production or client-publication action is included.
- Exact-head documentation validation and review are recorded; if CI cannot allocate a runner, status remains BLOCKED / NOT VERIFIED.

## 10. Review cadence and change triggers

Review this map on every material architecture, data, security, scope, hosting, release or Skill adoption change; recheck dependencies monthly; perform a broader project conformance review at least quarterly and after any incident. The central baseline's next policy review is 2027-03-12. Project review does not auto-update central standards.
