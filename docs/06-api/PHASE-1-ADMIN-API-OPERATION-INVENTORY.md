# Phase 1 Admin API Operation Inventory — UX-Reconciled

**Version:** 0.2.0  
**Status:** Reconciled candidate inventory; not frozen OpenAPI and not implementation authorization  
**Date:** 2026-12-14  
**Sources:** Admin UX Roadmap v1.6.0; WIREFRAME-ADMIN-REQUESTS/SERVICES/PORTFOLIO/BLOG/SETTINGS v1.0.0; Database Design v1.0.0; API Contract v1.0.0; Contract Test Matrix v0.1.0; Admin API Resource Decomposition v0.1.0.

## 1. Outcome of UX reconciliation

The Admin UX Roadmap defines the actual Phase 1 admin navigation as Login, Dashboard, Requests, Services, Portfolio, Blog and Settings. Detailed UX specifications define embedded category/media selection and slug redirect behavior. They do **not** establish standalone Phase 1 CRUD screens for categories, media library or redirects.

Therefore:
- Core admin resources: requests, services, portfolio projects, articles, business settings.
- Related embedded resources: service category lookup, article category lookup, portfolio image/gallery operations, media upload/attach/detach, private request attachments.
- Redirect persistence/creation is a supporting capability triggered by published slug changes; no standalone redirect-management screen is established in the current Admin UX scope.
- Do not create separate category/media/redirect admin screens or broad CRUD APIs without an approved scope change.

## 2. Canonical route layers

Keep these distinct:
- Browser UI: `/admin/requests`, `/admin/services`, `/admin/portfolio`, `/admin/blog`, `/admin/settings`.
- API: all endpoints are under `/api/v1`; protected operations use `/api/v1/admin/...` except auth/session operations under the agreed `/api/v1/auth/...` namespace.
- Public browser blog routes: `/blog` and `/blog/{slug}`.
- Public API article resource: `/api/v1/articles` and `/api/v1/articles/{slug}`.
- A browser route is not automatically an API path. The earlier unprefixed candidate paths in the Resource Decomposition document are conceptual shorthand; this inventory provides the canonical API prefix convention.

## 3. Operation inventory and traceability

Operation IDs below are proposed stable identifiers, not yet committed OpenAPI operationIds. HTTP method/path are candidate contracts. Exact body/response schemas and error mappings must be frozen before implementation.

