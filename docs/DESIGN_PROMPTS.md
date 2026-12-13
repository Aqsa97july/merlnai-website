# Merln AI: Design System, Components, Animation and Robots (prompt pack for Claude Code)

Written as an expert UI/UX and motion designer's brief. Save this file as `docs/DESIGN_PROMPTS.md` in the project folder (next to `docs/BUILD_BRIEF.md`). The three prompts below are short because this file is the spec: every prompt tells Claude Code to read it first, and the appendices are binding.

## How to use
1. Put this file in `docs/`. Open Claude Code in the project root.
2. Paste **Prompt 1** (audit, then reusable components). Review the `/design-system` gallery page it builds. Approve or send notes.
3. Paste **Prompt 2** (animation engine and robot rig, with 3 pilot scenes). Review. Approve.
4. Paste **Prompt 3** (all scenes and pages, in batches). Review each batch before the next.

Never paste two prompts at once. Each one ends at a gate where Claude Code must stop.

## Decisions made for you (change any before pasting)
1. **Dark-first with boxes.** The site becomes dark with a box (bento) layout, built from the same Pearl palette. Pearl stays the brand; its dark neutrals are used as the page, and Pearl itself becomes text and light surfaces. Long-form pages (blog articles, legal pages) stay on the light Pearl theme for readability. The team finalized Pearl as a light brand, so confirm this shift with them.
2. **Plum is not a text colour on dark.** Measured: plum `#6B3F73` on the dark surfaces is about 2:1 (fails). Lilac `#B79BB8` is about 6.7:1 on box surfaces and 7.3:1 on the deep page background. So on dark: Lilac for text accents, icons and lines; Plum only for filled buttons (Pearl text on Plum is 7.25:1) and glows.
3. **Reusable components forces Astro now.** The site is about 40 static HTML files with the header and footer copied into each. Real reusable components need a component framework. Astro pre-approved (static output, no React, no framework runtime, same URLs). It is migrated first with visual parity, before any redesign.
4. **All 20 animation styles are used, but tamed.** Each style lives inside one box's artwork area, recoloured to the palette. No style ever changes the page's typography, borders or layout. The loud ones (Comic book, Neo-brutalism, Pixel art, Art deco, Bauhaus, Retro VHS) are small and used once or twice.
5. **Robots: one original rig, 18 role kits.** One sleek orb-style bot built from the logo (ring head, M face). Only props change per service, so it is cheap to build and consistent. Not cartoon mascots.
6. **No 3D libraries and no animation libraries.** Inline SVG, CSS, Web Animations API, Canvas 2D. Heavier effects must be lazy-loaded and approved first.

---

# THE PROMPTS

## Prompt 1: audit, then reusable components (do this now)

