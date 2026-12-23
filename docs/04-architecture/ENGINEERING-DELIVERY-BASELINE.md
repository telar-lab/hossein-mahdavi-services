# Engineering Delivery Baseline

**Project:** HM-SERVICE-001  
**Project ID:** HM-SERVICE-001  
**Owner / client:** Hossein Mahdavi  
**Delivery team:** Telar Otragh Lab  
**Version:** 1.0.0  
**Status:** Operating baseline proposal; implementation gates pending

## 1. Purpose and operating model

This document defines how the project is to be led and delivered from discovery through Production. It establishes responsibilities and quality gates for product management, technical leadership, UI/UX, frontend, backend, QA, CI, DevOps, security, and release management.

The repository currently contains documentation only. This document is a delivery plan, not evidence that an application, pipeline, environment, monitoring system, or test suite already exists.

## 2. Delivery roles and decision rights

Roles describe responsibilities, not claims that separate employees have been assigned.

| Role | Primary responsibility | Required outputs |
|---|---|---|
| Product / Project Lead | Scope, sequencing, requirements, client dependencies, acceptance | PRD, backlog, decisions, status, acceptance record |
| Technical Lead / Architect | Architecture, technical decisions, code quality, integration, risk | ADRs, architecture, reviews, dependency/security decisions |
| UI/UX Designer | User journeys, responsive visual system, accessible interaction | Page specs, component specs, states, design QA |
| Frontend Engineer | Public and admin UI, rendering, forms, accessibility, API integration | Components, pages, frontend tests, performance evidence |
| Backend Engineer | API, domain rules, persistence, auth, uploads, validation | Migrations, endpoints, policies, backend tests |
| QA Engineer | Test strategy, test cases, regression, exploratory and acceptance testing | Test plans, defect reports, test evidence, release recommendation |
| DevOps / Platform Engineer | Environments, CI/CD, secrets, backups, monitoring, rollback | Workflow configs, environment runbooks, deployment/restore evidence |
| Security Reviewer | Threat review, auth/access, data protection, upload and dependency risks | Security checklist, findings, remediation evidence |
| Client / Product Owner | Business facts, content, scope decisions, acceptance, Production authorization | Approved content/assets, written decisions, acceptance and release approval |

One person may perform multiple roles in this project, but every responsibility and approval gate must remain explicit. The assistant may act as planning/technical-lead support and produce repository changes, but cannot independently verify a remote host, execute tests on an unavailable runtime, grant client approvals, or authorize Production.

## 3. Work item lifecycle

1. Discover the requirement and its source.
2. Create/update an Issue with scope, non-goals, dependencies, risks, acceptance criteria, and test plan.
3. Resolve material product, architecture, data, API, privacy, and hosting decisions.
4. Update specifications before implementation when behavior or contracts change.
5. Implement a small, coherent change on an isolated branch.
6. Add automated tests and regression coverage.
7. Run local checks and CI on the exact commit; inspect outputs.
8. Review diff for correctness, security, accessibility, performance, and scope.
9. Open/update PR with evidence, documentation, test commands/results, and rollback impact.
10. Merge only when required checks pass and review is complete.
11. Deploy to Staging and run smoke/acceptance checks.
12. Obtain explicit Production authorization, deploy, verify, monitor, and retain rollback evidence.
13. Update project status, release notes, and document register.

No stage may be silently skipped. A work item is not Done because code was written or a PR was opened.

## 4. Branch and review policy

- `main` is the integration/release branch.
- Use `feature/<issue>-<slug>`, `fix/<issue>-<slug>`, `docs/<issue>-<slug>`, and `chore/<issue>-<slug>`.
- No direct development commits to `main`.
- Every material change uses an Issue and PR.
- Keep PRs small enough to review; split unrelated concerns.
- Review changed files, dependency changes, migrations, permissions, error handling, accessibility, and documentation.
- Never merge with unexplained failing or missing required checks.
- Enable branch protection and required status checks once repository settings and team access are verified. Until then, `main` must not be described as protected or CI as merge-blocking.

## 5. Architecture decision gates

Before application scaffolding:
- Verify the actual hosting plan and control panel: PHP/runtime versions, MySQL version, Node support, SSH, Composer, process model, cron, rewrite rules, persistent storage, SSL, resource limits, outbound networking, backup/restore, and deployment mechanism.
- Decide whether frontend and backend are deployed together or separately.
- Select an SEO-capable rendering model for public pages.
- Finalize API origin, cookie domain, Sanctum stateful domains, CORS, CSRF, session, and authentication behavior.
- Finalize upload storage, private request attachments, retention/deletion, and authorization.
- Reconcile Database Design, API Contract, Authentication & Security, and frontend route behavior.
- Record consequential choices as Architecture Decision Records (ADRs), including alternatives and trade-offs.

The approved architecture is Next.js App Router + TypeScript (SSR/SSG/ISR), Laravel 13 + PHP 8.4, MySQL 8, REST `/api/v1`, Sanctum, and Modular Monolith. AzarOnline cPanel is the target hosting direction. Verify exact plan/runtime constraints for deployment configuration; do not reopen stack selection without an approved ADR.

## 6. CI baseline

No CI workflow is currently verified. When application code and manifests exist, establish CI before feature implementation grows.

Minimum pull-request pipeline, adjusted to the verified stack:
1. Checkout and deterministic runtime setup.
2. Dependency installation using the committed lockfile.
3. Formatting/lint checks.
4. Static analysis and type checking where applicable.
5. Unit tests.
6. Backend integration tests with an isolated test database/services.
7. Frontend component/build checks.
8. Security/dependency audit with reviewed, actionable policy.
9. Production build.
10. Optional accessibility/SEO smoke checks for critical routes.

