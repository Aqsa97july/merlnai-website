// Build the self-hosted Instrument Sans: Latin subset, woff2, weight axis 400–700, width pinned to 100.
// Source: brand/05-colors-and-fonts/fonts/InstrumentSans-Variable.ttf (SIL OFL, licence copied alongside).
// Usage: node tools/font.mjs   (output: public/fonts/instrument-sans-latin.woff2)
import subsetFont from 'subset-font';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import * as fontkit from 'fontkit';

const SRC = 'brand/05-colors-and-fonts/fonts/InstrumentSans-Variable.ttf';
const OUT = 'public/fonts/instrument-sans-latin.woff2';
const src = readFileSync(SRC);
const axes = fontkit.create(src).variationAxes;
console.log('axes in source:', JSON.stringify(axes));

// Basic Latin + Latin-1 Supplement + common punctuation (Italian accents, typographic quotes,
// dashes, ellipsis, euro, arrows used in the copy, multiplication sign for the close button).
const ranges = [[0x20, 0x7e], [0xa0, 0xff], [0x131, 0x131], [0x152, 0x153], [0x2c6, 0x2c6], [0x2da, 0x2dc],
  [0x2013, 0x2014], [0x2018, 0x201e], [0x2022, 0x2022], [0x2026, 0x2026], [0x2039, 0x203a], [0x20ac, 0x20ac],
  [0x2122, 0x2122], [0x2190, 0x2193], [0xd7, 0xd7]];
let text = '';
for (const [a, b] of ranges) for (let c = a; c <= b; c++) text += String.fromCodePoint(c);

const variationAxes = {};
if (axes.wght) variationAxes.wght = { min: 400, max: 700, default: 400 };
if (axes.wdth) variationAxes.wdth = 100;
const out = await subsetFont(src, text, { targetFormat: 'woff2', variationAxes });
mkdirSync('public/fonts', { recursive: true });
writeFileSync(OUT, out);
copyFileSync('brand/05-colors-and-fonts/fonts/OFL-license.txt', 'public/fonts/OFL-license.txt');
console.log(`${OUT}: ${(out.length / 1024).toFixed(1)} KB (source ${(src.length / 1024).toFixed(1)} KB)`);
