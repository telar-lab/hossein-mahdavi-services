# Otragh Repository — Technical Stack Verification

**Reference repository:** telar-lab/otragh  
**Reference branch:** main  
**Review date:** 2026-12-07  
**Status:** Repository evidence reviewed; target architecture partly open.

## Verified backend evidence

From backend/composer.json:
- Laravel Framework: ^13.8
- Laravel Sanctum: ^4.3
- PHP requirement: ^8.3
- Composer platform PHP: 8.4.1

From backend/.env.example:
- DB_CONNECTION=mysql
- MySQL host, port, database, and credentials are configured through environment variables.
- Session driver template is database.
- Sanctum stateful domain configuration is present.

From backend/config/database.php:
- MySQL, SQLite, PostgreSQL, and SQL Server connection definitions exist.
- The configuration fallback is SQLite, while the checked-in environment template selects MySQL. This distinction matters: the repository template is evidence of intended setup, not proof of the live Production database.

From backend/routes/api.php and backend/bootstrap/app.php:
- API routes use /api/v1.
- Authenticated API routes use auth:sanctum.
- Stateful API middleware is enabled.
- Admin/customer role middleware is used.
- API throttling and JSON exception handling are configured.

## Verified frontend evidence

From root package.json and vite.config.ts:
- React 19
- TypeScript
- Vite 6
- Tailwind CSS 4
- Development proxy for /api, /sanctum, and /storage to the Laravel backend (default local target http://127.0.0.1:8000).

README.md, docs/WIKI.md, and docs/deployment/CPANEL_FRONTEND.md describe the current Otragh frontend as a React/Vite SPA with a static frontend deployment workflow to cPanel.

## Conclusions

1. Laravel is the actual backend framework in the inspected Otragh repository.
2. Sanctum is the authentication integration used by Otragh API routes.
3. MySQL is selected by Otragh's checked-in environment template; the live Production DB driver/version is not independently proven by these files.
4. Otragh's current frontend is React/Vite SPA, not Next.js.
5. The root Express dependency does not establish Express as the primary backend. The dedicated backend application under backend/ is Laravel.
6. Otragh is a reference for backend alignment, Sanctum patterns, and deployment lessons. Its SPA rendering strategy must not be copied blindly into an SEO-critical service website.

## Implications for HM-SERVICE-001

Laravel + Sanctum + MySQL is the preferred backend direction because it aligns with the verified Otragh backend, subject to target-host compatibility.

The frontend decision remains requirements-led:
- Public pages need crawlable HTML and technical SEO.
- Client-only SPA rendering is not an acceptable default.
- Next.js SSR/SSG/ISR is a candidate only if the target host supports the necessary Node runtime and deployment lifecycle.
- A Laravel-rendered or another SSR-capable approach may be evaluated if Next.js runtime support is unavailable.
- Otragh's static Vite deployment proves only that static assets can be deployed through its documented cPanel workflow. It does not prove that the Hussein Mahdavi hosting account supports persistent Node SSR.

## Still unverified

- Actual Otragh Production database driver and server version.
- Hussein Mahdavi target hosting plan and its PHP/MySQL/Node capabilities.
- Persistent Node process support, Next.js runtime, rewrites, cron, storage permissions, SSH/Composer, and resource limits on target hosting.
- Exact cross-subdomain Sanctum cookie, CORS, CSRF, and stateful-domain design for HM-SERVICE-001.
- Whether any Otragh schema/domain model should be reused; no schema reuse is approved.

## Decision

Use Laravel + Sanctum + MySQL as the preferred backend direction for HM-SERVICE-001, subject to target-host verification and a formal architecture decision record. Do not finalize frontend rendering/deployment architecture until hosting evidence is available. Continue UI/UX and wireframe work independently.
