# Prompt 1 gate report (Appendix G)

## 1. What changed
- Step 0–1: owner decisions appended to `CLAUDE.md`; `reports/design-audit.md` and 69 baseline screenshots.
- Step 2: migrated to Astro 7 with parity (same URLs, byte-identical sitemap, strings in `src/i18n/{en,it}.ts`, facts in `src/site.config.ts`); legacy `site/` removed (in git history).
- Step 3: `src/styles/tokens.css` (Appendix A, dark-first + `data-theme="light"`), self-hosted Instrument Sans (one 36.6 KB variable woff2), `tools/contrast.mjs` gates every build.
- Step 4: 17 components in `src/components/`; every page re-skinned dark with boxes, legal pages light; existing effects recoloured, boxed, and paused off-screen.
- Step 5: `/design-system/` and `/design-system/it/` (noindex, outside sitemap and nav).

## 2. Screenshots
`reports/step5/<page>-<width>.png`: all 23 pages plus the gallery, 1440 / 768 / 390 px, EN and IT (85 files; the gallery is split into `-partN` because it is taller than Chrome's capture limit). No-JS proof: `reports/step5/nojs-en-1440.png`, `nojs-it-390.png`. Baseline for comparison: `reports/baseline/`.

## 3. Checks
| Check | Result |
|---|---|
| Build (`npm run build`, includes contrast gate) | pass, 26 pages |
| html-validate (`dist/**/*.html`) | 0 errors (baseline: 443) |
| axe (WCAG 2.2 AA + best practice, 25 pages × 1440/390) | 0 violations (baseline: 14), `reports/step5/axe.txt` |
| Lighthouse mobile, home EN | 98 / 100 / 100 / 100 (3 runs: 98, 98, 97) |
| Lighthouse mobile, home IT | 98 median / 100 / 100 / 100 (3 runs: 94, 98, 98; one earlier full run scored 82, logged) |
| Lighthouse mobile, solutions EN, contact IT | 99 / 100 / 100 / 100 |
| CLS | 0 on every page measured |
| LCP | 1.7–1.9 s |
| JS size, gzipped | 6.5 KB for the whole site (14 files); 5.5 KB on the home page; budget 40 KB |
| CSS, gzipped | 11.0 KB |
| Contrast script | 48 / 48 pairs pass (text ≥ 4.5:1, UI ≥ 3:1) |
| Console errors | 0 (all pages, all widths) |
| Interaction test | mobile sheet focus trap + ESC + scroll lock, Solutions menu (18 links) + ESC, cookie X = reject stored, hash deep links open accordions, form shows errors and focuses the first one |

Lighthouse ran against a local static server **without text compression**, so real hosting (gzip/brotli) should score the same or better. `reports/step5/lighthouse.txt` has the details.

## 4. Deviations from the spec
1. **`docs/copy/` is empty.** The copy documents were never added, so every string comes from the pre-migration HTML. Legal pages are still headings + `[…]`.
2. **New UI strings added** (both languages) because the components need them: 18 service names for the Solutions menu (EN from Appendix C; **IT is my translation and needs a native speaker**), form error messages, "Sending…", menu/close labels, language names. Nothing else was rewritten.
3. **Service links:** there are no per-service pages yet, so the 18 menu links open the matching accordion on the Solutions page (`/en/solutions/#whatsapp` etc.).
4. **Industries:** the current copy has 5 industry boxes (Retail and Shopify combined), not 6. No copy was added.
5. **One variable font file** covers 400–700, so "preload the 600 weight" means preloading that single file.
6. **ASCII art uses a monospace system font** (it cannot work in a proportional font). Everything else is Instrument Sans only.
7. **Holographic text** is now a static iridescent gradient plus a moving scan line (transform), instead of animating `background-position` (the spec allows transform/opacity only). **Neon glow** lights one outcome box at a time so there is only one glow source in the viewport.
8. **Header is always solid on light-theme pages** (legal), because a transparent bar would put the Pearl logo on a Pearl background.
9. **Primary button fill vs page is 2.37:1.** WCAG 1.4.11 does not require it because the label identifies the button (Pearl on Plum 7.25:1). The contrast script reports it as info, not failure.
10. **Gallery section labels are internal English**; every component inside renders its real EN or IT copy.
11. `theme-color` meta and the web manifest now use `#120C18` (dark default).
12. The 404 is still one shared English page (as before); its "404" is now the page `h1`.

## 5. Open questions for you
1. **Copy documents:** can you add the four files to `docs/copy/` (website copy EN/IT, legal EN/IT)?
2. **`hello@merlnai.com`** was already in the old contact form's mail fallback, but `FACTS_NEEDED.md` leaves the email blank. Is it real? (It is kept in `site.config.ts`, flagged UNCONFIRMED, and is not published in schema.)
3. **Italian flap line:** "Ogni ___ persa" only agrees with CHIAMATA; CONTATTO, MESSAGGIO and ORDINE are masculine ("perso"). How do you want to fix it? (Copy not touched.)
4. **Italian service names** in the menu: please have a native speaker review them (`src/i18n/it.ts` › `services.names`).
5. **Dark-first vs the light brand guidelines:** the spec asks to confirm the shift with the team. Confirmed?
6. **CLAUDE.md "Source of truth and stack"** still describes `site/` and "no build step". The Owner decisions block overrides it, but should I update that section?
7. FAQ "Where is my data stored?" still shows a bracket on the live page (no hosting fact yet). It is excluded from the FAQPage schema.

## 6. Next gate
Next is **Prompt 2** (scene engine, Bot rig, 3 pilot scenes). I have stopped here and have not started any scenes or robots.
