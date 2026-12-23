// Seandainya Dunia ep01 — Seandainya Gravitasi Hilang 10 Detik
// 3D low-poly diorama "Pulau Simulasi" (Three.js), deterministik per frame.
// renderFrame(f) menggambar frame ke-0..TOTAL_FRAMES-1 (60fps), grab(q) composite JPEG.
import * as THREE from './three.module.min.js';

const W = 1080, H = 1920, FPS = 60, DUR = 41.6;
window.FPS = FPS; window.DUR = DUR; window.TOTAL_FRAMES = Math.round(DUR * FPS);

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const sstep = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const easeIO = k => k * k * (3 - 2 * k);
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

// ---------- renderer / scene ----------
const glCanvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(W, H, false);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x0a1230, 55, 130);
const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 300);

scene.add(new THREE.HemisphereLight(0xbcd6ff, 0x2a1f3d, 0.95));
const sun = new THREE.DirectionalLight(0xfff1d6, 2.4);
sun.position.set(14, 22, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -14; sun.shadow.camera.right = 14;
sun.shadow.camera.top = 14; sun.shadow.camera.bottom = -14;
sun.shadow.camera.far = 60; sun.shadow.bias = -0.0006;
scene.add(sun);
const rim = new THREE.DirectionalLight(0x66ccff, 0.7);
rim.position.set(-16, 8, -14); scene.add(rim);

// ---------- helpers ----------
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.88, metalness: 0.02, ...o });
function mesh(geo, c, x = 0, y = 0, z = 0, o = {}) {
  const m = new THREE.Mesh(geo, o.mat || mat(c, o));
  m.position.set(x, y, z);
  if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
  if (o.s) m.scale.set(o.s[0], o.s[1], o.s[2]);
  m.castShadow = o.cast !== false; m.receiveShadow = o.recv !== false;
  (o.parent || scene).add(m);
  return m;
}
const box = (w, h, d, c, x, y, z, o) => mesh(new THREE.BoxGeometry(w, h, d), c, x, y, z, o);
const cyl = (rt, rb, h, c, x, y, z, o = {}) => mesh(new THREE.CylinderGeometry(rt, rb, h, o.seg || 10), c, x, y, z, o);
const sph = (r, c, x, y, z, o = {}) => mesh(new THREE.SphereGeometry(r, o.seg || 10, o.seg2 || 8), c, x, y, z, o);
const cone = (r, h, c, x, y, z, o = {}) => mesh(new THREE.ConeGeometry(r, h, o.seg || 8), c, x, y, z, o);

// ---------- langit: bintang + bulan ----------
{
  const n = 800, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1), r = 70 + rnd() * 45;
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = Math.abs(r * Math.cos(ph)) * 0.75 - 8;
    pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfe6ff, size: 0.55, sizeAttenuation: true, fog: false })));
  sph(2.6, 0xf4ecd8, -26, 24, -48, { cast: false, recv: false, mat: mat(0xf4ecd8, { emissive: 0xcfc39a, emissiveIntensity: 0.55 }) });
}

// ---------- pulau ----------
const island = new THREE.Group(); scene.add(island);
{
  // permukaan rumput + badan irisan bumi
  cyl(10, 10, 0.5, 0x4da75e, 0, -0.25, 0, { seg: 44, parent: island, cast: false });
  cyl(10, 3.4, 4.6, 0x7a4a2b, 0, -2.8, 0, { seg: 44, parent: island });
  cyl(3.4, 0.25, 3.4, 0x5d3720, 0, -6.8, 0, { seg: 24, parent: island });
  cyl(7.6, 5.2, 1.1, 0x8a5a34, 0, -3.4, 0, { seg: 36, parent: island }); // strata
  // tambalan rumput
  for (let i = 0; i < 16; i++) {
    const a = rnd() * Math.PI * 2, r = 2 + rnd() * 7.2;
    cyl(0.7 + rnd() * 1.3, 0.7 + rnd() * 1.3, 0.06, i % 2 ? 0x5cb96c : 0x42934f,
      Math.cos(a) * r, 0.03, Math.sin(a) * r, { seg: 9, parent: island, cast: false });
  }
  // laut: irisan sektor di sisi +X/+Z
  mesh(new THREE.RingGeometry(5.65, 10.0, 40, 1, -0.2, 1.62), 0xe8d29a, 0, 0.04, 0,
    { parent: island, cast: false, rx: -Math.PI / 2 }); // pasir tepi laut
  mesh(new THREE.RingGeometry(6.05, 9.97, 40, 1, -0.17, 1.57), 0x1f7fc4, 0, 0.075, 0,
    { parent: island, cast: false, rx: -Math.PI / 2, mat: mat(0x1f7fc4, { roughness: 0.3, emissive: 0x0a3d66, emissiveIntensity: 0.4 }) });
  // jalan kota
  box(15.5, 0.07, 1.7, 0x4a4f5e, -0.6, 0.035, 1.8, { parent: island, cast: false });
  for (let i = 0; i < 9; i++) box(0.7, 0.09, 0.14, 0xf2ead2, -7 + i * 1.7, 0.05, 1.8, { parent: island, cast: false });
  box(1.7, 0.07, 9, 0x4a4f5e, -3.4, 0.035, -2.2, { parent: island, cast: false });
}

