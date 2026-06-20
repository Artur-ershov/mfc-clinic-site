import '../styles/prices.css';
import { initCommon } from './common.js';
import { playIntro, initReveals } from './modules/reveal.js';
import { initPriceTabs } from './modules/priceTabs.js';

initCommon();
playIntro();
initReveals();
initPriceTabs();
