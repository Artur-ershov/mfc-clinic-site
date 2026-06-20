import { qs, qsa, reduced } from './utils.js';
import { gsap } from './smooth.js';

/* Wipe overlay between internal pages (MPA). Reveal handled by each page's intro. */
export function initPageTransition() {
  const wipe = qs('.page-wipe');
  if (!wipe || reduced) return;

  const internal = (href) =>
    href && !href.startsWith('#') && !href.startsWith('http') &&
    !href.startsWith('tel:') && !href.startsWith('mailto:');

  qsa('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (!internal(href) || a.target === '_blank') return;
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      gsap.fromTo(wipe,
        { scaleY: 0, transformOrigin: 'bottom' },
        { scaleY: 1, duration: 0.55, ease: 'power3.inOut', onComplete: () => { window.location.href = href; } });
    });
  });

  // restore on bfcache back/forward
  window.addEventListener('pageshow', (e) => { if (e.persisted) gsap.set(wipe, { scaleY: 0 }); });
}
