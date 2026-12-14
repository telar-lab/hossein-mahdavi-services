# Dama Gostar — Home Page Composition v1

**Status:** Implementation-ready composition proposal; copy/service claims remain approval-gated.  
**Recommended direction:** Architectural Cinema + Editorial Engineering Journal.  
**Language:** fa-IR / RTL.

## 1. Design intent

The Home page should behave as a clear entrance to a real building-systems business. It must create a memorable first impression, immediately name the business category, offer useful routes by customer need, explain the difference between broad service areas, and make the next step obvious.

The page should feel rich because of its composition, imagery, typography and information hierarchy—not because every section has a carousel, floating card or animated decoration.

## 2. Desktop composition (1440px reference)

### Header — compact, persistent
- Height target: 76–84px.
- RTL brand lockup at the right; nav in the center; one primary contact action at the left.
- Main nav: خدمات، نمونه‌کارها، دانش و راهنما، درباره دما گستر، تماس.
- The services menu may expose confirmed categories; no unapproved service link.
- Header is sticky only after testing viewport space and focus behavior.
- Phone number is visible as a secondary quick action only if it does not compete with the main CTA.

### Section 01 — Signature cover (approx. 620–700px)
- Full-width navy stage with a large editorial residential/building-services image showing a real air-conditioning or heating system (illustrative, not a Dama Gostar project) occupying roughly 58–64% of the visual field.
- RTL copy field: category eyebrow, one concise H1, two-line supporting copy, primary call action and quiet service-discovery link.
- The image crop must leave enough quiet area for the copy; use an overlay only as needed for contrast.
- A small technical index label may identify the section, but no fake engineering data, measurements or project code.
- A narrow brand baseline at the bottom may state the verified business category, not service-area claims.

### Section 02 — Need selector (approx. 190–230px)
- A light surface that visually breaks the hero.
- Intro label and question on the RTL side.
- Four horizontal task choices: سرمایش، گرمایش، تأسیسات مکانیکی ساختمان، سرویس و بررسی تجهیزات.
- Each choice includes a short explanation, simple line icon/number and a clear arrow/route.
- If a service category is not confirmed, it stays hidden rather than appearing as a disabled teaser.

### Section 03 — Cooling feature (approx. 520px)
- Asymmetric split: image around 55%, copy around 45%.
- Cool blue cue used with a text label, never color alone.
- H2, 2–3 short paragraphs or one paragraph plus a small “چه اطلاعاتی آماده کنید؟” list.
- CTA opens the cooling detail page or phone action; no generic dead link.
- The image is editorial/illustrative unless a real approved project image exists.

### Section 04 — Heating feature (approx. 520px)
- Reverse the previous image/copy balance to create a different rhythm.
- Warm orange cue is restrained and accompanied by explicit “گرمایش” text.
- H2, short explanatory copy, useful preparation information and CTA.
- Avoid identical repeated card geometry.

### Section 05 — Building systems feature (approx. 480–560px)
- A wider architectural/diagram-led composition.
- Show a conceptual building section or mechanical-room visual; label conceptual diagrams as illustrative.
- Copy explains the role of building mechanical systems in broad terms without claiming design/supervision/contracting capabilities not confirmed.
- CTA: طرح موضوع پروژه.

### Section 06 — Service / maintenance feature (approx. 430–500px)
- Editorial horizontal row or close-up image with text panel.
- Explain the kind of information that helps identify an equipment issue.
- Safety note must be technically reviewed before publication.
- CTA: تماس برای بررسی دستگاه.

### Section 07 — Start the conversation (approx. 300px)
- Three steps: شرح نیاز → بررسی اولیه → هماهنگی گام بعد.
- Clearly framed as a proposed communication sequence, not a guaranteed visit, quote turnaround or delivery promise.
- Use numbered markers and a connecting line; animate only when the section enters view.

