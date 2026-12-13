# Astro migration plan (Prompt 1, Step 2)

Goal: identical URLs, identical look, identical behaviour, but every repeated piece lives once. Static output, no React, no client framework runtime. Astro 7.4 (latest).

## 1. Folder structure

```
astro.config.mjs        site https://www.merlnai.com, output 'static', trailingSlash 'always', build.format 'directory'
public/                 copied verbatim to dist/
  _redirects  robots.txt  site.webmanifest  favicon.*  apple-touch-icon.png  android-chrome-*.png  maskable-icon-512x512.png
  assets/img/           og images, logos, blog WebP covers (same paths as today)
src/
  site.config.ts        company facts + technical settings (unknown = empty, rendered as a localized [bracket])
  i18n/
    en.ts  it.ts        every user-facing string, same shape (it.ts is type-checked against en.ts)
    routes.ts           slug map: page key -> { en, it } path, nav order, sitemap/noindex flags
    index.ts            t(lang), path(key, lang), alternate(key), fact(key, lang)
  layouts/Base.astro    <html>, head (meta, OG, hreflang, icons, fonts, JSON-LD slot), skip link, preloader, header, footer, cookie banner
  components/           Header, Footer, CookieBanner, Preloader, LogoMark, PageHero, CtaBand, Blob (parity versions; rebuilt to spec in Step 4)
  views/                Home, Solutions, Custom, About, Blog, Contact, Legal, NotFound  (each takes `lang`)
  pages/
    index.astro         root language redirect (same HTML as today's site/index.html)
    [...path].astro     getStaticPaths() from routes.ts -> 22 pages (/en/..., /it/...)
    404.astro           -> dist/404.html
    sitemap.xml.ts      generated from routes.ts (same 12 URLs + alternates as today)
  scripts/              one module per behaviour (see 4)
  styles/main.css       today's main.css, unchanged for parity (tokens arrive in Step 3)
site/                   removed in the parity commit (kept in git history: commit b1e792e)
tools/                  shots.mjs, a11y.mjs, parity.mjs (sitemap + hreflang + pixel diff), contrast.mjs (Step 3)
```

npm scripts: `dev` (astro dev, port 8080), `build`, `preview` (port 8080), `lint:html` (html-validate on dist), `a11y`, `shots`, `parity`.

## 2. i18n routing

- No Astro i18n middleware: localized slugs differ per language, so routing is explicit. `routes.ts` is the single source:

| key | en | it | in sitemap | noindex |
|---|---|---|---|---|
| home | `/en/` | `/it/` | yes | no |
| solutions | `/en/solutions/` | `/it/soluzioni/` | yes | no |
| custom | `/en/custom-solutions/` | `/it/soluzioni-su-misura/` | yes | no |
| about | `/en/about/` | `/it/chi-siamo/` | yes | no |
| blog | `/en/blog/` | `/it/blog/` | yes | no |
| contact | `/en/contact/` | `/it/contatti/` | yes | no |
| privacy | `/en/privacy-policy/` | `/it/privacy-policy/` | no | yes (until lawyer approval) |
| cookies | `/en/cookie-policy/` | `/it/cookie-policy/` | no | yes |
| terms | `/en/terms/` | `/it/termini-e-condizioni/` | no | yes |
| accessibility | `/en/accessibility/` | `/it/accessibilita/` | no | yes |
| legalNotice | `/en/legal-notice/` | `/it/note-legali/` | no | yes |
| 404 | `/404.html` (EN, shared) | | no | yes |

- `[...path].astro` builds `{ params: { path: 'en/solutions' }, props: { lang, key } }` for every row.
- The layout derives canonical, `hreflang` en/it/x-default (x-default = EN), the language-switch href and `aria-current` from the key, so they can no longer drift.
- `<html lang>` from `lang`. The root `/` keeps today's JS + meta-refresh redirect; `_redirects` keeps the server-side Accept-Language redirect.

