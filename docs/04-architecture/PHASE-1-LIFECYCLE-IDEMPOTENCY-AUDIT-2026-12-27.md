# Phase 1 Request Lifecycle, History, Idempotency and Operations Audit

**Project:** HM-SERVICE-001 — Dama Gostar Service Platform  
**Date:** 2026-12-27  
**Related:** Issue #42; PR #82; PR #83; `DATABASE-DESIGN.md`; `API-CONTRACT.md`; `OPENAPI-CONTRACT-COVERAGE.md`; `PHASE-1-CONTRACT-TEST-MATRIX.md`; `AUTHENTICATION-AND-SECURITY.md`  
**Status:** Engineering audit and recommendations only — not owner approval, contract freeze, implementation authorization or Production approval.

## 1. Scope and evidence boundary

This audit continues after the conditional-upload boundary correction. It addresses:
1. request lifecycle and transition semantics;
2. status-history actor identity, immutability and administrator deactivation;
3. idempotency behavior across retries, concurrency and data retention;
4. security/operational controls that can be specified now versus those requiring owner or hosting evidence.

The live repository baseline confirms Issue #42 remains OPEN/BLOCKING. PR #82 and PR #83 are stacked documentation pull requests, not merged. PR #83 exact head `b542a2f827049c6cee31b90188caa8ff9e9372a6` passed Documentation Quality run #52125364342 / job #161179555171. That run validates Python documentation tests and repository documentation integrity only.

## 2. Request lifecycle

### 2.1 Fixed vocabulary

The six machine values already present in the Phase 1 PRD baseline remain:
- `new`
- `reviewing`
- `contact_needed`
- `in_progress`
- `completed`
- `cancelled`

The existence of a machine value does not approve every transition into or out of it. Final Persian labels, allowed edges, terminal behavior and reopening remain owner/client decisions.

### 2.2 Recommended transition graph — proposal, not approved

| Current state | Candidate next states | Rationale |
|---|---|---|
| `new` | `reviewing`, `cancelled` | Intake accepted; review begins or request is declined/cancelled. |
| `reviewing` | `contact_needed`, `in_progress`, `cancelled` | Contact is required, work can begin, or request is cancelled. |
| `contact_needed` | `reviewing`, `in_progress`, `cancelled` | Follow-up received; return to review, proceed, or cancel. |
| `in_progress` | `contact_needed`, `completed`, `cancelled` | Additional customer input, successful completion, or cancellation. |
| `completed` | none by default | Candidate terminal state. Reopening must not be implicit. |
| `cancelled` | none by default | Candidate terminal state. Reopening must not be implicit. |

This graph is an engineering recommendation for owner review, not an implementation allowlist. If reopening is required, prefer a separately explicit transition from a terminal state to `reviewing` or `in_progress`, with mandatory reason, actor, timestamp and an append-only history event. Do not silently overwrite terminal state or delete its prior event. If reopening is not approved, terminal states remain terminal.

### 2.3 Required lifecycle invariants

- Creation sets exactly one initial `new` state and exactly one corresponding history event in the same transaction.
- A status mutation must carry an expected current status or version. If it is stale, return a stable conflict and make no history write.
- Each accepted transition changes the current status and appends exactly one history event in one transaction. A history insert failure rolls back the status mutation.
- No ordinary endpoint may update or delete an existing history event.
- A same-state no-op must not create a duplicate transition event. Whether the API returns 200 with the current representation or 409 for a no-op is an OpenAPI decision still to freeze.
- A transition rejected by the approved graph must leave both current status and history unchanged.
- The admin UI must not infer that `completed` or `cancelled` can be reopened until the owner-approved matrix explicitly says so.


### 2.4 Non-guessable request reference — resolved generation, unresolved disclosure

Every accepted request must receive a server-generated unique cryptographically random reference with at least 128 bits of entropy, independent of the internal database primary key. Generate and persist it in the same transaction as the request and initial history event. The logical field name is `request_reference`. This requirement is resolved and must not be reopened as a client decision. Whether the reference is returned to the customer, whether a public lookup endpoint exists, and what information any lookup reveals remain owner/client privacy decisions. Until approved, omit the reference from public responses and expose no public lookup. The reference alone is never authorization.

## 3. History actor model and administrator deactivation

### 3.1 Recommended logical model — pending schema freeze

Use an explicit actor discriminator rather than relying on a nullable user foreign key alone:

