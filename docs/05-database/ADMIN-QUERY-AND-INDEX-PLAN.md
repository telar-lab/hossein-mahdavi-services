# Phase 1 Database Query and Index Plan

**Version:** 0.1.0  
**Status:** Engineering proposal — candidates only; not a migration specification  
**Date:** 2026-12-14  
**Project:** HM-SERVICE-001 — Dama Gostar  
**Parent:** Issue #42  
**Tracking:** Issue #54; based on PR #43 contract head `acf63ae91afed299b08b7caea6aed92278a2b8c9`

## 1. Purpose and constraints

This plan turns the current Phase 1 Admin UX, API operation inventory and logical database model into measurable query patterns and candidate MySQL indexes.

It does not authorize migrations or claim performance. The target is MySQL 8-compatible, but the purchased hosting plan is not yet selected or verified. All index candidates must be checked against the exact supported engine/version, schema, query plans and representative data before migrations are frozen.

Principles:
- Index real Phase 1 query predicates, joins, ordering and uniqueness—not hypothetical future modules.
- Prefer the smallest useful set. Every index adds storage, write amplification, buffer-pool pressure and migration cost.
- Keep stable deterministic ordering with a unique tie-breaker.
- Do not index long text/PII broadly or expose private data to search engines/logs.
- Database FK indexes and unique constraints must be reviewed together to avoid redundant indexes.
- Use `EXPLAIN ANALYZE` only on a disposable/staging database with representative synthetic data; never run exploratory load tests against Production.

## 2. Known query contract baseline

| Area | Known behavior | Open point |
|---|---|---|
| Admin requests | Search by customer name/phone; filter by status, service, date; newest-first; bounded page/per_page | Search exact/prefix/substring semantics; date field and inclusive/exclusive boundaries; supported sort options |
| Request detail | One request plus service display data, ordered history and attachment metadata | Exact identifier type and whether history is paginated |
| Request history | Append-only events ordered chronologically | Ascending vs descending presentation and pagination threshold |
| Request attachments | Load attachment metadata for one request; private media access is separately authorized | Max count is provisional; retention and physical purge unresolved |
| Services admin | List/filter, draft/published/archived, active/inactive, display ordering | Exact supported filters/sorts |
| Public services | Only active + published, deterministic display order | Pagination and category filtering exact contract |
| Portfolio admin/public | Draft/published/archived, service relation, ordered images | Public/admin sort and filters |
| Articles admin/public | Draft/published/archived, one optional category, publication date | Category filter and publication ordering |
| Categories | Embedded lookup/selectors; active category ordering | No standalone CRUD UI established |
| Redirects | Resolve a source path; unique source path; supporting slug-change behavior | Runtime resolution/cache implementation |
| Settings | Singleton read/update | Exact row/key representation |

Unknown behavior must remain an explicit contract question, not become an accidental SQL or UI promise.

## 3. Request list query patterns

### Q-REQ-01 — Default admin list

Candidate query shape:

```sql
SELECT id, tracking_code, full_name, normalized_phone,
       service_id, city, area, status, created_at
FROM service_requests
ORDER BY created_at DESC, id DESC
LIMIT :limit OFFSET :offset;
```

Candidate index:
- `(created_at, id)` (descending index syntax may be selected only after verifying engine/version and query plan; MySQL can scan a compatible B-tree backward).

The selected columns deliberately exclude address, description, attachment content, event notes and raw idempotency material.

### Q-REQ-02 — Filter by status

Predicate: `status = ?`, optional date range; order `created_at DESC, id DESC`.

Candidate:
- `(status, created_at, id)`.

### Q-REQ-03 — Filter by service

Predicate: `service_id = ?`, optional date range; order `created_at DESC, id DESC`.

Candidate:
- `(service_id, created_at, id)`.

### Q-REQ-04 — Filter by status and service

Predicate: `status = ? AND service_id = ?`, optional date range; order `created_at DESC, id DESC`.

Candidate:
- `(status, service_id, created_at, id)`.

Do not add this composite automatically if actual usage is rare or if Q-REQ-02/Q-REQ-03 plus optimizer plans already meet the measured target. Compare write/storage cost against the real filter distribution.

### Q-REQ-05 — Date range only

Predicate: `created_at >= ? AND created_at < ?`, order `created_at DESC, id DESC`.

Candidate:
- `(created_at, id)`.

