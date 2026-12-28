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

## 3. Customer image uploads — excluded by default

**Current Phase 1 baseline:** customer request-image uploads are excluded. The public request form/API has no attachment fields, and no request-attachment table, endpoint, storage object or migration is authorized.

This is separate from admin/content-media operations for approved published website content. Do not reuse the content-media contract for private request attachments.

**Decision if the client wants to change the scope:**
- ☐ Keep the current Phase 1 baseline: no customer request-image uploads.
- ☐ Request a formal Phase 1 scope change for customer request-image uploads (approval does not itself freeze technical implementation).
- ☐ Defer uploads to a later phase.

Historical values discussed in earlier drafts — JPEG/PNG/WebP, 5 MB per image and maximum 3 images — are unapproved proposals only. No transport is preferred or selected. Only after explicit owner approval must engineering verify the purchased host, reverse-proxy/PHP/total-body limits and private-storage/private-delivery capability, then propose a separate executable contract for approval. Direct multipart versus temporary upload, limits, retention, cleanup and authorization must not be inferred.

**Decision / scope-change reference:** ______________________________  
**Conditions / required evidence:** ______________________________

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

## 7. Shared host confirmation and remaining runtime evidence — 2026-12-28

The owner has confirmed that Dama Gostar uses the exact same AzarOnline cPanel account/server as Otragh. Do not request the provider/server identity or a hosting purchase receipt again. The non-secret shared-host baseline is recorded in `docs/04-architecture/IMPLEMENTATION-READINESS-AND-HOSTING-GATES.md` and the Otragh cPanel dossier; Otragh application resources and secrets remain isolated.

Only the following account-specific capabilities remain to be verified before selecting the final deployment topology:

- Node.js runtime availability/version, Passenger support/version and persistent Next.js SSR/routing.
- Private storage outside the public web root, permissions, quotas and safe media delivery.
- Cron/worker feasibility; do not assume a persistent worker.
- Actual request/proxy/PHP upload limits and decoder/storage constraints for the separate admin content-media capability.
- Backup frequency/expiry, off-host copy, restore procedure and achievable RPO/RTO.

Composer and frontend compilation run in CI because the shared account dossier records no usable Terminal/SSH. HTTPS Git clone is available; outbound SSH port 22 is blocked.

The owner has deferred Dama domain purchase, DNS mapping and final canonical origin until the final release/launch stage. They are not current development blockers and must not be requested as a prerequisite to development.

Do not share passwords, API keys, session cookies or private credentials in this document.

## 8. Approval record

| Decision | Approver / role | Decision | Date | Evidence / reference |
|---|---|---|---|---|
| Status transitions |  | Pending |  |  |
| Preferred contact time |  | Pending |  |  |
| Customer request-image uploads | No uploads in current Phase 1 baseline; any inclusion requires explicit scope change and verified host/private-storage evidence | Excluded by default; change request pending only if client wants the capability |  |  |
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


## Superseded decision requests — 2026-12-27

This is an unsent historical decision-request draft. Do not send it as-is. The project owner has since explicitly delegated product/technical decisions to the delivery team. The following requests are superseded and are no longer questions for the client:
- Status transition graph, terminal states, no-reopen policy and Persian labels.
- Preferred callback-time Select options and persistence representation.
- Request-reference disclosure in the accepted response/success screen and receipt SMS; no public lookup endpoint.
- Phase 1 transactional SMS notification scope and provider-neutral architecture.

These defaults are recorded in the Decision Register and PRD. Remaining non-delegable gates are evidence/legal matters: applicable privacy/telecom obligations, retention/deletion policy, provider account/line/commercial terms, actual hosting/worker/webhook capabilities, authentication-origin topology, backup/restore/RPO/RTO and incident responsibilities. Do not turn these into routine preference questions; gather evidence and escalate only if an actual legal/contractual approval is required.


> **SUPERSEDED — DO NOT SEND (2026-12-27).** The project owner has explicitly delegated product and technical decisions to the delivery team. This historical draft is retained for audit context only. Its requests about status transitions, preferred callback-time options, request-reference disclosure, customer request-image uploads and Phase 1 notification scope are no longer customer questions. The delivery team has recorded the selected baselines in PRD, API, database, security, decision register and notification architecture. No customer response is required for those items. Remaining legal/privacy and host/provider facts are evidence gates, not this decision questionnaire.