| Field | Purpose | Recommendation |
|---|---|---|
| `actor_type` | Identifies the kind of actor | Constrained values such as `system` and `admin`; final enum naming to be frozen with the API/DB contract. |
| `actor_user_id` | Links an administrator actor | Nullable FK to `users.id`; populated for admin transitions and null for a system-generated event. |
| `actor_label_snapshot` | Preserves a readable historical label | Minimal immutable display snapshot for admin actors if required by audit policy; never copy passwords, email secrets or unrelated profile data. |
| `created_at` | Event time | Server-generated UTC timestamp. |
| `old_status`, `new_status` | Transition | Required; initial event has null old state and `new` new state. |
| `note` | Context for one transition | Optional, event-scoped, append-only; not a general admin-notes feature. |

**Initial actor recommendation:** the initial event is generated by the application while accepting a public submission, so represent its actor as `system` rather than inventing an administrator identity or creating a customer account. This is a technical recommendation for owner review, not a resolved product decision.

**Subsequent actor recommendation:** status changes made in the protected admin workflow use `admin` plus the authenticated administrator identity.

### 3.2 Deactivation and history readability

- Deactivation must set the administrator inactive and revoke/expire active sessions; it must not delete the user row or rewrite historical events.
- Historical request detail/history must remain readable to currently authorized administrators after the original actor is deactivated.
- A hard-delete FK behavior must not erase the history row. Candidate behavior is `ON DELETE SET NULL` for the actor FK plus a minimal immutable display snapshot, subject to the approved audit/retention policy.
- If a legally approved anonymization process later applies, it must be a controlled, audited operation that removes/redacts only the approved identity fields while preserving the event and transition facts required by policy. “Immutable history” does not override a lawful approved erasure/anonymization requirement.
- The exact snapshot fields, actor labels and retention of staff identity require owner/legal review before schema freeze.

## 4. Idempotency lifecycle

### 4.1 Required request-create behavior

The current API proposal uses a random UUID in `Idempotency-Key`. The client must reuse the same key for retries of one logical submission and generate a new key for a genuinely new submission.

The implementation contract should include:
1. operation-scoped uniqueness for public request creation;
2. a hash of the key (never the raw key);
3. an HMAC-SHA-256 fingerprint of the normalized, allowlisted request payload using a server-side secret, with a canonicalization/key version;
4. atomic creation of request + key hash + payload fingerprint + initial history event;
5. same key/same fingerprint returns the same accepted result and does not create another request/history event;
6. same key/different fingerprint returns `409 IDEMPOTENCY_CONFLICT`;
7. concurrent same-key submissions converge on one committed request: the unique-key loser re-reads the winner and compares fingerprints;
8. no full request body, raw key, or sensitive response is written to application/security logs.

The payload fingerprint must be an HMAC-SHA-256 over a stable canonical representation, using a server-side secret that is never stored in the database. Store a fingerprint-key/canonicalization version and retain the corresponding verification key for at least the lifetime of records that reference it. Treat the fingerprint as sensitive pseudonymous data: restrict access and never log it or the request payload. Define normalization/versioning before executable tests; otherwise a future normalization or key-rotation change could cause false conflicts for old keys.

### 4.2 Retention boundary — explicitly unresolved

Current design ties the key record to the request record's approved retention. This avoids inventing a separate TTL, but has a real consequence: after the request and its key hash are purged, the same key may be accepted as a new submission. No replay or duplicate-prevention guarantee can be claimed beyond the retained idempotency record.

If the business requires duplicate protection after request PII is deleted, engineering can propose a separate minimal tombstone containing only the key hash, payload fingerprint and expiry metadata. Its retention period, privacy classification and deletion behavior require explicit owner/legal approval. Do not silently create this ledger or choose a TTL.

### 4.3 Failure and concurrency cases to test

- Same key + same payload, sequential retry: one request, same accepted result.
- Same key + different payload: 409, no second request.
- Same key + same payload, concurrent requests: one request and one initial history event only.
- Same key + different payload, concurrent requests: one winner; other receives 409 after comparing the committed fingerprint.
- Transaction fails before commit: no request, idempotency row or history event remains.
- Client times out after commit: retry replays the accepted result.
- Request is purged under approved retention: behavior follows the explicit retention boundary; no hidden key cache remains.
- Fingerprint canonicalization changes: old records remain interpretable or a versioned migration strategy is documented.

## 5. Security and operational controls

