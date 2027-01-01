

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


| 2026-12-30 | Admin request list/detail/history UI | Implement server-filtered request list, private detail, append-only status history, conflict-aware status transition and responsive states | Issue #109 / PR #110 | Branch feat/109-admin-request-detail-history-filters | Frontend-only candidate. API fixture tests are not live backend integration. PR #86 remains unmerged; exact-head CI pending. |

| 2026-12-30 | Admin request workflow retry acceptance | Validate independent detail/history retry and pagination preservation on exact head | Issue #109 / PR #110 | `feat/109-admin-request-detail-history-filters`; SHA `a4a0cbd276c96016c368dad31d9fc0bd3bda6cb2`; Docs #52809327845; Web #52809327765; Browser #52809327746 | Docs PASS; Web dependency audit/source tests/lint/typecheck/production build PASS; Browser 87 executed / 83 passed / 4 intentional skips / 0 failed. Three retry scenarios passed in Chromium, Firefox and WebKit. Artifact #18267816931 uploaded. | Focused retry source review found no additional defect. Vercel exact-SHA and branch Preview lookups returned zero deployments. PR remains Draft/open/unmerged; API fixtures do not prove live Laravel/MySQL integration. No merge/Production/DNS action. |

| 2026-12-30 | Admin dashboard wireframe conformance | Prepare Phase 1 dashboard UI candidate | Issue #111 / Sprint #94 | Base `fa634367fa52053fc4ce6d32e9de144da2d89c76` | Five KPI links, recent-request detail links, mobile cards, Persian status labels, Asia/Tehran dates, empty/loading/error/retry coverage and Playwright regressions added to candidate. | Detached/unpushed; hosted exact-head CI and manual G4 pending. No API/DB change, merge, deployment or release. |

| 2026-12-30 | Content proposals and editorial review mode | Prepare About, service catalogue and eight article drafts for owner/client review | Issue #112 / #108 | Parent `69ab83e38d33583b25208deff9c01143dd0a48a7` | Added six service proposals, proposed About copy, review-only rendering for the eight existing articles and source references. Normal CMS publication flow unchanged. | Detached candidate; not pushed. Owner/client approval, qualified technical review and exact-head CI pending. |

| 2026-12-30 | Candidate rebased to active PR branch | Rebase dashboard and content-review changes onto current PR #110 head | Issue #111 / #112 | `ab560fafe1388323aa84e9ec13f5f526ed609453` | Current candidate HEAD `8d935a241a273e4e076fe4a454249470dfee322d`; branch ancestry is now linear from active PR branch. Homepage service CTAs corrected to avoid missing category anchors; public blog indexing follow policy preserved. | Not pushed; hosted CI and visual QA not run. No deployment or merge. |


| 2026-12-30 | Exact-head CI failure and remediation candidate | Validate pushed content candidate and correct discovered source/test regressions | PR #110 / Issues #111–#112 | `d1ccd30c31cfd3dca3d05ef72b6db9167f785789` | Documentation Quality passed; Web Quality failed 13 source assertions; Browser Quality and Vercel Preview build exposed missing closing brackets in all eight article source arrays. Prepared detached remediation candidate `eac13313c36f9045588a33bfc93e3438dd9821ac`, including syntax correction, explicit dynamic CMS route declarations, accessible disclaimer labelling, and test updates. | Remediation candidate not pushed; exact-head CI and Preview pending exact-SHA approval. No merge or Production release. |


| 2026-12-31 | Remediation candidate refined | Continue development after CI/build failure; prevent follow-on assertion failures and add source provenance regression coverage | PR #110 / Issues #111–#112 | `a07614716bc01276faf0c8386119d41bcb3a4c7a` | Refined detached remediation: normalized metadata assertion formatting, verified About draft remains review-gated, aligned contact-first service copy, and added a regression test for eight labeled/attributed HTTPS source arrays. Static inspection confirms all eight article source arrays are closed and HTTPS-backed. | Candidate remains unpushed and untested by CI; exact SHA approval required. No merge or Production release. |


| 2026-12-31 | Corrected candidate comparison baseline | Keep handoff and progress accounting aligned with the actual pushed feature branch HEAD | PR #110 | `d1ccd30c31cfd3dca3d05ef72b6db9167f785789` | Corrected documentation: `ab560f...` was the pre-content ancestor, while `d1ccd30...` is the actual last pushed HEAD. Candidate `cf2b4d...` was 9 commits ahead / 0 behind with 12 changed files relative to the pushed HEAD, not 12 ahead / 23 files. | Documentation correction only; no new feature-branch push. Latest candidate is the follow-on commit and requires exact SHA approval. |


