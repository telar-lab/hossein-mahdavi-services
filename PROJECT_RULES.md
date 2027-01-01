# Project Rules

**Version:** 1.1.0  
**Status:** Approved baseline  
**Last reviewed:** 2026-12-25  
**Project:** Hossein Mahdavi Services Platform

## 1. Project principles
- Deliver the agreed Phase 1 scope before expanding into optional future modules.
- Prefer maintainable, secure, accessible, SEO-friendly solutions over shortcuts.
- Keep the architecture extensible, but do not implement out-of-scope future features prematurely.
- Keep business ownership of the domain and business data with the client, subject to the final written agreement.
- Do not place client secrets or sensitive personal data in Git.

## 2. Scope control
Phase 1 is a Persian, RTL, responsive service website with a basic administrator panel and service-request intake.

Included at baseline:
- Public pages: Home, About, Services, Service Detail, Portfolio, Portfolio Detail, Blog, Article Detail, Contact, and Service Request.
- Admin: Login, Dashboard, Requests and Request Detail, Services, Portfolio, Blog, and General Settings.
- Request form: full name, phone, service type, city/area, optional address, description, optional image, and optional preferred contact time.
- Initial request statuses: New, Under Review, Needs Contact, In Progress, Completed, Cancelled.
- Basic technical SEO and production deployment preparation.

Excluded from Phase 1:
- Full CRM, customer accounts, technician dispatch/work orders, accounting, inventory, online store, payment gateway, automated SMS, automatic WhatsApp ingestion, mobile application, AI/advanced automation, ongoing SEO services, and advertising.

Any change to this scope requires an explicit change record with impact on cost, schedule, dependencies, and acceptance criteria.

## 3. Client facts and content integrity
- Business services, brands, service areas, opening hours, contact details, credentials, prices, and portfolio entries must be confirmed by the client.
- Calls and WhatsApp conversations are not automatically captured in Phase 1. Only website-submitted requests are stored by the system.
- Never publish invented reviews, ratings, certifications, client logos, service areas, prices, or claims.
- Unconfirmed content must remain clearly marked as placeholder and must not reach Production.

## 4. Architecture constraints
- Frontend must produce crawlable server-rendered or statically generated HTML for public SEO pages; a client-only SPA is not an acceptable default.
- Approved architecture: Modular Monolith; Next.js App Router + TypeScript with SSR/SSG/ISR; Laravel 13 + PHP 8.4; MySQL 8; REST API under `/api/v1`; Laravel Sanctum.
- Target hosting direction: AzarOnline cPanel. Verify the exact purchased plan's runtime and operational limits before deployment; this is a deployment-readiness gate, not a reason to reopen the approved stack.
- Do not silently substitute another frontend/backend/database/authentication architecture. Any proposed deviation requires a documented ADR and explicit project-owner approval.
- API contracts, database design, authentication, cookies, CORS, and CSRF behavior must implement and remain consistent with the approved architecture.

## 5. Quality gates
- Every change needs acceptance criteria and appropriate tests.
- CI failures block merge and release.
- Tests must never be removed or weakened to make CI green.
- Defects should receive regression tests.
- Staging is required before Production.
- Production deployment requires explicit authorization.
- Record evidence for test runs and deployment outcomes.

## 6. Change management
For every material change, record:
- Context and reason
- Proposed change
- Alternatives considered where relevant
- Scope and affected documents/modules
- Risks and dependencies
- Approval and date
- Migration, test, and rollback implications

## 7. Delivery and commercial baseline
The agreed Phase 1 development amount is 30,000,000 toman. Domain, hosting/server, and third-party service charges are separate. The estimated delivery window is 18–28 working days, dependent on timely client inputs and approvals. The technical warranty is 60 days after handover for defects in agreed and delivered functionality. Any ongoing support or later phase must follow its separate agreed terms. Refer to the signed/final client agreement for binding terms.

## 8. CI execution policy — effective 2026-12-25

- All engineering workflows for this repository must run on GitHub-hosted standard runners, using `ubuntu-24.04` for the current project workflows.
- `self-hosted`, custom runner labels, Mac, MSI, UTM, WSL, local databases/services and external CI providers are prohibited for authoritative checks.
- GitHub Actions exact-head results are authoritative. Local checks are optional convenience only.
- Preserve workflow permissions, action pins, dependency audits, test assertions, browser matrices and artifacts. Never weaken or skip checks to accommodate runner selection.
- This policy applies to Docs, Web, Browser, Backend, API, Database, Security and approved deployment automation. Use GitHub Actions service containers for ephemeral DB/service dependencies.
- Repository visibility must not be changed automatically to alter runner eligibility. Any exception requires a separately approved security decision.
- The current hosted-only implementation is present in the PR #63 → #77 → #79 integration ancestry and must be validated on the exact final head before merge.


