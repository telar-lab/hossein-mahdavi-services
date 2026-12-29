# Phase 1 Customer Notifications and SMS Integration Architecture

**Project:** HM-SERVICE-001 — Dama Gostar Service Platform  
**Date:** 2026-12-27  
**Status:** Product/engineering decision baseline authorized by the project owner; provider procurement and runtime implementation remain gated.  
**Related:** Issue #42; PR #84; `API-CONTRACT.md`; `DATABASE-DESIGN.md`; `PHASE-1-CONTRACT-TEST-MATRIX.md`; `AUTHENTICATION-AND-SECURITY.md`; `PHASE-1-ADMIN-API-OPERATION-INVENTORY.md`.

## 1. Decision and scope

The owner has delegated product and technical decisions to the delivery team and instructed that customer and operational notifications be designed as a first-class product capability. Accordingly, Phase 1 will include a provider-neutral transactional notification subsystem with SMS as its first delivery channel.

This is a product-scope decision for the Dama Gostar service platform. It does not mean an SMS provider account has been purchased, activated, configured or funded. Provider selection, sender-line activation, credentials, commercial terms and live sends require a verified provider and account controlled by the client. No vendor is selected by this document.

The integration must be designed so that changing SMS providers does not change request workflows, templates' business meaning, or application-domain logic. Do not couple the product to one panel's proprietary API or template syntax.

### Included in the Phase 1 design

- Customer transactional SMS for request receipt and customer-relevant status changes.
- Internal operational SMS for a newly accepted request, sent only to configured and verified staff recipients.
- A central notification event catalogue, template registry, provider adapter, transactional outbox, delivery attempts and delivery-receipt processing.
- Admin controls for enable/disable, event-level switches, provider configuration status, template mapping, delivery history, safe retry and test-send.
- Persian copy-ready provider-panel templates, variable definitions and activation checklist.
- Delivery failure visibility, bounded retry, deduplication, cost/volume safeguards and auditability.

### Explicitly not included by implication

- Marketing, promotional, bulk campaign, sales or cross-sell SMS.
- Public request lookup, public tracking API, customer account creation or SMS-based login/recovery.
- SMS as the only emergency or guaranteed delivery channel.
- Automatic appointment booking or a promise that a preferred callback time is confirmed.
- Arbitrary free-form bulk sending from the admin panel.
- Provider purchase, account creation, paid sender line, DNS/hosting changes or production credential entry by this documentation change.

## 2. Notification principles

1. **Transactional by default.** Send only messages directly related to a customer-initiated service request or operational administration. Marketing consent is separate, optional, explicit and off by default. A transactional event must never be repurposed as a promotional campaign.
2. **Tell the customer what will happen.** The request form must clearly explain that the submitted phone number may be used for request-related contact and service notifications. The final privacy notice and legal basis must be reviewed against the actual operating jurisdiction before Production.
3. **Minimum necessary content.** SMS must not contain full name, full phone, address, detailed request description, sensitive attachments, passwords, OTPs, session data or internal notes. Use the opaque request reference and a short event message only.
4. **No secret-by-reference.** The request reference is a locator/correlation value, not authentication. It must not grant access to personal data. No public lookup endpoint is introduced in Phase 1.
5. **No false delivery promise.** “Accepted by provider” is not “delivered”. Show queued/submitted/delivered/failed states distinctly. The website success state must confirm database acceptance, not SMS delivery.
6. **Fail independently.** An SMS outage must never roll back a valid request or make request creation fail. Persist the notification intent in the same database transaction using an outbox record, then deliver asynchronously.
7. **Auditable and bounded.** Every send, retry, manual resend, configuration change and delivery callback is attributable and deduplicated. Retries are bounded and must not create message storms.
8. **Accessible fallback.** The customer can still submit a request if SMS is temporarily unavailable. The admin inbox remains the source of truth; SMS is an alerting channel, not the workflow database.

## 3. Event catalogue and send policy