// rumah-rumah kota pesisir
function house(x, z, ry, wall, roof, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(s); island.add(g);
  box(1.7, 1.25, 1.5, wall, 0, 0.62, 0, { parent: g });
  const r = cone(1.55, 0.95, roof, 0, 1.72, 0, { parent: g, seg: 4 });
  r.rotation.y = Math.PI / 4; r.scale.set(1, 1, 0.88);
  box(0.42, 0.75, 0.06, 0x6b4429, -0.35, 0.38, 0.78, { parent: g });
  const win = { parent: g, mat: mat(0xffd98a, { emissive: 0xffb84d, emissiveIntensity: 0.9 }) };
  box(0.4, 0.4, 0.06, 0xffd98a, 0.42, 0.78, 0.78, win);
  box(0.34, 0.34, 0.06, 0xffd98a, 0.87, 0.78, 0, { ...win, ry: Math.PI / 2 });
  return g;
}
house(-6.4, -3.6, 0.5, 0xf2e3c8, 0xc95f3d, 1.15);
house(-3.9, -5.6, 0.25, 0xd8e8f2, 0x2e6f8e, 1.3);
house(-0.8, -6.6, 0.05, 0xf6d9d2, 0xb84a5e, 1.05);
house(2.6, -6.2, -0.2, 0xe6efc9, 0x5d8a4a, 1.25);
house(5.6, -4.6, -0.55, 0xf2e3c8, 0xc95f3d, 1.0);
house(-7.6, -0.6, 1.1, 0xd9e6f6, 0x3a5a8c, 0.95);
house(7.4, 2.7, -1.0, 0xf6e7c9, 0x8a5aa0, 0.9);
// menara jam kecil
{
  const g = new THREE.Group(); g.position.set(-5.6, 0, -6.4); island.add(g);
  box(1.1, 3.4, 1.1, 0xe8dcc4, 0, 1.7, 0, { parent: g });
  cone(1.05, 1.1, 0x2e6f8e, 0, 3.95, 0, { parent: g, seg: 4 }).rotation.y = Math.PI / 4;
  cyl(0.36, 0.36, 0.08, 0xfff6dd, 0, 2.8, 0.58, { parent: g, rx: Math.PI / 2, mat: mat(0xfff6dd, { emissive: 0xffe9b0, emissiveIntensity: 0.5 }) });
}
// pohon
function tree(x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); island.add(g);
  cyl(0.11, 0.16, 0.9, 0x7a4a2b, 0, 0.45, 0, { parent: g });
  mesh(new THREE.IcosahedronGeometry(0.78, 0), 0x3e9e57, 0, 1.45, 0, { parent: g });
  mesh(new THREE.IcosahedronGeometry(0.52, 0), 0x55b96a, 0.42, 1.05, 0.2, { parent: g });
  return g;
}
tree(-8.2, 3.4, 1.2); tree(-6.2, 5.6); tree(-8.6, 1.4, 1.1); tree(4.4, -3.4, 0.9);
tree(-1.8, -4.4, 1.1); tree(-8.6, -3.4, 0.9); tree(-2.6, 6.4, 0.85); tree(-4.9, 5.9, 0.8);
// tiang lampu (yang dipegang Arcilla di x=1.15)
function lamp(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); island.add(g);
  cyl(0.06, 0.09, 2.7, 0x33404f, 0, 1.35, 0, { parent: g });
  sph(0.21, 0xffe2a0, 0, 2.85, 0, { parent: g, mat: mat(0xffe2a0, { emissive: 0xffc766, emissiveIntensity: 1.6 }) });
  cone(0.34, 0.3, 0x33404f, 0, 3.12, 0, { parent: g });
  return g;
}
lamp(1.15, 1.7); lamp(-4.6, 2.9); lamp(5.2, 2.9);

// ---------- registry benda melayang ----------
const floaters = [];
function floater(obj, lift, delay, o = {}) {
  floaters.push({ obj, base: obj.position.clone(), baseRot: obj.rotation.clone(),
    lift, delay, bob: o.bob ?? 0.14, freq: o.freq ?? (0.9 + rnd() * 0.7),
    phase: rnd() * 6.28, spin: o.spin || [0, 0, 0], bounce: o.bounce ?? 1 });
  return obj;
}
const FALL_T = 22.4, IMPACT_T = 23.55;
function airFactor(t, delay) {
  const rise = sstep(delay, delay + 5.5, t);
  const k = clamp((t - FALL_T) / (IMPACT_T - FALL_T), 0, 1);
  return rise * (1 - k * k);
}