Rules:
- Pin supported runtime/tool versions and cache only safe reproducible dependencies.
- Use least-privilege workflow permissions.
- Never put secrets in workflow YAML, logs, fixtures, or artifacts.
- CI must run against the exact PR head SHA.
- Failed required checks block merge; do not skip, mute, delete, or weaken tests to obtain a green result.
- Re-run after the final change and inspect the new run.
- Publish artifacts only when useful; avoid uploading secrets or private user data.

## 7. Testing and quality control

Required layers as applicable:
- Unit tests for domain rules, validation, status transitions, formatting, and utilities.
- Integration tests for API/database persistence, authorization, file handling, and contract behavior.
- End-to-end tests for visitor request submission and administrator workflows.
- Accessibility tests for keyboard, focus, labels, errors, semantics, contrast, RTL, zoom/reflow, and reduced motion.
- SEO/rendering tests for crawlable HTML, metadata, canonical, sitemap, robots, and structured data.
- Security tests for authentication, authorization, CSRF/CORS, rate limits, uploads, input handling, and information leakage.
- Manual responsive QA across narrow mobile, tablet, desktop, and wide viewports.
- Browser QA for the agreed support matrix.

Every defect should have reproducible steps and a regression test where practical. QA must distinguish automated results, manual observations, blocked checks, and untested areas. A green build does not replace exploratory testing or client acceptance.

## 8. Design and frontend quality gates

- Mobile-first, Persian RTL, logical CSS properties, and correct mixed-direction text.
- Shared semantic tokens and reusable components; no scattered one-off styles.
- Responsive layouts tested at content-driven widths, not just device presets.
- Consistent loading, empty, error, success, disabled, focus, and destructive-action states.
- Accessible names, keyboard support, visible focus, adequate touch targets, and reduced-motion behavior.
- Real client content/assets only; placeholders must never reach Production.
- Optimized images, reserved aspect ratios, lazy loading below the fold, and no avoidable layout shifts.
- Public pages must render crawlable content; admin routes must remain private and noindex.

## 9. Backend, data, and security gates

- Server-side validation is authoritative.
- Authorization is enforced on every private operation and object access.
- Admin authentication, session, CSRF, cookie, CORS, and rate-limit behavior must match the final deployment topology.
- Request data is minimized and access-controlled; do not expose private details through public identifiers or logs.
- Uploaded files are untrusted: validate extension, MIME/content, size, storage location, and access policy; use generated names and safe processing.
- Use parameterized ORM/query APIs; escape output and sanitize rich text.
- Migrations must be reviewed, reversible where practical, and tested against representative data.
- Define data retention, deletion, backup, restore, and incident handling before Production.
- Secrets are stored only in the selected environment secret store.

## 10. DevOps and release environments

Target lifecycle:
- Local development
- Pull request CI
- Staging
- Client acceptance
- Production
- Post-release monitoring

Staging should mirror Production topology and relevant runtime versions as closely as practical, without copying live personal data unnecessarily.

Each deployment must have:
- Known commit SHA and artifact/build identity.
- Environment configuration and secret ownership.
- Database migration plan and backup checkpoint where needed.
- Smoke-test checklist.
- Rollback plan and decision threshold.
- Deployment log and responsible operator.

Production is never deployed without explicit project-owner authorization. Domain/hosting purchase and provider account ownership remain client decisions. Do not assume the provider supports a deployment method before verification.

## 11. Observability and operations

Before Production:
- Structured application logs with request/correlation identifiers.
- No passwords, tokens, session cookies, or unnecessary personal data in logs.
- Error monitoring and alert routing with an accountable recipient.
- Health/readiness checks appropriate to the host.
- Uptime and SSL-expiry monitoring where available.
- Database and uploaded-media backup policy.
- Restore rehearsal and documented recovery point/recovery time expectations.
- Incident, rollback, and escalation runbooks.
- Dependency update and vulnerability review cadence.

Monitoring tools and paid services require client/provider approval where they create cost or external data processing.

## 12. Definition of Ready

A work item is ready only when:
- User need and source are clear.
- Scope and non-goals are defined.
- Acceptance criteria are testable.
- UX states and responsive behavior are understood.
- Data/API/security dependencies are resolved or explicitly tracked.
- Required client content/permissions are identified.
- Test strategy and rollback impact are understood.

## 13. Definition of Done

A work item is Done only when:
- Approved Issue acceptance criteria are met.
- Code and documentation are reviewed and consistent.
- Relevant automated tests are added and actually run.
- Required CI checks pass on the final PR SHA.
- Security, accessibility, responsive behavior, and error states are checked as applicable.
- Diff review is complete and no critical unresolved finding remains.
- Staging verification is complete for releasable changes.
- Client approval is obtained where required.
- Project status and release evidence are updated.
- Production is deployed only with explicit authorization.

## 14. Current gaps and next actions

| Gap | Current evidence | Next action |
|---|---|---|
| Application source | Not present/confirmed in current repository tree | Start only after hosting/architecture decision |
| Hosting target | Details pending | Obtain provider/plan details and verify capabilities |
| Frontend/backend stack | Candidate directions only | Record ADR after host check |
| CI | No workflow verified | Add baseline PR workflow with app scaffold |
| Automated tests | No app test suite verified | Add tests with first code and enforce CI |
| Staging | Not verified | Provision after host and deployment model decision |
| Production | Not deployed | Require client authorization and release checklist |
| Monitoring/backups | Not verified | Select provider-compatible solution and test restore |
| Brand assets/content | Pending client inputs | Use placeholders only in non-production design |

## 15. Change control

Any change to this operating baseline must be reviewed for effects on scope, security, data, hosting, costs, delivery time, test obligations, and client approvals. Record material changes in an ADR or project decision log and update affected documents in the same PR.