```text
Read CLAUDE.md, docs/BUILD_BRIEF.md, docs/FACTS_NEEDED.md and docs/DESIGN_PROMPTS.md. The spec in DESIGN_PROMPTS.md is binding, including its appendices. Work as an expert UI/UX designer and front-end engineer. Do the steps in order and stop at the gate.

STEP 0. Append the "Owner decisions" block (Section 1 of the spec) to CLAUDE.md under "## Owner decisions (override earlier text)". Change nothing else in CLAUDE.md.

STEP 1. Audit the existing site. Make no site changes. Inspect every page in both languages, the CSS, JS, assets, schema and sitemap. Write reports/design-audit.md: (a) every repeated UI piece (header, footer, buttons, cards, cookie banner, form, accordion) and how many HTML files duplicate it; (b) current tokens versus spec Appendix A; (c) animation inventory: each effect, where it lives, performance risk, reduced-motion handling; (d) what the dark restyle changes; (e) risks. Save baseline screenshots (EN and IT, 1440/768/390 px) in reports/baseline/. Commit.

STEP 2. Migrate to Astro with parity. First write reports/migration-plan.md (folder structure, i18n routing, localized slug map, how each current script becomes a module, redirects). Then migrate: static output, no React, same URLs, same look. Move all strings to src/i18n/en.ts and src/i18n/it.ts, and company facts to src/site.config.ts (unknown facts stay as [brackets]). Verify the sitemap URL set is identical, hreflang pairs intact, screenshots match the baseline, no console errors. Commit "refactor: astro parity".

STEP 3. Tokens, type and theme. Implement Appendix A in src/styles/tokens.css: dark-first default, data-theme="light" for articles and legal. Self-host Instrument Sans (variable, Latin subset, woff2, preload the 600 weight, font-display swap). Build the type scale as tokens. Add tools/contrast.mjs that fails the build on text under 4.5:1 or UI boundaries under 3:1.

STEP 4. Build the reusable components in this order, each with props, variants, states, both languages and accessibility, specified in Section 3: Logo (animated), Button, Header (with LangSwitch, Solutions menu and mobile sheet), Footer, Box, Section/Eyebrow/Heading, Reveal, Field and Form, Accordion, CookieBanner, Seo and JsonLd. Re-skin all existing pages with them (home, solutions, custom, about, blog, contact, legal, 404). Do not add scenes or robots yet.

STEP 5. Gallery and gate. Build /design-system (noindex, outside the sitemap and nav) showing tokens, the type scale, every logo variant x tone x animation mode, every button variant, size and state, header and footer states, boxes, form fields, accordion and cookie banner. Run build, html-validate, axe and Lighthouse. Save screenshots at 1440/768/390 px, EN and IT, to reports/step5/. STOP and report using the report format in Appendix G. Do not start scenes or robots.
```

## Prompt 2: animation engine and robot rig (after Prompt 1 is approved)

```text
Read CLAUDE.md and docs/DESIGN_PROMPTS.md (binding), then reports from Prompt 1. Do the steps in order and stop at the gate.

STEP 1. Build the scene engine described in Section 4: one shared requestAnimationFrame ticker; scenes start only when visible and stop when off-screen or the tab is hidden; reduced-motion renders a single static frame; low-power mode (data-saver, weak CPU) uses a lite variant; shared pointer position exposed as CSS variables; each scene server-renders a static SVG/HTML poster so the page works without JavaScript. Scene scripts load lazily (dynamic import when near the viewport).

STEP 2. Build the Bot rig from Section 5 and Appendix E as src/components/Bot.astro: one SVG rig, parts, states (idle, working, success, alert), idle animations, look-at-cursor, blink. Build three role kits as a pilot: Voice, WhatsApp-Clinic, CRM.

STEP 3. Build three pilot scenes: the Home hero (Wireframe 3D + Particles + Kinetic type with the Merln core bot), the Voice Agents scene (Neon glow), the CRM scene (Neo-brutalism). Together they cover the easy, medium and loudest cases. Show the loudest one is tamed to the palette.

STEP 4. Add a Scenes section to /design-system with the three pilots and the engine states (playing, paused, reduced-motion, lite). Measure: CLS, main-thread long tasks, JS size gzipped, frame rate on a throttled CPU (4x slowdown), battery-friendly behaviour. Save results to reports/step-p2/. STOP and report (Appendix G).
```

## Prompt 3: all scenes and pages (after Prompt 2 is approved, one batch at a time)

```text
Read CLAUDE.md and docs/DESIGN_PROMPTS.md (binding). Build the scenes and finish the pages in the batches below. Use Appendix C (18 services) and Appendix D (home sections) as the scene map, Appendix B for each style's recipe and Appendix E for the robots. After EACH batch: build, axe, Lighthouse, screenshots at 1440/768/390 px in EN and IT, then STOP and report (Appendix G) and wait for my go-ahead.

BATCH A: home page sections 1 to 11 (Appendix D).
BATCH B: Run pages: websites and apps (services 1, 2), business systems (3, 4), CRM (5).
BATCH C: Capture pages: voice agents (6), lead capture with website chatbots and Meta lead management and social automation (7, 11, 12), WhatsApp assistants (8, 9, 10).
BATCH D: Industries page with the six industry agents (13 to 18) and the home industries band.
BATCH E: About, Contact, Blog (halftone covers and article pages), custom solutions, 404, final CTA; then a full QA pass (keyboard, screen reader notes, reduced motion, no-JS, slow 3G, Safari and Firefox).

Rules for every batch: do not rewrite copy; take all text from src/i18n and docs/copy; no new claims; both languages in the same commit.
```

