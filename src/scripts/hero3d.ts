// Hero: wireframe 3D torus + particles on canvas.hero__canvas. Recoloured for dark (Lilac lines,
// Pearl nodes). Strokes are batched into 4 depth buckets (a handful of draw calls per frame).
// Starts after the page has loaded, runs only while on screen and the tab is visible,
// 30 fps on small or low-power devices, one static frame under reduced motion.
import { $, RM, whenActive, rgbVar } from './util';

const c = $<HTMLCanvasElement>('[data-hero-canvas]');
const x = c?.getContext('2d');
if (c && x) {
  const L = rgbVar('--brand-lilac'), PE = rgbVar('--brand-pearl', '244,241,243');
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const lite = innerWidth < 760 || (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4 || !!nav.connection?.saveData;
  const U = lite ? 24 : 34, V = lite ? 10 : 14, NP = lite ? 28 : 56, FRAME_MS = lite ? 33 : 0;
  const d = Math.min(devicePixelRatio || 1, lite ? 1.5 : 2);
  const BUCKETS = 4;
  let W = 0, H = 0, A = 0.5, B = 0, mx = 0, my = 0, raf = 0, last = 0;
  type P = { x: number; y: number; vx: number; vy: number };
  const P: P[] = Array.from({ length: NP }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.0004, vy: (Math.random() - 0.5) * 0.0004 }));
  const G = new Float32Array(U * V * 3);

  const size = () => {
    const r = c.getBoundingClientRect();
    W = r.width; H = r.height; c.width = Math.round(W * d); c.height = Math.round(H * d); x.setTransform(d, 0, 0, d, 0, 0);
  };
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });

  const project = () => {
    const cA = Math.cos(A), sA = Math.sin(A), cB = Math.cos(B), sB = Math.sin(B), s = Math.min(W, H) * 0.25;
    for (let i = 0; i < U; i++) {
      const u = (i / U) * 6.2832, cu = Math.cos(u), su = Math.sin(u);
      for (let j = 0; j < V; j++) {
        const v = (j / V) * 6.2832, rr = 1 + 0.42 * Math.cos(v);
        const X = rr * cu, Y = rr * su, Z = 0.42 * Math.sin(v);
        const y1 = Y * cA - Z * sA, z1 = Y * sA + Z * cA;
        const x2 = X * cB + z1 * sB, z2 = -X * sB + z1 * cB, f = 3.2 / (3.2 + z2), k = (i * V + j) * 3;
        G[k] = W * 0.56 + x2 * f * s; G[k + 1] = H * 0.5 + y1 * f * s; G[k + 2] = z2;
      }
    }
  };
  const bucket = (z: number) => Math.min(BUCKETS - 1, Math.max(0, Math.floor(((z + 1.4) / 2.8) * BUCKETS)));

  function frame() {
    x.clearRect(0, 0, W, H);
    project();
    x.lineWidth = 1;
    for (let b = 0; b < BUCKETS; b++) {
      const al = 0.08 + 0.26 * (1 - (b + 0.5) / BUCKETS);
      x.beginPath();
      for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) {
        const k = (i * V + j) * 3;
        if (bucket(G[k + 2]) !== b) continue;
        const kb = (i * V + ((j + 1) % V)) * 3;
        x.moveTo(G[k], G[k + 1]); x.lineTo(G[kb], G[kb + 1]);
        if (j % 2 === 0) { const ke = (((i + 1) % U) * V + j) * 3; x.moveTo(G[k], G[k + 1]); x.lineTo(G[ke], G[ke + 1]); }
      }
      x.strokeStyle = `rgba(${L},${al.toFixed(3)})`; x.stroke();
      x.fillStyle = `rgba(${PE},${(al + 0.2).toFixed(3)})`;
      for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) {
        const k = (i * V + j) * 3;
        if (bucket(G[k + 2]) === b) x.fillRect(G[k] - 1.2, G[k + 1] - 1.2, 2.4, 2.4);
      }
    }
    x.fillStyle = `rgba(${L},.55)`;
    x.beginPath();
    for (const p of P) { p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1; x.moveTo(p.x * W + 1.8, p.y * H); x.arc(p.x * W, p.y * H, 1.8, 0, 6.3); }
    x.fill();
    x.strokeStyle = `rgba(${L},.16)`;
    x.beginPath();
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const dx = (P[i].x - P[j].x) * W, dy = (P[i].y - P[j].y) * H;
      if (dx * dx + dy * dy < 9000) { x.moveTo(P[i].x * W, P[i].y * H); x.lineTo(P[j].x * W, P[j].y * H); }
    }
    x.stroke();
    A += 0.004 + my * 0.01; B += 0.006 + mx * 0.012;
  }
  const loop = (t: number) => {
    raf = requestAnimationFrame(loop);
    if (FRAME_MS && t - last < FRAME_MS) return;
    last = t; frame();
  };
  const start = () => {
    size(); frame();
    addEventListener('resize', () => { size(); if (!raf) frame(); });
    if (!RM) whenActive(c, (on) => { if (on && !raf) raf = requestAnimationFrame(loop); else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; } });
  };
  // Keep the canvas off the critical path: first frame after load, when the main thread is idle.
  const idle = (cb: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 1500 }) : setTimeout(cb, 300));
  if (document.readyState === 'complete') idle(start); else addEventListener('load', () => idle(start), { once: true });
}
