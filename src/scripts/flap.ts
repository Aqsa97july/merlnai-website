// Split-flap word cells. Fixed cell count (longest word) so the line never jumps.
// The visual line is aria-hidden; screen readers get the full sentence once (sr-only text).
// Cycles only while on screen and the tab is visible; first word only under reduced motion.
import { $$, RM, whenActive } from './util';

$$('[data-flap]').forEach((el) => {
  const words = el.getAttribute('data-flap')!.split('|');
  const n = Math.max(...words.map((w) => w.length));
  let cur = 0, timer = 0;
  el.textContent = '';
  const cells: HTMLSpanElement[] = [];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'); s.className = 'fl'; s.textContent = ' ';
    el.appendChild(s); cells.push(s);
  }
  const set = (w: string, anim: boolean) => cells.forEach((c, i) => {
    const ch = w[i] || ' ';
    if (!anim || RM || !c.animate) { c.textContent = ch; return; }
    setTimeout(() => {
      c.animate([{ transform: 'rotateX(0)' }, { transform: 'rotateX(-90deg)' }], { duration: 160, fill: 'forwards' }).finished.then(() => {
        c.textContent = ch;
        c.getAnimations().forEach((a) => a.cancel());
        c.animate([{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0)' }], { duration: 160 });
      });
    }, i * 60);
  });
  set(words[0], false);
  if (RM) return;
  whenActive(el, (on) => {
    if (on && !timer) timer = window.setInterval(() => { cur = (cur + 1) % words.length; set(words[cur], true); }, 2600);
    else if (!on && timer) { clearInterval(timer); timer = 0; }
  }, '0px');
});
