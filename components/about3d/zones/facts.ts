import * as THREE from "three";
import { noPause, type Zone, type Frame, type Pose, type Pause } from "../types";
import { Ink, fatLines, edgeSegs, mergeSegs, circleSegs, polySegs, transformSegs, rng, smooth, lerp, clamp01 } from "../ink";
import { makeVoxelText } from "../voxels";
import { makeDrift } from "../drift";

/* FACTS: a gallery. The chapter is the title and then one beat per thing the page admits to; each beat has a little world of its own
   (a wall of pixels with one cube out of line, a clock running to midnight, a mug, a city of unfinished towers, "1px"), set out along
   a line. The camera stays with a world while its words are on screen and whooshes along to the next one in between. Everything is
   drawn in light ink on the dark ground. */

const GAP = 96; // between two worlds, along x

interface Diorama { group: THREE.Group; update(t: number, time: number): void; dispose(): void }

/* t is how far through its own beat the diorama is (0..1: the words are on screen between about 0.14 and 0.86). */

// ---- 0: the title. Three dials turning against each other, and a swarm of cubes round them
function title(ink: Ink, lite: boolean): Diorama {
  const g = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const rings: THREE.Mesh[] = [];
  const mat = ink.lines({ width: 1.2, alpha: 0.75 });
  for (let k = 0; k < 3; k++) {
    const r = 9 + k * 5.5, n = 40 + k * 28;
    const parts: Float32Array[] = [circleSegs(r, 120), circleSegs(r - 0.5, 120)];
    const tk: number[] = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, len = i % 4 === 0 ? 1.4 : 0.6;
      tk.push(Math.cos(a) * r, Math.sin(a) * r, 0, Math.cos(a) * (r - len), Math.sin(a) * (r - len), 0);
    }
    parts.push(new Float32Array(tk));
    const m = fatLines(mergeSegs(parts), mat);
    g.add(m); rings.push(m); geos.push(m.geometry);
  }
  g.rotation.x = -0.28;
  const rand = rng(21);
  const cubes: { x: number; y: number; z: number; s: number }[] = [];
  for (let i = 0; i < (lite ? 40 : 90); i++) {
    const a = rand() * Math.PI * 2, b = Math.acos(2 * rand() - 1), r = 18 + rand() * 24;
    cubes.push({ x: Math.sin(b) * Math.cos(a) * r, y: Math.cos(b) * r * 0.7, z: Math.sin(b) * Math.sin(a) * r, s: 0.5 + Math.pow(rand(), 2.5) * 2 });
  }
  const swarm = makeDrift(ink, cubes, 2);
  g.add(swarm.mesh);
  return {
    group: g,
    update(t, time) { rings.forEach((m, k) => { m.rotation.z = (k % 2 ? 1 : -1) * (time * 0.06 + t * 0.9 * (k + 1) * 0.3); }); },
    dispose() { geos.forEach((x) => x.dispose()); swarm.dispose(); },
  };
}

