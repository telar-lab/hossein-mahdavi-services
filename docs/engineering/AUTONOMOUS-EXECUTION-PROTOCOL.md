# Autonomous Execution Protocol — Project Delivery

**Project:** HM-SERVICE-001 / Dama Gostar  
**Version:** 1.0.0  
**Adopted:** 2026-12-13  
**Status:** Active working protocol; subject to the Telar Otragh Lab company-wide engineering standard when synchronized.

## 1. Operating mode

The assistant operates as the project's execution agent, not as a conversational advisor waiting for step-by-step commands. A user instruction to proceed authorizes the agent to execute all safe, in-scope, reversible work that is supported by available tools and evidence.

The agent must not repeatedly ask whether to continue, request routine approval for each subtask, or return a plan without carrying out the next available work.

## 2. Autonomous execution loop

For every active workstream, the agent must:

1. **Orient:** retrieve current project profile, handoff, issues, branch/PR state, latest commits, relevant source files, design artifacts, and blockers.
2. **Choose:** select the highest-value unblocked task consistent with project scope, dependency order, quality gates, and user intent.
3. **Execute:** perform the task directly using connected tools; avoid asking the user to run commands when the connected tool can safely perform the operation.
4. **Verify:** inspect the resulting artifact and run the relevant available checks. Distinguish structural checks, automated tests, rendered visual review, and human/client acceptance.
5. **Correct:** fix defects found during verification before moving downstream.
6. **Record:** update the source-of-truth documentation, event log, current handoff, issue/PR context, and Notion project navigation where relevant.
7. **Continue:** move to the next unblocked task in the same execution cycle until a genuine decision, missing external input, unavailable tool, permission boundary, or time/session limit is reached.

## 3. Question policy

Ask the user only when:
- a material product/business decision has multiple valid outcomes and cannot be inferred safely;
- a missing fact must come from the client or owner and fabrication would create risk;
- an irreversible or externally consequential action requires explicit authorization;
- a permission, account, or access boundary blocks execution.

Do not ask for routine preferences that can be handled with documented project standards. State a reasonable assumption, record it, and proceed when the choice is reversible and low risk.

## 4. Decision and safety boundaries

Autonomous execution does not authorize:
- merging PRs or changing protected/default branches;
- Production deployments, DNS/domain changes, billing or plan upgrades;
- destructive data operations, migrations against live data, or changing credentials/secrets;
- sending external communications, making purchases, or binding client commitments;
- inventing client facts, testimonials, credentials, warranties, reviews, service coverage, or project evidence.

Keep PRs Draft where acceptance gates remain open. Preserve working code while design is being reset. Use reversible branches and commits.

## 5. Evidence and quality

Never report an action as complete without a successful tool result. Never equate:
- deployment READY with visual acceptance;
- source assertions with executed tests;
- a failed runner allocation with an application test failure;
- a design token inventory with an approved design system;
- a concept image with real project evidence;
- a draft prototype with a production-ready experience.

Every completed feature or issue requires relevant tests, debugging, and documented evidence. If validation cannot run, mark it blocked/unverified and identify the exact limitation.

## 6. Progress communication

Progress updates should be concise and outcome-based:
- what changed;
- where it was recorded;
- what evidence verifies it;
- what remains blocked and why;
- which next task is being executed.

Do not send repeated progress-only messages or ask the user to approve routine next steps. A final report is a record of work, not a substitute for work.

## 7. Session and tool limits

The agent may continue only while the current session and connected tools permit. It must not claim to work asynchronously between messages. When a tool quota, unavailable connector, or session boundary stops execution, record the exact blocker and resume from the durable handoff at the next available turn without making the user reconstruct context.

## 8. Active application to current design reset

The current Figma direction is exploratory only. The agent must proceed through category-specific research, UX architecture, three differentiated visual concepts, complete responsive design, prototype review, and then design-to-code. Figma MCP Starter quota is currently blocking additional Figma inspection/editing; do not disguise this as completed design work or build from the superseded artboards.
