# Phase 1 Client / Project Owner Decision Request — 2026-12-14

**Project:** HM-SERVICE-001 — Dama Gostar  
**Status:** Draft for review; NOT SENT; no approval is implied  
**Related:** Issue #42; PR #43; PRD v1.0.0; Database Design; API Contract; OpenAPI Contract Coverage  
**Purpose:** Collect only the business/privacy decisions that engineering must not infer. This document does not authorize implementation.

## 1. Request status transitions

The PRD already defines the six canonical machine values:

| Machine value | Proposed Persian display |
|---|---|
| `new` | جدید |
| `reviewing` | در حال بررسی |
| `contact_needed` | نیازمند پیگیری تماس |
| `in_progress` | در حال انجام |
| `completed` | تکمیل‌شده |
| `cancelled` | لغوشده |

**Engineering proposal for allowed transitions (requires owner/client approval):**

| Current | Allowed next states |
|---|---|
| `new` | `reviewing`, `cancelled` |
| `reviewing` | `contact_needed`, `in_progress`, `cancelled` |
| `contact_needed` | `reviewing`, `in_progress`, `cancelled` |
| `in_progress` | `completed`, `cancelled` |
| `completed` | Terminal by default; reopening only through an explicit audited action |
| `cancelled` | Terminal by default; reopening only through an explicit audited action |

Confirm whether terminal states may be reopened, who may reopen, and whether a reason is mandatory. The proposal does not add new machine states.

**Decision:** ☐ Approve proposal ☐ Approve with changes ☐ Reject  
**Changes / conditions:** ______________________________

## 2. Preferred contact time

The PRD field means preferred **time**, not contact channel. Phone remains required; no preferred WhatsApp/call/email selector is implied.

Choose one representation:

- **A — Time window:** a small controlled set of day-period choices. No appointment or booking is created.
- **B — Absolute date and time:** a customer-selected date/time, stored in UTC and displayed in Asia/Tehran. This is more complex and implies a stronger scheduling expectation.
- **C — Omit in Phase 1:** do not collect the optional preference.

**Engineering recommendation:** A, if the business only needs to know when to call; C if the business cannot reliably honor time preferences. Do not select B unless the client explicitly wants a date/time request.

**Decision:** ☐ A ☐ B ☐ C  
**Required options / timezone / constraints:** ______________________________

## 3. Customer image uploads

Current shared PRD/Security proposal:

- JPEG, PNG, WebP
- Maximum 5 MB per image
- Maximum 3 images per request
- Private storage; every read requires authorization
- Direct multipart is the preferred initial transport

**Decision:** ☐ Approve proposal ☐ Approve with changes ☐ No uploads in Phase 1  
**Changes:** ______________________________

The total HTTP request-body limit cannot be finalized until the actual hosting plan, proxy and PHP limits are verified. No upload endpoint or migration may be frozen before this check. If direct multipart is not supported, a separate temporary-upload token lifecycle must be reviewed.

## 4. General administrator notes — Phase 1 scope boundary, not a pending decision

General mutable administrator notes are excluded from the Phase 1 baseline. The legacy Requests wireframe section is not implementation authority and must not be used to add a mutable `admin_notes` field, table, UI or API operation.

The only note-like value in the current contract is the optional `request_status_histories.note`, scoped to one status transition, actor and timestamp, and append-only. It is not a general notes module.

Reintroducing general administrator notes requires a separate, explicit owner-approved scope/data-model change covering visibility, edit/delete, audit, retention, export and tests. This is not a pending Phase 1 decision; no client decision is requested for this excluded capability.

## 5. Request and attachment retention

No retention duration is assumed. The owner/client must define:

- How long request records are retained.
- When deletion or anonymization is triggered.
- How attachments are deleted and orphaned files are cleaned.
- Whether legal holds or disputes suspend deletion.
- How backup expiry interacts with deletion requests.
- Who approves and performs a purge.

**Decision / retention period:** ______________________________  
**Deletion/anonymization trigger:** ______________________________  
**Backup expiry / legal hold:** ______________________________  
**Approver:** ______________________________

This is a privacy/contract decision; engineering must not invent a duration.

## 6. Customer tracking reference

The current API proposal does not assume a public tracking endpoint. Decide whether the successful form response should show a non-guessable request reference.

- ☐ Show a one-time reference only; no public lookup.
- ☐ Show a reference and allow a separately specified public lookup flow.
- ☐ Do not expose a reference to the customer.

If lookup is desired, define what data can be returned and how access is proven. Sequential database IDs are never public authorization tokens.

## 7. Host evidence required (technical gate, not a business-policy choice)

Provide the purchased hosting plan name or non-secret provider/control-panel evidence for:

- Node.js version/runtime and long-running process support.
- PHP version/extensions and PHP-FPM/process limits.
- MySQL version and connection/resource limits.
- `upload_max_filesize`, `post_max_size`, proxy/request body limits.
- Private storage outside public web root, disk quotas and permissions.
- SSH/Composer, cron/scheduler and queue/worker support.
- SSL/domain/DNS ownership and deployment topology.
- Backup frequency, retention, restore capability and support contact.

Do not share passwords, API keys, session cookies or private credentials in this document.

## 8. Approval record

| Decision | Approver / role | Decision | Date | Evidence / reference |
|---|---|---|---|---|
| Status transitions |  | Pending |  |  |
| Preferred contact time |  | Pending |  |  |
| Upload policy |  | Pending |  |  |
| General admin notes | Not a Phase 1 decision | Excluded from baseline; formal scope/data-model change required for reintroduction | 2026-12-25 | Contract Decision Register §19 |
| Retention / deletion |  | Pending |  |  |
| Customer tracking reference |  | Pending |  |  |
| Hosting evidence |  | Pending |  |  |

## 9. Implementation gate

This request pack is not an approval record. No Backend, database migration, authentication, request persistence, private upload, tracking endpoint or Production operation is authorized until the required decisions are recorded in the Decision Register, API/Database/Security documents are aligned, the OpenAPI 3.1 document and contract tests are complete, and exact-head quality checks provide executable evidence.


### Hosting procurement status — owner-context correction (2026-12-14)

The owner previously confirmed (2026-12-11) that the hosting/server/domain had **not yet been purchased**. AzarOnline with cPanel is the intended provider/direction only; the exact plan is to be supplied later. Therefore, no purchased-plan evidence or verified runtime capability is currently available. Do not assume Node.js/Next.js process support, PHP 8.4, MySQL 8, SSH, Composer, cron, queue/worker support, private storage, upload limits, SSL/DNS or backup/restore capability. This is a procurement/evidence gate, not a completed host verification.


## Prior owner preferences — clarification, not client approval

A prior project-owner discussion recorded two preferences that should not be re-asked as unknowns:

1. **Preferred contact time:** the UI control should be an optional Select, not a free-text field and not a preferred contact-channel selector. This preference does not define the Select options or settle the persisted representation. The client-facing choices and whether they represent time windows or absolute date/time remain pending; no appointment or guaranteed callback is implied.
2. **Request reference:** generate a non-guessable request/tracking reference for each accepted request. This does not authorize exposing the reference in the success response or providing a public lookup endpoint. Customer-facing disclosure and any lookup data/access policy remain pending client/privacy approval. Never use a sequential database ID as a public secret.

These are owner preferences recorded from prior conversation, not evidence that the client decision request was sent or approved. Preserve the existing approval gate and keep Issue #42 open until the required decisions and host evidence are recorded.
