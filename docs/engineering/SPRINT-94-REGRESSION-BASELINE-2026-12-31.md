# Sprint #94 — Execution Plan and Regression Baseline

**Reviewed:** 2026-12-31  
**Repository:** telar-lab/hossein-mahdavi-services  
**Parent Issue:** #94 — OPEN / NOT ACCEPTED  
**Current active PR:** #110 — OPEN / DRAFT / UNMERGED  
**Exact pushed/tested baseline head:** `4e2d32d1da4d9693e1ad59e0453392537f95b293`  
**Detached P0 candidate (not tested):** `d3f11774b081063e713fcb88f1d38357f0b229aa`

## 1. Sprint purpose and boundary

Complete Local-first public website and admin UI inspection/conformance without waiting for hosting or Laravel Staging. This sprint does not authorize backend contract changes, real SMS, public intake/CMS activation, host changes, merge, Preview/Production deployment, DNS or operational activation.

Mocks are allowed only as controlled test interception. Mock-backed browser tests prove frontend behavior against the contract, not live API persistence or authentication integration.

## 2. Priority queue

| Priority | Issue | Work | Exit evidence |
|---|---|---|---|
| P0 | #109 / #111 | Resolve dashboard lint failure; investigate minimatch advisory; exact-head CI | Web + Browser + Docs all green on one SHA; independent source review |
| P1 | #109 | Request list/search/filters/date/pagination/detail/history/status conflict/retry | Contract review, tests and accepted behavior; live integration explicitly separate |
| P1 | #111 | Five KPIs, canonical filter links, recent-request detail links, loading/empty/error/retry, responsive | DTO-aligned UI and Playwright acceptance |
| P1 | #104 | Reproduce owner-reported mobile menu clipping | Device/browser/orientation/viewport/screenshot and manual iOS acceptance |
| P1 | #112 | Public/admin route-to-wireframe/API/content/editor/SEO/redirect conformance | Traceable matrix, exact CI, manual G4 and content approvals |
| P0 release | #42 | Privacy/security/runtime/host/isolation/media/worker/backup/Staging | Evidence per control, independent review and owner acceptance |
| P2 | #105 | Review 28-row requirement matrix and evidence links | Every row points to source, behavior, test, exact SHA, acceptance and gap |
| P2 | #108 | Qualified technical review for articles | Owner-approved reviewer policy and revision-bound approval control |

## 3. Regression coverage inventory

### Public routes and content
- Home, About, Services listing/detail, Portfolio listing/detail, Blog listing/article detail, Contact, Service Request.
- Validate approved-content boundaries, review-only/noindex routes, 404, loading/empty/error states, canonical/robots/sitemap behavior.
- Public CMS, article publication, media delivery and request intake remain fail-closed until their separate gates pass.
- Do not publish unapproved service claims, portfolio work, media or articles.

### Admin routes and workflows
- Login/session guard, dashboard, request list/detail/history, Services, Portfolio, Articles and General Settings.
- Request workflow coverage: name/normalized-phone search, status/service/date filters, allowed sorting, bounded pagination, query-string restore/back navigation, private detail/history, append-only events, server-authoritative status transition, 409 refresh, transient failure and retry.
- Dashboard coverage: five KPI values including zero, canonical filter destinations, recent-request links, loading/empty/error/retry and responsive layout.
- Test fixtures/API interception do not prove live Laravel/MySQL/Sanctum integration.

### Responsive and accessibility
- Existing viewport/reflow matrix: 320, 375, 430, 768, 1024, 1440 and 1920 CSS px.
- Targeted short viewport: 320×360; mobile navigation internal scroll, sticky title/close control and no horizontal overflow.
- Public/admin navigation and route reflow; RTL alignment and LTR phone/reference fields.
- Keyboard skip-link, visible focus and reduced-motion checks.
- Chromium axe WCAG 2.2 AA; Firefox/WebKit axe cases are configured as expected skips and must not be reported as passes.
- Owner iPhone 13 Pro report is still NOT REPRODUCED until browser/version, orientation, viewport and screenshot/recording are supplied.

## 4. Exact-head regression result — pushed baseline

SHA: `4e2d32d1da4d9693e1ad59e0453392537f95b293`

