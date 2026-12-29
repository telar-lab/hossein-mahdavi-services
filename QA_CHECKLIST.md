# QA Checklist

**Status:** Baseline checklist; expand alongside implementation.

## Public website
- [ ] All agreed routes load without errors.
- [ ] Persian copy and RTL direction are correct.
- [ ] Responsive behavior checked on mobile, tablet, and desktop.
- [ ] Navigation, footer, breadcrumbs, and CTAs work.
- [ ] Images have appropriate dimensions, formats, and alternative text.
- [ ] Forms have labels, validation, accessible errors, and clear success states.
- [ ] No placeholder or unapproved business claims appear in Production.
- [ ] Metadata, canonical URLs, sitemap, and robots are correct.
- [ ] Public pages render crawlable content.

## Service request form
- [ ] Required fields are enforced on the server.
- [ ] Phone number is normalized/validated according to the agreed rule.
- [ ] Optional fields can be omitted.
- [ ] Upload type, size, and content are validated securely.
- [ ] Rate limiting and anti-spam controls are active.
- [ ] Successful submission is persisted and starts in New status.
- [ ] Duplicate/retry behavior is safe and documented.
- [ ] Confirmation/reference is shown without exposing private data.

## Admin
- [ ] Login and logout work.
- [ ] Unauthenticated and unauthorized access is denied.
- [ ] Session/cookie and CSRF behavior is correct for the chosen architecture.
- [ ] Request list, details, filters, and status updates work.
- [ ] Content create/edit/draft/publish workflows work.
- [ ] Draft and inactive content is not publicly accessible.
- [ ] Settings changes are validated and persisted.

## Security and operations
- [ ] No secrets appear in source, build output, or logs.
- [ ] HTTPS and security headers are configured.
- [ ] Backups and restore procedure are documented and tested.
- [ ] Error handling does not leak stack traces or private data.
- [ ] Dependencies and runtime versions are reviewed.
- [ ] Staging smoke tests pass.
- [ ] Production release has explicit authorization and rollback plan.


## Verified public frontend foundation snapshot — PR #45

Last validated code-bearing SHA: 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e. These checks passed on that exact code-bearing snapshot; later branch updates are documentation-only and the latest Actions jobs could not allocate runners.

- [x] Public route smoke tests: Home, About, Services, Portfolio, Blog, Contact, Service Request.
- [x] Root document Persian language and RTL direction.
- [x] Responsive overflow checks at 360, 390, 768, 1024, 1280 and 1440 px on Home, Services and Contact.
- [x] Mobile navigation keyboard operation.
- [x] Automated axe scan for WCAG 2.2 A/AA tags on all public routes in Chromium; zero tagged violations.
- [x] Baseline HTTP security headers checked across public routes.
- [x] Canonical origin, robots.txt and sitemap fail-closed behavior checked in the non-indexable test environment.
- [x] Unapproved service-detail slug returns 404.
- [x] Portfolio/Blog empty states and unapproved About/service content boundaries checked.
- [x] Screenshot evidence captured: 18 images, six public routes, mobile/tablet/desktop (artifact #16630760872).

Still NOT RUN / open:
- [ ] Manual screen-reader testing and announced form/error states (no active form yet).
- [ ] 200% zoom, manual contrast sampling, final brand palette/typography approval and complete visual sign-off.
- [ ] Independent human PR review.
- [ ] Pin Playwright and axe versions (DEP-013).
- [ ] Verify Vercel Preview project/repository/commit (DEP-014).
- [ ] Restore GitHub Actions runner allocation and rerun checks on current exact PR head (DEP-015).
- [ ] Staging smoke, client acceptance and Production release approval.
- [ ] Backend/API/database/admin/upload tests after Issue #42 contracts and implementation.

Do not mark the entire project or PR as Done from this limited public-frontend snapshot.

## Current release-candidate validation — 2026-12-25

Candidate: consolidated PR #79 targeting `main`; exact head `b215275c22d69cf217b081a06bad1e0d777dea3d`.

- [x] Web Quality #51839755488: 43/43 source tests passed, 0 dependency vulnerabilities at the configured high threshold, ESLint, TypeScript and Next.js Production build passed; 19 routes generated.
- [x] Documentation Quality #51839755405: 7 Python validator/policy tests passed and repository documentation validation passed.
- [x] Browser Quality #51839755431: 29 passed / 4 expected skips. The four skips are Firefox/WebKit axe and screenshot-evidence cases, intentionally Chromium-only; Chromium axe WCAG 2.2 AA passed.
- [x] Eight article routes, three related links per article, unknown-slug 404, responsive overflow, mobile navigation, security headers, canonical-origin behavior and fail-closed indexing behavior passed.
- [x] Browser evidence artifact #17869676981 uploaded (21 files, 8.2 MB).
- [x] Exact-head Vercel Preview `dpl_FpYKBpDX8M3RVjfvxYK91VPoRrgC` READY for this SHA. Preview only; not Staging or Production.
- [ ] Named human technical reviewer and recorded article publication approval (the content playbook requires this).
- [ ] Independent human PR review and main branch protection/required-check enforcement.
- [ ] Verified AzarOnline plan/runtime, production domain/DNS, Staging, backup/restore, rollback and operational handoff.
- [ ] Production `NEXT_PUBLIC_SITE_URL` and `PUBLIC_INDEXING_ENABLED=true` configuration, followed by canonical/robots/sitemap verification.
- [ ] Explicit Production authorization and release acceptance.
- [ ] Backend/API/database/admin/upload test suites after Issue #42 contracts and implementation.

The historical DEP-015 runner-allocation issue is superseded for the current integration candidate: PR #63 onward and this exact head run on GitHub-hosted `ubuntu-24.04`. Do not reuse the older PR #45/48 failure snapshot as current test status.


## Editorial and technical content QA — Dama Gostar

- [ ] Every page/article topic is mapped to Dama Gostar's documented building-mechanical-services domain or clearly labelled as adjacent education.
- [ ] No elevator/vertical-transportation, industrial/process HVAC or unsupported large-scale engineering claims have been imported from another project.
- [ ] Educational topics are not presented as services unless the exact service is confirmed in the client content baseline.
- [ ] Each technical article has an assigned risk tier and claim/source inventory.
- [ ] L2 articles have a named qualified technical reviewer, competence evidence, exact-version review date and outcome.
- [ ] L3 material has specialist/compliance review and contains no unapproved DIY intervention steps.
- [ ] Articles 03 (heating readiness) and 07 (noise/vibration) pass heightened safety-language review.
- [ ] Iranian regulatory references use the verified applicable edition; foreign guidance is not described as Iranian law.
- [ ] Exact-version editorial/SEO review and content-owner publication approval are recorded.
- [ ] Public bylines, credentials, testimonials, project photos, warranties, service coverage and performance claims are genuine and approved.
- [ ] Last-reviewed date, correction history and next review date are recorded.

Current register: `docs/01-product/DAMA-GOSTAR-ARTICLE-REVIEW-REGISTER-2026-12-25.md`. All eight articles are L2 / Pending Technical Review; this checklist is not complete.
