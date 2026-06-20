import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reduced } from './utils.js';

gsap.registerPlugin(ScrollTrigger);

let lenis = null;

export function initSmooth() {
  if (reduced) return null;
  lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.6,
  });
  document.documentElement.classList.add('lenis');

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  window.__lenis = lenis;
  return lenis;
}

export function getLenis() { return lenis; }

export function scrollTo(target, { offset = 0, duration = 1.15 } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { offset, duration });
  } else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    }
  }
}

export { gsap, ScrollTrigger };
