import * as THREE from "three";
import { noPause, type Zone, type Frame, type Pose, type Pause } from "../types";
import { Ink, circleSegs, fatLines, mergeSegs, rng } from "../ink";

/* TOOLKIT: a flight down a tunnel of rings. The chapter has a title beat and then one beat per skill group; the camera passes one big
   gate per group, exactly as that group's words are on screen, and the skills themselves float past as engraved labels. The words
   are read from the page (so the plain page and the 3D can never disagree), and drawn into one label atlas, one draw call. */

const SEG = 30;          // distance between two gates (and so the length of one beat)
const R = 4.3;           // radius of the tunnel
const ATLAS_W = 1024, CELL_W = 256, CELL_H = 64;

interface Group { cat: string; items: string[] }

function readGroups(root: HTMLElement): Group[] {
  const out: Group[] = [];
  root.querySelectorAll<HTMLElement>(".st-toolkit .st-cat").forEach((h) => {
    const items = Array.from(h.parentElement?.querySelectorAll<HTMLElement>(".st-items span") ?? []).map((s) => (s.textContent || "").trim()).filter(Boolean);
    out.push({ cat: (h.textContent || "").trim(), items });
  });
  return out;
}

async function makeAtlas(words: string[], pause: Pause) {
  const rows = Math.max(1, Math.ceil(words.length / (ATLAS_W / CELL_W)));
  const cv = document.createElement("canvas");
  cv.width = ATLAS_W; cv.height = Math.max(64, rows * CELL_H);
  // round the height up to a power of two so mipmaps behave on every device
  let h = 64; while (h < cv.height) h *= 2; cv.height = h;
  const g = cv.getContext("2d")!;
  g.clearRect(0, 0, cv.width, cv.height);
  g.fillStyle = "#fff";
  g.textBaseline = "middle"; g.textAlign = "center";
  const uv: number[][] = [];
  // (setting g.font means parsing the font string, and the first measure of a face is slow: set it only when the size changes)
  let set = 0;
  const setSize = (s: number) => { if (s !== set) { set = s; g.font = `700 ${s}px "Helvetica Neue", Helvetica, Arial, sans-serif`; } };
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const col = i % (ATLAS_W / CELL_W), row = Math.floor(i / (ATLAS_W / CELL_W));
    // 36 px if it fits; else the size it should be from one measure (text is as wide as it is big), and a step down while it still does
    // not fit (the old loop tried 36, 34, 32 ... one by one, and every new size is a slow font setup the first time)
    let size = 36;
    setSize(size);
    const wide = g.measureText(w).width, room = CELL_W - 28;
    if (wide > room) {
      size = Math.max(16, Math.min(34, Math.floor((36 * room) / wide / 2) * 2));
      setSize(size);
      while (g.measureText(w).width > room && size > 16) { size -= 2; setSize(size); }
    }
    g.fillText(w, col * CELL_W + CELL_W / 2, row * CELL_H + CELL_H / 2 + 1);
    uv.push([(col * CELL_W) / cv.width, 1 - ((row + 1) * CELL_H) / cv.height, CELL_W / cv.width, CELL_H / cv.height]);
    if (i % 3 === 2) await pause(); // (measuring and drawing text is the slow part of this zone: a few words a step)
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.anisotropy = 4;
  return { tex, uv };
}

const TOKEN_VERT = /* glsl */ `
attribute vec3 aPos;
attribute vec2 aSize;
attribute vec4 aUV;
attribute float aSeed;
uniform float uTime;
varying vec2 vUv;
varying float vDepth;
void main() {
  vec3 p = aPos;
  p.y += sin(uTime * 0.9 + aSeed * 6.283) * 0.12;
  vec4 vp = viewMatrix * modelMatrix * vec4(p + vec3(position.x * aSize.x, position.y * aSize.y, 0.0), 1.0);
  vDepth = -vp.z;
  vUv = aUV.xy + (position.xy + 0.5) * aUV.zw;
  gl_Position = projectionMatrix * vp;
}`;
const TOKEN_FRAG = /* glsl */ `
uniform sampler2D uAtlas;
uniform vec3 uInk, uBg;
uniform float uFogNear, uFogFar, uFade;
varying vec2 vUv;
varying float vDepth;
void main() {
  float a = texture2D(uAtlas, vUv).a;
  float f = smoothstep(uFogNear, uFogFar, vDepth);
  a *= (1.0 - f) * (1.0 - uFade);
  if (a < 0.02) discard;
  gl_FragColor = vec4(uInk, a);
}`;

