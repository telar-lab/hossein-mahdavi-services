# Vercel Deployment and Release Policy

**Project:** HM-SERVICE-001 — Dama Gostar  
**Effective date:** 2027-01-01  
**Status:** Mandatory project control; supersedes the 2026-12-26 per-SHA pre-Production approval restriction.

## Owner authorization

The project owner has delegated normal engineering and all non-Production execution to the technical agent when the action is judged correct, safe, tested and compliant with the Telar Otragh Lab Engineering System and project Skills. This includes feature-branch pushes, PR updates, GitHub-hosted CI, Preview builds, and Staging preparation/deployment/validation after the applicable prerequisites are satisfied.

A separate explicit owner approval is mandatory only for Production release actions. The Production branch must remain frozen until Staging validation, defect closure, independent review and final product acceptance are complete. Before any Production-branch merge or publication, present the exact SHA, target, release/migration plan, evidence and rollback plan to the owner and obtain approval.

## Environment boundaries

### Preview
- Permitted for engineering review and automated validation.
- Must not expose unapproved service claims, articles, portfolio/media, public request intake or real customer data.
- Keep review-only content noindex and use fail-closed feature flags.
- A Preview deployment is not Staging acceptance or Production release.

### Staging
- Permitted once the relevant Issue #42 privacy, security, host/runtime, isolation and data-handling prerequisites are evidenced.
- Use isolated Staging resources and synthetic test data.
- Do not send real SMS, activate providers, collect public customer requests, or expose private media/public CMS content unless the specific capability has passed its own controls.
- Record exact SHA, deployment URL/ID, environment configuration fingerprint (never secrets), test runs, defects, retests, backup/restore and rollback evidence.
- Staging behavioral acceptance is a required release gate, not a substitute for CI.

### Production
- No Production-branch merge, Production deployment/promotion, domain/DNS/alias cutover, production data migration, live provider activation or other irreversible Production operation without explicit owner approval after all prior gates pass.
- The approval must identify the exact SHA, target environment, action, timing/operator, migration and rollback plan.
- No action is implied by green CI, Preview success or Staging deployment alone.

## Regression gates

Every material increment has three distinct gates:
1. Source/local checks as useful for fast feedback.
2. GitHub-hosted Web, Browser, Backend and Documentation workflows applicable to the change, all passing on the exact final SHA.
3. Behavioral regression and acceptance on the exact released Staging SHA.

Never reuse a previous SHA's green result after another commit. Never remove, skip, mute or weaken tests to obtain a green result. Browser API interception is frontend contract evidence only, not live Laravel/MySQL/Sanctum integration.

## Execution and continuity

Issue-first, branch/PR-based work is mandatory. Merge order must respect the PR dependency graph; children cannot be merged ahead of parents. After any non-Production integration merge, reconcile base/head and rerun applicable checks on the exact resulting SHA.

Synchronize repository Project Status, Current Handoff, Event Log, Control Register, Dependencies, Sprint/Regression baseline, relevant Issues/PRs and Notion. Preserve historic evidence and append superseding checkpoints. Documentation drift is a defect.

## Historical supersession

The 2026-12-26 rule required exact owner approval before every push or Preview because automatic Vercel deployment suppression could not be independently read back. The owner's 2027-01-01 standing authorization supersedes that per-SHA pre-Production approval requirement. The Production approval gate is unchanged in principle and remains mandatory.
