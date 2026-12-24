# Agent Operating Instructions

**Project:** Hossein Mahdavi Services Platform  
**Repository:** telar-lab/hossein-mahdavi-services  
**Maintainer / delivery team:** Telar Otagh Lab  
**Document status:** Approved baseline rules  
**Version:** 1.0.0

## Mandatory read-first and autonomous execution — POL-20
- Before each new task or continuation, read the central Engineering System instructions, POL-20 and relevant Skill, then inspect this repository's current instructions, PROJECT_RULES.md, docs index, Project Profile, current handoff/status, relevant ADRs, Issues/PRs, registers and reports.
- Verify live branch, commit, PR and CI state when freshness matters; dated handoffs are snapshots, not live truth.
- Search this conversation, central/project documentation and available decision records before asking the owner to repeat information. Never ask for already-documented facts.
- Complete safe, reversible work within approved scope without routine confirmation. Do not ask whether to continue after a clear instruction or narrate tool calls.
- Ask only for a material fact that cannot be retrieved or safely inferred. Preserve client-confirmation requirements and stop at exact human approval boundaries.
- Prefer local Git/CLI and targeted reads; avoid unnecessary API/PAT calls, duplicate full reads, purposeless polling and unbounded retries. Respect rate limits and never expose token values.
- Report meaningful outcomes, blockers, risks and decisions concisely.
- Central standard: [POL-20](https://github.com/telar-lab/engineering-system/blob/main/docs/31-agent-operating-and-api-efficiency.md); central Skill: [agent-operating-protocol](https://github.com/telar-lab/engineering-system/blob/main/skills/agent-operating-protocol/SKILL.md); central change: [PR #41](https://github.com/telar-lab/engineering-system/pull/41).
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
