import * as THREE from 'three';
import { gsap, ScrollTrigger } from './smooth.js';
import { reduced, lerp } from './utils.js';

/* Particle "smile" — particles morph from chaos into an upward smile arc. */
export function initHero(canvas) {
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 15;

  const small = window.innerWidth < 720;
  const N = small ? 3200 : 6500;

  const target = new Float32Array(N * 3);
  const start = new Float32Array(N * 3);
  const colors = new Float32Array(N * 3);
  const phase = new Float32Array(N);

  const inkA = new THREE.Color('#211b12');
  const inkB = new THREE.Color('#4a3422');
  const gold = new THREE.Color('#b07d3f');
  const g3 = () => (Math.random() + Math.random() + Math.random() - 1.5);

  for (let i = 0; i < N; i++) {
    const t = Math.random();
    const x = (t - 0.5) * 17;
    const y = 0.058 * x * x - 2.4 + 1.0;          // upward smile parabola
    const edge = 1 - Math.abs(t - 0.5) * 0.5;     // thicker toward center
    const spread = 1.25 * edge;
    target[i * 3]     = x + g3() * spread;
    target[i * 3 + 1] = y + g3() * spread * 0.8;
    target[i * 3 + 2] = g3() * spread * 1.6;

    start[i * 3]     = (Math.random() - 0.5) * 48;
    start[i * 3 + 1] = (Math.random() - 0.5) * 36;
    start[i * 3 + 2] = (Math.random() - 0.5) * 36;

    // colour: mostly warm ink, a sprinkle of gold near the centre
    const isGold = Math.random() < 0.16 && edge > 0.7;
    const c = isGold ? gold : (Math.random() < 0.5 ? inkA : inkB);
    const sh = 0.6 + Math.random() * 0.4;
    colors[i * 3] = c.r * sh; colors[i * 3 + 1] = c.g * sh; colors[i * 3 + 2] = c.b * sh;
    phase[i] = Math.random() * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(N * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  // soft round sprite
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const cx = c.getContext('2d');
  const grd = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.45, 'rgba(255,255,255,.55)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  cx.fillStyle = grd; cx.fillRect(0, 0, 64, 64);
  const sprite = new THREE.CanvasTexture(c);

  const mat = new THREE.PointsMaterial({
    size: small ? 0.14 : 0.12, map: sprite, vertexColors: true,
    transparent: true, opacity: 0.9, depthWrite: false, sizeAttenuation: true,
  });
  const points = new THREE.Points(geo, mat);
  const group = new THREE.Group(); group.add(points); scene.add(group);

  const arr = geo.attributes.position.array;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const prog = { v: 0 };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width) || window.innerWidth);
    const h = Math.max(1, Math.round(rect.height) || window.innerHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  window.addEventListener('resize', resize);
  resize();
  // a couple of deferred passes in case layout/fonts settle after init
  requestAnimationFrame(resize);
  window.addEventListener('load', resize);

  if (reduced) {
    // single static frame, fully formed
    for (let i = 0; i < N * 3; i++) arr[i] = target[i];
    geo.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
    return;
  }

  window.addEventListener('pointermove', (e) => {
    mouse.tx = e.clientX / window.innerWidth - 0.5;
    mouse.ty = e.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  gsap.to(prog, { v: 1, duration: 2.6, ease: 'power3.out', delay: 0.1 });

  // dissolve on scroll out of hero
  gsap.to(mat, {
    opacity: 0.08, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to(group.position, {
    y: 2.2, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  const clock = new THREE.Clock();
  let raf;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const time = clock.getElapsedTime();
    const p = prog.v;
    const ease = p < 1 ? 1 - Math.pow(1 - p, 3) : 1;
    for (let i = 0; i < N; i++) {
      const ix = i * 3, iy = ix + 1, iz = ix + 2;
      const ph = phase[i];
      arr[ix] = lerp(start[ix], target[ix], ease) + Math.sin(time * 0.5 + ph) * 0.05;
      arr[iy] = lerp(start[iy], target[iy], ease) + Math.sin(time * 0.7 + ph) * 0.08;
      arr[iz] = lerp(start[iz], target[iz], ease) + Math.cos(time * 0.6 + ph) * 0.06;
    }
    geo.attributes.position.needsUpdate = true;

    mouse.x = lerp(mouse.x, mouse.tx, 0.05);
    mouse.y = lerp(mouse.y, mouse.ty, 0.05);
    group.rotation.y = mouse.x * 0.5 + time * 0.025;
    group.rotation.x = -mouse.y * 0.3;
    renderer.render(scene, camera);
  };
  loop();

  // pause when offscreen (perf)
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) loop();
    else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = null; }
  }, { threshold: 0 });
  io.observe(canvas);
}
