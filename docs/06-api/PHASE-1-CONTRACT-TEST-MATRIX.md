# Phase 1 API Contract Test Matrix — HM-SERVICE-001

**Version:** 0.1.0  
**Status:** Test-design baseline only; NOT executable test evidence and NOT implementation authorization  
**Date:** 2026-12-14  
**Related:** Issue #42; PR #43; ADR-0001; PRD v1.0.0; API Contract; OpenAPI Contract Coverage; Database Design; Authentication and Security Baseline

## 1. Evidence boundary

This matrix converts documented requirements into testable acceptance criteria. It creates no API, migration, test suite, OpenAPI file or test execution. A row is complete only when an automated test exists, runs on the exact PR head, and its result is inspected. A written expected result is not a PASS.

Gate labels: **Implementation** = requires application code; **Decision** = requires owner/client approval; **Host** = requires purchased-plan evidence; **Contract** = requires schema/error mapping to be frozen.

## 2. Shared invariants

- API base path `/api/v1`; HTTPS outside local development.
- Request creation requires full name, phone, service, city and area. Service must be active/published.
- Optional fields: exact address, description, attachment(s), preferred-contact time. Preferred contact means time, not channel; exact representation remains undecided.
- Initial status is `new`; request and initial history insertion are atomic.
- Canonical statuses are exactly `new`, `reviewing`, `contact_needed`, `in_progress`, `completed`, `cancelled`; transition edges and reopening remain unapproved.
- `Idempotency-Key` UUID per logical submission; same key/same normalized payload replays original success; different payload returns `409 IDEMPOTENCY_CONFLICT`; persist only a hash with a unique constraint. Key lifetime follows request retention.
- Attachments, if enabled, are private and every read requires authorization. Proposed type/count/size limits are provisional pending approval and host evidence.
- Admin/session/request/private-media responses use `Cache-Control: private, no-store`. Public endpoints expose active/published content only.
- Pagination proposal: page default 1; per_page default 10, min 1, max 100; deterministic order includes unique tie-breaker. Unknown sort/filter keys rejected.
- No success response before transaction commit. Never expose stack traces, SQL details, secrets, storage paths, session values or private attachment URLs.

## 3. Test matrix

### 3.1 Public request intake

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| REQ-001 | Valid required fields and active service | One request, status `new`, one initial history event; success after commit | Implementation |
| REQ-002 | Missing full name | `422 VALIDATION_ERROR`; no persistence | Implementation |
| REQ-003 | Missing phone | `422 VALIDATION_ERROR`; no persistence | Implementation |
| REQ-004 | Missing service | `422 VALIDATION_ERROR`; generic request rejected | Implementation |
| REQ-005 | Unknown/inactive/unpublished service | Reject; no request | Implementation |
| REQ-006 | Missing city or area | `422 VALIDATION_ERROR`; no persistence | Implementation |
| REQ-007 | All optional fields omitted | Accept when required fields are valid | Implementation |
| REQ-008 | Preferred-contact channel supplied | Do not reinterpret as time; reject unknown field or follow explicitly frozen compatibility policy | Contract |
| REQ-009 | DB failure while inserting initial history | Full rollback; no success or orphan request | Implementation |
| REQ-010 | Malformed JSON/content type | Stable client error; no persistence/internal details | Contract |
| REQ-011 | Same idempotency key and same normalized payload | Replay original success; no duplicate request/history | Implementation |
| REQ-012 | Same key, different payload | `409 IDEMPOTENCY_CONFLICT`; original record unchanged | Implementation |
| REQ-013 | Concurrent same-key submissions | Exactly one logical request; retries resolve to same result | DB + implementation |
| REQ-014 | Key reuse after retention/deletion boundary | Follow approved request/key lifecycle; no independent TTL inferred | Decision |

