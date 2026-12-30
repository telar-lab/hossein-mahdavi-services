# Sprint #94 — Execution Plan and Regression Baseline

**Reviewed:** 2026-12-31  
**Repository:** telar-lab/hossein-mahdavi-services  
**Parent Issue:** #94 — OPEN / NOT ACCEPTED  
**Current active PR:** #110 — OPEN / DRAFT / UNMERGED  
**Exact tested head:** `e78a2cf21cbb3192fdf4f5925c27103fa2e2e862`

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

## 4. Exact-head regression result

SHA: `e78a2cf21cbb3192fdf4f5925c27103fa2e2e862`

| Workflow | Run | Outcome |
|---|---:|---|
| Documentation Quality | #52849963732 | PASS |
| Browser Quality | #52849963773 | PASS — 104 passed / 4 skipped / 0 failed; 108 executed; artifact #18282380875 |
| Web Quality | #52849963736 | FAIL — 65 source tests passed, then ESLint `react-hooks/set-state-in-effect` at `src/app/admin/page.tsx:83`; typecheck/build skipped |

Dependency audit finding: minimatch 11.0.0–11.0.24, GHSA-p9q2-3w37-w9wr, MODERATE severity, nested under @typescript-eslint/typescript-estree. Investigate compatible upgrade and lockfile impact; do not ignore or blanket-force an update.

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

A future agent must first read this file, Project Status, Current Handoff, Event Log, Control Register, Dependencies, Issues #94/#109/#111/#112/#104/#42/#105/#108 and PR #110. Verify live branch HEAD and exact-head CI before acting. Never infer current state from old comments or previous CI runs. Any push/ref update or deployment-triggering action requires explicit approval for the exact SHA.
