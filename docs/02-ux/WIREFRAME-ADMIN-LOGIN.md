# Admin Login — UX Specification

**Project:** HM-SERVICE-001  
**Version:** 1.0.0  
**Route:** /admin/login  
**Status:** Implementation-ready UX specification; subject to PR review  
**Scope:** Single administrator sign-in for Phase 1.

## 1. Purpose and access model

Provide a secure, calm, low-distraction login experience for the one authorized administrator.

Phase 1 rules:
- One administrator account for Hossein.
- No public registration, invitations, customer accounts, technician accounts, or multi-role interface.
- Initial account is provisioned through a secure deployment/administrative process.
- No fixed/default password.
- Account recovery is a controlled secure process; no email-reset UI is included until a verified recovery workflow exists.

## 2. Visual direction and layout

- Reuse typography, semantic colors, input/button/focus tokens from the shared Design System.
- Use a centered, compact login panel on a quiet neutral background.
- Use the approved business logo only if available; otherwise use no invented brand mark.
- H1: «ورود مدیر» or approved equivalent.
- One short factual line describing administrator access.
- Avoid marketing sections, public navigation clutter, decorative illustrations, social login, and unrelated links.
- On desktop, keep the panel comfortably narrow and vertically centered within the viewport.
- On mobile, use a full-width panel within safe page gutters, with controls that remain visible when the on-screen keyboard opens.
- Do not place credentials or default-password hints in the UI.

## 3. Form fields

| Field | Type | Required | Behavior |
|---|---|---|---|
| Administrator email | email | Yes | Trim whitespace; validate format; do not alter case beyond backend normalization policy |
| Password | password | Yes | Mask by default; optional show/hide control |

- Use visible persistent labels, not placeholder-only labels.
- Password visibility toggle is a real button with an accessible name and pressed/state semantics.
- Do not add a Remember Me checkbox by default; persistent sessions require an explicit security decision.
- Do not add username/phone login until API and account model explicitly support it.
- Submit button: «ورود به پنل».
- Disable repeated submissions while a request is pending, but allow retry after recoverable failure.

## 4. Authentication flow

1. Visitor opens an admin route.
2. If there is no valid session, route to /admin/login.
3. Initialize the CSRF cookie/token using the approved Sanctum flow.
4. Submit email/password to the admin login endpoint over HTTPS in non-local environments.
5. Backend validates credentials and account active state.
6. On success, rotate the session identifier and issue the secure session cookie.
7. Navigate to /admin or a safe, allowlisted internal return path.
8. Fetch the authenticated administrator context before rendering protected data.

Security requirements:
- Session cookie: HttpOnly; Secure in Production; SameSite and domain/path based on verified origin topology.
- Do not expose session tokens to JavaScript or localStorage.
- CSRF protection for cookie-authenticated mutations.
- Explicit CORS allowlist; never wildcard with credentials.
- Rate-limit login by identifier and IP using the approved security policy.
- Never reveal whether an email/account exists.
- Validate redirect/return paths against an internal allowlist to prevent open redirects.
- Server-side authorization is mandatory; frontend route guards are UX only.

## 5. Login states and messages

| State | UX behavior |
|---|---|
| Idle | Fields enabled; no error shown |
| Submitting | Button loading state; prevent duplicate submission; preserve entered email |
| Invalid credentials | Generic message: «اطلاعات ورود صحیح نیست.» |
| Inactive/disabled account | Same generic authentication failure; do not reveal account status |
| Rate limited | Safe message asking the user to wait before retrying; no sensitive threshold disclosure |
| Network failure | Explain that connection failed; preserve input and allow retry |
| Server failure | Generic safe error; no stack trace or server detail |
| CSRF/session initialization failure | Safe retry guidance; log diagnostic detail privately |
| Already authenticated | Redirect to /admin |
| Session expired | Return to login with a neutral session-expired notice |

Validation:
- Required-field messages are associated with their inputs.
- Email format feedback is shown without disclosing account existence.
- Password is never echoed back or retained after a failed request beyond the current secure form state.
- Clear the password field after authentication failure where appropriate to reduce exposure.

## 6. Recovery, MFA, and logout boundaries