// truk
const truck = new THREE.Group(); truck.position.set(4.9, 0, -2.4); truck.rotation.y = -0.35; island.add(truck);
{
  box(2.5, 1.35, 1.35, 0xf0ede4, -0.55, 1.05, 0, { parent: truck });
  box(2.52, 0.3, 1.37, 0xe8763a, -0.55, 0.62, 0, { parent: truck });
  box(1.05, 1.0, 1.25, 0x2e7fa8, 1.25, 0.85, 0, { parent: truck });
  box(0.08, 0.5, 1.05, 0xbfe6f5, 1.8, 1.05, 0, { parent: truck });
  for (const [x, z] of [[-1.25, 0.68], [1.25, 0.68], [-1.25, -0.68], [1.25, -0.68]])
    cyl(0.34, 0.34, 0.22, 0x22262e, x, 0.34, z, { parent: truck, rx: Math.PI / 2 });
}
floater(truck, 2.7, 3.2, { spin: [0.12, 0.3, 0.18], bob: 0.2, bounce: 0.7 });

// perahu di laut
const boat = new THREE.Group(); boat.position.set(7.9, 0.12, -3.6); boat.rotation.y = 0.7; island.add(boat);
{
  box(1.9, 0.45, 0.8, 0xb84a3d, 0, 0.22, 0, { parent: boat });
  cone(0.42, 0.9, 0xb84a3d, 1.15, 0.22, 0, { parent: boat, rz: -Math.PI / 2 });
  cyl(0.05, 0.05, 1.7, 0x7a4a2b, -0.1, 1.1, 0, { parent: boat });
  const sail = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0, 1.35), new THREE.Vector2(0.95, 0.1)]);
  mesh(new THREE.ShapeGeometry(sail), 0xf6f1e2, -0.05, 0.55, 0, { parent: boat, mat: mat(0xf6f1e2, { side: THREE.DoubleSide }) });
}
floater(boat, 1.9, 5.0, { spin: [0.25, 0.4, 0.3], bob: 0.22 });

// peti, barel, ember, ikan
function crate(x, z, c) {
  const g = new THREE.Group(); g.position.set(x, 0.28, z); g.rotation.y = rnd(); island.add(g);
  box(0.56, 0.56, 0.56, c, 0, 0, 0, { parent: g });
  box(0.6, 0.1, 0.6, 0x8a5a34, 0, 0.24, 0, { parent: g });
  return floater(g, 1.6 + rnd() * 1.8, 1 + rnd() * 4, { spin: [rnd() - .5, rnd() - .5, rnd() - .5] });
}
crate(2.9, 3.4, 0xc98d4e); crate(-3.8, 4.6, 0xb87a42); crate(5.5, 0.9, 0xc98d4e); crate(-5.8, 1.2, 0xa86f3c);
for (const [x, z] of [[3.6, 3.1], [-3.1, 3.3], [5.8, -1.0]]) {
  const b = cyl(0.3, 0.3, 0.72, 0x3a7ca8, x, 0.36, z, { parent: island });
  floater(b, 2.0 + rnd() * 1.4, 1.5 + rnd() * 4, { spin: [1.4, 0.3, 0.6] });
}
const fishes = [];
function fish(x, y, z, c = 0x9fd4e8) {
  const g = new THREE.Group(); g.position.set(x, y, z); island.add(g);
  const b = sph(0.2, c, 0, 0, 0, { parent: g }); b.scale.set(1.7, 0.75, 0.45);
  cone(0.16, 0.3, c, -0.42, 0, 0, { parent: g, rz: Math.PI / 2 });
  fishes.push(g);
  return floater(g, 1.3 + rnd() * 1.6, 0.8 + rnd() * 3.5, { spin: [0.4, 1.6, 0.5], bob: 0.2 });
}
fish(-2.5, 0.75, 2.9); fish(2.2, 0.4, 3.6, 0xf2a65a); fish(-3.4, 0.4, 2.2); fish(5.9, 0.5, 3.9, 0xf2a65a);

// gelembung air laut terangkat
const blobs = [];
for (let i = 0; i < 15; i++) {
  const a = -1.25 + rnd() * 1.2, r = 6.9 + rnd() * 2.5;
  const b = sph(0.32 + rnd() * 0.5, 0x3fa8dd, Math.cos(a) * r, 0.25, Math.sin(a) * r,
    { parent: island, mat: mat(0x3fa8dd, { roughness: 0.25, emissive: 0x1166aa, emissiveIntensity: 0.4, transparent: true, opacity: 0.92 }) });
  b.scale.y = 0.8; blobs.push(b);
  floater(b, 2.2 + rnd() * 2.6, 3.5 + rnd() * 4, { bob: 0.26, freq: 0.7 + rnd() * 0.6, bounce: 0.25 });
}
// cincin debu + cipratan saat impact
const rings = [];
for (const [x, z, r, c] of [[0, 1.8, 1.4, 0xd8c9a8], [4.9, -2.4, 2.6, 0xd8c9a8], [3.2, 0.2, 1.2, 0xd8c9a8],
                             [-3, 2.6, 1.2, 0xd8c9a8], [-4.6, -1.5, 1.3, 0xd8c9a8], [7.6, -3.4, 2.2, 0x9fd4e8], [6.8, -5.4, 1.8, 0x9fd4e8]]) {
  const m = mesh(new THREE.TorusGeometry(r, 0.09, 6, 28), c, x, 0.12, z,
    { parent: island, rx: Math.PI / 2, cast: false, mat: mat(c, { transparent: true, opacity: 0 }) });
  rings.push(m);
}