## Exact-head validation checkpoint — 2026-12-31

- Owner-approved candidate `3571ccf945145812d607e066418450c3e8ba8f07` was pushed to `feat/109-admin-request-detail-history-filters`; branch HEAD was verified at that exact SHA.
- Documentation Quality run #52843292072 passed.
- Web Quality run #52843292227 failed at source tests: 64/65 passed. The only failure is the newly added editorial-source URL assertion, whose regex requires `url:"` without allowing whitespace between the key and value. The eight source arrays contain HTTPS URLs; this is a brittle test matcher, not a missing source URL.
- Prepared detached follow-up candidate `3c73b57da131584f5b137d05e71756093147b61a`, changing the assertion to tolerate whitespace (`url:\\s*"`). This candidate is unpushed and has no CI result.
- Browser Quality #52843292221 was still installing Chromium/Firefox/WebKit at the latest check; its browser tests had not started. Do not claim Browser Quality passed.
- No exact-SHA Vercel Preview was found for `3571ccf...`; because Web Quality failed and the follow-up candidate is untested, no Preview was created for the new candidate.
- Last pushed HEAD remains `3571ccf945145812d607e066418450c3e8ba8f07`. Follow-up candidate `3c73b57...` is not pushed. A new exact-SHA approval is required before any push or Preview creation for it.
- PR #110 remains open/unmerged. No Production deployment, domain/DNS/alias change, merge, or operational activation.


## TypeScript detail-route correction — 2026-12-31

- Exact-head Browser Quality #52843292221 completed with failure. Playwright did not begin: its configured `npm run build` failed during TypeScript checking.
- The Vercel Preview for pushed SHA `3571ccf945145812d607e066418450c3e8ba8f07`, deployment `dpl_448x2QWpwLECxWTbjbnCTJXi72EA`, ended in ERROR (`lint_or_type_error`). The compiler identified two type-narrowing defects: article metadata treated `PublicArticle | { redirect_to: string }` as a published article after a compound conditional; service detail rendering treated `ServiceDraft | PublicService` as a draft based only on the separate `review` query flag. It also exposed narrow literal inference for editorial section arrays.
- Prepared detached code candidate `5c5e22459ae1597ae54d0b3d563a51bcf66aede2`: article metadata now branches on review mode before loading/narrowing the CMS record; editorial drafts are read through typed `getArticleBySlug` returning the shared `Article` type; service detail uses the explicit `isServiceDraft` type guard for draft-only fields and rendering.
- This candidate includes the previous source-test regex correction in its ancestry. It is not pushed and has no exact-head CI result. The Vercel error is tied only to `3571ccf...`; do not infer the new candidate is buildable until its own tests run.
- Relative to the pushed branch baseline `3571ccf...`, the current candidate is 3 commits ahead / 0 behind with 6 changed files. No push has occurred after `3571ccf...`.
- PR #110 remains open/unmerged. No Production deployment, domain/DNS/alias change, merge, or operational activation. Exact-SHA approval is required before pushing this candidate or creating its Preview.


## Follow-on service catalogue type-narrowing correction — 2026-12-31

- A complete review of the Vercel TypeScript diagnostics found a further union-narrowing defect in the Services listing: its `review` query flag was being used to infer whether each mapped item was a `ServiceDraft` or `PublicService`. The compiler correctly rejected direct access to `description` on the draft variant.
- Added an explicit structural type guard (`"description" in item`) before reading CMS-only description fields. This is included in detached code commit `48c8a9029f0c4293abd07f9e35d60a15396d5b69`.
- The current detached candidate is now `48c8a9029f0c4293abd07f9e35d60a15396d5b69`; it includes article metadata/draft type narrowing, service detail type narrowing, Services listing type narrowing, and the whitespace-tolerant editorial HTTPS test.
- Compared with pushed baseline `3571ccf945145812d607e066418450c3e8ba8f07`, this candidate is 5 commits ahead / 0 behind. Exact-head CI has not been run on this candidate; no PASS is claimed.
- The previous exact-SHA Vercel Preview for `3571ccf...` remains ERROR and is not a reviewable site. No Preview was created for the new candidate.
- Branch HEAD remains the pushed `3571ccf...`. The new candidate remains unpushed and requires explicit approval for its exact SHA before push/Preview. PR #110 remains open/unmerged; no Production, merge, DNS/domain/alias or operational activation.


