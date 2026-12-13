// Preloader: fade out at 1.7 s, gone by 2.15 s (spec: max 2.2 s). The inline head script decides
// whether this is the first page of the session (html.seen) before first paint.
import { $, RM } from './util';

const pre = $('[data-pre]');
if (pre) {
  if (RM || document.documentElement.classList.contains('seen')) pre.remove();
  else {
    setTimeout(() => pre.classList.add('out'), 1700);
    setTimeout(() => pre.remove(), 2150);
  }
}