// ---------- karakter faceless ----------
function person(o) {
  const g = new THREE.Group();
  const skin = o.skin || 0xe8b48c;
  const legL = new THREE.Group(); legL.position.set(-0.14, 0.78, 0); g.add(legL);
  const legR = new THREE.Group(); legR.position.set(0.14, 0.78, 0); g.add(legR);
  for (const leg of [legL, legR]) {
    box(0.21, 0.62, 0.24, o.pants, 0, -0.34, 0, { parent: leg });
    if (o.rolled) box(0.19, 0.2, 0.22, skin, 0, -0.68, 0, { parent: leg });
    box(0.23, 0.13, 0.36, o.shoes, 0, -0.72, 0.05, { parent: leg });
  }
  const torso = box(0.62, 0.72, 0.4, o.top, 0, 1.14, 0, { parent: g });
  if (o.belly) { const b = sph(0.36, o.top, 0, 1.02, 0.1, { parent: g }); b.scale.set(1, 1.05, 0.95); }
  const armL = new THREE.Group(); armL.position.set(-0.38, 1.42, 0); g.add(armL);
  const armR = new THREE.Group(); armR.position.set(0.38, 1.42, 0); g.add(armR);
  for (const arm of [armL, armR]) {
    box(0.18, 0.58, 0.2, o.sleeve || o.top, 0, -0.28, 0, { parent: arm });
    sph(0.11, skin, 0, -0.62, 0, { parent: arm });
  }
  const head = sph(0.27, skin, 0, 1.78, 0, { parent: g, seg: 12, seg2: 10 });
  g.userData = { legL, legR, armL, armR, head, torso };
  island.add(g);
  return g;
}
// ARCILLA
const arcilla = person({ top: 0xf2b51d, pants: 0x12808a, shoes: 0xf5f5f2, skin: 0xd99e6f });
arcilla.position.set(0, 0, 1.8); arcilla.rotation.y = 0.55;
{
  const u = arcilla.userData;
  const hair = sph(0.29, 0x1c1a20, 0, 1.94, -0.13, { parent: arcilla, seg: 12, seg2: 10 });
  hair.scale.set(1.04, 0.78, 1.04);
  sph(0.15, 0x1c1a20, 0, 2.12, -0.14, { parent: arcilla });            // cepol
  box(0.3, 0.62, 0.1, 0x1c1a20, 0, 1.52, -0.26, { parent: arcilla });  // rambut belakang
  const strap = box(0.11, 0.85, 0.05, 0xe8763a, 0.02, 1.16, 0.22, { parent: arcilla });
  strap.rotation.z = 0.7;                                              // tali selempang
  box(0.34, 0.3, 0.16, 0xe8763a, -0.36, 0.88, 0.14, { parent: arcilla }); // tas oranye
  const torch = cyl(0.055, 0.07, 0.3, 0x2b2f38, 0, -0.72, 0.1, { parent: u.armR, rx: 1.2 });
  sph(0.06, 0xfff2c0, 0, -0.8, 0.24, { parent: u.armR, mat: mat(0xfff2c0, { emissive: 0xffdf8a, emissiveIntensity: 2 }) });
}
floater(arcilla, 0.85, -2.6, { bob: 0.1, freq: 1.1 });
// BARA
const bara = person({ top: 0x27355c, pants: 0x27355c, shoes: 0x2b2f38, skin: 0xc98a5c });
bara.position.set(3.2, 0, 0.2); bara.rotation.y = -0.5;
{
  const u = bara.userData;
  box(0.66, 0.5, 0.44, 0xe8763a, 0, 1.18, 0, { parent: bara });       // rompi
  box(0.68, 0.1, 0.46, 0xd8dee8, 0, 1.1, 0, { parent: bara });        // reflektif
  const helm = sph(0.31, 0xf07d1e, 0, 1.88, 0, { parent: bara, seg: 12, seg2: 8 });
  helm.scale.y = 0.78;
  cyl(0.37, 0.37, 0.06, 0xf07d1e, 0, 1.82, 0, { parent: bara });
  box(0.09, 0.62, 0.09, 0x9aa6b5, 0, -0.85, 0.05, { parent: u.armR }); // kunci inggris
  mesh(new THREE.TorusGeometry(0.14, 0.055, 6, 12, 4.2), 0x9aa6b5, 0, -1.2, 0.05, { parent: u.armR });
}
floater(bara, 2.3, -0.4, { spin: [0.3, 0.2, 2.7], bob: 0.18 });
// MARA
const mara = person({ top: 0xf2f2ee, pants: 0x8a6844, shoes: 0x6b4a2f, skin: 0xd99e6f, rolled: true });
mara.position.set(-4.4, 0, -0.6); mara.rotation.y = 0.7;
{
  for (let i = 0; i < 3; i++) box(0.64, 0.11, 0.42, 0x12808a, 0, 0.95 + i * 0.22, 0, { parent: mara }); // garis kaos
  cyl(0.3, 0.34, 0.24, 0x2e6fb8, 0, 1.98, 0, { parent: mara });       // bucket hat
  cyl(0.42, 0.42, 0.05, 0x2e6fb8, 0, 1.88, 0, { parent: mara });
  box(0.34, 0.5, 0.1, 0x1c1a20, 0, 1.55, -0.26, { parent: mara });
}
floater(mara, 1.5, -0.6, { spin: [0.15, 0.4, -0.35], bob: 0.16 });
const bucket = new THREE.Group(); bucket.position.set(-3.85, 0.3, 0.05); island.add(bucket);
cyl(0.3, 0.24, 0.55, 0x5a7d99, 0, 0, 0, { parent: bucket });
{ const f = sph(0.17, 0x9fd4e8, 0.05, 0.32, 0, { parent: bucket }); f.scale.set(1.6, 0.7, 0.45); }
floater(bucket, 1.9, -0.8, { spin: [0.8, 0.5, 1.2], bob: 0.2 });
// PAK JAGAT
const jagat = person({ top: 0x232f52, pants: 0x232f52, shoes: 0x1c1a20, skin: 0xe8b48c, belly: true });
jagat.position.set(-4.6, 0, -1.5); jagat.rotation.y = 0.9;
{
  const u = jagat.userData;
  box(0.3, 0.55, 0.06, 0xf2f2ee, 0, 1.2, 0.34, { parent: jagat });    // kemeja
  box(0.11, 0.5, 0.05, 0xc9332e, 0, 1.16, 0.39, { parent: jagat });   // dasi merah
  sph(0.28, 0x3a3a42, -0.2, 1.8, -0.1, { parent: jagat }).scale.set(0.55, 0.8, 0.8);
  sph(0.28, 0x3a3a42, 0.2, 1.8, -0.1, { parent: jagat }).scale.set(0.55, 0.8, 0.8);
  cone(0.24, 0.5, 0xc9332e, 0, -0.78, 0.22, { parent: u.armR, rx: -1.35 }); // megafon
  cyl(0.07, 0.07, 0.22, 0x8c2622, 0, -0.66, 0.05, { parent: u.armR, rx: 0.4 });
}
floater(jagat, 1.85, 0.1, { spin: [-0.2, 0.5, 0.45], bob: 0.15 });
// warga latar pastel
const crowd = [];
for (const [x, z, top, pants] of [[-6.8, 3.2, 0xf2a6c0, 0x5a7d99], [6.4, 1.4, 0xa8d8a8, 0x8a6844],
                                  [-1.6, -2.8, 0xf6d98a, 0xb85a6a], [2.2, -4.2, 0xa8c8f0, 0x4a5a7a]]) {
  const p = person({ top, pants, shoes: 0xf2f2ee });
  p.position.set(x, 0, z); p.rotation.y = rnd() * 6.28; p.scale.setScalar(0.94);
  floater(p, 1.4 + rnd() * 1.6, 1.4 + rnd() * 3.5, { spin: [rnd() - .5, rnd() - .5, (rnd() - .5) * 2], bob: 0.16 });
  crowd.push(p);
}
// PIP
const pip = new THREE.Group(); pip.position.set(1.7, 1.7, 3.2); pip.scale.setScalar(0.74); island.add(pip);
let pipHolo;
{
  const body = sph(0.42, 0xf4f6f8, 0, 0, 0, { parent: pip, seg: 14, seg2: 12 });
  body.scale.set(1, 1.18, 1);
  cyl(0.27, 0.27, 0.1, 0x1c2733, 0, 0.1, 0.36, { parent: pip, rx: Math.PI / 2 });
  mesh(new THREE.TorusGeometry(0.17, 0.045, 8, 24), 0x2fd4e8, 0, 0.1, 0.42,
    { parent: pip, mat: mat(0x2fd4e8, { emissive: 0x18b8d8, emissiveIntensity: 1.8 }) });
  sph(0.07, 0xe8fbff, 0, 0.1, 0.44, { parent: pip, mat: mat(0xe8fbff, { emissive: 0xbdf3ff, emissiveIntensity: 1.6 }) });
  for (const sx of [-1, 1]) {
    const arm = cyl(0.07, 0.09, 0.42, 0xdfe6ec, sx * 0.48, -0.18, 0, { parent: pip });
    arm.rotation.z = sx * 0.7;
  }
  cyl(0.3, 0.38, 0.1, 0x2fd4e8, 0, -0.52, 0, { parent: pip, mat: mat(0x2fd4e8, { emissive: 0x18b8d8, emissiveIntensity: 1.2, transparent: true, opacity: 0.85 }) });
  pipHolo = new THREE.Group(); pipHolo.position.y = 0.85; pip.add(pipHolo);
  mesh(new THREE.TorusGeometry(0.34, 0.025, 6, 28), 0x2fd4e8, 0, 0, 0,
    { parent: pipHolo, rx: Math.PI / 2.4, mat: mat(0x2fd4e8, { emissive: 0x18b8d8, emissiveIntensity: 1.6, transparent: true, opacity: 0.9 }) });
  box(0.5, 0.34, 0.03, 0x2fd4e8, 0, 0.16, 0, { parent: pipHolo, mat: mat(0x2fd4e8, { emissive: 0x18b8d8, emissiveIntensity: 0.7, transparent: true, opacity: 0.35 }) });
}
// SI RETAK
const retak = new THREE.Group(); retak.position.set(-3.7, 4.5, -3.4); scene.add(retak);
let retakCore, retakLight;
{
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    const shard = cone(0.4, 2.5 + (i % 3) * 0.7, 0x14101c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0,
      { parent: retak, seg: 5, mat: mat(0x14101c, { roughness: 0.55 }) });
    shard.rotation.z = a - Math.PI / 2;
  }
  retakCore = mesh(new THREE.OctahedronGeometry(0.62, 0), 0xff7a1e, 0, 0, 0,
    { parent: retak, mat: mat(0xff7a1e, { emissive: 0xff5a00, emissiveIntensity: 2.4 }) });
  retakCore.scale.set(0.55, 1.5, 0.55);
  retakLight = new THREE.PointLight(0xff7a1e, 30, 18, 1.8);
  retak.add(retakLight);
}

