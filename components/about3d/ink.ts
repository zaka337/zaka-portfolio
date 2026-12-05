import * as THREE from "three";

/* The look of the 3D About page: ink on paper.

   Everything in the world is drawn with three kinds of material, all of them custom shaders that share one set of uniforms (the "ink"):
     solid()   a surface: flat bands of light, engraved hatching in the shade (hatching is laid on the SCREEN, like a print),
     boxes()   thousands of instanced cubes (pins, voxels): the same shading, plus the cube's own edges drawn in the fragment shader,
     lines()   hairlines: every segment is a screen-space quad, so a line is the same few pixels wide at any distance and any
               pixel density (WebGL's own lines are always 1 device pixel, which is hair-thin on a phone or a 4K screen).
   Colours are raw sRGB numbers, never converted: the renderer's output space is linear (see world.ts), so what is written here is what
   the CSS variables say. Fog is not three's fog: it fades to the zone's background colour with the same maths in every shader. */

export interface Look {
  bg: THREE.Color;    // what is behind everything (also the fog colour)
  lit: THREE.Color;   // a surface facing the light
  shade: THREE.Color; // a surface turned away (also the hatching colour)
  ink: THREE.Color;   // edges and lines
}

/* GLSL shared by every fragment shader. Needs uniforms uBg, uLit, uShade, uInk, uLight, uFogNear, uFogFar, uPx. */
export const FRAG_COMMON = /* glsl */ `
uniform vec3 uBg, uLit, uShade, uInk, uLight;
uniform float uFogNear, uFogFar, uPx;

float lineAA(float v, float period, float w) {
  float f = abs(fract(v / period) - 0.5) * period;          // pixels from the middle of the nearest line
  return 1.0 - smoothstep(w * 0.5 - 0.5, w * 0.5 + 0.5, f);
}
/* light 0 (turned away) .. 1 (facing the light) -> flat colour bands with engraved hatching in the shade */
vec3 inkShade(float d) {
  vec2 s = gl_FragCoord.xy / uPx;
  float h1 = lineAA(s.x + s.y, 6.0, 1.0);
  float h2 = lineAA(s.x - s.y, 6.0, 1.0);
  float cover = d < 0.26 ? 0.94 : d < 0.48 ? max(h1, h2) : d < 0.70 ? h1 * 0.85 : 0.0;
  return mix(uLit, uShade, cover);
}
vec3 fogMix(vec3 c, float depth) { return mix(c, uBg, smoothstep(uFogNear, uFogFar, depth)); }
/* the twelve edges of a unit cube (p in -0.5..0.5), always about px pixels wide */
float cubeEdge(vec3 p, float px) {
  vec3 a = abs(p) * 2.0;
  vec3 w = fwidth(a) * px;
  vec3 e = smoothstep(1.0 - w * 1.6, 1.0 - w * 0.6, a);
  return max(max(e.x * e.y, e.y * e.z), e.x * e.z);
}
`;

const SOLID_VERT = /* glsl */ `
varying vec3 vN;
varying float vDepth;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 vp = viewMatrix * wp;
  vDepth = -vp.z;
  gl_Position = projectionMatrix * vp;
}`;

const SOLID_FRAG = /* glsl */ `
${FRAG_COMMON}
uniform float uFade;
varying vec3 vN;
varying float vDepth;
void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 c = inkShade(dot(n, uLight) * 0.5 + 0.5);
  c = mix(fogMix(c, vDepth), uBg, uFade);
  gl_FragColor = vec4(c, 1.0);
}`;

/* A line segment is an instanced quad: x runs 0..1 along it, y -1..1 across it. Both ends are moved to the near plane first (a segment
   that crosses the camera would otherwise project to nonsense), then pushed out sideways by half the width in pixels. */
