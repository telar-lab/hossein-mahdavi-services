# Central Engineering System Conformance Check — 2026-12-14

**Project:** HM-SERVICE-001 — Dama Gostar  
**Branch:** `feat/35-premium-public-ux`  
**PR:** #48 — Draft / open / unmerged  
**Assessment type:** Source-read governance and design-workflow audit; not an independent conformance certification.  
**Assessment date:** 2026-12-14

## 1. Authoritative baseline

- Central repository: `telar-lab/engineering-system`.
- Approved immutable baseline: `66d6cc02784a8145c165dcae26908dd74da2dedc` (v1.0.0, Policy Baseline Approved & Merged).
- Central `main` is a moving branch and must not replace the pinned baseline without a compatibility/adoption review.
- The central baseline is authoritative for shared standards, controls, templates and released Skills. Project repository remains authoritative for this project's requirements, code, Issues, PRs, tests and release evidence.
- The project-local `docs/project-profile.md` pins the approved central baseline SHA above.

## 2. Central standards inspected

The following sources were read from central `main` and the approved baseline where applicable:

- `AGENTS.md`, `README.md`, `CONTRIBUTING.md`
- `docs/02-lifecycle.md`, `docs/04-development.md`, `docs/05-quality.md`
- `docs/12-controls-evidence.md`, `docs/14-project-profile.md`, `docs/15-policy-register.md`
- `docs/16-product-design-ux.md`, `docs/17-skills-governance.md`
- `docs/22-project-adoption-and-conformance.md`, `docs/23-risk-classification-and-lifecycle-gates.md`
- `docs/24-project-type-tailoring.md`, `docs/25-standards-versioning-and-adoption.md`
- `templates/ux-ui-review.md`

The central baseline requires task-first discovery, IA before styling, user journeys, responsive and accessibility design, product-specific tokens, interaction states, design-to-code handoff, exact-SHA tests/CI and evidence-backed Definition of Done. UX controls UX-01 through UX-10 are project-applicable where relevant. Implemented without evidence is not Verified.

## 3. Skills governance and current adoption status

Central `main` at approved baseline SHA `66d6cc02784a8145c165dcae26908dd74da2dedc` contains the initial 12-Skill catalogue. Central PR #27 proposes an expanded 15-Skill catalogue, including `product-design-workflow`, `design-system-engineering` and `visual-design-qa`; as observed on 2026-12-14, PR #27 remains Draft/open at head `d6bad0bc57965a174a58f56970a874a0228d8081`. Its proposed Skills must not be described as released or approved company Skills.

This project has a provisional local pilot snapshot pinned to central PR #27 commit `75b163b47a2a2ab358ecffee4de447a2992a29cb`. The current local copies of `ux-ui-engineering` and `frontend-engineering` were compared with the same files at that pinned commit and their versioned content matches. This pilot is usable as a project-local workflow constraint because project `AGENTS.md` explicitly requires it, but it does not change central approval status or grant permissions. The central PR #27 latest head is not the project's pinned source and must not be silently substituted.

Synchronization gate: wait for central PR validation, independent review, merge, immutable release/tag and compatibility notes; then compare all local Skills against that exact released SHA through a reviewed project PR. Do not copy from a moving branch or claim behavioral activation on a host without a real task test.

## 4. Project instructions and specialist Skills read

Project `AGENTS.md`, `PROJECT_RULES.md`, project profile, `docs/engineering/SKILLS-ADOPTION.md`, and the following local Skills were read before this audit:

- `.agents/skills/product-design-workflow/SKILL.md`
- `.agents/skills/product-management/SKILL.md`
- `.agents/skills/ux-ui-engineering/SKILL.md`
- `.agents/skills/design-system-engineering/SKILL.md`
- `.agents/skills/frontend-engineering/SKILL.md`
- `.agents/skills/visual-design-qa/SKILL.md`
- `.agents/skills/quality-engineering/SKILL.md`