---

# THE SPEC

## 1. Owner decisions (Claude Code appends this block to CLAUDE.md in Prompt 1, Step 0)

- The site is **dark-first**, built from the Pearl palette. Page backgrounds use the dark neutrals in Appendix A; Pearl `#F4F1F3` is the text colour on dark. Blog articles and legal pages use `data-theme="light"` (Pearl background) for reading.
- The layout is **boxes**: a bento grid of dark rounded boxes, each holding one idea, and many holding an animated scene.
- On dark, **Lilac** `#B79BB8` carries text accents, icons and lines. **Plum** `#6B3F73` is used only as a fill (buttons, glows). Plum text on dark fails contrast (about 2:1) and is forbidden.
- **Astro** is approved (static output, no React, no framework runtime, identical URLs). It is migrated first with visual parity.
- All **20 animation styles** from the style list (Appendix B) are used, inside box artwork only, recoloured to the palette. Each style appears at least once. No two adjacent sections use the same style.
- **Robots** use one original rig built from the logo (Appendix E): 18 role kits, one per service. No stock robot art, no existing mascots, no platform logos (WhatsApp, Meta, Facebook, Instagram, Shopify) in scenes: use generic glyphs.
- No animation or 3D libraries without written approval. JavaScript budget: under 40 KB gzipped for the whole site, with each scene module under 6 KB gzipped and loaded lazily.
- No fake numbers anywhere, including decorative dashboards and counters: use abstract bars and neutral labels, never invented digits.

## 2. Design principles (the "why")

1. **One idea per box.** A box states one pain or one outcome in one line. If a box needs a paragraph, the paragraph is wrong.
2. **Show the product, not words.** The animated scene proves what the solution does (a call being answered, a card moving across a pipeline) faster than copy can.
3. **Calm confidence.** Dark, quiet, precise. Motion is smooth and purposeful, never frantic. Legacy brands move less and mean more.
4. **Depth through restraint.** A single accent colour, one glow source per viewport, generous spacing, consistent radii.
5. **Pain, solution, outcome rhythm.** Problem sections feel slightly unsettled (glitch, noise); solution sections feel resolved (clean, smooth). The motion tells the story.
6. **Every animation earns its place.** If removing it loses nothing, remove it.

Motion tokens: durations 160 / 280 / 600 / 1000 ms; ease-out `cubic-bezier(.2,.7,.2,1)`; ease-in-out `cubic-bezier(.6,0,.2,1)`; stagger 80 ms; reveal = 24 px rise + fade over 900 ms. Animate only `transform` and `opacity` (plus `stroke-dashoffset` on SVG paths).

## 3. Component specs (Prompt 1, Step 4)

Build as `.astro` components in `src/components/`, props typed, copy from i18n only, styles from tokens only (no hard-coded colours).

**Logo** (`Logo.astro`)
- Inline SVG, never `<img>` (animation needs the DOM). Variants: `symbol`, `horizontal`, `stacked`, `wordmark`. Tones: `color`, `reversed` (the default on dark: ring `#B79BB8`, M and text `#F4F1F3`), `ink`, `white`. Wordmark uses the outlined paths from `brand/01-logos/svg/`, never live text.
- Animation modes (`animate` prop): `none`; `draw` (ring draws, then the M, then the wordmark fades in, once); `hover` (the M re-draws on hover or focus); `idle` (a very slow ring pulse, used in hero only); `preloader` (large draw, shown once per session, max 2.2 s, skipped on repeat visits and reduced motion).
- **Closed-ring rule (regression guard):** the ring must close with no gap. Use `pathLength="1"`, `stroke-dasharray: 1.02`, animate `stroke-dashoffset` from `1.02` to `0`, and at the end set `stroke-dasharray: none`. A visible seam is a bug.
- Min lockup width 120 px, symbol 16 px. Clear space = half the symbol height. Never recolour, stretch, rotate or add shadows.

