# Project Engineering Profile — Dama Gostar Service Platform

Project ID: HM-SERVICE-001
Profile version: 1.2.0
Prepared: 2026-12-12
Audit outcome: PARTIAL — initial adoption baseline; project execution evidence remains incomplete.
Repository: https://github.com/telar-lab/hossein-mahdavi-services
Default branch: main
Main SHA at initial assessment: 1220bf834439c275330ee4f72526fd88bbd9048a
Current main SHA verified as PR #45 base: 7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe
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

Repository implementation state — latest verified PR head (2026-12-12):
- main remains documentation-first and contains the approved ADR/documentation-quality workflow; the frontend application is still unmerged.
- PR #45 (feat/44-phase1-application-foundation) remains Draft/open/unmerged. Latest code-bearing head with all application checks green: 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e; docs-only record commits now extend the PR branch after the validated code-bearing SHA; last observed runner-failure snapshot 69a95392e4fd07682d9f1ea4fb06a7ff6999724a; subsequent branch commits are documentation-only and the current PR head is authoritative on PR #45; base/main: 7a9251fce64948454b7a66eb9c5fb9ce48b5b3fe.
- The frontend foundation includes Next.js App Router + TypeScript, Persian RTL public shell, responsive navigation, shared content/contact config, contact-first CTAs, licensed self-hosted Vazirmatn, HTTPS canonical-origin validation, approval-aware robots/sitemap gates, and baseline security headers.
- Detailed About copy and service catalogue are intentionally withheld pending client approval. Service-detail slugs are not publicly routable (404); no invented portfolio/blog items are shown; request submission remains inactive.
- package-lock.json is committed and Web Quality uses npm ci. On the last validated code-bearing PR head: Web Quality run #129 passed (25 source tests, ESLint, TypeScript, Production Build, npm audit --audit-level=high; zero vulnerabilities); Documentation Quality run #153 passed; Browser Quality run #43 passed (20 passed, 4 intentional skips). The skipped cases are Chromium-only axe/screenshots under Firefox and WebKit projects.
- Chromium axe checks now fail on any WCAG-tagged violation and passed on all public routes. Browser tests also cover route rendering, responsive overflow, mobile keyboard navigation, actual HTTP security headers, canonical/robots/sitemap behavior, and the 404 behavior of unapproved service slugs.
- Browser evidence artifact: dama-gostar-browser-evidence, artifact ID 16630760872, 18 screenshots across six public routes and three viewport classes; expires 2026-12-26 17:52 UTC. A sample of the latest desktop/mobile screenshots was manually inspected; full UX sign-off is not complete.
- The Browser Quality workflow installs @playwright/test and @axe-core/playwright temporarily without pinned versions or a lockfile entry. Track as a reproducibility follow-up; do not describe the browser-test toolchain as fully locked.
- No Laravel application, migrations, live API, admin authentication, Staging environment or Production deployment is evidenced on main.
- Docs-only follow-up commit c4746d92a7829f150599ee5e7db0aed2fc15d648 triggered new workflow attempts (#136/#50/#160), which reported failure before any job steps and exposed no logs; cause is unknown. Do not treat these as application-test failures, but do not claim current-head documentation CI is green until a real job executes.
- A Vercel bot comment on PR #45 references a Ready deployment from a project named hossein-mahdavi-services-tests, but the connected Vercel account currently lists no project linked to this repository/commit and cannot resolve that deployment. Treat the Preview association as unverified until team/project/Git source and exact SHA are confirmed.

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
| Documentation CI | Active on main after PR #37; exact-head run #48833900582 passed; post-merge run #48964568665 passed |
| Frontend CI | Web Quality #129, Documentation Quality #153, and Browser Quality #43 passed on exact PR head 165ab6fac15ebd5feba79cf639ab4e4e04f69d5e; not yet on main |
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
Next review: after PR #45 independent review and manual UX sign-off, PR #43 / Issue #42 contract decisions, PR #38 / Issue #35 design audit, and confirmation of client/technical authority and hosting facts.
This profile is not a client acceptance record, production readiness declaration or legal opinion.
