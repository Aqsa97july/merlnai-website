// Parity checks for the Astro migration.
// 1. sitemap URL set + alternates vs reports/baseline/sitemap.xml
// 2. hreflang pairs in dist/: every alternate exists and points back
// 3. pixel diff of two screenshot folders (masking the random hero canvas)
// Usage: node tools/parity.mjs [shotsA=reports/baseline] [shotsB=reports/parity]
import { readFileSync, readdirSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const [A = 'reports/baseline', B = 'reports/parity'] = process.argv.slice(2);
const out = [];
let fail = 0;

// 1. sitemap
const urls = (x) => [...x.matchAll(/<url><loc>([^<]+)<\/loc>(.*?)<\/url>/g)].map((m) => m[1] + ' ' + [...m[2].matchAll(/hreflang="(\w+)" href="([^"]+)"/g)].map((a) => a[1] + '=' + a[2]).sort().join(',')).sort();
const s1 = urls(readFileSync('reports/baseline/sitemap.xml', 'utf8')), s2 = urls(readFileSync('dist/sitemap.xml', 'utf8'));
const same = JSON.stringify(s1) === JSON.stringify(s2);
if (!same) fail++;
out.push(`sitemap: ${same ? 'IDENTICAL' : 'DIFFERENT'} (${s1.length} baseline URLs, ${s2.length} new)`);

// 2. hreflang
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []);
const pages = walk('dist').filter((f) => /dist[\\/](en|it)[\\/]/.test(f));
const toFile = (u) => join('dist', new URL(u).pathname, 'index.html');
let pairs = 0;
for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  const canon = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  const alts = [...html.matchAll(/rel="alternate" hreflang="([\w-]+)" href="([^"]+)"/g)];
  if (alts.length !== 3) { fail++; out.push(`hreflang: ${f} has ${alts.length} alternates`); }
  for (const [, hl, href] of alts) {
    if (!existsSync(toFile(href))) { fail++; out.push(`hreflang: ${f} -> ${href} missing`); continue; }
    if (hl === 'x-default') continue;
    const back = readFileSync(toFile(href), 'utf8');
    if (!back.includes(`hreflang="${f.includes(join('dist', 'en')) ? 'en' : 'it'}" href="${canon}"`)) { fail++; out.push(`hreflang: ${href} does not point back to ${canon}`); }
    pairs++;
  }
}
out.push(`hreflang: ${pages.length} pages, ${pairs} links checked, ${fail ? 'see errors above' : 'all reciprocal'}`);

// 3. pixel diff
if (existsSync(B)) {
  mkdirSync(join(B, 'diff'), { recursive: true });
  const rows = [];
  for (const name of readdirSync(A).filter((n) => n.endsWith('.png'))) {
    if (!existsSync(join(B, name))) { rows.push(`${name}: MISSING`); fail++; continue; }
    const a = PNG.sync.read(readFileSync(join(A, name))), b = PNG.sync.read(readFileSync(join(B, name)));
    if (a.width !== b.width || a.height !== b.height) { rows.push(`${name}: size ${a.width}x${a.height} vs ${b.width}x${b.height}`); fail++; continue; }
    // Mask the hero canvas (random particles) on the home pages: first viewport height.
    if (/^(en|it)-\d+\.png$/.test(name)) for (const img of [a, b]) for (let y = 0; y < Math.min(img.height, 900); y++) for (let x = 0; x < img.width; x++) { const i = (y * img.width + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = 0; }
    const diff = new PNG({ width: a.width, height: a.height });
    const n = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 });
    const pct = (100 * n) / (a.width * a.height);
    if (pct > 0.5) { writeFileSync(join(B, 'diff', name), PNG.sync.write(diff)); fail++; }
    rows.push(`${name}: ${pct.toFixed(3)}% pixels differ`);
  }
  out.push('pixel diff (threshold 0.5% of pixels):', ...rows.map((r) => '  ' + r));
}
const text = out.join('\n') + `\nRESULT: ${fail ? fail + ' problem(s)' : 'PARITY OK'}`;
writeFileSync('reports/parity.txt', text);
console.log(text);
process.exitCode = fail ? 1 : 0;