| Operation ID (proposed) | Method + API path | Capability | Auth | Matrix tests / gate |
|---|---|---|---|---|
| authCsrfBootstrap | GET `/api/v1/auth/csrf-cookie` | Browser CSRF/session bootstrap | Browser origin policy | AUTH-004/005; host/origin |
| adminLogin | POST `/api/v1/auth/admin/login` | Single-admin login | Public + rate limit | AUTH-003/004; host + decision |
| adminSessionRead | GET `/api/v1/auth/me` | Current admin identity | Admin session | AUTH-001/007 |
| adminLogout | POST `/api/v1/auth/logout` | Invalidate session | Admin session + CSRF | AUTH-005/006 |
| adminDashboardRead | GET `/api/v1/admin/dashboard` | Dashboard summary/recent requests | Admin session | AUTH-001/007; status aggregation decision |
| adminRequestList | GET `/api/v1/admin/service-requests` | Search/filter/sort/paginate requests | Admin session | AUTH-001; PUB-003–006; request privacy |
| adminRequestRead | GET `/api/v1/admin/service-requests/{id}` | Request detail | Admin session | AUTH-001/002; private field allowlist |
| adminRequestStatusChange | PATCH `/api/v1/admin/service-requests/{id}/status` | Controlled status transition + optional event note | Admin session + CSRF | ST-002–008; transition decision |
| adminRequestHistoryRead | GET `/api/v1/admin/service-requests/{id}/history` | Append-only history | Admin session | ST-001/006/007 |
| adminRequestAttachmentRead | GET `/api/v1/admin/service-requests/{id}/attachments/{attachmentId}` | Authenticated private attachment delivery | Admin session + per-record authorization | MED-006–009; upload/retention gates |
| adminServiceList | GET `/api/v1/admin/services` | Search/filter/sort/paginate services | Admin session | AUTH-001; service lifecycle |
| adminServiceCreate | POST `/api/v1/admin/services` | Create Draft/Inactive service | Admin session + CSRF | slug/content validation; publication rules |
| adminServiceRead | GET `/api/v1/admin/services/{id}` | Read draft/published/archived service | Admin session | AUTH-001; safe 404 |
| adminServiceUpdate | PATCH `/api/v1/admin/services/{id}` | Update service fields | Admin session + CSRF | slug conflict; field allowlist; content sanitization |
| adminServicePublish | POST `/api/v1/admin/services/{id}/publish` | Explicit publish action | Admin session + CSRF | publish completeness; active remains separate |
| adminServiceUnpublish | POST `/api/v1/admin/services/{id}/unpublish` | Remove service from public state | Admin session + CSRF | public visibility/cache tests |
| adminServiceArchive | POST `/api/v1/admin/services/{id}/archive` | Archive service | Admin session + CSRF | history/reference preservation |
| adminServiceActivationChange | PATCH `/api/v1/admin/services/{id}/activation` | Toggle active/inactive independently from publication | Admin session + CSRF | request selectable only active+published |
| adminServiceCategoryLookup | GET `/api/v1/admin/service-categories` | Populate optional category selector | Admin session | only active categories; no category CRUD UI |
| adminPortfolioList | GET `/api/v1/admin/portfolio` | Search/filter/sort/paginate projects | Admin session | AUTH-001; published/private separation |
| adminPortfolioCreate | POST `/api/v1/admin/portfolio` | Create Draft project | Admin session + CSRF | content integrity; optional service |
| adminPortfolioRead | GET `/api/v1/admin/portfolio/{id}` | Read project and gallery | Admin session | safe 404; private draft media |
| adminPortfolioUpdate | PATCH `/api/v1/admin/portfolio/{id}` | Update project fields | Admin session + CSRF | slug/content validation |
| adminPortfolioPublish | POST `/api/v1/admin/portfolio/{id}/publish` | Publish only approved real work | Admin session + CSRF | publication approval + featured image/alt rules |
| adminPortfolioUnpublish | POST `/api/v1/admin/portfolio/{id}/unpublish` | Unpublish project | Admin session + CSRF | remove public/sitemap/cache |
| adminPortfolioArchive | POST `/api/v1/admin/portfolio/{id}/archive` | Archive project | Admin session + CSRF | retain relations/media |
| adminPortfolioImageAttach | POST `/api/v1/admin/portfolio/{id}/images` | Attach approved media with alt/caption/order | Admin session + CSRF | MED-001–005 adapted; host/media policy |
| adminPortfolioImageUpdate | PATCH `/api/v1/admin/portfolio/{id}/images/{imageId}` | Update alt/caption/order | Admin session + CSRF | ownership + ordering validation |
| adminPortfolioImageDetach | DELETE `/api/v1/admin/portfolio/{id}/images/{imageId}` | Detach image relation, not unconditional file purge | Admin session + CSRF | reference checks; retention |
| adminArticleList | GET `/api/v1/admin/articles` | Search/filter/sort/paginate articles | Admin session | AUTH-001; article publication |
| adminArticleCreate | POST `/api/v1/admin/articles` | Create Draft article | Admin session + CSRF | content sanitization; slug |
| adminArticleRead | GET `/api/v1/admin/articles/{id}` | Read article and associated media | Admin session | safe 404 |
| adminArticleUpdate | PATCH `/api/v1/admin/articles/{id}` | Update article fields | Admin session + CSRF | content format/field allowlist |
| adminArticlePublish | POST `/api/v1/admin/articles/{id}/publish` | Publish approved article | Admin session + CSRF | published_at server policy; content approval |
| adminArticleUnpublish | POST `/api/v1/admin/articles/{id}/unpublish` | Return article to private state | Admin session + CSRF | public listing/sitemap/cache removal |
| adminArticleArchive | POST `/api/v1/admin/articles/{id}/archive` | Archive article | Admin session + CSRF | preserve content/history |
| adminArticleCategoryLookup | GET `/api/v1/admin/article-categories` | Populate category selector | Admin session | active categories only; DB currently models nullable single category_id |
| adminSettingsRead | GET `/api/v1/admin/settings` | Read editable verified business settings | Admin session | settings allowlist/privacy |
| adminSettingsUpdate | PATCH `/api/v1/admin/settings` | Update approved settings | Admin session + CSRF | server validation; address visibility explicit |
| publicSettingsRead | GET `/api/v1/settings/public` | Public allowlisted settings | Public | no private fields |
| publicServiceList | GET `/api/v1/services` | Active+published services | Public | PUB-001/003–006 |
| publicServiceRead | GET `/api/v1/services/{slug}` | Active+published service detail | Public | PUB-002 |
| publicServiceCategoryList | GET `/api/v1/service-categories` | Active public service categories | Public | PUB-001 |
| publicPortfolioList | GET `/api/v1/portfolio` | Published approved portfolio | Public | PUB-001 |
| publicPortfolioRead | GET `/api/v1/portfolio/{slug}` | Published approved portfolio detail | Public | PUB-002 |
| publicArticleList | GET `/api/v1/articles` | Published articles mapped to browser /blog | Public | PUB-001/009 |
| publicArticleRead | GET `/api/v1/articles/{slug}` | Published article mapped to /blog/{slug} | Public | PUB-002/009 |
| publicArticleCategoryList | GET `/api/v1/article-categories` | Active public article categories | Public | PUB-001 |
| publicServiceRequestCreate | POST `/api/v1/service-requests` | Public request submission | Public + rate limit + idempotency | REQ-001–014; decision/host |
| publicRedirectResolve | GET path resolution at Next.js edge/server | Resolve approved old slug to canonical destination | Public read | slug-change/loop tests; redirect records are not a standalone CRUD UI |

