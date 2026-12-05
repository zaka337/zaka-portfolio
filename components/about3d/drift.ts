import * as THREE from "three";
import { Ink } from "./ink";

/* Cubes that drift, turn and bob in the air: one instanced mesh, the same ink shading and cube edges as the voxels. They are what makes
   flying through a scene feel like flying: something near the camera to slide past. Placements are chosen by the zone (x, y, z, size). */

const VERT = /* glsl */ `
attribute vec4 aPS;     // xyz: centre, w: size
attribute vec4 aSpin;   // xyz: axis, w: turns per second
attribute float aSeed;
uniform float uTime, uStill;
varying vec3 vN, vLocal;
varying float vDepth, vTone;
mat3 rotAxis(vec3 a, float t) {
  float c = cos(t), s = sin(t), k = 1.0 - c;
  return mat3(
    k * a.x * a.x + c,       k * a.x * a.y + s * a.z, k * a.x * a.z - s * a.y,
    k * a.x * a.y - s * a.z, k * a.y * a.y + c,       k * a.y * a.z + s * a.x,
    k * a.x * a.z + s * a.y, k * a.y * a.z - s * a.x, k * a.z * a.z + c);
}
void main() {
  bool still = uStill > 0.5; // a wall of cubes that stays put, in line
  mat3 R = rotAxis(normalize(aSpin.xyz), still ? 0.0 : uTime * aSpin.w + aSeed * 6.2831);
  vec3 c = aPS.xyz;
  if (!still) c.y += sin(uTime * 0.5 + aSeed * 12.0) * aPS.w * 0.35;
  // far away a cube would only be a speck of ink: it shrinks to nothing instead. So does one that flies right past the lens: close up
  // it would be a huge black slab across the words, and the camera moves fast
  float dc = distance(c, cameraPosition);
  float k = still ? 1.0 : (1.0 - smoothstep(60.0, 120.0, dc)) * smoothstep(3.0, 13.0, dc);
  vec3 wp = c + R * (position * aPS.w * k);
  vN = normalize(mat3(modelMatrix) * (R * normal));
  vLocal = position;
  vTone = 1.0;
  vec4 vp = viewMatrix * modelMatrix * vec4(wp, 1.0);
  vDepth = -vp.z;
  gl_Position = projectionMatrix * vp;
}`;

const FRAG = /* glsl */ `
void main() {
  vec3 n = normalize(vN);
  vec3 c = inkShade(max(0.3, dot(n, uLight) * 0.5 + 0.5)); // never the solid darkest band: a cube that passes close is hatched, not a black slab
  c = mix(c, uInk, cubeEdge(vLocal, uEdge) * 0.9);
  c = mix(fogMix(c, vDepth), uBg, uFade);
  gl_FragColor = vec4(c, 1.0);
}`;

export interface Drift {
  mesh: THREE.Mesh;
  dispose(): void;
}

export function makeDrift(ink: Ink, cubes: { x: number; y: number; z: number; s: number }[], seed = 3, opts: { still?: boolean } = {}): Drift {
  const n = cubes.length;
  let r = seed * 9301 + 49297;
  const rnd = () => { r = (r * 16807) % 2147483647; return r / 2147483647; };
  const ps = new Float32Array(n * 4), spin = new Float32Array(n * 4), sd = new Float32Array(n);
  const ax = new THREE.Vector3();
  cubes.forEach((c, i) => {
    ps.set([c.x, c.y, c.z, c.s], i * 4);
    ax.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5);
    if (ax.lengthSq() < 1e-4) ax.set(0, 1, 0);
    ax.normalize();
    spin.set([ax.x, ax.y, ax.z, (0.04 + rnd() * 0.1) * (rnd() < 0.5 ? -1 : 1)], i * 4);
    sd[i] = rnd();
  });
  const box = new THREE.BoxGeometry(1, 1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = box.index;
  geo.setAttribute("position", box.getAttribute("position"));
  geo.setAttribute("normal", box.getAttribute("normal"));
  geo.setAttribute("aPS", new THREE.InstancedBufferAttribute(ps, 4));
  geo.setAttribute("aSpin", new THREE.InstancedBufferAttribute(spin, 4));
  geo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(sd, 1));
  geo.instanceCount = n;
  const mat = ink.boxes(VERT, FRAG, { uStill: { value: opts.still ? 1 : 0 } }, 1.1);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, dispose() { geo.dispose(); box.dispose(); mat.dispose(); } };
}
