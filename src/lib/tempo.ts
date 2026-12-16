export type HeroEnergy = 'calm' | 'lively' | 'vivid';
export const HERO_ENERGY: Record<HeroEnergy, number> = { calm: 800, lively: 520, vivid: 400 };
export const DEFAULT_ENERGY: HeroEnergy = 'lively';

export interface TempoTick { step: number; beat: number; half: 0 | 1; elapsed: number }
export interface StagePointer { x: number; y: number; fine: boolean }

export function createTempoClock(onTick: (tick: TempoTick) => void, beatMs = HERO_ENERGY[DEFAULT_ENERGY]) {
  let raf = 0;
  let startAt = 0;
  let pausedAt = 0;
  let lastStep = -1;
  let paused = false;
  let stopped = true;

  const frame = (now: number) => {
    if (stopped || paused) return;
    const elapsed = now - startAt;
    const step = Math.floor(elapsed / (beatMs / 2));
    while (lastStep < step) {
      lastStep++;
      onTick({ step: lastStep, beat: Math.floor(lastStep / 2), half: (lastStep % 2) as 0 | 1, elapsed: lastStep * beatMs / 2 });
    }
    raf = requestAnimationFrame(frame);
  };

  return {
    start() { if (!stopped) return; stopped = false; startAt = performance.now(); lastStep = -1; raf = requestAnimationFrame(frame); },
    setPaused(value: boolean) {
      if (value === paused) return;
      paused = value;
      if (paused) { pausedAt = performance.now(); cancelAnimationFrame(raf); }
      else { startAt += performance.now() - pausedAt; raf = requestAnimationFrame(frame); }
    },
    stop() { stopped = true; cancelAnimationFrame(raf); },
  };
}