**Button** (`Button.astro`)
- Variants: `primary` (Plum fill, Pearl text, glow on hover), `secondary` (Lilac outline, Pearl text), `ghost` (text with an arrow that slides 4 px on hover), `on-light` (for light-theme pages). Sizes: sm, md, lg. Pill radius. Min touch target 44 px.
- States: hover, active (press, scale .98), `focus-visible` (3 px Lilac ring with offset), disabled, loading (spinner, `aria-busy`). Renders `<a>` when `href` is set, `<button>` otherwise. Optional `icon` slot.
- Optional magnetic hover (max 8 px) only for fine pointers and when reduced motion is off.

**Header** (`Header.astro`, `LangSwitch.astro`)
- Floating pill-shaped dark glass box (max 1180 px, blurred background, 1 px line border) that is transparent on top of the hero and becomes solid on scroll. Animated logo (`draw` once per session, then static). Links: Solutions (opens a dark box menu with the 3 groups Capture / Run / Industry and the 18 services as simple links), Custom, About, Blog; the language switch keeps the user on the same page (use the slug map); primary "Book a call" button.
- Active link underline slides in. Hides on scroll down, shows on scroll up (not while a menu is open).
- Mobile: full-screen dark sheet, staggered link reveal, focus trap, ESC closes, body scroll locked, `aria-expanded` kept in sync, 44 px targets.
- Skip link first in the DOM. The menu works with JavaScript off (links visible, no dropdown).

**Footer** (`Footer.astro`)
- One large dark box: logo and tagline, link columns (Solutions, Company, Legal), "Manage cookies" button, language switch, legal line from `site.config.ts` (brackets stay until real). The ring logo re-draws on hover. Small decorative bot peeking over the box edge (added in Prompt 3).

**Box** (`Box.astro`), the core primitive
- Dark surface, radius 28 px, 1 px line border, subtle inner top-left highlight. Props: `variant` (`plain`, `glass`, `outline`, `scene`, `stat`), `span` (grid columns and rows for the bento), `href` (whole box is a link when set).
- `scene` variant: artwork area (16:10), title, one line, arrow link. On hover: border brightens, lift 4 px, a pointer-following soft spotlight, and the scene "wakes" (speeds up or activates its active state).
- Grid: 12 columns, 20 px gap, collapses to 1 column on mobile.

**Section, Eyebrow, Heading**: consistent vertical rhythm (clamp 72 to 140 px), eyebrow in Lilac caps with tracking, `Heading` splits words for the kinetic rise (SSR-safe, reduced-motion safe, screen readers read the heading once).

**Reveal**: wrapper for scroll reveal, visible without JavaScript.

**Field, Form**: labelled fields with visible errors, `aria-live` status, consent checkbox (not pre-ticked), honeypot, input borders at 3:1 or better (Lilac), working-state button.

**Accordion**: native `<details>` base, smooth open, plus icon rotates, keyboard friendly.

**CookieBanner**: dark box bottom-left on desktop and full-width bottom sheet on mobile; Accept all / Reject all with equal prominence; closing with X means reject; 6-month memory; footer button reopens it.

**Seo, JsonLd**: title, description, canonical, hreflang, Open Graph and Twitter tags, JSON-LD (Organization, WebSite, BreadcrumbList, Service, Article, FAQPage).

Acceptance for every component: works in EN and IT, keyboard operable, correct focus order, contrast verified by `tools/contrast.mjs`, no layout shift, reduced-motion safe, documented on `/design-system`.

## 4. Scene engine (Prompt 2, Step 1)