// ---- 1: pixel-perfect. A wall of cubes in perfect lines, and one that is a pixel off until it snaps into place
function pixels(ink: Ink, lite: boolean): Diorama {
  void lite;
  const g = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const N = 9, C = 2.6, S = 2.0, H = Math.floor(N / 2);
  const cubes: { x: number; y: number; z: number; s: number }[] = [];
  for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) { if (ix === H && iy === H) continue; cubes.push({ x: (ix - H) * C, y: (iy - H) * C, z: 0, s: S }); }
  const wall = makeDrift(ink, cubes, 4, { still: true });
  g.add(wall.mesh);
  const bg = new THREE.BoxGeometry(S, S, S);
  const walker = new THREE.Group();
  walker.add(new THREE.Mesh(bg, ink.solid()), fatLines(edgeSegs(bg), ink.lines({ width: 1.7, alpha: 1 })));
  const lensMat = ink.lines({ width: 1.4, alpha: 1 });
  const lens = fatLines(circleSegs(2.7, 48, 0.2), lensMat);
  walker.add(lens);
  g.add(walker);
  geos.push(bg, lens.geometry);
  const ruler: number[] = [], L = 17, zr = S / 2 + 0.3;
  ruler.push(-L, 0, zr, L, 0, zr, 0, -L, zr, 0, L, zr);
  for (let i = -6; i <= 6; i++) { const x = i * C; ruler.push(x, -0.5, zr, x, 0.5, zr, -0.5, x, zr, 0.5, x, zr); }
  const rul = fatLines(new Float32Array(ruler), ink.lines({ width: 1, alpha: 0.5 }));
  g.add(rul); geos.push(rul.geometry);
  const pulseMat = ink.lines({ width: 1.6, alpha: 1 });
  const pulse = fatLines(circleSegs(2.4, 64, S / 2 + 0.2), pulseMat);
  g.add(pulse); geos.push(pulse.geometry);
  return {
    group: g,
    update(t, time) {
      const off = 1 - smooth(0.4, 0.62, t);               // 1: a pixel off, 0: in line (it snaps while the words are on screen)
      walker.position.set(0.95 * off + Math.sin(time * 6) * 0.04 * off, -0.95 * off, 1.5 * off);
      lensMat.uniforms.uFade.value = 1 - off;
      const p = smooth(0.62, 0.95, t);
      pulse.visible = p > 0 && p < 1;
      pulse.scale.setScalar(0.5 + p * 9);
      pulseMat.uniforms.uFade.value = p;
      g.rotation.y = Math.sin(time * 0.2) * 0.12 + (t - 0.5) * 0.4;
      g.rotation.x = -0.08;
    },
    dispose() { geos.forEach((x) => x.dispose()); wall.dispose(); },
  };
}