### 3.2 Uploads and private media

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| MED-001 | Valid image within final limits | Accept only after types/count/size and host limits approved | Decision + Host |
| MED-002 | Spoofed MIME/extension | Validate signature and decoded content; reject mismatch | Implementation |
| MED-003 | Malformed or non-image payload | Reject safely; no public exposure | Implementation |
| MED-004 | File/count/body limit exceeded | Stable 413/422; no partial request or orphan files | Decision + Host |
| MED-005 | Request fails after file staging | Cleanup or deterministic orphan cleanup | Implementation |
| MED-006 | Unauthenticated private-media read | Deny; no URL/metadata leakage | Auth + implementation |
| MED-007 | Admin requests unrelated/nonexistent attachment | Deny under approved non-disclosure policy | Privacy + implementation |
| MED-008 | Inspect storage identifier/path | Random storage name; no path in API response | Implementation |
| MED-009 | Inspect private-media cache headers | `private, no-store`; never shared-cacheable | Implementation |

### 3.3 Status lifecycle and history

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| ST-001 | Create request | Initial state exactly `new`; one initial history event | Implementation |
| ST-002 | Unknown status value | Stable validation error; state unchanged | Implementation |
| ST-003 | Disallowed transition | `409 INVALID_STATUS_TRANSITION` or final mapped code; state/history unchanged | Decision + implementation |
| ST-004 | Allowed transition | Request update and one history event committed atomically | Decision + implementation |
| ST-005 | History insert failure | Roll back status change | Implementation |
| ST-006 | Update/delete existing history event | No mutation endpoint; history append-only | Implementation |
| ST-007 | Add event note | Note bound to that event, actor and timestamp; no general notes resource | Implementation |
| ST-008 | Reopen completed/cancelled request | Follow approved terminal/reopen policy; currently blocked | Decision |

### 3.4 Authentication and authorization

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| AUTH-001 | Unauthenticated admin request | `401 UNAUTHENTICATED`; no private data | Host + implementation |
| AUTH-002 | Authenticated but unauthorized mutation | `403 FORBIDDEN`; no mutation | Implementation |
| AUTH-003 | Invalid login | Generic safe failure; no account enumeration; throttling per approved limits | Decision + implementation |
| AUTH-004 | Successful login | Session rotation; Secure, HttpOnly cookie; no browser token storage | Host + implementation |
| AUTH-005 | Missing/invalid CSRF or origin protection | Reject state change | Host + implementation |
| AUTH-006 | Logout | Server-side invalidation; subsequent admin request unauthenticated | Implementation |
| AUTH-007 | Admin/session response headers | `private, no-store` | Implementation |
| AUTH-008 | Build output inspection | No server secrets/private configuration in browser bundle | CI + implementation |

### 3.5 Public content, pagination and errors

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| PUB-001 | Public list of services/articles/portfolio | Active and published only | Implementation |
| PUB-002 | Fetch draft/inactive content by slug | `404 NOT_FOUND`; no leakage | Implementation |
| PUB-003 | Default pagination | Page 1, 10 items | Contract + implementation |
| PUB-004 | per_page 0 or above 100 | `422 VALIDATION_ERROR` | Implementation |
| PUB-005 | Unknown sort/filter key | `422`; no unsafe SQL interpolation | Implementation |
| PUB-006 | Equal timestamps across pages | Stable unique tie-breaker; no unstable duplicates | Implementation |
| PUB-007 | Known validation/auth/conflict/rate-limit errors | Stable envelope/code; no framework internals | Contract |
| PUB-008 | Public published content caching | Bounded public freshness policy; no private data | Contract |
| PUB-009 | Public route naming | Public website uses `/blog`; API resource `/api/v1/articles`; no public `/articles` route implied | Implementation |

### 3.6 Operational and privacy lifecycle

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| OPS-001 | Request/attachment deletion or anonymization | Only under approved retention policy; preserve required audit/legal evidence | Decision |
| OPS-002 | Backup restore | Demonstrate RPO/RTO and restore evidence before Production | Host + owner |
| OPS-003 | Admin recovery | Verified monitored channel; no assumed email/SMS | Owner |
| OPS-004 | Rate limit | Named buckets and safe 429; numeric thresholds after abuse/load review | Security |
| OPS-005 | Logs | No passwords, session values, tokens, private content or unnecessary customer data | Implementation |
| OPS-006 | Public tracking reference | No reference/lookup until disclosure decision; never sequential DB ID as token | Decision |