- **Anatomy of a scene:** server-rendered static SVG/HTML poster (the no-JavaScript and reduced-motion state, and the loading state) + an optional lazily imported script that animates it.
- **Engine:** one shared `requestAnimationFrame` ticker with delta time; `IntersectionObserver` (root margin around 20%) starts and stops scenes; the ticker stops entirely when nothing is visible; `visibilitychange` pauses everything.
- **Modes:** `full`, `lite` (data-saver, `hardwareConcurrency` of 4 or less, or `deviceMemory` of 4 or less: fewer particles, 30 fps cap, no blur), `static` (reduced motion: render one frame, no loops).
- **Pointer:** shared normalized pointer position set as CSS variables; scenes read the variables instead of adding their own listeners.
- **Limits:** at most 2 heavy canvas scenes running at once; a scene never moves readable text; all decorative scenes are `aria-hidden`.
- **Budget:** total JS under 40 KB gzipped; scene modules under 6 KB each; CLS 0; no console errors.

## 5. Robot system, "Merln bots"

See Appendix E for the full spec. In short: one sleek orb-style bot made from the logo (ring head, M as the face display), a floating rounded torso and two small hands, with a role prop per service. Monoline plus a few fills, 2 to 3 tones from the palette. Idle float, blink (the M pulses), look-at-cursor, and four states (idle, working, success, alert). Original design only.

---

# APPENDICES

## Appendix A: dark tokens (Claude Code implements these)

"Derived" colours are not brand colours; they are neutrals and tints generated from the brand palette and must be documented as derived in `tokens.css`.

| Token | Value | Use | Source |
|---|---|---|---|
| `--bg-0` | `#120C18` | page background | derived |
| `--bg-1` | `#1B1221` | alternate sections | brand "deep" |
| `--surface-1` | `#241A2B` | boxes | brand Aubergine Ink |
| `--surface-2` | `#2D2236` | raised or hovered boxes | derived |
| `--line` | `rgba(183,155,184,.18)` | decorative box borders | derived |
| `--line-strong` | `rgba(183,155,184,.40)` | hovered borders | derived |
| `--text` | `#F4F1F3` | text | brand Pearl |
| `--text-mu` | `#BFB2C6` | secondary text | derived |
| `--accent` | `#B79BB8` | text accents, icons, lines, input borders | brand Lilac Mist |
| `--accent-bright` | `#CDB4CE` | hover text | derived |
| `--fill` | `#6B3F73` | buttons, glows (never text) | brand Plum |
| `--fill-hover` | `#7E4D88` | button hover | derived |
| `--glow` | `rgba(107,63,115,.55)` | glow and shadow | derived |

Measured contrast (WCAG): Pearl on Ink `#241A2B` 14.9:1; Muted `#BFB2C6` on Ink 8.3:1; Lilac on Ink 6.7:1; Lilac on deep 7.3:1; Pearl on Plum 7.25:1; Pearl on Plum-hover 5.7:1; **Plum on any dark surface about 2:1 (forbidden for text and meaningful lines).**

Light theme (`data-theme="light"`, for blog articles and legal pages): bg Pearl `#F4F1F3`, surface White, text Ink `#241A2B`, muted `#6E6275`, accent Plum `#6B3F73`, line `#E2DAE3`.

Typography: Instrument Sans only (400, 500, 600, 700). Headlines 600 with tight tracking (-3%). Eyebrow: 12 px, 700, +18% tracking, uppercase. Numbers and HUD labels: Instrument Sans with `font-variant-numeric: tabular-nums` (no second font). Display size `clamp(42px, 7.2vw, 96px)`, H2 `clamp(32px, 5vw, 60px)`, H3 24 px, body 17 px/1.55.

Shape and depth: box radius 28 px, inner radius 14 px, pill buttons, 1 px borders, glow only from `--glow`, one glow source per viewport.

## Appendix B: the 20 styles, as brand-safe recipes

Each lives inside a box artwork area. Colours only from the palette. Every recipe has a poster (static) state.

