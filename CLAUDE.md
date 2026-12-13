# Merln AI website: project instructions

Read this file fully at the start of every session. Then read `docs/BUILD_BRIEF.md` for the phased plan and `docs/FACTS_NEEDED.md` for the facts that are still missing.

## What this is
The company website for **Merln AI** (merlnai.com): a bilingual (English default, Italian), multipage, fully animated site. Merln sells AI solutions to businesses: voice agents, WhatsApp assistants, lead capture and follow-up, CRM and sales automation, business management/ERP, websites and apps, industry agents (clinics, restaurants, retail, warehouse, logistics) and fully custom solutions. The first customers come through the founders' networking in Italy, so this is a **company representation site**: when a contact asks "where is your website?", it must make the company look high-level in seconds.

## Website philosophy (non-negotiable)
1. **Psychology first, minimal text.** A visitor understands what we offer in 5 seconds. Nobody has time to read. Fewer words win. Never flood a page with content.
2. **Pain, then solution, then outcome.** Headlines are built on a real pain the customer feels ("Every missed call is revenue walking out"). One proof point beats ten feature claims. One primary action: **Book a call**.
3. **Tone: calm, confident, specific.** Legacy-brand energy (Apple, Tesla, OpenAI, Anthropic, Nike): say less, show proof. Never write "revolutionary", "cutting-edge", "next-gen", "game-changing".
4. **Never invent facts.** No made-up numbers, clients, testimonials, certifications, awards, team members, data-location or compliance claims. Missing facts stay as `[square brackets]` and are tracked in `docs/FACTS_NEEDED.md`. If the choice is between a gap and a guess, leave the gap and tell me.
5. **Honesty about AI.** People are always told when they talk to an AI. Keep every AI-disclosure string.

## Brand (final, do not redesign)
- Palette "Pearl": Pearl `#F4F1F3`, White `#FFFFFF`, Aubergine Ink `#241A2B`, Plum `#6B3F73`, Lilac Mist `#B79BB8` (plus muted `#6E6275`, line `#E2DAE3`, deep `#1B1221`). Tokens are in `site/assets/css/main.css` under `:root`. Plum is the single accent.
- Font: **Instrument Sans** (400, 500, 600, 700). Headlines 600 with tight tracking. Wordmark: MERLN, Bold caps, +14% tracking.
- Logo: ink "M" inside a plum ring. Use files from `brand/01-logos/svg/`. Never recolor, stretch, rotate or add shadows. Clear space = half the symbol height. Minimum lockup width 120 px.
- Signature motion: the ring draws itself, then the M draws inside it (see `brand/06-animated/`).
- Full rules: `brand/04-brand-guidelines/Merln-AI-Brand-Guidelines.pdf`.

## Languages
- `/en/...` (default) and `/it/...`. Same structure, **adapted not literal**. Italian uses informal **tu** on the web and **Lei** in phone greetings.
- Slug pairs: solutions / soluzioni, custom-solutions / soluzioni-su-misura, about / chi-siamo, contact / contatti, terms / termini-e-condizioni, accessibility / accessibilita, legal-notice / note-legali. `blog`, `privacy-policy`, `cookie-policy` are identical.
- A change in one language is mirrored in the other in the same commit, or flagged in the commit message. Keep `hreflang` pairs correct.

## Source of truth and stack
- `site/` is the source of truth: static HTML, one CSS file, one JS file, no build step, absolute paths (`/assets/...`). There is no generator; edit the HTML directly.
- Run locally with `npm run dev` and open http://localhost:8080. Checks: `npm run lint:html`, `npm run links`, `npm run a11y`, `npm run lighthouse`.
- Do not introduce a framework or build step until Phase 7 of the brief, and only after I approve. No heavy animation libraries. If one is truly needed (for example GSAP), justify it first.

## Animation rules
Styles in use (keep them; do not add more on a whim): Particles + Wireframe 3D and Kinetic type (hero), Split-flap (the "Every missed ___" line), Glassmorphism + Gradient mesh (pillars), Blueprint (how it works), Isometric (industries), Holographic + Neon glow (outcomes), ASCII art (custom solutions), Liquid morph (mindset), Halftone (blog covers), Retro VHS glitch (404).
- Animate `transform` and `opacity` only. CLS stays 0.
- Everything respects `prefers-reduced-motion` (static fallback, no loops). Canvas and ASCII loops pause when off-screen and when the tab is hidden.
- Decorative motion is `aria-hidden`. All content is readable with JavaScript disabled.

## Accessibility (WCAG 2.2 AA minimum)
Contrast, visible focus, full keyboard use, skip link, landmarks, one `h1` per page, labelled form fields, `aria-live` for form messages, text alternatives for images, 200% zoom without breakage. Run axe before every merge.

## SEO and performance
Unique title and meta description per page, canonical, hreflang, Open Graph and Twitter tags, JSON-LD (Organization, WebSite, BreadcrumbList, Article, FAQPage, Service where relevant), sitemap with alternates, robots.txt, WebP/AVIF images with width and height, lazy loading below the fold, self-hosted fonts. Targets: Lighthouse 95+ in all four categories, LCP under 2.5 s, total JavaScript under 40 KB gzipped.

## Legal, privacy and cookies
- **Never write, paraphrase or "improve" legal text.** Legal pages use only the lawyer-reviewed text in `docs/copy/`. They stay `noindex` until I confirm a lawyer approved them.
- Cookies: non-essential scripts load only after consent; Accept and Reject have equal prominence; closing with X means reject; do not ask again for 6 months; the footer link reopens the banner.
- The contact form has a consent checkbox (not pre-ticked), a honeypot, and never logs personal data to the console.
- Hosting and data-location claims on the site must match reality. If unknown, keep the bracket.

## Working style
- Small commits with clear messages (`feat:`, `fix:`, `copy:`, `a11y:`, `perf:`, `seo:`). Work phase by phase through `docs/BUILD_BRIEF.md` and show me a short plan before big changes.
- Verify visually: Playwright screenshots at 1440, 768 and 390 px for every section you touch, in both languages.
- When you need a fact I have not given, ask. This file overrides habit; my latest message overrides this file.

## Owner decisions (override earlier text)
- The site is **dark-first**, built from the Pearl palette. Page backgrounds use the dark neutrals in Appendix A; Pearl `#F4F1F3` is the text colour on dark. Blog articles and legal pages use `data-theme="light"` (Pearl background) for reading.
- The layout is **boxes**: a bento grid of dark rounded boxes, each holding one idea, and many holding an animated scene.
- On dark, **Lilac** `#B79BB8` carries text accents, icons and lines. **Plum** `#6B3F73` is used only as a fill (buttons, glows). Plum text on dark fails contrast (about 2:1) and is forbidden.
- **Astro** is approved (static output, no React, no framework runtime, identical URLs). It is migrated first with visual parity.
- All **20 animation styles** from the style list (Appendix B) are used, inside box artwork only, recoloured to the palette. Each style appears at least once. No two adjacent sections use the same style.
- **Robots** use one original rig built from the logo (Appendix E): 18 role kits, one per service. No stock robot art, no existing mascots, no platform logos (WhatsApp, Meta, Facebook, Instagram, Shopify) in scenes: use generic glyphs.
- No animation or 3D libraries without written approval. JavaScript budget: under 40 KB gzipped for the whole site, with each scene module under 6 KB gzipped and loaded lazily.
- No fake numbers anywhere, including decorative dashboards and counters: use abstract bars and neutral labels, never invented digits.
