

## Central baseline and conformance recheck — 2026-12-14

The approved shared baseline remains `telar-lab/engineering-system` v1.0.0 at immutable SHA `66d6cc02784a8145c165dcae26908dd74da2dedc`. Central PR #27 remains Draft/open at observed head `d6bad0bc57965a174a58f56970a874a0228d8081`; its expanded 15-Skill catalogue and product-design orchestration additions are proposals, not a released company baseline. The project-local pilot remains pinned to `75b163b47a2a2ab358ecffee4de447a2992a29cb`, not the moving PR head. The local UX/UI and Frontend Skills were read against that pinned source; their content matches. This does not confer central approval or host activation.

The complete source-read gate assessment is recorded in [Central Engineering System Conformance Check — 2026-12-14](CENTRAL-SYSTEM-CONFORMANCE-CHECK-2026-12-14.md). It maps G0–G7, applicable UX-01…UX-10 controls, central standards, project Skills and the current design/CI blockers. No central or project exception is requested. Synchronize local Skills only after a central reviewed merge and immutable release, then through a project PR.

## Skill and policy audit — 2026-12-25

The nine project-local pilot Skills were read in full for this release continuation: product-design-workflow, product-management, ux-ui-engineering, design-system-engineering, frontend-engineering, visual-design-qa, quality-engineering, documentation-engineering and release-management.

- Project-local pilot source remains pinned to `75b163b47a2a2ab358ecffee4de447a2992a29cb`.
- Approved central Engineering System baseline remains v1.0.0 at immutable SHA `66d6cc02784a8145c165dcae26908dd74da2dedc`.
- Central PR #27 is still Draft and is not an approved/released Skill source. Do not sync its moving contents into this repository.
- The local Skills are workflow guidance only. They do not override AGENTS.md, PROJECT_RULES.md, project contracts, POL-19 hosted-runner policy, security boundaries or explicit release authorization.
- Release-specific application: exact-SHA evidence is required; PASS/FAIL/BLOCKED/NOT RUN must remain distinct; no test weakening; rendered visual/accessibility evidence is separate from build evidence; Production publication requires an authorized target, explicit approval, staging and rollback readiness.


## Central Skill inventory recheck — 2026-12-29

The immutable company baseline at SHA 66d6cc02784a8145c165dcae26908dd74da2dedc and its governing standards were re-read for this CMS integration. The relevant standards are product-management, ux-ui-engineering, software-architecture, frontend-engineering, backend-engineering, quality-engineering, security-engineering, documentation-engineering and release-management, together with the company policies for design/UX, QA, privacy/security, documentation and release gates.

A read-only inventory check of the current central main tree found 13 SKILL.md files, while docs/17-skills-governance.md catalogues 12; the additional agent-operating-protocol skill is not listed in that catalogue. Central PR #27's expanded 15-Skill catalogue remains Draft and is not an approved source. This discrepancy is recorded for central Skills governance follow-up; it does not authorize project-local synchronization.

Dama Gostar continues to use its nine project-local pilot Skills pinned to 75b163b47a2a2ab358ecffee4de447a2992a29cb. Their role in PR #88 is workflow guidance only: product design preflight, UX/content integrity, design-system consistency, SSR/typed frontend, visual QA, risk-based testing, security review, documentation traceability and release gates. No skill grants permission to publish content, enable customer intake, activate providers, deploy, merge or accept residual risk.


## Correction and latest Company Skills v2 candidate — 2026-12-29

The 13-file inventory above describes central main only, not the current Company Skills v2 candidate. The authoritative candidate is central PR #42 at exact head caea7a23b4b7f8e1c84561516a280fcc038fa35c: 50 Skill files. Company Issue #54 records the audit state: Level A documentation/structure PASS, Level B1 native discovery/body matching PASS, Level B2 native allow/deny invocation PASS; Level C model behavior remains BLOCKED / NOT RUN, and independent specialist review plus fresh exact-snapshot owner approval remain outstanding. PR #42 is Draft/open/unmerged.

This is a material candidate, not an approved company release. Dama Gostar does not silently adopt it. Continue to follow the project's nine pinned pilot Skills and the immutable approved company baseline until PR #42 is approved/merged and a new immutable release is declared, followed by a project-local adoption PR. The relevant v2 Skills were inspected for this CMS task as additional reference only; their guardrails reinforced exact-SHA evidence, approved content/visual handoff, server-only trust boundaries, no unsafe HTML, no mock-as-live proof, no public content authorization and no release without exact approval.


## Public settings integration skill recheck — 2026-12-29

For the public CMS/settings continuation, the project-local nine-skill pilot remains pinned to `75b163b47a2a2ab358ecffee4de447a2992a29cb`; no project-local skill content was silently updated. The immutable company baseline remains `66d6cc02784a8145c165dcae26908dd74da2dedc`. Relevant central baseline guidance was re-read for product management, software architecture, frontend, backend, security, quality, documentation and release management. The current Company Skills v2 PR #42 remains an unapproved candidate and is not adopted.

Application of the guidance in this change:
- Server-only public settings access; no browser-visible API credential or privileged endpoint.
- Typed allowlisted public DTO and strict phone/WhatsApp/social URL validation.
- Explicit disabled/unavailable/ready states; no stale static contact data when the enabled CMS API is unavailable.
- Public request intake and CMS activation remain default-off.
- Exact-head Web, Browser and Documentation CI must pass before this branch's new evidence is considered verified.
- No merge, deployment, content publication, provider activation or client acceptance is inferred from this work.

The project skill source, company baseline, branch policy and authorization boundaries remain unchanged.