The following events are the Phase 1 baseline. Event keys are stable machine identifiers; Persian wording belongs to versioned templates.

| Event key | Recipient | Trigger | Default | Notes |
|---|---|---|---|---|
| `request.accepted.customer` | Customer phone | Request and initial history commit successfully | Enabled when provider is activated | One message per accepted request; includes request reference. |
| `request.created.internal` | Configured staff recipients | Same accepted-request event | Disabled until recipient verification and provider activation | No customer PII; directs staff to the authenticated admin panel. |
| `request.contact_needed.customer` | Customer phone | Approved transition to `contact_needed` | Enabled | Ask customer to expect contact; do not imply a booked time. |
| `request.in_progress.customer` | Customer phone | Approved transition to `in_progress` | Enabled | One notification per accepted transition. |
| `request.completed.customer` | Customer phone | Approved transition to `completed` | Enabled | Completion notice; no review/marketing solicitation in this template. |
| `request.cancelled.customer` | Customer phone | Approved transition to `cancelled` | Enabled | Neutral cancellation notice; do not expose internal cancellation notes. |
| `notification.delivery_failed.internal` | Configured technical/admin recipient | Exhausted retry or permanent provider rejection | Disabled until operations contact is verified | Prefer admin dashboard alert; never send an SMS failure alert through the same failing provider by default. |

### Events deliberately not sent

- `reviewing` is an internal workflow state and does not generate customer SMS by default.
- Same-state updates, no-op mutations, failed validation, rejected duplicate submissions and uncommitted transactions generate no notification.
- A preferred contact time is not an appointment. No reminder, visit confirmation or scheduled-arrival SMS may be emitted from it.
- Reopening a terminal request, if ever approved, requires its own explicit event policy; it must not silently replay old notifications.
- Marketing, offers, seasonal promotions and satisfaction campaigns require a separately designed opt-in and suppression workflow and are outside Phase 1.

Only transitions permitted by the owner-approved status matrix may emit their corresponding event. Until that matrix is frozen, this catalogue is a design baseline and no status endpoint may be implemented by guessing transition permissions.

## 4. Delivery architecture

### 4.1 Components

- **Domain event producer:** request creation and approved status-transition services emit stable domain events after their business invariants are satisfied.
- **Notification policy resolver:** maps event key to audience, template version, channel, enablement and suppression rules.
- **Transactional outbox:** stores the notification intent in the same DB transaction as request acceptance/status mutation. A worker claims pending records safely.
- **Template renderer:** renders only allowlisted, validated variables into the selected Persian template version. Never concatenate untrusted arbitrary text into a template.
- **Provider adapter:** a server-side interface for send, status lookup where supported, template lookup and balance/health checks. Provider-specific IDs and response codes stay inside the adapter.
- **Delivery attempt ledger:** records each attempt and provider message/batch identifier, sanitized result code, timing and retry decision.
- **Delivery status synchronizer:** prefers authenticated provider callbacks when supported; otherwise polls the provider's message/pack report API on a bounded schedule. Both paths deduplicate observations and update delivery state monotonically where the provider's status model permits.
- **Admin notification centre:** exposes safe configuration state, event switches, template mapping, test-send, history and retry actions to authorized administrators.

### 4.2 Required send sequence

1. Validate and normalize the service request.
2. In one DB transaction, persist the request, its non-guessable reference, idempotency record and initial history event.
3. In that same transaction, add outbox events for the customer receipt and the internal new-request alert (the latter only if configured and enabled).
4. Commit. Return the accepted request response independently of provider availability.
5. A worker claims an outbox item with a lease/lock and creates a delivery attempt.
6. The provider adapter submits the approved template or the provider's approved equivalent.
7. Persist the provider's acknowledgement as `submitted`, not `delivered`.
8. Process authenticated delivery callbacks where supported, or poll provider message/pack reports on a bounded schedule, to update the final delivery state.
9. On transient errors, retry with bounded exponential backoff and jitter. On permanent rejection, invalid destination, disabled sender line or template-not-approved response, stop automatic retries and surface an actionable admin alert.
10. A retry or manual resend must be idempotent and linked to the original notification intent; it must never duplicate a successful delivery merely because the caller timed out.

