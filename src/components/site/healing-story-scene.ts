import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/*
 * "From plant to patient": one long wooden table, four stations the camera dollies between.
 *   0 medicinal plant (phytomedicine)  1 mortar & pestle (Tibb pharmacy)
 *   2 hijama cups (cupping)            3 fruit bowl + heart (dietotherapy, metabolic health)
 */
export const STATIONS = 4;
const GAP = 7;
const sx = (i: number) => i * GAP;

/** Per-chapter camera angle, relative to the station's focus point. */
const OFFSETS = [
  new THREE.Vector3(-2.2, 3.0, 7.6),
  new THREE.Vector3(2.6, 3.6, 7.0),
  new THREE.Vector3(0.8, 4.4, 6.8),
  new THREE.Vector3(2.6, 2.8, 7.4),
];

const C = {
  bg: "#f5f8f4", mist: "#e7f2ea", wood: "#c49a6c", woodDark: "#8a5a35", leaf: "#3e9b6a", leafLight: "#6cbf8d",
  clay: "#c0674a", soil: "#4a3424", stone: "#d6d0c2", seed: "#7a5230", heart: "#e0614f",
};

const std = (color: string, roughness = 0.6, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, ...extra });
/** Phones and weak GPUs: no transmission pass, smaller shadow map, lower resolution, fewer particles. */
let lite = false;
const glass = (color = "#ffffff", extra: THREE.MeshPhysicalMaterialParameters = {}) =>
  new THREE.MeshPhysicalMaterial({
    color, transmission: 1, roughness: 0.06, thickness: 0.25, ior: 1.5, side: THREE.DoubleSide, ...extra,
    // Real refraction costs a second render of the scene; lite fakes glass with transparency + reflections.
    ...(lite ? { transmission: 0, transparent: true, opacity: 0.35, depthWrite: false } : {}),
  });
const lathe = (pts: [number, number][], segments = 48) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), segments);

function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, parent: THREE.Object3D, pos?: [number, number, number]) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = m.receiveShadow = true;
  if (pos) m.position.set(...pos);
  parent.add(m);
  return m;
}

/**
 * A real leaf blade, 1 unit long on +x from its base: tapered outline with a pointed tip,
 * folded along the midrib (V cross-section), tip curling down, faint wavy margin.
 */
function leafGeometry() {
  const g = new THREE.PlaneGeometry(1, 1, 20, 10);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) + 0.5; // 0 base → 1 tip
    const v = pos.getY(i) * 2; // -1 … 1 across the blade
    const half = 0.32 * Math.sin(Math.PI * Math.pow(u, 0.7)) * (1 - 0.2 * u);
    const z = v * half;
    const y = Math.abs(z) * 0.55 - u * u * 0.22 + Math.sin(u * 22) * 0.008 * Math.abs(v);
    pos.setXYZ(i, u, y, z);
  }
  g.computeVertexNormals();
  return g;
}
const leafGeo = leafGeometry();
/** A leaf on a pivot at its base, so it can be angled off a stem and flutter. */
function leaf(parent: THREE.Object3D, mat: THREE.Material, len = 0.42) {
  const pivot = new THREE.Group();
  mesh(leafGeo, mat, pivot).scale.setScalar(len);
  parent.add(pivot);
  return pivot;
}

function heartGeometry() {
  const s = new THREE.Shape();
  s.moveTo(5, 5);
  s.bezierCurveTo(5, 5, 4, 0, 0, 0);
  s.bezierCurveTo(-6, 0, -6, 7, -6, 7);
  s.bezierCurveTo(-6, 11, -3, 15.4, 5, 19);
  s.bezierCurveTo(12, 15.4, 16, 11, 16, 7);
  s.bezierCurveTo(16, 7, 16, 0, 10, 0);
  s.bezierCurveTo(7, 0, 5, 5, 5, 5);
  const g = new THREE.ExtrudeGeometry(s, { depth: 4, bevelEnabled: true, bevelSize: 1.5, bevelThickness: 1.5, bevelSegments: 6, curveSegments: 32 });
  g.center();
  g.rotateZ(Math.PI); // the classic path is drawn point-up
  g.scale(0.022, 0.022, 0.022);
  return g;
}

