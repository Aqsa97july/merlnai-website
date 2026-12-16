import { useEffect, useRef } from 'react';

interface Props { active: boolean; energy: number }

export default function AiOrbCanvas2D({ active, energy }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const energyRef = useRef(energy);
  energyRef.current = energy;

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return;
    const host = canvas.closest<HTMLElement>('.workflow-hero') ?? document.documentElement;
    const css = getComputedStyle(host);
    const color = (name: string) => css.getPropertyValue(`--${name}`).trim();
    const colors = { pearl: color('pearl'), white: color('white'), ink: color('ink'), plum: color('plum'), lilac: color('lilac') };
    let raf = 0;
    let time = 0;
    let width = 1, height = 1;
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio || 1, matchMedia('(max-width: 700px)').matches ? .75 : 1.1);
      width = Math.max(1, box.width); height = Math.max(1, box.height);
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const observer = new ResizeObserver(resize); observer.observe(canvas); resize();
    const draw = () => {
      if (!active || document.hidden) return;
      time += 1 / 60;
      context.clearRect(0, 0, width, height);
      const e = energyRef.current;
      const radius = Math.min(width, height) * (.39 + Math.sin(time * 1.256) * .008 + Math.min(e, 1.6) * .012);
      const x = width / 2 + Math.sin(time * .24) * width * .012;
      const y = height / 2 + Math.cos(time * .2) * height * .01;
      const fill = context.createRadialGradient(x - radius * .38, y - radius * .42, radius * .04, x, y, radius * 1.1);
      fill.addColorStop(0, colors.white); fill.addColorStop(.2, colors.lilac); fill.addColorStop(.56, colors.plum); fill.addColorStop(.9, colors.ink); fill.addColorStop(1, 'transparent');
      context.fillStyle = fill; context.beginPath(); context.arc(x, y, radius, 0, Math.PI * 2); context.fill();
      for (let index = 0; index < 3; index++) {
        const angle = time * (.18 + e * .05) + index * Math.PI * 2 / 3;
        const bx = x + Math.cos(angle) * radius * .48, by = y + Math.sin(angle) * radius * .44;
        const blob = context.createRadialGradient(bx, by, 1, bx, by, radius * .4);
        blob.addColorStop(0, index === 1 ? colors.pearl : colors.lilac); blob.addColorStop(1, 'transparent');
        context.globalAlpha = .38; context.fillStyle = blob; context.beginPath(); context.arc(bx, by, radius * .4, 0, Math.PI * 2); context.fill();
      }
      context.globalAlpha = 1;
      if (active && !document.hidden) raf = requestAnimationFrame(draw);
    };
    if (active && !document.hidden) raf = requestAnimationFrame(draw);
    const visibility = () => { cancelAnimationFrame(raf); if (active && !document.hidden) raf = requestAnimationFrame(draw); };
    document.addEventListener('visibilitychange', visibility);
    return () => { cancelAnimationFrame(raf); observer.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, [active]);

  return <canvas ref={ref} className="workflow-orb__canvas workflow-orb__canvas--2d" aria-hidden="true"/>;
}
