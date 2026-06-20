export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
export const qs = (s, r = document) => r.querySelector(s);
export const qsa = (s, r = document) => Array.from(r.querySelectorAll(s));
export const lerp = (a, b, n) => a + (b - a) * n;
export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export const round = (v, p = 100) => Math.round(v * p) / p;