| Area | Engineering baseline that can be specified | Still requires owner/host evidence |
|---|---|---|
| Rate limiting | Separate named buckets for public request creation, public reads, admin login, admin reads and admin writes; return stable 429 envelope; avoid leaking internal thresholds. | Numeric thresholds, burst/window values, Retry-After policy and capacity/load evidence. |
| Admin recovery | Generic failure behavior; no account enumeration; secure controlled recovery; revoke sessions after reset. | Verified monitored channel or explicitly approved owner-operated recovery process. Do not assume email or SMS. |
| Sessions | Rotate session ID after login; HttpOnly/Secure in Production; server-side logout invalidation; disabled admins lose access. | Idle/absolute expiry values and Sanctum origin/cookie/CSRF/CORS/trusted-proxy topology after domain/host evidence. |
| Logs | Separate application, security and admin audit logs; correlation ID; no passwords, raw tokens, cookies, full request bodies or unnecessary PII. | Retention duration, access roles, export rules and incident ownership. |
| Backups | Access control, encryption where supported, documented restore procedure and restore rehearsal. | Frequency, retention, offsite capability, RPO/RTO and host-provided restore evidence. |
| Incident response | Severity classification, containment, credential/session revocation and evidence preservation. | Named operational owner, client notification responsibility and contractual response expectations. |

## 6. Cross-layer gaps carried forward

1. Database design still needs a frozen actor representation and explicit FK behavior for history actors after administrator deactivation/deletion.
2. API contract must specify payload fingerprinting and concurrent idempotency conflict handling, not only unique key hashing.
3. OpenAPI must express the idempotency header, success replay, 409 conflict, and stale-status conflict responses once the response schemas are frozen.
4. Test matrix must include concurrent same-key submissions, transaction rollback, stale status mutation, same-state no-op and post-retention behavior.
5. The status transition proposal must remain visibly unapproved until owner/client confirmation.
6. Retention, log retention, backup retention, RPO/RTO, recovery channel, numeric rate limits and incident responsibilities remain explicit blockers.

## 7. Gate and next sequence

- Keep Issue #42 OPEN/BLOCKING.
- Do not start Laravel endpoints, migrations, auth implementation, request persistence or private uploads.
- First reconcile the proposed lifecycle/actor/idempotency model across DB, API, OpenAPI, Security, FK matrix, Decision Register and test matrix.
- Obtain owner/client decisions for transition edges, terminal/reopen behavior, preferred-time semantics, tracking disclosure and retention/anonymization.
- Obtain purchased-host evidence before freezing Sanctum topology, upload feasibility, backup/restore or operational targets.
- Only after these gates close: author and validate machine-readable OpenAPI 3.1, then executable contract/security tests against the approved architecture.

**No client decision, privacy approval, host capability, implementation authorization, merge or deployment is implied by this audit.**


## 8. Security, authentication and operational policy reconciliation

### 8.1 Authentication and account lifecycle

- Keep the single-admin model; do not introduce public registration or a default credential.
- Use Argon2id or a supported secure password hash. The 12-character minimum in the security document is a proposal, not a frozen policy; compromised-password checks should be used where feasible.
- Login failure responses must be generic and must not reveal whether an account exists.
- The suggested five failures per fifteen minutes is not an approved production threshold. Rate-limit by both identifier and source network, avoid permanent attacker-triggered account lockout, and select numeric windows/bursts only after abuse/load review and host capacity evidence.
- Rotate the session identifier after login. Use HttpOnly cookies and Secure in Production. Select SameSite/domain/path only after the actual frontend/API origin topology is known.
- Logout, password reset/change and administrator deactivation must invalidate the applicable active sessions. A disabled administrator cannot authenticate or continue using an existing session.
- Define and test idle and absolute session expiry; the durations remain open until an owner/security decision is recorded.

### 8.2 Recovery, CSRF, CORS and trusted proxies

- Do not assume email or SMS recovery. A recovery endpoint/channel cannot be specified until a monitored channel is verified; an explicitly approved owner-operated recovery process may be the initial fallback.
- Recovery responses must not enumerate accounts. Successful recovery/reset revokes other active sessions.
- Cookie-authenticated state-changing requests require CSRF protection. CORS uses explicit origin allowlists and never combines wildcard origins with credentials.
- Sanctum stateful domains, cookie domain, SameSite, CSRF origins and trusted proxy/IP handling remain blocked on actual domain and hosting evidence. Never trust spoofable forwarded IP headers.

