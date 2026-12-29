# Phase 1 Admin API Operation Inventory — UX-Reconciled

**Version:** 0.2.0  
**Status:** UX-reconciled inventory; all authorized Phase 1 HTTP operations are represented in OpenAPI 3.1; not implementation authorization  
**Date:** 2026-12-14  
**Sources:** Admin UX Roadmap v1.6.0; WIREFRAME-ADMIN-REQUESTS/SERVICES/PORTFOLIO/BLOG/SETTINGS v1.0.0; Database Design v1.0.0; API Contract v1.0.0; Contract Test Matrix v0.1.0; Admin API Resource Decomposition v0.1.0.

## 1. Outcome of UX reconciliation

The Admin UX Roadmap defines the actual Phase 1 admin navigation as Login, Dashboard, Requests, Services, Portfolio, Blog and Settings. Detailed UX specifications define embedded category/media selection and slug redirect behavior. They do **not** establish standalone Phase 1 CRUD screens for categories, media library or redirects.

Therefore:
- Core admin resources: requests, services, portfolio projects, articles, business settings.
- Related embedded resources: service/article category lookup, portfolio gallery relations and shared content-media upload/attach/detach. Request attachment resources are excluded.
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

Inventory aliases remain stable traceability labels. OpenAPI operationIds and paths are now machine-readable for all authorized Phase 1 HTTP operations; see Section 3.1d. This is contract completion only, not implementation authorization or runtime evidence.

