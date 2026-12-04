import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  MathUtils,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from 'three';

import type { SceneState } from './state';

/* ------------------------------------------------------------------ *
 * Shapes. Each returns `n` points as a flat xyz array.
 * ------------------------------------------------------------------ */

/** Deterministic pseudo-random, so every visit looks the same. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(r: () => number) {
  return Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r());
}

/** Banded orb with a sparse halo. */
function orb(n: number) {
  const r = rng(1);
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const shell = Math.floor(n * 0.82);
  for (let i = 0; i < n; i++) {
    let x: number, y: number, z: number;
    if (i < shell) {
      const yy = 1 - (i / (shell - 1)) * 2;
      const rad = Math.sqrt(1 - yy * yy);
      const th = golden * i;
      const lat = Math.asin(yy);
      const R = 1.7 + 0.045 * Math.sin(lat * 14 + Math.cos(th * 3) * 1.5) + gauss(r) * 0.015;
      x = Math.cos(th) * rad * R;
      y = yy * R;
      z = Math.sin(th) * rad * R;
    } else {
      // halo: a thin tilted ring plus loose dust
      if (r() < 0.6) {
        const a = r() * Math.PI * 2;
        const R = 2.45 + gauss(r) * 0.07;
        x = Math.cos(a) * R;
        y = gauss(r) * 0.03;
        z = Math.sin(a) * R;
        const t = 0.42; // tilt
        const yy = y * Math.cos(t) - z * Math.sin(t);
        z = y * Math.sin(t) + z * Math.cos(t);
        y = yy;
      } else {
        const u = r() * 2 - 1, a = r() * Math.PI * 2, R = 2.2 + r() * 1.4;
        const s = Math.sqrt(1 - u * u);
        x = s * Math.cos(a) * R;
        y = u * R;
        z = s * Math.sin(a) * R;
      }
    }
    out.set([x, y, z], i * 3);
  }
  return out;
}

/** Hexagonal double-terminated crystal as triangles (flat xyz x3). */
function crystalTris(): number[][] {
  const rings = [
    { y: -1.15, r: 0.98 },
    { y: 0.05, r: 1.04 },
    { y: 1.2, r: 0.95 },
  ];
  const tip = [0.06, 2.55, -0.04];
  const bottom = [-0.04, -2.05, 0.05];
  const ring = (y: number, rad: number) =>
    Array.from({ length: 6 }, (_, k) => {
      const a = (k * Math.PI) / 3 + 0.08 * Math.sin(k * 2.3);
      return [Math.cos(a) * rad, y + 0.06 * Math.cos(k * 1.7), Math.sin(a) * rad];
    });
  const R = rings.map((g) => ring(g.y, g.r));
  const tris: number[][] = [];
  for (let s = 0; s < R.length - 1; s++)
    for (let k = 0; k < 6; k++) {
      const a = R[s][k], b = R[s][(k + 1) % 6], c = R[s + 1][(k + 1) % 6], d = R[s + 1][k];
      tris.push([...a, ...c, ...b], [...a, ...d, ...c]);
    }
  const top = R[R.length - 1];
  for (let k = 0; k < 6; k++) tris.push([...top[k], ...tip, ...top[(k + 1) % 6]]);
  for (let k = 0; k < 6; k++) tris.push([...R[0][k], ...R[0][(k + 1) % 6], ...bottom]);
  return tris;
}

/** A cluster of three crystals: faces filled lightly, edges dense. */
function crystals(n: number) {
  const r = rng(2);
  const tris = crystalTris();
  const parts = [
    { s: 0.78, rz: 0.05, ox: 0.1, oy: 0.25, w: 0.56 },
    { s: 0.5, rz: -0.55, ox: 1.05, oy: -0.55, w: 0.25 },
    { s: 0.4, rz: 0.6, ox: -0.95, oy: -0.75, w: 0.19 },
  ];
  const areas = tris.map((t) => {
    const ux = t[3] - t[0], uy = t[4] - t[1], uz = t[5] - t[2];
    const vx = t[6] - t[0], vy = t[7] - t[1], vz = t[8] - t[2];
    return Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) / 2;
  });
  const total = areas.reduce((a, b) => a + b, 0);
  const pick = () => {
    let x = r() * total;
    for (let i = 0; i < tris.length; i++) if ((x -= areas[i]) <= 0) return tris[i];
    return tris[tris.length - 1];
  };
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    let w = r();
    const p = parts.find((q) => (w -= q.w) <= 0) ?? parts[0];
    const t = pick();
    let a = r(), b = r();
    if (r() < 0.45) {
      // on an edge
      const e = Math.floor(r() * 3);
      const k = r();
      if (e === 0) { a = k; b = 0; } else if (e === 1) { a = 0; b = k; } else { a = k; b = 1 - k; }
    } else if (a + b > 1) {
      a = 1 - a;
      b = 1 - b;
    }
    let x = t[0] + (t[3] - t[0]) * a + (t[6] - t[0]) * b;
    let y = t[1] + (t[4] - t[1]) * a + (t[7] - t[1]) * b;
    const z = (t[2] + (t[5] - t[2]) * a + (t[8] - t[2]) * b) * p.s;
    x *= p.s;
    y *= p.s;
    const c = Math.cos(p.rz), s = Math.sin(p.rz);
    out.set([x * c - y * s + p.ox, x * s + y * c + p.oy, z], i * 3);
  }
  return out;
}

