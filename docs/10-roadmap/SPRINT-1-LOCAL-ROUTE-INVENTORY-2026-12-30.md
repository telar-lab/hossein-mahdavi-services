# Sprint 1 — Local route inventory and browser regression baseline

**Project:** HM-SERVICE-001 — Dama Gostar  
**Date:** 2026-12-30  
**Tracking:** [Issue #94](https://github.com/telar-lab/hossein-mahdavi-services/issues/94)  
**Frontend baseline:** PR #91 head `876679624d9fc71254684866eb7528e77992a6b9`

## Objective

Establish the smallest repeatable Local-first path for inspecting the existing Next.js website and admin workspace. This sprint does not provision backend infrastructure, Staging, hosting, DNS or domain services.

## Local startup

The repository README defines:

```bash
cp .env.example .env.local
npm ci
npm run dev
```

Open `http://localhost:3000`. The repository includes `package-lock.json`. Keep public CMS and request-intake flags disabled unless an explicitly isolated test requires otherwise. Do not put credentials or production secrets in `.env.local`.

Playwright's existing `webServer` config uses a production build/start on `127.0.0.1:3000` for repeatable browser CI. This is separate from the developer's interactive `npm run dev` workflow.

## Route inventory

### Public routes — 10

| Route | Purpose | Existing browser coverage |
|---|---|---|
| `/` | Homepage | Smoke, responsive, keyboard, accessibility, screenshots |
| `/about` | About | Smoke, accessibility, screenshots |
| `/services` | Services listing | Smoke, responsive, accessibility, screenshots |
| `/services/[slug]` | Service detail | Unapproved slug 404 regression |
| `/portfolio` | Portfolio listing | Smoke, accessibility, screenshots |
| `/portfolio/[slug]` | Portfolio detail | Unapproved slug 404 regression |
| `/blog` | Article listing | Smoke, responsive, accessibility, screenshots |
| `/blog/[slug]` | Article detail | Unreviewed/unknown slug 404 regression |
| `/contact` | Contact | Smoke, responsive, accessibility, screenshots |
| `/request-service` | Request intake | Feature-gated UI and mocked submission regression |

### Admin routes — 8

| Route | Purpose | Existing/new browser coverage |
|---|---|---|
| `/admin/login` | Admin login | Existing labelled-form/mobile test |
| `/admin` | Dashboard | Existing auth/session test; expanded all-module smoke |
| `/admin/requests` | Customer requests | New all-module smoke and responsive test |
| `/admin/services` | Service management | Existing edit/archive tests; new smoke and responsive test |
| `/admin/articles` | Article management | New all-module smoke and responsive test |
| `/admin/portfolio` | Portfolio management | New all-module smoke and responsive test |
| `/admin/notifications` | Notifications/SMS | New all-module smoke and responsive test |
| `/admin/settings` | Business settings | New all-module smoke and responsive test |

The route inventory is source-based. It does not claim that every route has been manually inspected in the user's browser.

## New regression work

PR #98 adds browser tests using Playwright's in-browser route interception; it does not add a mock server or modify application runtime code.

1. Authenticate a synthetic test identity by intercepting `/api/v1/auth/me`.
2. Provide isolated fixture responses for dashboard, services, articles, portfolio, requests, notification settings/recipients/history and business settings.
3. Visit all seven authenticated admin modules and assert:
   - correct module heading,
   - loaded fixture state (not merely the route shell),
   - admin navigation present,
   - public header/footer absent,
   - no visible API error alert,
   - no browser page errors.
4. Check document and body horizontal overflow at 360px, 768px and 1280px for all seven modules.
5. Existing tests continue to cover login labels, unauthenticated redirect, dashboard session/logout, service edit/archive, public route rendering, responsive behavior, keyboard access, WCAG 2.2 AA and security metadata.

All identities and data in these tests are synthetic and intercepted in-browser. They are not real credentials, customer records or persisted data.

## CI execution record — 2026-12-30

- PR #98 Browser Quality run #486 completed with **62 passed, 4 skipped, 3 failed** across Chromium, Firefox and WebKit. The failures were in the new all-module smoke test, not in the existing public-route suite.
- PR #99 attempted to refine the alert assertion, but Browser Quality run #487 confirmed that the admin shell exposes one visible, empty `role="alert"` live-region. It is not a user-facing error message; the page snapshot shows the dashboard fixture and navigation rendered successfully.
- PR #100 corrected the alert assertion, but exact-head Browser Quality run #491 still failed in all three engines at the same next assertion: the test expected the generic headings «خدمات» and «مقالات», while the rendered pages correctly expose «مدیریت خدمات» and «مقالات و راهنما». This is a test-fixture expectation mismatch, not evidence of an application rendering failure. The follow-up PR #102 updates the expected headings to match the current UI without changing product code or weakening assertions.

## Acceptance and status

- [x] Source route inventory recorded.
- [x] Existing local startup commands confirmed from README and package manifest.
- [x] Admin all-module synthetic browser coverage implemented in PR #98.
- [ ] Browser Quality must pass on the exact follow-up head after correcting the two evidenced heading expectations (PR #102).
- [ ] Inspect the actual Local app in the user's browser and record visual findings/screenshots.
- [ ] Fix confirmed visual/interaction defects in targeted changes.
- [ ] Complete final manual acceptance after the remaining frontend modules are inspected.

**Important:** a green CI result is not the same as manual Local browser inspection or client G4 acceptance. Do not claim Sprint 1 complete until the Local browser review is performed.

## Boundaries

No Production or Preview deployment, merge, DNS/host mutation, real SMS, public intake activation, CMS publication, live database operation or live admin-account creation. Issue #42 remains open for its backend/runtime, security/privacy, hosting/isolation, Staging and release scope; it does not block this Local frontend work.