### Section 08 — Useful preparation panel (approx. 300px)
- Two-column composition: concise heading and explanation, plus checklist.
- Checklist: city/area, building use, device/system type, issue/goal, preferred contact time.
- The list gives practical value and supports a meaningful call.

### Section 09 — Knowledge feature (approx. 400px)
- One featured technical guide with a large editorial image and a short abstract.
- Additional article links only if reviewed, published and genuinely useful.
- No fake article archive, byline, author credentials or publication dates.

### Section 10 — Contact close (approx. 260px)
- Dark navy panel, one H2, short invitation, phone 09054945338 and confirmed business hours.
- One dominant call action; do not repeat competing forms or duplicate the phone CTA in adjacent modules.
- Do not display WhatsApp, map, address or service-area list until verified.

### Footer
- Brand lockup and verified one-sentence introduction.
- Navigation groups: مسیرهای اصلی، حوزه‌های فعالیت (only active pages), ارتباط.
- Phone and hours.
- Privacy/terms links only when actual policy pages exist.
- No social placeholders, map widget, certification strip or fabricated address.

## 3. Mobile composition (390px reference)

Mobile is a separate art direction, not a compressed desktop layout.

### Header
- 64–72px high.
- Brand mark/name on the right, phone action and menu trigger on the left.
- Keep menu navigation shallow; services are a simple list, not a multi-level mega menu.
- Menu opens as a clear panel with Escape handling, focus restoration and visible close control.

### Hero
- Compact eyebrow and H1 appear before or over a carefully cropped image.
- H1 should fit within 3–4 short lines without tiny type.
- Primary contact CTA is visible in the first viewport where feasible.
- Image is full-bleed or a strong framed panel beneath the copy; avoid a small thumbnail card.
- No animated text that delays reading or CTA access.

### Need selector
- Four full-width rows with icon/number, title and short helper line.
- Each row has a large touch target and a visible arrow.
- Avoid a 2×2 card grid if it creates cramped Persian copy.

### Service features
- Stack image first, then text; vary crop and section background to preserve rhythm.
- Keep each service description to a readable paragraph plus one small useful list.
- Do not use horizontal carousels for essential service navigation.

### Process and preparation
- Vertical numbered steps with a simple connector.
- Preparation checklist is a clear list; no two-column text layout on narrow screens.

### Knowledge and contact
- Feature one article with a strong image and readable excerpt.
- Contact close uses a full-width call action and clearly formatted phone/hours.
- Footer navigation becomes collapsible only if necessary; otherwise use simple stacked groups.

## 4. Responsive behavior and image rules

- Reference widths: 360, 390, 640, 768, 900, 1024, 1280 and 1440 CSS pixels.
- No horizontal overflow; no fixed-height sections that clip Persian text.
- Images use explicit aspect ratios and responsive crop positions.
- Hero image may be prioritized as LCP; below-fold images lazy-load.
- No critical text embedded in images.
- Generated images must be labelled or art-directed so they cannot be mistaken for Dama Gostar project evidence.
- All sections must remain meaningful with images disabled or slow to load.

## 5. Motion mapping

| Section | Motion | Constraint |
|---|---|---|
| Header | No entrance delay; subtle state change | Keyboard state always visible |
| Hero copy | Very short fade only | CTA immediately available |
| Hero image | One-time opacity / mask reveal | No forced parallax |
| Need selector | Group reveal, short stagger | Rows remain visible without JS |
| Service features | Image + copy reveal together | No repeated replay |
| Process | Connector line reveal | Must not imply live progress |
| Knowledge feature | Image reveal once | No autoplay |
| Contact close | Static or subtle fade | Phone link always accessible |

Use the motion tokens and reduced-motion behavior in DAMA-GOSTAR-MOTION-AND-COMPONENT-SPEC-V1.md.

## 6. Content and publication dependencies

Before enabling each service feature/link:
- confirm exact service name and scope;
- confirm whether installation, startup, maintenance, troubleshooting, repair or execution is offered;
- confirm whether the page may be public;
- approve final Persian copy and metadata;
- confirm relevant image provenance and publication rights.

