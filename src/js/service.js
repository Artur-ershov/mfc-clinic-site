import '../styles/service.css';
import { initCommon } from './common.js';
import { playIntro, initReveals } from './modules/reveal.js';
import { initFaq } from './modules/faq.js';
import { initBeforeAfter } from './modules/beforeAfter.js';
import { initForms } from './modules/form.js';

initCommon();
playIntro();
initReveals();
initFaq();
initBeforeAfter();
initForms();
