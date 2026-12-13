// WCAG contrast gate for src/styles/tokens.css. Runs before every build (npm run build).
// Fails (exit 1) when any text pair is under 4.5:1 or any UI boundary pair is under 3:1.
// Translucent colours are composited over the background they sit on.
import { readFileSync } from 'node:fs';

const css = readFileSync('src/styles/tokens.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const block = (sel) => {
  const i = css.indexOf(sel + ' {');
  if (i < 0) throw new Error(`tokens.css: missing ${sel}`);
  const body = css.slice(css.indexOf('{', i) + 1, css.indexOf('\n}', i));
  return Object.fromEntries([...body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
};
const root = block(':root');
const themes = { dark: root, light: { ...root, ...block('[data-theme="light"]') } };

const parse = (v, vars, depth = 0) => {
  const ref = v.match(/^var\(--([\w-]+)\)$/);
  if (ref) { if (depth > 8 || !(ref[1] in vars)) throw new Error(`unresolved ${v}`); return parse(vars[ref[1]], vars, depth + 1); }
  let m = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (m) { let h = m[1]; if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1); }
  m = v.match(/^rgba?\(([^)]+)\)$/);
  if (m) { const p = m[1].split(',').map((x) => parseFloat(x)); return [p[0], p[1], p[2], p[3] ?? 1]; }
  throw new Error(`cannot parse colour ${v}`);
};
const over = (fg, bg) => fg[3] >= 1 ? fg : [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3])).concat(1);
const lum = (c) => { const [r, g, b] = c.slice(0, 3).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// [foreground, background, kind, note]. Backgrounds may be a stack: 'surface-glass/bg-0' = glass over bg-0.
const TEXT = 4.5, UI = 3;
const checks = {
  dark: [
    ...['bg-0', 'bg-1', 'surface-1', 'surface-2', 'surface-glass/bg-0', 'surface-glass/surface-1'].flatMap((bg) => [
      ['text', bg, TEXT], ['text-mu', bg, TEXT], ['accent', bg, TEXT], ['accent-bright', bg, TEXT],
    ]),
    ['on-fill', 'fill', TEXT, 'primary button label'],
    ['on-fill', 'fill-hover', TEXT, 'primary button label (hover)'],
    ['text-mu', 'scrim/brand-pearl', TEXT, 'header glass over a light page (worst case)'],
    ['text', 'scrim/brand-pearl', TEXT, 'header glass over a light page (worst case)'],
    ...['bg-0', 'bg-1', 'surface-1', 'surface-2'].flatMap((bg) => [
      ['ui-border', bg, UI, 'input / outline button / checkbox boundary'], ['focus', bg, UI, 'focus ring'],
    ]),
  ],
  light: [
    ...['bg-0', 'surface-1'].flatMap((bg) => [['text', bg, TEXT], ['text-mu', bg, TEXT], ['accent', bg, TEXT]]),
    ['on-fill', 'fill', TEXT, 'primary button label'],
    ['on-fill', 'fill-hover', TEXT, 'primary button label (hover)'],
    ...['bg-0', 'surface-1'].flatMap((bg) => [['ui-border', bg, UI], ['focus', bg, UI]]),
  ],
};
// Documented exemptions (not failures): reported for information only.
const INFO = {
  dark: [['fill', 'bg-0', 'primary button fill vs page: WCAG 1.4.11 does not require it; the button is identified by its label (on-fill/fill)'],
    ['line', 'surface-1', 'decorative box border (not a UI boundary)'], ['fill', 'surface-1', 'Plum as text would fail: forbidden on dark']],
  light: [['line', 'surface-1', 'decorative border (not a UI boundary)']],
};

let failures = 0;
const rows = [];
for (const [theme, list] of Object.entries(checks)) {
  const v = themes[theme];
  const resolveBg = (bg) => bg.split('/').reverse().reduce((acc, name) => over(parse(v[name] ?? `var(--${name})`, v), acc), [0, 0, 0, 1]);
  for (const [fg, bg, min, note] of list) {
    const b = resolveBg(bg), f = over(parse(v[fg], v), b), r = ratio(f, b), ok = r >= min;
    if (!ok) failures++;
    rows.push(`${ok ? 'PASS' : 'FAIL'}  ${theme.padEnd(5)} ${('--' + fg).padEnd(16)} on ${('--' + bg).padEnd(26)} ${r.toFixed(2).padStart(5)}:1  (min ${min}:1, ${min === TEXT ? 'text' : 'UI'})${note ? '  ' + note : ''}`);
  }
  for (const [fg, bg, note] of INFO[theme]) {
    const b = resolveBg(bg), r = ratio(over(parse(v[fg], v), b), b);
    rows.push(`info  ${theme.padEnd(5)} ${('--' + fg).padEnd(16)} on ${('--' + bg).padEnd(26)} ${r.toFixed(2).padStart(5)}:1  ${note}`);
  }
}
console.log(rows.join('\n'));
console.log(failures ? `\ncontrast: ${failures} FAILURE(S)` : `\ncontrast: all ${rows.filter((r) => !r.startsWith('info')).length} pairs pass`);
process.exitCode = failures ? 1 : 0;
