// Scroll reveal (.rv) and kinetic headings in reveal mode. Without IntersectionObserver or with
// reduced motion everything is shown at once. Without JS nothing is hidden (html.js gate in CSS).
import { $$, RM } from './util';

const rv = $$('.rv');
if ('IntersectionObserver' in window && !RM) {
  const io = new IntersectionObserver((a) => a.forEach((x) => {
    if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
  }), { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
  rv.forEach((e) => io.observe(e));
} else rv.forEach((e) => e.classList.add('in'));
