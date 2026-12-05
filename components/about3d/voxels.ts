import * as THREE from "three";
import { Ink } from "./ink";

/* Text made of cubes. A tiny 5 x 7 pixel font (digits and a few signs) becomes one instanced mesh: every lit pixel is a cube, drawn
   with the ink shading and its own edges. The cubes grow in with `grow` (0..1, staggered per cube) and, when `near` is set, also with
   the camera's distance, so a numeral builds itself as the camera arrives. */

const GLYPHS: Record<string, string[]> = {
  "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
  "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
  "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  "3": [".###.", "#...#", "....#", "..##.", "....#", "#...#", ".###."],
  "4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
  "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
  "6": ["..##.", ".#...", "#....", "####.", "#...#", "#...#", ".###."],
  "7": ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."],
  "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
  "9": [".###.", "#...#", "#...#", ".####", "....#", "...#.", ".##.."],
  "<": ["...#.", "..#..", ".#...", "#....", ".#...", "..#..", "...#."],
  ">": [".#...", "..#..", "...#.", "....#", "...#.", "..#..", ".#..."],
  "/": ["....#", "....#", "...#.", "..#..", ".#...", "#....", "#...."],
  "v": [".....", ".....", "....#", "#..#.", ".##..", "..#..", "....."], // a check mark
  ".": [".....", ".....", ".....", ".....", ".....", ".##..", ".##.."],
  "p": [".....", ".....", "####.", "#...#", "#...#", "####.", "#...."],
  "x": [".....", ".....", "#...#", ".#.#.", "..#..", ".#.#.", "#...#"],
};

const VERT = /* glsl */ `
attribute vec3 aPos;
attribute float aSeed;
uniform float uCell, uDepth, uTime, uGrow, uNear;
uniform vec2 uRange, uClose;
uniform vec3 uCam;
varying vec3 vN, vLocal;
varying float vDepth, vTone;
void main() {
  vec3 wc = (modelMatrix * vec4(aPos, 1.0)).xyz;
  float d = distance(wc, uCam);
  float near = uNear > 0.5 ? 1.0 - smoothstep(uRange.x, uRange.y, d + aSeed * (uRange.y - uRange.x) * 0.3) : 1.0;
  float grow = clamp(uGrow * 1.7 - aSeed * 0.7, 0.0, 1.0);
  // a cube the rider flies past gets smaller and is gone before it reaches the lens (else it is a slab across the words); off when uClose.y <= uClose.x
  float close = uClose.y > uClose.x ? smoothstep(uClose.x, uClose.y, d + aSeed * (uClose.y - uClose.x) * 0.3) : 1.0;
  float s = smoothstep(0.3, 1.0, near) * smoothstep(0.0, 1.0, grow) * close; // below a third grown a cube would only be a speck: it does not draw
  vec3 p = aPos;
  p.z += sin(uTime * 0.8 + aSeed * 6.283) * 0.08 * uCell;
  vec3 wpos = p + vec3(position.xy * uCell, position.z * uDepth) * s;
  vN = normal; // lit in the numeral's own frame, so a year looks the same whichever way it is turned
  vLocal = position;
  vTone = 1.0;
  vec4 vp = viewMatrix * modelMatrix * vec4(wpos, 1.0);
  vDepth = -vp.z;
  gl_Position = projectionMatrix * vp;
}`;

/* the light, in the numeral's frame: from above and a little from the right, so the front is lightly hatched, the top is bare paper,
   the left sides are cross-hatched and the underside is solid */
const FRAG = /* glsl */ `
void main() {
  vec3 n = normalize(vN);
  vec3 c = inkShade(dot(n, normalize(vec3(0.27, 0.94, 0.21))) * 0.5 + 0.5);
  c = mix(c, uInk, cubeEdge(vLocal, uEdge) * 0.9);
  c = mix(fogMix(c, vDepth), uBg, uFade);
  gl_FragColor = vec4(c, 1.0);
}`;

/* The bold look, for a numeral that is the headline of its chapter (the years of the journey). The plain look above is a light 1px
   hatching, which is fine for a small ornament but reads faint when the letters ARE the message, and half of a cube's faces (the tops,
   seen from above) are bare paper, so the lower rows of a numeral fell apart. Here every face has its own engraving and the front is
   dense, so the strokes read as solid letters and every cube has a clear outline. The numeral at hand (close) is at full strength; the
   ones further down the track are only a ghost (uFirm: the depth where a numeral is still full strength .. where it is only a ghost),
   so two numerals that overlap on the screen do not turn into one grey tangle. Hatching is laid on the screen (like inkShade), 4 px
   apart along the diagonal and 1.8 px wide, which is ~2.8 px apart and ~1.3 px thick across the line.
   Both themes lay the ink colour on the ground colour (never on the dim surface colour the other shaders use on a dark ground), so
   the strokes are always the strong colour against the ground: black on paper, or paper on black. What changes is which faces carry
   the most ink: on paper the faces in shade (the underside) are darkest, on a dark ground the faces in the light (the top) are
   brightest, so the cubes read as lit from above in both. */
