# Local-First Frontend Execution Plan and Progress Report

**Project:** HM-SERVICE-001 — Dama Gostar  
**Date:** 2026-12-30  
**Decision:** Local-first frontend completion; hosting/domain/production release remain final-stage activities.  
**Tracking issue:** [#94](https://github.com/telar-lab/hossein-mahdavi-services/issues/94)

## 1. Owner decision and delivery strategy

Continue product development without waiting for hosting, domain purchase, DNS or Laravel Staging. The immediate workstream is to run the existing Next.js application locally at `http://localhost:3000`, inspect the public website and admin workspace in a real browser, and complete frontend UX and behavior based on observed defects.

This is a sequencing decision, not a cancellation of infrastructure requirements. Staging, host capability/isolation checks, security/runtime validation and Production release remain required before live operation.

Do not create a replacement frontend or redesign the architecture merely to enable local inspection. Reuse the current repository, routes, design system, API contracts and CI.

## 2. Current implementation baseline

All PRs below are candidates, not merged release artifacts:

| Workstream | PR / issue | Current evidence | State |
|---|---|---|---|
| Public website foundation | [PR #79](https://github.com/telar-lab/hossein-mahdavi-services/pull/79) | Exact head `a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b`; Web, Browser and Docs workflows SUCCESS | Draft / open / unmerged |
| API contract | [PR #85](https://github.com/telar-lab/hossein-mahdavi-services/pull/85) | OpenAPI 3.1 contract inventory; docs validation recorded | Draft / open / unmerged |
| Laravel request-domain backend | [PR #86](https://github.com/telar-lab/hossein-mahdavi-services/pull/86) | Backend candidate; earlier exact-head evidence 68 tests / 2,278 assertions on PHP and MySQL; redirect lifecycle gaps remain | Draft / open / unmerged |
| Admin workspace | [PR #87](https://github.com/telar-lab/hossein-mahdavi-services/pull/87) | Exact head `c93f36ac1c4b08940fd1365947953bffda6f407e`; Web, Browser and Docs workflows SUCCESS | Draft / open / unmerged |
| Public CMS integration | [PR #88](https://github.com/telar-lab/hossein-mahdavi-services/pull/88) | Exact head `a015529bb161a47bab7feb62c1326887c6bc4ac7`; Web, Browser and Docs workflows SUCCESS | Draft / open / unmerged |
| Notification worker core | [PR #89](https://github.com/telar-lab/hossein-mahdavi-services/pull/89) | PHP 8.4 and MySQL 8 suites each 77 tests / 2,324 assertions on recorded exact head | Draft / open / unmerged |
| Admin document metadata | [PR #91](https://github.com/telar-lab/hossein-mahdavi-services/pull/91) | Exact head `876679624d9fc71254684866eb7528e77992a6b9`; Web, Browser and Docs workflows SUCCESS | Draft / open / unmerged |
| First-admin bootstrap | [PR #93](https://github.com/telar-lab/hossein-mahdavi-services/pull/93) | Current head `693237837b65f1a368c7ee0c5ff3311b207d217d`; PHP 8.4 and MySQL 8 each 77 tests / 2,337 assertions; Backend SUCCESS. Docs SUCCESS on immediately preceding documentation-bearing head; latest change was README wording only. | Draft / open / unmerged |

## 3. Sprint report

### Sprint 0 — Existing implementation and automated baseline

**Status: implementation candidates exist; automated baseline substantially green.**

- Public website routes and public content integration have been implemented behind fail-closed feature gates.
- Authenticated admin workspace and core management flows have been implemented as a candidate.
- Dedicated admin document metadata and noindex/nofollow behavior have regression coverage.
- Backend first-admin provisioning is implemented as an opt-in, non-Production-only command.
- No live administrator account was created.
- No real SMS provider, public intake, CMS publication, Production backend or domain/DNS was activated.

### Sprint 1 — Local execution and browser inventory

**Status: NEXT — not yet evidenced as completed.**

Tasks:
1. Confirm the repository's existing install and local-run instructions; avoid changing dependency versions without cause.
2. Confirm required local environment variables and safe defaults.
3. Start Next.js on port 3000 using the existing project setup.
4. Inventory every public route and every admin route that currently exists in the source.
5. Inspect each route in a browser and record loading, empty, error, success and unauthenticated states.
6. Verify desktop, tablet and mobile layouts, RTL behavior, navigation, focus, forms and keyboard access.
7. Record screenshots and a defect list with severity, reproduction steps and route ownership.

Acceptance: repeatable local startup, complete route inventory, and a browser-backed baseline. No claim of manual verification until the browser has actually been inspected.

### Sprint 2 — Public website UX completion

**Status: PLANNED.**

- Complete homepage, service listing/detail, portfolio listing/detail, blog listing/detail, contact/about and request-service experiences where present in the approved scope.
- Resolve responsive layout, visual hierarchy, typography, spacing, navigation and content consistency defects.
- Verify metadata, canonical behavior, robots, sitemap and 404 handling.
- Keep CMS disabled by default; use explicit local fixtures or controlled test data for UI inspection without exposing unapproved content.

### Sprint 3 — Admin workspace UX completion

**Status: PLANNED.**

- Inspect login and every existing admin module.
- Verify dashboard, service/category management, article management, portfolio management, request management, settings and other implemented modules against the actual route inventory.
- Complete list/detail/create/edit/archive/publish interactions where already in scope.
- Verify validation, confirmation, empty/loading/error/success states, responsive tables, navigation and accessibility.
- Use mock/test data only behind a clear development boundary. Do not invent credentials or connect the Preview to a nonexistent API.

### Sprint 4 — Frontend regression and integration readiness

**Status: PLANNED.**

- Run source-level tests, lint, type-check and production build.
- Run browser regression across supported engines and responsive viewports.
- Run accessibility automation and manual keyboard/zoom checks.
- Verify that test adapters/fixtures can be replaced by real API adapters without rewriting UI components.
- Keep backend contract gaps separately tracked; do not silently change API behavior to satisfy a frontend mock.

### Sprint 5 — Staging, hosting and release

**Status: DEFERRED TO FINAL DELIVERY STAGE.**

- Verify AzarOnline runtime, Node/Passenger/Next SSR, storage, worker feasibility, backups and Dama/Otragh isolation.
- Provision isolated non-production Laravel Staging and validate Sanctum cookie/CSRF/CORS/session/rate-limit behavior.
- Resolve privacy, retention, recovery, media and notification operational gates.
- Complete live Laravel-to-Next integration, manual G4 and owner/client acceptance.
- Only then authorize final hosting, domain/DNS and Production release actions.

## 4. Regression and CI evidence

Evidence below is tied to the listed commit heads. Suite counts are not additive because workflows overlap and cover different layers.

| Candidate | Regression evidence | Result |
|---|---|---|
| PR #79 | Web, Browser and Documentation workflows on `a11e28a...` | All SUCCESS; previously recorded browser suite 59 passed / 4 expected skips |
| PR #87 | Web, Browser and Documentation workflows on `c93f36a...` | All SUCCESS; browser suite 59 passed / 4 expected skips; Chromium axe WCAG 2.2 AA checks passed |
| PR #88 | Web, Browser and Documentation workflows on `a015529...` | All SUCCESS; browser suite 59 passed / 4 expected skips; screenshot/trace upload completed |
| PR #91 | Web, Browser and Documentation workflows on `8766796...` | All SUCCESS |
| PR #89 | Backend tests on PHP 8.4 and MySQL 8 | 77 tests / 2,324 assertions passed on each recorded environment |
| PR #93 | Backend Quality on current head `6932378...` | PHP 8.4.29: 77 tests / 2,337 assertions; MySQL 8: 77 tests / 2,337 assertions; SUCCESS |
| PR #93 docs | Documentation Quality on preceding docs-bearing head `76198f2...` | SUCCESS; subsequent current-head change was README wording only |

Automated CI is evidence of candidate code quality only. It is not proof of manual browser inspection, real API integration, production host compatibility, business-content approval or G4 acceptance.

## 5. Open defects and dependencies

- PR #86 redirect lifecycle: service slug redirect creation/resolution is incomplete; article/portfolio mutation atomicity and collision/self-loop/cycle rejection are not yet demonstrated. RED-005/RED-006 remain open.
- PR #88 CMS remains disabled by default. Existing articles and portfolio/service claims require approval before publication.
- Admin login cannot work in the existing Vercel Preview because no Laravel API origin is configured; the Preview CSRF endpoint returned HTTP 404. The Preview is not Laravel Staging.
- Login rate-limit values and session/recovery policy remain unapproved.
- PR #93 adds safe first-admin provisioning but has not created any account.
- Issue #42 remains OPEN/BLOCKING for runtime, privacy/security, host/isolation, Staging, operations and release gates.

## 6. Progress reporting rules

Do not invent or recalculate an overall completion percentage from PR count or CI status. The weighted Phase 1 progress value remains unchanged until the approved work breakdown and evidence-based acceptance criteria are reconciled.

Current progress can be stated qualitatively:
- Implementation: substantial candidate coverage exists across public frontend, admin, API and backend.
- Automated regression: green for the exact heads listed above, with the noted docs-head distinction for PR #93.
- Manual Local inspection: pending.
- Live API integration: pending.
- G4/client acceptance: pending.
- Staging/hosting/release: deferred and gated.

## 7. Immediate next action

Execute Issue #94: start the existing Next.js application locally, inspect the real public website and admin routes, record the route/visual/interaction regression baseline, and then fix the highest-priority frontend defects in small, testable PRs. Do not begin a new infrastructure project or broad redesign merely to make Local inspection possible.

## 8. Safety and release boundary

All PRs remain Draft/open/unmerged unless separately approved. This plan authorizes Local development and local browser testing only. It does not authorize Preview or Production deployment, merge, DNS changes, host mutation, real SMS, public intake activation, content publication or live administrator-account creation.
