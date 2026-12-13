// Full-page screenshots of every page at 1440 / 768 / 390 px, plus console-error capture.
// Usage: node tools/shots.mjs <baseUrl> <outDir> [pathsFile]
// Uses an already-installed Chromium (PLAYWRIGHT_CHROMIUM env var overrides the path).
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PAGES, exe } from './pages.mjs';

const [base = 'http://localhost:8080', out = 'reports/shots', pathsFile] = process.argv.slice(2);
const paths = pathsFile ? readFileSync(pathsFile, 'utf8').split(/\r?\n/).filter(Boolean) : PAGES;
const WIDTHS = [1440, 768, 390];

mkdirSync(out, { recursive: true });
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const errors = [];
for (const w of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' });
  // Skip the once-per-session preloader and the cookie banner so pages are comparable.
  await ctx.addInitScript(() => {
    try {
      sessionStorage.setItem('mpre', '1');
      localStorage.setItem('merln_consent', JSON.stringify({ a: false, t: Date.now() }));
    } catch (e) {}
  });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${w} ${page.url()} ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${w} ${page.url()} ${e.message}`));
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1800);
    // Scroll through so scroll-reveal content is in its final state.
    await page.evaluate(async () => {
      const step = innerHeight * 0.6;
      for (let y = 0; y < document.body.scrollHeight; y += step) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 250)); }
      scrollTo({ top: 0, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 1200));
    });
    const name = (p.replace(/^\/|\/$/g, '').replace(/\//g, '_').replace('.html', '') || 'root') + `-${w}.png`;
    // Chrome cannot capture more than ~16k px in one image: split very tall pages into parts.
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    const MAX = 12000;
    if (H <= MAX) await page.screenshot({ path: join(out, name), fullPage: true });
    else for (let i = 0, y = 0; y < H; i++, y += MAX)
      await page.screenshot({ path: join(out, name.replace('.png', `-part${i + 1}.png`)), fullPage: true, clip: { x: 0, y, width: w, height: Math.min(MAX, H - y) } });
  }
  await ctx.close();
}
await browser.close();
writeFileSync(join(out, 'console-errors.txt'), errors.join('\n') || 'none');
console.log(`shots: ${paths.length * WIDTHS.length} files in ${out}; console errors: ${errors.length}`);