### 4.3 Delivery state vocabulary

- `pending`: outbox item waiting for worker.
- `processing`: leased by a worker.
- `submitted`: provider accepted the send request; delivery not yet confirmed.
- `delivered`: authenticated provider delivery report/callback confirms delivery to the handset.
- `failed_retryable`: transient failure eligible for bounded retry.
- `failed_permanent`: permanent failure or retry budget exhausted.
- `cancelled`: deliberately suppressed before provider submission.

Provider-specific statuses must map into this stable internal vocabulary. Unknown provider statuses are preserved as sanitized provider codes and treated conservatively; never infer delivery.

## 5. Idempotency, retries and failure handling

- Give each logical notification a stable unique key derived from the domain event identity, notification type and recipient identity; do not use raw phone numbers in keys or logs.
- Enforce a database uniqueness constraint so duplicate event handling cannot create multiple logical notifications.
- Each provider attempt has a distinct attempt ID, while retries remain children of the same notification intent.
- If the provider request times out after the provider may have accepted it, first query/reconcile by provider idempotency key or message reference when supported. If the provider cannot support safe reconciliation, mark the attempt `unknown`/needs-review (or equivalent internal uncertainty) rather than blindly resending and risking duplicate SMS.
- Retry only transient network/provider failures, with a small bounded attempt count, exponential backoff, jitter and a maximum age. Do not retry invalid numbers, blocked recipients, unapproved templates, insufficient balance, disabled sender lines or policy suppression.
- A manual retry action is shown only for eligible failed/uncertain items, requires confirmation, records actor/reason, and reuses the same logical notification. A “send again” action for an already delivered message is a separate explicit resend operation with a warning and audit record.
- Request creation and status updates remain successful if SMS fails. The admin UI must show the notification failure separately from the request state.
- A worker crash must be recoverable through lease expiry; two workers must not send the same logical notification concurrently.

## 6. Customer reference and privacy

Every accepted request receives a unique, server-generated `request_reference` with at least 128 bits of entropy. Use a fixed 22-character Base58 encoding of a CSPRNG-generated 128-bit value; this fits the SMS.ir Verify parameter maximum of 25 characters while remaining non-guessable. The owner-authorized behavior is to disclose that reference in the accepted response, customer acceptance SMS and post-submit success screen so the customer can quote it when contacting the business.

The reference is not an access token. Phase 1 does not provide a public request lookup page/API, does not return private request details from a reference-only query, and does not allow reference possession to authorize changes. If a later customer self-service tracking feature is required, it must use a separate authentication/verification design (for example a verified one-time challenge) and a reviewed data-minimizing response contract.

The form privacy notice should explain service-related contact/notifications in plain Persian. Do not bundle this with marketing consent. Marketing preferences, if added in a later scope, must be independent, affirmative, recorded with timestamp/source/purpose and revocable; do not send marketing messages based on the service-request phone field alone.

For customers whose data may be subject to GDPR or another privacy regime, apply purpose limitation, data minimisation, transparency, security and storage limitation. The applicable legal basis, local telecom/SMS rules, retention periods and exact notice wording must be checked for the actual controller, customer base and operating jurisdiction before Production. This document is an engineering design, not legal advice.

## 7. Data model additions (logical proposal)

Add the following logical entities to the Phase 1 schema. Exact SQL types, indexes and migration sequencing must be specified in the database design before implementation.

### notification_templates
- `id`, `event_key`, `channel`, `locale`, `version`, `body` (source-controlled canonical copy or approved DB-managed content; choose one source of truth), `provider_template_id` (nullable), `status`, `created_at`, `updated_at`.
- Unique key: `event_key + channel + locale + version`.
- Provider template ID is configuration, not the canonical business event identity. A template text change creates a new version and requires provider approval where applicable.

