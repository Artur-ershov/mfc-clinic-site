import { qs, qsa } from './utils.js';
import { scrollTo, getLenis } from './smooth.js';

export function initNav() {
  const nav = qs('.nav');
  if (!nav) return;
  const burger = qs('.burger');
  const menu = qs('.menu');
  const body = document.body;

  /* scrolled + hide-on-down state */
  let last = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    if (!body.classList.contains('menu-open')) {
      if (y > last && y > 480) nav.classList.add('is-hidden');
      else nav.classList.remove('is-hidden');
    }
    last = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  const links = menu ? qsa('.menu__list a', menu) : [];
  const setMenu = (open) => {
    body.classList.toggle('menu-open', open);
    burger?.setAttribute('aria-expanded', String(open));
    links.forEach((a, i) => { a.style.transitionDelay = open ? `${0.18 + i * 0.06}s` : '0s'; });
    const lenis = getLenis();
    if (open) { lenis ? lenis.stop() : (body.style.overflow = 'hidden'); }
    else { lenis ? lenis.start() : (body.style.overflow = ''); }
  };
  burger?.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
  menu && qsa('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 940) setMenu(false); });

  /* in-page anchor smooth scroll (links starting with #) */
  qsa('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    a.addEventListener('click', (e) => {
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      scrollTo(target, { offset: -10 });
    });
  });
}