Use half-open date ranges to avoid end-of-day precision errors, but the API's timezone/date-boundary semantics must be explicitly specified before implementation. Convert user-selected Asia/Tehran calendar boundaries into the correct UTC instants at the application boundary; do not reinterpret a date-only filter as server-local time.

### Q-REQ-06 — Search by normalized phone

Candidate:
- `(normalized_phone)` for exact lookup.
- Prefix search may use the same B-tree when normalization and collation preserve the intended comparison semantics.

Do not promise efficient arbitrary substring search such as `LIKE '%123%'`. Exact vs prefix behavior, minimum search length and whether phone search is combined with name search must be decided in the API contract.

### Q-REQ-07 — Search by customer name

Candidate:
- `(full_name)` for exact or prefix search only, subject to chosen collation and normalized input behavior.

Arbitrary substring search is not made efficient by a normal B-tree. MySQL FULLTEXT behavior for Persian text, tokenization, stopwords and user expectations must be experimentally validated before selecting it. Do not silently add FULLTEXT or a search service. If substring matching is a hard UX requirement, record the performance/implementation trade-off and test it against representative Persian names.

### Search combination rule

The Admin UX currently says search by name/phone but does not freeze whether it means exact, prefix or contains. The OpenAPI query contract must state:
- accepted query parameter(s);
- minimum/maximum length;
- normalization and matching semantics for phone and name;
- whether a single search term may match both fields;
- safe escaping and parameter binding;
- result ordering and bounded page size.

A broad `full_name LIKE '%term%' OR normalized_phone LIKE '%term%'` predicate is not assumed to be index-efficient. Do not claim otherwise without EXPLAIN evidence.

## 4. Request detail, history and attachments

| Query | Predicate / order | Candidate index |
|---|---|---|
| Request detail | `service_requests.id = ?` | Primary key |
| Request history for one request | `service_request_id = ? ORDER BY created_at, id` | `(service_request_id, created_at, id)` |
| Request attachment metadata | `service_request_id = ? ORDER BY display_order, id` | `(service_request_id, display_order, id)` |
| Reverse media-reference check | `media_file_id = ?` on request attachments | `(media_file_id)` |
| Idempotency replay/conflict | Unique `idempotency_key_hash = ?` | Unique constraint/index |
| Tracking reference lookup (if used internally) | Unique `tracking_code = ?` | Unique constraint/index |

Initial request creation and initial `new` history insertion remain one database transaction. Status update and history insertion also remain one transaction. No query or index design changes append-only history semantics.

The request list endpoint must not fetch every history row or attachment body. Load detail relations only on the detail operation; use metadata only for attachments.

## 5. Content and publication queries

Candidate indexes below are subject to exact query inventory and data volume. Do not create every possible composite by default.

| Resource | Query | Candidate index |
|---|---|---|
| Services | Public active + published list ordered by display order/id | `(status, is_active, display_order, id)` |
| Services | Unique public/admin slug lookup | Unique `(slug)` |
| Services | Admin category filter | `(category_id)` if query exists and FK index is not already equivalent |
| Service categories | Active lookup ordered by display order/id | `(is_active, display_order, id)` |
| Service categories | Unique slug | Unique `(slug)` |
| Portfolio | Public published list ordered by publication/display order | Candidate `(status, published_at, id)` or `(status, display_order, id)`; choose after UX ordering is frozen |
| Portfolio | Unique slug | Unique `(slug)` |
| Portfolio | Optional service filter | `(service_id)` if used and not already covered |
| Portfolio images | Project gallery ordered by display order/id | `(portfolio_project_id, display_order, id)` |
| Portfolio images | Reverse media-reference check | `(media_file_id)` |
| Articles | Public published list ordered by publication date/id | `(status, published_at, id)` |
| Articles | Unique slug | Unique `(slug)` |
| Articles | Single optional category filter + published order | Candidate `(category_id, status, published_at, id)`; validate usage and selectivity |
| Article categories | Active lookup ordered by display order/id | `(is_active, display_order, id)` |
| Article categories | Unique slug | Unique `(slug)` |
| Redirects | Resolve exact source path | Unique `(source_path)` |
| Users | Admin login by email | Unique `(email)` if email is the approved unique login identifier |

If a public list orders by `display_order` rather than `published_at`, its composite index must reflect that actual order. Do not keep both alternatives without evidence.

## 6. Foreign-key and uniqueness index review