### notification_outbox
- `id`, `event_key`, `aggregate_type`, `aggregate_id`, `notification_key_hash`, `recipient_type`, `recipient_ref` (encrypted or otherwise protected phone destination reference; never plaintext in logs), `template_version_id`, `payload_snapshot` (minimized and encrypted if it contains personal data), `status`, `available_at`, `lease_expires_at`, `created_at`, `updated_at`.
- Unique constraint on the logical notification key.
- Outbox data must not contain unnecessary request fields or message body copies.

### notification_attempts
- `id`, `notification_id`, `attempt_number`, `provider_key`, `provider_message_id` (nullable), `provider_status_code` (sanitized), `result_class`, `submitted_at`, `completed_at`, `next_retry_at`, `created_at`.
- Unique constraint on `notification_id + attempt_number`.
- Store no provider secret, raw authorization header, full provider response or unnecessary message body.

### notification_preferences / suppression
- Store channel/event suppression only where the product and legal policy require it; keep transactional service notices distinct from marketing permissions.
- Marketing consent is not part of Phase 1. If later added, it needs purpose, channel, affirmative source, timestamp, policy version and revocation history.

### provider configuration
- Provider credentials belong in encrypted server-side secrets/environment configuration, never in the database as plaintext, frontend bundle, Notion, logs or source control.
- Store only non-secret provider key, sender-line reference, approved template IDs, feature flags and health metadata in application configuration.
- Never store a provider token in an editable admin text field or return it through an API.

### Retention
- Do not persist rendered SMS bodies by default. Store template/version reference, minimized variable snapshot, masked destination, provider reference, status and timestamps only as needed for operations.
- Encrypt any personal recipient/payload snapshot at rest where supported and restrict access.
- Define separate retention for request data, notification metadata, provider receipts and security audit events. Apply deletion/anonymization to related personal data consistently, including backups according to the approved backup lifecycle. No arbitrary retention duration is asserted here.

## 8. Provider adapter and operational readiness

SMS.ir is the preferred first integration target because Otragh already has a documented SMS.ir integration. Keep the application provider-neutral and validate the client's own account/plan/line before implementation. Evaluate:

- Iranian mobile-network delivery coverage and delivery receipt quality.
- Transactional/template-based sending and the template approval workflow.
- API stability, authentication scopes, idempotency/reconciliation support and webhook authenticity.
- Dedicated/shared sender-line availability, sender-line registration requirements and transactional route restrictions.
- Pricing per segment, Persian Unicode segmentation, balance visibility, taxes/fees and low-balance alerts.
- Support response, status page, service availability, data location/processing and account ownership/transferability.
- Sandbox/test-send capability and documented failure codes.

**Preferred first integration target: SMS.ir.** The Otragh project context records SMS.ir as an existing integration, which gives the team a useful operational reference and reduces provider-switching friction. SMS.ir's current official REST documentation describes a service-line Verify/pattern route for transactional notices, template IDs and parameters, message/pack delivery reports, sender-line lookup and a Sandbox API key that simulates sends without real delivery or credit deduction. Its published REST guide documents polling/report endpoints; it does not establish a delivery webhook, so the adapter must support scheduled report polling and must not assume callbacks exist. This is the preferred provider target, not proof of a client account, approved sender line, pricing or legal eligibility. Verify the current account/plan and use the sandbox before any real send. [Official SMS.ir REST API](https://sms.ir/rest-api/). Arianet's public docs are an alternative provider reference only. Confirm current pricing, sender-line/brand requirements, local regulatory rules and account terms before procurement.