// ---- 2: the best commits land after midnight. A clock that runs to twelve, and a moon
function midnight(ink: Ink, lite: boolean): Diorama {
  const g = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const R = 12;
  const face: Float32Array[] = [circleSegs(R, 120), circleSegs(R - 0.7, 120), circleSegs(R + 1.4, 120)];
  const tk: number[] = [];
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, len = i % 5 === 0 ? 2.4 : 1.0;
    tk.push(Math.cos(a) * (R - 0.7), Math.sin(a) * (R - 0.7), 0, Math.cos(a) * (R - 0.7 - len), Math.sin(a) * (R - 0.7 - len), 0);
  }
  face.push(new Float32Array(tk));
  const faceMesh = fatLines(mergeSegs(face), ink.lines({ width: 1.3, alpha: 0.95 }));
  const hourMat = ink.lines({ width: 3.4, alpha: 1 }), minMat = ink.lines({ width: 2.2, alpha: 1 });
  const hour = fatLines(new Float32Array([0, -1.8, 0.4, 0, R - 5.6, 0.4]), hourMat);
  const minute = fatLines(new Float32Array([0, -2.4, 0.8, 0, R - 2.8, 0.8]), minMat);
  const hub = fatLines(circleSegs(0.9, 24, 1), ink.lines({ width: 1.5, alpha: 1 }));
  g.add(faceMesh, hour, minute, hub);
  geos.push(faceMesh.geometry, hour.geometry, minute.geometry, hub.geometry);
  // twelve cubes where the hours are
  const hrs: { x: number; y: number; z: number; s: number }[] = [];
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; hrs.push({ x: Math.sin(a) * (R - 4.6), y: Math.cos(a) * (R - 4.6), z: 0, s: i % 3 === 0 ? 1.3 : 0.7 }); }
  const hours = makeDrift(ink, hrs, 6, { still: true });
  g.add(hours.mesh);
  // a crescent moon: the outer circle where it is not inside the inner one, and the inner where it is inside the outer
  const cx = R + 8, cy = R - 2, r1 = 3.6, r2 = 3.1, ox = -1.5, oy = 0.7;
  const moon: number[] = [];
  const N = 72;
  for (let i = 0; i < N; i++) {
    for (const [r, x0, y0, other, ocx, ocy, keepInside] of [[r1, cx, cy, r2, cx + ox, cy + oy, false], [r2, cx + ox, cy + oy, r1, cx, cy, true]] as const) {
      const a0 = (i / N) * Math.PI * 2, a1 = ((i + 1) / N) * Math.PI * 2, am = (a0 + a1) / 2;
      const mx = x0 + Math.cos(am) * r, my = y0 + Math.sin(am) * r;
      const inside = Math.hypot(mx - ocx, my - ocy) < other;
      if (inside === keepInside) moon.push(x0 + Math.cos(a0) * r, y0 + Math.sin(a0) * r, 0, x0 + Math.cos(a1) * r, y0 + Math.sin(a1) * r, 0);
    }
  }
  const moonMesh = fatLines(new Float32Array(moon), ink.lines({ width: 1.6, alpha: 1 }));
  g.add(moonMesh); geos.push(moonMesh.geometry);
  const rand = rng(33);
  const stars: { x: number; y: number; z: number; s: number }[] = [];
  for (let i = 0; i < (lite ? 30 : 64); i++) stars.push({ x: (rand() - 0.5) * 70, y: (rand() - 0.35) * 44, z: -4 - rand() * 26, s: 0.3 + Math.pow(rand(), 3) * 1.2 });
  const sky = makeDrift(ink, stars, 7);
  g.add(sky.mesh);
  const ringMat = ink.lines({ width: 1.5, alpha: 1 });
  const ring = fatLines(circleSegs(R + 1.4, 96, 0), ringMat);
  g.add(ring); geos.push(ring.geometry);
  return {
    group: g,
    update(t, time) {
      const m = lerp(41, 60, smooth(0.06, 0.62, t));            // minutes: 11:41 -> 12:00
      minute.rotation.z = -(m / 60) * Math.PI * 2;
      hour.rotation.z = -((11 + m / 60) / 12) * Math.PI * 2;
      const p = smooth(0.62, 0.95, t);                          // after midnight: the dial sends out a ring
      ring.visible = p > 0 && p < 1;
      ring.scale.setScalar(1 + p * 1.6);
      ringMat.uniforms.uFade.value = p;
      g.rotation.y = Math.sin(time * 0.25) * 0.22 + (t - 0.5) * 0.4;
      g.rotation.x = -0.1;
    },
    dispose() { geos.forEach((x) => x.dispose()); hours.dispose(); sky.dispose(); },
  };
}