## Exact-head CI follow-up and test-contract corrections — 2026-12-31

- Owner-approved SHA `61385c9dc3e9e3fb3a430c8cfa4ed4cceffc03bf` was pushed to `feat/109-admin-request-detail-history-filters`; branch HEAD was verified at that SHA.
- Documentation Quality #52846563731: SUCCESS.
- Web Quality #52846563715: FAILURE in source tests, 63/65 passed. Two assertions were stale/incorrect: (1) the HTTPS regex expected three slash characters after the scheme instead of two; corrected to match `https://` while allowing whitespace after `url:`; (2) a test prohibited `getArticleBySlug` in the detail route, conflicting with the intended explicit `review=1` noindex-only draft path. Updated the assertion to require the public CMS lookup and separately verify the review-mode draft branch.
- Dependency audit completed before the source-test failure. Lint, typecheck and production build were skipped by workflow fail-fast after the test failure; no pass is claimed for them on this SHA.
- Browser Quality #52846563655 had completed dependency installation and was still installing Chromium/Firefox/WebKit at the latest check; Playwright had not started. No Browser PASS is claimed.
- Prepared detached follow-up commit `3f10b863344cc6f75748e99e89db792c9cbda9f9` containing only the two source-test contract corrections. Static readback verifies both revised assertions. This candidate is unpushed and has no CI result.
- Compared with pushed baseline `61385c9...`: 1 commit ahead / 0 behind / 2 changed files. Latest branch HEAD remains `61385c9...`.
- No exact-SHA Preview exists for `61385c9...`; no Preview was created for the unpushed follow-up. PR #110 remains open/Draft/unmerged. No Production deployment, merge, domain/DNS/alias change or operational activation. Exact-SHA approval is required before push or Preview for the follow-up candidate.


| 2026-12-31 | Exact-head CI remediation | Admin dashboard lint and browser regression failures | PR #110 / Issue #109 | Pushed SHA `e8ac960606f22a429afd8942e8f123d2410b9550`; detached candidate `14007f053a3187a9e33da26c64c7122f248f65b1` | Docs #52847382339 PASS; Web #52847382638 source tests 65/65 PASS then ESLint failure at admin dashboard effect; Browser #52847382283 100 passed / 4 skipped / 3 failed / 1 flaky. Candidate fixes effect-state timing and two responsive/alert locators. | Candidate is unpushed and untested by CI; no Preview. PR #110 remains Draft/open/unmerged. Exact-SHA approval required before push/Preview; no Production, merge, DNS/domain/alias or operational activation. |


## Exact-head dashboard regression and sprint baseline — 2026-12-31

- Branch `feat/109-admin-request-detail-history-filters` exact pushed head `e78a2cf21cbb3192fdf4f5925c27103fa2e2e862`; PR #110 OPEN/DRAFT/UNMERGED; Sprint #94 OPEN/NOT ACCEPTED.
- Docs #52849963732 PASS; Browser #52849963773 PASS (104 passed / 4 skipped, 108 executed, 0 failed; artifact #18282380875); Web #52849963736 FAIL after 65 source tests passed because ESLint `react-hooks/set-state-in-effect` at `src/app/admin/page.tsx:83`. Typecheck and production build were skipped.
- npm audit reported MODERATE minimatch GHSA-p9q2-3w37-w9wr (11.0.0–11.0.24). Track separately from the ESLint blocking failure.
- Browser regression evidence now validates the current request workflow retry and dashboard locator assertions on this SHA; it does not establish live Laravel/MySQL/Sanctum integration, manual iOS Safari, owner-device reproduction or G4 acceptance.
- No Preview, merge, Production, DNS/domain/alias, host or operational activation. Further push/deployment action requires exact-SHA approval.


## Detached P0 remediation candidate — 2026-12-31