## 4. OpenAPI coverage linkage

Every operation in `OPENAPI-CONTRACT-COVERAGE.md` must reference applicable test IDs. Admin CRUD for Services, Categories, Portfolio, Articles, Media, Business Settings and Redirects still requires endpoint-level operation IDs, schemas, permissions, validation, status codes, cache behavior and tests. Listing an operation in a matrix does not prove coverage.

## 5. Contract-freeze blockers

1. Owner/client approval of status transition edges, terminal/reopen behavior and Persian labels.
2. Preferred-time representation or explicit omission.
3. Upload approval/exclusion and verified host body-size/storage capabilities.
4. Approved request/attachment retention, deletion/anonymization and backup-expiry policy.
5. Customer tracking-reference disclosure decision.
6. Verified hosting/domain evidence for Sanctum origin, cookies, CSRF, CORS and runtime.
7. Complete CMS/admin endpoint inventory and machine-readable OpenAPI 3.1 schemas.
8. Executable contract/security tests and exact-head CI evidence.

## 6. Next implementation-ready sequence

1. Reconcile this matrix against PRD, API Contract, DB Design, Security Baseline and OpenAPI Coverage.
2. Decompose CMS/admin CRUD into endpoint-level contracts without inventing fields.
3. Obtain pending owner/client and host decisions; update decision register and affected schemas.
4. Author OpenAPI 3.1 after schemas are stable.
5. Add schema validation and contract tests to CI; unresolved scenarios remain blocked, never silently passed.
6. Close Issue #42 only with executable exact-head evidence.
7. Begin backend only after contract, host, design and security gates independently close.

## 7. Validation record

- Matrix authored: 2026-12-14.
- Automated tests created: No.
- Tests executed: No.
- OpenAPI validation executed: No.
- Exact-head CI PASS: No.
- Implementation authorized: No.


## 8. CMS, publication, settings and slug lifecycle test design (added 2026-12-14)

These scenarios extend the matrix. They are acceptance criteria only; no automated tests have been authored or run by this addition.

### Services

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| SVC-001 | Create service | Draft + inactive by default; never public/selectable | Implementation |
| SVC-002 | Publish incomplete service | Reject; keep private | Implementation |
| SVC-003 | Published but inactive service | Not public and not selectable for requests | Implementation |
| SVC-004 | Active but draft service | Not public and not selectable | Implementation |
| SVC-005 | Active + published service | Public and selectable | Implementation |
| SVC-006 | Deactivate/archive service with historical requests | Preserve requests/history and meaningful historical label; no cascade delete | Implementation |
| SVC-007 | Assign inactive category | Do not offer for new assignment; preserve existing relation safely | Implementation |
| SVC-008 | Published slug change | Create safe old-path redirect atomically; reject collision/loop | Contract |

### Portfolio

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| PORT-001 | Create portfolio project | Draft by default; private | Implementation |
| PORT-002 | Publish unapproved or fabricated project content | Reject; never expose publicly | Owner approval + implementation |
| PORT-003 | Publish without featured image | Reject unless explicit owner-approved text-only exception | Owner decision |
| PORT-004 | Attach/reorder gallery images | Persist order and alt text; server confirms | Implementation |
| PORT-005 | Detach image referenced elsewhere | Detach relation only; do not purge shared media | Implementation |
| PORT-006 | Archive/unpublish project | Remove from public list/detail/sitemap after revalidation | Implementation |
| PORT-007 | Published project slug change | Old path redirects safely; loop/chain rejected | Contract |

### Articles and categories

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| ART-001 | Create article | Draft by default; private | Implementation |
| ART-002 | Save unsafe HTML/script/event handler | Reject or sanitize using frozen allowlist; no executable content | Rich-text policy |
| ART-003 | Assign category | At most one optional category under current DB model | Schema baseline |
| ART-004 | Attempt multi-category payload | Reject until approved junction-table/schema change | Schema decision |
| ART-005 | Publish article | Server sets published_at; only approved published content appears publicly | Publication policy |
| ART-006 | Unpublish/archive article | Remove from public list/detail/category/sitemap | Implementation |
| ART-007 | Draft preview request without approved preview mechanism | Deny; no public slug-based access | Decision |
| ART-008 | Published slug change | Redirect old path safely; prevent loops/chains | Contract |