The existing `FOREIGN-KEY-AND-DELETE-MATRIX.md` defines preservation-oriented FK behavior. Before migrations:
- Every defined FK column in §8.2 must have a usable index; verify whether the selected MySQL engine creates one automatically or whether an explicit composite index already has the FK as its leftmost prefix. The unresolved business-settings media relation is not an implemented FK and remains blocked until its column is defined.
- A composite index beginning with the FK column may satisfy the FK lookup and the ordered child query. Do not add a duplicate single-column index without evidence.
- Unique slugs, tracking codes, idempotency hashes and redirect source paths must be enforced by database unique constraints, not only application pre-checks.
- Avoid duplicate unique/non-unique indexes over the same leading columns.
- Keep request/history and request/media relationships non-cascading as defined by the FK matrix.
- A media-reference existence check must cover every relation table/column that can point to the media row, not just one attachment table.

Potential unique constraints:
- `service_categories.slug`
- `services.slug`
- `article_categories.slug`
- `articles.slug`
- `portfolio_projects.slug`
- `service_requests.tracking_code`
- `service_requests.idempotency_key_hash`
- `redirects.source_path`
- Administrator login identifier, only after the actual identifier is approved.

Slug uniqueness scope (global vs per-resource) is naturally per table under the current model. Case/accent normalization and collation must be tested so uniqueness matches route behavior.

## 7. Pagination and sort behavior

Current engineering proposal: `page`, `per_page`; default 10, minimum 1, maximum 100; deterministic order includes a unique tie-breaker.

Requirements:
- Every paginated list must have a stable explicit ORDER BY.
- For newest-first requests use `created_at DESC, id DESC`.
- For display-order lists use `display_order ASC, id ASC` unless the UX specifies otherwise.
- For publication-date lists use `published_at DESC, id DESC`.
- Count queries must apply the same filter predicates as the row query and must not accidentally include private/archived records.
- Offset pagination is acceptable for Phase 1 at bounded page sizes; keyset pagination is not required absent measured need.
- If offset depth or count-query cost becomes material, capture evidence and propose a later additive change; do not introduce cursor semantics preemptively.

## 8. Index candidate register

| ID | Table | Candidate | Purpose | Status |
|---|---|---|---|---|
| IDX-01 | service_requests | PK `id` | Request detail | Existing logical PK |
| IDX-02 | service_requests | UNIQUE `tracking_code` | Non-guessable reference lookup | Required; exact use/disclosure still gated |
| IDX-03 | service_requests | UNIQUE `idempotency_key_hash` | Atomic duplicate-submit protection | Required by current API proposal |
| IDX-04 | service_requests | `(created_at, id)` | Default/date list ordering | Candidate |
| IDX-05 | service_requests | `(status, created_at, id)` | Status-filtered list | Candidate |
| IDX-06 | service_requests | `(service_id, created_at, id)` | Service-filtered list | Candidate |
| IDX-07 | service_requests | `(status, service_id, created_at, id)` | Combined filter | Conditional; verify frequency |
| IDX-08 | service_requests | `(normalized_phone)` | Exact/prefix phone search | Candidate |
| IDX-09 | service_requests | `(full_name)` | Exact/prefix name search | Candidate; collation/semantics pending |
| IDX-10 | request_status_histories | `(service_request_id, created_at, id)` | Ordered history | Candidate; may cover FK |
| IDX-11 | service_request_attachments | `(service_request_id, display_order, id)` | Ordered attachment metadata | Candidate; may cover FK |
| IDX-12 | service_request_attachments | `(media_file_id)` | Reverse reference lookup | Candidate; may be FK-required |
| IDX-13 | services | UNIQUE `slug` | Service route lookup | Required |
| IDX-14 | services | `(status, is_active, display_order, id)` | Public list | Candidate |
| IDX-15 | portfolio_projects | UNIQUE `slug` | Portfolio route lookup | Required |
| IDX-16 | articles | UNIQUE `slug` | Article route lookup | Required |
| IDX-17 | articles | `(status, published_at, id)` | Public article list | Candidate |
| IDX-18 | portfolio_images | `(portfolio_project_id, display_order, id)` | Ordered gallery | Candidate; may cover FK |
| IDX-19 | portfolio_images | `(media_file_id)` | Reverse reference lookup | Candidate; may be FK-required |
| IDX-20 | redirects | UNIQUE `source_path` | Exact redirect lookup | Required if redirects table remains in Phase 1 |
| IDX-21 | article_categories | UNIQUE `slug` | Category route/lookup | Required if slug exists |
| IDX-22 | service_categories | UNIQUE `slug` | Category lookup | Required if slug exists |
| IDX-23 | services | `(featured_media_id)` | Reverse reference check / FK support for featured media | Candidate if the nullable media FK is implemented; verify existing FK index coverage before adding |
| IDX-24 | portfolio_projects | `(featured_media_id)` | Reverse reference check / FK support for featured media | Candidate if the nullable media FK is implemented; verify existing FK index coverage before adding |
| IDX-25 | articles | `(featured_media_id)` | Reverse reference check / FK support for featured media | Candidate if the nullable media FK is implemented; verify existing FK index coverage before adding |
| IDX-26 | service_categories | `(is_active, display_order, id)` | Active category lookup ordering | Candidate; verify actual selector query |
| IDX-27 | services | `(category_id)` | Admin service category filter / FK support | Conditional; only if filter is used and no equivalent FK index exists |
| IDX-28 | portfolio_projects | `(service_id)` | Optional portfolio service filter / FK support | Conditional; only if filter is used and no equivalent FK index exists |
| IDX-29 | portfolio_projects | `(status, published_at, id)` OR `(status, display_order, id)` | Public portfolio list ordering | Choose one only after UX ordering is frozen; candidate |
| IDX-30 | articles | `(category_id, status, published_at, id)` | Optional category-filtered published article list | Conditional; validate category-filter use/selectivity and avoid duplicating IDX-17 unnecessarily |
| IDX-31 | article_categories | `(is_active, display_order, id)` | Active article-category lookup ordering | Candidate; verify actual selector query |
| IDX-32 | users | UNIQUE `(email)` | Administrator login lookup | Conditional; only if email is the approved unique login identifier |

