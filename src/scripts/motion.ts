// Site-wide motion: smooth scrolling, scroll reveals, split headlines,
// magnetic buttons and a custom cursor. Everything is skipped when the
// visitor prefers reduced motion.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

declare global { interface Window { __lenis?: Lenis } }

// Smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync.
if (!reduce) {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (el) { e.preventDefault(); lenis.scrollTo(el as HTMLElement, { offset: -80 }); }
    });
  });
}

// Split headlines into lines of words that rise into view.
function split(el: HTMLElement) {
  const words = el.textContent!.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent!.trim());
  el.innerHTML = words.map((w) => `<span class="w" aria-hidden="true"><span class="wi">${w}</span></span>`).join(' ');
  return el.querySelectorAll<HTMLElement>('.wi');
}

document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
  const keepHTML = el.querySelector('.dim');
  if (keepHTML) return; // headlines with styled spans animate as a whole
  const parts = split(el);
  if (reduce) return;
  gsap.set(parts, { yPercent: 110 });
  const immediate = el.hasAttribute('data-split-now');
  gsap.to(parts, {
    yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06, delay: immediate ? 0.15 : 0,
    scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 88%' },
  });
});

// Generic reveal.
const reveals = document.querySelectorAll<HTMLElement>('.reveal');
if (reduce) reveals.forEach((el) => el.classList.add('is-in'));
else reveals.forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => el.classList.add('is-in') }));

// Parallax on [data-speed] elements.
if (!reduce) {
  document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
    const s = parseFloat(el.dataset.speed || '0.2');
    gsap.fromTo(el, { yPercent: -s * 50 }, { yPercent: s * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

// Magnetic buttons.
if (finePointer && !reduce) {
  document.querySelectorAll<HTMLElement>('.btn, [data-magnetic]').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3.out' });
    });
    b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' }));
  });
}

// Custom cursor: a dot and a trailing ring that grows over interactive things.
if (finePointer && !reduce) {
  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'cursor-dot'; ring.className = 'cursor-ring';
  dot.setAttribute('aria-hidden', 'true'); ring.setAttribute('aria-hidden', 'true');
  document.body.append(dot, ring);
  document.documentElement.classList.add('has-cursor');
  const xd = gsap.quickTo(dot, 'x', { duration: 0.08 }), yd = gsap.quickTo(dot, 'y', { duration: 0.08 });
  const xr = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), yr = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
  window.addEventListener('pointermove', (e) => { xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY); });
  document.addEventListener('pointerover', (e) => {
    const t = e.target as HTMLElement;
    const label = t.closest<HTMLElement>('[data-cursor]')?.dataset.cursor;
    ring.dataset.label = label || '';
    ring.classList.toggle('is-label', !!label);
    ring.classList.toggle('is-hover', !!t.closest('a, button, [role="tab"], [data-cursor]'));
  });
  document.addEventListener('pointerleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('pointerenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
}

window.addEventListener('load', () => ScrollTrigger.refresh());