export function createHealingStory(canvas: HTMLCanvasElement, opts: { reduced: boolean; rtl: boolean; lite: boolean; onLost: () => void }) {
  lite = opts.lite;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  let dpr = Math.min(devicePixelRatio, lite ? 1.5 : 2);
  renderer.setPixelRatio(dpr);
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    opts.onLost();
  });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // PCFSoft was removed; PCF + shadow.radius gives the soft edge

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(C.bg);
  scene.fog = new THREE.Fog(C.bg, 9, 24);
  // Soft studio reflections so glass, ceramic and stone read as real materials.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.45;

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);

  // ── Lighting: hemisphere ambience, warm key with soft shadows that follows the camera, cool fill, sage rim.
  scene.add(new THREE.HemisphereLight("#f5f8f4", "#b88a5a", 0.7));
  const key = new THREE.DirectionalLight("#fff1dc", 2.6);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(lite ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 30 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 5;
  const fill = new THREE.DirectionalLight("#d6e9ff", 0.55);
  const rim = new THREE.DirectionalLight("#9fd8b5", 1.4);
  scene.add(key, key.target, fill, fill.target, rim, rim.target);

  // ── Set: table, floor, backdrop.
  mesh(new THREE.BoxGeometry(GAP * 3 + 9, 0.25, 4.4), std(C.wood, 0.55), scene, [sx(1.5), -0.125, 0]);
  const floor = mesh(new THREE.PlaneGeometry(120, 60), std("#eaf1eb", 1), scene, [sx(1.5), -2.6, 0]);
  floor.rotation.x = -Math.PI / 2;
  mesh(new THREE.PlaneGeometry(120, 30), std(C.mist, 1), scene, [sx(1.5), 4, -7]);

  const leafMats = ["#2f8a5a", C.leaf, C.leafLight].map((c) => std(c, 0.45, { side: THREE.DoubleSide }));

  // ── 0. Medicinal plant in a clay pot.
  const plant = new THREE.Group();
  plant.position.x = sx(0);
  scene.add(plant);
  mesh(lathe([[0, 0], [0.4, 0], [0.55, 0.75], [0.63, 0.78], [0.63, 0.88], [0.54, 0.88], [0.47, 0.2], [0, 0.2]]), std(C.clay, 0.8), plant);
  mesh(new THREE.CylinderGeometry(0.52, 0.5, 0.06, 40), std(C.soil, 1), plant, [0, 0.8, 0]);
  // A bushy medicinal herb (tulsi-like) that grows on scroll: the stem rises, branches shoot, leaves unfold, then it flowers.
  const stemMat = std("#3b7f4f", 0.6);
  type Grower = { pivot: THREE.Group; base: THREE.Euler; phase: number; from: number };
  const plantLeaves: Grower[] = [];
  const addPair = (at: THREE.Vector3, yaw: number, len: number, lift: number, from: number) => {
    for (const side of [0, Math.PI]) {
      const pivot = leaf(plant, leafMats[plantLeaves.length % leafMats.length], len);
      pivot.position.copy(at);
      pivot.rotation.set(0, yaw + side, lift, "YZX");
      plantLeaves.push({ pivot, base: pivot.rotation.clone(), phase: plantLeaves.length * 1.7, from });
    }
  };
  /** A tube that can be drawn partially, so it appears to grow from its base. */
  const tubes: { geo: THREE.TubeGeometry; from: number; span: number }[] = [];
  const growTube = (curve: THREE.Curve<THREE.Vector3>, segs: number, r: number, radial: number, from: number, span: number) => {
    const geo = new THREE.TubeGeometry(curve, segs, r, radial);
    mesh(geo, stemMat, plant);
    tubes.push({ geo, from, span });
  };
  // Main stem grows over g ∈ [0, STEM]; a point `at` along it is reached at g = at·STEM.
  const STEM = 0.75;
  const stemCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.8, 0), new THREE.Vector3(0.05, 1.5, 0.02), new THREE.Vector3(-0.03, 2.2, 0), new THREE.Vector3(0.02, 2.75, 0)]);
  growTube(stemCurve, 48, 0.04, 8, 0, STEM);
  for (let n = 0; n < 7; n++) {
    const at = 0.14 + n * 0.125;
    addPair(stemCurve.getPoint(at), n * (Math.PI / 2) + 0.3, 0.62 - at * 0.38, 0.2 + at * 0.35, at * STEM);
  }
  [[0.28, 0.4], [0.45, 2.5], [0.6, 4.4]].forEach(([at, yaw], b) => {
    const start = stemCurve.getPoint(at);
    const dir = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const branch = new THREE.CatmullRomCurve3([start, start.clone().addScaledVector(dir, 0.3).add(new THREE.Vector3(0, 0.25, 0)), start.clone().addScaledVector(dir, 0.55).add(new THREE.Vector3(0, 0.7, 0))]);
    const from = at * STEM, span = 0.2;
    growTube(branch, 20, 0.025, 6, from, span);
    addPair(branch.getPoint(0.5), yaw + Math.PI / 2, 0.42 - b * 0.04, 0.35, from + span * 0.5);
    addPair(branch.getPoint(1), yaw + b, 0.3, 0.6, from + span);
  });
  // Flower spike: small lilac florets in tiers at the tip, the last thing to appear.
  const bud = new THREE.Group();
  bud.position.copy(stemCurve.getPoint(1));
  plant.add(bud);
  const floretGeo = new THREE.SphereGeometry(0.035, 12, 8);
  const floretMat = std("#a98bc9", 0.5);
  for (let i = 0; i < 18; i++) {
    const a = i * 2.4, r = 0.05 * (1 - i / 22);
    mesh(floretGeo, floretMat, bud, [Math.cos(a) * r, i * 0.022, Math.sin(a) * r]).scale.setScalar(1 - i / 30);
  }

  /** Something that drops from above and bounces into its resting place. */
  type Faller = { obj: THREE.Object3D; rest: THREE.Vector3; rot: THREE.Euler; spin: number; delay: number; height: number };
  const drop = (obj: THREE.Object3D, delay: number, height = 2.4, spin = 3): Faller => ({ obj, rest: obj.position.clone(), rot: obj.rotation.clone(), spin, delay, height });

  // ── 1. Mortar & pestle: herbs and seeds fall into the bowl, then the pestle grinds them.
  const pharmacy = new THREE.Group();
  pharmacy.position.x = sx(1);
  scene.add(pharmacy);
  const stone = std(C.stone, 0.9);
  mesh(lathe([[0, 0], [0.45, 0], [0.56, 0.08], [0.72, 0.45], [0.74, 0.62], [0.64, 0.64], [0.52, 0.28], [0, 0.2]]), stone, pharmacy);
  const pestle = new THREE.Group();
  pestle.position.y = 0.3;
  pharmacy.add(pestle);
  const pestleMesh = mesh(new THREE.CapsuleGeometry(0.09, 0.95, 8, 16), std("#c8c1b1", 0.85), pestle, [0.18, 0.45, 0]);
  pestleMesh.rotation.z = -0.45;
  const seedGeo = new THREE.SphereGeometry(0.035, 10, 8);
  const seedMat = std(C.seed, 0.7);
  const ingredients: Faller[] = [];
  for (let i = 0; i < 8; i++) {
    const r = 0.08 + (i % 4) * 0.07;
    const p = leaf(pharmacy, leafMats[i % 3], 0.17);
    p.position.set(Math.cos(i * 2.1) * r, 0.22 + r * 0.15, Math.sin(i * 2.1) * r);
    p.rotation.set(0, i * 1.3, 0.08);
    ingredients.push(drop(p, i * 0.07, 2.4 + i * 0.12, 4));
  }
  for (let i = 0; i < 14; i++) {
    const r = 0.05 + (i % 5) * 0.06;
    const m = mesh(seedGeo, seedMat, pharmacy, [Math.cos(i * 2.7) * r, 0.24 + r * 0.15, Math.sin(i * 2.7) * r]);
    ingredients.push(drop(m, 0.1 + i * 0.035, 2.2 + (i % 3) * 0.2, 0));
  }
  // The supply on the table that the ingredients come from.
  for (let i = 0; i < 7; i++) {
    const p = leaf(pharmacy, leafMats[i % 2], 0.22);
    p.position.set(-1.2 + Math.sin(i * 3.1) * 0.5, 0.02, 0.9 + Math.cos(i * 2.3) * 0.35);
    p.rotation.set(0, i * 0.9, 0);
  }
  for (let i = 0; i < 24; i++) mesh(seedGeo, seedMat, pharmacy, [0.9 + Math.sin(i * 7.7) * 0.35, 0.03, 1 + Math.cos(i * 5.3) * 0.3]);
  const jar = (x: number, z: number, h: number, tint: string) => {
    mesh(new THREE.CylinderGeometry(0.28, 0.3, h, 40, 1, true), glass(tint, { transmission: 0.85, roughness: 0.12, attenuationColor: new THREE.Color(tint), attenuationDistance: 0.6 }), pharmacy, [x, h / 2, z]);
    mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.02, 40), glass(tint), pharmacy, [x, 0.01, z]);
    mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.16, 24), std("#b88a5a", 0.9), pharmacy, [x, h + 0.06, z]);
    mesh(new THREE.CylinderGeometry(0.24, 0.24, h * 0.55, 32), std(C.woodDark, 0.9), pharmacy, [x, h * 0.3, z]).scale.setScalar(0.9);
  };
  jar(-1.3, -0.9, 0.8, "#d8963a");
  jar(1.25, -1.0, 0.6, "#8fc9a4");

  // ── 2. Hijama: cups come down one by one onto the skin, the pump draws, the skin rises into the cup.
  const cupping = new THREE.Group();
  cupping.position.x = sx(2);
  scene.add(cupping);
  mesh(new THREE.CylinderGeometry(1.45, 1.5, 0.08, 64), std(C.woodDark, 0.6), cupping, [0, 0.04, 0]);
  const SKIN = { a: 1.15, b: 0.34, c: 0.8, y: 0.08 };
  const skinMat = std("#c98a62", 0.5);
  mesh(new THREE.SphereGeometry(1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), skinMat, cupping, [0, SKIN.y, 0]).scale.set(SKIN.a, SKIN.b, SKIN.c);
  const cupGeo = lathe([[0.3, 0], [0.31, 0.1], [0.3, 0.32], [0.27, 0.47], [0.19, 0.59], [0.09, 0.64], [0.0, 0.65]]);
  const cupMat = glass("#ffffff", { thickness: 0.1 });
  const valveMat = std(C.leaf, 0.35);
  const domeGeo = new THREE.SphereGeometry(0.28, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  const domeMat = std("#d77f6c", 0.45);
  const up = new THREE.Vector3(0, 1, 0);
  const cups = [[-0.48, 0.2], [0.48, 0.2], [0, -0.32]].map(([x, z]) => {
    const y = SKIN.y + SKIN.b * Math.sqrt(1 - (x / SKIN.a) ** 2 - (z / SKIN.c) ** 2);
    const normal = new THREE.Vector3(x / SKIN.a ** 2, (y - SKIN.y) / SKIN.b ** 2, z / SKIN.c ** 2).normalize();
    const seat = new THREE.Vector3(x, y, z).addScaledVector(normal, -0.015);
    const g = new THREE.Group();
    g.quaternion.setFromUnitVectors(up, normal);
    const cup = mesh(cupGeo, cupMat, g);
    cup.castShadow = false; // clear glass casting a solid shadow looks wrong
    const valve = mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.14, 20), valveMat, g, [0, 0.7, 0]);
    const dome = mesh(domeGeo, domeMat, g);
    cupping.add(g);
    return { g, seat, normal, valve, dome };
  });

  // ── 3. Balanced living: fruit drops into the bowl, dates onto the table, then the heart rises.
  const nutrition = new THREE.Group();
  nutrition.position.x = sx(3);
  scene.add(nutrition);
  mesh(lathe([[0, 0], [0.35, 0], [0.38, 0.04], [0.72, 0.4], [0.76, 0.46], [0.7, 0.47], [0.36, 0.1], [0, 0.08]]), std("#ffffff", 0.3), nutrition);
  const pom = mesh(new THREE.SphereGeometry(0.27, 32, 24), std("#a8322d", 0.45), nutrition, [-0.15, 0.36, 0.05]);
  mesh(new THREE.ConeGeometry(0.07, 0.1, 6, 1, true), std("#7d2420", 0.6), pom, [0, 0.29, 0]);
  const apple = mesh(new THREE.SphereGeometry(0.22, 32, 24), std("#8cc152", 0.4), nutrition, [0.24, 0.32, -0.12]);
  const orange = mesh(new THREE.SphereGeometry(0.2, 32, 24), std("#f0a030", 0.55), nutrition, [0.15, 0.33, 0.25]);
  const fruits = [drop(pom, 0, 3, 2), drop(apple, 0.12, 3.2, 2), drop(orange, 0.24, 3.1, 2)];
  const dateMat = std("#5a2e1a", 0.35);
  for (let i = 0; i < 5; i++) {
    const d = mesh(new THREE.SphereGeometry(1, 20, 12), dateMat, nutrition, [1.0 + i * 0.16, 0.07, 0.75 - (i % 2) * 0.18]);
    d.scale.set(0.07, 0.07, 0.14);
    d.rotation.y = i * 0.7;
    fruits.push(drop(d, 0.36 + i * 0.05, 2.6, 5));
  }
  const waterGlass = mesh(lathe([[0.2, 0], [0.24, 0.9], [0.235, 0.9], [0.195, 0.01]]), glass(), nutrition, [-1.15, 0, -0.5]);
  waterGlass.castShadow = false;
  mesh(new THREE.CylinderGeometry(0.205, 0.19, 0.55, 32), glass("#cfe8ff", { thickness: 0.4 }), nutrition, [-1.15, 0.29, -0.5]).castShadow = false;
  const heart = mesh(heartGeometry(), std(C.heart, 0.3, { emissive: C.heart, emissiveIntensity: 0.25 }), nutrition, [0, 1.75, 0]);
  const glow = new THREE.PointLight("#ffb199", 3, 3.5, 2);
  glow.position.set(0, 1.6, 0.6);
  nutrition.add(glow);

  // ── Floating pollen motes along the whole table.
  const N = lite ? 70 : 180;
  const motePos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) motePos.set([-3 + Math.random() * (GAP * 3 + 6), 0.3 + Math.random() * 3.2, -2 + Math.random() * 4], i * 3);
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(moteGeo, new THREE.PointsMaterial({ color: "#7ccf9e", size: 0.045, transparent: true, opacity: 0.75, depthWrite: false }));
  scene.add(motes);

  // ── Camera rig.
  let progress = 0;
  let aspect = 1;
  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  const goalPos = new THREE.Vector3();
  const goalLook = new THREE.Vector3();
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  const smooth = (e0: number, e1: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
  const easeOut = (x: number) => 1 - (1 - x) ** 3;
  const bounce = (x: number) => {
    const n = 7.5625, d = 2.75;
    if (x < 1 / d) return n * x * x;
    if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
    if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
    return n * (x -= 2.625 / d) * x + 0.984375;
  };
  /** Place a faller for chapter progress L: hidden until its turn, then drops, tumbles and bounces to rest. */
  const fall = (f: Faller, L: number, win = 0.3) => {
    const x = clamp01((L - f.delay) / win);
    f.obj.visible = x > 0;
    f.obj.position.copy(f.rest);
    f.obj.position.y += (1 - bounce(x)) * f.height;
    f.obj.rotation.set(f.rot.x + (1 - x) * f.spin, f.rot.y + (1 - x) * f.spin * 0.7, f.rot.z, f.obj.rotation.order);
  };
  let shown = 0; // scroll progress, eased so scrubbed animations never jump
  let grind = 0;

  /**
   * Camera framing for a (fractional) station index. Must match HealingStory's layout:
   * below 1024px wide (and not a short landscape phone) the card sits at the bottom, so the object
   * is centred and raised; otherwise the card sits on the start side and the object moves away from it.
   */
  let stacked = false;
  function frame(i: number, pos: THREE.Vector3, look: THREE.Vector3) {
    const side = stacked ? 0 : opts.rtl ? 1.5 : -1.5;
    look.set(sx(i) + side, stacked ? 0.35 : 1.1, 0);
    const a = Math.floor(i), b = Math.min(STATIONS - 1, a + 1);
    pos.lerpVectors(OFFSETS[a], OFFSETS[b], i - a).multiplyScalar(stacked && aspect < 0.85 ? 1.15 : 1).add(look);
  }

  function updateGoal() {
    const seg = progress * STATIONS;
    const idx = Math.min(STATIONS - 1, Math.floor(seg));
    // Hold on each station for the first half of its scroll span, then travel to the next.
    const travel = opts.reduced ? 0 : idx < STATIONS - 1 ? smooth(0.5, 1, seg - idx) : 0;
    frame(idx + travel, goalPos, goalLook);
  }

  function resize(w: number, h: number) {
    size = [w, h];
    aspect = w / Math.max(1, h);
    stacked = w < 1024 && h > 500;
    renderer.setSize(w, h, false);
    camera.aspect = aspect;
    camera.fov = aspect < 0.85 ? 48 : 35;
    camera.updateProjectionMatrix();
  }

  const clock = new THREE.Timer();
  // If frames run slow (weak GPU), step the resolution down once or twice rather than stutter.
  let slowFrames = 0, sampled = 0, size = [1, 1];
  let raf = 0;
  let first = true;
  let first2 = true;

  function tick() {
    raf = requestAnimationFrame(tick);
    clock.update();
    const dt = Math.min(clock.getDelta(), 0.1);
    const t = opts.reduced ? 0 : clock.getElapsed();
    if (dpr > 1 && ++sampled > 20) {
      slowFrames = dt > 1 / 30 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames > 45) {
        dpr = Math.max(1, dpr - 0.5);
        renderer.setPixelRatio(dpr);
        renderer.setSize(size[0], size[1], false);
        slowFrames = 0;
      }
    }

    updateGoal();
    const k = first || opts.reduced ? 1 : 1 - Math.exp(-dt * 4);
    first = false;
    camPos.lerp(goalPos, k);
    camLook.lerp(goalLook, k);
    camera.position.copy(camPos);
    camera.lookAt(camLook);

    // Lights travel with the focus point so the shadow map stays tight and sharp.
    key.target.position.copy(camLook);
    key.position.copy(camLook).add(tmpA.set(4, 8, 5));
    fill.target.position.copy(camLook);
    fill.position.copy(camLook).add(tmpA.set(-6, 3, 4));
    rim.target.position.copy(camLook);
    rim.position.copy(camLook).add(tmpB.set(1, 4, -6));

    // Each chapter's own animation is scrubbed by scroll: it plays as the camera arrives and reverses on the way back.
    shown = first2 || opts.reduced ? progress : shown + (progress - shown) * (1 - Math.exp(-dt * 6));
    first2 = false;
    const seg = shown * STATIONS;
    const L = opts.reduced ? [1, 1, 1, 1] : [clamp01(seg / 0.45), ...[1, 2, 3].map((i) => clamp01((seg - i + 0.1) / 0.55))];

    // Station 0: the plant grows from a sprout, then sways and its leaves flutter.
    const g = 0.04 + L[0] * 0.96;
    for (const tb of tubes) {
      const f = clamp01((g - tb.from) / tb.span);
      const segs = tb.geo.parameters.tubularSegments, radial = tb.geo.parameters.radialSegments;
      tb.geo.setDrawRange(0, Math.ceil(f * segs) * radial * 6);
    }
    plant.rotation.z = Math.sin(t * 0.8) * 0.02;
    for (const { pivot, base, phase, from } of plantLeaves) {
      const open = easeOut(clamp01((g - from) / 0.14));
      pivot.visible = open > 0;
      pivot.scale.setScalar(Math.max(0.001, open));
      // Unfurls from folded-up to its resting angle.
      pivot.rotation.set(base.x + Math.sin(t * 1.6 + phase) * 0.05, base.y, base.z + (1 - open) * 1.1 + Math.sin(t * 1.1 + phase) * 0.03, "YZX");
    }
    const bloom = easeOut(clamp01((g - 0.82) / 0.16));
    bud.visible = bloom > 0;
    bud.scale.setScalar(Math.max(0.001, bloom));

    // Station 1: ingredients fall into the mortar; once in, the pestle lowers and grinds.
    for (const f of ingredients) fall(f, L[1] * 1.15);
    const grinding = smooth(0.78, 0.95, L[1]);
    grind += dt * 1.4 * grinding;
    pestle.rotation.y = grind;
    pestle.position.y = 0.3 + (1 - grinding) * 0.9;
    pestle.rotation.x = (1 - grinding) * 0.4;

    // Station 2: each cup descends onto the skin, the pump pulls three times, the skin is drawn up inside.
    cups.forEach(({ g, seat, normal, valve, dome }, i) => {
      const c = clamp01((L[2] - 0.08 - i * 0.25) / 0.32);
      const land = easeOut(clamp01(c / 0.45));
      const suck = smooth(0.45, 1, c);
      g.position.copy(seat).addScaledVector(normal, (1 - land) * 1.4);
      valve.position.y = 0.7 + (suck > 0 && suck < 1 ? Math.abs(Math.sin(suck * Math.PI * 3)) * 0.12 : 0);
      dome.visible = suck > 0;
      dome.scale.set(0.96, Math.max(0.001, suck * 0.55 + (suck >= 1 ? Math.sin(t * 2 + i) * 0.03 : 0)), 0.96);
    });

    // Station 3: fruit and dates drop in, then the heart rises, turns and beats.
    for (const f of fruits) fall(f, L[3] * 1.1, 0.35);
    const rise = easeOut(smooth(0.72, 0.95, L[3]));
    heart.visible = rise > 0;
    glow.intensity = 3 * rise; // toggling a light's visibility would recompile shaders
    heart.rotation.y = Math.sin(t * 0.6) * 0.6; // sway, never edge-on
    heart.scale.setScalar(Math.max(0.001, rise * (1 + Math.max(0, Math.sin(t * 3.2)) ** 8 * 0.08)));
    heart.position.y = 1.2 + rise * 0.55 + Math.sin(t * 1.1) * 0.06;
    motes.position.y = Math.sin(t * 0.3) * 0.15;

    renderer.render(scene, camera);
  }

  return {
    setProgress(p: number) {
      progress = Math.min(1, Math.max(0, p));
    },
    resize,
    start() {
      if (raf) return;
      clock.update(); // drop the paused gap so the first frame after resuming is not a huge step
      tick();
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
    dispose() {
      cancelAnimationFrame(raf);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: THREE.Material) => m.dispose());
        }
      });
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
