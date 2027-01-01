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

## 8. Company project operations — POL-21 (2027-01-01)
- Company standard: [POL-21 — Project Operations & Portfolio Management](https://github.com/telar-lab/engineering-system/blob/main/docs/34-project-operations-management.md).
- Company Portfolio record: https://app.notion.com/p/448b73a448ec8131b7a4fa4e6abf6485.
- GitHub Project execution board: NOT CREATED / NOT VERIFIED; follow central Engineering System Issue #58: https://github.com/telar-lab/engineering-system/issues/58.
- GitHub Issues/PRs/Actions remain the canonical execution and evidence sources. Notion is a management summary and continuity surface; do not duplicate technical tasks there.
- Use async daily updates on the relevant Issue/PR (verified outcome, next action, blocker); weekly planning and a two-week iteration review are company defaults unless a more specific project plan supersedes them.
- Client status reports must be derived from signed scope, current Issues/PRs and exact-SHA QA evidence. Do not infer completion from merged code, route existence or Issue closure. Do not publish a progress percentage without approved deliverable weights and evidence.
- Scope, cost, dates, content publication, Staging/Production and client acceptance remain subject to existing project/client approval boundaries.


## 9. Agent operating and continuous development — POL-20 v1.1.0 / ACDP-01

- Central operating standard: [POL-20 v1.1.0](https://github.com/telar-lab/engineering-system/blob/main/docs/31-agent-operating-and-api-efficiency.md).
- Central continuous-development protocol: [ACDP-01 v1.0.0](https://github.com/telar-lab/engineering-system/blob/main/docs/35-autonomous-continuous-development.md).
- Mandatory agent instructions: [agent-operating-protocol Skill v1.1.0](https://github.com/telar-lab/engineering-system/blob/main/skills/agent-operating-protocol/SKILL.md).
- Before each task or continuation, read central and project instructions, Project Profile, current handoff, relevant Issues/PRs/ADRs and live CI state. Search existing records before asking the owner to repeat information.
- After each completed or triaged Issue/PR/Sprint, refresh the live queue and continue with the next highest-priority Ready/unblocked item in approved scope. Do not stop after one item or ask for another “continue” prompt.
- Continue independent work when one item is blocked. Avoid duplicate Issues/PRs and parallel task trackers; batch cohesive work into reviewable PRs.
- At real session/tool limits, update the exact-SHA handoff with completed evidence, active work, prioritized queue, blockers, approvals and next safe action. Do not imply background or infinite execution.
- Preserve all client scope, signed-contract, content-publication, privacy, security, hosting, Staging, Production, DNS, spend, secret, access and client-acceptance gates. ACDP grants no new authority.