This is a candidate register, not a command to create all 32 listed index candidates. The count is a documentation inventory only; it does not imply that every candidate should become a physical index. Conditional candidates may be omitted when the query is not part of the frozen contract or an equivalent FK/left-prefix index already exists. Redundant/unused candidates must be removed after query-plan review.



### 8.1 Featured-media FK index coverage

The FK/Delete Matrix includes nullable featured-media references from `services`, `portfolio_projects` and `articles` to `media_files`. The original candidate register did not list those child-side FK columns. Candidates IDX-23–IDX-25 now make the coverage explicit.

These are not automatic migration instructions: confirm whether the exact MySQL engine creates a usable FK index, whether an existing composite index already covers the leftmost column, and whether a reverse-reference query is actually required. Do not create a duplicate index.

The business-settings logo/media relation remains structurally unresolved in the FK matrix. No exact column name or FK index is invented here; add an index candidate only after the settings schema defines the relation.

### 8.2 Foreign-key index verification register

The FK/Delete Matrix contains 15 defined child-side FK columns plus one unresolved business-settings media relation. This register makes the verification obligation explicit without assuming that every FK needs a separate physical index. Before migration approval, inspect the exact engine's generated indexes and left-prefix coverage; add an explicit index only when no usable index exists.

| FK relation | Child-side FK column | Candidate coverage / verification |
|---|---|---|
| Service category → services | `services.category_id` | IDX-27 if the category filter is used; otherwise verify engine-generated FK index |
| Service → service requests | `service_requests.service_id` | IDX-06 begins with the FK column |
| Service → portfolio projects | `portfolio_projects.service_id` | IDX-28 if the relation is filtered; otherwise verify engine-generated FK index |
| Service request → request attachments | `service_request_attachments.service_request_id` | IDX-11 begins with the FK column |
| Media file → request attachments | `service_request_attachments.media_file_id` | IDX-12 |
| Service request → status histories | `request_status_histories.service_request_id` | IDX-10 begins with the FK column |
| Administrator → status histories | `request_status_histories.changed_by_user_id` | No query-specific candidate; verify engine-generated FK index or add explicit coverage if absent |
| Administrator → article author | `articles.author_user_id` | No query-specific candidate; verify engine-generated FK index or add explicit coverage if absent |
| Administrator → media uploader | `media_files.uploaded_by` | No query-specific candidate; verify engine-generated FK index or add explicit coverage if absent |
| Article category → articles | `articles.category_id` | IDX-30 begins with the FK column when the category-filter query is retained |
| Portfolio project → portfolio images | `portfolio_images.portfolio_project_id` | IDX-18 begins with the FK column |
| Media file → portfolio images | `portfolio_images.media_file_id` | IDX-19 |
| Media file → service featured image | `services.featured_media_id` | IDX-23, subject to engine/left-prefix check |
| Media file → portfolio featured image | `portfolio_projects.featured_media_id` | IDX-24, subject to engine/left-prefix check |
| Media file → article featured image | `articles.featured_media_id` | IDX-25, subject to engine/left-prefix check |
| Media file → business setting logo/reference | Settings relation not yet defined | BLOCKED: define the exact settings column/relation before proposing an index |

