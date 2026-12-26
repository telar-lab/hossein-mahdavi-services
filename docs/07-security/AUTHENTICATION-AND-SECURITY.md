# Authentication and Security Specification — HM-SERVICE-001

**Version:** 1.0.0 — reconciled baseline  
**Status:** Security baseline; implementation details depend on final host/origin architecture.

## 1. Scope and roles

Phase 1 has one Administrator account for Hossein. Public visitors do not authenticate and do not have customer accounts. No public registration. Future roles may be added only through separately scoped work.

## 2. Administrator account lifecycle

Create the first administrator through a secure deployment command or controlled administrative process. Do not expose public signup and do not ship a fixed default password. Require a strong unique password. Account recovery must use a secure verified process; never reveal whether an account identifier exists.

Optional MFA is strongly recommended for the administrator and should be assessed before Production.

## 3. Session authentication

Preferred integration: Laravel Sanctum SPA/session authentication, pending final origin/host design.

Cookies:
- HttpOnly
- Secure in Production
- SameSite chosen for the actual origin topology
- Narrowest appropriate domain/path
- Server-side session invalidation on logout
- Session ID rotation after authentication to prevent fixation

Define idle and absolute session expiry. Disabled accounts must lose access. Password changes should revoke other sessions. Never store privileged session tokens in localStorage.

## 4. Passwords and login protection

Use Argon2id or a supported secure password hash. Enforce a strong minimum length (proposed 12 characters) and reject common/compromised passwords where feasible. Rate-limit login by identifier and IP. A proposed initial threshold is 5 failures per 15 minutes, tuned to reduce brute force without enabling easy denial of service through account lockout.

Use generic login errors and avoid account enumeration.

## 5. Authorization

Protect admin routes and every admin API endpoint server-side. Frontend route guards are only UX controls. Test direct object references and cross-record access to prevent IDOR/BOLA. Return 401 for unauthenticated and 403 for authenticated but unauthorized users.

## 6. CSRF, CORS, and origins

Cookie-authenticated state-changing requests require CSRF protection. CORS must use an explicit origin allowlist; never combine wildcard origins with credentials. Define local, staging, and production origins and Sanctum stateful domains explicitly. Validate proxy headers and trusted proxy configuration; do not trust spoofable client IP headers.

## 7. Input and output

Validate all input server-side. Use parameterized ORM/query operations. Escape output by default. If rich text is allowed, sanitize against a strict HTML allowlist. Prevent SQL injection, XSS, mass assignment, unsafe redirects, and path traversal.

## 8. File upload security

Initial proposal:
- JPEG, PNG, WebP only.
- Maximum 5 MB per image.
- Maximum 3 images per request.

Final limits must match product/API and hosting capacity. Validate file signature/content and actual MIME, re-encode images where appropriate, generate random stored names, enforce request-size limits, and reject executable or malformed files. Store customer attachments privately and authorize every read. Temporary upload references must be unguessable, expire, be bound to the intended workflow, and be single-use. Clean orphaned temporary files.

## 9. Abuse controls

Apply rate limits, honeypot or equivalent low-friction anti-bot controls, duplicate/retry protection, field length limits, and monitoring. CAPTCHA may be introduced only if abuse warrants it and must remain accessible.

## 10. Privacy and logging

Collect only data required for service follow-up. Define request retention/deletion/anonymization before Production. Separate:
- Application logs
- Security event logs
- Administrative audit logs

Do not log passwords, tokens, full session cookies, or unnecessary personal data. Restrict log access and define retention. Protect audit history against casual alteration.

## 11. Transport and headers

HTTPS is mandatory in Production. Configure appropriate HSTS, Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, and frame-embedding protection after testing compatibility. Hide server/runtime details where practical.

## 11.1 Content Security Policy decision for the current Next.js frontend

The initial frontend currently uses statically generated public pages and does not yet have approved third-party script, analytics, payment, chat, or embedded-media origins.

Do not add a nonce-based CSP by default at this stage. In Next.js 16, request-specific nonces are extracted during server rendering and require dynamic rendering; applying them indiscriminately would sacrifice static rendering and related caching benefits. Preserve static generation unless a concrete security or product requirement justifies that trade-off.

Current implementation decision:
- Keep the existing baseline response security headers.
- Do not use broad `'unsafe-inline'` or `'unsafe-eval'` allowances to force CSP compatibility.
- Before enforcing CSP, inventory the production build's script/style behavior, inline framework payloads, image/font/media origins, and any approved third-party dependencies.
- Evaluate a static-compatible policy using explicit same-origin directives and build-verified hashes where feasible. If that cannot safely support the app, compare a narrowly scoped nonce/dynamic-rendering design against the SEO, caching, hosting, and performance cost.
- Start with Content-Security-Policy-Report-Only in a verified staging/preview environment, inspect real violation reports and browser behavior, then enforce only after all routes and interactions pass.
- Revisit the decision when analytics, external embeds, admin, or backend/API integrations are introduced.

This is an architectural decision and rollout plan, not a claim that CSP is currently implemented or that the application has passed a CSP audit.

## 12. Secrets and dependencies

No credentials, API keys, production exports, or private customer data in Git. Use environment variables and protected deployment secrets. Keep dependency versions reviewed and patched. CI should scan dependencies and block unresolved critical vulnerabilities unless a documented exception is approved.

## 13. Backup and recovery

Backups must be access-controlled and encrypted where supported. Define backup frequency, retention, recovery point objective (RPO), recovery time objective (RTO), offsite copy where feasible, and a restore runbook. Test restore before Production acceptance.

## 14. Incident response

Define severity levels, containment steps, credential/session revocation, evidence preservation, recovery, and client notification responsibilities before go-live. Security incidents must be recorded and reviewed.

## 15. Security acceptance

- HTTPS and security headers verified.
- No public registration or default credentials.
- Login/session/CSRF/CORS behavior tested.
- All admin API actions enforce server authorization.
- IDOR/BOLA tests cover private request data and attachments.
- Upload validation and private delivery tested.
- Rate limits and abuse controls verified.
- Secrets absent from repository/build/logs.
- Backup restore procedure tested.
- Critical dependency/security findings resolved or formally accepted.
