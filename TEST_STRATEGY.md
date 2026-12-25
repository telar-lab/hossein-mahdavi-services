# Test Strategy

**Version:** 1.1.0  
**Status:** Approved baseline; stack-specific checks are aligned to the approved architecture and become executable as application code is added.

## 1. Objectives
Verify agreed user behavior, prevent regressions, protect request and admin data, and ensure releases are reproducible.

## 2. Test layers
- **Unit:** validation rules, formatting, domain logic, status transitions, utility functions.
- **Integration:** API endpoints, database persistence, authorization, file handling, and frontend/backend contracts.
- **End-to-end:** critical public request flow and admin request-management flow.
- **Accessibility:** keyboard navigation, focus visibility, labels, error announcements, contrast, and RTL behavior.
- **SEO/rendering:** crawlable HTML, metadata, canonical URLs, sitemap, robots, structured data validity.
- **Security:** authentication, authorization, CSRF/CORS as applicable, rate limits, upload validation, input handling, and secret exposure.
- **Manual QA:** responsive layouts, supported browsers, Persian content, and client acceptance scenarios.

## 3. Critical journeys
1. Visitor opens a public service page and can understand the service.
2. Visitor submits a valid service request and receives a clear confirmation/reference.
3. Invalid or abusive submissions are rejected safely and clearly.
4. Unauthorized visitors cannot access admin pages or private request data.
5. Admin signs in and can view/filter a request.
6. Admin can inspect request details and update its status according to allowed transitions.
7. Admin can create/edit/publish content; drafts and inactive content remain unavailable publicly.
8. Public pages remain usable on mobile and desktop and expose crawlable content.

## 4. Defect regression
- Reproduce the defect before fixing when feasible.
- Add a test that fails for the defect and passes after the fix.
- Verify adjacent behavior and relevant permission boundaries.
- Record any case that cannot be automated and provide a manual test procedure.

## 5. CI policy
- Run checks against the exact PR commit on GitHub Actions GitHub-hosted `ubuntu-24.04` runners.
- All automated tests, builds, lint/type checks, documentation validation, browser/accessibility automation and security scans must use hosted workflows; local/self-hosted runner execution is not permitted for this project.
- A missing hosted check remains an open gate until the workflow is implemented; do not replace it with a local run.
- A failed check blocks merge.
- Do not skip, delete, mute, or weaken tests merely to obtain a green pipeline.
- Record exact commands, environment, exact SHA, run URL and actual results.
- Re-run after the final code change.

## 6. Executable frontend commands and toolchain

Verified on the PR #45 code-bearing snapshot:
- Runtime: Node.js 22.
- Reproducible application dependency install: `npm ci --no-audit --no-fund`.
- Source regression suite: `npm test` (package script: `node --experimental-strip-types --test`).
- Dependency audit: `npm audit --audit-level=high`.
- Lint: `npm run lint`.
- Type check: `npm run typecheck`.
- Production build: `npm run build`.
- Browser suite: `npx playwright test`; browser installation: `npx playwright install --with-deps chromium firefox webkit`.
- Documentation checks: `python -m unittest discover -s tests -v` and `python scripts/validate_docs.py` (Python 3.12).

Browser workflow currently installs `@playwright/test` and `@axe-core/playwright` temporarily with `npm install --no-save --no-package-lock`; these versions are not pinned in package.json/package-lock. Track as DEP-013 and do not claim the browser-test toolchain is fully reproducible until exact versions are locked.

No backend/API/database/authentication/upload test commands exist yet because those application layers are not implemented. Add their unit/integration/E2E suites only after Issue #42 contracts are approved.



## 7. Current executable evidence boundary — 2026-12-12

Last validated application-code SHA: 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e.
- Web Quality #129 passed: 25 source tests, npm ci, npm audit (0 vulnerabilities at high threshold), ESLint, TypeScript, Production Build.
- Documentation Quality #153 passed on that code-bearing snapshot.
- Browser Quality #43 passed: 20 passed / 4 intentional skips; Chromium axe WCAG 2.2 A/AA scan reported zero violations; responsive, keyboard, security-header and SEO checks passed.
- Browser artifact #16630760872 contains 18 screenshots across six public routes and three viewport classes.

The current PR branch has documentation-only changes after that code-bearing SHA. The latest observed docs-only head 4e0f5a7d8878cbc603a37b8d16dcf42b0807427a had Web #143, Docs #167 and Browser #57 jobs fail before runner allocation (runner_id=0, empty runner_name, zero steps, no logs). The application source has not changed since the last green code-bearing SHA, but current exact-head CI is NOT VERIFIED. Rerun all applicable checks on the current exact PR head once GitHub Actions can allocate runners.

These checks do not complete manual screen-reader, 200% zoom, rendered contrast, final visual sign-off, Staging, Production, backend, or client acceptance requirements.