- No «فراموشی رمز عبور» link unless a verified recovery process is implemented.
- Recovery must not reveal account existence and must require a verified secure channel or controlled operator procedure.
- MFA is strongly recommended before Production; it is not represented as implemented in Phase 1 until scoped and tested.
- Logout is provided in the admin shell, not as a login-page feature.
- No account registration, profile editing, password change, or session-device management is added to this login page.

## 7. Accessibility and RTL

- Correct Persian language and RTL direction.
- Semantic form, labels, inputs, and submit button.
- Logical keyboard order: email → password → visibility toggle → submit.
- Visible focus and sufficient contrast.
- Error summary or inline errors announced to assistive technology.
- Password toggle has a descriptive accessible name and state.
- Touch targets meet Design System guidance.
- Layout remains usable at 200% zoom and with the mobile keyboard open.
- Respect reduced motion; loading indicators must not create distracting animation.

## 8. Privacy and security

- No analytics capture of email/password values.
- No credentials in URL, query parameters, logs, screenshots, or telemetry.
- Do not reveal account existence or disabled status.
- No public user enumeration endpoint.
- No client-side token storage.
- No sensitive server error output.
- Rate limiting, session rotation, CSRF, CORS, cookie, and proxy rules follow Authentication & Security specification.
- The admin login page may be noindex, but noindex is not a security control.

## 9. API and implementation dependencies

Preferred endpoint: POST /api/v1/auth/admin/login, subject to final OpenAPI.

Dependencies:
- CSRF initialization route.
- Authenticated admin context endpoint (/auth/me or approved equivalent).
- Logout endpoint.
- Session cookie/domain/SameSite configuration for local, Staging, and Production.
- Secure first-admin provisioning.
- Rate-limit and generic error response contract.
- Safe post-login redirect allowlist.

The current API contract does not finalize the exact email normalization or error response details. Reconcile before implementation.

## 10. Acceptance criteria

1. Only the single provisioned administrator can sign in; no public registration exists.
2. Email and password are the only default credentials in the UI.
3. No default credentials or sample passwords are exposed.
4. Authentication uses the approved server session flow; no token in localStorage.
5. CSRF, CORS, Secure/HttpOnly/SameSite cookie, session rotation, and rate-limit dependencies are explicit.
6. Invalid credentials and disabled accounts use generic non-enumerating feedback.
7. Successful login navigates only to /admin or an allowlisted internal path.
8. Loading, validation, invalid-credential, rate-limit, network, server, CSRF, and expired-session states are defined.
9. No unsupported password recovery, MFA, registration, or remember-me feature is implied.
10. Persian RTL, keyboard, focus, contrast, screen-reader, mobile keyboard, and zoom behavior are testable.
11. No sensitive credential values are logged or sent to analytics.
12. Project records are updated in the same PR; no application tests/deployment are claimed.

## 11. QA checklist

- [ ] Correct admin route and redirect behavior.
- [ ] Valid administrator can sign in.
- [ ] Invalid email/password returns generic message.
- [ ] Disabled account does not reveal account state.
- [ ] CSRF initialization and login flow verified.
- [ ] Session identifier rotates after successful login.
- [ ] Session cookie flags verified in each environment.
- [ ] Rate limiting and safe retry behavior tested.
- [ ] Open redirect attempts are rejected.
- [ ] No token in localStorage, URL, logs, or analytics.
- [ ] Keyboard and screen-reader operation verified.
- [ ] Password toggle accessible and functional.
- [ ] Mobile keyboard and 200% zoom layout reviewed.
- [ ] No default credentials or unsupported recovery link displayed.

## 12. Open decisions

| Decision | Status | Resolution |
|---|---|---|
| Login identifier | Email selected from current users data model | Confirm API normalization and validation |
| MFA | Recommended, not in current scope | Security/product decision before Production |
| Password recovery | Controlled secure process only | Define operational runbook; no reset link by default |
| Session idle/absolute expiry | Pending | Set from security review and operational need |
| Cookie domain/SameSite | Pending host/origin | Verify actual deployment topology |
| Rate-limit threshold | Proposed 5 failures / 15 min in Security spec | Validate against abuse and lockout risks |
