# Build brief: from basic site to launch

Work one phase at a time. At the end of each phase: run the checks, show screenshots, summarise what changed and what is still open, then stop and wait for my go-ahead. Rules are in `CLAUDE.md`. Wording comes from `docs/copy/`.

## What exists today
Static bilingual site in `site/`: home, solutions hub, custom solutions, about, blog index (3 cards, no article pages), contact, 5 legal pages (skeleton, `noindex`), custom 404, language redirect, sitemap, robots, `_redirects`, JSON-LD (Organization, breadcrumbs), cookie banner, animated logo, 10 animation styles, 3 generated halftone images. Brand kit in `brand/`.

### Known gaps (the reason this brief exists)
1. Blog articles are not built (only cards).
2. Legal pages contain headings only, not the real text.
3. Contact form is not connected to anything; analytics and Search Console are placeholders.
4. Solutions are accordions on one page; no individual solution pages (weaker for search).
5. No Industries page, no per-page Open Graph images, no FAQ/Service/Article schema.
6. Fonts load from Google (not self-hosted). Images are code-generated, no real photos.
7. Canvas and ASCII loops are not paused when off-screen; no low-power fallback.
8. Only tested in a desktop Chromium and a phone-sized window; no Safari/iOS/Android testing.
9. Copy on the pages is shortened; full wording is in `docs/copy/`.

---
## Phase 0: audit and setup
- `git init`, first commit of the untouched project. Run `npm run dev`.
- Capture Playwright baseline screenshots (EN and IT, every page, 1440 / 768 / 390 px) into `reports/baseline/`.
- Run lint, links, axe, Lighthouse. Write `reports/audit.md`: what passes, what fails, ranked by impact.
- Check every `[bracket]` in `site/` and compare with `docs/FACTS_NEEDED.md`.
- **Done when:** I have the audit and a one-page plan. No site changes yet.

## Phase 1: content completion
1. **Page copy:** compare every page with `docs/copy/website-copy-*.md`. Where the site is shorter, keep the site's version only if it is the same message, otherwise use the document's wording. Keep text minimal: never add paragraphs just to fill space.
2. **Solution pages:** create one page per solution, EN and IT, with the page copy from the documents: voice agents, WhatsApp assistants, lead capture, CRM and automation, business systems, websites and apps. Keep the solutions hub as the overview and link to each page. Each page: problem (one line), what Merln does, what you get (3 bullets), one CTA, breadcrumb, `Service` schema.
3. **Industries page** (`/industries`, `/settori`): clinics, restaurants, retail and Shopify, warehouse, logistics, isometric tiles reused.
4. **Blog:** build the 3 articles in each language as real pages using one article template (title, category, reading time, body, "Book a call" box, previous/next). Slugs: EN `missed-calls-revenue`, `repeated-questions-whatsapp`, `live-numbers-business`; IT `chiamate-perse-fatturato`, `domande-ripetute-whatsapp`, `numeri-in-tempo-reale`. Cards on the index link to them. `Article` schema.
5. **Home FAQ:** add `FAQPage` schema. Keep answers identical to the visible text.
- **Done when:** all pages exist in both languages, internal links resolve (`npm run links` clean), sitemap and hreflang updated.

## Phase 2: legal pages
- Insert the legal text from `docs/copy/legal-*.md` verbatim into the five legal pages, both languages. Convert the tables and keep `[brackets]` that are still unknown.
- Fill company details from `docs/FACTS_NEEDED.md` everywhere they appear (footer, Legal Notice, Privacy, Terms, Organization schema).
- Cookie Policy: build the cookie table from a real scan of what the site sets (use Playwright). Report mismatches.
- Keep `noindex` on all legal pages **until I confirm a lawyer approved them**. Add a `TODO(lawyer)` list to `reports/legal-open-items.md`.
- Terms: the clause-approval step (art. 1341 c.c.) needs its own checkbox in any order form; note it, do not invent the form.
- **Done when:** legal pages render cleanly, are accessible, and still marked noindex.

## Phase 3: contact form, consent, analytics
- Connect the form to the service in `FACTS_NEEDED.md` (default recommendation: Formspree, Netlify Forms, or a small serverless function). Keep the honeypot, add a time-trap and basic rate limiting if serverless.
- Embed or link the booking calendar (Cal.com preferred). The primary CTA goes to `/contact` where the calendar and the form sit together.
- Autoreply email text is in the copy documents.
- Analytics: recommend a cookieless, privacy-first tool (for example Plausible). If it is truly cookieless and anonymous, ask me before deciding whether it needs consent. Never load Google Analytics or any marketing pixel before consent.
- Verify end to end: submit a real test, receive it, see the success and error states in both languages.
- **Done when:** a test submission reaches my inbox, and a rejected-consent visit loads no third-party scripts (prove it with a network capture).