| Workflow | Run | Outcome |
|---|---:|---|
| Documentation Quality | #52853803641 | PASS |
| Browser Quality | #52853803582 | PASS |
| Web Quality | #52853803606 | FAIL — 65 source tests passed, then ESLint `react-hooks/set-state-in-effect` at `src/app/admin/page.tsx:83`; typecheck/build skipped |

Dependency audit on the preceding Web run identified the nested minimatch 11.0.12 advisory GHSA-p9q2-3w37-w9wr. Further advisory research also identified GHSA-j45f-28x4-x885, requiring minimatch 11.0.31 or later, and the related nonrecursive matcher dependency. The detached candidate updates minimatch to 11.0.31, @isaacs/nonrecursive-glob-match to 1.1.14 and brace-expansion to 5.1.6; the root minimatch 3.1.5 remains unchanged.

### Detached candidate — not a test result

Candidate SHA: `d3f11774b081063e713fcb88f1d38357f0b229aa` (parent `4e2d32d1da4d9693e1ad59e0453392537f95b293`).

- Dashboard initial load is deferred through a Promise chain; refresh/retry remains explicit; stale/unmounted responses are ignored.
- Dependency lock entries and a regression assertion are updated.
- No local npm ci/tests or GitHub Actions run has been executed on the candidate. Treat all candidate checks as NOT RUN.
- Exact-SHA push approval and Vercel Preview-suppression verification are required before pushing. Do not infer CI or Preview status from the previous SHA.

## 5. Definition of done for Sprint #94

- [ ] All public/admin routes and states inventoried with route/component/API/test references.
- [ ] P0/P1 issues accepted with evidence or explicitly blocked on owner/client input.
- [ ] Web, Browser and Documentation Quality green on the same final SHA for each code increment.
- [ ] TypeScript and production build actually ran; no fail-fast omission.
- [ ] Browser evidence artifacts reviewed; skips explained.
- [ ] Manual visual QA, iOS Safari/Android Chrome, zoom/reflow and owner-device checks recorded separately.
- [ ] Content/legal/technical approvals are not inferred from code or automation.
- [ ] PR ancestry and base-branch dependency chain reconciled before merge.
- [ ] Handoff/status/event/control/dependency docs and Notion synchronized.
- [ ] No merge, Preview/Production, DNS/host or operational activation without separate explicit authorization.

## 6. Handoff rule

A future agent must first read this file, Project Status, Current Handoff, Event Log, Control Register, Dependencies, Issues #94/#109/#111/#112/#104/#42/#105/#108 and PR #110. Verify live branch HEAD and exact-head CI before acting. Never infer current state from old comments or previous CI runs. Pre-Production branch updates and Preview/eligible Staging actions are covered by the owner's 2027-01-01 standing authorization; explicit owner approval is reserved for Production-branch merge/release after Staging acceptance.

## 7. Verified PR dependency graph and branch governance — 2026-12-31

### Current PR stack readback

| PR | Purpose | Base branch | Head branch / exact SHA | Exact-head CI | State |
|---|---|---|---|---|---|
| #79 | Public frontend | main | feature/79-original-blog-library / a11e28a87bfa237bd6dfc8cec3dd2931b00c3d4b | Web #52272415486, Browser #52272415400, Docs #52272415424 PASS | Draft/open |
| #87 | Admin console | PR #79 branch | feat/phase1-admin-console / c93f36ac1c4b08940fd1365947953bffda6f407e | Web #52486605582, Browser #52486605672, Docs #52486605595 PASS | Draft/open |
| #88 | Public CMS integration | PR #87 branch | feat/88-public-cms-integration / a015529bb161a47bab7feb62c1326887c6bc4ac7 | Web #52533719918, Browser #52533719898, Docs #52533719905 PASS | Draft/open |
| #85 | API contract | docs/42-lifecycle-idempotency-audit | docs/phase-1-customer-notification-sms-architecture / c921b228abe0b6d0024f0e9e45775ed8a99cd1ee | Docs #52486574061 PASS | Draft/open |
| #86 | Laravel backend | PR #85 branch | feat/phase1-laravel-request-domain / a7c0466e6f847b1041734198e624dcc8d822da14 | Backend #52487859290, Docs #52487859446 PASS | Draft/open |
| #89 | Notification worker | PR #86 branch | feat/89-notification-worker-core / ada3c53796141b111486c953905949a0bb6b2949 | Backend #52511728530, Docs #52511728516 PASS | Draft/open |
| #106 | Responsive/navigation fix | shared #94 base | fix/104-responsive-navigation-regression / 15e87d6495f9c0300c482293ed05ec22fd4b4940 | Web #52788386794, Browser #52788386787 PASS | Draft/open |
| #107 | Requirement matrix | shared #94 base | docs/105-phase1-requirement-implementation-matrix / 2df0bd3b9b4c6ae379c4b0d342252ed58caa6646 | Docs #52794646536 PASS | Draft/open |
| #110 | Admin request workflow/dashboard increment | shared #94 base | feat/109-admin-request-detail-history-filters / e78a2cf21cbb3192fdf4f5925c27103fa2e2e862 | Docs #52849963732 PASS; Browser #52849963773 PASS; Web #52849963736 FAIL | Draft/open |

