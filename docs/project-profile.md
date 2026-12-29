# Project Engineering Profile — Dama Gostar Service Platform

Project ID: HM-SERVICE-001
Profile version: 1.0.0
Prepared: 2026-12-12
Audit outcome: PARTIAL — initial adoption baseline; project execution evidence remains incomplete.
Repository: https://github.com/telar-lab/hossein-mahdavi-services
Default branch: main
Main SHA at assessment: 1220bf834439c275330ee4f72526fd88bbd9048a
Central standard: Telar Otragh Lab Engineering System v1.0.0 — Approved baseline, untagged.
Immutable central baseline: 66d6cc02784a8145c165dcae26908dd74da2dedc
Central main observed: 0fa89419c6a5965b3920a72350006d34ce23c131 (current main at assessment; not a substitute for the immutable baseline).

## 1. Identity and authority

| Role / fact | Current record | Confidence / action |
|---|---|---|
| Product / project | Dama Gostar Service Platform | Verified in repository |
| Client / business context | Hossein Mahdavi Services Platform | Project identity in repository; legal entity and contract authority must be verified against signed agreement |
| Business-content source | Amirhossein Mahdavi | Recorded in Project Status; does not by itself establish client approval authority |
| Delivery organization | Telar Otragh Lab | Verified in repository |
| Company Engineering System Owner | Mohammad Goli Talari | Central governance record |
| Project Product Owner / day-to-day approver | UNKNOWN / verify in project agreement | Do not infer from GitHub admin access |
| Client acceptance / publication authority | UNKNOWN / verify in signed agreement | Required before customer-facing acceptance or publication |
| Technical Owner / release operator | Project-specific assignment pending confirmation | Do not infer from team-wide role descriptions |
| Data Owner / custodian | Client ownership is the documented principle; exact contractual allocation pending | Verify agreement and data-processing responsibilities |
| Support / incident contact | UNKNOWN | Must be named before operation |

## 2. Product, users and scope

Outcome: Persian, RTL, responsive service website with a basic single-administrator panel for service-request intake and public content management.

User roles: public visitor/requester; one administrator. No public customer account or multi-tenant model.

Critical journeys:
1. Visitor discovers a service and reads accurate service information.
2. Visitor submits a service request with required name, phone, service, city and area; optional address, description, image and preferred contact time remain optional.
3. Administrator securely accesses the panel, reviews a request and updates its status under approved transition rules.
4. Administrator manages approved public service, portfolio, blog and general-settings content.

Phase 1 includes Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, Service Request; admin Login, Dashboard, Requests/Details, Services, Portfolio, Blog and General Settings; server-validated request intake, content management, technical SEO, responsive implementation and a separately authorized Production release.

Explicit exclusions: full CRM, customer accounts, technician dispatch/work orders, scheduling, accounting, inventory, ecommerce, payments, automated SMS, automatic WhatsApp ingestion, mobile app, AI/advanced automation, ongoing SEO services and advertising.

The signed/final agreement takes precedence over repository summaries. Scope changes require a change record with cost, schedule, dependency and acceptance impact.

## 3. Capability tailoring and risk

Applicable profiles: Corporate / content website; public service-request intake; internal admin operations; admin shared content-media upload/gallery (planned). Customer request-image uploads and request-attachment delivery are excluded from Phase 1.

Not applicable in Phase 1: ecommerce/payment, SaaS/multi-tenant, AI agent autonomy, accounting/inventory, automated customer messaging.

Project baseline risk: R2 because the intended system handles personal contact/request data and includes administrator authentication, authorization and private request access. This is a planning baseline, not a claim that those controls are implemented.

Change risk is assessed per change: isolated presentation-only changes may be R1; API/database/auth/privacy/upload changes are at least R2; actual Production release, destructive data operations, access/secret changes or external customer messaging are R3.

R3 operations require exact human authorization for action, target, environment, SHA, timing, operator and recovery plan.

## 4. Architecture and implementation state

Approved architecture recorded in ADR-0001, merged through PR #37:
- Modular Monolith.
- Frontend: Next.js App Router + TypeScript with SSR/SSG/ISR.
- Backend: Laravel 13 + PHP 8.4.
- Database: MySQL 8.
- REST JSON API under /api/v1.
- Laravel Sanctum SPA/session authentication.
- Target hosting direction: AzarOnline cPanel.

Architecture approval does not prove that the purchased hosting plan supports the required Node/PHP runtime, extensions, process model, workers, storage, database version or deployment topology. Exact hosting plan evidence is not yet available; this is a deployment gate, not permission to silently replace the approved stack.

Repository implementation state at assessment:
- main contains project documentation and the approved ADR/documentation-quality workflow; it does not yet contain the frontend application.
- PR #45 (feat/44-phase1-application-foundation) contains the initial Next.js frontend foundation, is Draft/open/unmerged, and has exact-head Web Quality run #48950483920 successful on 4676b33f0aabbeacb82118ca68beee6a45ae6b87.
- PR #45 has no package-lock.json at that exact head. Its workflow currently uses npm install; deterministic dependency installation remains a corrective action.
- No Laravel application, migrations, live API, admin authentication, Staging environment or Production deployment is evidenced on main.
- Browser/responsive/keyboard/screen-reader/visual QA has not been evidenced.

## 5. Data, security and privacy

