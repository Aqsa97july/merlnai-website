// Shared helpers.
export const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
export function store(k: string, v?: string): string | null {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch (e) { /* storage blocked */ }
  return null;
}

/** Calls cb(true) when the element is on screen AND the tab is visible, cb(false) otherwise. */
export function whenActive(el: Element, cb: (active: boolean) => void, rootMargin = '20%') {
  let onScreen = false, active = false;
  const update = () => { const next = onScreen && !document.hidden; if (next !== active) { active = next; cb(active); } };
  new IntersectionObserver((e) => { onScreen = e[0].isIntersecting; update(); }, { rootMargin }).observe(el);
  document.addEventListener('visibilitychange', update);
}

/** "r,g,b" from a hex custom property on :root (tokens.css), for canvas drawing. */
export function rgbVar(name: string, fallback = '183,155,184') {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const m = v.match(/^#([0-9a-f]{6})$/i);
  return m ? [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)).join(',') : fallback;
}
