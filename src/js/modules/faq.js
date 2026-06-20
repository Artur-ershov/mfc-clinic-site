import { qsa } from './utils.js';

/* Single-open accordion with smooth height */
export function initFaq() {
  const items = qsa('.faq');
  if (!items.length) return;

  items.forEach((item) => {
    const q = item.querySelector('.faq__q');
    const a = item.querySelector('.faq__a');
    q.setAttribute('aria-expanded', 'false');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      items.forEach((o) => {
        if (o !== item && o.classList.contains('is-open')) {
          o.classList.remove('is-open');
          o.querySelector('.faq__a').style.height = '0px';
          o.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
        }
      });
      if (isOpen) {
        item.classList.remove('is-open'); a.style.height = '0px'; q.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('is-open'); a.style.height = a.scrollHeight + 'px'; q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  window.addEventListener('resize', () => {
    qsa('.faq.is-open .faq__a').forEach((a) => { a.style.height = a.scrollHeight + 'px'; });
  });
}
