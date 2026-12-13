// ASCII torus in [data-ascii]. ~16 fps, runs only while on screen and the tab is visible.
// One static frame under reduced motion.
import { $$, RM, whenActive } from './util';

$$('[data-ascii]').forEach((pa) => {
  let a = 1, b = 1, raf = 0, last = 0;
  const Wd = 70, Ht = 28;
  const af = () => {
    const o: string[] = [], z: number[] = [];
    for (let k = 0; k < Wd * Ht; k++) { o[k] = ' '; z[k] = 0; }
    const sA = Math.sin(a), cA = Math.cos(a), sB = Math.sin(b), cB = Math.cos(b);
    for (let j = 0; j < 6.28; j += 0.07) {
      const ct = Math.cos(j), st = Math.sin(j);
      for (let i = 0; i < 6.28; i += 0.03) {
        const sp = Math.sin(i), cp = Math.cos(i), h = ct + 2, D = 1 / (sp * h * sA + st * cA + 5), t = sp * h * cA - st * sA;
        const X = (Wd / 2 + Wd * 0.55 * D * (cp * h * cB - t * sB)) | 0, Y = (Ht / 2 + Ht * 0.8 * D * (cp * h * sB + t * cB)) | 0;
        const n = X + Wd * Y, N = (8 * ((st * sA - sp * ct * cA) * cB - sp * ct * sA - st * cA - cp * ct * sB)) | 0;
        if (Y >= 0 && Y < Ht && X >= 0 && X < Wd && D > z[n]) { z[n] = D; o[n] = '.,-~:;=!*#$@'[N > 0 ? N : 0]; }
      }
    }
    let s = '';
    for (let k = 0; k < Wd * Ht; k++) { s += o[k]; if (k % Wd === Wd - 1) s += '\n'; }
    pa.textContent = s;
    a += 0.04; b += 0.02;
  };
  // First frame only when near the viewport (keeps ~9k point computations off page load).
  let drawn = false;
  const loop = (t: number) => { if (t - last > 60) { af(); last = t; } raf = requestAnimationFrame(loop); };
  whenActive(pa, (on) => {
    if (on && !drawn) { af(); drawn = true; }
    if (RM) return;
    if (on && !raf) raf = requestAnimationFrame(loop); else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  });
});