| Operation ID (proposed) | Method + API path | Capability | Auth | Matrix tests / gate |
|---|---|---|---|---|
| authCsrfBootstrap | GET `/api/v1/auth/csrf-cookie` | Browser CSRF/session bootstrap | Browser origin policy | AUTH-005; OpenAPI `bootstrapAdminCsrfCookie` |
| adminLogin | POST `/api/v1/auth/admin/login` | Single-admin login using email-or-phone identifier | Public + CSRF + named login rate limit | AUTH-003/004; OpenAPI `loginAdmin` |
| adminSessionRead | GET `/api/v1/auth/me` | Minimal current admin identity | Admin session | AUTH-001/007; OpenAPI `getAdminSession` |
| adminLogout | POST `/api/v1/auth/logout` | Invalidate session | Admin session + CSRF | AUTH-005/006; OpenAPI `logoutAdmin` |
| adminDashboardRead | GET `/api/v1/admin/dashboard` | Real request KPI counts + latest ten requests | Admin session | DASH-001; AUTH-001/007; OpenAPI `getAdminDashboard` |
| adminRequestList | GET `/api/v1/admin/service-requests` | Search/filter/sort/paginate requests | Admin session | ADM-REQ-001; AUTH-001; OpenAPI `listAdminServiceRequests` |
| adminRequestRead | GET `/api/v1/admin/service-requests/{id}` | Request detail | Admin session | ADM-REQ-002; AUTH-001/002; OpenAPI `getAdminServiceRequest` |
| adminRequestStatusChange | PATCH `/api/v1/admin/service-requests/{id}/status` | Controlled status transition + optional event note | Admin session + CSRF | ST-002–009; owner-authorized graph; OpenAPI `changeAdminServiceRequestStatus` |
| adminRequestHistoryRead | GET `/api/v1/admin/service-requests/{id}/history` | Append-only history | Admin session | ST-001/006/007/009; OpenAPI `listAdminServiceRequestHistory` |
| ~~adminRequestAttachmentRead~~ | Excluded — no Phase 1 request attachment endpoint | Customer request-image uploads and attachment delivery are excluded; historical proposals are superseded | No request-attachment schema, relation, storage, route or UI | No operationId; do not implement |
| adminServiceList | GET `/api/v1/admin/services` | Search/filter/sort/paginate services | Admin session | SVC-009; AUTH-001 |
| adminServiceCreate | POST `/api/v1/admin/services` | Create Draft/Inactive service | Admin session + CSRF | SVC-010 |
| adminServiceRead | GET `/api/v1/admin/services/{id}` | Read draft/published/archived service | Admin session | SVC-011 |
| adminServiceUpdate | PATCH `/api/v1/admin/services/{id}` | Update service fields | Admin session + CSRF | SVC-012/013 |
| adminServicePublish | POST `/api/v1/admin/services/{id}/publish` | Explicit publish action | Admin session + CSRF | SVC-014 |
| adminServiceUnpublish | POST `/api/v1/admin/services/{id}/unpublish` | Remove service from public state | Admin session + CSRF | SVC-015 |
| adminServiceArchive | POST `/api/v1/admin/services/{id}/archive` | Archive service | Admin session + CSRF | SVC-016 |
| adminServiceActivationChange | PATCH `/api/v1/admin/services/{id}/activation` | Toggle active/inactive independently from publication | Admin session + CSRF | SVC-017 |
| adminServiceCategoryLookup | GET `/api/v1/admin/service-categories` | Populate optional category selector | Admin session | SVC-018 |
| adminPortfolioList | GET `/api/v1/admin/portfolio` | Search/filter/sort/paginate projects | Admin session | PORT-008; AUTH-001 |
| adminPortfolioCreate | POST `/api/v1/admin/portfolio` | Create Draft project | Admin session + CSRF | PORT-009 |
| adminPortfolioRead | GET `/api/v1/admin/portfolio/{id}` | Read project and gallery | Admin session | PORT-010 |
| adminPortfolioUpdate | PATCH `/api/v1/admin/portfolio/{id}` | Update project fields | Admin session + CSRF | PORT-011 |
| adminPortfolioPublish | POST `/api/v1/admin/portfolio/{id}/publish` | Publish only approved real work | Admin session + CSRF | PORT-012 |
| adminPortfolioUnpublish | POST `/api/v1/admin/portfolio/{id}/unpublish` | Unpublish project | Admin session + CSRF | PORT-013 |
| adminPortfolioArchive | POST `/api/v1/admin/portfolio/{id}/archive` | Archive project | Admin session + CSRF | PORT-014 |
| adminPortfolioImageAttach | POST `/api/v1/admin/portfolio/{id}/images` | Attach approved media with alt/caption/order | Admin session + CSRF | PORT-015; MED-016/017 |
| adminPortfolioImageUpdate | PATCH `/api/v1/admin/portfolio/{id}/images/{imageId}` | Update alt/caption/order | Admin session + CSRF | PORT-016 |
| adminPortfolioImageDetach | DELETE `/api/v1/admin/portfolio/{id}/images/{imageId}` | Detach image relation, not unconditional file purge | Admin session + CSRF | PORT-017; MED-024 |
| adminArticleList | GET `/api/v1/admin/articles` | Search/filter/sort/paginate articles | Admin session | ART-009; AUTH-001 |
| adminArticleCreate | POST `/api/v1/admin/articles` | Create Draft article | Admin session + CSRF | ART-010 |
| adminArticleRead | GET `/api/v1/admin/articles/{id}` | Read article and associated media | Admin session | ART-011 |
| adminArticleUpdate | PATCH `/api/v1/admin/articles/{id}` | Update article fields | Admin session + CSRF | ART-012 |
| adminArticlePublish | POST `/api/v1/admin/articles/{id}/publish` | Publish approved article | Admin session + CSRF | ART-013 |
| adminArticleUnpublish | POST `/api/v1/admin/articles/{id}/unpublish` | Return article to private state | Admin session + CSRF | ART-014 |
| adminArticleArchive | POST `/api/v1/admin/articles/{id}/archive` | Archive article | Admin session + CSRF | ART-015 |
| adminArticleCategoryLookup | GET `/api/v1/admin/article-categories` | Populate category selector | Admin session | ART-016 |
| adminSettingsRead | GET `/api/v1/admin/settings` | Read editable verified business settings | Admin session | SET-006 |
| adminSettingsUpdate | PATCH `/api/v1/admin/settings` | Update approved settings | Admin session + CSRF | SET-007–011 |
| publicSettingsRead | GET `/api/v1/settings/public` | Public allowlisted settings | Public | SET-001–005 |
| publicServiceList | GET `/api/v1/services` | Active+published services | Public | PUB-001/003–006; SVC-017 |
| publicServiceRead | GET `/api/v1/services/{slug}` | Active+published service detail | Public | PUB-002; SVC-017 |
| publicServiceCategoryList | GET `/api/v1/service-categories` | Active public service categories | Public | PUB-010 |
| publicPortfolioList | GET `/api/v1/portfolio` | Published approved portfolio | Public | PUB-001/003–006 |
| publicPortfolioRead | GET `/api/v1/portfolio/{slug}` | Published approved portfolio detail | Public | PUB-002 |
| publicArticleList | GET `/api/v1/articles` | Published articles mapped to browser /blog | Public | PUB-001/003–006/009 |
| publicArticleRead | GET `/api/v1/articles/{slug}` | Published article mapped to /blog/{slug} | Public | PUB-002/009 |
| publicArticleCategoryList | GET `/api/v1/article-categories` | Active public article categories | Public | PUB-011 |
| publicServiceRequestCreate | POST `/api/v1/service-requests` | Public request submission | Public + rate limit + idempotency | REQ-001–014; owner/host gates |
| publicRedirectResolve | GET path resolution at Next.js edge/server | Resolve approved old slug to canonical destination | Public read | RED-005–008 |