Operational safeguards:
- Start with a low daily message ceiling and per-event limits; configure alert thresholds for unexpected volume and balance depletion.
- Keep a circuit breaker/provider pause switch. If the provider is unavailable, retain outbox items and show backlog age.
- Monitor queue age, submitted/delivered/failed rates, retry count, webhook verification failures, balance/credit and per-event spend.
- Restrict provider settings and recipient management to the authorized admin role; record every change.
- Use separate least-privilege credentials for sending, template reading and reporting when supported. Rotate credentials and revoke them on staff/provider changes.
- Do not send customer messages outside configured quiet hours unless the event is genuinely time-critical and the policy explicitly allows it. Initial Phase 1 transactional events should be queued for the next permitted window when appropriate; exact local quiet-hour policy is configurable and must be confirmed against local rules.

## 9. Admin UX and API surface

The admin panel should include a dedicated **Settings → Notifications / SMS** area with:

- Global SMS enable/disable switch (default off until credentials, sender line, templates and test-send are verified).
- Provider connection state and last health check; never reveal credentials.
- Sender-line status and provider account/balance indicator if the provider supports it.
- Event-level enablement toggles with clear descriptions and recipient class.
- Provider template ID mapping and approval status for each internal template version.
- Verified internal recipient list for operational alerts; masked in normal views.
- Test-send to a verified administrator-controlled number.
- Notification history filtered by event, destination (masked), request reference, status and date.
- Delivery details showing attempts, provider message reference, safe error category and timestamps.
- Retry for eligible failures and explicit audited resend for already delivered messages.
- Clear warning that a successful request is not dependent on SMS delivery.

Candidate admin operations (exact paths and OpenAPI schemas to be frozen in the API inventory):
- Read/update notification settings and event switches.
- Read notification templates and provider mapping metadata.
- Read paginated notification history.
- Retry an eligible notification.
- Send a test notification to a verified admin recipient.
- Receive provider delivery webhooks through a provider-specific server endpoint protected by signature/authentication and replay protection.

No public customer notification-management endpoint is needed in Phase 1. No generic arbitrary-message composer or bulk recipient upload is included.

## 10. Persian provider-panel template pack

The following are copy-ready initial drafts. They use stable variable names; adapt the placeholder syntax to the selected provider's template editor. Do not create/activate them until the provider is selected, the sender line is approved and test sends pass. Never insert an unverified phone number or URL. Keep every provider template parameter at or below 25 characters for SMS.ir; the request reference is 22 Base58 characters and is the only variable used in the initial pack.

### DG-SMS-001 — customer request accepted
- Event: `request.accepted.customer`
- Variables: `{reference}` (22-character Base58 request reference)
- Text: «درخواست شما در دماگستر ثبت شد. کد پیگیری: {reference} . برای پیگیری تلفنی، کد را اعلام کنید.»

### DG-SMS-002 — customer contact required
- Event: `request.contact_needed.customer`
- Variables: `{reference}`
- Text: «برای ادامه بررسی درخواست {reference}، نیاز به هماهنگی با شما داریم. کارشناسان دماگستر با شما تماس می‌گیرند.»

### DG-SMS-003 — work started
- Event: `request.in_progress.customer`
- Variables: `{reference}`
- Text: «درخواست {reference} وارد مرحله انجام شده است. دماگستر»

### DG-SMS-004 — request completed
- Event: `request.completed.customer`
- Variables: `{reference}`
- Text: «درخواست {reference} تکمیل شد. از اعتماد شما به دماگستر سپاسگزاریم.»

### DG-SMS-005 — request cancelled
- Event: `request.cancelled.customer`
- Variables: `{reference}`
- Text: «درخواست {reference} لغو شد. برای دریافت توضیحات بیشتر، کد پیگیری را هنگام تماس اعلام کنید.»

### DG-SMS-006 — new request internal alert
- Event: `request.created.internal`
- Variables: `{reference}` (22-character Base58 request reference)
- Text: «درخواست جدید دماگستر ثبت شد. کد پیگیری: {reference} . لطفاً پنل مدیریت را بررسی کنید.»

