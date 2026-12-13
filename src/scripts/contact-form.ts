// Contact form: client validation with visible errors, honeypot, endpoint POST with a working state,
// mailto fallback while the endpoint is a placeholder. Never logs personal data.
import { $$ } from './util';

$$<HTMLFormElement>('[data-contact-form]').forEach((f) => {
  const status = f.querySelector<HTMLElement>('[data-status]')!;
  const btn = f.querySelector<HTMLButtonElement>('[data-submit]')!;
  const d = f.dataset;
  const el = (n: string) => f.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement | null;

  const setError = (input: HTMLInputElement | HTMLTextAreaElement, msg: string) => {
    const err = document.getElementById(`${input.id}-err`);
    if (!err) return;
    const ids = (input.getAttribute('aria-describedby') || '').split(' ').filter((x) => x && x !== err.id);
    if (msg) { err.textContent = msg; err.hidden = false; input.setAttribute('aria-invalid', 'true'); ids.push(err.id); }
    else { err.hidden = true; err.textContent = ''; input.removeAttribute('aria-invalid'); }
    if (ids.length) input.setAttribute('aria-describedby', ids.join(' ')); else input.removeAttribute('aria-describedby');
  };
  const check = (input: HTMLInputElement | HTMLTextAreaElement) => {
    let msg = '';
    if (input instanceof HTMLInputElement && input.type === 'checkbox') { if (input.required && !input.checked) msg = d.consent || ''; }
    else if (input.required && !input.value.trim()) msg = d.required || '';
    else if (input instanceof HTMLInputElement && input.type === 'email' && input.value && !input.validity.valid) msg = d.email || '';
    setError(input, msg);
    return !msg;
  };
  const fields = $$<HTMLInputElement | HTMLTextAreaElement>('input[required], input[type="email"], textarea[required]', f);
  fields.forEach((i) => i.addEventListener(i.type === 'checkbox' ? 'change' : 'blur', () => { if (i.getAttribute('aria-invalid') || i.value) check(i); }));

  const busy = (on: boolean) => { btn.disabled = on; btn.toggleAttribute('aria-busy', on); if (on) btn.setAttribute('aria-busy', 'true'); };

  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (el('website')?.value) return; // honeypot: silently ignore bots
    const bad = fields.filter((i) => !check(i));
    if (bad.length) { bad[0].focus(); return; }
    const ep = d.endpoint;
    if (!ep || /XXXX/.test(ep)) {
      status.textContent = d.fallback || '';
      location.href = 'mailto:' + d.mail + '?subject=Merln%20AI&body=' + encodeURIComponent(el('message')?.value || '');
      return;
    }
    busy(true);
    status.textContent = d.sending || '';
    fetch(ep, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
      .then((r) => { if (!r.ok) throw new Error('send'); status.textContent = d.ok || ''; f.reset(); })
      .catch(() => { status.textContent = d.err || ''; })
      .finally(() => busy(false));
  });
});