| # | Style | Recipe (no libraries) | Reduced-motion poster |
|---|---|---|---|
| 1 | Particles | Canvas 2D constellation, nodes drift, repel from cursor, links fade by distance | one frame of the network |
| 2 | Liquid morph | SVG path `d` animated between 3 blob shapes (or the ring, the M and a blob) | the ring shape |
| 3 | Holographic | conic and linear gradients shifting over text or panels, thin scan line, soft Lilac and Pearl iridescence | static gradient |
| 4 | Neon glow | layered `box-shadow` and `text-shadow` in Lilac that pulse slowly; max one neon source per viewport | steady glow |
| 5 | Wireframe 3D | Canvas 2D projected mesh (rotating torus, racks, boxes), depth-faded lines | one frame |
| 6 | Glassmorphism | `backdrop-filter` blur and saturation, translucent white at 8 to 14%, 1 px light border, floating layers with tilt | static layers |
| 7 | Kinetic type | words rise from a mask; weight and tracking shift on hover (variable font) | final text |
| 8 | Isometric | CSS 3D transforms (`rotateX(58deg) rotateZ(-42deg)`), stacked layers that lift on hover | resting tiles |
| 9 | Clay 3D | soft dual shadows, inner highlights, squish-on-press (scaleY .96), matte surface tones | resting shapes |
| 10 | ASCII art | `<pre>` characters computed per frame (a bot or ring assembling from characters) | final character frame |
| 11 | Gradient mesh | layered radial gradients drifting slowly in Plum and Lilac at low opacity | static mesh |
| 12 | Comic book | halftone dot shading plus speech-bubble callouts in Lilac and Pearl; one small accent only, never full comic frames | static bubbles |
| 13 | Split-flap | WAAPI `rotateX` per character cell, staggered 60 ms; fixed width so layout never jumps | first word |
| 14 | Retro VHS | scanlines, RGB split (Lilac and Plum offsets), tracking jitter with `clip-path`; resolves to clean when revealed | clean frame |
| 15 | Halftone | dot-grid pattern whose dot size follows a mask or the pointer | static dots |
| 16 | Bauhaus | circle, square and triangle in Lilac, Pearl and Plum that slide and snap into a layout or the logo | final composition |
| 17 | Pixel art | tiny sprite sheet drawn on canvas with `image-rendering: pixelated`, 3 to 4 frames | frame 1 |
| 18 | Blueprint | fine grid, dashed Lilac strokes that draw with `stroke-dashoffset` (scroll-linked), corner ticks | fully drawn |
| 19 | Art deco | concentric arc fans and sunburst in thin Lilac lines that draw outward | fully drawn |
| 20 | Neo-brutalism | thick 2 px borders and hard offset shadows in Lilac, flat fills, snappy motion; used only for the CRM kanban | static cards |

Tame the loud ones (Comic book, Neo-brutalism, Pixel art, Art deco, Bauhaus, Retro VHS): small artwork area only, palette colours only, never a page-level change.

## Appendix C: the 18 services, box and scene map

Source of the 18 services: the original services catalog (groups A, B, C). Copy for each box comes from `docs/copy/` and `src/i18n`; do not invent text. Robot props are in Appendix E.

