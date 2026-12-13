# Dama Gostar — Company Skills Adoption

**Project:** HM-SERVICE-001  
**Status:** Provisional pilot adoption — central source PR is still Draft  
**Adoption branch:** `feat/35-premium-public-ux`  
**Central source:** `telar-lab/engineering-system`  
**Central source branch:** `feat/26-product-design-skills-workflow`  
**Central source SHA pinned for this pilot:** `75b163b47a2a2ab358ecffee4de447a2992a29cb`  
**Central PR:** [engineering-system PR #27](https://github.com/telar-lab/engineering-system/pull/27)  
**Central policy:** POL-15 (approved baseline); Product Design Workflow v1.0 remains proposed until the central change is validated/released.

## 1. Purpose

Make the company design-to-code Skills discoverable inside this repository for Codex and provide a traceable pilot of the new company workflow. The project keeps its own brand, approved scope, architecture, content evidence and client approval rules.

## 2. Installed project Skills

- `product-design-workflow` — `.agents/skills/product-design-workflow/SKILL.md`
- `product-management` — `.agents/skills/product-management/SKILL.md`
- `ux-ui-engineering` — `.agents/skills/ux-ui-engineering/SKILL.md`
- `design-system-engineering` — `.agents/skills/design-system-engineering/SKILL.md`
- `frontend-engineering` — `.agents/skills/frontend-engineering/SKILL.md`
- `visual-design-qa` — `.agents/skills/visual-design-qa/SKILL.md`
- `quality-engineering` — `.agents/skills/quality-engineering/SKILL.md`
- `documentation-engineering` — `.agents/skills/documentation-engineering/SKILL.md`
- `release-management` — `.agents/skills/release-management/SKILL.md`

The copy is a provisional, pinned pilot snapshot, not an independently maintained fork. When the central PR is merged and a versioned release is approved, synchronize from that released central SHA through a reviewed project PR. Do not silently drift local copies.

## 3. Required Dama Gostar workflow

1. **G0 — Preflight:** read `AGENTS.md`, `docs/project-profile.md`, current handoff, current PR/Issue, architecture, content and brand evidence.
2. **G1 — Discovery:** audit the existing public experience and critical journeys; distinguish repository evidence, heuristic findings, hypotheses and unknowns.
3. **G2 — UX architecture:** reconcile audience needs, sitemap, navigation, page inventory, request flow, admin workflows, content evidence and acceptance criteria.
4. **G3 — Brand and design system:** preserve the supplied canonical logo and banner unchanged. Sample the palette from those assets and verify contrast; define semantic tokens, typography, layout, components and states. Existing forest/teal/ivory/copper tokens and previous Figma/MagicPath concepts are exploratory, not approved.
5. **G4 — Design validation:** compare materially different visual directions, select one with the owner, then complete responsive screen designs, interactions and handoff. No substantial implementation before this gate.
6. **G5 — Implementation:** implement one representative route/component against the accepted handoff, verify it, then extend the validated system.
7. **G6 — QA:** exact-SHA automated checks, browser screenshots at project viewport matrix, RTL, keyboard, contrast, zoom/reflow, accessibility and design fidelity. Report NOT RUN/BLOCKED distinctly.
8. **G7 — Release readiness:** update documentation and handoff; keep Draft until independent review and required evidence pass. Production requires separate explicit authorization.

## 4. Project-specific constraints

- Product: Persian-first, RTL local HVAC/building mechanical services website and initial single-admin panel.
- Preserve the approved Phase 1 scope and existing Next.js/Laravel/MySQL architecture decisions.
- Do not invent services, service coverage, testimonials, credentials, warranties, portfolio evidence, prices, hours or contact channels.
- The canonical files `public/brand/dama-gostar-banner.jpeg` and `public/brand/dama-gostar-emblem.jpeg` must remain unchanged. Any derivative needs provenance and must not overwrite the source.
- The previous Figma design-system file and MagicPath A/B/C/D concepts are exploratory only. The palette and components in those artifacts are not an approved source of truth.
- Do not activate request submission until Issue #42 API, privacy, upload, retention and security contracts are approved and implemented.
- Do not merge, change Production, DNS, domain, billing, secrets, or access without the exact required authorization.
- A Figma View seat is not edit access. No Figma mutation is implied by this adoption record.

## 5. Activation and validation status

- Repository-local Codex discovery path: `.agents/skills/`.
- ChatGPT ordinary chat/mobile does not automatically load arbitrary repository Skill files. ChatGPT workspace Skills or a Plugin distribution path are separate and depend on account/workspace availability.
- Skill metadata and directory names were checked at copy time. Exact-host discovery and real-task validation remain pending.
- Central PR #27 is Draft and exact-head GitHub Actions cannot allocate a runner (`runner_id=0`, no steps); central Skills are therefore not marked Approved/Released.
- This project adoption is **provisional** until central release, exact-head documentation validation and project PR review.
- No application code, design tokens, Figma file, Vercel, backend, database, Production or DNS changes are made by this adoption record.

## 6. Synchronization policy

1. Pin a central release SHA in this document.
2. Update local Skills only from a reviewed central release.
3. Diff the local copy against the central source.
4. Run metadata/link/documentation validation and a realistic task test.
5. Record the central version, source SHA, project PR and evidence in the event log.
