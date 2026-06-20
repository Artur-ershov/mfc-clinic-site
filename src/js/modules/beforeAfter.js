import { qsa, clamp } from './utils.js';

/* Draggable before/after comparison slider */
export function initBeforeAfter() {
  qsa('.ba').forEach((ba) => {
    const before = ba.querySelector('.ba__pane--before');
    const handle = ba.querySelector('.ba__handle');
    if (!before || !handle) return;

    let dragging = false;
    const set = (p) => {
      const v = clamp(p, 2, 98);
      before.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
      handle.style.left = v + '%';
    };
    const pct = (clientX) => {
      const r = ba.getBoundingClientRect();
      return ((clientX - r.left) / r.width) * 100;
    };
    set(50);

    ba.addEventListener('pointerdown', (e) => {
      dragging = true;
      ba.setPointerCapture?.(e.pointerId);
      set(pct(e.clientX));
    });
    ba.addEventListener('pointermove', (e) => {
      if (dragging || e.pointerType === 'mouse') set(pct(e.clientX));
    });
    window.addEventListener('pointerup', () => { dragging = false; });
  });
}