| # | Service | Style | Scene idea |
|---|---|---|---|
| 1 | Website Development | Bauhaus | Build bot slides circle, square and triangle blocks into a landing page wireframe (hero, cards, call to action) |
| 2 | AI Mobile App Development | Glassmorphism | Bot inside a floating glass phone; glass chips (Analyze, Recommend, Automate, Notify) orbit it |
| 3 | AI ERP Systems | Isometric | Isometric module tiles (inventory, purchasing, sales, warehouse, employees, suppliers, orders); bot links tiles with lines; an "insights" tile pulses |
| 4 | AI Business Management Systems | Holographic | Holographic control panel with branch pins and abstract KPI bars (no digits); bot scans it |
| 5 | CRM Development and Automation | Neo-brutalism | Kanban columns (new, qualified, proposal, closed); bot drags a card across; hard Lilac offset shadows |
| 6 | AI Voice Agents (inbound and outbound) | Neon glow | Headset bot and a Lilac waveform; an incoming call ring is answered; chips: answer, qualify, book |
| 7 | AI Website Chatbots | Kinetic type | Chat window; the bot's reply types out as rising words; quick-reply chips pop in |
| 8 | AI WhatsApp Chatbots for Clinics | Clay 3D | Soft clay phone with a calendar tile; a "reschedule" chip squishes into place |
| 9 | AI WhatsApp Chatbots for E-commerce and B2B Distributors | Comic book | Halftone product cards and speech bubbles; bot hands over a product, a quote tile appears |
| 10 | AI Personal Assistants on WhatsApp | Liquid morph | Assistant orb morphs between icons (reminder, calendar, task, info) |
| 11 | AI Meta Campaign Lead Management | Particles | Particles stream from two generic social nodes into a funnel; bot tags and routes them |
| 12 | Social Media Automation | Halftone | Calendar grid of halftone post tiles; bot repurposes one post into several sizes |
| 13 | AI Restaurant Operations Manager | Art deco | Sunburst arc fan behind a line-art plate; bot with an order ticket and a daily report |
| 14 | AI Retail Store Manager | Split-flap | Shelf with flap boards showing words (OK, LOW, REORDER); bot flags a low-stock board |
| 15 | AI Shopify Store Manager | Pixel art | 16-bit product sprites on a shelf with stock bars; bot sprite restocks (no Shopify logo) |
| 16 | AI Warehouse and Distribution Manager | Wireframe 3D | Rotating wireframe pallets and racks; scanner-beam bot; a discrepancy box flashes |
| 17 | AI Logistics and Delivery Manager | Blueprint | Route drawn on a blueprint map; a truck dot travels; a late-shipment node alerts; bot dispatches |
| 18 | AI Clinic Operations Assistant | Gradient mesh | Calm aurora mesh; appointment cards flow past; clipboard bot (no clinical imagery or claims) |

Groups on the site: Run = services 1 to 5; Capture = 6 to 12; Industry agents = 13 to 18. Page mapping: websites and apps (1, 2); business systems (3, 4); CRM (5); voice agents (6); lead capture (7, 11, 12); WhatsApp (8, 9, 10); industries (13 to 18). Each service is a `scene` box; a page hosts the boxes of its services.

## Appendix D: home page scene map

| # | Section | Layout | Style | Bot | Motion |
|---|---|---|---|---|---|
| 1 | Hero | full-bleed, no box | Wireframe 3D + Particles + Kinetic type | Merln core (large, looks at the cursor) | headline words rise; wireframe rotates slowly; particles drawn toward the cursor; bot blinks |
| 2 | "Every missed ___" line | one wide box | Split-flap | none | word cells flip: CALL / LEAD / MESSAGE / ORDER |
| 3 | The problem (4 pains) | 4 boxes | Retro VHS | "signal lost" bot | each box glitches (RGB split, tracking lines) and locks clean as it reveals; closing line fades from noise |
| 4 | Three pillars | 3 tall boxes | Glassmorphism + Gradient mesh | Capture, Run and Industry bots | glass boxes over a drifting mesh; subtle tilt |
| 5 | How it works | 3 connected boxes | Blueprint | Build bot with ruler and compass | dashed lines draw as you scroll; the bot "drafts" each step |
| 6 | Industries | bento of 6 boxes (services 13 to 18) | Isometric | the 6 industry bots (mini) | tiles lift on hover; bots wave |
| 7 | Outcomes | 4 boxes | Holographic + Neon glow | none | words shimmer; no counters unless the number is real and sourced |
| 8 | Custom solutions | split: text, then artwork box | ASCII art | Maker bot built from characters | characters assemble into the ring-and-M bot |
| 9 | Mindset | one wide box | Liquid morph | none | orb morphs ring, M and blob |
| 10 | FAQ | accordion boxes | none (calm) | none | smooth open |
| 11 | Final call to action | one wide box | Bauhaus | Merln core (small) | shapes slide and snap into the logo |