Until then, use the broad verified business-category statement and direct phone contact. Do not expose unapproved detail pages in navigation, sitemap or structured data.

## 7. Acceptance review

Review a full-page desktop and mobile render, not only the hero. Confirm:
- first-impression clarity;
- visible need-based routes;
- content depth and unique section rhythm;
- legible Persian typography and bidi-safe phone display;
- clear primary CTA and verified contact facts;
- no fabricated proof or unsupported service claims;
- keyboard/focus, screen reader, reduced motion and zoom/reflow behavior;
- image performance and no layout shift.

This document is a composition proposal ready for implementation planning; final copy/service publication approval and rendered visual QA remain separate gates.

## Business-positioning correction — 2026-12-14

Visuals and motion must represent residential/building services: air conditioners, heating packages, building plumbing and ordinary building mechanical systems. Do not use industrial plants, factory equipment, large industrial HVAC scenes or imagery that implies an industrial contractor. Any generated imagery is illustrative, never evidence of completed Dama Gostar work.


## 8. Owner correction — building-services business, not industrial contractor

The owner clarified that Hossein is approximately 20 years old with around 2–3 years of practical experience. This is internal context only; do not publish his age or overstate company history. The business is a young, hands-on building-services provider, not an industrial contractor or large engineering group.

Use these grounded content priorities in the composition:
1. کولر گازی — نصب، سرویس و تعمیر
2. پکیج و سیستم‌های گرمایشی — نصب، سرویس و تعمیر
3. لوله‌کشی ساختمان
4. سایر تأسیسات ساختمانی only where Hossein confirms the exact work

The four broad service features in the earlier storyboard must be mapped to these actual building/residential tasks. Do not make a generic industrial mechanical-systems feature. Avoid claims of industrial work, large-scale engineering, project execution at scale, extensive engineering consultancy or energy savings.

Suggested hero copy:
- Eyebrow: دما گستر | خدمات تأسیسات ساختمانی
- H1: آسایش خانه، با رسیدگی درست به سیستم‌های سرمایش و گرمایش آغاز می‌شود.
- Supporting copy: دما گستر خدمات نصب، سرویس و تعمیر تجهیزات سرمایشی و گرمایشی ساختمان، از جمله کولر گازی و پکیج، و خدمات مرتبط با تأسیسات ساختمانی را ارائه می‌کند. برای بررسی نیاز ساختمان یا دستگاه خود تماس بگیرید.

Suggested Home feature rhythm:
- کولر گازی و سرمایش (full-width image + practical explanatory copy)
- پکیج و گرمایش (reverse editorial feature)
- لوله‌کشی و تأسیسات ساختمان (detail-led image + confirmed scope)
- سرویس و تعمیر (symptom/need-led explainer)
- Useful guide: how to prepare information before calling

All detailed service claims remain subject to final confirmation by Hossein. The original source introduction is in docs/01-product/DAMA-GOSTAR-CONTENT-BASELINE.md §2 and was supplied by Hossein in the initial project conversation. The provisional name in that draft was «کرماکستر»; the project owner confirmed «دما گستر» as the canonical public brand spelling and spacing on 2026-12-14.

 
## Implementation addendum — symptom-led service discovery (2026-12-14)

The Home page now includes a dedicated service/maintenance discovery section after the preparation panel. It asks visitors to describe observable symptoms (reduced cooling/heating, changed operating sound, failure to start/continue, or visible moisture/leakage) and provides short prompts that make a phone conversation more useful.

The copy explicitly states that a single symptom does not establish a fault cause. It does not provide remote diagnosis, promise repairability, or imply emergency response. The section uses a responsive two-column editorial layout on desktop and a stacked layout on narrow screens, with direct phone contact as the next step.

This is a user-task improvement to the service journey, not evidence that every equipment type or repair task is confirmed. Detailed service scope remains subject to client approval.
