// Open the accordion item named by the URL hash (Solutions menu deep links).
const openHash = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) return;
  const el = document.getElementById(id);
  if (el instanceof HTMLDetailsElement) { el.open = true; el.scrollIntoView({ block: 'start' }); el.querySelector('summary')?.focus({ preventScroll: true }); }
};
openHash();
addEventListener('hashchange', openHash);
