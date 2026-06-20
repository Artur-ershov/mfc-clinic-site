import { qsa } from './utils.js';

/* Scrollspy: highlight the category tab for the group in view */
export function initPriceTabs() {
  const tabs = qsa('.ptab');
  const groups = qsa('.pgroup');
  if (!tabs.length || !groups.length) return;

  const tabFor = (id) => tabs.find((t) => t.getAttribute('href') === '#' + id);

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        tabs.forEach((t) => t.classList.remove('is-active'));
        tabFor(e.target.id)?.classList.add('is-active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  groups.forEach((g) => io.observe(g));
}
