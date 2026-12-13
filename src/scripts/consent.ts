// Cookie consent. Accept / Reject equal, X = reject, 6-month memory, footer button reopens.
// Non-essential scripts (analytics) load only after consent. Storage key and shape unchanged.
import { $, $$, store } from './util';

declare global { interface Window { MERLN_ANALYTICS_SRC?: string; __an?: number } }

const ck = $('[data-cookie]');
const KEY = 'merln_consent', SIX = 15552000000;
type Consent = { a: boolean; t: number } | null;
const read = (): Consent => { try { return JSON.parse(store(KEY) || 'null'); } catch (e) { return null; } };
const apply = (v: Consent) => {
  if (v && v.a && window.MERLN_ANALYTICS_SRC && !window.__an) {
    window.__an = 1;
    const s = document.createElement('script'); s.src = window.MERLN_ANALYTICS_SRC; s.async = true; document.head.appendChild(s);
  }
};

if (ck) {
  let opener: HTMLElement | null = null;
  const panel = $('[data-ck-panel]', ck)!, more = $<HTMLButtonElement>('[data-ck="custom"]', ck)!, box = $<HTMLInputElement>('[data-ck-analytics]', ck)!;
  const show = (focus: boolean) => {
    const cur = read(); box.checked = !!cur?.a;
    ck.hidden = false;
    if (focus) ($<HTMLElement>('[data-ck="all"]', ck))?.focus();
  };
  const save = (a: boolean) => {
    store(KEY, JSON.stringify({ a, t: Date.now() }));
    ck.hidden = true; panel.hidden = true; more.hidden = false;
    apply({ a, t: Date.now() });
    opener?.focus(); opener = null;
  };
  const cv = read();
  if (!cv || Date.now() - cv.t > SIX) setTimeout(() => show(false), 1200);
  else apply(cv);
  ck.addEventListener('click', (e) => {
    const act = (e.target as Element).closest<HTMLElement>('[data-ck]')?.dataset.ck;
    if (act === 'all') save(true);
    else if (act === 'none' || act === 'close') save(false);
    else if (act === 'custom') { panel.hidden = false; more.hidden = true; box.focus(); }
    else if (act === 'save') save(box.checked);
  });
  ck.addEventListener('keydown', (e) => { if (e.key === 'Escape') save(false); });
  $$('[data-ck-open]').forEach((b) => b.addEventListener('click', () => { opener = b; show(true); }));
}
