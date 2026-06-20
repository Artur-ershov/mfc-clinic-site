import { gsap } from './smooth.js';
import { qsa, isTouch } from './utils.js';

/* Magnetic pull on [data-magnetic] elements (buttons, chips) */
export function initMagnetic() {
  if (isTouch) return;
  qsa('[data-magnetic]').forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic || 0.32);
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      gsap.to(el, { x: x * strength, y: y * strength, duration: 0.6, ease: 'power3.out' });
    };
    const reset = () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', reset);
  });
}