## 9. Dama Gostar business-domain boundary — 2026-12-25

The public identity and content scope must follow the Dama Gostar client content baseline, not other projects in the organization.

- **Core:** building mechanical services, especially cooling/air-conditioning and heating systems/packages; recorded work examples include installation, commissioning, servicing, maintenance, troubleshooting and repair. The exact public service catalogue remains subject to client confirmation.
- **Adjacent educational subjects:** ventilation/indoor-air quality, HVAC filters, airflow/thermal comfort, preventive maintenance and general building energy-use schedules. These topics do not automatically establish a commercial service offer.
- **Unconfirmed candidate scope:** plumbing and building installations from the original client introduction; do not activate public service claims until exact work and limits are confirmed.
- **Explicit separation:** elevators/escalators/vertical transportation belong to the separate Sania Elevator project. They must not be imported into Dama Gostar. Industrial/process HVAC, factories and unsupported industrial-scale contracting are outside the current Dama Gostar baseline.

For any content/service/SEO change, read the current Content Baseline, Editorial Governance v1.0.0, Article Review Register and Content & SEO Playbook. All eight current educational articles are L2 / Pending Technical Review; Articles 03 and 07 require heightened safety-language review. CI does not equal technical or publication approval.

The received service-area list is not yet approved for public display. Do not invent coverage, exact radius, dispatch time, licenses, credentials, years of experience, case studies, authorized brands, warranties, prices or performance outcomes.


## 10. Execution and release authorization protocol — effective 2027-01-01

The project owner has delegated ordinary engineering and delivery execution to the technical agent whenever the action is judged correct, tested, secure, structured and compliant with the company Engineering System and applicable Skills. This standing authorization covers issue/branch/PR work, non-Production branch updates and merges, GitHub-hosted CI, Preview builds, documentation/Notion synchronization, and Staging preparation/deployment/validation once the relevant prerequisites are satisfied.

**Explicit owner approval is reserved for the Production release gate.** No merge into the Production branch, Production deployment/promotion, Production alias/domain/DNS cutover, production data migration, provider activation or other irreversible Production operation may occur until Staging validation, defect closure, independent review and final product acceptance are complete and the owner explicitly approves the exact release candidate and action.

Execution sequence:
1. Issue-first planning and baseline reconciliation.
2. Feature/fix branch and PR; exact-head GitHub-hosted CI and regression.
3. Review and merge into a non-Production integration branch only when dependency order and all applicable checks pass.
4. Deploy the approved candidate to isolated Staging after privacy/security/runtime prerequisites are closed.
5. Run behavioral regression with synthetic data, accessibility/SEO/security checks, backup/restore and rollback verification; record exact SHA and evidence.
6. Complete independent review and final product/client acceptance.
7. Present the exact Production SHA, target, migration/deployment plan, rollback and evidence to the owner for explicit Production approval.
8. Only after that approval may the Production branch be updated and Production published.

GitHub Actions must remain on GitHub-hosted runners. Local checks may assist debugging but never substitute for exact-head CI. Regression has three separate, non-substitutable gates: local/source tests where useful, GitHub Actions on the exact final SHA, and behavioral acceptance on the released Staging SHA. Any new commit invalidates the prior exact-head CI claim.

Preview and Staging are not Production. They may be used under this authorization but must not expose unapproved public content, public customer intake, private media, real customer data, or live provider actions. Use synthetic data and fail-closed feature flags. Do not invent client facts or activate external services.

All material work must update the repository's relevant status/handoff, Issue/PR evidence, Sprint/regression baseline, Event Log, Control Register, Dependencies, changelog/AI context where applicable, and Notion project page in the same delivery cycle. Documentation drift is an engineering defect. Preserve historical records and append superseding checkpoints rather than silently rewriting evidence.

The earlier 2026-12-26 exact-SHA approval requirement for each pre-Production branch push/Preview is superseded by this owner authorization. Production approval remains explicit and separate. See `docs/engineering/VERCEL-DEPLOYMENT-APPROVAL-POLICY.md`.