// ---- 3: coffee, code, repeat. A mug with steam that keeps growing, and angle brackets floating over it
async function coffee(ink: Ink, lite: boolean, pause: Pause): Promise<Diorama> {
  const g = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mug = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, x = 0, y = 0, z = 0, rx = 0, rz = 0, angle = 35, w = 1.3) => {
    const m = new THREE.Mesh(geo, ink.solid());
    const e = fatLines(edgeSegs(geo, angle), ink.lines({ width: w, alpha: 0.95 }));
    for (const o of [m, e]) { o.position.set(x, y, z); o.rotation.x = rx; o.rotation.z = rz; mug.add(o); }
    geos.push(geo, e.geometry);
  };
  const prof = [[0, 0], [3.4, 0], [3.75, 0.45], [3.85, 7.2], [3.55, 7.55], [3.2, 7.35], [3.2, 1.0], [0, 1.0]].map(([x, y]) => new THREE.Vector2(x, y));
  // (finding the edges of a solid walks all its triangles, so each solid is a step of its own)
  add(new THREE.LatheGeometry(prof, lite ? 28 : 44));
  await pause();
  add(new THREE.TorusGeometry(2.2, 0.5, 8, 26, Math.PI), 3.85, 3.9, 0, 0, -Math.PI / 2, 60);
  await pause();
  add(new THREE.CylinderGeometry(6.4, 5.6, 0.5, lite ? 32 : 52), 0, -0.25, 0, 0, 0, 40, 1.1);
  await pause();
  const ripples: number[] = [];
  for (const r of [1.1, 2.1, 3.0]) ripples.push(...circleSegs(r, 48, 0));
  const rip = fatLines(transformSegs(new Float32Array(ripples), new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(0, 6.4, 0)), ink.lines({ width: 1, alpha: 0.7 }));
  mug.add(rip); geos.push(rip.geometry);
  g.add(mug);
  // steam: three wisps that keep growing upwards and fading
  const wisps: { mat: THREE.ShaderMaterial; k: number }[] = [];
  for (let k = 0; k < 3; k++) {
    const pts: number[] = [], t: number[] = [];
    const n = 44;
    for (let j = 0; j <= n; j++) pts.push(Math.sin(j * 0.36 + k * 2.1) * (0.4 + j * 0.035) + (k - 1) * 1.2, 8.4 + j * 0.28, Math.cos(j * 0.3 + k) * 0.7);
    const segs = polySegs(pts);
    for (let j = 0; j < n; j++) t.push(j / n, (j + 1) / n);
    const mat = ink.lines({ width: 1.6, alpha: 0.9, draw: 0 });
    const w = fatLines(segs, mat, new Float32Array(t));
    g.add(w); geos.push(w.geometry);
    wisps.push({ mat, k });
  }
  const code = makeVoxelText(ink, "</>", 0.68, { depth: 1 });
  const codeG = new THREE.Group();
  codeG.add(code.mesh);
  codeG.position.set(7.2, 15, -1);
  g.add(codeG);
  return {
    group: g,
    update(t, time) {
      wisps.forEach(({ mat, k }) => {
        const d = (time * 0.15 + k * 0.34 + t * 0.4) % 1;
        mat.uniforms.uDraw.value = d;
        mat.uniforms.uAlpha.value = 0.9 * Math.sin(d * Math.PI);
      });
      mug.rotation.y = time * 0.18 + t * 1.3;
      code.uniforms.uGrow.value = smooth(0.0, 0.3, t);
      codeG.position.y = 15.5 + Math.sin(time * 0.9) * 0.5;
      codeG.rotation.y = Math.sin(time * 0.4) * 0.3;
    },
    dispose() { geos.forEach((x) => x.dispose()); code.dispose(); },
  };
}

// ---- 4: more side projects than finished ones. A city: a few towers done and ticked, many only drawn
function towers(ink: Ink, lite: boolean): Diorama {
  const g = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const cols = 7, rows = 4, P = 5.6, B = 4;
  const rand = rng(77);
  const done = new Set([2 * cols + 1, 1 * cols + 4, 3 * cols + 5]);
  const ghosts: Float32Array[] = [];
  const ticks: ReturnType<typeof makeVoxelText>[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = (c - (cols - 1) / 2) * P, z = (r - (rows - 1) / 2) * P;
    if (done.has(r * cols + c)) {
      const h = 11 + rand() * 6;
      const bg = new THREE.BoxGeometry(B, h, B);
      const m = new THREE.Mesh(bg, ink.solid());
      const e = fatLines(edgeSegs(bg), ink.lines({ width: 1.6, alpha: 1 }));
      m.position.set(x, h / 2, z); e.position.set(x, h / 2, z);
      g.add(m, e); geos.push(bg, e.geometry);
      const tick = makeVoxelText(ink, "v", 0.6, { depth: 1 });
      tick.mesh.position.set(x, h + 3, z);
      g.add(tick.mesh); ticks.push(tick);
    } else {
      const h = 1.5 + rand() * 9;
      const eg = edgeSegs(new THREE.BoxGeometry(B, h, B));
      ghosts.push(transformSegs(eg, new THREE.Matrix4().makeTranslation(x, h / 2, z)));
      if (rand() < 0.45) { // a crane over some of them
        const cx = x, cz = z, top = h + 3.2;
        ghosts.push(new Float32Array([cx, h, cz, cx, top, cz, cx, top, cz, cx + 3.2, top, cz, cx + 3.2, top, cz, cx + 2.4, top - 1.6, cz]));
      }
    }
  }
  const ghostMesh = fatLines(mergeSegs(ghosts), ink.lines({ width: 1.1, alpha: 0.72 }));
  g.add(ghostMesh); geos.push(ghostMesh.geometry);
  const grid: number[] = [];
  const gw = (cols + 1) * P, gd = (rows + 1) * P;
  for (let i = 0; i <= cols + 1; i++) grid.push(-gw / 2 + i * P, 0, -gd / 2, -gw / 2 + i * P, 0, gd / 2);
  for (let i = 0; i <= rows + 1; i++) grid.push(-gw / 2, 0, -gd / 2 + i * P, gw / 2, 0, -gd / 2 + i * P);
  const floor = fatLines(new Float32Array(grid), ink.lines({ width: 1, alpha: 0.35 }));
  g.add(floor); geos.push(floor.geometry);
  void lite;
  return {
    group: g,
    update(t, time) {
      g.rotation.y = -0.45 + (t - 0.5) * 0.7 + Math.sin(time * 0.15) * 0.05;
      ticks.forEach((k, i) => { k.uniforms.uGrow.value = smooth(0.18 + i * 0.1, 0.4 + i * 0.1, t); });
    },
    dispose() { geos.forEach((x) => x.dispose()); ticks.forEach((k) => k.dispose()); },
  };
}

