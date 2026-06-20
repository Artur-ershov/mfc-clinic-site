import { isTouch, lerp } from './utils.js';

const HOVER_SEL = 'a, button, [data-cursor], .svc, .prow, input, select, textarea, .ba';

export function initCursor() {
  if (isTouch) return;

  const wrap = document.createElement('div');
  wrap.className = 'cursor';
  wrap.setAttribute('aria-hidden', 'true');
  const dot = document.createElement('div'); dot.className = 'cursor__dot';
  const ring = document.createElement('div'); ring.className = 'cursor__ring';
  const label = document.createElement('div'); label.className = 'cursor__label';
  document.body.append(wrap, dot, ring, label);

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;
  const body = document.body;

  window.addEventListener('pointermove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    label.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;

    const t = e.target;
    const onDark = t.closest && t.closest('.is-dark');
    body.classList.toggle('cursor-on-dark', !!onDark);

    const hot = t.closest && t.closest(HOVER_SEL);
    body.classList.toggle('cursor-hover', !!hot);
    const lbl = hot && hot.getAttribute('data-cursor-label');
    if (lbl) { label.textContent = lbl; body.classList.add('cursor-label'); }
    else { body.classList.remove('cursor-label'); }
  }, { passive: true });

  window.addEventListener('pointerdown', () => body.classList.add('cursor-down'));
  window.addEventListener('pointerup', () => body.classList.remove('cursor-down'));
  window.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  window.addEventListener('mouseenter', () => { dot.style.opacity = ''; ring.style.opacity = ''; });

  const raf = () => {
    rx = lerp(rx, mx, 0.18); ry = lerp(ry, my, 0.18);
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(raf);
  };
  raf();
}