The first stack is #79 → #87 → #88. The backend stack is #85 → #86 → #89. The independent Sprint #94 delivery branches #106/#107/#110 target shared base fix/94-admin-module-heading-regressions. Do not merge a child before its parent. After any authorized merge, reconcile each child base/merge-base and rerun exact-head checks.

### Branch protection readback

As of this check, GitHub API reports protected=false and required status checks enforcement off for:
- main — a03d92bcb0641ef04a9918cb415603df199d483a
- fix/94-admin-module-heading-regressions — fa634367fa52053fc4ce6d32e9de144da2d89c76
- feat/109-admin-request-detail-history-filters — e78a2cf21cbb3192fdf4f5925c27103fa2e2e862

Issue #33 remains the governance task. Do not claim CI is enforced by branch protection; current checks are workflow evidence, not protected-branch enforcement. Any settings change requires repository-owner/admin authorization and is outside this sprint's code scope.

### Integration caution

All listed PRs remain Draft/open/unmerged. Their green workflows validate only their recorded exact heads and their own scope; they do not prove integrated stack behavior or live hosting. PR #86 still has the committed composer.lock / deterministic install merge gate. #42, G4, manual acceptance, privacy/security, host/isolation and release authorization remain independent blockers.

## Candidate lockfile correction — 2026-12-31

A final readback found that the previous detached docs synchronization tree had retained the earlier brace-expansion 5.1.4 entry despite the prior lock-correction commit in its parent chain. This has now been corrected in the new detached candidate `d3f11774b081063e713fcb88f1d38357f0b229aa`: minimatch 11.0.31 requires `@isaacs/nonrecursive-glob-match@^1.1.14` and `brace-expansion@^5.1.6`; the lockfile now pins matcher 1.1.14 and brace-expansion 5.1.6 with matching registry integrity values. Root minimatch 3.1.5 remains unchanged. The regression test now asserts both exact versions and dependency ranges. JSON/static readback confirms the candidate tree; npm ci/audit and all CI remain NOT RUN.


## Authoritative exact-head validation — 2026-12-31

- Exact pushed branch and PR #110 head: `ded84461c3d0f2b1a645a56f995b93f4c7d13553`.
- Web Quality #52858085613: SUCCESS — `npm audit --audit-level=high` found 0 vulnerabilities; 66/66 source-level tests passed; ESLint passed; TypeScript passed; Next.js production build passed.
- Browser Quality #52858085596: SUCCESS — 108 Playwright tests across Chromium, Firefox and WebKit; 104 passed, 4 expected skips, 0 failed. Chromium axe WCAG 2.2 AA passed; Firefox/WebKit axe cases were expected skips.
- Documentation Quality #52858085565: SUCCESS — 7 Python documentation/policy tests passed; required-file, UTF-8 and local-link validation passed.
- Browser evidence artifact #18285182229 (`dama-gostar-browser-evidence`) is attached to this exact SHA. It contains 18 public screenshots (About, Blog, Contact, Home, Portfolio, Services at 1440/768/360 widths); no trace files or admin screenshots. The inspected Home, Services and Contact captures show coherent RTL responsive layout. Services intentionally remains in a prepared/pending-content state; proposed service content is not public until owner/client approval.
- Non-blocking maintenance warnings: Node 20 action deprecation notices, runtime/dependency deprecations (`punycode`, `url.parse()`) and one npm cache reservation race. None failed CI.
- PR #110 remains OPEN/DRAFT/UNMERGED; Sprint #94 remains OPEN/NOT ACCEPTED. #109 is not accepted without live Laravel/MySQL/Sanctum integration and persistence evidence. #111/#112 still require manual rendered/accessibility/content review and owner/client G4. No merge or deployment.
### Exact-head regression matrix

