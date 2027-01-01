

| 2026-12-14 | Product design / UX engineering | UX foundation and design-gate reconciliation | PR #48 | Branch `feat/35-premium-public-ux`; `docs/02-ux/UX-FOUNDATION-AND-DESIGN-GATE-RECONCILIATION.md`; commit c0b97056a3819942177fead5264797b24202586d | Reconciled verified product boundaries, audience/task hypotheses, gated IA, six critical/future journeys, Home storyboard, three visual exploration directions, design-system deliverables, responsive/accessibility handoff and G4 acceptance checklist against central POL-15 and project Skills. | Working document only; no client service/content approval or visual direction selection. G4 remains BLOCKED; no additional UI code. |


| 2026-12-14 | Quality evidence | Exact-head CI recheck after central/UX documentation audit | PR #48 | SHA `42ee4552352fc5a018bae419131963b931315afa`; Docs run #405 `49264927860`; Web run #368 `49264927469`; Browser run #282 `49264927421` | All three exact-head workflow runs completed with failure. Fresh job lookup returned `steps=null` and `logs_url=null` for every job. | No validator, tests, lint, typecheck, audit, build, Playwright or axe execution is evidenced. BLOCKED / NOT VERIFIED, not PASS and not proof of an application defect. PR #48 remains Draft/open/unmerged. |


| 2026-12-14 | Quality evidence | Exact-head CI after UX reconciliation records | PR #48 | SHA `802781d8fe85179b7abbb7ca2760bf430daeb3a3`; Docs #406 `49265029153`; Web #369 `49265029030`; Browser #283 `49265029026` | All three workflows again failed before executable steps; jobs API returned `steps=null` and `logs_url=null`. | No workflow command execution evidenced. BLOCKED / NOT VERIFIED. This SHA includes documentation-only follow-ups after the prior checkpoint; application source was not changed in this audit. |


| 2026-12-14 | Product requirements audit | PRD-to-implementation conformance review | PR #48 | Branch `feat/35-premium-public-ux`; `docs/01-product/PRD-CONFORMANCE-AUDIT-2026-12-14.md`; audit commit `fd81d5a12710d8dad8286f1760361fb49930b160` | Reviewed reconciled PRD, Charter, Sitemap/User Flows, transfer register, Project Status, content baseline, dependency/control registers and current public route source files. | Overall Phase 1 delivery PARTIAL: public information layer in progress; request intake and admin/CMS not implemented; API/data/privacy/security contract and hosting gates remain. Flagged service-task publication mismatch and main/branch documentation drift. No application source changed; PR #48 remains Draft/open/unmerged. |


| 2026-12-14 | Product contract reconciliation | PR #43 conflict addendum to PRD conformance audit | PR #48 / PR #43 | Audit update commit `fc6c01582bf482e432a7d384f2b4d41d1a5053b4`; `docs/01-product/PRD-CONFORMANCE-AUDIT-2026-12-14.md` | Recorded six open cross-document conflicts named by PR #43: request status vocabulary, service requiredness, `/blog` vs `/articles`, preferred-contact semantics, upload policy/transport, admin-note semantics. PR #43 identifies endpoint inventory as planning coverage, not frozen OpenAPI. | Both PR #43 and #48 remain Draft/open/unmerged. Conflicts are unresolved; no backend implementation authorized by this record. No application source changed. |


| 2026-12-14 | Project status reconciliation | Align Project Status with PRD audit and PR #43 conflicts | PR #48 | `docs/00-project-overview/PROJECT-STATUS.md`; commit `a0ec1bbe6fc7a7e055c6df7f6a0aae8d2c56e2f6` | Added current functional delivery state, Phase 1 exclusions, provisional service catalogue warning, six open PR #43 contract conflicts and quality/design gates. | Documentation-only update. PR #43/#48 remain Draft/open/unmerged; no tests or QA PASS claimed. |


| 2026-12-14 | Contract reconciliation | PRD-based disposition of cross-document conflicts | PR #43 / PR #48 | PR #43 reconciliation doc; Admin UX update commit f66825e89246f6a1f55b0ae781eef21d1ffcb180 | Applied canonical PRD values for six request statuses and required service selection; documented /blog public vs /admin/blog admin and API articles resource mapping; clarified preferred contact as time rather than channel. Preserved genuinely owner/client- and host-dependent decisions as open. | Documentation only; no application source, DB migrations or API implementation changed. Contract freeze BLOCKED. Exact-head CI/QA NOT VERIFIED. |

