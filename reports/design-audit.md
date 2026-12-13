# Design audit (Prompt 1, Step 1)

Date: 2026-11-27. Scope: everything in `site/` (23 HTML files: 11 EN pages, 11 IT pages, 1 shared 404; plus the root language redirect `site/index.html`), `assets/css/main.css` (15.9 KB), `assets/js/main.js` (8.0 KB), images, JSON-LD, sitemap, robots, `_redirects`. No site files were changed.

Baseline screenshots: `reports/baseline/<page>-<width>.png` for all 23 pages at 1440, 768 and 390 px (69 files). They were taken with the preloader skipped, consent pre-set (banner hidden) and the page scrolled through so reveal content is final. Console errors while capturing: none (`reports/baseline/console-errors.txt`). Baseline axe: `reports/baseline/axe.txt`.

Important input gap: **`docs/copy/` is empty.** The four copy documents (website copy EN/IT, legal EN/IT) were never added. Every string in this audit and in the migration comes from the current HTML. Legal pages are headings plus `[…]` only.

---

## (a) Repeated UI pieces

Every page is a hand-copied full HTML document. Nothing is shared except `main.css` and `main.js`.

| Piece | Markup | Files that duplicate it | Notes |
|---|---|---|---|
| `<head>` block (meta, OG, icons, Google Fonts, analytics stub) | ~1.8 KB per page | 23 | Only title, description, canonical, hreflang and JSON-LD differ. 404 uses EN canonical `/en/`. |
| Preloader `#pre` (ring + M SVG) | inline SVG | 23 | Shown once per session (sessionStorage `mpre`). Present on every page, not only the first visited. |
| Skip link | `a.skip` | 23 | OK. |
| Header `header.nav` (logo SVG, burger, menu, lang link, CTA) | ~1.2 KB | 23 | CTA button has an inline `style`. Lang link goes to the same page in the other language (hand-written per page); `aria-current` set per page by hand. |
| Footer (logo, tagline, 3 columns, "Manage cookies", legal line) | ~1.3 KB | 23 | Inline colour styles on every heading (`style="color:#fff"`). Legal line brackets repeated 23 times. |
| Cookie banner `#ck` (dialog, X, Accept / Reject / Customise, analytics checkbox) | ~0.9 KB | 23 | Buttons lack `type`; heading is an `h3` (causes axe `heading-order` on pages without an h2 before it). |
| Button `.btn`, `.btn.ghost` | — | 23 files, 58 instances | Only two variants; no sizes, disabled, loading or focus style beyond the global outline. |
| Breadcrumb `nav.crumbs` + BreadcrumbList JSON-LD | — | 20 | Hand-written twice (HTML + JSON-LD) per page. |
| Page hero (`.page-hero` + crumbs + `h1[data-split]` + lead) | — | 20 | Lead has inline style on every page. |
| CTA band (`section.bp.cta`) | — | 6 | Three slightly different texts. |
| Glass card `.glass` (pillars) | 3 per page | 2 (home EN/IT) | |
| Blueprint step `.step` | 3–4 per page | 4 (home, custom EN/IT) | |
| Isometric tile `.isoi` | 5 per page | 2 | |
| Neon card `.neon` | 4 per page | 2 | |
| Clay card `.clay` (values) | 4 per page | 2 (about) | |
| Blog card `article.post` | 3 per page | 2 | No links (articles not built), tagged "SOON". |
| Accordion `<details>` (FAQ and solutions) | 4 / 7 per page | 4 (home, solutions EN/IT) | Two visual variants (line FAQ and boxed solutions). |
| Contact form `#cf` | 1 | 2 | Honeypot, consent checkbox, `aria-live` status present. Endpoint placeholder `formspree.io/f/XXXX`. |
| Liquid blob SVG (16 s SMIL animation, ~1.4 KB of path data) | 1 | 4 (home, about EN/IT) | Path data copied four times. |
| ASCII `<pre id="ascii">` | 1 | 4 (home, custom EN/IT) | |
| Legal "draft" note `.note` | 1 | 12 (10 legal + 2 about) | |

html-validate on the baseline: **443 errors**: 274 `no-inline-style`, 161 `no-implicit-button-type`, 6 `no-implicit-input-type`, 2 `aria-label-misuse` (the `aria-label` on the flap `<p>`).

---

## (b) Current tokens vs. spec Appendix A

