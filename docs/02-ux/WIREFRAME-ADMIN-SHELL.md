# Admin Shared Shell — UX Specification

**Project:** HM-SERVICE-001  
**Version:** 1.0.0  
**Status:** Implementation-ready UX specification; subject to PR review  
**Scope:** Authenticated admin layout and shared interaction patterns.

## 1. Purpose

Provide one consistent protected workspace for the single administrator to review service requests and manage Phase 1 public content.

The admin shell is separate from the public website shell. It must not reuse public navigation or expose public marketing content inside the authenticated workspace.

## 2. Navigation structure

Primary sidebar, in RTL order:
1. Dashboard → /admin
2. Service Requests → /admin/requests
3. Services → /admin/services
4. Portfolio → /admin/portfolio
5. Blog → /admin/blog
6. General Settings → /admin/settings

Rules:
- Show only Phase 1 modules.
- Do not show Customers, Technicians, Finance, Inventory, Payments, Notifications, Analytics, or role management.
- Current route and parent section are visually and programmatically identified.
- Use descriptive Persian labels and consistent icons with visible text.
- No icon-only sidebar on desktop by default; collapse behavior is optional and must preserve accessible names.

## 3. Desktop layout

- RTL sidebar anchored to the right, with a consistent width token.
- Main content area fills remaining width with a max-width where appropriate.
- Topbar contains breadcrumb/page title, administrator menu, and logout action.
- Main page content begins below the topbar with a consistent spacing rhythm.
- Sidebar navigation remains visible while content scrolls; avoid nested independent scroll regions unless required.
- Admin pages use denser tables/forms than public pages but retain typography, spacing, and focus tokens.
- No fabricated admin avatar or personal identity. Use a neutral admin icon and label «مدیر سامانه» unless a verified display name is supplied.

## 4. Mobile and tablet layout

- Sidebar becomes an accessible drawer opened by a menu button.
- Drawer opens from the RTL inline edge consistently with the chosen layout; use logical CSS positioning.
- The current page title remains visible in the topbar.
- Drawer behavior: aria-expanded/controls, focus handling, Escape close, visible close button, focus restore, scroll lock, close after navigation.
- Tables must transform into responsive cards or provide a deliberately accessible horizontal scroll region.
- Do not hide critical actions on hover.
- At narrow widths, page actions wrap or stack; no horizontal page overflow.

## 5. Topbar and account menu

- Breadcrumb/page title.
- Optional contextual page action slot (for example, «افزودن خدمت») only on screens that support it.
- Account menu may show approved admin display name or generic «مدیر سامانه».
- Logout action performs server-side session invalidation.
- No profile, avatar upload, multi-account switcher, or role switcher in Phase 1.

## 6. Global feedback

- Loading state: skeleton or spinner only for genuinely asynchronous content.
- Success: show only after server-confirmed persistence.
- Validation: field-level, accessible, and in Persian.
- Error: safe user-facing message; details in protected logs.
- 401: invalidate local auth state and redirect to login.
- 403: show a safe permission error; do not leak resource details.
- Session expired: redirect to login with a neutral notice.
- Destructive actions: confirmation dialog with clear consequence.
- Unsaved changes: warn before leaving only when data has actually changed.

## 7. Security and privacy

- Every route and API endpoint must enforce backend authorization.
- Frontend guards are supplementary UX only.
- Do not cache private request/admin responses publicly.
- Private attachments are served only after server authorization.
- Never place session tokens in localStorage.
- CSRF protection for cookie-authenticated mutations.
- No private customer details in global navigation, breadcrumbs, page titles, or logs.
- Do not expose raw API errors, stack traces, SQL messages, or secrets.

## 8. Accessibility and RTL

- Correct Persian RTL and logical CSS.
- Semantic navigation, main content, buttons, forms, tables/lists.
- Keyboard access for sidebar, drawer, account menu, dialogs, and tables.
- Visible focus, sufficient contrast, and touch targets.
- Status labels must include text, not color alone.
- Respect reduced motion.
- Maintain readable page titles and breadcrumb order.
- Screen-reader announcements for asynchronous feedback.

## 9. Acceptance criteria

1. All admin routes share one protected shell.
2. Sidebar contains only Phase 1 modules.
3. Desktop and mobile navigation work with keyboard, touch, and screen readers.
4. Current route is exposed accessibly.
5. Logout invalidates the server session.
6. 401/403/session-expired states are safe and consistent.
7. No private admin/request data is publicly cached or exposed.
8. No out-of-scope admin modules are introduced.
9. Persian RTL, responsive behavior, focus, contrast, and reduced motion are testable.
10. The admin shell remains visually distinct from the public shell while reusing Design System foundations.

## 10. QA checklist

- [ ] Sidebar links match Sitemap.
- [ ] Current route/section is correct.
- [ ] Mobile drawer focus, Escape, close, restore, and scroll behavior verified.
- [ ] Logout invalidates session server-side.
- [ ] 401/403/expired-session behavior verified.
- [ ] Private data is not cached or leaked.
- [ ] Keyboard, screen-reader, contrast, touch targets, and RTL reviewed.
- [ ] Responsive table/card patterns tested.
