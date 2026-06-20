import { gsap, ScrollTrigger } from './smooth.js';
import { qsa, reduced } from './utils.js';

/* NOTE: GSAP does not read transforms applied via stylesheet rules, only inline.
   So we use fromTo() with explicit start values (matching base.css hidden states)
   to guarantee both the start and the visible end state. */

/* Intro timeline for above-the-fold hero ([data-intro], [data-intro-line]) */
export function playIntro() {
  if (reduced) return;
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
  const lines = qsa('[data-intro-line] > *');
  const items = qsa('[data-intro]');
  if (lines.length) tl.fromTo(lines, { y: (i, t) => t.offsetHeight * 1.15 }, { y: 0, duration: 1.15, stagger: 0.1 }, 0);
  if (items.length) tl.fromTo(items, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 }, '-=0.7');
}

/* Scroll-triggered reveals for the rest of the page */
export function initReveals() {
  if (reduced) return;

  qsa('[data-reveal]').forEach((el) => {
    const d = parseFloat(el.dataset.delay || 0);
    gsap.fromTo(el,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: d, overwrite: 'auto',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  qsa('[data-reveal-line]').forEach((el) => {
    gsap.fromTo(el.children,
      { y: (i, t) => t.offsetHeight * 1.15 },
      { y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, overwrite: 'auto',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  /* count-up numbers: <span data-count="99" data-suffix="%"> */
  qsa('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const dec = (el.dataset.dec | 0);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end, duration: 1.6, ease: 'power2.out',
      onUpdate: () => { el.textContent = prefix + obj.v.toFixed(dec) + suffix; },
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  requestAnimationFrame(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
