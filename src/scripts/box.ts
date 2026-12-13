// Pointer-following spotlight for interactive boxes: writes --mx / --my (fine pointers only).
import { $$, RM } from './util';

if (!RM && matchMedia('(pointer:fine)').matches) $$('[data-spot]').forEach((b) => {
  if (b.dataset.spotReady) return;
  b.dataset.spotReady = '1';
  b.addEventListener('pointermove', (e) => {
    const r = b.getBoundingClientRect();
    b.style.setProperty('--mx', `${e.clientX - r.left}px`);
    b.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});
