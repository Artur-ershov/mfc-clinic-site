import '../styles/home.css';
import { initCommon } from './common.js';
import { initHero } from './modules/hero.js';
import { playIntro, initReveals } from './modules/reveal.js';
import { initMarquee } from './modules/marquee.js';
import { initServicePreview } from './modules/servicePreview.js';
import { initForms } from './modules/form.js';
import { qs, reduced } from './modules/utils.js';
import { gsap } from './modules/smooth.js';

initCommon();
initHero(qs('.hero__canvas'));
playIntro();
initReveals();
initMarquee();
initServicePreview();
initForms();

// hero content drifts up + fades as you scroll past
if (!reduced) {
  gsap.to('.hero__content', {
    yPercent: -14, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
}