/** Three-armed spiral galaxy in the xz plane. */
function galaxy(n: number) {
  const r = rng(3);
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const R = Math.pow(r(), 1.6) * 6.2;
    const arm = Math.floor(r() * 3);
    const a = (arm * Math.PI * 2) / 3 + R * 0.85 + gauss(r) * (0.35 / (R * 0.4 + 0.6));
    const spread = 0.25 + R * 0.04;
    out.set(
      [Math.cos(a) * R + gauss(r) * spread * 0.4, gauss(r) * 0.12 * (1.2 - R / 6.2), Math.sin(a) * R + gauss(r) * spread * 0.4],
      i * 3,
    );
  }
  return out;
}

/** Points sampled from text drawn on a 2D canvas, given a little depth. */
function glyph(n: number, text: string, seed: number, height = 3) {
  const r = rng(seed);
  const W = 640, H = 320;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d');
  const out = new Float32Array(n * 3);
  if (!ctx) return orb(n);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 250px 'Bricolage Grotesque Variable', system-ui, sans-serif`;
  ctx.fillText(text, W / 2, H / 2 + 10);
  const data = ctx.getImageData(0, 0, W, H).data;
  const px: number[] = [];
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (data[(y * W + x) * 4 + 3] > 140) px.push(x, y);
  const count = px.length / 2;
  if (!count) return orb(n);
  const k = height / H;
  for (let i = 0; i < n; i++) {
    const j = Math.floor(r() * count) * 2;
    out.set([(px[j] - W / 2 + r() * 2) * k, -(px[j + 1] - H / 2 + r() * 2) * k, gauss(r) * 0.18], i * 3);
  }
  return out;
}

/* ------------------------------------------------------------------ *
 * Shaders. All morphing happens on the GPU.
 * ------------------------------------------------------------------ */

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uAspect;
  uniform vec2 uMouse;
  uniform float uRepel;
  attribute vec3 aS1;
  attribute vec3 aS2;
  attribute vec3 aS3;
  attribute vec3 aS4;
  attribute vec4 aRand;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  vec3 shapeAt(float i) {
    if (i < 0.5) return position;
    if (i < 1.5) return aS1;
    if (i < 2.5) return aS2;
    if (i < 3.5) return aS3;
    return aS4;
  }

  void main() {
    float a = floor(uMorph);
    float b = min(a + 1.0, 4.0);
    float f = uMorph - a;
    float d = aRand.x * 0.4;
    float t = smoothstep(d, d + 0.6, f);
    vec3 p = mix(shapeAt(a), shapeAt(b), t);

    // swarm while travelling between shapes
    float travel = sin(t * 3.14159);
    vec3 drift = vec3(
      sin(uTime * 0.6 + aRand.y * 6.2831 + p.y),
      cos(uTime * 0.7 + aRand.z * 6.2831 + p.x),
      sin(uTime * 0.5 + aRand.w * 6.2831)
    );
    p += drift * travel * (0.5 + aRand.x * 1.2);
    // constant shimmer
    p += 0.02 * vec3(sin(uTime * 1.3 + aRand.z * 40.0), cos(uTime * 1.1 + aRand.y * 40.0), sin(uTime + aRand.x * 40.0));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec4 clip = projectionMatrix * mv;

    // push away from the pointer
    vec2 ndc = clip.xy / clip.w;
    vec2 dv = ndc - uMouse;
    dv.x *= uAspect;
    float dist = length(dv);
    float push = smoothstep(0.32, 0.0, dist) * 0.1 * uRepel;
    vec2 dir = dist > 0.0001 ? dv / dist : vec2(0.0);
    dir.x /= uAspect;
    clip.xy += dir * push * clip.w;

    gl_Position = clip;
    float big = step(0.985, aRand.y) * 2.2;
    gl_PointSize = uSize * (0.55 + aRand.w * 0.8 + big) * uPixelRatio / -mv.z;

    vColor = aColor;
    vAlpha = (0.7 + 0.3 * sin(uTime * 1.8 + aRand.y * 50.0)) * (1.0 + travel * 0.3);
  }
`;

const fragment = /* glsl */ `
  uniform float uAlpha;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a = a * a;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a * vAlpha * uAlpha);
  }
`;

/* ------------------------------------------------------------------ */

export async function initParticles(canvas: HTMLCanvasElement, state: SceneState) {
  const small = window.matchMedia('(max-width: 899px)').matches;
  const n = small ? 14000 : 38000;

  try {
    await document.fonts.load(`700 250px 'Bricolage Grotesque Variable'`);
  } catch {
    /* fall back to the system font */
  }

  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  const pr = Math.min(window.devicePixelRatio, small ? 1.5 : 1.75);
  renderer.setPixelRatio(pr);

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(orb(n), 3));
  geo.setAttribute('aS1', new BufferAttribute(crystals(n), 3));
  geo.setAttribute('aS2', new BufferAttribute(galaxy(n), 3));
  geo.setAttribute('aS3', new BufferAttribute(glyph(n, '</>', 4, 2.4), 3));
  geo.setAttribute('aS4', new BufferAttribute(glyph(n, '@', 5, 3.6), 3));

  const r = rng(9);
  const rand = new Float32Array(n * 4);
  const col = new Float32Array(n * 3);
  const palette = [new Color('#b9a0ff'), new Color('#8d5cf6'), new Color('#f3eeff'), new Color('#7cc4ff')];
  const weights = [0.4, 0.26, 0.24, 0.1];
  const c = new Color();
  for (let i = 0; i < n; i++) {
    rand.set([r(), r(), r(), r()], i * 4);
    let w = r(), k = 0;
    while (k < weights.length - 1 && (w -= weights[k]) > 0) k++;
    c.copy(palette[k]).lerp(palette[(k + 1) % palette.length], r() * 0.25);
    col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('aRand', new BufferAttribute(rand, 4));
  geo.setAttribute('aColor', new BufferAttribute(col, 3));

  const uniforms = {
    uTime: { value: 0 },
    uMorph: { value: 0 },
    uSize: { value: small ? 38 : 36 },
    uPixelRatio: { value: pr },
    uAspect: { value: 1 },
    uMouse: { value: new Vector2(9, 9) },
    uRepel: { value: 0 },
    uAlpha: { value: 1 },
  };
  const mat = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const points = new Points(geo, mat);
  points.frustumCulled = false;

  const group = new Group();
  group.add(points);
  scene.add(group);

  let vw = 1, vh = 1;
  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    vh = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    vw = vh * camera.aspect;
    uniforms.uAspect.value = camera.aspect;
  }
  resize();
  window.addEventListener('resize', resize);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0, active: 0, target: 0 };
  window.addEventListener(
    'pointermove',
    (ev) => {
      mouse.tx = ev.clientX / window.innerWidth - 0.5;
      mouse.ty = ev.clientY / window.innerHeight - 0.5;
      mouse.target = ev.pointerType === 'mouse' ? 1 : 0;
    },
    { passive: true },
  );
  document.addEventListener('pointerleave', () => (mouse.target = 0));

  let running = true;
  let time = 0;
  let turn = 0;
  let prev = performance.now();
  const TAU = Math.PI * 2;

  function frame(now: number) {
    if (!running) return;
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    time += dt;
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;
    mouse.active += (mouse.target - mouse.active) * 0.05;

    // keep turning while spin is on; otherwise ease back to facing front
    turn += dt * 0.22 * state.spin;
    if (state.spin < 0.999) turn += (Math.round(turn / TAU) * TAU - turn) * Math.min(1, dt * 2.5 * (1 - state.spin));

    group.position.set(state.x * vw, state.y * vh + Math.sin(time * 0.6) * 0.06, 0);
    group.scale.setScalar(state.scale * (small ? 0.62 : 1));
    group.rotation.set(state.rx + mouse.y * 0.18, state.ry + turn + mouse.x * 0.3, 0);

    uniforms.uTime.value = time;
    uniforms.uMorph.value = state.morph;
    uniforms.uAlpha.value = state.alpha;
    uniforms.uMouse.value.set(mouse.tx * 2, -mouse.ty * 2);
    uniforms.uRepel.value = mouse.active;

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) running = false;
    else if (!running) {
      running = true;
      prev = performance.now();
      requestAnimationFrame(frame);
    }
  });
}
