// Site-wide behaviour: tabs, split headlines, magnetic buttons and a custom
// cursor. Motion is skipped when the visitor prefers reduced motion.
import { gsap } from 'gsap';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Tabs: [data-tabs] holds [role=tab] buttons that control [role=tabpanel] panels.
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panelOf = (t: HTMLButtonElement) => document.getElementById(t.getAttribute('aria-controls')!);
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panelOf(t);
      if (!p) return;
      p.hidden = !on;
      if (on) { p.classList.remove('is-in'); void p.offsetWidth; p.classList.add('is-in'); }
    });
    if (focus) tab.focus();
    root.dispatchEvent(new CustomEvent('tabchange', { detail: tab.dataset.tab }));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  const wanted = new URLSearchParams(location.search).get('tab');
  select(tabs.find((t) => t.dataset.tab === wanted) || tabs[0]);
});

// Split headlines into words that rise into view on load.
document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
  const text = el.textContent!.trim();
  el.setAttribute('aria-label', text);
  el.innerHTML = text.split(/\s+/).map((w) => `<span class="w" aria-hidden="true"><span class="wi">${w}</span></span>`).join(' ');
  if (reduce) return;
  const parts = el.querySelectorAll('.wi');
  gsap.fromTo(parts, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: 0.05, delay: 0.12 });
});

// Magnetic buttons.
if (finePointer && !reduce) {
  document.querySelectorAll<HTMLElement>('.btn, [data-magnetic]').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.4, ease: 'power3.out' });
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
  window.addEventListener('pointermove', (e) => { xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY); document.documentElement.classList.add('cursor-on'); });
  document.addEventListener('pointerover', (e) => {
    const t = e.target as HTMLElement;
    const label = t.closest<HTMLElement>('[data-cursor]')?.dataset.cursor;
    ring.dataset.label = label || '';
    ring.classList.toggle('is-label', !!label);
    ring.classList.toggle('is-hover', !!t.closest('a, button, [role="tab"], [data-cursor]'));
  });
  document.documentElement.addEventListener('pointerleave', () => document.documentElement.classList.remove('cursor-on'));
}
