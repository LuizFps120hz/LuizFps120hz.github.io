import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  Group,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Points,
  PointsMaterial,
  Quaternion,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import type { CrystalState } from './state';

/** Double-terminated hexagonal quartz, slightly irregular, as a flat list of triangles. */
function crystalTriangles(): number[][] {
  const rings = [
    { y: -1.15, r: 0.98 },
    { y: 0.05, r: 1.04 },
    { y: 1.2, r: 0.95 },
  ];
  const tip = [0.06, 2.55, -0.04];
  const bottom = [-0.04, -2.05, 0.05];
  const ring = (y: number, r: number) =>
    Array.from({ length: 6 }, (_, k) => {
      const a = (k * Math.PI) / 3 + 0.08 * Math.sin(k * 2.3);
      return [Math.cos(a) * r, y + 0.06 * Math.cos(k * 1.7), Math.sin(a) * r];
    });
  const R = rings.map((g) => ring(g.y, g.r));
  const tris: number[][] = [];
  for (let s = 0; s < R.length - 1; s++) {
    for (let k = 0; k < 6; k++) {
      const a = R[s][k], b = R[s][(k + 1) % 6], c = R[s + 1][(k + 1) % 6], d = R[s + 1][k];
      tris.push([...a, ...c, ...b], [...a, ...d, ...c]);
    }
  }
  const top = R[R.length - 1];
  for (let k = 0; k < 6; k++) tris.push([...top[k], ...tip, ...top[(k + 1) % 6]]);
  for (let k = 0; k < 6; k++) tris.push([...R[0][k], ...R[0][(k + 1) % 6], ...bottom]);
  return tris;
}

export function initCrystal(canvas: HTMLCanvasElement, state: CrystalState) {
  const small = window.matchMedia('(max-width: 899px)').matches;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.25 : 1.5));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const key = new DirectionalLight(0xffffff, 1.1);
  key.position.set(3, 5, 6);
  const rimA = new PointLight(0xc39bff, 70, 30);
  rimA.position.set(-5, 2, -3);
  const rimB = new PointLight(0x5fa8ff, 45, 30);
  rimB.position.set(5, -3, -2);
  scene.add(key, rimA, rimB);

  // ---- crystal: one mesh whose triangles can fly apart ----
  const tris = crystalTriangles();
  const n = tris.length;
  const base = new Float32Array(n * 9);
  tris.forEach((t, i) => base.set(t, i * 9));
  const centroids: Vector3[] = [];
  const normals: Vector3[] = [];
  const drift: Vector3[] = [];
  const spinAxis: Vector3[] = [];
  const rand = (i: number) => {
    const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  for (let i = 0; i < n; i++) {
    const o = i * 9;
    const a = new Vector3(base[o], base[o + 1], base[o + 2]);
    const b = new Vector3(base[o + 3], base[o + 4], base[o + 5]);
    const c = new Vector3(base[o + 6], base[o + 7], base[o + 8]);
    centroids.push(a.clone().add(b).add(c).divideScalar(3));
    normals.push(b.clone().sub(a).cross(c.clone().sub(a)).normalize());
    drift.push(new Vector3(rand(i) - 0.5, rand(i + 50) - 0.5, rand(i + 99) - 0.5).multiplyScalar(2.2));
    spinAxis.push(new Vector3(rand(i + 7) - 0.5, rand(i + 13) - 0.5, rand(i + 21) - 0.5).normalize());
  }

  const geo = new BufferGeometry();
  const pos = new Float32Array(base);
  geo.setAttribute('position', new BufferAttribute(pos, 3));
  geo.computeVertexNormals();

  const mat = new MeshPhysicalMaterial({
    color: new Color('#4f2aa3'),
    roughness: 0.12,
    metalness: 0.05,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18,
    flatShading: true,
    emissive: new Color('#1d0749'),
    emissiveIntensity: 0.5,
    envMapIntensity: 0.38,
    transparent: true,
  });
  const mesh = new Mesh(geo, mat);

  // edges of every triangle, following the same motion
  const linePos = new Float32Array(n * 18);
  const lineGeo = new BufferGeometry();
  lineGeo.setAttribute('position', new BufferAttribute(linePos, 3));
  const lineMat = new LineBasicMaterial({ color: new Color('#d9ccff'), transparent: true, opacity: 0.25, depthWrite: false });
  const lines = new LineSegments(lineGeo, lineMat);

  const crystal = new Group();
  crystal.add(mesh, lines);
  scene.add(crystal);

  // ---- dust ----
  const dustCount = small ? 160 : 320;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (rand(i + 500) - 0.5) * 18;
    dustPos[i * 3 + 1] = (rand(i + 900) - 0.5) * 11;
    dustPos[i * 3 + 2] = (rand(i + 1300) - 0.5) * 8 - 2;
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new BufferAttribute(dustPos, 3));
  const dustMat = new PointsMaterial({
    color: new Color('#b9a3ff'),
    size: 0.035,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const dust = new Points(dustGeo, dustMat);
  scene.add(dust);

  // ---- per-frame update ----
  const q = new Quaternion();
  const v = new Vector3();
  const off = new Vector3();
  let lastExplode = -1;

  function placeTriangles(e: number) {
    if (Math.abs(e - lastExplode) < 1e-4) return;
    lastExplode = e;
    const ease = e * e * (3 - 2 * e);
    for (let i = 0; i < n; i++) {
      const o = i * 9;
      off.copy(normals[i]).multiplyScalar(1.6 * ease).addScaledVector(drift[i], ease);
      q.setFromAxisAngle(spinAxis[i], ease * (1.5 + rand(i + 3) * 2.5));
      for (let k = 0; k < 3; k++) {
        v.set(base[o + k * 3], base[o + k * 3 + 1], base[o + k * 3 + 2]).sub(centroids[i]).applyQuaternion(q).add(centroids[i]).add(off);
        pos[o + k * 3] = v.x;
        pos[o + k * 3 + 1] = v.y;
        pos[o + k * 3 + 2] = v.z;
      }
      const l = i * 18;
      const pairs = [0, 1, 1, 2, 2, 0];
      for (let p = 0; p < 6; p++) {
        const s = o + pairs[p] * 3;
        linePos[l + p * 3] = pos[s];
        linePos[l + p * 3 + 1] = pos[s + 1];
        linePos[l + p * 3 + 2] = pos[s + 2];
      }
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
    lineGeo.attributes.position.needsUpdate = true;
  }

  let vw = 1, vh = 1;
  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    vh = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    vw = vh * camera.aspect;
  }
  resize();
  window.addEventListener('resize', resize);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', (ev) => {
    mouse.tx = ev.clientX / window.innerWidth - 0.5;
    mouse.ty = ev.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  let running = true;
  let idle = 0;
  let prev = performance.now();
  function frame(now: number) {
    if (!running) return;
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    idle += dt * 0.25;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    placeTriangles(state.explode);
    crystal.position.set(state.x * vw, state.y * vh + Math.sin(idle * 2.2) * 0.08, 0);
    crystal.scale.setScalar(state.scale * (small ? 0.72 : 1));
    crystal.rotation.set(state.rx + mouse.y * 0.25, state.ry + idle + mouse.x * 0.45, 0.12);
    mat.opacity = state.solid;
    mesh.visible = state.solid > 0.01;
    lineMat.opacity = state.wire;
    dustMat.opacity = state.dust;
    dust.rotation.y = idle * 0.15;
    dust.position.y = Math.sin(idle) * 0.15;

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
