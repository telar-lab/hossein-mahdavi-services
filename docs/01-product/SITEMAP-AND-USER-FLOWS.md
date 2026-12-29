# Sitemap and User Flows

**Version:** 1.0.0  
**Status:** Reconstructed from accepted planning notes  
**Last reviewed:** 2026-12-07

## Public routes
- `/` — Home
- `/about` — About
- `/services` — Services listing
- `/services/[slug]` — Service detail
- `/portfolio` — Portfolio listing
- `/portfolio/[slug]` — Portfolio detail
- `/blog` — Articles listing
- `/blog/[slug]` — Article detail
- `/contact` — Contact
- `/request-service` — Service request form

## Admin routes
- `/admin/login`
- `/admin` — Dashboard
- `/admin/requests`
- `/admin/requests/[id]`
- `/admin/services`
- `/admin/services/new`
- `/admin/services/[id]/edit`
- `/admin/portfolio`
- `/admin/portfolio/new`
- `/admin/portfolio/[id]/edit`
- `/admin/blog`
- `/admin/blog/new`
- `/admin/blog/[id]/edit`
- `/admin/settings`

## Primary customer journey
1. Customer lands on Home, a Service page, or a search result.
2. Customer reviews verified service information and service area.
3. Customer chooses Request Service or an external contact method.
4. Customer completes the request form.
5. Server validates and stores the request.
6. Customer receives a clear success state/reference.
7. Admin reviews the request in the panel and follows up outside the system as needed.

## Admin request journey
1. Admin opens login and authenticates.
2. Admin views dashboard/request list.
3. Admin opens request details.
4. Admin updates status among the agreed states.
5. Admin contacts the customer outside the system where required.

## Admin content journey
1. Admin opens a content module.
2. Admin creates or edits an item.
3. Admin saves as draft or publishes.
4. Only published and active items appear publicly.
5. Slug changes must preserve appropriate redirects to avoid broken links.

## Route and SEO rules
- Public detail pages use stable slugs.
- Draft/inactive records are not publicly rendered or included in sitemap.
- Each indexable page has appropriate title, description, canonical URL, and heading structure.
- Admin pages must not be indexed.
- Redirects are required when a published slug changes.
- No fabricated structured-data ratings, reviews, credentials, or service areas.
