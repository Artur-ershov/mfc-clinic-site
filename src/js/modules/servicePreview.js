import { qsa, isTouch, lerp } from './utils.js';

/* Image/gradient preview that trails the cursor over the services list */
export function initServicePreview() {
  if (isTouch) return;
  const rows = qsa('.svc[data-grad]');
  if (!rows.length) return;

  const prev = document.createElement('div');
  prev.className = 'svc-preview';
  prev.setAttribute('aria-hidden', 'true');
  const inner = document.createElement('div'); inner.className = 'svc-preview__inner';
  const label = document.createElement('span'); label.className = 'svc-preview__label';
  inner.appendChild(label); prev.appendChild(inner);
  document.body.appendChild(prev);

  rows.forEach((r) => {
    r.addEventListener('pointerenter', () => {
      inner.style.background = r.dataset.grad;
      label.textContent = r.dataset.label || r.querySelector('.svc__name')?.textContent || '';
      prev.classList.add('is-on');
    });
    r.addEventListener('pointerleave', () => prev.classList.remove('is-on'));
  });

  let tx = window.innerWidth / 2, ty = window.innerHeight / 2, x = tx, y = ty;
  window.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  const raf = () => {
    x = lerp(x, tx, 0.13); y = lerp(y, ty, 0.13);
    prev.style.left = x + 'px'; prev.style.top = y + 'px';
    requestAnimationFrame(raf);
  };
  raf();
}