const LINE_VERT = /* glsl */ `
attribute vec3 aA;
attribute vec3 aB;
attribute vec2 aT;
uniform vec2 uRes;
uniform float uPx, uWidth;
varying float vDepth, vAcross, vT, vHw;
void main() {
  mat4 mv = viewMatrix * modelMatrix;
  vec4 va = mv * vec4(aA, 1.0);
  vec4 vb = mv * vec4(aB, 1.0);
  float nz = -0.06;
  if (va.z > nz && vb.z > nz) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  if (va.z > nz) va = va + (vb - va) * ((nz - va.z) / (vb.z - va.z));
  if (vb.z > nz) vb = vb + (va - vb) * ((nz - vb.z) / (va.z - vb.z));
  vec4 ca = projectionMatrix * va;
  vec4 cb = projectionMatrix * vb;
  vec2 sa = ca.xy / ca.w * uRes * 0.5;
  vec2 sb = cb.xy / cb.w * uRes * 0.5;
  vec2 dir = sb - sa;
  float len = length(dir);
  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  float hw = max(uWidth * uPx * 0.5, 0.5);
  float e = position.x * 2.0 - 1.0;
  vec4 c = mix(ca, cb, position.x);
  vec2 off = (nrm * position.y * hw + dir * e * hw) / (uRes * 0.5);
  gl_Position = vec4(c.xy + off * c.w, c.z, c.w);
  vDepth = -mix(va.z, vb.z, position.x);
  vAcross = position.y;
  vT = mix(aT.x, aT.y, position.x);
  vHw = hw;
}`;

const LINE_FRAG = /* glsl */ `
uniform vec3 uBg, uInk;
uniform float uFogNear, uFogFar, uAlpha, uDraw, uFade;
varying float vDepth, vAcross, vT, vHw;
void main() {
  if (vT > uDraw) discard;
  float a = clamp((1.0 - abs(vAcross)) * vHw, 0.0, 1.0);
  float f = smoothstep(uFogNear, uFogFar, vDepth);
  vec3 c = mix(uInk, uBg, f);
  float al = a * uAlpha * (1.0 - f * 0.65) * (1.0 - uFade);
  if (al < 0.01) discard;
  gl_FragColor = vec4(c, al);
}`;

export class Ink {
  readonly u = {
    uBg: { value: new THREE.Color("#f1ede2") },
    uLit: { value: new THREE.Color("#f1ede2") },
    uShade: { value: new THREE.Color("#0d0d0d") },
    uInk: { value: new THREE.Color("#0d0d0d") },
    uLight: { value: new THREE.Vector3(0.3, 0.8, 0.52).normalize() },
    uDeep: { value: new THREE.Color("#0d0d0d") },   // the dark colour of the page (used where something falls into the void)
    uFogNear: { value: 10 },
    uFogFar: { value: 90 },
    uRes: { value: new THREE.Vector2(1, 1) },
    uPx: { value: 1 },
    uTime: { value: 0 },
  };
  private mats: THREE.ShaderMaterial[] = [];

  setLook(l: Look, fogNear: number, fogFar: number) {
    this.u.uBg.value.copy(l.bg);
    this.u.uLit.value.copy(l.lit);
    this.u.uShade.value.copy(l.shade);
    this.u.uInk.value.copy(l.ink);
    this.u.uFogNear.value = fogNear;
    this.u.uFogFar.value = fogFar;
  }

  setSize(w: number, h: number, px: number) {
    this.u.uRes.value.set(w, h);
    this.u.uPx.value = px;
  }

  private track(m: THREE.ShaderMaterial) { this.mats.push(m); return m; }

  /* a lit surface (gears, rings, a mug ...) */
  solid(opts: { fade?: number; polygonOffset?: boolean } = {}) {
    return this.track(new THREE.ShaderMaterial({
      vertexShader: SOLID_VERT,
      fragmentShader: SOLID_FRAG,
      uniforms: { ...this.u, uFade: { value: opts.fade ?? 0 } },
      side: THREE.DoubleSide,
      polygonOffset: opts.polygonOffset ?? true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    }));
  }