The required sequence is preflight → discovery → product definition → IA/journeys → brand direction → design system → screen/prototype validation → accepted handoff → implementation → exact-SHA functional/visual/accessibility verification → release readiness and documentation.

## 5. Dama Gostar design-gate assessment

| Gate | Evidence observed | Status |
|---|---|---|
| G0 Preflight | Project rules, project profile, current PR #48, issue #35, existing UX docs, local Skills and current source pages inspected | PARTIAL — hosting/authority and several project dependencies remain unknown |
| G1 Discovery / product definition | Issue #35, PRD, content baseline, competitive research and owner feedback exist | PARTIAL — client-confirmed service taxonomy/content and final approval authority remain open |
| G2 IA / journeys | Sitemap, UX architecture/journeys, public/admin UX specs and wireframes exist | PARTIAL — reconcile candidate journeys against confirmed client services; admin remains design-only |
| G3 Brand / design system | Canonical logo/banner constraints, brand color implementation, design-system v1 and motion/component specs exist | PARTIAL — final digital token/contrast verification and accepted full visual direction remain open |
| G4 Screens / prototype / handoff | Art-direction v2, Home composition, wireframes, Figma/MagicPath exploratory records exist | BLOCKED — local Skills require accepted visual direction and complete responsive handoff before material UI implementation; Figma/MagicPath records are not automatically approved design sources |
| G5 Implementation | Current public UI exists on PR #48 | IN PROGRESS / NOT ACCEPTED — implementation is not evidence of accepted handoff or completion |
| G6 Verification | Source assertions exist; exact-head Actions attempts fail before exposing executable steps; no current rendered full-page evidence | BLOCKED / NOT VERIFIED — no test/CI/browser/accessibility PASS established for exact head |
| G7 Release | PR #48 Draft/open; no merge or Production action | NOT READY |

## 6. Required UX/UI control evidence

The project must maintain evidence for applicable controls:

- UX-01: user roles, jobs and critical journeys.
- UX-02: IA, navigation and terminology.
- UX-03: forms, records and action semantics.
- UX-04: semantic tokens and reusable component patterns.
- UX-05: responsive viewport evidence.
- UX-06: keyboard and accessibility baseline.
- UX-07: empty/loading/error/success/permission states.
- UX-08: design-to-code deviations and visual regression review.
- UX-09: Critical/High UX defects closed or an authorized, time-bounded exception.
- UX-10: approved design source/version and handoff ownership.

For UI changes, use `templates/ux-ui-review.md` and the project-specific UX review record. Every screenshot must identify route, state, viewport, browser, environment and exact SHA. A source review, Preview READY state, conceptual illustration or one screenshot cannot substitute for full task, responsive and accessibility verification.

## 7. Immediate safe sequence

1. Reconcile the current sitemap, audience/task matrix and service taxonomy against confirmed client facts; label unknowns and publication gates.
2. Complete a section-by-section Home storyboard and page-template/component inventory without inventing content or services.
3. Reconcile the existing visual directions and owner feedback; obtain explicit acceptance of one complete direction, not merely a code-level styling preference.
4. Complete desktop/mobile critical screens, interaction states, RTL/accessibility notes and component/token handoff.
5. Only after G4 acceptance, continue material UI implementation in small increments with tests and exact-SHA CI.
6. Restore reliable Actions execution without weakening workflows; then perform browser screenshots, keyboard, screen-reader, zoom/reflow, contrast and visual QA.
7. Update control register, event log, handoff, PR and Notion with evidence and exact SHA. Keep PR Draft until all applicable gates pass.

## 8. Boundaries

- This document is a source-read assessment, not an independent audit PASS.
- No client service claims, content, visual direction, public page or business fact is approved by this document.
- No application code, design tokens, canonical brand artwork, backend/API/database/auth, Vercel configuration, DNS/domain, billing, Production, merge or access settings were changed.
- No exception to central controls or project quality gates is requested or granted.