const FRAG_BOLD = /* glsl */ `
uniform vec2 uFirm;
void main() {
  vec3 n = normalize(vN);
  vec2 s = gl_FragCoord.xy / uPx;
  float firm = 1.0 - smoothstep(uFirm.x, uFirm.y, vDepth);
  float body = mix(0.22, 1.0, firm);
  float lk = smoothstep(0.3, 0.6, dot(uBg, vec3(0.299, 0.587, 0.114))); // 1 on a light ground, 0 on a dark one
  float a = lineAA(s.x + s.y, 4.0, 1.8);
  float b = lineAA(s.x - s.y, 4.0, 1.8);
  float x = max(a, b);
  float ink;
  if (n.y < -0.5) ink = mix(0.0, 0.97, lk);   // the underside: solid on paper, bare (in shade) on a dark ground
  else if (n.z > 0.5) ink = x;                // the face you read: crossed
  else if (n.x < -0.5) ink = mix(b * 0.8, x, lk); // a left side
  else if (n.x > 0.5) ink = a;                // a right side: one way
  else ink = mix(0.92, b * 0.85, lk);         // the top: a light hatching on paper, solid light on a dark ground
  vec3 c = mix(uBg, uInk, ink * body);
  c = mix(c, uInk, cubeEdge(vLocal, uEdge) * mix(0.25, 0.95, firm));
  c = mix(fogMix(c, vDepth), uBg, uFade);
  gl_FragColor = vec4(c, 1.0);
}`;

export interface Voxels {
  mesh: THREE.Mesh;
  width: number;
  height: number;
  uniforms: { uGrow: THREE.IUniform<number>; uCam: THREE.IUniform<THREE.Vector3>; uNear: THREE.IUniform<number>; uRange: THREE.IUniform<THREE.Vector2>; uClose: THREE.IUniform<THREE.Vector2>; uFirm?: THREE.IUniform<THREE.Vector2> };
  dispose(): void;
}

export function makeVoxelText(ink: Ink, text: string, cell: number, opts: { depth?: number; near?: boolean; gap?: number; range?: [number, number]; rows?: number; bold?: boolean } = {}): Voxels {
  const gap = opts.gap ?? 1;
  const chars = [...text];
  const rows = Math.max(1, Math.min(opts.rows ?? 1, chars.length));
  // split the text into `rows` lines of nearly equal length ("2022" -> "20" over "22"): a block is easier to fit beside the page's words than a long strip
  const per = Math.ceil(chars.length / rows);
  const lines: string[][] = [];
  for (let i = 0; i < chars.length; i += per) lines.push(chars.slice(i, i + per));
  const lineW = lines.map((l) => l.length * 5 + (l.length - 1) * gap);
  const w = Math.max(...lineW);
  const totalRows = lines.length * 7 + (lines.length - 1);
  const pos: number[] = [], seed: number[] = [];
  let r = 7919;
  const rnd = () => { r = (r * 16807) % 2147483647; return r / 2147483647; };
  lines.forEach((line, li) => {
    const cy = ((lines.length - 1) / 2 - li) * 8;
    line.forEach((ch, gi) => {
      const gl = GLYPHS[ch] ?? GLYPHS["."];
      const ox = gi * (5 + gap);
      for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) {
        if (gl[y][x] !== "#") continue;
        pos.push((ox + x - (lineW[li] - 1) / 2) * cell, (cy + 3 - y) * cell, 0);
        seed.push(rnd());
      }
    });
  });
  const box = new THREE.BoxGeometry(1, 1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = box.index;
  geo.setAttribute("position", box.getAttribute("position"));
  geo.setAttribute("normal", box.getAttribute("normal"));
  geo.setAttribute("aPos", new THREE.InstancedBufferAttribute(new Float32Array(pos), 3));
  geo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(new Float32Array(seed), 1));
  geo.instanceCount = seed.length;
  const uni = {
    uCell: { value: cell * 0.9 }, uDepth: { value: cell * (opts.depth ?? 1.3) }, uTime: ink.u.uTime,
    uGrow: { value: 1 }, uNear: { value: opts.near ? 1 : 0 }, uCam: { value: new THREE.Vector3(0, 0, 1e4) },
    uRange: { value: new THREE.Vector2(...(opts.range ?? [34, 78])) },
    uClose: { value: new THREE.Vector2(0, 0) }, // (the distance where a cube is gone, the distance where it is full size); 0, 0 = off
    ...(opts.bold ? { uFirm: { value: new THREE.Vector2(60, 96) } } : {}),
  };
  const mat = opts.bold ? ink.boxes(VERT, FRAG_BOLD, uni, 1.9) : ink.boxes(VERT, FRAG, uni, 1.1);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return {
    mesh, width: w * cell, height: totalRows * cell,
    uniforms: uni as unknown as Voxels["uniforms"],
    dispose() { geo.dispose(); box.dispose(); mat.dispose(); },
  };
}
