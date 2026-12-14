# Phase 1 Admin API Resource Decomposition — HM-SERVICE-001

**Version:** 0.1.0  
**Status:** Engineering decomposition proposal; not frozen OpenAPI and not implementation authorization  
**Date:** 2026-12-14  
**Sources:** Admin UX Roadmap v1.6.0; Database Design; API Contract; OpenAPI Contract Coverage; Issue #42

## 1. Purpose

The Admin UX Roadmap defines one administrator and these management areas: requests, services, portfolio, blog/articles, and general settings. The current API coverage matrix groups most content management under a generic CRUD line. This document decomposes that line into bounded resource capabilities so each can receive explicit schemas, permissions, validation, tests and traceability.

The route/method patterns below are **candidate REST shapes only**. They do not freeze field names, deletion behavior, upload transport, publication workflow, or exact response envelopes. The eventual OpenAPI contract must be reconciled with the approved content baselines and DB model.

## 2. Shared admin API rules

- Every operation is server-authorized for the single Phase 1 administrator. Client-side route guards are not authorization.
- Cookie/session authentication follows Laravel Sanctum; origin, CSRF, cookie and trusted-proxy settings remain host/domain gated.
- All admin responses use `Cache-Control: private, no-store`.
- Mutations require CSRF/origin protection and server-side validation.
- Success is returned only after persistence commits.
- Draft/unpublished content is not public. Admin preview must not leak drafts through public cache or sitemap.
- Slugs are unique within the relevant resource namespace; collision behavior needs one stable error.
- Content/media deletion must follow the FK/delete matrix and retention policy. No cascade deletion of historical requests, audit/history or referenced media.
- Destructive operations are not specified as hard DELETE until soft-archive, restore and permanent purge rules are agreed.
- Pagination, sorting and filtering use allowlists and bounded values.
- No multi-admin role/permission matrix is in Phase 1.

## 3. Resource capability inventory

| Resource | Admin UX capability | Candidate collection/detail operations | Candidate mutation operations | Unresolved contract points |
|---|---|---|---|---|
| Service Requests | List/search/filter/sort; detail; attachment access; status change; history | `GET /admin/service-requests`; `GET /admin/service-requests/{id}`; `GET /admin/service-requests/{id}/history` | `PATCH /admin/service-requests/{id}/status` | Status transition graph; list filters/sort allowlist; identifier form; attachment policy; history actor/note schema; retention |
| Services | List; create; edit; draft/publish; active/inactive | `GET /admin/services`; `GET /admin/services/{id}` | `POST /admin/services`; `PATCH /admin/services/{id}` | Exact field allowlist from content baseline; category nullable/required rules; publication transitions; archive/restore; slug conflict |
| Service Categories | List/manage categories as required by service UX and DB model | `GET /admin/service-categories`; `GET /admin/service-categories/{id}` | Candidate `POST`/`PATCH` under `/admin/service-categories` | Confirm create/edit UI scope; category deletion/reassignment; slug uniqueness; service relationship rules |
| Portfolio Projects | List; create; edit; images/gallery; service relation; draft/publish | `GET /admin/portfolio`; `GET /admin/portfolio/{id}` | `POST /admin/portfolio`; `PATCH /admin/portfolio/{id}` | Exact project fields; image ordering; service relation; publication; archive/restore; real-work evidence/approval |
| Portfolio Images | Add/reorder/remove gallery items through project editor | Candidate nested reads under `/admin/portfolio/{id}/images` | Candidate attach/reorder/detach operations; method/path TBD | Media upload contract; ordering; shared media lifecycle; detach vs delete semantics |
| Articles (Blog) | List; create; edit; category/media; draft/publish | `GET /admin/articles`; `GET /admin/articles/{id}` | `POST /admin/articles`; `PATCH /admin/articles/{id}` | Public path remains `/blog`; API resource is `articles`; content format/sanitization; category; preview; slug; publication; archive |
| Article Categories | Category management if enabled by article UX | `GET /admin/article-categories`; `GET /admin/article-categories/{id}` | Candidate `POST`/`PATCH` under `/admin/article-categories` | Confirm management scope; deletion/reassignment; slug uniqueness |
| Media Library | Upload/select media for services, portfolio, articles and settings | Candidate `GET /admin/media`; `GET /admin/media/{id}` | Upload/attach/detach operations TBD; do not assume public/private equivalence | Public vs private visibility; file types/limits; image processing; orphan cleanup; reference counting; permanent deletion |
| Business Settings | Read/edit verified business identity/contact/hours/areas/social/branding settings | `GET /admin/settings` | Candidate `PATCH /admin/settings` | Exact field allowlist and verification/provenance; sensitive address/phone visibility; cache revalidation; secret fields excluded |
| Redirects | Redirect management exists in DB model; Admin UX scope must be confirmed | Candidate `GET /admin/redirects` | Candidate `POST`/`PATCH`; deletion/disable TBD | Confirm Phase 1 UI scope; allowlisted destination; loop prevention; 301/302; collision; audit |