### 8.3 Abuse controls and logs

- Maintain distinct named buckets for public request creation, public reads, admin login, admin reads and admin writes. A 429 response must be safe and stable; numeric thresholds and Retry-After semantics remain a security/load/host decision.
- CAPTCHA is not a default requirement; introduce it only if observed abuse warrants it and retain an accessible alternative.
- Separate application logs, security event logs and administrative audit logs. Use correlation IDs without logging secrets or request content.
- Never log passwords, tokens, cookies, raw Idempotency-Key values, HMAC secrets, idempotency payload fingerprints, full request bodies or unnecessary PII. Treat HMAC fingerprints as sensitive pseudonymous data.
- Define per-log retention, access roles, tamper-evident handling and incident review before Production. No retention duration is invented.

### 8.4 Backup, recovery objectives and incident ownership

- Backups require access controls, encryption where supported, a restore runbook and a successful restore rehearsal before Production acceptance.
- Backup frequency/retention, offsite capability, RPO, RTO, backup expiry and legal hold depend on the purchased hosting plan and business recovery expectations.
- Define incident severity, containment, credential/session revocation, evidence preservation, recovery and client notification responsibilities. A named operational owner is required before go-live.
- No RPO/RTO target or incident response time is inferred from the hosting provider name alone.

### 8.5 Cross-layer reconciliation completed in this continuation

- The API Field Contract Register now uses the same HMAC-SHA-256 payload fingerprint and key-version model as Database Design, API Contract, OpenAPI Coverage and the Decision Register.
- The field register no longer publishes historical JPEG/PNG/WebP, 5 MB/image or maximum-three values as provisional defaults. They remain unapproved historical proposals only; no request-image transport or limit is selected.
- The Contract Test Matrix now covers administrator deactivation/session revocation, password-reset session invalidation, session expiry, public/admin abuse buckets, sensitive idempotency logging and audit-log access/retention.
- These are contract/test-design requirements. They are not evidence of runtime authentication, rate limiting, log handling, backup/restore or incident response.

### 8.6 Remaining owner, security and host gates

1. Owner/client approval of the request transition graph, terminal/reopen behavior and Persian labels.
2. Owner/client choice of preferred-time representation or omission.
3. Customer tracking-reference disclosure and any public lookup data/access policy.
4. Request, audit-log and backup retention/deletion/anonymization/legal-hold policy.
5. Verified monitored recovery channel or approved owner-operated recovery process.
6. Idle/absolute session expiry and numeric rate-limit/Retry-After policy after security/load review.
7. Actual domain/host evidence for Sanctum, CSRF, CORS, cookies, trusted proxies, backups and restore capability.
8. Business RPO/RTO expectations and named incident/notification responsibility.

Issue #42 remains OPEN/BLOCKING until these decisions/evidence and the remaining OpenAPI/contract gates are resolved. No backend, migrations, authentication, request persistence, private uploads, merge or deployment is authorized by this audit.


## 9. Owner delegation superseding earlier pending decisions — 2026-12-27

After this audit was prepared, the project owner explicitly delegated product and technical decisions to the delivery team and instructed us to select the best standard behavior without requesting routine customer decisions. This dated addendum supersedes the earlier “owner/client decision” status for the following product choices:

- **Status transitions:** adopt the candidate graph in §2.2 as the Phase 1 allowlist: new → reviewing/cancelled; reviewing → contact_needed/in_progress/cancelled; contact_needed → reviewing/in_progress/cancelled; in_progress → contact_needed/completed/cancelled; completed and cancelled are terminal. No reopen operation in Phase 1. Persian labels: جدید، در حال بررسی، نیازمند هماهنگی، در حال انجام، تکمیل‌شده، لغوشده.
- **Preferred callback time:** optional Select with fixed Asia/Tehran windows 08:00–12:00, 12:00–16:00 and 16:00–20:00; persist an enum. Null means no preference. It is not an appointment or guaranteed callback.
- **Request reference disclosure:** include the opaque reference in the accepted public response/success screen and customer acceptance SMS. Do not add a public lookup endpoint; reference alone never authorizes access.
- **Notifications:** include the provider-neutral transactional notification subsystem and SMS-first channel as defined in the companion notification architecture.

These choices are authorized product/engineering defaults. They do not settle local legal compliance, retention duration, provider account/line procurement, actual host/worker/webhook capability, authentication-origin topology or Production security evidence. Those remain technical/legal evidence gates, not routine customer questions.