- Pushed baseline remains `4e2d32d1da4d9693e1ad59e0453392537f95b293`; PR #110 is OPEN/DRAFT/UNMERGED and Sprint #94 is OPEN/NOT ACCEPTED.
- Exact-head CI on the pushed baseline: Docs #52853803641 PASS; Browser #52853803582 PASS; Web #52853803606 FAIL at dashboard `react-hooks/set-state-in-effect` (65 source tests passed; typecheck/build skipped).
- Prepared detached source candidate `aa4d868f022768d6c1b5e6f2426bc92e3810b3d0` (code commit `a222a91e432509892e139ee40b0df665acaceb77` plus lock correction). It defers initial dashboard state updates to Promise continuations, adds stale-response/unmount guards, preserves explicit refresh/retry behavior, patches nested minimatch to 11.0.31 with nonrecursive matcher 1.1.14 and brace-expansion 5.1.6, and adds a lockfile regression assertion.
- Static inspection and JSON parsing only. No local npm install/tests or exact-head GitHub Actions run. Candidate remains detached/unpushed; exact-SHA approval and Vercel Preview-suppression verification are required before push. No merge, Preview/Production, DNS, host or operational action.


## Candidate lockfile correction — 2026-12-31

A final readback found that the previous detached docs synchronization tree had retained the earlier brace-expansion 5.1.4 entry despite the prior lock-correction commit in its parent chain. This has now been corrected in the new detached candidate `d3f11774b081063e713fcb88f1d38357f0b229aa`: minimatch 11.0.31 requires `@isaacs/nonrecursive-glob-match@^1.1.14` and `brace-expansion@^5.1.6`; the lockfile now pins matcher 1.1.14 and brace-expansion 5.1.6 with matching registry integrity values. Root minimatch 3.1.5 remains unchanged. The regression test now asserts both exact versions and dependency ranges. JSON/static readback confirms the candidate tree; npm ci/audit and all CI remain NOT RUN.


## Authoritative exact-head validation — 2026-12-31

- Exact pushed branch and PR #110 head: `ded84461c3d0f2b1a645a56f995b93f4c7d13553`.
- Web Quality #52858085613: SUCCESS — `npm audit --audit-level=high` found 0 vulnerabilities; 66/66 source-level tests passed; ESLint passed; TypeScript passed; Next.js production build passed.
- Browser Quality #52858085596: SUCCESS — 108 Playwright tests across Chromium, Firefox and WebKit; 104 passed, 4 expected skips, 0 failed. Chromium axe WCAG 2.2 AA passed; Firefox/WebKit axe cases were expected skips.
- Documentation Quality #52858085565: SUCCESS — 7 Python documentation/policy tests passed; required-file, UTF-8 and local-link validation passed.
- Browser evidence artifact #18285182229 (`dama-gostar-browser-evidence`) is attached to this exact SHA. It contains 18 public screenshots (About, Blog, Contact, Home, Portfolio, Services at 1440/768/360 widths); no trace files or admin screenshots. The inspected Home, Services and Contact captures show coherent RTL responsive layout. Services intentionally remains in a prepared/pending-content state; proposed service content is not public until owner/client approval.
- Non-blocking maintenance warnings: Node 20 action deprecation notices, runtime/dependency deprecations (`punycode`, `url.parse()`) and one npm cache reservation race. None failed CI.
- PR #110 remains OPEN/DRAFT/UNMERGED; Sprint #94 remains OPEN/NOT ACCEPTED. #109 is not accepted without live Laravel/MySQL/Sanctum integration and persistence evidence. #111/#112 still require manual rendered/accessibility/content review and owner/client G4. No merge or deployment.
### Event record
The exact owner-approved candidate was pushed using an expected-head lease from `4e2d32d1da4d9693e1ad59e0453392537f95b293`. GitHub readback confirmed branch and PR head at `ded84461c3d0f2b1a645a56f995b93f4c7d13553`. All three exact-head CI workflows passed; browser artifact was downloaded and inspected. No deployment, merge or operational activation occurred. Notion and GitHub issue checkpoints were synchronized. Repository documentation follow-up is prepared as a separate detached candidate and awaits exact-SHA approval.



## Execution protocol adoption and current evidence — 2027-01-01

- Owner authorization now covers ordinary engineering and all non-Production branch/PR, CI, Preview and eligible Staging actions when the technical agent judges them correct and compliant. Explicit owner approval remains mandatory for Production-branch merge and Production release after successful Staging validation, defect closure, independent review and final product acceptance.
- Project Rules, Development Workflow and Vercel Deployment Policy were updated to supersede the 2026-12-26 per-SHA pre-Production push/Preview approval restriction.
- PR #110 branch current head at the governance update: `d571b868f1595895c9dc84893b258a43c60b21a5`; PR remains OPEN/DRAFT/UNMERGED and Sprint #94 remains OPEN/NOT ACCEPTED.
- New admin request-list stale-response guard and Playwright regression are included. Exact-head CI has not been observed for the new candidate chain; prior green checks belong to earlier SHA `ded84461c3d0f2b1a645a56f995b93f4c7d13553` only.
- No local test, Staging or live Laravel/MySQL/Sanctum integration result is claimed. Do not accept #109/#110 or close Sprint #94 until current exact-head CI, independent review, manual UX/accessibility and live integration evidence are complete.
- Execution path follows M0–M7: baseline/governance; frontend acceptance; backend contract/reproducibility; CMS/content; live integration; security/operations; isolated Staging and final acceptance; Production only after explicit owner approval.