### 3.1c Machine-readable dashboard operation status — 2026-12-27

`adminDashboardRead` is represented as `GET /api/v1/admin/dashboard` (`getAdminDashboard`). It returns only real persisted request counts (total, new, reviewing, in-progress and completed) plus at most ten newest requests. The recent rows reuse the minimized admin request-list DTO; no address, description, attachment or history note is exposed. Counts include non-deleted requests across all statuses for the total; cancelled and contact-needed are not extra KPI cards. The response includes a server-generated UTC `generated_at` and uses private/no-store caching. There is no caller-controlled limit or auto-refresh.

### 3.1b Machine-readable authentication-operation status — 2026-12-27

All four Phase 1 browser-session operations now have OpenAPI 3.1 paths and stable operationIds:
- `authCsrfBootstrap` → `bootstrapAdminCsrfCookie`
- `adminLogin` → `loginAdmin`
- `adminSessionRead` → `getAdminSession`
- `adminLogout` → `logoutAdmin`

Login uses the generic `identifier` field (configured email or phone) plus password and a CSRF header. Invalid credentials produce a generic 401 without account enumeration. The current-session DTO is limited to internal decimal-string id, name, email and the single Phase 1 admin role. Logout invalidates the server-side session and returns 204. Cookie names/attributes, origin topology, CORS/stateful domains and trusted proxies remain host-gated; numeric thresholds, session expiry and recovery remain security gates.

### 3.1a Machine-readable request-operation status — 2026-12-27

The following four request-administration operations now have concrete OpenAPI 3.1 paths, operationIds, typed DTOs, auth/CSRF declarations, cache classification, query parameters and stable error responses:
- `adminRequestList` → `listAdminServiceRequests`
- `adminRequestRead` → `getAdminServiceRequest`
- `adminRequestStatusChange` → `changeAdminServiceRequestStatus`
- `adminRequestHistoryRead` → `listAdminServiceRequestHistory`

Their internal unsigned BIGINT identifiers are serialized as decimal strings. The list query contract and date/order semantics are specified in the Field Contract Register and OpenAPI Coverage Matrix. Request detail excludes embedded history to keep payloads bounded; history has its own paginated endpoint. This does not close runtime auth, transaction, privacy-retention or rate-limit gates.

## 4. UX-to-data conflict decisions

### 4.1 Internal admin notes — resolved for the Phase 1 baseline

- `WIREFRAME-ADMIN-REQUESTS.md` contains a legacy internal admin-notes section and an older statement that the DB baseline includes `admin_notes`.
- The current canonical `DATABASE-DESIGN.md`, `API-CONTRACT.md`, and `PHASE-1-API-FIELD-CONTRACT-REGISTER.md` supersede that legacy wording: **general mutable admin notes are excluded from Phase 1**.
- The only note-like field in the current contract is the optional `request_status_histories.note`, scoped to one status-change event and append-only. It is not a general notes module.
- Do not build a notes UI, API operation, table/column, or mutable notes field. The old wireframe text must be treated as a stale design reference until formally revised.
- Reintroducing general notes requires a formal owner-approved scope/data-model change covering visibility, edit/delete, audit, retention, export and tests.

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
- Customer request-image uploads and all request-attachment delivery are excluded from Phase 1; do not create a request-attachment media class, route, table, storage object or UI.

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

