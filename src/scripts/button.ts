// Magnetic hover (max 8 px): fine pointers only, never with reduced motion.
import { $$, RM } from './util';

if (!RM && matchMedia('(pointer:fine)').matches) $$('[data-magnetic]').forEach((b) => {
  b.addEventListener('pointermove', (e) => {
    const r = b.getBoundingClientRect();
    const dx = ((e.clientX - r.left) / r.width - 0.5) * 16, dy = ((e.clientY - r.top) / r.height - 0.5) * 16;
    b.style.setProperty('--mag-x', `${Math.max(-8, Math.min(8, dx)).toFixed(1)}px`);
    b.style.setProperty('--mag-y', `${Math.max(-8, Math.min(8, dy)).toFixed(1)}px`);
  });
  b.addEventListener('pointerleave', () => { b.style.removeProperty('--mag-x'); b.style.removeProperty('--mag-y'); });
});
