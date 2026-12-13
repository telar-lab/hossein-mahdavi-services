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