// ---- 5: 1px. The word itself, and two frames that are a pixel apart until they snap together
function onePx(ink: Ink, lite: boolean): Diorama {
  void lite;
  const g = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const word = makeVoxelText(ink, "1px", 1.45, { depth: 1.2 });
  word.mesh.position.set(1.5, 8, 0);
  g.add(word.mesh);
  const W = 30, Hh = 10, y0 = -7;
  const frameA = fatLines(polySegs([-W / 2, -Hh / 2, 0, W / 2, -Hh / 2, 0, W / 2, Hh / 2, 0, -W / 2, Hh / 2, 0], true), ink.lines({ width: 1.8, alpha: 1 }));
  const bMat = ink.lines({ width: 1.8, alpha: 0.9 });
  const frameB = fatLines(polySegs([-W / 2, -Hh / 2, 0, W / 2, -Hh / 2, 0, W / 2, Hh / 2, 0, -W / 2, Hh / 2, 0], true), bMat);
  frameA.position.set(0, y0, 0); frameB.position.set(0, y0, 0.3);
  const handles: number[] = [];
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const x = (sx * W) / 2, y = (sy * Hh) / 2 + y0, s = 0.7;
    handles.push(...polySegs([x - s, y - s, 0.5, x + s, y - s, 0.5, x + s, y + s, 0.5, x - s, y + s, 0.5], true));
  }
  const hMesh = fatLines(new Float32Array(handles), ink.lines({ width: 1.3, alpha: 1 }));
  g.add(frameA, frameB, hMesh);
  geos.push(frameA.geometry, frameB.geometry, hMesh.geometry);
  return {
    group: g,
    update(t, time) {
      const off = 1 - smooth(0.42, 0.64, t);                // 1: a pixel off, 0: together (it snaps while the words are on screen)
      frameB.position.set(1.5 * off, y0 - 1.5 * off, 0.3);
      bMat.uniforms.uFade.value = (1 - off) * 0.35;
      word.uniforms.uGrow.value = smooth(0.0, 0.32, t);
      g.rotation.y = Math.sin(time * 0.22) * 0.12 + (t - 0.5) * 0.35;
      g.rotation.x = -0.06;
    },
    dispose() { geos.forEach((x) => x.dispose()); word.dispose(); },
  };
}

// (a builder may be async and take the pause: the mug is built in several steps)
const BUILDERS: ((ink: Ink, lite: boolean, pause: Pause) => Diorama | Promise<Diorama>)[] = [title, pixels, midnight, coffee, towers, onePx];
// where the camera stands for each world, relative to it: x y z of the eye, x y z of what it looks at, field of view
const VIEWS: [number, number, number, number, number, number, number][] = [
  [0, 5, 58, 0, 0, 0, 40],
  [-9, 7, 52, 0, 0, 0, 40],
  [0, 2, 44, 0, 0, 0, 42],
  [15, 12, 40, 0, 6.5, 0, 42],
  [-20, 30, 58, 0, 4, 0, 42],
  [0, 4, 50, 0, 0, 0, 40],
];