| Check | Exact run | Result |
|---|---:|---|
| Web Quality | #52858085613 | PASS — audit 0 vulnerabilities; source 66/66; lint, TypeScript, build pass |
| Browser Quality | #52858085596 | PASS — 104 passed / 4 skipped / 0 failed |
| Documentation Quality | #52858085565 | PASS — 7 tests and docs validation |

Browser artifact #18285182229 has 18 public screenshots at 1440/768/360 for six public routes; no admin screenshots or traces. Chromium axe WCAG 2.2 AA passed; Firefox/WebKit axe skipped. This matrix applies only to exact SHA `ded84461c3d0f2b1a645a56f995b93f4c7d13553`; it does not prove live backend integration, integrated PR stack, owner-device or G4 acceptance.



## AUTHORITATIVE EXECUTION CHECKPOINT — 2027-01-01

**Owner authorization:** ordinary engineering, non-Production branch/PR operations, GitHub-hosted CI, Preview and eligible Staging work are delegated. Explicit owner approval is reserved for Production-branch merge and Production release after Staging acceptance.

**PR #110 current branch:** `feat/109-admin-request-detail-history-filters`  
**Current branch HEAD:** `d5986a924ae9de93c0908dd12caf8f9d48eaad69`  
**PR #110:** OPEN / DRAFT / UNMERGED; base `fix/94-admin-module-heading-regressions`.  
**Sprint #94:** OPEN / NOT ACCEPTED.

### Implemented candidate increment
- Fixes stale-response race in `src/app/admin/requests/page.tsx` using request-version guards for success/error/finally and unmount invalidation.
- Adds Playwright regression that resolves the newer filtered result before the older request and asserts the visible desktop request table retains the new result.
- Updates Issue #109 roadmap and PR #110 description with current behavior, limitations and release protocol.
- Source commit: `10f3179e97a1d96a0ce85724f86e039cc026c5d5`.
- Documentation/test refinement head before governance sync: `609ad7a4393fe4a9ec19aadee099d51bd46e26bd`.
- Governance updates to Project Rules, Development Workflow and Vercel policy are now committed through `d5986a924ae9de93c0908dd12caf8f9d48eaad69`.

### Validation truth
- Previous exact-head green Web/Browser/Documentation results apply to `ded84461c3d0f2b1a645a56f995b93f4c7d13553` only.
- GitHub reported zero workflow runs and zero check-runs for `609ad7a4393fe4a9ec19aadee099d51bd46e26bd`. The governance commits are newer still; exact-head CI must be rechecked and is not presumed green.
- No local test execution is claimed for the new regression.
- PR #110 remains Draft/open/unmerged. No Staging deployment or live backend integration has occurred.

### Ordered next actions
1. Resolve why the path-filtered PR workflows did not appear for the previous candidate; verify workflow dispatch/synchronization behavior and obtain Web, Browser and Documentation results on one exact current SHA.
2. Inspect run jobs, logs and artifacts; fix any failures in a new commit and rerun all applicable checks.
3. Continue #109/#111 manual admin UX/accessibility and API DTO review; complete #104 device reproduction, #112 content/editor/redirect conformance, #105 28-row evidence matrix and #108 qualified article-review control.
4. Complete #86 committed Composer lockfile + locked-install reproducibility, then Issue #42 live API, privacy/security, host/runtime/isolation, private media, worker/provider and backup/restore controls.
5. Only after applicable pre-Staging gates are evidenced, deploy isolated Staging with synthetic data and perform behavioral regression, independent review, rollback verification and final product acceptance.
6. Present exact Production SHA and release/rollback plan for explicit owner approval. Keep the Production branch frozen until approval.

Historical completion percentages are not current measured progress. Recalculate only from Issue #105 evidence and M0–M7 acceptance gates.


## Autonomous continuous development checkpoint — 2027-01-01

