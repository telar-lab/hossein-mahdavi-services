# Test Strategy

**Version:** 1.0.0  
**Status:** Approved baseline; stack-specific checks are aligned to the approved architecture and become executable as application code is added.

## 1. Objectives
Verify agreed user behavior, prevent regressions, protect request and admin data, and ensure releases are reproducible.

## 2. Test layers
- **Unit:** validation rules, formatting, domain logic, status transitions, utility functions.
- **Integration:** API endpoints, database persistence, authorization, file handling, and frontend/backend contracts.
- **End-to-end:** critical public request flow and admin request-management flow.
- **Accessibility:** keyboard navigation, focus visibility, labels, error announcements, contrast, and RTL behavior.
- **SEO/rendering:** crawlable HTML, metadata, canonical URLs, sitemap, robots, structured data validity.
- **Security:** authentication, authorization, CSRF/CORS as applicable, rate limits, upload validation, input handling, and secret exposure.
- **Manual QA:** responsive layouts, supported browsers, Persian content, and client acceptance scenarios.

## 3. Critical journeys
1. Visitor opens a public service page and can understand the service.
2. Visitor submits a valid service request and receives a clear confirmation/reference.
3. Invalid or abusive submissions are rejected safely and clearly.
4. Unauthorized visitors cannot access admin pages or private request data.
5. Admin signs in and can view/filter a request.
6. Admin can inspect request details and update its status according to allowed transitions.
7. Admin can create/edit/publish content; drafts and inactive content remain unavailable publicly.
8. Public pages remain usable on mobile and desktop and expose crawlable content.

## 4. Defect regression
- Reproduce the defect before fixing when feasible.
- Add a test that fails for the defect and passes after the fix.
- Verify adjacent behavior and relevant permission boundaries.
- Record any case that cannot be automated and provide a manual test procedure.

## 5. CI policy
- Run checks against the exact PR commit.
- A failed check blocks merge.
- Do not skip, delete, mute, or weaken tests merely to obtain a green pipeline.
- Record exact commands, environment, and results.
- Re-run after the final code change.

## 6. Stack-specific commands
Commands and tool versions are intentionally pending verification of the selected frontend/backend stack. Do not copy commands from another project without confirming the actual package manifests and runtime.