Current `:root` (light, Pearl-first): `--pearl #F4F1F3`, `--white #fff`, `--ink #241A2B`, `--deep #1B1221`, `--plum #6B3F73`, `--lilac #B79BB8`, `--mu #6E6275`, `--line #E2DAE3`, `--f`, `--ease cubic-bezier(.2,.7,.2,1)`. Everything else is hard-coded.

| Appendix A token | Value | Exists today? | Today's equivalent / gap |
|---|---|---|---|
| `--bg-0` | `#120C18` | No | Page background is Pearl. New derived colour. |
| `--bg-1` | `#1B1221` | Yes as `--deep` | Used for dark sections, footer, 404. |
| `--surface-1` | `#241A2B` | Yes as `--ink` (used as text colour today) | Role flips: Ink becomes a surface. |
| `--surface-2` | `#2D2236` | No | New derived. |
| `--line` | `rgba(183,155,184,.18)` | Name clash: today `--line` is `#E2DAE3` (light border) | Rename light value under the light theme. |
| `--line-strong` | `rgba(183,155,184,.40)` | No (hard-coded `.55`/`.7` alphas in neon and blueprint) | |
| `--text` | `#F4F1F3` | Yes as `--pearl` (background today) | |
| `--text-mu` | `#BFB2C6` | Hard-coded 6 times (`.bp p`, `.dark p`, footer, 404) | Promote to a token. |
| `--accent` | `#B79BB8` | Yes as `--lilac` | Today used for borders and the dark-section eyebrow. |
| `--accent-bright` | `#CDB4CE` | No | New derived. |
| `--fill` | `#6B3F73` | Yes as `--plum` | **Today Plum is also used as text** (eyebrow, `em`, arrows, tags, `#ascii`, `#fmsg`, summary "+", menu hover). All of that must move to Lilac on dark. |
| `--fill-hover` | `#7E4D88` | No | |
| `--glow` | `rgba(107,63,115,.55)` | Hard-coded `rgba(107,63,115,.5–.75)` in 6 places | |
| Light theme set | Pearl / White / Ink / `#6E6275` / Plum / `#E2DAE3` | Yes (it is today's whole site) | Becomes `data-theme="light"` for articles and legal. |
| Type: display `clamp(42px,7.2vw,96px)`, H2 `clamp(32px,5vw,60px)`, H3 24 px, body 17/1.55, headline 600 −3 % | Match | `.page-hero h1` overrides to `clamp(40px,6.5vw,84px)`; `.liquid h2`, `.neon h3`, `.flapline`, `.problem .ln` add their own sizes. | Turn into named scale tokens. |
| Eyebrow 12 px, 700, +18 %, uppercase | Close | Today weight **600**, colour Plum. | Change to 700, Lilac on dark. |
| Tabular numbers | No | `.step b` uses `ui-monospace` (a second font family) | Spec: Instrument Sans with `tabular-nums`, no second font. ASCII `<pre>` needs monospace by nature; flag in deviations later. |
| Radii: box 28, inner 14, pill | Mixed | 30 (glass), 26 (neon, post), 34 (clay), 22 (solutions), 24 (cookie), 16 (iso), 14 (inputs), 6 (steps), 8 (flap) | Consolidate to 28 / 14 / pill. |
| Motion: 160/280/600/1000 ms, ease-out, ease-in-out, stagger 80, reveal 24 px/900 ms | Partial | Ease-out matches; reveal is 34 px / 1000 ms; stagger 80 ms on split words, 90–120 ms on cards; ad-hoc .25s/.3s/.35s/.4s/.6s | Tokenise. |
| Font loading | Google Fonts CSS (third party) | Spec + brief: self-host variable woff2, Latin subset, preload 600, swap | Also a GDPR concern (Google Fonts IP transfer). |

---

## (c) Animation inventory

| # | Effect (style) | Where | How | Perf risk | Reduced motion | Off-screen / hidden tab |
|---|---|---|---|---|---|---|
| 1 | Preloader ring + M draw | every page, once per session | CSS `stroke-dashoffset`, removed at 3.2 s | Low. Blocks the view for 2.3 s on first visit; it is on every page, so a visitor landing on any page waits. | Removed | n/a |
| 2 | Header logo draw | every page, every load | same CSS keyframes | Low | Static | n/a |
| 3 | Kinetic type (word rise) | every `h1[data-split]` (22 pages) | JS wraps words in spans; CSS keyframes | Low. Text is hidden (`translateY(112%)`) until JS runs; with JS off it is fine because the spans don't exist. | Static | n/a |
| 4 | Hero fade-ins | home | CSS keyframes, delays to 1.4 s | Low, but delays LCP perception. | Static | n/a |
| 5 | Wireframe 3D torus + particles | home hero `canvas#hero3d` | Canvas 2D; 34×14 torus, 476 vertices, ~950 strokes + 60 particles with O(n²) link check, every frame, DPR up to 2 | **High.** Never pauses: runs while scrolled away and in hidden tabs (rAF throttles only hidden tabs). No low-power path. On mobile it sits behind the headline at 50 % opacity and overlaps the text (see `it-390.png`). One `stroke()` per segment. | Draws one frame | **Not paused** |
| 6 | Split-flap | home band | WAAPI `rotateX` per cell, 60 ms stagger, `setInterval` 2.6 s | Low-medium. Interval keeps running off-screen. Cells are fixed width (max word length), so no layout jump. `aria-label` on a `<p>` is invalid (html-validate) and may not be announced. | First word, no interval | **Not paused** |
| 7 | Problem lines colour change | home | IO adds `.in`, CSS `color` transition | Low (animates colour, not transform/opacity: minor rule break) | Final state | n/a |
| 8 | Gradient mesh | home pillars + mindset, about | `::before` radial gradients, 18 s `transform` loop on an element 140 % size | Medium (large composited layer; fine on desktop) | Stops | Runs (CSS, cheap) |
| 9 | Glassmorphism + tilt | home pillars | `backdrop-filter: blur(20px)`, pointermove tilt | Medium (backdrop blur on mobile GPUs) | No tilt | n/a |
| 10 | Blueprint line draw | home | scroll listener sets `stroke-dashoffset` | Low (passive listener, but reads layout on every scroll) | Fully drawn | n/a |
| 11 | Isometric tiles lift | home | CSS 3D transforms on hover | Low | n/a | n/a |
| 12 | Holographic text | home outcomes h2 + 4 h3 | `background-clip:text`, 7 s infinite `background-position` loop | Medium: animates `background-position` (paint every frame, five elements). Breaks the transform/opacity rule. | Stops | Runs |
| 13 | Neon glow | home outcomes, 4 cards | infinite `box-shadow` animation (4 s) | Medium: animates `box-shadow` (paint). Four glow sources in one viewport (spec allows one). | Stops | Runs |
| 14 | ASCII torus | home, custom (EN/IT) | JS computes ~9 000 points every 60 ms, writes `textContent` | **Medium-high**: string rebuild and text layout ~16×/s, forever, even off-screen. | One frame | **Not paused** |
| 15 | Liquid morph | home, about | SMIL `<animate>` on path `d`, 16 s | Low-medium (path re-raster each frame on a 780 px blob) | `pauseAnimations()` | Runs |
| 16 | Scroll reveal `.rv` | all pages | IO + CSS opacity/transform | Low. Content is `opacity:0` until JS runs; **with JS disabled every `.rv` element stays invisible** (no `no-js` fallback). | Shown | n/a |
| 17 | Halftone covers | blog | pre-rendered WebP images, no motion | None | n/a | n/a |
| 18 | Retro VHS glitch | 404 | CSS `clip-path` + translate keyframes, scanline `background-position` loop | Low-medium (clip-path paints) | Stops | Runs |
| 19 | Card hovers (post lift, btn lift, glass shadow) | various | CSS transitions | Low | Off | n/a |
| 20 | View transitions | all | `@view-transition{navigation:auto}` | Low | Not disabled under reduced motion | n/a |

Global reduced-motion rule: a blanket `*{animation-duration:.01ms!important…}` plus specific static states. It works, but the JS loops (`setInterval` flap, ASCII rAF) are guarded separately and correctly.

Clay 3D (about values) is static dual shadow, no motion.

---

## (d) What the dark restyle changes

1. **Page background** goes from Pearl to `--bg-0`/`--bg-1`; Ink stops being a text colour and becomes the box surface. Text becomes Pearl, secondary text `#BFB2C6`.
2. **Every Plum text use moves to Lilac**: eyebrows, `em`, `.tag`, `.arrow`, summary "+", menu hover, `#fmsg`, `#ascii`, `.problem .close`, crumbs. Plum stays only as button fill and glow.
3. **Layout becomes bento boxes** (12-column grid, 20 px gap, radius 28) instead of full-bleed coloured bands. Today's alternating light/dark sections (`.band`, `.mesh`, `.bp`, `.dark`) collapse into one dark canvas with boxes.
4. **Header** becomes a floating glass pill, transparent on the hero, solid on scroll, hide-on-scroll-down, with a Solutions mega menu (3 groups, 18 services) and a same-page language switch. Mobile becomes a full-screen sheet with focus trap and scroll lock (today: a slide-down panel, no focus trap, no ESC).
5. **Footer** becomes one large box; inline colours go.
6. **Light theme survives** only as `data-theme="light"` for legal pages and (future) blog articles.
7. **Components** that need dark variants: glass (white 55 % fill must become 8–14 % white over dark), clay (light neumorphic shadows invert), inputs (white fields become dark with Lilac borders ≥ 3:1), cookie banner (white card becomes a dark box), split-flap band (white band with ink cells inverts), blog cards.
8. **Canvas colours** in `main.js` are hard-coded `rgba(107,63,115,…)` (Plum strokes); on dark they drop to ~2:1 and must switch to Lilac/Pearl alphas. ASCII is Plum text today and must be Lilac.
9. **theme-color** meta (`#F4F1F3`) and the manifest colours must follow the dark default.
10. **Logos**: the header uses the colour (ink M) version; on dark it must use the reversed tone (Lilac ring, Pearl M). The 404 page already shows the ink M on deep purple, which is the axe contrast failure.

---

## (e) Risks

| Risk | Impact | Mitigation |
|---|---|---|
| `docs/copy/` empty | Cannot follow "copy from docs/copy"; legal pages cannot be filled; blog articles cannot be built | Migrate current on-page strings to `src/i18n`; ask the owner for the four documents. |
| Brand guideline conflict: CLAUDE.md "Plum is the single accent", brand finalized as a light brand | Dark-first changes the brand's feel | Owner decision recorded in CLAUDE.md; spec asks to confirm with the team. Still an open question. |
| Astro migration parity | Visual or URL regressions; root `index.html` language redirect, `_redirects`, 404 behaviour | Screenshot diff against `reports/baseline/`, sitemap URL diff, keep `_redirects`, emit `404.html` at root. |
| Content invisible without JS (`.rv`) | Breaks "readable with JavaScript disabled" | Add `js` class gate in the Reveal component. |
| Hero canvas never pauses, overlaps text on mobile | Battery, jank, legibility | Pause via IO/visibility now (scene engine in Prompt 2). |
| Four neon sources + holographic loops in one viewport | Breaks "one glow per viewport"; paint cost | Re-cut in Prompt 3 scenes; Step 4 keeps parity but must not add more. |
| `hello@merlnai.com` appears in the contact form `data-mail` fallback, but the email is blank in `FACTS_NEEDED.md` | Possibly an invented fact | Move to `site.config.ts` as a bracket unless the owner confirms. |
| Italian split-flap grammar: "Ogni ___ persa" works for CHIAMATA only; CONTATTO, MESSAGGIO, ORDINE are masculine ("perso") | Visible grammar error in IT | Flag for the owner/native speaker; do not rewrite copy unasked. |
| FAQ "Where is my data stored?" answer is a bracket, visible on the live page | Looks unfinished | Keep bracket (no hosting fact); owner to supply. |
| 404 page is EN only, canonical points to `/en/` | Minor SEO / IT users get English | Keep for parity; optionally add an IT 404 later. |
| Language-switch targets and `aria-current` are hand-maintained in 23 files | Easy to break when pages are added | Derive both from the slug map (Step 2). |
| Google Fonts from a third party before consent | GDPR exposure (German court precedent on Google Fonts IP transfer) | Self-host in Step 3. |
| JS budget | 8 KB raw today; Astro adds none if no islands; scenes later | Track gzipped size in each report. |
| Playwright's browser download is blocked on this machine | Tooling | Tools use the installed Chrome (`tools/pages.mjs`). |
| Baseline axe: 14 violations (6 `heading-order` page types ×2 widths, 404 `color-contrast`) | a11y debt | Fixed by components in Step 4 (cookie heading level, 404 logo tone). |