### DG-SMS-007 — delivery operations alert
- Event: `notification.delivery_failed.internal`
- Variables: `{reference}` (22-character Base58 request reference)
- Text: «خطای ارسال پیامک سامانه رخ داده است. کد پیگیری: {reference} . لطفاً گزارش اعلان‌ها را بررسی کنید.»

**Template notes:** Provider templates may restrict links, punctuation, placeholder count or variable placement. Keep each placeholder short and validated; never pass a full customer-entered description as a variable. Persian SMS may be segmented at a lower character count than Latin SMS; inspect provider segment calculation and cost before approval. Test every approved template on the actual sender line and at least one supported carrier before enabling production events.

## 11. Acceptance and test matrix

- Accepted request creates exactly one customer notification intent and, when configured, one internal alert in the same transaction.
- Database rollback creates no request, history or outbox notification.
- Duplicate request idempotency replay creates no second notification intent.
- Same event delivered twice to the worker creates one logical notification.
- Concurrent workers cannot send the same logical notification simultaneously.
- Provider timeout after acceptance is reconciled safely; no blind duplicate resend.
- Transient failures retry within the configured budget; permanent failures do not retry.
- Provider callback signature/authentication is verified; invalid and replayed callbacks cannot change state.
- Out-of-order callbacks cannot downgrade `delivered` to `submitted` or overwrite a terminal failure without provider-specific evidence.
- Customer SMS includes only the approved reference and event text; no PII, admin note or request details.
- Customer status SMS is emitted only for approved customer-relevant transitions; `reviewing`, no-op and invalid transitions do not send.
- SMS provider outage does not block request acceptance or status mutation.
- Manual retry/resend requires authorization, confirmation and audit record.
- Global pause stops provider submissions while preserving pending outbox work.
- Admin settings/API never return credentials; secrets are absent from logs, traces and error responses.
- Marketing templates and campaign sends are unavailable in Phase 1.
- Persian rendering, Unicode segment count, variable escaping, destination normalization and template approval are tested against the chosen provider sandbox/test line.
- Retention/deletion tests cover notification metadata, encrypted payload snapshots and backup lifecycle.

## 12. Rollout gates and execution order

1. Approve this architecture as the product/engineering baseline (owner delegation recorded; no further customer workshop is required for the default behavior).
2. Complete provider comparison and choose a provider based on current commercial and technical evidence.
3. Verify the client's provider account, legal entity/brand, sender line, API scopes, billing owner and operational contact. Do not use Telar Otragh Lab's SMS account or credentials for the client unless a separate explicit account/contract arrangement is approved.
4. Add schema/API/OpenAPI/operation inventory and test matrix changes; validate exact-head documentation CI.
5. Implement provider adapter, outbox worker, delivery callback and admin settings behind a global feature flag.
6. Create/submit provider templates from Section 10, obtain provider approval and test actual Persian messages/segments.
7. Verify request lifecycle, status transitions, delivery receipts, duplicate handling, outage/retry, costs, privacy notice and suppression behavior in Staging.
8. Enable customer receipt SMS first; then customer status notices; enable internal alerts only after staff recipients are verified.
9. Monitor delivery and spend before expanding event volume. Keep the provider pause switch and manual admin inbox fallback.

### Current implementation boundary

This PR is documentation-only. It does not create database migrations, Laravel services, queues, provider accounts, sender lines, templates in a live panel, API credentials, frontend controls, production sends, hosting changes or deployment. Issue #42 remains OPEN/BLOCKING until the broader Phase 1 contract, host and security gates are completed. The notification design is now part of the planned Phase 1 product scope and must be included in the eventual executable OpenAPI and test coverage.


## 13. Research references

- European Commission, GDPR principles: https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en
- Regulation (EU) 2016/679, Articles 5–6 (purpose limitation, data minimisation, storage limitation, lawful basis): https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/
- OWASP Session Management Cheat Sheet (session lifecycle logging and secret-safe session correlation): https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- SMS.ir official REST API (preferred first integration target; service templates, send/report endpoints, Sandbox and status codes): https://sms.ir/rest-api/
- Arianet SMS documentation (alternative provider reference only; templates, API scopes and delivery reports): https://docs.ariaservice.net/en/sms/api and https://docs.ariaservice.net/en/panel/sms