## Authoritative continuation checkpoint — 2027-01-01

### Current evidence
- PR #110 `feat/109-admin-request-detail-history-filters`: code head `b08598d0eba8ea508993136eeb94bc51d60ab4ea` before this documentation synchronization. Web Quality #53145986531 SUCCESS (66/66 source tests, 0 npm audit vulnerabilities, ESLint, TypeScript and production build passed). Browser Quality #53145986435 SUCCESS: 107 passed / 4 skipped across Chromium, Firefox and WebKit; the stale-response race regression passed in all three engines. Browser evidence artifact #18403972376. Documentation Quality #53145986472 SUCCESS. PR #110 remains OPEN/DRAFT/UNMERGED; no Staging or live Laravel integration is claimed.
- PR #86 backend candidate current head `ab7fe13a5f031403a9dcd3722b57fd2440bc2471`: committed `apps/api/composer.lock` is now present. Backend Quality #52955864571 SUCCESS; PHP 8.4 exact-head job ran `composer validate`, committed-lock check, `composer install`, `composer audit --locked` and 68 tests / 2,278 assertions. MySQL 8 merge-candidate job passed 68 tests / 2,278 assertions. Documentation Quality #52955864581 SUCCESS. The earlier missing-lockfile / composer-update blocker is superseded and closed for this candidate; PR #86 remains Draft/open/unmerged.
- PR #106 Issue #104 responsive-navigation candidate head `15e87d6495f9c0300c482293ed05ec22fd4b4940`: Web Quality #52788386794 SUCCESS; Browser Quality #52788386787 SUCCESS (95 passed / 4 expected skips across Chromium, Firefox and WebKit; artifact #18256133459). Automated short-viewport/menu geometry regressions passed. Owner-device clipping report is still not reproduced without the owner's device/browser/viewport evidence; PR #106 remains Draft.

### Open gates and decisions
- Issue #42 remains OPEN/BLOCKING. The Composer reproducibility sub-gate is closed for PR #86, but legal/privacy/retention, actual AzarOnline Node/Passenger/SSR and worker/private-storage capabilities, Dama/Otragh isolation, Sanctum/CSRF/CORS/session/rate limits, media policy, SMS provider/worker, backup/restore, monitoring/rollback, Staging and final acceptance remain open.
- Issue #108 remains OPEN: eight educational articles stay non-public. A separate qualified technical-review record bound to exact content revision, eligibility policy, audit history and publication enforcement is still required. No reviewer identity or qualification is invented.
- Issue #105's 28-row requirement/evidence matrix has not yet been fully reconciled. Do not publish a project completion percentage until implementation, integration, tests, Staging and acceptance evidence are mapped row by row against M0–M7.
- PR #110, #86, #87, #88, #89 and #106 remain separate Draft/open candidates; no Production branch merge, Production deployment, domain/DNS/alias cutover, provider activation or live customer operation occurred.

### Execution order
1. Complete PR #110 and PR #106 independent/manual review without weakening tests; retain the owner-device reproduction boundary.
2. Implement Issue #108 as a fail-closed technical-review gate across API, data model, admin UI and public listing/sitemap; keep all eight articles non-public until qualified review and separate editorial approval are recorded.
3. Reconcile Issue #105's evidence matrix and M0–M7 dependencies; continue Issue #42 host/privacy/security/operations evidence in parallel.
4. Only after all applicable Issue #42 pre-Staging prerequisites are evidenced, deploy an isolated Staging candidate with synthetic data and run behavioral regression, backup/restore, rollback and independent acceptance.
5. Production branch merge/release remains frozen until Staging acceptance and explicit owner approval for the exact SHA and release plan.

This checkpoint is a documentation synchronization, not a release or acceptance declaration. The final PR branch SHA after the documentation commits must receive fresh applicable exact-head GitHub-hosted CI; prior CI results do not carry forward to that new SHA.


