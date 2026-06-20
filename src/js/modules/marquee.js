import { qs, reduced } from './utils.js';
import { getLenis } from './smooth.js';

/* Seamless marquee with scroll-velocity speed-up + skew */
export function initMarquee() {
  const track = qs('.marquee__track');
  if (!track) return;
  const group = qs('.marquee__group', track);
  if (!group) return;

  const clone = group.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  track.appendChild(clone);

  let w = group.offsetWidth;
  window.addEventListener('resize', () => { w = group.offsetWidth; });

  if (reduced) { track.style.transform = 'translateX(0)'; return; }

  let x = 0, vel = 0;
  const lenis = getLenis();
  if (lenis) lenis.on('scroll', (l) => { vel = l.velocity || 0; });

  const base = 0.55;
  const tick = () => {
    requestAnimationFrame(tick);
    const extra = Math.min(Math.abs(vel) * 0.45, 16);
    x -= base + extra;
    if (-x >= w) x += w;
    const skew = Math.max(-7, Math.min(7, vel * 0.5));
    track.style.transform = `translateX(${x.toFixed(2)}px) skewX(${skew.toFixed(2)}deg)`;
    vel *= 0.9;
  };
  tick();
}
