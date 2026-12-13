// Header behaviour: solid on scroll, hide on scroll down / show on scroll up (not while a menu is open),
// Solutions menu (click, ESC, outside click), mobile sheet (focus trap, ESC, scroll lock, aria-expanded).
import { $, $$ } from './util';

const hdr = $('[data-header]');
if (hdr) {
  const megaBtn = $<HTMLButtonElement>('[data-mega-toggle]', hdr);
  const mega = $('[data-mega]', hdr);
  const burger = $<HTMLButtonElement>('[data-sheet-toggle]', hdr);
  const sheet = $('[data-sheet]');
  const closeBtn = sheet ? $<HTMLButtonElement>('[data-sheet-close]', sheet) : null;
  megaBtn?.removeAttribute('hidden');
  burger?.removeAttribute('hidden');

  const always = hdr.hasAttribute('data-solid');
  let lastY = scrollY;
  const menuOpen = () => megaBtn?.getAttribute('aria-expanded') === 'true' || burger?.getAttribute('aria-expanded') === 'true';
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('is-solid', always || y > 12 || megaBtn?.getAttribute('aria-expanded') === 'true');
    if (!menuOpen() && !hdr.contains(document.activeElement)) hdr.classList.toggle('is-hidden', y > 140 && y > lastY + 2);
    if (y < lastY - 2 || y < 140) hdr.classList.remove('is-hidden');
    lastY = y;
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
  hdr.addEventListener('focusin', () => hdr.classList.remove('is-hidden'));

  // Solutions menu
  const setMega = (open: boolean, focusBack = false) => {
    if (!megaBtn || !mega) return;
    megaBtn.setAttribute('aria-expanded', String(open));
    mega.hidden = !open;
    hdr.classList.toggle('is-solid', always || open || scrollY > 12);
    if (!open && focusBack) megaBtn.focus();
  };
  megaBtn?.addEventListener('click', () => setMega(megaBtn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (e) => { if (mega && !mega.hidden && !hdr.contains(e.target as Node)) setMega(false); });
  hdr.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mega && !mega.hidden) { e.stopPropagation(); setMega(false, true); } });
  mega?.addEventListener('focusout', (e) => { if (!hdr.contains(e.relatedTarget as Node)) setMega(false); });

  // Mobile sheet
  const focusables = () => sheet ? $$<HTMLElement>('a[href], button:not([disabled]), summary', sheet).filter((el) => el.offsetParent !== null) : [];
  const setSheet = (open: boolean) => {
    if (!sheet || !burger) return;
    burger.setAttribute('aria-expanded', String(open));
    sheet.hidden = !open;
    document.documentElement.classList.toggle('is-locked', open);
    if (open) closeBtn?.focus(); else burger.focus();
  };
  burger?.addEventListener('click', () => setSheet(true));
  closeBtn?.addEventListener('click', () => setSheet(false));
  sheet?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { setSheet(false); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(); if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  // Close the sheet if the viewport grows past the mobile breakpoint.
  matchMedia('(min-width: 900px)').addEventListener('change', (m) => { if (m.matches && sheet && !sheet.hidden) setSheet(false); });
  // Same-page anchor links inside the sheet: close it after navigating.
  sheet?.addEventListener('click', (e) => { const a = (e.target as Element).closest('a'); if (a && a.hash && a.pathname === location.pathname) setSheet(false); });
}