// ---------- kamera: 8 shot, cut tiap ±4-5 dtk, orbit + push-in ----------
const V3 = a => new THREE.Vector3(a[0], a[1], a[2]);
const SHOTS = [
  { t0: 0,    t1: 5.0,  p0: [2.3, 2.0, 7.9],   p1: [1.9, 2.4, 6.9],   g0: [0.1, 1.35, 1.8], g1: [0.1, 1.6, 1.8] },   // manusia: hook
  { t0: 5.0,  t1: 10.5, p0: [-5.5, 2.6, 7.9],  p1: [-4.7, 3.1, 7.0],  g0: [-0.1, 1.8, 1.2], g1: [0.2, 2.1, 1.0] },   // pegangan lampu, Bara terbalik
  { t0: 10.5, t1: 15.9, p0: [11.5, 6.5, 13.5], p1: [13.5, 7.8, 11.0], g0: [0.5, 1.2, 0],    g1: [0.5, 1.8, 0] },     // kota: truk + air
  { t0: 15.9, t1: 20.2, p0: [-12.5, 5.8, 11.5],p1: [-10.5, 7.2, 12.8],g0: [-0.5, 1.4, 0],   g1: [-0.5, 2.0, 0] },    // kota sisi lain
  { t0: 20.2, t1: 24.8, p0: [15, 6.8, 20.5],   p1: [18, 7.5, 23.5],   g0: [0, -1.4, 0],     g1: [0, -1.9, 0] },     // planet
  { t0: 24.8, t1: 29.5, p0: [5.2, 1.9, 7.6],   p1: [4.4, 2.3, 6.7],   g0: [0, 1.0, 1.8],    g1: [0, 1.2, 1.8] },   // aftermath
  { t0: 29.5, t1: 35.6, p0: [-7.2, 3.6, 8.6],  p1: [-6.2, 4.2, 7.8],  g0: [-0.4, 1.5, 0.6], g1: [-0.4, 1.7, 0.6] },// cast menengadah
  { t0: 35.6, t1: 41.6, p0: [8.5, 5.0, 11.5],  p1: [14.5, 9.0, 18.5],   g0: [0, 1.2, 0.4],    g1: [0, 0.8, 0] },     // pull-back loop
];
function camAt(t) {
  const s = SHOTS.find(s => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];
  const k = easeIO(clamp((t - s.t0) / (s.t1 - s.t0), 0, 1));
  camera.position.lerpVectors(V3(s.p0), V3(s.p1), k);
  camera.lookAt(V3(s.g0).lerp(V3(s.g1), k));
}

