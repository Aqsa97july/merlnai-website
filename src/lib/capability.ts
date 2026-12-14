export type HeroTier = 'full' | 'standard' | 'lite';
export type ForcedTier = HeroTier | 'reduced';

export interface CapabilityResult {
  tier: HeroTier;
  reducedMotion: boolean;
  saveData: boolean;
  deviceMemory: number;
  hardwareConcurrency: number;
  fps: number;
  webgl: boolean;
}

const saveDataEnabled = () => Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
const hasWebGL = () => {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) || canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    const supported = Boolean(context);
    const ext = context?.getExtension('WEBGL_lose_context');
    ext?.loseContext();
    return supported;
  } catch { return false; }
};

export const probeFrameRate = (duration = 360) => new Promise<number>((resolve) => {
  let frames = 0;
  let start = 0;
  const frame = (time: number) => {
    if (!start) start = time;
    frames++;
    if (time - start >= duration) resolve(Math.round((frames - 1) * 1000 / (time - start)));
    else requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
});

export async function detectHeroTier(force?: ForcedTier): Promise<CapabilityResult> {
  const reducedMotion = force === 'reduced' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  let litePreference = false;
  try { litePreference = localStorage.getItem('merln-lite-mode') === 'true'; } catch {}
  const saveData = saveDataEnabled() || litePreference;
  const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const hardwareConcurrency = navigator.hardwareConcurrency || 4;
  const webgl = hasWebGL();
  const fps = reducedMotion || saveData ? 0 : await probeFrameRate();

  let tier: HeroTier = 'lite';
  if (!reducedMotion && !saveData && webgl && deviceMemory >= 8 && hardwareConcurrency >= 8 && fps >= 50) tier = 'full';
  else if (!reducedMotion && !saveData && deviceMemory >= 4 && hardwareConcurrency >= 4 && fps >= 32) tier = 'standard';

  return { tier: force && force !== 'reduced' ? force : tier, reducedMotion, saveData, deviceMemory, hardwareConcurrency, fps, webgl };
}

export const readForcedTier = (): ForcedTier | undefined => {
  if (typeof window === 'undefined') return undefined;
  const value = new URLSearchParams(location.search).get('tier');
  return value === 'full' || value === 'standard' || value === 'lite' || value === 'reduced' ? value : undefined;
};