## 4. Cross-resource operation contract checklist

For every operation, complete all of the following before OpenAPI freeze:

1. Stable operationId and canonical path/method.
2. Audience and authentication/authorization requirement.
3. Request path/query/header/body schema, including requiredness and nullability.
4. Response schema, status codes, empty/null behavior and pagination metadata.
5. Validation rules and stable machine-readable error codes.
6. Publication/visibility rules and public/admin field separation.
7. Cache headers and cache invalidation/revalidation behavior.
8. Idempotency/retry behavior for create/upload/mutation where applicable.
9. Media authorization, storage lifecycle and deletion/retention behavior.
10. Audit/history requirements and transaction boundaries.
11. Contract-test IDs from `PHASE-1-CONTRACT-TEST-MATRIX.md`.
12. Traceability to PRD, Admin UX, DB entities, Security Baseline and acceptance criteria.

## 5. Decisions deliberately not inferred

- Whether category management, media library and redirects receive standalone screens/endpoints in Phase 1 or remain embedded capabilities.
- Exact public/admin field allowlists for each content type.
- Whether content uses PUT or PATCH; candidate PATCH is not yet a frozen decision.
- Whether delete means archive, soft-delete, detach, or permanent purge.
- Whether draft preview uses authenticated API, signed short-lived URL, or another protected mechanism.
- Rich-text format, HTML sanitization allowlist and safe rendering rules.
- Media transformations, thumbnail sizes, upload limits and host storage capabilities.
- Cache revalidation mechanism and secret protection.
- Whether any business setting is private, public, or internal-only.

## 6. Proposed endpoint family outline (not frozen)

- Authentication: `/auth/csrf-cookie`, `/auth/admin/login`, `/auth/me`, `/auth/logout`.
- Dashboard: `/admin/dashboard`.
- Requests: `/admin/service-requests`, `/admin/service-requests/{id}`, `/admin/service-requests/{id}/status`, `/admin/service-requests/{id}/history`.
- Services/categories: `/admin/services`, `/admin/services/{id}`, `/admin/service-categories`, `/admin/service-categories/{id}`.
- Portfolio: `/admin/portfolio`, `/admin/portfolio/{id}`, nested project-image operations after media policy.
- Articles/categories: `/admin/articles`, `/admin/articles/{id}`, `/admin/article-categories`, `/admin/article-categories/{id}`.
- Media: `/admin/media` and protected resource operations after media lifecycle is approved.
- Settings: `/admin/settings`.
- Redirects: `/admin/redirects` only if Admin UX scope is confirmed.

These are API paths under `/api/v1`; they do not change frontend route names. Public website blog presentation remains `/blog`, while the API resource is `articles`.

## 7. Next work

1. Compare each row to the detailed UX specifications and PRD to confirm which capabilities truly belong in Phase 1.
2. Resolve category/media/redirect screen scope and exact content field allowlists.
3. Define create/update/publish/archive semantics without adding destructive behavior by inference.
4. Assign stable operationIds and link each operation to contract test IDs.
5. Add only stable schemas to the machine-readable OpenAPI 3.1 file after policy and host blockers are closed.
6. Keep Issue #42 open until schemas, executable contract tests and exact-head CI evidence are complete.

## 8. Validation record

- Resource decomposition authored: 2026-12-14.
- OpenAPI file created: No.
- Endpoint implementation: No.
- Automated tests created/executed: No.
- Owner/client approvals: None implied.
- Implementation authorized: No.


## 8. Reconciliation note — 2026-12-14

For the authoritative Phase 1 scope and candidate operation list, see `PHASE-1-ADMIN-API-OPERATION-INVENTORY.md`. This supersedes any implication in this earlier decomposition that standalone category CRUD, general Media Library CRUD, or Redirect CRUD screens are already approved. Current detailed Admin UX supports embedded category lookup, contextual media upload/attach/detach, and supporting redirect creation after published slug changes. It does not define standalone management screens for those supporting resources.