### Exact current PR #110 evidence
- Current branch head before this documentation commit: `314022d859983034087092a9921782656149638b` (includes the request list/detail/history, dashboard alignment for Issues #109/#111, stale-response race guard, governance and continuity updates).
- Web Quality #53150361112 — SUCCESS: source tests **66/66**, dependency audit **0 vulnerabilities**, ESLint, TypeScript and Next.js production build all passed.
- Browser Quality #53150361163 — SUCCESS: **107 passed / 4 skipped / 0 failed** across Chromium, Firefox and WebKit. Browser regression includes dashboard links/states, request list/detail/history, responsive behavior, accessibility and stale-response protection.
- Documentation Quality #53150361127 — SUCCESS.
- These runs validate the exact SHA above only. The new documentation commit will require fresh exact-head checks. PR #110 remains Draft/open/unmerged; browser tests use mocked API responses and do not establish live Laravel/MySQL/Sanctum integration.

### Reconciled active work and dependencies
- Issue #109 request management and Issue #111 dashboard have implementation candidates in PR #110; they remain open pending independent review, API contract/live integration evidence and manual G4.
- Issue #108 publication gate is implemented as a backend candidate in PR #113 (PHP 8.4/MySQL 8 each 75 tests / 2,334 assertions; Docs pass) and admin UI candidate PR #115 (Browser 106 passed / 4 skipped; Web/Docs pass). Both reviewer allowlists and both public CMS switches remain empty/false; eight educational articles remain non-public.
- PR #114 removes unauthenticated draft preview paths and passed exact-head Web/Browser/Docs; Browser 104 passed / 4 skipped.
- PR #88 public CMS integration passed exact-head Web/Browser/Docs; Browser 59 passed / 4 skipped. Public sitemap is derived from filtered API content; CMS flags remain off.
- PR #116 redirect lifecycle candidate has 5 commits / 10 files and passed PHP/MySQL (78 tests / 2,355 assertions) plus Docs on its old base. It is not rebased onto current PR #113 head `057d2233b3294ff9950854b5fdb9eefdfd31c18c`; it must be reconciled and revalidated before integration.
- PR #86 committed Composer lock and locked install/audit have passed (PHP/MySQL 68 tests / 2,278 assertions each; Docs pass); it remains open/draft and requires independent review and downstream integration.
- Issue #104 remains open because owner-device clipping cannot be reproduced without the owner's device/browser/orientation/viewport evidence; generic responsive CI is not a substitute.
- Issue #105's 28 rows are traceability only, not 28 accepted features or a defensible completion percentage. Reconcile against current source, exact-SHA tests, live integration and G4 evidence before publishing progress.

### Release boundaries
- Issue #42 remains OPEN/BLOCKING for legal basis/privacy/retention, actual AzarOnline Node/Passenger/Next SSR and worker/private-storage capability, Dama/Otragh process/filesystem/database/secrets isolation, Sanctum/CSRF/CORS/session/rate limits, private media controls, provider/worker approvals, backup/restore, RPO/RTO, monitoring, incident response and rollback.
- No Staging or Production deployment is claimed. Staging is delegated once Issue #42 pre-Staging prerequisites are evidenced, with isolated synthetic data only. Production branch merge/release remains frozen until Staging tests, manual acceptance and explicit owner approval for the exact SHA and release/rollback plan.
- All open PRs remain unmerged; no public content, real customer intake, live SMS/provider, DNS or hosting activation occurred.

### Next execution order
1. Continue independent review and API-contract reconciliation of PR #110; keep #109/#111 open until accepted.
2. Rebase/reconcile PR #116 redirect lifecycle onto current PR #113 without losing approval hardening; rerun PHP, MySQL and Documentation Quality on the exact new head.
3. Integrate the PR #113/#115/#114/#88 content flow and prove live session/CSRF, empty-allowlist denial, stale-revision invalidation, public list/detail/category/sitemap exclusion, and redirect behavior in isolated Staging after #42 gates.
4. Continue Issue #112 route-to-wireframe-to-data/API-to-test conformance and Issue #105 evidence mapping; preserve fail-closed behavior and approved scope.
5. Close remaining Issue #42 operational/security gates with evidence before requesting Staging acceptance.

This checkpoint records current evidence and does not declare Sprint #94, any PR, or the product accepted. No completion percentage is asserted because the weighted M0–M7 evidence denominator is not yet reconciled.