// ---------- pose & animasi per t ----------
function posePerson(p, t, A, o = {}) {
  const u = p.userData, ph = o.phase || 0;
  u.legL.rotation.x = Math.sin(t * 2.1 + ph) * 0.4 * A + (o.crouch || 0) * 0.9;
  u.legR.rotation.x = Math.sin(t * 2.1 + ph + Math.PI) * 0.4 * A + (o.crouch || 0) * 0.9;
  u.armL.rotation.z = lerp(o.armL ?? 0.15, o.armLair ?? 2.4, A) + Math.sin(t * 3 + ph) * 0.22 * A;
  u.armR.rotation.z = lerp(o.armR ?? -0.15, o.armRair ?? -2.4, A) + Math.sin(t * 3.4 + ph + 1) * 0.22 * A;
  u.armL.rotation.x = Math.sin(t * 2.4 + ph) * 0.3 * A;
  u.armR.rotation.x = Math.sin(t * 2.7 + ph + 2) * 0.3 * A;
  u.head.rotation.z = Math.sin(t * 1.6 + ph) * 0.12 * A;
  u.head.rotation.x = lerp(o.headX ?? 0, -0.35, A * (o.lookUp ?? 1));
}
function animate(t) {
  const A = airFactor(t, 0.4);                       // faktor melayang global
  const crouch = sstep(IMPACT_T, IMPACT_T + 0.18, t) * (1 - sstep(IMPACT_T + 0.7, IMPACT_T + 1.6, t));
  for (const f of floaters) {
    const a = airFactor(t, f.delay);
    let y = f.base.y + f.lift * a + Math.sin(t * f.freq + f.phase) * f.bob * a;
    if (t > IMPACT_T) y += Math.exp(-(t - IMPACT_T) * 5.5) * Math.abs(Math.sin((t - IMPACT_T) * 16)) * 0.14 * f.bounce * Math.min(f.lift, 2);
    f.obj.position.set(f.base.x + Math.sin(t * 0.5 + f.phase) * 0.35 * a, y,
                       f.base.z + Math.cos(t * 0.42 + f.phase) * 0.3 * a);
    f.obj.rotation.set(f.baseRot.x + f.spin[0] * a + Math.sin(t * 0.8 + f.phase) * 0.08 * a,
                       f.baseRot.y + f.spin[1] * a,
                       f.baseRot.z + f.spin[2] * a);
  }
  // Arcilla: menunjuk langit di hook & penutup, berpegangan saat melayang
  const point = Math.max(1 - sstep(2.6, 3.6, t), sstep(36.5, 37.5, t));
  posePerson(arcilla, t, A, { phase: 0, armLair: 2.55, armRair: -2.2, crouch });
  arcilla.userData.armR.rotation.z = lerp(arcilla.userData.armR.rotation.z, -2.95, point);
  arcilla.userData.head.rotation.x = lerp(arcilla.userData.head.rotation.x, -0.45, point);
  arcilla.scale.y = 1 - crouch * 0.16;
  posePerson(bara, t, A, { phase: 2, armLair: 2.9, armRair: -2.9, crouch: crouch * 0.7 });
  posePerson(mara, t, A, { phase: 4, armLair: 0.5, armRair: -2.6, crouch: crouch * 0.8 });
  const mega = sstep(14, 15.5, t) * (1 - sstep(22.5, 23.5, t));
  posePerson(jagat, t, A, { phase: 1, armLair: 1.6, armRair: -1.5, crouch: crouch * 0.6 });
  jagat.userData.armR.rotation.z = lerp(jagat.userData.armR.rotation.z, -2.5 + Math.sin(t * 9) * 0.08, mega);
  crowd.forEach((p, i) => posePerson(p, t, A, { phase: i * 1.7, crouch: crouch * 0.7 }));
  // PIP mengikuti Arcilla, hologram berputar
  pip.position.set(1.7 + Math.sin(t * 0.8) * 0.12, 1.7 + arcilla.position.y + Math.sin(t * 2.2) * 0.09, 3.2);
  pip.rotation.y = Math.sin(t * 0.6) * 0.35 + 0.2;
  pipHolo.rotation.y = t * 2.4;
  pipHolo.visible = t > 1 && t < 27;
  // Si Retak: muncul di awal, berkedip lagi di akhir (loop)
  const retakIn = sstep(0.15, 0.7, t) * (1 - sstep(9, 12, t) * 0.55) + sstep(39.3, 40.1, t) * 0.8;
  const pulse = 1 + Math.sin(t * 5.2) * 0.07;
  retak.scale.setScalar(Math.max(retakIn, 0.001) * pulse * 1.25);
  retak.rotation.z = Math.sin(t * 0.7) * 0.25;
  retak.rotation.y = t * 0.35;
  retakLight.intensity = 26 * retakIn * (0.8 + Math.sin(t * 7) * 0.2);
  retakCore.material.emissiveIntensity = 2 + Math.sin(t * 6) * 0.7;
  // cincin impact
  const rk = clamp((t - IMPACT_T) / 1.5, 0, 1);
  for (const r of rings) {
    r.scale.setScalar(0.4 + rk * 1.5);
    r.material.opacity = t < IMPACT_T ? 0 : (1 - rk) * 0.55;
  }
  // ikan menggelepar sesudah mendarat
  const flop = t > IMPACT_T ? Math.exp(-(t - IMPACT_T) * 0.9) : 0;
  fishes.forEach((f, i) => { f.rotation.z += Math.sin(t * 14 + i * 2) * 0.35 * flop; });
  camAt(t);
}

