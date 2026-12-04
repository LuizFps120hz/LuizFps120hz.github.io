import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { createState, type SceneState } from './state';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

// copy-to-clipboard buttons (Discord handle); works with or without motion
document.querySelectorAll<HTMLButtonElement>('button[data-copy]').forEach((btn) =>
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy ?? '';
    const label = btn.querySelector<HTMLElement>('.hint');
    try {
      await navigator.clipboard.writeText(value);
      if (label) label.textContent = 'copiado';
    } catch {
      if (label) label.textContent = value;
    }
    if (label) window.setTimeout(() => (label.textContent = 'copiar'), 1600);
  }),
);

if (reduce) {
  root.classList.add('static');
} else {
  root.classList.add('motion');
  start();
}

function start() {
  // ---- smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync ----
  const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const el = document.querySelector<HTMLElement>(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: 0, duration: 1.4 });
    }),
  );

  // ---- one orchestrated entrance ----
  const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
  intro
    .from('.hero .line > span', { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.15)
    .from('.hero .sub', { autoAlpha: 0, y: 16, duration: 1 }, 0.75)
    .from('.bar', { autoAlpha: 0, duration: 1 }, 0.9)
    .from('.cue', { autoAlpha: 0, duration: 1 }, 1.2);

  // ---- statement: words light up as you read ----
  gsap.to('.statement .w', {
    opacity: 1,
    stagger: 0.05,
    ease: 'none',
    scrollTrigger: { trigger: '.statement', start: 'top 75%', end: 'bottom 55%', scrub: true },
  });

  // ---- headings and blocks slide in once ----
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) =>
    gsap.from(el, {
      y: 40,
      autoAlpha: 0,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    }),
  );

  const mm = gsap.matchMedia();

  // ---- work: horizontal reel on wide screens ----
  mm.add('(min-width: 900px)', () => {
    const track = document.querySelector<HTMLElement>('.reel');
    const pin = document.querySelector<HTMLElement>('.reel-pin');
    if (!track || !pin) return;
    const distance = () => track.scrollWidth - window.innerWidth;
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 1, invalidateOnRefresh: true },
    });
    gsap.utils.toArray<HTMLElement>('.panel .shot img').forEach((img) =>
      gsap.fromTo(img, { scale: 1.12 }, {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: img, containerAnimation: tween, start: 'left right', end: 'center center', scrub: true },
      }),
    );
  });

  // ---- 3D particles, loaded after first paint ----
  if (hasWebGL()) {
    const canvas = document.querySelector<HTMLCanvasElement>('#gl');
    if (canvas) {
      const state = createState();
      const go = () =>
        import('./particles').then(async ({ initParticles }) => {
          await initParticles(canvas, state);
          root.classList.add('gl');
          gsap.fromTo(canvas, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, ease: 'power2.out' });
          buildScenes(state);
        });
      if ('requestIdleCallback' in window) requestIdleCallback(() => go(), { timeout: 800 });
      else setTimeout(go, 200);
    }
  }
}

/** One pose per section. The timeline time is measured in scrolled pixels. */
function buildScenes(state: SceneState) {
  const wide = window.matchMedia('(min-width: 900px)').matches;
  const poses: Record<string, Partial<SceneState>> = wide
    ? {
        about: { x: -0.26, y: -0.02, scale: 0.9, rx: 0.1, ry: 0, morph: 1, spin: 1, alpha: 0.85 },
        work: { x: 0, y: -0.42, scale: 1.25, rx: 1.28, ry: 0, morph: 2, spin: 0.5, alpha: 0.7 },
        stack: { x: -0.3, y: -0.14, scale: 0.6, rx: 0, ry: 0, morph: 3, spin: 0, alpha: 0.55 },
        contact: { x: 0.28, y: 0.2, scale: 0.72, rx: 0, ry: 0, morph: 4, spin: 0, alpha: 1 },
      }
    : {
        about: { x: 0, y: 0.2, scale: 0.7, rx: 0.1, morph: 1, spin: 1, alpha: 0.35 },
        work: { x: 0, y: -0.4, scale: 1.1, rx: 1.28, morph: 2, spin: 0.5, alpha: 0.45 },
        stack: { x: 0.24, y: 0.37, scale: 0.4, rx: 0, morph: 3, spin: 0, alpha: 0.35 },
        contact: { x: 0, y: 0.37, scale: 0.45, rx: 0, morph: 4, spin: 0, alpha: 0.8 },
      };
  if (!wide) Object.assign(state, { x: 0, y: 0.19, scale: 0.8 });
  const initial = { ...state };

  let tl: gsap.core.Timeline | null = null;
  const build = () => {
    tl?.scrollTrigger?.kill();
    tl?.kill();
    Object.assign(state, initial);
    const H = window.innerHeight;
    const total = document.documentElement.scrollHeight - H;
    tl = gsap.timeline({
      scrollTrigger: { trigger: document.body, start: 0, end: total, scrub: 1.4 },
    });
    for (const [id, pose] of Object.entries(poses)) {
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + window.scrollY;
      tl.to(state, { ...pose, duration: H * 0.8, ease: 'power2.inOut' }, Math.max(0, top - H * 0.55));
    }
    tl.to({}, { duration: Math.max(1, total - tl.duration()) });
  };
  ScrollTrigger.refresh();
  build();
  let t = 0;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = window.setTimeout(() => { ScrollTrigger.refresh(); build(); }, 250);
  });
}
