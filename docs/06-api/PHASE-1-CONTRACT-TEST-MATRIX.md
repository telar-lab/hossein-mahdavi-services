# Phase 1 API Contract Test Matrix — HM-SERVICE-001

**Version:** 0.2.0  
**Status:** Test-design baseline only; NOT executable test evidence and NOT implementation authorization  
**Date:** 2026-12-24  
**Related:** Issue #42; PR #43; ADR-0001; PRD v1.0.0; API Contract; OpenAPI Contract Coverage; Database Design; Authentication and Security Baseline

## 1. Evidence boundary

This matrix converts documented requirements into testable acceptance criteria. It creates no API, migration, test suite, OpenAPI file or test execution. A row is complete only when an automated test exists, runs on the exact PR head, and its result is inspected. A written expected result is not a PASS.

Gate labels: **Implementation** = requires application code; **Decision** = requires a legal/privacy/owner approval not delegated to engineering; **Host** = requires purchased-plan evidence; **Contract** = requires schema/error mapping to be frozen.

## 2. Shared invariants

- API base path `/api/v1`; HTTPS outside local development.
- Request creation requires full name, phone, service, city and area. Service must be active/published.
- Optional fields: exact address, description and preferred-contact time. Preferred contact is an optional Select of fixed callback windows 08:00–12:00, 12:00–16:00 and 16:00–20:00 Asia/Tehran; persist an enum, not a booking datetime. Null means no preference. Customer request-image uploads and all request-attachment delivery are excluded from Phase 1; no attachment fields are accepted.
- Initial status is `new`; request and initial history insertion are atomic.
- Canonical statuses are exactly `new`, `reviewing`, `contact_needed`, `in_progress`, `completed`, `cancelled`; owner-authorized Phase 1 transitions are new→reviewing/cancelled; reviewing→contact_needed/in_progress/cancelled; contact_needed→reviewing/in_progress/cancelled; in_progress→contact_needed/completed/cancelled; completed/cancelled are terminal and cannot be reopened.
- `Idempotency-Key` UUID per logical submission; persist SHA-256 key hash plus versioned HMAC-SHA-256 fingerprint of canonical normalized allowlisted payload using server-side secret. Same key/same fingerprint replays; different fingerprint returns `409 IDEMPOTENCY_CONFLICT`; concurrent requests converge on one request/history event. Never log key, secret, fingerprint or payload. Key lifetime follows request retention unless a separate tombstone policy is approved.
- Customer request-image uploads and request-attachment delivery are excluded from Phase 1. Do not create request-attachment fields, tables, endpoints, storage, tests, controls or UI. Reintroduction requires a formal scope/phase change and separate privacy, security, database and host review.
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
| REQ-015 | Accepted request reference generation | Every committed request has a unique 22-character Base58 CSPRNG-generated opaque reference encoding at least 128 bits of entropy, independent of internal primary key; value fits provider template parameter limits | DB + implementation |
| REQ-016 | Customer reference disclosure | Reference is returned to the submitting customer in the accepted response/success screen and acceptance SMS; no public lookup endpoint exists and reference alone is never authorization | Implementation |

### 3.2 Admin shared content-media

**Current scope boundary:** Customer request-image uploads and all request-attachment delivery are excluded from Phase 1. MED-001–009 are retired historical IDs and must not be implemented or executed as Phase 1 requirements. MED-010 onward covers admin shared content-media only; it remains gated by approved content-media policy and verified host/private-storage evidence.

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| MED-001 | RETIRED — customer request image upload | Not applicable: customer request attachments are excluded from Phase 1; no endpoint/schema/storage/UI | Retired / excluded scope |
| MED-002 | RETIRED — customer request attachment MIME validation | Not applicable: customer request attachments are excluded from Phase 1; no endpoint/schema/storage/UI | Retired / excluded scope |
| MED-003 | RETIRED — customer request attachment malformed payload | Not applicable: customer request attachments are excluded from Phase 1; no endpoint/schema/storage/UI | Retired / excluded scope |
| MED-004 | RETIRED — customer request attachment size/count/body limits | Not applicable: customer request attachments are excluded from Phase 1; no endpoint/schema/storage/UI | Retired / excluded scope |
| MED-005 | RETIRED — customer request attachment staging cleanup | Not applicable: customer request attachments are excluded from Phase 1; no endpoint/schema/storage/UI | Retired / excluded scope |
| MED-006 | RETIRED — customer request attachment private read | Not applicable: customer request attachments are excluded from Phase 1; no endpoint/schema/storage/UI | Retired / excluded scope |
| MED-007 | RETIRED — customer request attachment authorization | Not applicable: customer request attachments are excluded from Phase 1; no endpoint/schema/storage/UI | Retired / excluded scope |
| MED-008 | RETIRED — customer request attachment storage metadata | Not applicable: customer request attachments are excluded from Phase 1; no endpoint/schema/storage/UI | Retired / excluded scope |
| MED-009 | RETIRED — customer request attachment cache headers | Not applicable: customer request attachments are excluded from Phase 1; no endpoint/schema/storage/UI | Retired / excluded scope |

