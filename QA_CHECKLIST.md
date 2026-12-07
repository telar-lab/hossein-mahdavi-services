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