These references support general privacy/security and provider-integration design. They do not establish which privacy/telecom law applies to the client's actual operation, select a provider, verify provider availability or pricing, or replace local legal review.


### SMS.ir adapter contract (preferred first target)

- Authentication: send the provider API key only in the X-API-KEY HTTP header over HTTPS. Never place it in a query string, client bundle, browser storage, source control or logs.
- Transactional send: use the provider's service-line template/pattern operation POST /v1/send/verify with the client's approved templateId and allowlisted parameters. The SMS.ir documentation describes this route for service notifications and says it supports delivery to numbers that have blocked promotional messages. Do not substitute generic bulk/marketing send for transactional templates.
- Delivery status: persist the returned provider messageId. Poll GET /v1/send/{messageId} or GET /v1/send/pack/{packId} on a bounded schedule. The report includes provider deliveryState and deliveryDateTime; do not persist or log the full returned messageText/mobile fields.
- Initial deliveryState mapping: 1 = delivered to handset; 2 = not delivered to handset (failed); 3 = processing in telecom (submitted/processing); 4 = not delivered to telecom (failed); 5 = reached telecom (not proof of handset delivery; keep submitted/processing); 6 = provider error (failed); 7 = provider blacklist (suppressed/permanent failure). Preserve unknown raw numeric codes in sanitized metadata and map conservatively.
- Sender line and balance: use GET /v1/line and the provider credit endpoint only for health/status display; never infer that a line is service-enabled solely because it appears in the account.
- Sandbox: create a dedicated Sandbox API key in the provider developer panel and use the same API paths with that key. The provider documents simulated responses without real SMS or credit deduction and notes that Sandbox reports are not persisted. Therefore Sandbox validates request shape and adapter handling only; it does not prove carrier delivery. Before enabling customer sends, perform one explicitly approved low-cost smoke test to a verified administrator-controlled number on the client's production service line.
- Error mapping: classify authentication, inactive key/account, IP restriction, rate limit, invalid line, insufficient balance, invalid destination, missing/unapproved template and line activation errors as permanent/configuration failures; do not retry them automatically. Treat transient server/network errors as retryable only within the configured budget.
- Provider version drift: pin the tested API contract and record date/version evidence. Re-check the official documentation before implementation and whenever provider behavior changes. SMS.ir's documented parameter-value limit is 25 characters; this is why request_reference is encoded as 22 Base58 characters and free-form service labels are not template variables.

Official source: https://sms.ir/rest-api/ (service-line Verify, X-API-KEY, report endpoints, Sandbox, and provider/delivery status codes).


## Worker-core implementation update — 2026-12-29

Draft PR #89 adds a provider-neutral outbox processor and manual Artisan command. It uses bounded batches, MySQL row locking with SKIP LOCKED, five-minute leases, expired-lease recovery, three attempts and 60/300/900-second retry backoff. It requires a registered idempotent provider adapter, verified sandbox/production connection, enabled and approved event rule, approved template/provider-template mapping, and an explicit delivery guard.

The production provider registry is empty. The production delivery guard is fail-closed and denies all sends until consent, privacy/retention and numeric rate-limit controls are approved and implemented. Customer outbox records currently do not contain explicit SMS consent, so they remain ineligible. No real provider adapter, credentials, sender line, scheduler/cron or live send is present. The command is manual only; scheduling remains blocked pending AzarOnline host execution verification.

PR #89 exact-head CI passed on 54139d5ddcaefb43aab944c10605df537f429e2e: PHP 8.4.29 75 tests / 2,313 assertions; MySQL 8.0.46 74 tests / 2,310 assertions; Documentation Integrity PASS. This is worker infrastructure foundation, not provider readiness or release authorization.
