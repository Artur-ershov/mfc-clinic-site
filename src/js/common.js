import '../styles/base.css';
import '../styles/layout.css';
import { initSmooth } from './modules/smooth.js';
import { initCursor } from './modules/cursor.js';
import { initNav } from './modules/nav.js';
import { initMagnetic } from './modules/magnetic.js';
import { initPageTransition } from './modules/pageTransition.js';

export function initCommon() {
  document.documentElement.classList.add('js');
  initSmooth();
  initNav();
  initCursor();
  initMagnetic();
  initPageTransition();
}