export async function createToolkit(ink: Ink, lite: boolean, root: HTMLElement, pause: Pause = noPause): Promise<Zone> {
  const scene = new THREE.Scene();
  const groups = readGroups(root);
  const n = Math.max(1, groups.length);
  const L = SEG * (n + 1);
  const rand = rng(7);
  const parts: Float32Array[] = [];

  // hoops every few units, each turned a little further than the last, with three short spokes on the inside
  const hoopStep = lite ? 7.5 : 5;
  for (let z = 10; z > -L - 40; z -= hoopStep) {
    const a0 = z * 0.11;
    const ring = circleSegs(R, lite ? 40 : 56, z);
    const sp: number[] = [];
    for (let k = 0; k < 3; k++) {
      const a = a0 + (k * Math.PI * 2) / 3;
      sp.push(Math.cos(a) * R, Math.sin(a) * R, z, Math.cos(a) * (R - 0.7), Math.sin(a) * (R - 0.7), z);
    }
    parts.push(ring, new Float32Array(sp));
  }
  // rails along the tunnel
  const rails: number[] = [];
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    rails.push(Math.cos(a) * R, Math.sin(a) * R, 14, Math.cos(a) * R, Math.sin(a) * R, -L - 50);
  }
  parts.push(new Float32Array(rails));
  // a ribbon that winds round the tunnel
  const helix: number[] = [];
  const turns = (L + 60) / 26;
  const steps = Math.floor(turns * (lite ? 26 : 40));
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps, t1 = (i + 1) / steps;
    const a0 = t0 * turns * Math.PI * 2, a1 = t1 * turns * Math.PI * 2;
    helix.push(Math.cos(a0) * (R - 0.35), Math.sin(a0) * (R - 0.35), 14 - t0 * (L + 64), Math.cos(a1) * (R - 0.35), Math.sin(a1) * (R - 0.35), 14 - t1 * (L + 64));
  }
  parts.push(new Float32Array(helix));
  const tunnel = fatLines(mergeSegs(parts), ink.lines({ width: 1.1, alpha: 0.55 }));
  scene.add(tunnel);
  await pause();

  // gates: a double bezel with ticks, one for the title and one for each group
  const gateSegs: Float32Array[] = [];
  const gateZ = (i: number) => -(SEG * i + SEG / 2);
  for (let i = 0; i <= n; i++) {
    const z = gateZ(i), r = R + 1.25;
    const ticks: number[] = [];
    const tn = 72;
    for (let k = 0; k < tn; k++) {
      const a = (k / tn) * Math.PI * 2, len = k % 6 === 0 ? 0.55 : 0.22;
      ticks.push(Math.cos(a) * r, Math.sin(a) * r, z, Math.cos(a) * (r - len), Math.sin(a) * (r - len), z);
    }
    gateSegs.push(circleSegs(r, 96, z), circleSegs(r - 0.7, 96, z), new Float32Array(ticks));
    // the bars that tie the gate to the tunnel
    const bars: number[] = [];
    for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + Math.PI / 4; bars.push(Math.cos(a) * R, Math.sin(a) * R, z, Math.cos(a) * r, Math.sin(a) * r, z); }
    gateSegs.push(new Float32Array(bars));
  }
  const gates = fatLines(mergeSegs(gateSegs), ink.lines({ width: 1.6, alpha: 0.95 }));
  scene.add(gates);

  // labels
  const words: string[] = [];
  groups.forEach((g) => g.items.forEach((w) => words.push(w)));
  let atlas: Awaited<ReturnType<typeof makeAtlas>> | null = null;
  let tokenMesh: THREE.Mesh | null = null;
  let tokenMat: THREE.ShaderMaterial | null = null;
  let tokenGeo: THREE.InstancedBufferGeometry | null = null;
  let frameLines: THREE.Mesh | null = null;
  await pause();
  if (words.length) {
    atlas = await makeAtlas(words, pause);
    const count = words.length;
    const pos = new Float32Array(count * 3), size = new Float32Array(count * 2), uvs = new Float32Array(count * 4), seed = new Float32Array(count);
    const outline: number[] = [];
    let wi = 0;
    groups.forEach((g, gi) => {
      const z0 = gateZ(gi + 1);
      g.items.forEach((_w, k) => {
        const m = g.items.length;
        const ang = (k / m) * Math.PI * 2 + gi * 0.9 + rand() * 0.4;
        const rr = R - 1.15 + rand() * 0.4;
        const zz = z0 + (rand() - 0.5) * 6;
        const w = 3.0, h = 0.78;
        pos.set([Math.cos(ang) * rr, Math.sin(ang) * rr, zz], wi * 3);
        size.set([w, h], wi * 2);
        uvs.set(atlas!.uv[wi], wi * 4);
        seed[wi] = rand();
        const x = Math.cos(ang) * rr, y = Math.sin(ang) * rr, a = w / 2, b = h / 2;
        outline.push(x - a, y - b, zz, x + a, y - b, zz, x + a, y - b, zz, x + a, y + b, zz, x + a, y + b, zz, x - a, y + b, zz, x - a, y + b, zz, x - a, y - b, zz);
        wi++;
      });
    });
    tokenGeo = new THREE.InstancedBufferGeometry();
    const q = new THREE.PlaneGeometry(1, 1);
    tokenGeo.index = q.index;
    tokenGeo.setAttribute("position", q.getAttribute("position"));
    tokenGeo.setAttribute("aPos", new THREE.InstancedBufferAttribute(pos, 3));
    tokenGeo.setAttribute("aSize", new THREE.InstancedBufferAttribute(size, 2));
    tokenGeo.setAttribute("aUV", new THREE.InstancedBufferAttribute(uvs, 4));
    tokenGeo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seed, 1));
    tokenGeo.instanceCount = count;
    tokenMat = new THREE.ShaderMaterial({
      vertexShader: TOKEN_VERT, fragmentShader: TOKEN_FRAG,
      uniforms: { uAtlas: { value: atlas.tex }, uInk: ink.u.uInk, uBg: ink.u.uBg, uFogNear: ink.u.uFogNear, uFogFar: ink.u.uFogFar, uTime: ink.u.uTime, uFade: { value: 0 } },
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    tokenMesh = new THREE.Mesh(tokenGeo, tokenMat);
    tokenMesh.frustumCulled = false;
    tokenMesh.renderOrder = 11;
    scene.add(tokenMesh);
    frameLines = fatLines(new Float32Array(outline), ink.lines({ width: 1, alpha: 0.5 }));
    scene.add(frameLines);
  }

  const reach = (c: number) => -c * (SEG * (n + 1));
  return {
    scene,
    look: () => ({ bg: "deep", fogNear: 8, fogFar: 72 }),
    update() { /* everything moves with the camera */ },
    camera(c, f: Frame, out: Pose) {
      const z = reach(c) + 6;
      const x = Math.sin(c * 21) * 0.45 + f.ptr.x * 0.9;
      const y = Math.cos(c * 17) * 0.35 + f.ptr.y * 0.6;
      out.px = x; out.py = y; out.pz = z;
      out.lx = x * 0.25; out.ly = y * 0.25; out.lz = z - 12;
      out.fov = 64;
      out.roll = c * Math.PI * 1.6 + f.ptr.x * 0.05;
      out.cx = 0.5; out.cy = 0.5;
    },
    dispose() {
      tunnel.geometry.dispose(); gates.geometry.dispose(); frameLines?.geometry.dispose();
      tokenGeo?.dispose(); tokenMat?.dispose(); atlas?.tex.dispose();
    },
  };
}
