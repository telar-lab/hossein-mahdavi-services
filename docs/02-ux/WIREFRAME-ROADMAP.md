# Wireframe Roadmap — Public Website

**Project:** HM-SERVICE-001  
**Status:** Stages 10.4–10.7 merged; Stage 10.8 shared shell specification ready for review in PR #15  
**Last reviewed:** 2026-12-07

## Stage status

- 10.1 Home — existing structural/textual specification; implementation readiness must still be checked against the current Design System.
- 10.2 Service Request Form — existing structural/textual specification; implementation readiness must still be checked against PRD/API/security decisions.
- 10.3 Services Listing and Detail — existing structural/textual specification; implementation readiness must still be checked against content/data decisions.
- 10.4 Portfolio Listing and Portfolio Detail — implementation-ready specification merged in PR #8.
- 10.5 Blog Listing and Article Detail — implementation-ready specification merged in PR #9.
- 10.6 About — implementation-ready specification merged in PR #11.
- 10.7 Contact — implementation-ready specification merged in PR #13.
- 10.8 Shared public shell and global states — implementation-ready specification prepared in PR #15; review/merge pending.

Text specifications are not Figma source files, final visual designs, implemented UI, or proof of application implementation. The owner does not require separate visual previews in chat; implementation-ready design decisions are documented for direct implementation.

## 10.4–10.7 — Public page specifications

- 10.4 Portfolio: `WIREFRAME-10-4-PORTFOLIO.md` v2.0.0, merged in PR #8.
- 10.5 Blog: `WIREFRAME-10-5-BLOG.md` v2.0.0, merged in PR #9.
- 10.6 About: `WIREFRAME-10-6-ABOUT.md` v1.0.0, merged in PR #11.
- 10.7 Contact: `WIREFRAME-10-7-CONTACT.md` v1.0.0, merged in PR #13.

Each specification defines responsive layouts, page-specific content and interactions, conditional content rules, states, accessibility, SEO, data/API/security dependencies, acceptance criteria, and QA.

## 10.8 — Shared public shell and global states

Specification: `WIREFRAME-10-8-SHARED-SHELL.md` v1.0.0, prepared in PR #15.

Defines:
- Shared public header, desktop navigation, accessible mobile drawer, and approved logo/wordmark behavior.
- Footer, breadcrumbs, page containers, spacing, CTA patterns, and component ownership.
- Skip link, landmarks, RTL, keyboard/focus behavior, and reduced motion.
- Global 404/not-found and safe 500/server-error pages.
- Loading/error/empty-state ownership, privacy, SEO, and performance.
- Cross-page integration matrix and QA.

The admin panel shell is deliberately separate and belongs to the admin UX design sequence.

## Admin design sequence

After the public shell is integrated:
1. Admin Login
2. Admin Dashboard
3. Request list, filters, details, status history
4. Service management
5. Portfolio management
6. Blog management
7. General settings

## Rules for every stage

- Mobile and desktop variants are required; tablet behavior must be explicitly considered.
- Define loading, empty, error, success, and not-found states where applicable.
- Every CTA/link must have a defined destination/action.
- Include interaction details, field behavior, content dependencies, API dependencies, accessibility, and testable acceptance criteria.
- Do not show unverified client facts or invented portfolio/review content.
- Use Design System tokens; record proposed token changes rather than silently diverging.
- Do not move to a later stage by treating an unreviewed draft as complete.
