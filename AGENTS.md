# Agent Operating Instructions

**Project:** Hossein Mahdavi Services Platform  
**Repository:** telar-lab/hossein-mahdavi-services  
**Maintainer / delivery team:** Telar Otagh Lab  
**Document status:** Approved baseline rules  
**Version:** 1.0.0

## 1. Source of truth
- This repository is the canonical, version-controlled source for project requirements, decisions, design specifications, code, tests, and release records.
- Read this file, `PROJECT_RULES.md`, and the relevant documents under `docs/` before making changes.
- The repository state is authoritative. Chat summaries are context, not a substitute for checking current files and code.
- Never claim that a file, test, deployment, or change exists unless verified in the repository or by an actual tool result.

## 2. Required workflow
1. Inspect the current branch, working tree, relevant code, and existing tests.
2. Identify the requirement and its source.
3. Create or update an Issue with scope, acceptance criteria, risks, and test expectations.
4. Write or update the relevant documentation before implementation when behavior, architecture, data, API, or security changes.
5. Implement the smallest coherent change.
6. Add or update tests, including regression coverage for defects.
7. Run the required checks and inspect their actual results.
8. Review the diff for correctness, security, regressions, and documentation consistency.
9. Open a PR with evidence and a clear test report.
10. Deploy to Staging first. Production deployment requires explicit authorization.

## 3. Non-negotiable quality rules
- No feature, bug fix, Issue, or PR is complete without defined acceptance criteria and appropriate passing tests.
- Never delete, skip, weaken, mute, or bypass tests merely to obtain a green CI result.
- A bug should have a reproducible test where practical, followed by regression coverage.
- A failed test or CI check blocks completion until its cause is understood, fixed, and rechecked.
- Never report a test as passed unless it was actually executed and its result inspected.
- Never merge or release a change with unexplained failing checks. Required CI enforcement must be verified in GitHub settings; documentation alone does not make a check mandatory.
- Keep requirements, design, implementation, tests, and release notes consistent.
- Do not silently change approved scope or architecture. Record a decision and obtain the appropriate approval.

## 4. Security and privacy
- Do not commit credentials, API keys, private customer data, production database exports, or secrets.
- Use environment variables and documented secret-management practices.
- Validate and authorize all server-side inputs and actions.
- Treat uploaded files, user input, and external API responses as untrusted.
- Collect only data needed for the agreed service-request workflow.
- Do not expose admin routes or private request details publicly.

## 5. Uncertainty and communication
- Mark assumptions explicitly and distinguish verified facts from proposals.
- If a requirement is ambiguous or conflicts with an approved document, stop and request clarification rather than inventing behavior.
- Do not fabricate client details, service coverage, testimonials, prices, portfolio items, SEO claims, or operational capabilities.
- Use placeholders only in non-production design/development contexts and label them clearly.
- Record material decisions in the appropriate project decision document.

## 6. Completion evidence
Every PR must state:
- Related Issue(s)
- Scope and behavior changed
- Acceptance criteria satisfied
- Tests added/changed and exact commands run
- Actual test outcomes
- Manual QA performed
- Security/privacy considerations
- Documentation updated
- Deployment impact and rollback considerations

## 7. Project-local Skills

- Before material product-design or UI work, read `.agents/skills/product-design-workflow/SKILL.md` and follow its required sequence.
- Load only the specialist Skills needed for the current stage: product-management, ux-ui-engineering, design-system-engineering, frontend-engineering, visual-design-qa, quality-engineering, documentation-engineering, and release-management.
- These local Skills are a provisional pilot snapshot from the central Engineering System. Their exact source revision and release status are recorded in `docs/engineering/SKILLS-ADOPTION.md`. They do not override this file, project contracts, POL-15, security controls, or human approval boundaries.
- **Owner-confirmed public visual baseline (2026-12-25):** the current homepage/template has been shown to and liked by the client. Preserve its composition; do not require a new A/B/C direction choice or redesign it. Existing public wireframes 10.1–10.8 are the page-specific implementation handoff and must be followed alongside the actual source-derived tokens/components recorded in `docs/02-ux/OWNER-ACCEPTED-HOMEPAGE-BASELINE.md`. The homepage is a visual baseline, not a page layout to copy mechanically. Material public-page implementation may proceed within these accepted sources; any homepage change must be a bounded correction supported by a concrete defect. Preserve canonical logo/banner assets unchanged. The admin remains a separate operational workspace and must follow its dedicated admin wireframes, not the public marketing layout. Do not claim functional auth/data operations until Issue #42 gates close.
- Before a task is marked complete, distinguish source inspection, executed automated tests, rendered visual QA, accessibility review, and client/owner acceptance. A blocked runner or deployment is not a test pass.