// ---------- overlay 2D: HUD, judul, caption, watermark ----------
const ov = document.getElementById('ov').getContext('2d');
const phrases = [];
{
  let cur = [];
  for (const w of WORDS) {
    cur.push(w);
    if (cur.length >= 3 || /[.!?…:]$/.test(w.w)) { phrases.push(cur); cur = []; }
  }
  if (cur.length) phrases.push(cur);
}
function rr(x, y, w, h, r) {
  ov.beginPath();
  ov.moveTo(x + r, y); ov.arcTo(x + w, y, x + w, y + h, r); ov.arcTo(x + w, y + h, x, y + h, r);
  ov.arcTo(x, y + h, x, y, r); ov.arcTo(x, y, x + w, y, r); ov.closePath();
}
function text(str, x, y, size, fill, stroke, lw, align = 'center') {
  ov.font = `700 ${size}px Poppins, sans-serif`;
  ov.textAlign = align; ov.textBaseline = 'middle';
  if (stroke) { ov.lineWidth = lw; ov.strokeStyle = stroke; ov.lineJoin = 'round'; ov.strokeText(str, x, y); }
  ov.fillStyle = fill; ov.fillText(str, x, y);
}
function overlay(t) {
  ov.clearRect(0, 0, W, H);
  // HUD counter simulasi
  const simSec = clamp((t - 0.6) / 2.12, 0, 10);
  const returned = t >= 21.8;
  ov.fillStyle = 'rgba(8,14,34,0.72)'; rr(290, 84, 500, 104, 52); ov.fill();
  ov.lineWidth = 3; ov.strokeStyle = returned ? 'rgba(255,122,30,0.95)' : 'rgba(47,212,232,0.9)'; rr(290, 84, 500, 104, 52); ov.stroke();
  if (t < 27) {
    text('SIMULASI', 540, 112, 30, 'rgba(160,225,245,0.95)', null, 0);
    const ss = String(Math.floor(simSec)).padStart(2, '0');
    text(returned ? 'GRAVITASI KEMBALI' : `DETIK 00:${ss}`, 540, 152, returned ? 40 : 46,
      returned ? '#ffb066' : '#ffffff', 'rgba(0,0,0,0.45)', 6);
  } else {
    text('SIMULASI SELESAI', 540, 112, 30, 'rgba(160,225,245,0.95)', null, 0);
    text('DETIK 00:10', 540, 152, 46, '#ffffff', 'rgba(0,0,0,0.45)', 6);
  }
  // judul hook frame pertama
  if (t < 3.4) {
    const a = sstep(0, 0.25, t) * (1 - sstep(2.9, 3.4, t));
    ov.globalAlpha = a;
    const pop = 1 + (1 - sstep(0, 0.45, t)) * 0.12;
    ov.save(); ov.translate(540, 430); ov.scale(pop, pop);
    text('SEANDAINYA', 0, -78, 92, '#ffffff', 'rgba(5,10,28,0.85)', 14);
    text('GRAVITASI HILANG', 0, 22, 92, '#ffd23e', 'rgba(5,10,28,0.85)', 14);
    text('10 DETIK SAJA', 0, 112, 52, '#2fd4e8', 'rgba(5,10,28,0.85)', 10);
    ov.restore(); ov.globalAlpha = 1;
  }
  // caption frasa sinkron VO, kata aktif cyan
  const ph = phrases.find(p => t >= p[0].s - 0.05 && t <= p[p.length - 1].e + 0.12);
  if (ph) {
    ov.font = '700 63px Poppins, sans-serif';
    const widths = ph.map(w => ov.measureText(w.w).width);
    const total = widths.reduce((a, b) => a + b, 0) + (ph.length - 1) * 20;
    let x = 540 - total / 2;
    ph.forEach((w, i) => {
      const active = t >= w.s && t <= w.e;
      text(w.w, x + widths[i] / 2, 1612, 63, active ? '#2fd4e8' : '#ffffff', 'rgba(5,10,28,0.9)', 11);
      x += widths[i] + 20;
    });
  }
  // watermark standar: tengah bawah, transparan, di atas caption/UI
  text('Seandainya Dunia', 540, 1478, 42, 'rgba(255,255,255,0.5)', 'rgba(10,10,16,0.35)', 5);
}

// ---------- render + grab ----------
const comp = document.createElement('canvas'); comp.width = W; comp.height = H;
const cx = comp.getContext('2d');
window.renderFrame = f => {
  const t = f / FPS;
  animate(t);
  renderer.render(scene, camera);
  overlay(t);
};
window.grab = q => {
  const grad = cx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#0d1738'); grad.addColorStop(0.55, '#0a1230'); grad.addColorStop(1, '#05081a');
  cx.fillStyle = grad; cx.fillRect(0, 0, W, H);
  cx.drawImage(glCanvas, 0, 0);
  cx.drawImage(document.getElementById('ov'), 0, 0);
  return comp.toDataURL('image/jpeg', q || 0.92);
};
window.renderFrame(60); // frame pertama siap sebelum capture