## Phase 4: motion, visual polish, performance
Check each section at 1440, 768 and 390 px in both languages, and fix anything that looks unfinished:
- **Hero:** wireframe ring stays inside its canvas, never covers the headline text, scales on mobile; pause when off-screen; low-power fallback (static ring) on small CPUs or data-saver.
- **Split-flap:** screen readers read the full sentence once; no layout jump between words (fixed width).
- **Glass cards, mesh, blueprint line, isometric tiles, neon cards, ASCII ring, liquid blob:** smooth at 60 fps on a mid-range phone; no scroll jank.
- Preloader: shown once per session, never longer than 2.5 s, skipped on reduced motion and repeat visits.
- Fonts: self-host Instrument Sans (files in `brand/05-colors-and-fonts/fonts/`), subset to Latin, `font-display: swap`, preload the 600 weight.
- Images: convert to AVIF/WebP with `srcset`, explicit width and height, lazy-load below the fold.
- Add a short "scroll" micro-interaction only if it clearly helps; do not add new animation styles.
- **Done when:** Lighthouse performance 95+ on mobile for home, solutions and contact; CLS 0; no console errors.

## Phase 5: SEO and sharing
- Generate a unique 1200x630 Open Graph image per page (script using the brand fonts and logo; same look as `site/assets/img/og-image.png`).
- Structured data: Organization, WebSite, BreadcrumbList, Service, Article, FAQPage. Validate with the Rich Results test.
- `sitemap.xml` with `lastmod` and alternates; `robots.txt`; add `llms.txt` describing the site for AI crawlers.
- Check titles under 60 characters and descriptions under 155 in both languages; one `h1` per page; descriptive link text.
- Italian SEO: keywords people really use in Italy, for example "assistente telefonico AI", "agente vocale AI", "chatbot WhatsApp per aziende", "gestionale con AI". Use them naturally in headings and meta, never stuffed.
- **Done when:** no SEO errors in Lighthouse, all pages have correct canonical and hreflang.

## Phase 6: accessibility and QA
- axe: zero violations. Keyboard-only walkthrough of every page, including the menu, accordions, cookie banner and form.
- Screen reader pass (VoiceOver or NVDA): headings, landmarks, flap line, accordions, form errors.
- Test: 200% zoom, high contrast, reduced motion on, JavaScript off (content must still read), slow 3G.
- Browsers: latest Chrome, Safari (macOS and iOS), Firefox, Edge, Samsung Internet.
- Write the real Accessibility Statement facts (conformance status, known issues) from this audit; leave legal wording to the lawyer.
- Italian proofreading list: every Italian string in one file for a native speaker to review.
- **Done when:** a written QA report with screenshots, and every open issue ranked.

## Phase 7 (recommended, needs my approval first): migrate to Astro
Why: two languages, repeated layout, many pages and growing content are painful as hand-edited HTML. Astro keeps the site static and fast, adds components, content collections for the blog and proper i18n routing.
- Propose the folder structure and migration plan first and wait for approval.
- Keep every URL identical. Keep the CSS tokens and animations as they are (islands for the hero canvas, flap, cookie banner and form only).
- Move copy into content files per language so the text can be edited without touching layout.
- **Done when:** pixel parity with the current site (compare screenshots), same URLs, Lighthouse equal or better, and the deploy still works.

## Phase 8: deploy
- Recommend a host (Cloudflare Pages or Netlify, EU region if possible) and set it up with my account when I say so.
- DNS for merlnai.com: HTTPS, `www` redirect to the chosen canonical host, `_redirects` (language by browser) tested.
- Headers: `Content-Security-Policy` (allow only what is used), `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. Cache: long for hashed assets, short for HTML.
- Email on the domain: SPF, DKIM, DMARC (important because the founders send outreach from this domain).
- Remove `noindex` from approved pages only. Submit sitemap to Search Console.
- **Done when:** live site passes every check in this brief, and a launch checklist is ticked in `reports/launch.md`.

## Phase 9: after launch (first 30 days)
- Check Search Console and analytics weekly; fix crawl or indexing errors.
- Add real proof (pilot numbers, testimonials with permission, demo audio) to the home and solution pages as soon as they exist.
- One new article every two weeks, same template, EN and IT.
- Review the site every quarter against the AI Act and privacy requirements with the lawyer.

---
## Quality bar for every change
- The page still explains Merln in 5 seconds and has one clear action.
- No new claim without proof. No new words if fewer words say the same.
- Both languages updated. Brand tokens untouched. Motion respects reduced-motion.
- Checks pass: lint, links, axe, Lighthouse. Screenshots attached.