| 2026-12-14 | UX / Preview evidence | Static implementation-to-Art Direction V2 gap audit and live route smoke check | PR #48 | Candidate `0dca3a9afca2f63cd82a3421927f4064d4052faf`; READY Preview `dpl_25esHaZ7kbXt881FgpKjaJ2p3Duz`; audit `docs/02-ux/IMPLEMENTATION-TO-ART-DIRECTION-V2-GAP-AUDIT-2026-12-14.md` | Seven public routes returned HTTP 200. Source review recorded Home ring/card-grid mismatch, repeated phone CTAs and CSS contrast risks; Portfolio/Blog empty states and inactive request disclosure remain truthful. | Static/source and route evidence only; no screenshots or full visual/accessibility audit. Exact-head Browser #298, Web #384 and Docs #450 failed before steps/logs; NOT VERIFIED. G4 remains BLOCKED; documentation-only change, no application or release action. |


| 2026-12-25 | Editorial content / frontend | Owner-requested eight-article launch | PR #79 | Branch feature/79-original-blog-library; src/lib/articles.ts; docs/01-product/EDITORIAL-CONTENT-LAUNCH-2026-12-25.md | Replaced the empty public Blog state with eight original Persian educational articles, static detail routes, structured source references, canonical/robots gating, conditional sitemap entries, custom local vector artwork, and regression coverage. | Content-only public frontend increment; no CMS/backend/admin/database, fabricated portfolio or client claims. Exact-head Web/Browser/Docs and rendered QA pending. PR Draft; no merge or Production deployment. |


| 2026-12-25 | Editorial content / exact-head QA | Eight original articles and public blog routes | PR #79 | Code-bearing SHA ba9adc1e833267076116e6524f11699347de9392 | Web #51816273235 PASS (43/43, audit 0 vulnerabilities, lint/type/build); Browser #51816273229 PASS (29 passed, 4 expected skips, WCAG 2.2 AA, responsive, 8 article routes, 404); Docs #51816273202 PASS (7 tests + docs validation). Evidence artifact 17860297392. | No CMS/backend/admin/media implementation. Vercel exact-head Preview unavailable due daily deployment API quota. PR Draft/unmerged; no Production deployment. |


| 2026-12-25 | PR #79 final exact-head confirmation | Eight-article Persian editorial library and docs sync | PR #79 | Latest docs SHA 965a262c4fb60d0072a8514ad9b52c80242619a6 | Web #51816628685 PASS; Docs #51816628684 PASS; Browser #51816628675 PASS (job #160193745312; browser checks and evidence upload succeeded). | PR Draft/unmerged; Preview API quota exhausted; no Preview or Production deployment. |


| 2026-12-25 | PR #79 final article quality / Preview | Eight original articles, unique artwork, verified references and related-content behavior | PR #79 | Code-bearing SHA d22e40e90ea36fde62c432318ac594877c4697a7 | Web #51823954599 PASS; Docs #51823954565 PASS; Browser #51823954580 PASS (29 passed / 4 expected skips; article routes, related links, 404, responsive, WCAG 2.2 AA); artifact 17863572870. Vercel Preview dpl_HWjDqcFKk1ycUvwbLY3kyrae2pHs READY. | PR Draft/unmerged; no Production deployment. Issue #42 remains CMS/backend/media gate. |


## Responsive article-detail visual QA — 2026-12-25