export async function createFacts(ink: Ink, lite: boolean, root: HTMLElement, pause: Pause = noPause): Promise<Zone> {
  const scene = new THREE.Scene();
  const B = Math.max(1, root.querySelectorAll(".st-facts .st-beat").length);
  const worlds: Diorama[] = [];
  for (let i = 0; i < B; i++) {
    await pause();
    const d = await (BUILDERS[i] ?? title)(ink, lite, pause);
    d.group.position.set(i * GAP, 0, 0);
    scene.add(d.group);
    worlds.push(d);
  }
  // cubes in the gaps between the worlds: something to slide past while the camera whooshes from one to the next
  const rand = rng(5);
  const between: { x: number; y: number; z: number; s: number }[] = [];
  for (let i = 0; i < B - 1; i++) for (let k = 0; k < (lite ? 9 : 18); k++) {
    between.push({ x: i * GAP + 30 + rand() * (GAP - 60), y: (rand() - 0.4) * 46, z: (rand() - 0.2) * 60 + 8, s: 0.5 + Math.pow(rand(), 2.5) * 2.4 });
  }
  const gaps = makeDrift(ink, between, 9);
  scene.add(gaps.mesh);
  const view = (i: number, portrait: boolean, orbit: number, eye: THREE.Vector3, look: THREE.Vector3) => {
    const v = VIEWS[Math.min(i, VIEWS.length - 1)];
    const k = portrait ? 1.7 : 1;                         // a tall screen sees less sideways: stand further back
    const ex = v[0] * k, ez = v[2] * k, ca = Math.cos(orbit), sa = Math.sin(orbit);
    eye.set(i * GAP + ex * ca + ez * sa, v[1] * (portrait ? 1.2 : 1), -ex * sa + ez * ca);
    look.set(i * GAP + v[3], v[4], v[5]);
    return v[6] + (portrait ? 6 : 0);
  };
  const eA = new THREE.Vector3(), lA = new THREE.Vector3(), eB = new THREE.Vector3(), lB = new THREE.Vector3();
  return {
    scene,
    look: () => ({ bg: "deep", fogNear: 46, fogFar: 170 }),
    update(c, f) {
      const p = c * B - 0.5;
      worlds.forEach((w, i) => {
        const near = Math.abs(p - i) < 1.25;
        w.group.visible = near;
        if (near) w.update(clamp01(p - i + 0.5), f.t);
      });
    },
    camera(c, f: Frame, out: Pose) {
      const p = c * B - 0.5;
      const k = Math.max(0, Math.min(B - 1, Math.floor(p)));
      const kn = Math.min(B - 1, k + 1);
      const m = smooth(0.3, 0.7, p - k);                  // travelling between two worlds
      const fa = view(k, f.portrait, (p - k) * 0.45, eA, lA);
      const fb = view(kn, f.portrait, (p - kn) * 0.45, eB, lB);
      const lift = Math.sin(m * Math.PI) * 7;
      out.px = lerp(eA.x, eB.x, m) + f.ptr.x * 2.2; out.py = lerp(eA.y, eB.y, m) + lift + f.ptr.y * 1.4; out.pz = lerp(eA.z, eB.z, m);
      out.lx = lerp(lA.x, lB.x, m); out.ly = lerp(lA.y, lB.y, m); out.lz = lerp(lA.z, lB.z, m);
      out.fov = lerp(fa, fb, m) + Math.sin(m * Math.PI) * 6;
      out.roll = Math.sin(m * Math.PI) * 0.07 + f.ptr.x * 0.015;
      out.cx = f.portrait ? 0.5 : 0.64; out.cy = f.portrait ? 0.64 : 0.5;
    },
    dispose() { worlds.forEach((w) => w.dispose()); gaps.dispose(); },
  };
}
