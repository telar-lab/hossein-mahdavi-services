

## Central baseline and conformance recheck — 2026-12-14

The approved shared baseline remains `telar-lab/engineering-system` v1.0.0 at immutable SHA `66d6cc02784a8145c165dcae26908dd74da2dedc`. Central PR #27 remains Draft/open at observed head `d6bad0bc57965a174a58f56970a874a0228d8081`; its expanded 15-Skill catalogue and product-design orchestration additions are proposals, not a released company baseline. The project-local pilot remains pinned to `75b163b47a2a2ab358ecffee4de447a2992a29cb`, not the moving PR head. The local UX/UI and Frontend Skills were read against that pinned source; their content matches. This does not confer central approval or host activation.

The complete source-read gate assessment is recorded in [Central Engineering System Conformance Check — 2026-12-14](CENTRAL-SYSTEM-CONFORMANCE-CHECK-2026-12-14.md). It maps G0–G7, applicable UX-01…UX-10 controls, central standards, project Skills and the current design/CI blockers. No central or project exception is requested. Synchronize local Skills only after a central reviewed merge and immutable release, then through a project PR.


## Engineering System skill governance reconciliation — 2026-12-14

### Authoritative source and release state
- Approved company baseline: Engineering System v1.0.0 at immutable SHA `66d6cc02784a8145c165dcae26908dd74da2dedc`; central Policy Register records POL-00…POL-18 effective 2026-12-12.
- The approved baseline contains the initial 12-Skill catalogue. Central repository `main` is moving; project references remain pinned to the immutable baseline.
- Central PR #27 proposes 15 Skills, including `product-design-workflow`, `design-system-engineering` and `visual-design-qa`. It remains Draft/open/unmerged at observed head `d6bad0bc57965a174a58f56970a874a0228d8081`. It is not a released company Skill set.
- Project-local pilot source remains pinned to `75b163b47a2a2ab358ecffee4de447a2992a29cb`. This is a project-specific adoption under AGENTS.md, not central approval or a host activation claim.

### Project-local Skills present
`product-design-workflow`, `product-management`, `ux-ui-engineering`, `design-system-engineering`, `frontend-engineering`, `visual-design-qa`, `quality-engineering`, `documentation-engineering`, and `release-management`.

### Central approved specialist Skills used by reference
For work not covered by the local pilot, use the approved central v1.0.0 Skills at the pinned baseline: `software-architecture`, `backend-engineering`, `database-engineering`, `security-engineering`, `devops-sre`, and `ai-engineering` where applicable. Do not copy all central Skills into this repository merely for duplication.

### Invocation and task mapping
- Product scope and acceptance: product-management.
- Material UX/design: product-design-workflow orchestrating ux-ui-engineering → design-system-engineering → accepted handoff → frontend-engineering → quality-engineering + visual-design-qa → documentation-engineering.
- Architecture/API/backend/data/security: central software-architecture, backend-engineering, database-engineering and security-engineering.
- Hosting/CI/operations/release: central devops-sre and local release-management, with security-engineering and exact R3 approval boundaries.
- Documentation and portable handoff: documentation-engineering + quality-engineering.

Every task still begins with AGENTS.md, PROJECT_RULES.md, Project Profile, relevant standards, current Issue and source inspection. Skills are instructions, not permissions or approvals.

### Synchronization gate
Do not update local pilot Skills from central PR #27's moving head. Wait for successful exact-head validation, independent review, merge, immutable release/tag and compatibility notes; then create a project Issue/Branch/PR and compare each changed Skill. No central or project exception is requested.