Completed in the 2026-12-24 operation-to-test traceability increment (Issue #65 / PR #66). The matrix now contains operation-level suites for service lifecycle, portfolio/gallery, articles/categories, settings, request query/detail privacy, dashboard, status history, public category lookups, shared media and redirects. The inventory's 50 primary rows and supplemental media/redirect operations map to stable test IDs or explicit owner/host gates. These are acceptance scenarios, not executable tests or PASS evidence.

## 7. Remaining decisions and gates

1. General mutable admin notes are excluded from the Phase 1 baseline. Any later reintroduction requires a formal owner-approved scope/data-model change; until then, do not add a notes field, table, UI or endpoint. The optional event-scoped status-history note remains distinct and append-only.
2. Final public/admin/write DTO field allowlists and the permitted rich-text format/sanitization policy, reconciled with the actual UX and content approval rules.
3. Exact slug normalization, reserved-slug rules, redirect transaction/chain policy and cache-revalidation behavior.
4. Article publication timestamp semantics on first publish, unpublish and republish.
5. Admin/content-media visibility and upload/processing/retention policy, including host-verified limits. Customer request-image attachments are excluded from Phase 1.
6. Hosting/domain evidence for Sanctum origin, cookies, CSRF, CORS, trusted proxies and session behavior.
7. Remaining Phase 1 OpenAPI response/error schemas, endpoint-specific HTTP mapping and executable runtime contract tests. The request-intake/notification subset is already represented in `docs/06-api/openapi.yaml`.

Resolved by current UX/data evidence (not open decisions): one optional article category is the current schema baseline; category/media/redirect standalone management screens are outside the current Admin UX, with lookup/scoped/supporting operations only.

## 8. Validation

- UX specifications reconciled: Admin UX Roadmap, Requests, Services, Portfolio, Blog, Settings v1.0.0.
- Historical status as of 2026-12-14: OpenAPI file had not yet been created.
- Superseding status as of 2026-12-27: scoped OpenAPI 3.1 request/notification slice exists at `docs/06-api/openapi.yaml` and validates in CI; complete API coverage remains incomplete.
- Endpoint implementation: No.
- Documentation/schema tests are now created and CI-validated; runtime endpoint tests remain uncreated.
- No implementation authorization is implied.


## 9. Media and redirect operation coverage supplement — 2026-12-14

The field-level contract uses featured-media references across services, portfolio, articles and settings, but the original operation table did not define a complete shared content-media upload/create operation. Issue #55 / PR #56 records this gap.

| Candidate operation ID | Method / path or layer | Auth / protection | Coverage |
|---|---|---|---|
| `adminMediaUpload` | POST `/api/v1/admin/media` | Admin session + CSRF + approved upload rate/size limits | Uploads shared content media only; stores it private and returns opaque id plus safe metadata. Resource attachment validates relation compatibility. Request attachments are excluded. No media-library CRUD/purge screen. |
| `publicMediaRead` | Public delivery layer; exact URL strategy pending host review | Public read only when referenced by published/eligible content | Delivers approved public content media only; never staged/private files. Not a public API operation in OpenAPI. |
| Resource create/update operations | Existing service, portfolio, article and settings operations | Admin session + CSRF | Validate media class/eligibility and attach the media reference transactionally with the resource mutation. |
| `publicServiceRequestCreate` | Existing POST `/api/v1/service-requests` | Public + approved rate limit + idempotency | REQ-001–016; no attachment fields or multipart request upload |
| `publicRedirectResolve` | Next.js server/route layer | Public read | RED-005–008 |

Portfolio gallery attach/update/detach operations remain relation operations. Detach never means physical media deletion. The full lifecycle and candidate test additions are specified in `PHASE-1-MEDIA-AND-REDIRECT-OPERATION-COVERAGE.md`.

Redirect creation is a side effect of a published service/portfolio/article slug mutation, committed in the same DB transaction as the slug change. A collision, self-loop or prohibited chain rejects the entire mutation. Cache revalidation happens only after commit.

## 10. Validation status

- Operation-to-field/test coverage supplement: documented in PR #56.
- Shared admin content-media upload operation identified: candidate only.
- Public media delivery remains host-gated; customer request-image uploads and request-attachment delivery are excluded from Phase 1.
- Redirect mutation atomicity clarified: proposal only.
- At this 2026-12-14 historical checkpoint, OpenAPI/endpoints/migrations/tests/host validation were not created or executed. Current superseding OpenAPI status is recorded in Section 12.
- Owner/host approval: none implied.
- Implementation authorization: none.

## 11. Operation-to-test traceability status — 2026-12-24

The Section 3 operation rows now reference stable candidate test IDs. The supplemental media/redirect operations in Section 9 map as follows:

| Supplemental operation | Contract test coverage |
|---|---|
| `adminMediaUpload` | MED-014–018; upload policy/host gates |
| `publicMediaRead` | MED-019/020; publication eligibility and private-class isolation |
| Resource create/update media attachment | MED-016/017/024; media-class and relation compatibility |
| ~~Request multipart attachment handling~~ | Excluded from Phase 1 by owner-authorized scope; no field/table/relation/endpoint/storage/UI/migration |
| `publicRedirectResolve` | RED-005–008 |

IDs are acceptance design, not executable tests. Before OpenAPI authoring, verify that each operation has a request/response DTO, exact auth/CSRF/rate-limit policy, privacy/cache classification, success/error mapping and query allowlist. No operation is considered implementation-ready solely because it appears in this inventory.


## 4. Transactional notification administration — Phase 1 design addition

The owner-authorized Phase 1 notification subsystem adds these candidate operations to the existing Settings/Requests admin surface. They remain candidate API contracts until OpenAPI 3.1 schemas and executable tests are frozen.

| Operation ID (proposed) | Method + API path | Capability | Auth | Matrix tests / gate |
|---|---|---|---|---|
| adminNotificationList | GET /api/v1/admin/notifications | Paginated delivery history; masked destination and safe attempt summary | Admin session | SMS-001–026 |
| adminNotificationSettingsRead | GET /api/v1/admin/notification-settings | Provider status, sender line, global/event switches and template mapping metadata | Admin session | SMS-019/024/026 |
| adminNotificationSettingsUpdate | PATCH /api/v1/admin/notification-settings | Update allowlisted non-secret settings/event switches | Admin session + CSRF | SMS-019/025 |
| adminNotificationTemplatesRead | GET /api/v1/admin/notification-templates | Read canonical template versions and provider approval state | Admin session | SMS-022 |
| adminNotificationRecipientsRead | GET /api/v1/admin/notification-recipients | List masked internal recipients and verification state | Admin session | SMS-002/024 |
| adminNotificationRecipientCreate | POST /api/v1/admin/notification-recipients | Create pending recipient and initiate verification challenge | Admin session + CSRF | SMS-002/024 |
| adminNotificationRecipientVerify | POST /api/v1/admin/notification-recipients/{id}/verify | Verify a recipient challenge before enabling internal alerts | Admin session + CSRF | SMS-002/024 |
| adminNotificationRecipientUpdate | PATCH /api/v1/admin/notification-recipients/{id} | Enable/disable recipient and allowlisted internal event types | Admin session + CSRF | SMS-002/019 |
| adminNotificationConnectionTest | POST /api/v1/admin/notification-settings/test-connection | Server-side read-only provider connectivity/line check; no message sent | Admin session + CSRF | SMS-019/024/025 |
| adminNotificationRead | GET /api/v1/admin/notifications/{id} | Read sanitized notification and attempt detail | Admin session | SMS-008–017 |
| adminNotificationRetry | POST /api/v1/admin/notifications/{id}/retry | Retry eligible failed/uncertain notification; audited | Admin session + CSRF | SMS-011–016 |
| adminNotificationResend | POST /api/v1/admin/notifications/{id}/resend | Explicit separately audited resend, including previously delivered message | Admin session + CSRF | SMS-016 |
| adminNotificationTestSend | POST /api/v1/admin/notifications/test | Send approved template to verified admin-controlled destination | Admin session + CSRF | SMS-024 |
| adminNotificationConnectionTest | POST /api/v1/admin/notification-settings/test-connection | Read-only provider connectivity/line check; no message sent | Admin session + CSRF | SMS-019/024/025 |
| adminNotificationRecipientList | GET /api/v1/admin/notification-recipients | List masked internal recipients and verification state | Admin session | SMS-002/024 |
| adminNotificationRecipientCreate | POST /api/v1/admin/notification-recipients | Create pending recipient and initiate verification challenge | Admin session + CSRF | SMS-002/024 |
| adminNotificationRecipientVerify | POST /api/v1/admin/notification-recipients/{id}/verify | Verify a recipient challenge before enabling internal alerts | Admin session + CSRF | SMS-002/024 |
| adminNotificationRecipientUpdate | PATCH /api/v1/admin/notification-recipients/{id} | Enable/disable recipient and allowlisted internal event types | Admin session + CSRF | SMS-002/019 |
| adminNotificationRead | GET /api/v1/admin/notifications/{id} | Read sanitized notification and attempt detail | Admin session | SMS-008–017 |
| adminNotificationResend | POST /api/v1/admin/notifications/{id}/resend | Explicit separately audited resend; distinct from retry | Admin session + CSRF | SMS-016 |
| providerDeliveryCallback | Not included for SMS.ir initial adapter; only add a provider-specific route if a later provider demonstrably supports authenticated callbacks | No callback assumption | N/A | SMS-009/010 |
| providerDeliveryStatusSync | Internal scheduled worker; no public route | Poll SMS.ir message/pack reports and reconcile provider states | Server-side provider credential; no browser session | SMS-008–010/027 |

No arbitrary-message composer, bulk-recipient upload, public notification history or public reference lookup is included. No SMS provider has been selected. A future adapter may use authenticated status polling only if the selected provider supports it; no public delivery callback route is included. Any provider callback is a separate adapter-specific change only after official support, signature verification and replay protection are proven. The current scoped OpenAPI artifact is `docs/06-api/openapi.yaml`; it covers request intake and notifications only, not the complete inventory.


## 12. Scoped OpenAPI 3.1 status — 2026-12-27

The machine-readable contract at `docs/06-api/openapi.yaml` represents the authorized Phase 1 HTTP operation inventory (62 unique operationIds across 52 paths), including public content/settings, dashboard, request lifecycle, browser auth/session, admin content CRUD/lifecycle, gallery relations, shared content-media upload and notifications. Redirect resolution and public media delivery are server-layer behaviors; provider status polling is an internal worker only if supported by the selected provider. Customer request attachments and manual redirect/media-library CRUD are excluded. Candidate implementation evidence now exists in PRs #79 and #85–#89; API/media/host/runtime gaps remain and are not implied complete by the OpenAPI contract.


### 3.1d Full machine-readable operation mapping — 2026-12-27

Inventory aliases remain for traceability; the operationId is the canonical generated/API contract identifier.

| Capability | Canonical OpenAPI operationIds | Canonical API path(s) |
|---|---|---|
| Public services | listPublicServices, getPublicService, listPublicServiceCategories | GET /api/v1/services; /services/{slug}; /service-categories |
| Public portfolio | listPublicPortfolio, getPublicPortfolioProject | GET /api/v1/portfolio; /portfolio/{slug} |
| Public blog | listPublicArticles, getPublicArticle, listPublicArticleCategories | GET /api/v1/articles; /articles/{slug}; /article-categories |
| Public settings | getPublicSettings | GET /api/v1/settings/public |
| Admin services | listAdminServices, createAdminService, getAdminService, updateAdminService, publishAdminService, unpublishAdminService, archiveAdminService, changeAdminServiceActivation, listAdminServiceCategories | GET/POST /api/v1/admin/services; GET/PATCH /services/{id}; explicit lifecycle/activation actions; GET /service-categories |
| Admin portfolio | listAdminPortfolio, createAdminPortfolioProject, getAdminPortfolioProject, updateAdminPortfolioProject, publishAdminPortfolioProject, unpublishAdminPortfolioProject, archiveAdminPortfolioProject, attachAdminPortfolioImage, updateAdminPortfolioImage, detachAdminPortfolioImage | GET/POST /api/v1/admin/portfolio; GET/PATCH /portfolio/{id}; lifecycle and /images relation actions |
| Admin blog | listAdminArticles, createAdminArticle, getAdminArticle, updateAdminArticle, publishAdminArticle, unpublishAdminArticle, archiveAdminArticle, listAdminArticleCategories | GET/POST /api/v1/admin/articles; GET/PATCH /articles/{id}; lifecycle actions; GET /article-categories |
| Admin settings | getAdminSettings, updateAdminSettings | GET/PATCH /api/v1/admin/settings |
| Shared content media | uploadAdminContentMedia | POST /api/v1/admin/media |

All admin mutations require authenticated cookie session + CSRF. Content lists use bounded pagination and allowlisted filters/sort. Public DTOs omit internal database IDs and administrator/storage metadata. Service activation is independent from publication. Gallery detach never purges shared media. Published slug redirect persistence is atomic with the content mutation; resolution belongs to Next.js. Public media URL/cache policy remains host-gated.
