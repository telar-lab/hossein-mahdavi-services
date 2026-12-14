# Project Engineering Profile — Dama Gostar Service Platform

Project ID: HM-SERVICE-001
Profile version: 1.0.0
Prepared: 2026-12-12
Audit outcome: PARTIAL — initial adoption baseline; project execution evidence remains incomplete.
Repository: https://github.com/telar-lab/hossein-mahdavi-services
Default branch: main
Main SHA at assessment: 33907cfbfaf1c43c4113af0ccab1c00b4fbdd73a
Central standard: Telar Otragh Lab Engineering System v1.0.0 — Approved baseline, untagged.
Immutable central baseline: 66d6cc02784a8145c165dcae26908dd74da2dedc
Central main observed: df110635a40baf91b601a75497623dbf42658a27 (live main at this audit; not a substitute for the immutable approved baseline).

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

Applicable profiles: Corporate / content website; public lead and service-request intake; internal admin operations; file upload/private attachment handling (planned).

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

Repository implementation state at assessment (2026-12-14; detailed source-read evidence in docs/engineering/MAINLINE-DRIFT-RECONCILIATION-2026-12-14.md):
- main contains only a partial source footprint: `src/app/about/page.tsx` and `tests/editorial-activity-layout.test.mjs`; it has no `package.json`, lockfile, Web Quality workflow or Browser Quality workflow. The only workflow on main is Documentation Quality.
- Two commits after the prior main baseline (`50bdc5b8f4caa60432bccdc61e6dcfa48443a0fc` and `33907cfbfaf1c43c4113af0ccab1c00b4fbdd73a`) have no associated PRs in GitHub's commit-to-PR endpoint. Their origin/approval is UNKNOWN; record as unlinked mainline commits and a process deviation pending attribution.
- PR #45 remains Draft/open at head `863a42e79ab88b879759bb9e8ba09314cf3de989`; its branch contains the Next.js foundation, package.json, package-lock.json, Web/Browser workflows and tests. Its base SHA is `7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe`; current main has two commits absent from it and GitHub reports `mergeable_state=dirty` / `mergeable=false`.
- Older full green evidence exists at code-bearing SHA `165ab6fac15ebd5feba79cf639ab4e4e04f69d5e`, but it does not apply to the current PR #45 head. Current-head Web/Docs/Browser jobs fail before exposing steps/logs; exact-head verification is NOT VERIFIED.
- PR #48 is Draft/open, stacked on PR #45, and contains material Art Direction v2 UI changes and provisional local Skills. G4 design handoff remains BLOCKED; the code is not accepted for merge or further material UI expansion.
- PR #43 is Draft/open and documentation-only. Its reconciled DB/API contract updates are branch-only, not on main. Exact-head Documentation Quality run #430 failed before steps/logs.
- No Laravel application, migrations, live API, admin authentication, request persistence, Staging evidence or authorized Production release is established on main.

## 5. Data, security and privacy

Known planned request data: full name, phone, service, city, area; optional address, description, image and preferred contact time. Admin account/session data will also be processed. Treat request records and attachments as confidential personal data; do not copy real customer records into Git, test fixtures or central governance records.

Data Owner: client/business owner, subject to signed agreement.
Data custodian/processor responsibilities: confirm in agreement before live collection.
Retention, deletion, anonymization, export, backup retention and incident-notification responsibilities: PENDING OWNER/CONTRACT DECISION.
Admin auth, session topology, CSRF/CORS, cookies, rate limits, upload constraints, private attachment authorization and recovery: design/contract work remains open under Issue #42 / PR #43.
Secrets must remain in approved secret-management locations; record references and owners only, never values.
No production personal data or secrets were inspected during this baseline audit.

## 6. Environments, quality and operations

| Area | Verified state |
|---|---|
| Local frontend source | Exists on PR #45 only; not merged to main |
| Documentation CI | Active on main; historical PR #37 and post-merge runs passed; current main run #321 failed before steps/logs, so current-head execution is NOT VERIFIED |
| Frontend CI | Web/Browser workflows and tests exist on unmerged PR #45/#48 only; historical code SHA 165ab passed, current PR heads fail before steps/logs; NOT VERIFIED |
| Backend / database CI | Not present; backend, DB, API, migrations and auth are not implemented |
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
Last assessed: 2026-12-14.
Next review: after PR #43 / Issue #42 contract decisions, PR #38 / Issue #35 UX audit, PR #45 frontend foundation updates, and confirmation of client/technical authority and hosting facts.
This profile is not a client acceptance record, production readiness declaration or legal opinion.


## Exact PR head refresh — 2026-12-14

- PR #43 current head `e0b23dd10da22f4240fff8b0b7c0452b61a9629e`; Documentation Quality #442 (`49278799637`) failed before steps/logs.
- PR #48 current head `0dca3a9afca2f63cd82a3421927f4064d4052faf`; latest workflow lookup returned no runs yet; previous Web #383 (`49278666744`), Docs #438 (`49278666835`) and Browser #297 (`49278666914`) failed before steps/logs.
- PR #49 current head `15a1d03e269933c7dd20fff884972a81abb3470e`; Docs #434 (`49278036296`) failed before steps/logs.
- All job metadata has `steps=null`, `logs_url=null`; no validator/test/build/browser execution is evidenced. Exact-head status remains NOT VERIFIED.


## Client decision pack — latest PR #43 state

The unsent decision request `docs/04-architecture/PHASE-1-CLIENT-DECISION-REQUEST-2026-12-14.md` is present on PR #43 current head `7b647760036b46856249d899ab993f0393595db9`. It is not sent or approved. Docs #449 (`49279275542`) failed before steps/logs; no validator execution is evidenced.