## Autonomous continuous development checkpoint — 2027-01-01

### Exact current PR #110 evidence
- Current branch head before this documentation commit: `314022d859983034087092a9921782656149638b` (includes the request list/detail/history, dashboard alignment for Issues #109/#111, stale-response race guard, governance and continuity updates).
- Web Quality #53150361112 — SUCCESS: source tests **66/66**, dependency audit **0 vulnerabilities**, ESLint, TypeScript and Next.js production build all passed.
- Browser Quality #53150361163 — SUCCESS: **107 passed / 4 skipped / 0 failed** across Chromium, Firefox and WebKit. Browser regression includes dashboard links/states, request list/detail/history, responsive behavior, accessibility and stale-response protection.
- Documentation Quality #53150361127 — SUCCESS.
- These runs validate the exact SHA above only. The new documentation commit will require fresh exact-head checks. PR #110 remains Draft/open/unmerged; browser tests use mocked API responses and do not establish live Laravel/MySQL/Sanctum integration.

### Reconciled active work and dependencies
- Issue #109 request management and Issue #111 dashboard have implementation candidates in PR #110; they remain open pending independent review, API contract/live integration evidence and manual G4.
- Issue #108 publication gate is implemented as a backend candidate in PR #113 (PHP 8.4/MySQL 8 each 75 tests / 2,334 assertions; Docs pass) and admin UI candidate PR #115 (Browser 106 passed / 4 skipped; Web/Docs pass). Both reviewer allowlists and both public CMS switches remain empty/false; eight educational articles remain non-public.
- PR #114 removes unauthenticated draft preview paths and passed exact-head Web/Browser/Docs; Browser 104 passed / 4 skipped.
- PR #88 public CMS integration passed exact-head Web/Browser/Docs; Browser 59 passed / 4 skipped. Public sitemap is derived from filtered API content; CMS flags remain off.
- PR #116 redirect lifecycle candidate has 5 commits / 10 files and passed PHP/MySQL (78 tests / 2,355 assertions) plus Docs on its old base. It is not rebased onto current PR #113 head `057d2233b3294ff9950854b5fdb9eefdfd31c18c`; it must be reconciled and revalidated before integration.
- PR #86 committed Composer lock and locked install/audit have passed (PHP/MySQL 68 tests / 2,278 assertions each; Docs pass); it remains open/draft and requires independent review and downstream integration.
- Issue #104 remains open because owner-device clipping cannot be reproduced without the owner's device/browser/orientation/viewport evidence; generic responsive CI is not a substitute.
- Issue #105's 28 rows are traceability only, not 28 accepted features or a defensible completion percentage. Reconcile against current source, exact-SHA tests, live integration and G4 evidence before publishing progress.

### Release boundaries
- Issue #42 remains OPEN/BLOCKING for legal basis/privacy/retention, actual AzarOnline Node/Passenger/Next SSR and worker/private-storage capability, Dama/Otragh process/filesystem/database/secrets isolation, Sanctum/CSRF/CORS/session/rate limits, private media controls, provider/worker approvals, backup/restore, RPO/RTO, monitoring, incident response and rollback.
- No Staging or Production deployment is claimed. Staging is delegated once Issue #42 pre-Staging prerequisites are evidenced, with isolated synthetic data only. Production branch merge/release remains frozen until Staging tests, manual acceptance and explicit owner approval for the exact SHA and release/rollback plan.
- All open PRs remain unmerged; no public content, real customer intake, live SMS/provider, DNS or hosting activation occurred.

### Next execution order
1. Continue independent review and API-contract reconciliation of PR #110; keep #109/#111 open until accepted.
2. Rebase/reconcile PR #116 redirect lifecycle onto current PR #113 without losing approval hardening; rerun PHP, MySQL and Documentation Quality on the exact new head.
3. Integrate the PR #113/#115/#114/#88 content flow and prove live session/CSRF, empty-allowlist denial, stale-revision invalidation, public list/detail/category/sitemap exclusion, and redirect behavior in isolated Staging after #42 gates.
4. Continue Issue #112 route-to-wireframe-to-data/API-to-test conformance and Issue #105 evidence mapping; preserve fail-closed behavior and approved scope.
5. Close remaining Issue #42 operational/security gates with evidence before requesting Staging acceptance.

This checkpoint records current evidence and does not declare Sprint #94, any PR, or the product accepted. No completion percentage is asserted because the weighted M0–M7 evidence denominator is not yet reconciled.