## 3. Strings and facts

- All visible text, meta titles/descriptions, aria labels, form messages and breadcrumb names move into `en.ts` / `it.ts` verbatim (source: today's HTML, because `docs/copy/` is empty). No copy edits.
- `site.config.ts` holds facts: legal name, office address, VAT, REA, emails, phone, form endpoint, analytics src, Search Console code, socials. Unknown values stay empty and render as the existing localized bracket text (`[Legal name]` / `[Ragione sociale]`), so output is byte-for-byte the same message.
- `hello@merlnai.com` (form mail fallback) exists in today's HTML but is blank in `FACTS_NEEDED.md`; it moves to `site.config.ts` flagged `UNCONFIRMED` and is listed as an open question.

## 4. Scripts: from one IIFE to modules

Today: one `main.js` IIFE with 11 features. Each becomes an ES module in `src/scripts/`, imported by the component that needs it via a `<script>` tag. Astro/Vite bundles, dedupes and emits them as deferred `type="module"` scripts (same timing as today's `defer`), so pages without a hero do not download the hero code.

| Today (in `main.js`) | Module | Imported by |
|---|---|---|
| shared helpers (`$`, `$$`, `RM`, `store`) | `scripts/util.ts` | other modules |
| preloader | `scripts/preloader.ts` | Preloader |
| nav scroll state + burger | `scripts/nav.ts` | Header |
| kinetic split (`[data-split]`) | `scripts/split.ts` | Base (every page has one) |
| reveal (`.rv`, `.ln`) | `scripts/reveal.ts` | Base |
| split-flap | `scripts/flap.ts` | Home |
| glass tilt | `scripts/tilt.ts` | Home |
| blueprint line | `scripts/blueprint.ts` | Home |
| hero wireframe + particles | `scripts/hero3d.ts` | Home |
| ASCII torus | `scripts/ascii.ts` | Home, Custom |
| cookie consent + analytics loader | `scripts/consent.ts` | CookieBanner |
| contact form | `scripts/contact-form.ts` | Contact |
| SVG blob pause (reduced motion) | `scripts/blob.ts` | Blob |
| analytics src stub (`window.MERLN_ANALYTICS_SRC`) | inline `is:inline` script with `define:vars` from `site.config.ts` | Base |

Behaviour is kept exactly (including today's known issues such as loops that do not pause off-screen); fixes come in Step 4 and Prompt 2, so parity can be proven first.

## 5. Redirects and server behaviour

- `public/_redirects` copied unchanged (`/` → `/it/` for Italian browsers, else `/en/`; `/en`, `/it`, `/index.html`).
- `dist/404.html` at root, as today, for Netlify / Cloudflare Pages.
- `trailingSlash: 'always'` + `build.format: 'directory'` → `/en/solutions/index.html`, same as today.
- Asset URLs: images keep `/assets/img/...`. CSS and JS move to hashed `/_astro/...` files (long-cache friendly). No page URL changes.

## 6. Verification (gate for the commit "refactor: astro parity")

1. `astro build` succeeds with no warnings that matter.
2. `tools/parity.mjs`: the set of `<loc>` URLs in `dist/sitemap.xml` equals the baseline `site/sitemap.xml`, with identical alternates; every page's `hreflang` pair resolves to an existing page that points back.
3. Screenshots of `dist/` (same script, same settings) compared with `reports/baseline/` using a pixel diff; differences above noise are explained (canvas particles are random, so the hero canvas area is masked).
4. Console errors: none.
5. html-validate and axe: no new issues compared with the baseline.

## 7. Risks

- Whitespace between inline elements can change rendering: templates keep inline runs on one line.
- Astro may inline small CSS; `main.css` is above the inline threshold, so it stays a file.
- Removing `site/`: CLAUDE.md "Source of truth and stack" still describes `site/`; the Owner decisions block overrides it, and the stale section is flagged to the owner instead of edited (Step 0 allowed only the append).