## 4. UX-to-data conflict decisions

### 4.1 Internal admin notes — unresolved conflict

- `WIREFRAME-ADMIN-REQUESTS.md` includes a distinct internal admin-notes section and says the current DB baseline has `admin_notes`.
- Current canonical `DATABASE-DESIGN.md` explicitly excludes freeform admin notes pending owner/client approval.
- Current `API-CONTRACT.md` also excludes a general mutable `admin_notes` field; the status-history `note` is event-scoped and append-only.
- This is a real unresolved product/data conflict. The database and API baseline remain authoritative for implementation safety until an explicit owner decision. Do not build notes UI/API/table or silently treat a history note as equivalent to a general note.
- Decision needed: exclude general notes from Phase 1, or approve a defined model (single mutable field vs append-only note entries), visibility, edit/delete, audit, retention and export semantics.

### 4.2 Article categories

- Blog UX describes category selection and allows multi-select only “if the data model supports it”.
- Current Database Design has nullable single `category_id` on articles and a separate `article_categories` table; no many-to-many relation is defined.
- Therefore current Phase 1 contract is **zero or one category per article**, not multi-select. Multiple categories require an explicit schema/UX/PRD decision and a junction-table design.
- Category CRUD screen is not in the current Admin UX route inventory. The category selector is embedded; only a lookup operation is included here.

### 4.3 Service categories

- Service UX permits an optional category and explicitly says not to create a category-management interface inside the service screen unless separately scoped.
- Current Phase 1 admin route inventory has no service-category CRUD screen. Only a protected lookup operation is proposed; category create/edit/archive is excluded unless separately approved.

### 4.4 Media library

- Media is selected/uploaded from service, portfolio, blog and settings workflows. UX documents do not define a standalone Media Library route or screen.
- Media endpoints in Phase 1 should be scoped to upload/attach/update/detach required by those workflows. No general browse/search/purge media console is authorized by current scope.
- Customer request attachments are a separate private-media class with stricter per-request authorization.

### 4.5 Redirects

- Services, portfolio and articles UX require old-slug redirects after a published slug changes, with loop/chain prevention.
- This supports a backend redirect record and public resolver. It does not imply a standalone redirect CRUD screen. Redirect creation/update should be transactional with slug change; any conflict/loop must reject the mutation.
- Manual redirect administration is excluded until added to Admin UX/PRD.

### 4.6 Portfolio publication

- Portfolio UX requires owner approval for public display, real approved work content and normally a featured image; text-only publication requires explicit owner approval.
- No portfolio item, client, location, metric or image may be fabricated. Draft and unapproved media remain private.

### 4.7 Business settings privacy

- Settings UX makes public address visibility explicit and defaults it to private. Service areas only include owner-confirmed areas. Phone, WhatsApp, email, hours and social URLs must be verified before publication.
- Public settings response must be an allowlist, not a serialization of the settings row.

## 5. Candidate status/publish operations

The action-style publish/unpublish/archive/activation paths above are proposals to make state changes explicit and auditable. They are not yet frozen. A final API review may choose PATCH resource semantics instead, but must preserve:
- server-side transition validation;
- separation of publication and operational activation for services;
- server-confirmed success only;
- atomic persistence and audit where applicable;
- public cache/sitemap/redirect updates after commit;
- no hard delete by default.

## 6. Contract test linkage additions

