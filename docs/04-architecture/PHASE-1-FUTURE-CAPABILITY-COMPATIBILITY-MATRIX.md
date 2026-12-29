# Phase 1 Module-to-Future-Capability Compatibility Review

**Version:** 0.1.0  
**Status:** Architecture review baseline; proposals and constraints, not implementation authorization  
**Date:** 2026-12-14  
**Related:** `ARCHITECTURE-EVOLUTION-AND-FUTURE-PHASE-READINESS.md`, ADR-0001, Database Design, PRD, API Operation Inventory.

## 1. Purpose

This review translates the owner's future-phase requirement into concrete Phase 1 design checks. It uses only future concepts already named in the current Database Design and project scope. It does not claim that every concept is a committed roadmap phase or authorize its implementation.

## 2. Compatibility matrix

| Phase 1 bounded area | Existing Phase 1 responsibility | Already-documented future pressure | Required Phase 1 design constraint | Do not implement now |
|---|---|---|---|---|
| Identity / access | One administrator, secure session and authorization | Customer accounts, technicians, additional staff/roles | Centralize authentication and authorization policy; do not scatter single-user ID checks; keep actor identity and audit attribution explicit | Customer/technician portals, RBAC product UI, multi-tenant identity |
| Service catalogue | Public services and required service selection on requests | Work orders, equipment/service history, scheduling | Stable service IDs; archive/deactivate without breaking historical request references; isolate catalogue rules from request workflow | Dispatch, scheduling, equipment registry |
| Service requests | Public intake, status lifecycle, private attachments | CRM/customer history, appointments, work orders, notifications | Keep request lifecycle and history distinct; preserve immutable events and stable references; do not treat a request as a work order | Full CRM, appointment scheduler, technician assignment, automated messaging |
| Portfolio | Approved public project records and images | Work-order completion evidence and service history may later provide source material | Keep public portfolio publication separate from operational records; use explicit approved links, never fabricate work records | Work-order system or automatic portfolio publishing |
| Articles | Public editorial content | Notifications/content automation may later consume published events | Keep editorial publishing separate from request/customer data; stable publication events only when a real consumer exists | AI content automation or notification pipeline |
| Media/private attachments | Public approved content media and private request attachments | Work orders, invoices and other future records may attach files | Separate public/private visibility; authorization by owning record; media identity distinct from each attachment relation; safe retention and no cascade purge | General document-management product or speculative media library |
| Business settings | Verified public contact/hours/address visibility | Integrations, multiple service locations, future operational settings | Typed allowlisted public settings; keep private operational configuration separate from public response; avoid one opaque unvalidated JSON settings blob | Multi-location management unless commissioned |
| Audit/history | Request status history and security/operational logs | Financial transactions, work-order events, inventory movements | Append-only business history where traceability matters; actor/time/source explicit; do not reuse request status history as a generic event bus | Generic event platform or broker |
| API / integration boundary | Versioned REST API for Phase 1 | SMS/WhatsApp/payment/maps/analytics or other providers | Stable DTOs and API versioning; provider-neutral application operations; idempotency at external side-effect boundaries when introduced | Provider SDK coupling in core domain; integrations before scope/credentials |
| Data / reporting | Request/admin list and dashboard aggregates | Accounting, invoices/payments, inventory, expenses, analytics | Keep operational records queryable with explicit relations and timestamps; avoid denormalizing authoritative business facts into dashboard-only blobs | Accounting/stock/finance schema in Phase 1 |

## 3. Cross-cutting decisions to preserve now

1. **Request is not customer, work order, appointment or invoice.** It may later be linked to one or more downstream records, but do not collapse these concepts into one overloaded table.
2. **Service catalogue is not a service execution record.** A service definition can be archived while historical service requests and future work records retain their references and display snapshots as needed.
3. **Media file is not an attachment.** A stored file and its relationship to a request/project/article/work order have different lifecycles and authorization.
4. **Status history is not a generic event bus.** Keep immutable request history for audit. Introduce integration/outbox records only when a commissioned workflow requires reliable asynchronous side effects.
5. **Public content is not operational truth.** Portfolio/editorial content must not be automatically inferred from customer or work-order records without an approved publication workflow.
6. **Public settings are not all settings.** Maintain strict public field allowlists and isolate secrets, internal operational configuration and private contact data.
7. **One administrator today does not mean authorization is hardcoded forever.** Keep a single-admin Phase 1 experience while centralizing policy checks.
8. **A modular monolith is the current scaling path.** Extract a service only when measured scale, team ownership, isolation or operational constraints justify the additional distributed-systems cost.

## 4. Architecture review questions required in PRs

For every material Phase 1 PR touching domain/data/API/auth/media:
- Which bounded area owns the change?
- Does the change preserve the distinction between request, customer, appointment, work order, invoice/payment and inventory concepts?
- Does it preserve historical references and avoid destructive cascade?
- Does it introduce an undocumented coupling to a provider, frontend route or database row shape?
- Can a later approved capability be added additively?
- What migration/backfill/rollback and API compatibility evidence exists?
- What tests prove current Phase 1 behavior remains correct?
- Which later capability is intentionally deferred and why?

## 5. Current review outcome

- Architecture compatibility review document created: Yes.
- Existing code audited against every row: Not yet; source-level architecture conformance remains to be demonstrated.
- Database schema modified: No.
- Future modules implemented: No.
- OpenAPI frozen: No.
- Automated tests executed: No.
- This document does not override ADR-0001 or authorize later-phase scope.