A listed candidate is not proof that the engine requires a separate index. Composite left-prefix coverage, engine-generated FK indexes, uniqueness and write cost must be inspected together. Do not add duplicate indexes.

## 9. Required validation method

Before approving migration definitions:

1. Verify the exact MySQL-compatible engine and version supported by the purchased host; no host is purchased/verified yet.
2. Build the schema in an isolated disposable test database with representative synthetic Phase 1 records and realistic Persian names/phone formats.
3. Run each query pattern with `EXPLAIN` and, where supported, `EXPLAIN ANALYZE`; capture chosen indexes, rows examined, estimated/actual rows, sort/filesort, temporary tables and join order.
4. Test realistic combinations: no filter, each individual filter, status+service, date ranges, phone search, name search and deep-but-bounded offsets.
5. Compare plans with and without each optional composite index. Remove duplicates and indexes that are not selected or do not materially improve target workloads.
6. Measure insert/update cost for request creation, status history, content publication and gallery ordering after adding candidate indexes.
7. Test unique constraint races (two concurrent duplicate slug/idempotency/tracking submissions) at the database boundary.
8. Record exact engine/version, schema commit, dataset generator/size, query text, plan output, timings and reviewer in the migration PR.
9. Re-run migration up/down and integration tests against the same supported engine family.
10. Never use Production customer records as a synthetic performance dataset.

No numeric latency target is invented here; it must be defined against the actual hosting capacity and agreed operational expectations.

## 10. Test and evidence mapping

| Test concern | Required assertion |
|---|---|
| Request list ordering | Same `created_at` values produce stable id tie-break order |
| Status/service/date filters | Correct combined predicates; no cross-tenant assumptions in current single-business scope |
| Search normalization | Phone normalization and selected name/phone matching semantics are deterministic |
| Pagination | Bounds enforced; count and page rows use identical filters |
| History | Request history is ordered and append-only |
| Attachments | Request relation lookup does not expose storage path/private URL |
| Public content | Only active/published rows are returned and ordered per the UX contract |
| Slugs | Concurrent duplicate writes are rejected by unique constraints |
| Redirects | Source path is unique; no self-loop/loop/unsafe external target |
| Migration integrity | FK indexes/actions and unique constraints match the approved schema |
| Query plan evidence | Required queries use justified plans on the exact supported DB engine/version |

The existing contract test matrix is a behavioral test catalogue. Query-plan checks are additional database/migration evidence and must not be reported as executed until run.

## 11. Unresolved decisions and blockers

- Exact purchased host and MySQL version/capabilities: no host plan purchased or verified yet.
- Request name/phone search matching semantics and normalization.
- Request date filter timezone/boundary semantics.
- Request status transition graph and reopening rules (affects status-filter usage and dashboard aggregation).
- Preferred contact-time representation (not a query/index decision until approved).
- Request/attachment retention and purge workflow (no purge index or destructive job is authorized).
- Customer tracking-reference disclosure (unique internal code does not authorize public lookup).
- Final content ordering and filter semantics for services, portfolio and articles.
- Exact administrator login identifier.
- Representative data volumes and acceptable latency/host resource budgets.

## 12. Validation record

- Logical DB design, FK/delete matrix, API contract, OpenAPI coverage, admin operation inventory and current request UX requirements reviewed.
- Query patterns documented: 2026-12-14.
- Migrations changed: No.
- Application queries changed: No.
- MySQL database provisioned or queried: No.
- EXPLAIN/ANALYZE executed: No.
- Index performance validated: No.
- Production data accessed: No.
- Exact-head CI PASS: Not claimed.

Issue #42 remains open. This plan is a proposal for review and measurement, not an authorization to create migrations, provision hosting, access Production, or implement backend behavior.

## 13. Phase boundary and future compatibility

Only Phase 1 tables and workflows are covered. No index or table is proposed for future CRM/customer accounts, technicians, appointments, work orders, invoices/payments, inventory, equipment, expenses, messaging, mobile, AI automation or multi-tenancy. Future schema additions must have their own approved lifecycle, privacy, query patterns, migration and evidence plan.
