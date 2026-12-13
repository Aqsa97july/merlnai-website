// Blueprint line draws with scroll.
import { $$, RM } from './util';

const bl = $$<SVGPathElement>('.bpline path');
const bpd = () => bl.forEach((p) => {
  const r = p.ownerSVGElement!.getBoundingClientRect(), v = innerHeight;
  const t = Math.min(1, Math.max(0, (v * 0.9 - r.top) / (v * 0.5)));
  p.style.strokeDashoffset = String(RM ? 0 : 1 - t);
});
if (bl.length) { bpd(); addEventListener('scroll', bpd, { passive: true }); }
