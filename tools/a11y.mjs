// axe-core (WCAG 2.2 AA tags) on every page at 1440 px and 390 px.
// Usage: node tools/a11y.mjs <baseUrl> [outFile] [pathsFile]
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { writeFileSync, readFileSync } from 'node:fs';
import { PAGES, exe } from './pages.mjs';

const [base = 'http://localhost:8080', outFile, pathsFile] = process.argv.slice(2);
const paths = pathsFile ? readFileSync(pathsFile, 'utf8').split(/\r?\n/).filter(Boolean) : PAGES;
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const results = [];
let total = 0;
for (const width of [1440, 390]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('mpre', '1'); } catch (e) {} });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500); // cookie banner visible and audited
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    total += r.violations.length;
    results.push({ width, path: p, violations: r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.target?.join(' ') })) });
  }
  await ctx.close();
}
await browser.close();
const lines = results.filter((r) => r.violations.length).flatMap((r) => r.violations.map((v) => `${r.width} ${r.path}  ${v.impact}  ${v.id} x${v.nodes}  (${v.sample})`));
const text = `axe violations (rule x page x width): ${total}\n` + lines.join('\n');
if (outFile) writeFileSync(outFile, text);
console.log(text);
process.exitCode = total ? 1 : 0;