### 3.3 Status lifecycle and history

**Atomicity invariant:** request creation and its single initial `new` history event commit in one transaction. Each approved status transition and exactly one immutable history event commit in one transaction; history-write failure rolls back the state change. Concurrent stale updates must be rejected or safely retried and must never overwrite a newer state. Actor type/identity, initial system-vs-admin attribution and history readability after admin deactivation remain schema/contract decisions.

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

| ST-010 | Stale concurrent status update | A stale writer cannot overwrite a newer committed status; use conditional update/version or row locking and return a stable conflict | Implementation + DB |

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
| AUTH-009 | Administrator deactivation | Disabled account cannot authenticate; active sessions are revoked; historical request events remain readable to authorized admins | Implementation |
| AUTH-010 | Password reset/change | Revoke other active sessions and require fresh authentication | Implementation |
| AUTH-011 | Idle/absolute session expiry | Expired session is rejected; configured durations are approved and documented before Production | Owner/security + implementation |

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
| OPS-001 | Request-data deletion or anonymization | Only under approved retention policy; preserve required audit/legal evidence; no attachment lifecycle exists | Decision |
| OPS-002 | Backup restore | Demonstrate RPO/RTO and restore evidence before Production | Host + owner |
| OPS-003 | Admin recovery | Verified monitored channel; no assumed email/SMS | Owner |
| OPS-004 | Rate limit | Named buckets and safe 429; numeric thresholds after abuse/load review | Security |
| OPS-005 | Logs | No passwords, session values, tokens, private content or unnecessary customer data | Implementation |
| OPS-006 | Public tracking reference | Reference is disclosed only to submitting customer; no public lookup, and reference is never an authorization token | Implementation |
| OPS-007 | Public request-create abuse bucket | Exceeding approved bucket returns safe 429 and creates no second/partial request; numeric threshold remains open | Security + implementation |
| OPS-008 | Admin login abuse bucket | Safe 429 without account enumeration or attacker-triggered permanent account lockout | Security + implementation |
| OPS-009 | Sensitive idempotency diagnostics | Raw key, HMAC secret, payload fingerprint and request body are absent from application/security logs | Security + implementation |
| OPS-010 | Audit-log access/retention | Restricted read access, tamper-evident handling and approved retention; no invented duration | Owner/security |

## 4. OpenAPI coverage linkage

Every candidate operation in `PHASE-1-ADMIN-API-OPERATION-INVENTORY.md` must reference one or more stable IDs in this matrix or an explicit owner/host decision gate. The 2026-12-24 traceability increment in PR #66 maps all 50 primary operation rows and the supplemental media/redirect operations to test IDs or explicit gates. This closes the inventory-to-test-design mapping task; it does not prove that DTOs, OpenAPI schemas, executable tests or endpoint implementations exist. The inventory is the Phase 1 operation boundary: category APIs are lookup-only, media APIs are scoped, and redirects are supporting slug-change behavior rather than standalone CRUD.

## 5. Contract-freeze blockers

1. Owner/client approval of status transition edges, terminal/reopen behavior and Persian labels.
2. Preferred-time representation or explicit omission.
3. Admin content-media policy approval and verified host body-size/private-storage capabilities.
4. Approved request-data retention, deletion/anonymization and backup-expiry policy; request attachments are excluded.
5. Implement accepted-response/success-screen/SMS reference disclosure with no public lookup.
6. Verified hosting/domain evidence for Sanctum origin, cookies, CSRF, CORS and runtime.
7. Complete the remaining request/response DTOs, field allowlists, stable error/status mapping and machine-readable OpenAPI 3.1 schemas. The 50-row operation inventory is now mapped to test IDs or explicit decision gates; do not repeat that decomposition as unfinished work.
8. Executable contract/security tests and exact-head CI evidence.

## 6. Next implementation-ready sequence

