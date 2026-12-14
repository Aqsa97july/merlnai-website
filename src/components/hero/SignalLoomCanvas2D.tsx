import { useEffect, useRef, type MutableRefObject } from 'react';
import { eventProgress, ribbonPoint, type LoomEvent } from '../../lib/loomPaths';

export interface LoomPointer { x: number; y: number; fine: boolean }
interface Props {
  active: boolean;
  pointer: MutableRefObject<LoomPointer>;
  events: MutableRefObject<LoomEvent[]>;
  scroll: MutableRefObject<number>;
  onReady: () => void;
  onDowngrade: () => void;
}

const PLUM = '#6B3F73';
const LILAC = '#B79BB8';
const PEARL = '#F4F1F3';

export default function SignalLoomCanvas2D({ active, pointer, events, scroll, onReady, onDowngrade }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true, desynchronized: true });
    if (!canvas || !context) return;
    let raf = 0;
    let time = 0;
    let driftX = .5, driftY = .5;
    let velX = 0, velY = 0;
    let width = 1, height = 1;
    let frameCount = 0, sampleAt = performance.now(), slowSamples = 0;
    const particles = Array.from({ length: 300 }, () => ({ x: Math.random(), y: Math.random(), phase: Math.random() * Math.PI * 2, speed: .015 + Math.random() * .045, size: .5 + Math.random() * 1.6 }));
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      width = Math.max(1, box.width); height = Math.max(1, box.height);
      const dpr = Math.min(devicePixelRatio || 1, 1.35);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const observer = new ResizeObserver(resize); observer.observe(canvas); resize();

    const render = () => {
      if (!active || document.hidden) return;
      frameCount++;
      const elapsed = performance.now() - sampleAt;
      if (elapsed >= 1800) {
        slowSamples = frameCount * 1000 / elapsed < 24 ? slowSamples + 1 : 0;
        frameCount = 0; sampleAt = performance.now();
        if (slowSamples >= 2) { onDowngrade(); return; }
      }
      time += 1 / 60;
      const targetX = pointer.current.fine ? pointer.current.x : .5 + Math.sin(time * .14) * .13;
      const targetY = pointer.current.fine ? pointer.current.y : .5 + Math.cos(time * .11) * .1;
      velX = (velX + (targetX - driftX) * .04) * .82; velY = (velY + (targetY - driftY) * .04) * .82;
      driftX += velX; driftY += velY;
      context.clearRect(0, 0, width, height);

      context.beginPath();
      particles.forEach((particle) => {
        const x = ((particle.x + time * particle.speed) % 1) * width;
        const y = (particle.y + Math.sin(time * .45 + particle.phase) * .018) * height;
        context.moveTo(x + particle.size, y);
        context.arc(x, y, particle.size, 0, Math.PI * 2);
      });
      context.globalAlpha = .2; context.fillStyle = PLUM; context.fill(); context.globalAlpha = 1;

      for (let ribbon = 0; ribbon < 7; ribbon++) {
        context.beginPath();
        const steps = 48;
        for (let step = 0; step <= steps; step++) {
          const t = step / steps;
          const point = ribbonPoint(ribbon, t, width, height, 0);
          const influence = Math.exp(-Math.pow((t - driftX) * 7, 2));
          point.y += influence * (driftY - .5) * height * .13;
          point.y += (height * .87 - point.y) * Math.max(0, scroll.current) * Math.max(0, (t - .42) / .58);
          if (step === 0) context.moveTo(point.x, point.y); else context.lineTo(point.x, point.y);
        }
        context.strokeStyle = `rgba(183,155,184,${ribbon % 3 === 0 ? '.42' : '.26'})`;
        context.lineWidth = ribbon % 3 === 0 ? 5 : 3; context.shadowColor = LILAC; context.shadowBlur = 12; context.stroke();
        context.strokeStyle = PLUM; context.lineWidth = ribbon % 2 === 0 ? 1.7 : 1.2; context.shadowBlur = 3; context.stroke();
      }
      context.shadowBlur = 0;

      const now = performance.now();
      events.current.forEach((event, index) => {
        const progress = eventProgress(event, now);
        const origin = event.origin ?? { x: .22, y: .5 };
        const start = Math.max(0, Math.min(.82, (origin.x - .22) / .75));
        const point = ribbonPoint(event.id % 7, start + (1 - start) * progress, width, height);
        const radius = 4 + Math.sin(time * 8 + index) * 1.2;
        context.beginPath(); context.fillStyle = PEARL; context.shadowColor = LILAC; context.shadowBlur = 18;
        context.arc(point.x, point.y, radius, 0, Math.PI * 2); context.fill();
      });
      context.shadowBlur = 0;
      raf = requestAnimationFrame(render);
    };

    onReady();
    if (active && !document.hidden) raf = requestAnimationFrame(render);
    const visibility = () => { cancelAnimationFrame(raf); if (active && !document.hidden) raf = requestAnimationFrame(render); };
    document.addEventListener('visibilitychange', visibility);
    return () => { cancelAnimationFrame(raf); observer.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, [active, events, onDowngrade, onReady, pointer, scroll]);

  return <canvas className="signal-loom__canvas signal-loom__canvas--2d" ref={canvasRef} aria-hidden="true" />;
}