### Business settings

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| SET-001 | Public settings response | Strict field allowlist; never serialize private settings row | Implementation |
| SET-002 | Address visibility default | Address private until owner explicitly enables public visibility | Owner approval |
| SET-003 | Disable address visibility | Remove address from public API/pages/structured data after cache revalidation | Implementation |
| SET-004 | Add unverified service area/contact/social profile | Do not publish without owner verification | Owner approval |
| SET-005 | Missing hours/contact values | Omit; never substitute invented placeholders or availability | Implementation |

### Shared media and redirects

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| MED-010 | Upload media for admin content | Validate signature/content, ownership, policy and limits; safe storage name | Host + media policy |
| MED-011 | Detach shared media from one resource | Keep file while another reference exists | Implementation |
| MED-012 | Permanently delete media with references | Reject; never cascade-delete referenced content | Implementation |
| MED-013 | Upload succeeds but content save fails | Cleanup staged/orphan file deterministically | Implementation |
| RED-001 | Published slug changes | Slug update + redirect record commit atomically | Implementation |
| RED-002 | Redirect points to itself or creates loop/chain | Reject mutation | Implementation |
| RED-003 | Redirect destination is unsafe/external without approval | Reject; allow only canonical same-site destinations by default | Security decision |
| RED-004 | Old slug redirect resolves | Correct permanent redirect and canonical target; no private/draft exposure | Implementation |

## 9. Traceability note

These IDs supplement the request/security matrix in Sections 2–7. The Admin API Operation Inventory maps operation families to the relevant test suites. Final operationIds and endpoint-level request/response schemas must be recorded in OpenAPI 3.1 after contract decisions are closed.

## 10. Validation status

- Added CMS/settings/media/slug test design: Yes.
- Automated tests created: No.
- Tests executed: No.
- OpenAPI validation executed: No.
- Exact-head CI PASS: No.


## 11. Shared content-media and redirect coverage — 2026-12-14

The following are proposed additions after the existing MED-001–013 and RED-001–004 identifiers. They extend acceptance design only; no automated tests are created or run.

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| MED-014 | Unauthenticated admin media upload | Reject; no file or media row persists | Implementation |
| MED-015 | Upload with unsupported MIME type or invalid file signature | Reject; no public file is created | Owner media policy + implementation |
| MED-016 | Attach a request-attachment file or otherwise incompatible media to a content relation | Reject; resource remains unchanged | Implementation |
| MED-017 | Attach staged media then save resource | Relation and resource update commit atomically | Implementation |
| MED-018 | Resource save fails after upload | Staged object remains private and enters bounded idempotent cleanup | Host + retention policy |
| MED-019 | Draft resource references uploaded media | Public media delivery denies access | Implementation |
| MED-020 | Published resource references approved media | Public delivery succeeds without exposing storage metadata | Implementation |
| MED-021 | Request attachment id supplied to content media endpoint | Reject cross-class access | Implementation |
| MED-022 | Content media id supplied to request attachment relation | Reject cross-class access | Implementation |
| MED-023 | Private attachment read without exact request authorization | Reject safely; no-store | Implementation |
| MED-024 | Detach media used by another resource | Remove only target relation; keep file and other relation | Implementation |
| RED-005 | Published service/article/portfolio slug changes | Resource and redirect commit atomically | Implementation |
| RED-006 | Redirect source/new slug collision or self-loop/cycle | Reject entire mutation; no partial update | Implementation |
| RED-007 | Draft slug changes | No public redirect is created by default | Contract |
| RED-008 | Cache revalidation after successful slug change | Revalidate only after commit; canonical old path resolves safely | Implementation |

The existing MED-010–013 and RED-001–004 identifiers remain unchanged. Candidate IDs must be checked for uniqueness against the full matrix before executable test authoring. Upload limits, cleanup timing and public URL/cache strategy remain owner/host-gated.