Other pages: Solutions hub (Appendix C overview boxes), Custom page (ASCII plus Blueprint steps), About (Clay boxes for the four values, Liquid morph for "Why Merln"), Blog (Halftone covers; article pages on the light theme), Contact (calm, Gradient mesh behind the form box), 404 (Retro VHS glitch with the "lost" bot), Legal (light theme, no scenes).

## Appendix E: Merln bot spec

- **Silhouette:** ring head (the logo ring, stroke Lilac 6), face display is the logo's "M" in Pearl; a floating rounded-capsule torso below; two small orb hands; a soft thruster glow under it. No legs, no mouth, no eyes, no cheeks, no emoji faces.
- **Style:** monoline strokes (2 px at 240 px) plus a few solid fills; max 3 tones from the palette (Lilac, Plum, Pearl on dark surfaces). No gradients except a faint rim light. No outlines in black.
- **Rig:** one SVG, `viewBox="0 0 240 240"`, named groups (`head`, `face`, `torso`, `hand-l`, `hand-r`, `glow`, `prop`), driven by CSS variables and classes. A role kit = the shared rig + a `prop` group and a pose.
- **Idle:** gentle float (translateY about 6 px, 4 s), blink (the M scaleY to .1 for 120 ms every 5 to 7 s), look-at-cursor (head up to 6 px, face up to 3 px, eased).
- **States:** `idle`, `working` (prop animates, glow brightens), `success` (short nod and a ring flash), `alert` (the face and ring shift to Lilac-bright and pulse once; never red).
- **Props (role kits):** 1 Build (ruler, blocks); 2 App (phone); 3 ERP (module tile, link cable); 4 Ops (scanner panel); 5 CRM (card); 6 Voice (headset, waves); 7 Chat (bubble); 8 Clinic chat (calendar tile); 9 Commerce (product card, quote); 10 Personal (bell, checklist); 11 Lead (funnel, tags); 12 Social (post tile); 13 Restaurant (order ticket); 14 Retail (flap tag); 15 Shopify (sprite box); 16 Warehouse (scanner beam); 17 Logistics (route pin); 18 Clinic ops (clipboard). Plus the **Merln core** (no prop, larger) and **Maker bot** (ASCII version).
- **Originality:** original design only. Do not trace or imitate existing mascots or robots (including the robots in the services catalog image, which are not brand assets), and do not use platform logos.
- **Accessibility:** decorative bots are `aria-hidden="true"`; a bot that carries meaning gets `role="img"` and a short `aria-label`. No bot is the only way to understand a box.

## Appendix F: guardrails and anti-patterns

- Do not change typography, borders or layout per style; styles live in the artwork area only.
- No new fonts, no stock robot art, no mascots from other brands, no WhatsApp, Meta, Instagram, Facebook or Shopify logos.
- No fake numbers, counters, testimonials or "trusted by" claims, even in decorative panels.
- No scroll-jacking, no parallax that moves readable text, no autoplay sound, no cursor replacement.
- One glow source per viewport; at most 2 heavy canvas scenes running at once; nothing animates while off-screen.
- Everything respects `prefers-reduced-motion`; everything works with JavaScript off.
- Do not rewrite copy; do not add copy. Legal text is never edited.
- The page must still explain Merln in 5 seconds with one clear action ("Book a call"). If a scene competes with that, simplify the scene.

## Appendix G: report format (after every gate)

1. **What changed** (5 lines max).
2. **Screenshots**: paths, 1440/768/390 px, EN and IT.
3. **Checks**: build, html-validate, axe (violations count), Lighthouse mobile (performance, accessibility, best practices, SEO), CLS, JS size gzipped, contrast script result.
4. **Deviations**: anything done differently from this spec, and why.
5. **Open questions** for me.
6. **Next gate**, and confirmation that you have stopped.