1. Treat the UX-reconciled 50-operation inventory and its test-ID mapping as the current coverage baseline; do not recreate generic CRUD inventories.
2. Complete remaining field-level DTOs, query allowlists, success/error envelopes, HTTP status-to-error-code mapping, cache/auth classifications and publication/media lifecycle semantics.
3. Separate technical defaults that can be finalized by engineering from owner/client decisions and host-dependent values; record each unresolved item in the decision register without guessing.
4. Author OpenAPI 3.1 only for stable, approved contract behavior; keep owner/host-gated fields or operations explicitly blocked rather than permissive or ambiguous.
5. Add OpenAPI validation and executable contract/security tests to CI; verify the exact PR head and inspect actual steps/logs.
6. Close Issue #42 only when its owner/host gates, schemas, executable tests and exact-head evidence satisfy the acceptance criteria.
7. Begin backend only after contract, host, design and security gates independently close.

## 7. Validation record

- Matrix authored: 2026-12-14.
- Test design exists: Yes; this matrix is not itself runtime evidence.
- Documentation/schema consistency tests and OpenAPI validation execute in Documentation Quality CI.
- Backend candidate tests execute on PHP 8.4.29 and MySQL 8.0.34 (PR #89 exact code head 20e08015607983848b5b1ce8e81720083832a52a: 77 tests / 2,324 assertions on each environment).
- Web/Browser candidate CI exists for the frontend; exact current PR #88 settings integration evidence is tracked in PR #88 and the current handoff.
- Full matrix coverage is NOT COMPLETE: media upload/storage, live Sanctum browser session, privacy/encryption, approved numeric rate limits, provider integration, host SSR/isolation, backup/restore and manual G4 remain NOT RUN or BLOCKED.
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
| MED-016 | Attach an incompatible or unapproved media reference to a content relation | Reject; resource remains unchanged | Implementation |
| MED-017 | Attach staged media then save resource | Relation and resource update commit atomically | Implementation |
| MED-018 | Resource save fails after upload | Staged object remains private and enters bounded idempotent cleanup | Host + retention policy |
| MED-019 | Draft resource references uploaded media | Public media delivery denies access | Implementation |
| MED-020 | Published resource references approved media | Public delivery succeeds without exposing storage metadata | Implementation |
| MED-021 | RETIRED — request attachment id supplied to content media endpoint | Not applicable: request attachments are excluded from Phase 1 | Retired / excluded scope |
| MED-022 | RETIRED — content media id supplied to request attachment relation | Not applicable: no request attachment relation exists in Phase 1 | Retired / excluded scope |
| MED-023 | RETIRED — private request attachment read | Not applicable: no request attachment read route exists in Phase 1 | Retired / excluded scope |
| MED-024 | Detach media used by another resource | Remove only target relation; keep file and other relation | Implementation |
| RED-005 | Published service/article/portfolio slug changes | Resource and redirect commit atomically | Implementation |
| RED-006 | Redirect source/new slug collision or self-loop/cycle | Reject entire mutation; no partial update | Implementation |
| RED-007 | Draft slug changes | No public redirect is created by default | Contract |
| RED-008 | Cache revalidation after successful slug change | Revalidate only after commit; canonical old path resolves safely | Implementation |

The existing MED-010–013 and RED-001–004 identifiers remain unchanged. Candidate IDs must be checked for uniqueness against the full matrix before executable test authoring. Upload limits, cleanup timing and public URL/cache strategy remain owner/host-gated.

## 12. Admin operation, query and public-category coverage — 2026-12-24

The following cases close operation-level gaps between the candidate inventory and the earlier lifecycle-only suites. They are acceptance-design additions; executable coverage exists for selected operations, but each row remains a design requirement until linked to a test that actually exercises it on an exact candidate SHA.

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| ADM-REQ-001 | Admin request list query allowlist | Admin request search/filter/sort/pagination accepts only documented fields; unknown keys reject safely; deterministic order; response private/no-store and excludes address, description, request attachment data and history notes. | Contract + implementation |
| ADM-REQ-002 | Admin request detail privacy allowlist | Admin detail returns only approved private fields; no request attachment fields or metadata exist in Phase 1. Unauthorized/nonexistent request access follows the approved non-disclosure behavior; response private/no-store. | Implementation + privacy |
| DASH-001 | Admin dashboard authorization and data minimization | Unauthenticated access rejects; dashboard exposes only approved aggregate/recent-request fields, no address/description/private attachment data; response private/no-store. | Implementation; status aggregate semantics remain owner-gated |
| ST-009 | Status history ordering and server attribution | History is chronological and immutable; server timestamp; initial new event actor_type=system; admin transitions actor_type=admin with nullable actor_user_id FK SET NULL and non-PII actor_label_snapshot; no hard-delete on deactivation. | Implementation |
| SVC-009 | Admin service list query allowlist | Only allowlisted search/filter/sort/page/per_page keys are accepted; bounds and deterministic ordering enforced; unknown keys reject; response private/no-store. | Contract + implementation |
| SVC-010 | Create service defaults and required fields | New service is draft and inactive; required title/slug/description validated; invalid/unknown fields rejected; no public exposure. | Implementation |
| SVC-011 | Read service in any admin lifecycle state | Authorized admin can read draft/published/archived service; unknown ID returns safe 404; public routes still hide non-published/inactive records. | Implementation |
| SVC-012 | Update service field allowlist | Only editable service fields change; server-managed status, is_active, published_at, timestamps and unknown fields cannot be forged through generic update. | Implementation |
| SVC-013 | Service slug collision atomicity | Duplicate/reserved slug rejects with stable conflict; resource and redirect state remain unchanged on failure. | Implementation |
| SVC-014 | Publish service completeness | Incomplete service cannot publish; required public fields are present; publication timestamp is server-controlled; media remains optional unless separately approved. | Implementation + owner content approval |
| SVC-015 | Unpublish service public removal | Unpublished service disappears from public list/detail/category/sitemap after commit and cache revalidation; historical requests remain intact. | Implementation |
| SVC-016 | Archive service reference preservation | Archiving a service preserves request and portfolio references/history; no cascade delete or physical media purge occurs. | Implementation |
| SVC-017 | Service activation/publication independence | Only active + published service is public and selectable; each other state combination remains hidden/unselectable. | Implementation |
| SVC-018 | Service category lookup boundary | Admin selector returns active categories only; no standalone category CRUD operation is exposed in Phase 1. | Implementation / scope boundary |
| PORT-008 | Admin portfolio list query allowlist | Only allowlisted search/filter/sort/page/per_page keys are accepted; deterministic ordering; private/no-store response; unknown keys reject. | Contract + implementation |
| PORT-009 | Create portfolio project defaults | New project is draft/private; required title/slug validated; no public exposure before approval and publication. | Implementation |
| PORT-010 | Read portfolio project and ordered gallery | Authorized admin reads draft/published/archived project and gallery in stable display order; private storage paths/uploader internals are excluded. | Implementation |
| PORT-011 | Update portfolio fields and service relation | Only allowlisted fields update; optional service relation must reference a valid service; client cannot forge publication/approval metadata. | Implementation |
| PORT-012 | Publish portfolio approval and media gate | Only real owner-approved work may publish; featured image is required unless an explicit owner-approved text-only exception exists; unapproved/fabricated claims reject. | Owner approval + implementation |
| PORT-013 | Unpublish portfolio public removal | Unpublished project disappears from public list/detail/sitemap and cache after commit; no media purge occurs. | Implementation |
| PORT-014 | Archive portfolio preservation | Archive preserves project/gallery/media relations; no physical media delete or request-history impact. | Implementation |
| PORT-015 | Attach portfolio gallery image | Attach accepts only compatible content media; rejects request attachments; validates project ownership, alt text and relation metadata; resource/relation commit atomically. | Implementation + media policy |
| PORT-016 | Update portfolio gallery metadata/order | Only image relation metadata for the specified project can change; display order is deterministic; media file itself is not overwritten. | Implementation |
| PORT-017 | Detach portfolio gallery relation | Detach removes only the selected relation; shared media file and other relations remain intact. | Implementation |
| ART-009 | Admin article list query allowlist | Only allowlisted search/filter/sort/page/per_page keys are accepted; deterministic ordering; private/no-store response; unknown keys reject. | Contract + implementation |
| ART-010 | Create article defaults | New article is draft/private; required title/slug validated; category optional and single; no public exposure. | Implementation |
| ART-011 | Read article in admin lifecycle | Authorized admin reads draft/published/archived article and approved media metadata; public routes never reveal draft content. | Implementation |
| ART-012 | Update article content and category cardinality | Rich text is sanitized/validated under the approved format; only allowlisted fields update; at most one optional category; multi-category payload rejects. | Rich-text policy + implementation |
| ART-013 | Publish article timestamp and completeness | Only complete approved content publishes; published_at is server-set; client-supplied publication timestamp is ignored/rejected. | Implementation + content approval |
| ART-014 | Unpublish article public removal | Unpublished article disappears from public list/detail/category/sitemap and cache after commit. | Implementation |
| ART-015 | Archive article preservation | Archive preserves content/media references; no hard delete or physical media purge occurs. | Implementation |
| ART-016 | Article category lookup/cardinality | Admin lookup returns active categories only; article remains zero-or-one category under current schema; no category CRUD screen/API is implied. | Implementation / schema boundary |
| SET-006 | Admin settings read allowlist | Admin settings response includes only editable, approved settings fields; excludes secrets, credentials, private operational data and unrelated storage internals. | Implementation + privacy |
| SET-007 | Admin settings update allowlist | Only explicitly allowlisted fields can change; unknown fields and server-managed metadata reject; update is atomic. | Implementation |
| SET-008 | Address visibility defaults private | New/unspecified settings never publish address; address is exposed only when explicit public-visibility approval is recorded. | Owner approval + implementation |
| SET-009 | Hide address cache and structured-data removal | Disabling public address removes it from API, HTML, JSON-LD/structured data and cached responses after revalidation. | Implementation |
| SET-010 | Public contact/settings verification | Public settings include only verified and explicitly approved phone/WhatsApp/email/hours/service areas/social links; hidden or unverified channels are omitted. | Owner approval + implementation |
| SET-011 | Settings logo/Open Graph media validation | Settings media references accept only compatible content media; public delivery requires approved reference; no path/private URL is exposed. | Implementation + media policy |
| PUB-010 | Public service category visibility | Public category list includes active categories only and never exposes inactive/draft service data through category counts or links. | Implementation |
| PUB-011 | Public article category visibility | Public article category list includes only active categories; associated article listings expose published articles only; category cardinality remains single optional. | Implementation |

### Operation mapping rules

- Every candidate operation in `PHASE-1-ADMIN-API-OPERATION-INVENTORY.md` must reference one or more IDs in this matrix or an explicit owner/host gate.
- Generic CRUD shorthand is not implementation authorization. Use the UX-reconciled inventory as the Phase 1 operation boundary.
- Query parameter names/allowlists remain candidate until OpenAPI freeze; tests must reject unknown keys once the exact allowlist is approved.
- These cases do not resolve client-dependent content approval, address visibility, retention, upload limits, status transitions or hosting decisions.
- No OpenAPI file, backend endpoint, migration, executable test or CI PASS is created by this section.


## 13. Shared response, error and query contract tests — 2026-12-24

These tests make the technical response conventions explicit. They are acceptance design only; no executable tests or endpoint implementations are created by this section.

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| API-001 | Body-bearing success envelope | Every 200/201 response uses `success=true`, typed `data`, optional safe `message`, and optional `meta`; no endpoint returns a success envelope with missing required data. | Contract + implementation |
| API-002 | No-content success | A declared 204 response has an empty body and no JSON envelope; operations needing a representation use 200/201 instead. | Contract + implementation |
| API-003 | Error envelope and information disclosure | Error responses use `success=false`, stable `code`, safe `message`, optional field-keyed `errors`; no stack trace, SQL, storage path, secret, session value or private attachment URL is exposed. | Contract + implementation |
| API-004 | Pagination metadata | Paginated list responses expose `meta.pagination.page`, `per_page`, `total`, `last_page`; defaults are page 1/per_page 10 and per_page is bounded 1–100. | Contract + implementation |
| API-005 | Unknown/unsupported query key | Reject with `422 INVALID_QUERY_PARAMETER`; do not silently ignore the key or interpolate it into a query. | Contract + implementation |
| API-006 | Invalid value for recognized query parameter | Reject with `422 VALIDATION_ERROR`; include safe field/query errors where applicable. | Contract + implementation |
| API-007 | Malformed JSON or unreadable request body | Reject with `400 MALFORMED_REQUEST`; no persistence or internal parser detail leakage. | Contract + implementation |
| API-008 | Unsupported request media type | Reject with `415 UNSUPPORTED_MEDIA_TYPE` when an operation receives a content type outside its declared request media types. | Contract + implementation |
| API-009 | Upload exceeds final approved body/file limit | Reject with `413 UPLOAD_TOO_LARGE`; no partial database relation or orphaned file remains. | Owner/host decision + implementation |
| API-010 | Rate-limit response | Exceeded named bucket returns `429 RATE_LIMITED`; retry metadata/header behavior follows the finalized security policy and does not disclose internal limits unnecessarily. | Security policy + implementation |

### Shared error mapping rules

- `MALFORMED_REQUEST` is reserved for malformed/unreadable request bodies (400).
- `INVALID_QUERY_PARAMETER` means an unknown/unsupported query key (422); `VALIDATION_ERROR` means an invalid value for a recognized field or parameter (422).
- `UPLOAD_TOO_LARGE` (413) and `UNSUPPORTED_MEDIA_TYPE` (415) apply only to upload/request media types actually enabled by the approved operation contract; final upload limits remain host/policy-gated.
- `RATE_LIMITED` (429) is tested against named buckets; numeric thresholds and retry behavior remain security/load-review decisions.
- The error envelope is not assumed for 204; 204 is bodyless by definition.


## 7. Additional lifecycle and idempotency contract cases — 2026-12-27

The following scenarios extend the design matrix; they are test requirements, not evidence that executable API/database tests exist.

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| IDEM-006 | Concurrent same key + same normalized payload | Exactly one request and one initial history event; all callers receive the same accepted result after the winner commits | Contract + implementation |
| IDEM-007 | Concurrent same key + different normalized payload | One winner; losing request receives 409 IDEMPOTENCY_CONFLICT; no second request/history | Contract + implementation |
| IDEM-008 | Request purge under approved retention | Idempotency guarantee ends with the linked record unless a separately approved minimal tombstone policy exists | Owner/privacy decision |
| IDEM-009 | Canonicalization version changes | Existing key fingerprints remain comparable or a versioned compatibility strategy is applied | Engineering + implementation |
| ST-011 | Same-state status mutation | No duplicate history event; response behavior is defined in OpenAPI | Contract + implementation |
| ST-012 | Missing/stale expected status or version | Stable conflict; neither status nor history changes | Contract + implementation |
| HIST-011 | History read after actor account deactivation | Historical event remains readable to currently authorized admins; actor identity is not rewritten | DB + implementation |
| HIST-012 | Initial event actor attribution | Initial event has actor_type=system; admin transitions use actor_type=admin; actor_user_id may be null after FK SET NULL and immutable non-PII actor_label_snapshot preserves the historical role label | DB + implementation |

See ../04-architecture/PHASE-1-LIFECYCLE-IDEMPOTENCY-AUDIT-2026-12-27.md for the recommended transition graph, actor model, idempotency lifecycle and open decisions. These cases are planning requirements only.

### 3.9 Transactional notifications and SMS

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| SMS-001 | Request accepted with SMS enabled | One customer receipt outbox item is committed atomically with request and initial history | Implementation |
| SMS-002 | Internal alert configured with verified staff recipient | Exactly one internal alert intent; no customer PII in content | Implementation + configuration |
| SMS-003 | Request transaction rolls back | No notification intent or provider send | Implementation |
| SMS-004 | Duplicate request idempotency replay | No duplicate notification intent | Implementation |
| SMS-005 | Duplicate domain event/worker delivery | Unique notification key prevents duplicate logical notification | Implementation |
| SMS-006 | Two workers claim the same item | Lease/locking prevents concurrent duplicate send | Implementation |
| SMS-007 | Provider accepts send | State becomes submitted, not delivered | Provider integration |
| SMS-008 | Authenticated delivery receipt | State becomes delivered with provider reference and timestamp | Provider integration |
| SMS-009 | Invalid signature or replayed provider callback (when supported) | Reject/ignore safely; no delivery-state mutation | Provider integration |
| SMS-010 | Provider callback or polled report arrives out of order | State cannot be downgraded or incorrectly overwritten | Provider integration |
| SMS-011 | Transient provider/network error | Bounded backoff retry with jitter; request remains successful | Implementation |
| SMS-012 | Permanent rejection (invalid destination/template/balance/line) | No automatic retry; actionable admin failure | Provider integration |
| SMS-013 | Provider timeout after possible acceptance | Reconcile by provider idempotency/reference; do not blindly resend | Provider capability |
| SMS-014 | Global SMS pause | No new provider submissions; outbox remains safely queued | Implementation |
| SMS-015 | Manual retry of eligible failure | Authorized, confirmed, actor/reason audited; same logical notification | Implementation |
| SMS-016 | Manual resend of delivered message | Separate explicit audited action with duplicate warning | Implementation |
| SMS-017 | Customer notification body inspection | Only opaque request reference and approved event copy; no name, phone, address, description or admin note | Security/privacy |
| SMS-018 | Customer status transition | Only approved customer-relevant transitions send; reviewing/no-op/invalid transitions do not | Decision + implementation |
| SMS-019 | Provider secret inspection | Secret absent from DB plaintext, API responses, logs, traces and source control | Security |
| SMS-020 | SMS outage during request submission | Request commits and success is returned; failure is visible separately in admin | Implementation |
| SMS-021 | Marketing/bulk-send attempt | No Phase 1 operation or permission exists; service phone is not marketing consent | Scope/security |
| SMS-022 | Persian template rendering and segmentation | Approved variables render correctly; provider segment count/cost is verified on test line | Provider integration |
| SMS-023 | Retention/deletion/anonymization | Notification metadata, protected snapshots, provider receipts and backups follow the approved lifecycle | Privacy/host |
| SMS-024 | Test-send action | Only verified admin recipient and approved template can be used; event is audited | Implementation |
| SMS-025 | Provider credential rotation/revocation | Old credential stops working; new secret is never exposed in UI/logs | Operations |
| SMS-026 | Queue backlog or balance threshold | Admin alert/health state is visible; no recursive SMS failure alert storm | Operations |

| SMS-027 | Provider has no delivery webhook (SMS.ir documented baseline) | Scheduled authenticated message/pack report polling updates delivery state without assuming callbacks | Provider integration |


### 3.10 OpenAPI 3.1 machine-readable contract

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| OAS-001 | OpenAPI document parse | YAML parses without duplicate mapping keys | CI |
| OAS-002 | OpenAPI 3.1 structural validation | Validator accepts the document as OpenAPI 3.1 | CI |
| OAS-003 | Local schema references | Every local `$ref` resolves; no dangling component references | CI |
| OAS-004 | Operation identifiers | Every operationId is unique and stable | CI |
| OAS-005 | Scope boundary | Partial OpenAPI document does not claim unrepresented content/admin operations are implemented or fully covered | CI + review |
| OAS-006 | Public request contract | Required fields, optional enum, idempotency header, response reference and errors match API/PRD | CI + review |
| OAS-007 | Notification contract | Admin auth, masked PII, event allowlists, safe retry/resend and no secret-bearing configuration fields | CI + review |


## 14. Admin session OpenAPI contract linkage — 2026-12-27

The machine-readable browser-session operations are linked to the existing auth acceptance cases:
- `AUTH-005`: `GET /api/v1/auth/csrf-cookie` initializes framework-managed CSRF/session context; host/origin cookie behavior remains unverified.
- `AUTH-003/004`: `POST /api/v1/auth/admin/login` accepts email-or-phone `identifier` + password, requires CSRF, returns generic invalid-credential failure and rotates the server session on success. Numeric throttling is not frozen.
- `AUTH-001/007`: `GET /api/v1/auth/me` requires session auth and returns a minimal private/no-store identity.
- `AUTH-005/006`: `POST /api/v1/auth/logout` requires session + CSRF and invalidates the server-side session (204).

The OpenAPI/static tests validate operation presence, CSRF/session declarations, response semantics, generic failure and minimal identity fields. They do not execute Laravel Sanctum, browser cookie exchange, CSRF enforcement, CORS/origin policy, login throttling, session expiry/revocation or account recovery. Those require runtime tests and verified host/domain evidence.


## 15. Admin dashboard contract linkage — 2026-12-27

`DASH-001` is represented by `GET /api/v1/admin/dashboard` (`getAdminDashboard`). Static OpenAPI tests verify the session-protected route, private/no-store response, exact five count fields, at-most-ten recent rows, shared minimized request DTO and UTC `generated_at`.

Runtime acceptance remains:
- [ ] Counts match independent DB queries over non-deleted requests; total includes all statuses.
- [ ] Each status count matches its canonical status; cancelled/contact_needed are not extra KPI cards.
- [ ] Recent requests are the ten newest at most, with stable deterministic ordering and no address/description/attachments/history notes.
- [ ] Counts and recent rows are read from a consistent snapshot where supported.
- [ ] Zero requests produce zero counts and an empty array, never sample data.
- [ ] 401/403, database failure and partial failure render safe states.
- [ ] Response is private/no-store and inaccessible without an admin session.

The current OpenAPI/static tests do not execute SQL, authorization middleware, query plans, database snapshot isolation or dashboard UI. These require application implementation and runtime/browser tests.


## 16. Full Phase 1 content API operation-to-runtime acceptance — 2026-12-27

The OpenAPI 3.1 contract now represents the authorized public/admin content operation inventory. The following runtime/browser acceptance evidence is still required before implementation-ready or release-ready status:

### 16.1 Public content and settings
- [ ] Public lists return only published, non-deleted content; services additionally require is_active=true.
- [ ] Draft, archived, inactive and unpublished slugs return safe 404; they are excluded from sitemap and public cache.
- [ ] Empty portfolio/article/service/category collections return valid empty arrays and pagination metadata; no seed/fabricated records appear.
- [ ] Public DTOs contain no internal IDs, admin fields, uploader IDs, private storage paths, private URLs, secrets or unpublished metadata.
- [ ] Public settings expose only verified/approved enabled contacts; private address is absent from API, HTML, structured data and cache; public visibility change triggers safe revalidation.
- [ ] Public category DTOs expose name/slug only; no internal category ID is required by public consumers.

### 16.2 Admin services, portfolio and articles
- [ ] Every admin content route and API operation enforces server-side session authorization; all mutations enforce CSRF.
- [ ] Create defaults: service draft+inactive; portfolio/article draft. Save and publish validation follow the exact resource rules.
- [ ] Publish/unpublish/archive are explicit, audited transitions. Service activation is independent from publication.
- [ ] Slug uniqueness and reserved-word/normalization policy are validated server-side; conflict preserves entered content.
- [ ] Published slug mutation writes old-path redirect and resource slug atomically; failed transaction writes neither; loops/chains/collisions are rejected; cache revalidation happens after commit.
- [ ] Portfolio only publishes owner-approved real work. Gallery attach/update/detach validates relation ownership; detach never purges the shared file.
- [ ] Article category is zero-or-one under the current DB model; no many-to-many behavior or category CRUD is introduced.

### 16.3 Rich-text security
- [ ] Sanitizer is applied server-side on writes and safe rendering boundary; no raw unsafe HTML is persisted/rendered.
- [ ] Adversarial XSS suite covers script tags, event handlers, javascript/data/vbscript URLs, SVG payloads, malformed nesting, unsafe embeds/iframes, CSS injection and pasted HTML.
- [ ] Safe semantic formatting survives round-trip; links use approved schemes and external-target policy.
- [ ] Validation/network failures preserve editor content and do not publish partial writes.

### 16.4 Shared content media
- [ ] Only authenticated admin can upload; CSRF and named upload rate limit are enforced.
- [ ] Server-side signature/decoder validation rejects spoofed extension/MIME and malformed files; resource relation validates content-media class.
- [ ] No numeric MIME/size/dimension/total-body limits are assumed until approved media policy and host/proxy/PHP evidence are attached.
- [ ] Staged uploads remain private; only eligible published relations receive public delivery; draft/unattached/private media never leaks.
- [ ] Public delivery does not expose storage keys or private URLs; private metadata responses are private/no-store.
- [ ] Failed DB relation writes trigger safe orphan handling; cleanup is idempotent/audited and follows approved retention/backup/legal-hold policy.
- [ ] Gallery detach does not delete media; physical purge requires zero references, retention expiry, backup expiry/legal hold checks and auditable approval.
- [ ] Customer request-image uploads and request attachment delivery remain absent from routes, schema, DB, UI and migrations.

### 16.5 Test evidence boundary
These are acceptance scenarios, not blanket passed runtime tests. Selected Laravel domain/worker tests, Next.js source/lint/type/build/browser tests, documentation consistency tests and OpenAPI validation now execute on exact candidate SHAs. Media decoder/storage, full live auth/session, privacy/encryption, provider, real host topology, backup/restore and manual G4 still require implementation and separate evidence.


## 8. Data lifecycle and privacy test suite — 2026-12-28

The normative data inventory and policy gates are defined in [Data Lifecycle and Privacy Controls](../07-security/DATA-LIFECYCLE-AND-PRIVACY-CONTROLS.md). The following are test-design cases only; no runtime behavior or policy duration is implied.

| ID | Scenario | Expected result | Gate |
|---|---|---|---|
| PRIV-001 | Public/admin DTO field inventory | Only approved fields are returned; no internal IDs, storage paths, secrets, private URLs or unnecessary personal metadata | Contract + implementation |
| PRIV-002 | Request phone used for messaging | Phone is used only for approved transactional service notices; no marketing/bulk route and no inferred marketing consent | Scope + implementation |
| PRIV-003 | Request deletion/anonymization | Approved request fields and linked history/notification data follow the approved policy; required non-PII accountability evidence is preserved as approved | Decision + implementation |
| PRIV-004 | Legal hold active | Deletion is suspended only for the documented scope and authorized hold; access is restricted and release is auditable | Legal decision + implementation |
| PRIV-005 | Retention scheduler | No record is deleted before its approved trigger/period; no destructive scheduler is enabled while policy values are unresolved | Decision + implementation |
| PRIV-006 | Backup expiry and restore | Backup lifecycle follows approved schedule; restore reconciliation reapplies completed deletion/anonymization actions | Host + owner + implementation |
| PRIV-007 | Notification lifecycle | Recipient/payload/attempt/provider metadata follows approved retention and request-linkage policy; rendered message bodies are not retained by default | Decision + provider + implementation |
| PRIV-008 | Sensitive log redaction | Passwords, tokens, cookies, provider credentials, raw idempotency keys, HMAC fingerprints, request bodies and unnecessary PII are absent | Security + implementation |
| PRIV-009 | Administrator disablement | Active sessions are revoked and disabled accounts cannot read private records | Implementation |
| PRIV-010 | Media orphan cleanup | Referenced assets are never deleted; only eligible unreferenced media is cleaned under an approved policy | Media policy + implementation |
| PRIV-011 | Privacy request workflow | Access/correction/deletion request handling follows the approved jurisdictional process and verifies requester identity | Legal decision + implementation |

These tests become executable only after their corresponding policy/contract gates close. Do not mark the matrix rows passed from documentation alone.