  /* instanced cubes: the caller supplies the vertex shader (where each cube goes) and its own uniforms. The vertex shader must write
     vN (world normal), vLocal (the cube's own position, -0.5..0.5), vDepth and vTone, and may add more varyings of its own. */
  boxes(vertex: string, fragBody: string, uniforms: Record<string, THREE.IUniform>, edgePx = 1) {
    return this.track(new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: `
${FRAG_COMMON}
uniform float uEdge, uFade;
varying vec3 vN, vLocal;
varying float vDepth, vTone;
${fragBody}`,
      uniforms: { ...this.u, uEdge: { value: edgePx }, uFade: { value: 0 }, ...uniforms },
      side: THREE.FrontSide,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    }));
  }

  /* hairlines. `width` is in CSS pixels. */
  lines(opts: { width?: number; alpha?: number; draw?: number } = {}) {
    return this.track(new THREE.ShaderMaterial({
      vertexShader: LINE_VERT,
      fragmentShader: LINE_FRAG,
      uniforms: {
        ...this.u,
        uWidth: { value: opts.width ?? 1.25 },
        uAlpha: { value: opts.alpha ?? 1 },
        uDraw: { value: opts.draw ?? 1 },
        uFade: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }));
  }

  dispose() { for (const m of this.mats) m.dispose(); this.mats = []; }
}

/* ─── line geometry ─────────────────────────────────────────────── */

let quad: THREE.BufferGeometry | null = null;
const quadGeo = () => {
  if (quad) return quad;
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 0, 1, 0, 1, 1, 0]), 3));
  g.setIndex([0, 1, 2, 2, 1, 3]);
  quad = g;
  return g;
};

/* segs: ax ay az bx by bz, repeated. t (optional): for every segment the start and end of its path position 0..1, used by uDraw. */
export function fatLines(segs: Float32Array, material: THREE.ShaderMaterial, t?: Float32Array): THREE.Mesh {
  const n = segs.length / 6;
  const g = new THREE.InstancedBufferGeometry();
  g.index = quadGeo().index;
  g.setAttribute("position", quadGeo().getAttribute("position"));
  const ib = new THREE.InstancedInterleavedBuffer(segs, 6, 1);
  g.setAttribute("aA", new THREE.InterleavedBufferAttribute(ib, 3, 0));
  g.setAttribute("aB", new THREE.InterleavedBufferAttribute(ib, 3, 3));
  const tt = t ?? new Float32Array(n * 2).fill(0);
  g.setAttribute("aT", new THREE.InstancedBufferAttribute(tt, 2));
  g.instanceCount = n;
  const m = new THREE.Mesh(g, material);
  m.frustumCulled = false;
  m.renderOrder = 10;
  return m;
}

/* the sharp edges of a geometry as line segments */
export function edgeSegs(geo: THREE.BufferGeometry, angle = 28): Float32Array {
  const e = new THREE.EdgesGeometry(geo, angle);
  const a = e.getAttribute("position").array as Float32Array;
  const out = new Float32Array(a); // copy: EdgesGeometry is thrown away
  e.dispose();
  return out;
}

export function mergeSegs(parts: Float32Array[]): Float32Array {
  let n = 0;
  for (const p of parts) n += p.length;
  const out = new Float32Array(n);
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

/* a circle (or an arc) in the XY plane as segments */
export function circleSegs(r: number, n: number, z = 0, a0 = 0, a1 = Math.PI * 2): Float32Array {
  const out = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) {
    const t0 = a0 + ((a1 - a0) * i) / n, t1 = a0 + ((a1 - a0) * (i + 1)) / n;
    out.set([Math.cos(t0) * r, Math.sin(t0) * r, z, Math.cos(t1) * r, Math.sin(t1) * r, z], i * 6);
  }
  return out;
}

/* a polyline as segments (pts: x y z, ...) */
export function polySegs(pts: ArrayLike<number>, closed = false): Float32Array {
  const n = pts.length / 3 - (closed ? 0 : 1);
  const out = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) {
    const a = i * 3, b = ((i + 1) % (pts.length / 3)) * 3;
    out.set([pts[a], pts[a + 1], pts[a + 2], pts[b], pts[b + 1], pts[b + 2]], i * 6);
  }
  return out;
}

/* apply a matrix to segment endpoints */
export function transformSegs(segs: Float32Array, m: THREE.Matrix4): Float32Array {
  const out = new Float32Array(segs.length);
  const v = new THREE.Vector3();
  for (let i = 0; i < segs.length; i += 3) {
    v.set(segs[i], segs[i + 1], segs[i + 2]).applyMatrix4(m);
    out[i] = v.x; out[i + 1] = v.y; out[i + 2] = v.z;
  }
  return out;
}

/* a deterministic random number generator, so the world looks the same on every visit and in every test */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);
export const smooth = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