Known planned request data: full name, phone, service, city, area; optional address, description and preferred contact time. Customer request-image uploads and request-attachment delivery are excluded from Phase 1; no request attachment schema, API, storage or UI is permitted. Admin account/session data will also be processed. Treat request records and attachments as confidential personal data; do not copy real customer records into Git, test fixtures or central governance records.

Data Owner: client/business owner, subject to signed agreement.
Data custodian/processor responsibilities: confirm in agreement before live collection.
Retention, deletion, anonymization, export, backup retention and incident-notification responsibilities: PENDING OWNER/CONTRACT DECISION.
Admin auth, session topology, CSRF/CORS, cookies, rate limits, admin content-media upload constraints, private storage and recovery: design/contract work remains open under Issue #42. Customer request attachment authorization is not applicable because request attachments are excluded.
Secrets must remain in approved secret-management locations; record references and owners only, never values.
No production personal data or secrets were inspected during this baseline audit.

## 6. Environments, quality and operations

| Area | Verified state |
|---|---|
| Local frontend source | Exists on PR #45 only; not merged to main |
| Documentation CI | Active on main after PR #37; exact-head run #48833900582 passed; post-merge run #48964568665 passed |
| Frontend CI | Web Quality workflow and source-level tests exist on PR #45; exact-head run #48950483920 passed |
| Backend / database CI | Not present / not assessed because application source is not on main |
| GitHub main protection | protected=false; manual branch/PR/review/CI procedure only, not platform enforcement |
| Staging | Not evidenced |
| Production | Not evidenced; no Production authorization granted |
| Hosting plan / runtime | AzarOnline cPanel target direction; purchased plan and capabilities unverified |
| Domain / DNS / SSL | Ownership and operational configuration unverified |
| Monitoring / backups / restore | Not evidenced |
| Support / incident response | Named owner and runbook pending |

## 7. Central Engineering System adoption

Central source: https://github.com/telar-lab/engineering-system
Adopted policy baseline: v1.0.0, immutable SHA 66d6cc02784a8145c165dcae26908dd74da2dedc, labelled Approved baseline — untagged (no GitHub tag/release object was published at assessment).
Current central main is recorded separately for navigation and change awareness; project conformance is pinned to the immutable approved baseline.
Project-local tailoring is recorded in this profile and the control register.
No central policy exception is requested by this profile.
Adoption outcome: PARTIAL. The profile, control register, dependency register, event log and handoff are being introduced; controls remain unverified where current technical evidence is absent.

## 8. Review

Adoption owner: Company Engineering System Owner, with project-specific authority to be verified.
Last assessed: 2026-12-12.
Next review: after PR #43 / Issue #42 contract decisions, PR #38 / Issue #35 UX audit, PR #45 frontend foundation updates, and confirmation of client/technical authority and hosting facts.
This profile is not a client acceptance record, production readiness declaration or legal opinion.


## Mandatory future-phase readiness principle — 2026-12-14

- Added `docs/04-architecture/ARCHITECTURE-EVOLUTION-AND-FUTURE-PHASE-READINESS.md` (commit `bc9d955105d245f88ef69938469ac504d57e024a`).
- This makes explicit that Phase 1 must be useful independently while preserving a safe additive evolution path for later approved phases already documented in project roadmap/reports. Avoid future core rewrites, destructive data migrations, duplicated business rules and unstable interfaces.
- It does **not** authorize speculative modules/tables/screens, microservices, queues, integrations or future workflows. It requires modular-monolith boundaries, stable/versioned contracts, data/history preservation, migration compatibility, centralized authorization, provider adapters when needed, and an evolution checklist for every material Phase 1 design.
- Database Design principles now explicitly require future-phase-safe schema evolution (commit `f8781fa0be98032e1fead8346fd52b29e33906b0`).
- This is a design standard, not evidence that the current application already conforms. Backend implementation remains blocked by contract, hosting, security/privacy, G4 and CI evidence gates.


## Current implementation evidence — 2026-12-29

The initial 2026-12-12 repository snapshot above is historical. Current candidate branches now include:
- Public Next.js website PR #79.
- API contract PR #85 and Laravel 13/PHP 8.4/MySQL backend PR #86.
- Admin console PR #87.
- Public CMS reads PR #88; a later exact-head update also connects public business settings to the server-rendered global shell and contact surfaces.
- Provider-neutral notification worker and committed Composer lock PR #89.

PR #89 exact code head 20e08015607983848b5b1ce8e81720083832a52a passed PHP 8.4.29 and MySQL 8.0.34 with 77 tests / 2,324 assertions each; Composer audits reported no advisories. Documentation Integrity passed on docs-only head 249b948c45f3b4c0b8eff0b97bc837a0339bbab0. All listed PRs remain Draft/open/unmerged.

The worker has no real provider adapter; the production registry is empty and default delivery guard denies all sends. Customer request intake and public CMS are default-off. Customer request attachments remain excluded. Admin content-media is not implemented. Host SSR, cron, private storage, restore and Dama/Otragh isolation remain unverified. Legal basis, consent, retention, deletion, field encryption, numeric abuse limits, Staging, manual G4 and client acceptance remain open.

See the dated Project Status, Current Handoff and docs/10-roadmap/PHASE-1-REMAINING-SPRINTS-AND-ACCEPTANCE-2026-12-29.md for current tasks. No merge or deployment is claimed.
