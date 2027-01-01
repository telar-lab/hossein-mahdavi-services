# ADR-0001: Approved Phase 1 Architecture

**Project:** HM-SERVICE-001 — Dama Gostar Service Platform  
**Status:** Accepted  
**Decision date:** 2026-12-10  
**Decision authority:** Project owner, as recorded in the project conversation  
**Supersedes:** Open/candidate language in earlier architecture baselines

## Context

Phase 1 requires a Persian RTL public service website, crawlable public content, a service-request workflow, and a protected single-administrator content/request panel. The system should remain straightforward to operate and extend without introducing distributed-system complexity.

The architecture was previously selected and is not being reopened in this implementation stream. Hosting plan capability checks are operational deployment gates, not architecture-selection gates.

## Decision

The approved architecture is:

| Layer | Approved decision |
|---|---|
| Architectural style | Modular Monolith |
| Public/admin frontend | Next.js App Router + TypeScript |
| Rendering | SSR / SSG / ISR according to route and freshness |
| Backend | Laravel 13 |
| PHP runtime | PHP 8.4 |
| Database | MySQL 8 |
| API | REST JSON, version prefix `/api/v1` |
| Authentication | Laravel Sanctum |
| Hosting provider / plan | Not finally selected; same provider company as Otragh is a candidate, but another provider is also permitted. Dama's account, plan and server are independently selected. |

Public pages must return meaningful crawlable HTML. Admin and private request data must be dynamically served, authenticated, and excluded from public caching. The backend remains the authority for validation, authorization, persistence, and business rules.

## Consequences and implementation constraints

1. Keep Phase 1 as a modular monolith; do not introduce microservices.
2. Keep API contracts versioned under `/api/v1`.
3. Configure Sanctum stateful domains, session cookies, CSRF, CORS, and origin allowlists explicitly for local, staging, and production.
4. Never store privileged session tokens in localStorage.
5. Keep private request attachments authorization-checked; public approved media may be served separately.
6. Apply route-appropriate caching: public content may use static generation/revalidation; admin and private data must not be publicly cached.
7. Record database migrations, indexes, foreign keys, and transaction boundaries in the database design and implementation.
8. Keep frontend/backend deployment topology and secrets environment-specific.

## Deployment verification (not architecture reconsideration)

Before deployment, independently select and verify Dama Gostar's actual provider, plan and hosting environment. The provider company may be the same company used for Otragh or a different company. Do not infer shared account/server/resources from provider identity. Verify and record:
- Supported PHP 8.4 and Composer availability.
- MySQL 8 availability and actual server version.
- Node.js version and persistent Next.js process/application-manager support.
- SSH/Git access, build/runtime commands, rewrite/routing support, and process/resource limits.
- Cron/queue capability, writable storage, upload limits, SSL, subdomains, and outbound networking.
- Backup/restore facilities, monitoring/log access, and rollback procedure.

A hosting limitation blocks deployment until a compatible operational configuration is established. It does not silently authorize replacing Next.js, Laravel, MySQL, or Sanctum. Any proposed architecture deviation requires a new ADR and explicit project-owner approval.

## Rejected alternatives

- Microservices: unnecessary operational complexity for Phase 1.
- Client-only SPA for public pages: does not satisfy the public crawlable-rendering requirement as the default.
- Unversioned API: weakens contract evolution and integration discipline.
- Unapproved stack substitution: prohibited without an approved decision record.

## Verification and follow-up

- Keep `TECHNICAL-ARCHITECTURE.md`, `DATABASE-DESIGN.md`, `API-CONTRACT.md`, and `AUTHENTICATION-AND-SECURITY.md` consistent with this ADR.
- Verify purchased-plan runtime capabilities before deployment.
- Add frontend, backend, database, API, E2E, accessibility, SEO, and security CI checks as the corresponding source and manifests are introduced.
- No application build, test suite, staging deployment, or production deployment is implied by acceptance of this ADR.