Extend `PHASE-1-CONTRACT-TEST-MATRIX.md` with operation-specific suites:
- Service lifecycle: draft/inactive defaults; publish completeness; publication vs activation independence; only active+published service selectable; slug collision; historical request preservation; no cascade delete.
- Portfolio lifecycle: approved real content gate; featured image/alt; optional service; ordered gallery; detach vs purge; published slug redirect; no fabricated data.
- Article lifecycle: draft/private; sanitized rich text; single optional category; server publication timestamp; unpublish/archive; published slug redirect; draft preview excluded unless separately approved.
- Settings: field allowlist; public/private address toggle; service-area verification; verified contact/social values; public response excludes private settings.
- Embedded media: authorization, ownership, file signature, size, orphan cleanup and no path leakage.
- Redirects: atomic slug change + redirect creation; reject self-loop/loop/chain; canonical destination and safe status code.

These are new test-design requirements, not tests already implemented or executed.

## 7. Remaining decisions and gates

1. Owner/client decision on general admin notes.
2. Confirm one-category-per-article baseline or approve multi-category change.
3. Confirm if standalone category/media/redirect management is out of Phase 1 (current UX evidence says it is).
4. Final content field allowlists and rich-text format/sanitization policy.
5. Exact slug normalization, redirect transaction/chain policy.
6. Publication-time and republish timestamp behavior for articles.
7. Media visibility, upload, processing and retention policies; host limits.
8. Hosting/origin evidence for Sanctum/session/CSRF/CORS.
9. Exact OpenAPI response/error schemas and executable contract tests.

## 8. Validation

- UX specifications reconciled: Admin UX Roadmap, Requests, Services, Portfolio, Blog, Settings v1.0.0.
- OpenAPI file created: No.
- Endpoint implementation: No.
- Automated tests created/executed: No.
- Owner approvals implied: None.
- Implementation authorization: No.


## 9. Media and redirect operation coverage supplement — 2026-12-14

The field-level contract uses featured-media references across services, portfolio, articles and settings, but the original operation table did not define a complete shared content-media upload/create operation. Issue #55 / PR #56 records this gap.

| Candidate operation ID | Method / path or layer | Auth / protection | Coverage |
|---|---|---|---|
| `adminMediaUpload` | POST `/api/v1/admin/media` | Admin session + CSRF + approved upload rate/size limits | Uploads shared content media only; stores it private and returns opaque id plus safe metadata. Resource attachment validates relation compatibility. Request attachments are excluded. No media-library CRUD/purge screen. |
| `publicMediaRead` | Public delivery layer; exact URL strategy pending host review | Public read only when referenced by published/eligible content | Delivers public content media only; never staged files or private request attachments. |
| Resource create/update operations | Existing service, portfolio, article and settings operations | Admin session + CSRF | Validate media class/eligibility and attach the media reference transactionally with the resource mutation. |
| `publicServiceRequestCreate` | Existing POST `/api/v1/service-requests` | Public + rate limit + idempotency | REQ-001–014; owner/host gates |
| `publicRedirectResolve` | Next.js server/route layer | Public read | RED-005–008 |

Portfolio gallery attach/update/detach operations remain relation operations. Detach never means physical media deletion. The full lifecycle and candidate test additions are specified in `PHASE-1-MEDIA-AND-REDIRECT-OPERATION-COVERAGE.md`.

Redirect creation is a side effect of a published service/portfolio/article slug mutation, committed in the same DB transaction as the slug change. A collision, self-loop or prohibited chain rejects the entire mutation. Cache revalidation happens only after commit.

## 10. Validation status

- Operation-to-field/test coverage supplement: documented in PR #56.
- Shared admin content-media upload operation identified: candidate only.
- Public media delivery and private request attachment boundaries clarified: proposal only.
- Redirect mutation atomicity clarified: proposal only.
- OpenAPI, endpoints, migrations, tests and host validation: not created or executed.
- Owner/host approval: none implied.
- Implementation authorization: none.

## 11. Operation-to-test traceability status — 2026-12-24

The Section 3 operation rows now reference stable candidate test IDs. The supplemental media/redirect operations in Section 9 map as follows:

| Supplemental operation | Contract test coverage |
|---|---|
| `adminMediaUpload` | MED-014–018; upload policy/host gates |
| `publicMediaRead` | MED-019/020; publication eligibility and private-class isolation |
| Resource create/update media attachment | MED-016/017/024; media-class and relation compatibility |
| Request multipart attachment handling | REQ-001–014; MED-001–009; owner/host gates |
| `publicRedirectResolve` | RED-005–008 |

IDs are acceptance design, not executable tests. Before OpenAPI authoring, verify that each operation has a request/response DTO, exact auth/CSRF/rate-limit policy, privacy/cache classification, success/error mapping and query allowlist. No operation is considered implementation-ready solely because it appears in this inventory.