- Extended the browser screenshot evidence matrix to include the first article detail route, \`/blog/building-systems-preventive-maintenance\`, at 360px mobile, 768px tablet and 1440px desktop.
- Exact test commit: \`f57dcb07acf8f10837e3d9456ea8da4f22ddd189\`.
- Browser Quality #51830985241 — SUCCESS: 29 passed / 4 expected skips. The route matrix, responsive overflow checks, all eight article routes, related links, 404 handling, and Chromium axe WCAG 2.2 AA checks passed. Screenshot/trace artifact: \`17866531748\`.
- Manual review of the captured article detail screenshots confirmed the desktop two-column reading layout, tablet/mobile single-column reflow, article illustration, takeaways panel, source list, related links and contact band. No visible clipping or horizontal overflow was observed in the reviewed screenshots.
- Web Quality #51830985196 — SUCCESS (source tests, dependency audit, lint, TypeScript, production build).
- Documentation Integrity #51830985176 — SUCCESS.
- Vercel Preview deployment \`dpl_21i6zyogPZau6Fj8TRdun36nxP1c\` is READY for the exact test commit. URL: https://hossein-mahdavi-services-c5zn07pq1-mohammad-goli-talari.vercel.app. It is Preview only; no Production deployment.
- No application behavior changed in this increment; only responsive screenshot coverage was expanded. PR #79 remains Draft/open/unmerged and stacked on PR #78.

| 2026-12-25 | Release engineering / dependency audit | Reconcile Dama Gostar article-release candidate and Production blockers | PR #79 / Issue #76 | Main `a03d92bcb0641ef04a9918cb415603df199d483a`; PR #79 head `9ee713d15bcce3a4b5b1643020a260853fb7193d`; PR chain #45 → #48 → #63 → #77 → #78 → #79 | Exact-head Web #51831493729, Docs #51831493618 and Browser #51831493637 SUCCESS on PR #79. Vercel exact Preview `dpl_DTyBx5WxcUo1WNj7TYDLjZQHqxXx` READY. Main Production deployment `dpl_GS5X7H3jAUSEMJqSJYDDiknURnzw` ERROR (`missing_root_layout`); public alias still maps to older feature-branch deployment `dpl_3E1ja1uV2516F1wFMTCe7rZzwjCJ`. | Eight articles are validated in a Draft candidate only. Mainline/PR ancestry, missing Production env/indexing configuration, AzarOnline hosting/staging/rollback evidence, independent review and branch protection remain release blockers. No merge, alias change, Production promotion or DNS/environment mutation performed. |

| 2026-12-25 | Release candidate exact-head validation | Consolidated Phase 1 public site and eight-article launch | PR #79 / Issues #33, #42, #76 | `feature/79-original-blog-library`; SHA `b215275c22d69cf217b081a06bad1e0d777dea3d`; base `main` | Web #51839755488 SUCCESS (43/43, audit 0 vulnerabilities, lint/type/build, 19 routes); Docs #51839755405 SUCCESS (7 tests + validator); Browser #51839755431 SUCCESS (29 passed / 4 expected skips, WCAG 2.2 AA); artifact #17869676981; Vercel Preview `dpl_FpYKBpDX8M3RVjfvxYK91VPoRrgC` READY | PR #79 is Draft and mergeable against main. Production remains BLOCKED: main deployment error, old alias, missing Production env, unverified AzarOnline/staging/rollback, no independent review or named article technical reviewer. No merge or Production action. |


| 2026-12-25 | Editorial governance / domain-scope correction | Audit eight-article library against Dama Gostar's actual building-services scope | PR #79 / Editorial Governance v1.0.0 | `DAMA-GOSTAR-EDITORIAL-GOVERNANCE-V1.md`; `DAMA-GOSTAR-ARTICLE-REVIEW-REGISTER-2026-12-25.md`; `src/lib/articles.ts` | Confirmed core scope: building mechanical services, cooling/air-conditioning and heating systems/packages. Ventilation/IAQ, filtration, airflow/thermal comfort and energy-use are adjacent educational subjects, not automatically services. Narrowed Article 01 title/category while retaining its stable slug. Classified all eight as L2; Articles 03 and 07 have heightened safety-language review. | Explicitly excluded elevator/vertical-transportation (separate Sania Elevator project), industrial/process HVAC and unsupported industrial-scale claims. Plumbing/building installations remain unconfirmed public service scope. No named qualified reviewer or exact-version publication approval is recorded; all eight remain Pending Technical Review. No Production publication or indexing authorization. |


| 2026-12-25 | Technical source traceability | Add Iranian building-regulation references to relevant Dama Gostar guides | PR #79 / Editorial Review Register | Article 03 now links the official Mبحث ۱۷ fifth-edition (1403) page; Article 08 links the Mبحث ۱۹ fifth-edition (1404) publication and the notice permitting concurrent use of editions 1399/1404 through 29 Esfand 1405. Mبحث ۱۴ third edition (1396) is retained as a research reference only. | These sources improve local relevance but do not constitute clause-by-clause review or a compliance assessment. All eight articles remain L2 / Pending Technical Review; no reviewer or publication approval is recorded. |


## 2026-12-26 — Owner-approved Preview suppression and Issue #80 correction

- Owner explicitly approved changing the existing Vercel project setting solely to disable automatic Preview deployments. The project update API accepted previewDeploymentsDisabled=true; the read endpoint omits the flag, so independent read-back is unavailable. No deployment was created.
- Permanent Vercel deployment approval policy was added to root instructions and release-management documentation. All future Preview/Production deployments and deployment-affecting Git pushes require the gates in docs/engineering/VERCEL-DEPLOYMENT-APPROVAL-POLICY.md.
- Implemented a bounded Home/Services content correction for Issue #80: replaced the plumbing service category with educational building-mechanical-systems content linked to /blog; removed the plumbing/building-installation item from Services; aligned shared description, metadata, footer and alt text; preserved homepage composition and canonical brand assets.
- Added regression assertions to prevent commercial plumbing/building-installation claims on Home/Services while allowing adjacent HVAC educational content.
- Commit SHA and exact-head CI outcomes are recorded in the subsequent verification checkpoint. No merge, Vercel deployment, alias/DNS change or Production release.


## Exact-head source/render evidence — code SHA 76c26bb — 2026-12-26

- Web Quality #51934247522 SUCCESS — 45/45 source tests, 0 high-threshold dependency vulnerabilities, ESLint, TypeScript and Next.js production build with 19 routes.
- Browser Quality #51934247526 SUCCESS — 29 passed / 4 expected skips; Chromium axe WCAG 2.2 AA; Firefox/WebKit route and responsive reflow checks.
- Documentation Quality #51934247533 SUCCESS.
- Artifact #17906562274 — 21 screenshots: Home, Services, About, Portfolio, Blog, Contact and preventive-maintenance article at 360px, 768px and 1440px.
- The previous exact-head contrast failure at SHA 042840eb was 2.91:1 for the new educational CTA on a dark section; corrected at 76c26bb to #dbe8f0, and the corrected browser run passed.
- Issue #80 implementation acceptance is met on this code SHA; public service-scope correction and regression tests are included. Keep PR #79 Draft/unmerged.
- No Vercel deployment exists for the new code SHA in the read-only deployment history. PR #79 remains Draft/unmerged. G4 manual acceptance remains open.


## Final scope/accessibility refinement — code SHA 028c7d7 — 2026-12-26

- Header subtitle, Services eyebrow and Twitter metadata now consistently use the approved cooling/heating and related building-mechanical-systems wording.
- Brand-link aria-label includes the visible subtitle; axe no longer reports label-content-name-mismatch.
- Exact-head Web #51935746570 SUCCESS — 46/46 source tests, zero high-threshold dependency vulnerabilities, ESLint, TypeScript, Next.js build (19 routes).
- Browser #51935746584 SUCCESS — 29 passed / 4 expected skips; Chromium axe WCAG 2.2 AA; Firefox/WebKit route/reflow.
- Documentation Quality #51935746588 SUCCESS.
- Screenshot artifact #17907196884 — 21 screenshots at 360/768/1440.
- Issue #80 is closed after acceptance. PR #79 remains Draft/unmerged. No Vercel deployment, merge, alias/DNS change or Production release occurred.


## Exact-head G4 and rendered-evidence checkpoint — 2026-12-27

- PR #79 current head: `72d18c3696c89d3d89ba1743a7f401f577ed1827` (Draft/open/unmerged; base `main`).
- Web Quality #51936153061 — SUCCESS; Browser Quality #51936153012 — SUCCESS; Documentation Quality #51936153069 — SUCCESS.
- Browser job #160576036129 completed setup, Chromium/Firefox/WebKit installation, browser/responsive/accessibility checks and screenshot/trace upload.
- Artifact #17907287290 contains 21 screenshots for seven public route/page types across 360/768/1440. Contact-sheet review and full-resolution sampling of Home desktop and Services desktop completed. No manual screen-reader or 200% zoom/reflow audit is claimed.
- G4 remains IN PROGRESS: screen-reader, 200% zoom/reflow, remaining keyboard/focus and interaction-state review, unavailable original client screenshot comparison, and explicit client/owner visual acceptance are open.
- Issue #42 remains OPEN/BLOCKING; Issue #33 remains OPEN. Eight articles remain L2 / Pending Technical Review without a named qualified reviewer or exact-version publication approval.
- No merge, Vercel deployment, Production release, alias/DNS or hosting mutation. GitHub-hosted `ubuntu-24.04` only.


## Exact-head CI completed — 2026-12-27

Candidate SHA `7192f44b0d90ad13d13c9e5fcdff3b7be57ea48a`: Web #52011375856 SUCCESS; Browser #52011375913 SUCCESS (29 passed / 4 expected skips; axe WCAG 2.2 AA in Chromium; responsive reflow in Chromium/Firefox/WebKit); Docs #52011375984 SUCCESS. Browser artifact #17937295095 is available through 2027-01-09. Automated success does not close manual G4 gates: screen-reader, 200% zoom/reflow, remaining interaction/focus review, original customer screenshot comparison and explicit client/owner visual acceptance. G4 remains IN PROGRESS. Issue #42 and #33 remain open. PR #79 remains Draft/open/unmerged. No backend, merge, deployment, Production or hosting mutation.


| 2026-12-29 | Public CMS integration | Connect public services, articles and portfolio routes to Laravel CMS | PR #88 | Branch feat/88-public-cms-integration; base PR #87 head 7059fb4957698794d206f7bc43979c7008f5d0ea | Added server-only public API client, published-only listing/detail routes, article/portfolio slug redirects, dynamic CMS sitemap, default-off PUBLIC_CMS_CONTENT_ENABLED gate and regression tests. | Implementation and documentation candidate only. CI pending until PR #88 is opened; no PASS claimed. Editorial technical review, host/runtime, media, SMS, intake, Staging, Production and merge remain gated. |


| 2026-12-29 | Public CMS integration | Connect services/articles/portfolio public routes to Laravel public API | PR #88 | Branch feat/88-public-cms-integration; latest head 39c735be31492f590dd38accc106ff2c63f3bfc0 | Server-only no-store client, default-off PUBLIC_CMS_CONTENT_ENABLED, dynamic CMS sitemap, slug redirects, neutral unavailable states, regression tests and docs. | Exact-head Web/Browser/Docs checks pending on latest synchronized head; previous Web/Docs pass is not transferred. No API runtime integration, public content activation or deployment. |
| 2026-12-29 | Backend security | Re-sanitize rich text at public article read boundary | PR #86 | Exact head 94ebab61090fb8c54d2dabe3d895726b064134be; Backend #52485463796; Docs #52485463783 | 68 tests / 2,277 assertions passed on PHP 8.4.29 and MySQL 8.0.46; legacy stored unsafe HTML regression test added. | Exact evidence for that SHA only; later provider-neutral correction/base-sync requires fresh exact-head checks. |
| 2026-12-29 | Notification provider neutrality | Remove implied sms_ir provider selection | PRs #85/#86/#87/#88 | PR85 head c921b228abe0b6d0024f0e9e45775ed8a99cd1ee; PR86 current head e060a1ded5363154f65425bb74b0a9e9c377cbc3; PR87 current head c93f36ac1c4b08940fd1365947953bffda6f407e | OpenAPI provider nullable; Backend returns null; Admin UI shows «انتخاب نشده»; tests and docs updated. | PR85 Docs passed; PR86 latest PHP pass / MySQL running; PR87 Web/Docs passed / Browser running; PR88 exact-head checks pending. No vendor/account/line selected or activated. |
| 2026-12-29 | Skills governance | Reconcile project Skills pin with Company Skills v2 | Project PR #88 | Company PR #42 head caea7a23b4b7f8e1c84561516a280fcc038fa35c; Issue #54 | 50-Skill candidate and Level A/B1/B2 evidence reviewed; Level C, specialist review and owner approval remain outstanding. | No project-local adoption; nine pilot Skills remain pinned. |


| 2026-12-29 | Public CMS exact-head verification | Verify server-side CMS route integration and browser behavior | PR #88 | Code head 67211d314cb6bc01f8b6dbae80ccb282223fb7e | Web #52488384443: 61 tests PASS, 0 dependency vulnerabilities, lint/typecheck/build PASS. Browser #52488384401: 59 PASS / 4 expected skips; Chromium axe WCAG 2.2 AA PASS. Docs #52488384701 PASS. | CMS flag remains false; no API_BASE_URL in CI; live Laravel-to-Next integration is not claimed. Documentation-only head 7c0851ff1a3d0dbe5ef2f1ed2250d83b40a6b20a passed Web, Browser and Docs; no product code changed after the verified code head. |
| 2026-12-29 | Backend exact-head verification | Validate provider-neutral notification and public read sanitizer | PR #86 | Code head a7c0466e6f847b1041734198e624dcc8d822da14 | PHP 8.4.29 and MySQL 8.0.46 each passed 68 tests / 2,278 assertions; Documentation Integrity PASS. | No real provider selected or activated. |
| 2026-12-29 | Admin exact-head verification | Validate provider-neutral notification UI | PR #87 | Code head c93f36ac1c4b08940fd1365947953bffda6f407e | Web 53 tests PASS; Browser 59 PASS / 4 expected skips; Docs PASS. | Automated evidence does not replace manual G4/client acceptance. |


| 2026-12-29 | Notification worker core | Build safe outbox processing without activating SMS | PR #89 | Code head 50da136c9b332c7ebdb4f32ed864db071447c8e5; docs 45c5760a7f3c92bf13cb50cda3ec7474e4f781b5 | PHP 8.4.29 and MySQL 8.0.34 each 75 tests / 2,313 assertions PASS; Docs PASS. | Empty provider registry; fail-closed guard; no schedule or real send. |
| 2026-12-29 | Privacy/media/host baselines | Record data inventory, private media gates and host constraints | PR #88 docs head ba2cc87e9574ac5a40b985d01e0ae7eb72ab1b83 | Web, Browser and Docs PASS | Legal/retention, field encryption, consent, media storage/scanning, SSR, restore and isolation remain OPEN. |


| 2026-12-29 | CMS exact-head and redirect reconciliation | Verify current public CMS candidate and compare redirect lifecycle to RED-005/006 | PR #88 / PR #86 | PR #88 head 9274a45b8159268afcab156661b43775f15c7d5a; PR #86 head a7c0466e6f847b1041734198e624dcc8d822da14 | PR #88 Web #52509249281: 63/63 tests, zero dependency vulnerabilities, lint/typecheck/build PASS; Browser #52509249268: 59 PASS / 4 expected skips, Chromium axe WCAG 2.2 AA PASS; Docs #52509249487 PASS. | Live Laravel-to-Next Staging integration is not tested. Redirect audit found article/portfolio read redirects only; service slug redirects absent; article/portfolio slug+redirect writes are not proven atomic and RED-006 cycle/collision checks are not evidenced. Full redirect acceptance remains OPEN. CMS default-off; no merge/deploy/public activation. |


| 2026-12-30 | Phase 1 requirement traceability | Reconcile client scope against actual source, candidate PRs, tests and gates | Issue #105 / PR #107 | Matrix: `docs/10-roadmap/PHASE-1-REQUIREMENT-IMPLEMENTATION-MATRIX-2026-12-30.md` | 28/28 requirements assessed; public/admin and backend candidates mapped separately. | Traceability coverage is not completion; CMS/intake default-off; separate PR chains unmerged; Issue #42 remains open. |
| 2026-12-30 | Responsive navigation regression | Expand item geometry and short-height tests; reproduce and correct short-viewport overflow | Issue #104 / PR #106 | First failing head `b40e376a6d4dc19301f45d3b8cf06ce90d86e7d5`; corrected head `703f53d8fbff119d9b1c37545642c260f26d8fa4` | Initial Browser Quality #52783166681: 71 passed / 3 failed / 4 expected skips; all 3 failures were the same 320×360 panel-bottom overflow (400px) across Chromium, Firefox and WebKit. | CSS max-height/internal-scroll/sticky-header correction committed; exact-head Browser/Web validation pending at this event entry. No manual visual acceptance. |


| 2026-12-30 | Responsive correction exact-head checkpoint | Verify PR #106 correction and current CI | Issue #104 / PR #106 | Head `5230777409807522e8e4222fb89b87c91820ecb4`; CSS fix `703f53d8fbff119d9b1c37545642c260f26d8fa4` | Web Quality #52784630901 SUCCESS; Browser Quality #52784630832 IN PROGRESS. | Initial run reproduced 320×360 overflow in all three engines; no corrected Browser pass claimed yet. |
| 2026-12-30 | Article publication governance | Track missing qualified technical-review approval gate | Issue #108 / Issues #76, #105 | Eight current educational articles remain L2 / Pending Technical Review | CMS lacks separate qualified-review approval record; no article publication authorized. | Implement revision-bound review approval and keep public content gated. |


| 2026-12-30 | All-route responsive regression expansion | Extend page-level reflow coverage to every public and admin route at 14 viewport widths | Issue #104 / PR #106 | Current head `c02d13785ff0a5b7d5837d0861d82e612ff26a21` | Web Quality #52785306798 SUCCESS; Browser Quality #52785306818 IN PROGRESS. | Previous short-height correction passed on intermediate head (74 passed / 4 expected skips); expanded all-route Browser result pending. PR #103 closed as superseded. |


| 2026-12-30 | Responsive matrix runtime balancing | Replace oversized 14-width all-route loop with seven representative route widths while retaining denser shared-nav geometry | Issue #104 / PR #106 | Current head `06daad36442dc189718a328da34e20b9a32a9d7b` | Web Quality #52786350871 SUCCESS; Browser Quality #52786350886 IN PROGRESS. | Previous 14-width all-route loop hit Playwright per-test timeout due to navigation volume; no layout assertion failure. Short-height fix had already passed on intermediate head. |


| 2026-12-30 | Split admin responsive tests by route | Remove per-test timeout from combined admin route matrix without reducing width coverage | Issue #104 / PR #106 | Current head `388da5eef845d45a4f39e09d534a6a25acdf105e` | Web Quality #52787167306 SUCCESS; Browser Quality #52787167050 IN PROGRESS. | Previous combined admin test timed out in Firefox at 30s during page.evaluate; no layout-bound assertion failure. Current per-route split preserves seven widths. |


| 2026-12-30 | Responsive route matrix and navigation screenshot evidence | Verify all public/admin route reflow and capture open public/admin navigation states | Issue #104 / PR #106 | Validated head `388da5eef845d45a4f39e09d534a6a25acdf105e`; current `15e87d6495f9c0300c482293ed05ec22fd4b4940` | Validated head Web+Browser SUCCESS (95 passed / 4 expected skips). Current head Web #52788386794 SUCCESS; Browser #52788386787 IN PROGRESS. Owner-device visual acceptance remains open. |


| 2026-12-30 | Open navigation screenshot verification | Capture and visually inspect public/admin open-navigation states, including 320×360 short viewport | Issue #104 / PR #106 | Head `15e87d6495f9c0300c482293ed05ec22fd4b4940` | Web #52788386794 SUCCESS; Browser #52788386787 SUCCESS (95 passed / 4 expected skips). Artifact #18256133459. Selected Chromium and WebKit screenshots visually inspected; panel content stays within bounds. Owner-device issue and manual mobile/zoom acceptance remain open. |

| 2026-12-30 | Traceability matrix follow-up for admin requests | Link request list/detail/history implementation candidate and preserve frontend/backend integration boundary | Issue #105 / Issue #109 / PR #110 | Head 75a88493fc0f6fbfcf00116c6bd4561e47dc08bb | Web + Docs Quality SUCCESS; Browser Quality IN PROGRESS. Frontend fixture tests only; backend PR #86 unmerged. |


| 2026-12-31 | Exact-head frontend/backend checkpoint | Reconcile current PR evidence and remaining blockers | Issues #42/#105/#108/#109/#111/#112; PRs #86/#107/#110 | Frontend `8fac79f9598d9cff0b2b4dfb9e2f05e515ebec63`; Backend `a7c0466e6f847b1041734198e624dcc8d822da14` | PR #110 Web #52941649839, Browser #52941649824, Docs #52941649831 SUCCESS. PR #86 Backend #52487859290 and Docs #52487859446 SUCCESS; PHP 8.4/MySQL 8.0 68 tests / 2,278 assertions. | Frontend API fixtures are not live integration. Backend composer.lock is absent and CI uses composer update. Article-review gate and redirect lifecycle remain open; Issue #42 blocks release. No Staging/Production activation. |

| 2026-12-31 | Revision-bound publication gate, private admin review controls and redirect lifecycle | Close Issue #108, remove public draft-preview bypass, and complete RED-005/RED-006 | Issues #108/#112; PRs #113/#114/#115/#116 | Backend #113 head `084921f`; Frontend #114 head `3460501`; Admin UI #115 head `bab6b9a`; Redirects #116 head `30f6388` | PR #113 Backend+Docs PASS; PR #114 Web+Browser+Docs PASS; PR #116 Backend+Docs PASS; PR #115 Web+Docs PASS on prior head, latest exact-head Browser/Web/Docs queued/pending after test corrections. | All eight articles remain non-public; allowlists and article release flags remain off. No Staging/Production. PR #86 composer.lock and Issue #42 remain blockers. |


## Superseding authoritative execution checkpoint — 2027-01-01

### Current canonical article workflow
- PR #113 backend exact head `057d2233b3294ff9950854b5fdb9eefdfd31c18c`: PHP 8.4 and MySQL 8 each passed **75 tests / 2,334 assertions** (Backend Quality #53156482578); Docs #53156482605 passed. Composer lock is committed and installed with `composer install`; locked audit is clear. Technical/editorial allowlists are separate and empty by default; editorial approval must be by a different user; every technical decision/withdrawal clears prior editorial approval.
- PR #115 admin UI exact head `c27c5abbd15444e47633b54fc0903b6976349a0d`: Web #52955157322 PASS; Browser #52955157249 PASS (**106 passed / 4 skipped** across Chromium/Firefox/WebKit); Docs #52955157245 PASS. These are mocked API tests, not live session/CSRF integration.
- PR #114 preview hardening exact head `3460501a7b947eeb41fd5ff2c338de51b91dfb7c`: Web/Browser/Docs PASS; Browser **104 passed / 4 skipped**.
- PR #88 public CMS integration exact head `786db6628325e3f1b8415b148fce91ec7b8c2aaa`: Web/Browser/Docs PASS; Browser **59 passed / 4 skipped**. Sitemap derives only from filtered public API. Frontend and backend public flags remain false.
- PR #116 redirect lifecycle exact head `30f6388f08a1825251a007f792cb6fce1fb74c20`: Backend PHP/MySQL each **78 tests / 2,355 assertions**, Docs PASS. It is based on older PR #113 head `084921ff18e88e92757d16d51bf4a34c59fa29c4` and must be rebased/reconciled onto current PR #113 before integration.
- PR #106 responsive exact head `15e87d6495f9c0300c482293ed05ec22fd4b4940`: Web/Browser PASS (**95 passed / 4 skipped**); exact owner-device clipping remains unresolved.
- PR #110 current head `314022d859983034087092a9921782656149638b` has documentation commits without fresh exact-head CI. Earlier green checks on `b08598d0eba8ea508993136eeb94bc51d60ab4ea` do not validate the current head.
- PR #117 and PR #118 are closed as superseded duplicates. Canonical Issue #108 path is PR #113 + PR #115.

### Release and acceptance boundary
- Issue #42 remains P0 blocking: privacy/retention, auth/session/CSRF/CORS, rate limits, sanitizer/media/storage, AzarOnline runtime/isolation, workers/providers, backup/restore, monitoring and rollback are not evidenced.
- All eight educational articles remain non-public; no reviewer identity/qualification is assumed. Both `PUBLIC_ARTICLES_ENABLED=false` and `PUBLIC_CMS_CONTENT_ENABLED=false` remain off.
- No live API integration, public content activation, Staging or Production deployment is claimed. Staging is delegated once Issue #42 preconditions are evidenced, using isolated synthetic data. Production branch merge/release requires successful Staging acceptance and explicit owner approval.
- Issue #105 remains open; 28-row traceability is not acceptance and no completion percentage is published until each row is reconciled with exact evidence.


| 2027-01-01 | ACDP-01 live-state reconciliation and requirement-matrix refresh | Reconcile PR #110/#113/#115/#119/#124/#126 and update Issue #105 traceability and continuity registers | Issue #105 / PR #107 | Source refs re-read; docs branch commit is being validated by exact-head Docs CI | Existing exact-head Web/Browser/Backend/Docs runs on candidate refs are green as recorded in Current Handoff; new docs-only commit still requires fresh Docs run | No PR merge, Staging, Production, host mutation, public intake, article publication or live provider action. Sprint #94 remains OPEN / NOT ACCEPTED. |


## Production admin session security candidate — 2027-01-01

PR #127 (Issue #42) exact head 285ca0a80b08be4ed94e8a19614618357d0873ba, based on PR #86 head ab7fe13a5f031403a9dcd3722b57fd2440bc2471:
- Backend Quality #53173326273 PASS: PHP 8.4 72 tests / 2,286 assertions; MySQL 8 72 tests / 2,286 assertions.
- Documentation Quality #53173326289 PASS; Composer lock install and locked audit succeeded with no advisories.
- Production admin CSRF/login/logout/identity/protected routes fail closed until HTTPS APP_URL, non-empty APP_KEY, APP_DEBUG=false, database-backed encrypted sessions, Secure cookie, explicit SameSite and positive explicit lifetime, exact HTTPS CORS origins, and explicit non-local Sanctum stateful domains are configured. Wildcard/path-bearing CORS origins and wildcard/localhost stateful domains are rejected.
- The guard does not choose topology-dependent values. No host/env/database/account/deployment was changed. This is source-level behavior only; Issue #42 remains OPEN/P0 pending actual-host and privacy/isolation/operations evidence.
- PR #127 remains Draft/open/unmerged pending independent security review.


PR #127 final exact head 6395c847af0abc7ad4f4e5e8c6bd27f4c1a0daea passed Backend Quality #53174008510 (PHP 8.4/MySQL 8 each 74 tests / 2,290 assertions) and Docs #53174008506. Added regressions reject path-bearing CORS origins and localhost Sanctum stateful domains. Draft/open/unmerged pending independent review; source-level guard only, Issue #42 remains OPEN/P0.


PR #124 service slug route now uses permanentRedirect() for the backend 301 redirect metadata, producing a permanent 308 rather than temporary 307. Exact head 90d8e0d2c6210ebb63021daf67da5a44a015ef15: Web #53174121914, Browser #53174121869 (107 passed / 4 skipped), Docs #53174121935 all PASS. Live API/Staging integration remains open.
