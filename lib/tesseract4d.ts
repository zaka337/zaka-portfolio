/* The maths of a tesseract (a four-dimensional cube), for the Tesseract prototype (components/tesseract).

   A tesseract has 16 corners (every combination of -1 / +1 in four coordinates x, y, z, w), 32 edges, 24 square faces and 8 cubic
   "cells": the cube where x = +1, the cube where x = -1, and the same for y, z and w. Turned in four dimensions and seen in
   perspective from +w, the cell nearest the viewer is the big outer cube and the farthest is the small inner one; a 4D turn
   carries every cell through the others and inside out. Nothing here draws anything: it is plain numbers (4x4 matrices, row-major). */

export type V4 = [number, number, number, number];
export type M4 = Float64Array;

export const identity = (): M4 => { const m = new Float64Array(16); for (let i = 0; i < 4; i++) m[i * 5] = 1; return m; };

export function mul(a: M4, b: M4): M4 {
  const o = new Float64Array(16);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[i * 4 + k] * b[k * 4 + j]; o[i * 4 + j] = s; }
  return o;
}
export function mulV(m: M4, v: V4): V4 {
  return [0, 1, 2, 3].map((i) => m[i * 4] * v[0] + m[i * 4 + 1] * v[1] + m[i * 4 + 2] * v[2] + m[i * 4 + 3] * v[3]) as V4;
}
export const dot4 = (a: V4, b: V4) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
export const norm4 = (a: V4): V4 => { const l = Math.hypot(a[0], a[1], a[2], a[3]) || 1; return [a[0] / l, a[1] / l, a[2] / l, a[3] / l]; };

/** The turn by `theta` in the plane spanned by the two orthonormal vectors u and v: it carries u towards v */
export function rotationInPlane(u: V4, v: V4, theta: number): M4 {
  const c = Math.cos(theta) - 1, s = Math.sin(theta), m = identity();
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) m[i * 4 + j] += c * (u[i] * u[j] + v[i] * v[j]) + s * (v[i] * u[j] - u[i] * v[j]);
  return m;
}
const E: V4[] = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
/** Turn axis i towards axis j (i, j in 0..3 = x, y, z, w). Planes that include w are the "real" 4D turns. */
export const planeRotation = (i: number, j: number, theta: number): M4 => rotationInPlane(E[i], E[j], theta);

/** Many small turns add up rounding errors: make the columns exactly perpendicular and of length one again */
export function orthonormalize(m: M4): M4 {
  const cols: V4[] = [0, 1, 2, 3].map((j) => [m[j], m[4 + j], m[8 + j], m[12 + j]] as V4);
  const out: V4[] = [];
  for (const c of cols) {
    let v: V4 = [...c];
    for (const o of out) { const d = dot4(v, o); v = [v[0] - d * o[0], v[1] - d * o[1], v[2] - d * o[2], v[3] - d * o[3]]; }
    out.push(norm4(v));
  }
  const r = new Float64Array(16);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) r[i * 4 + j] = out[j][i];
  return r;
}

/* ---- the shape ---- */
export const VERTS: V4[] = Array.from({ length: 16 }, (_, n) => [n & 1 ? 1 : -1, n & 2 ? 1 : -1, n & 4 ? 1 : -1, n & 8 ? 1 : -1] as V4);
/** two corners are joined when they differ in exactly one coordinate */
export const EDGES: Array<[number, number]> = (() => {
  const out: Array<[number, number]> = [];
  for (let a = 0; a < 16; a++) for (let b = a + 1; b < 16; b++) { const d = a ^ b; if (d === 1 || d === 2 || d === 4 || d === 8) out.push([a, b]); }
  return out;
})();

export interface Cell {
  axis: number;      // which coordinate is fixed (0..3)
  sign: 1 | -1;      // at +1 or -1
  verts: number[];   // its 8 corners
  faces: number[][]; // its 6 square faces, each four corners in order
  center: V4;        // the middle of the cell: sign * the axis' unit vector
}
/** In this order: the near cell (w +), the far cell (w -), then x +, x -, y +, y -, z +, z - */
const ORDER: Array<[number, 1 | -1]> = [[3, 1], [3, -1], [0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]];
export const CELLS: Cell[] = ORDER.map(([axis, sign]) => {
  const bit = (k: number, on: number) => (on ? 1 << k : 0);
  const others = [0, 1, 2, 3].filter((k) => k !== axis);
  const base = bit(axis, sign > 0 ? 1 : 0);
  const verts: number[] = [];
  for (let n = 0; n < 8; n++) verts.push(base | bit(others[0], n & 1) | bit(others[1], n & 2) | bit(others[2], n & 4));
  const faces: number[][] = [];
  for (const fixed of others) for (const t of [0, 1]) {
    const [r1, r2] = others.filter((k) => k !== fixed);
    faces.push([[0, 0], [1, 0], [1, 1], [0, 1]].map(([p, q]) => base | bit(fixed, t) | bit(r1, p) | bit(r2, q)));
  }
  const center: V4 = [0, 0, 0, 0]; center[axis] = sign;
  return { axis, sign, verts, faces, center };
});

/** Perspective from +w at distance d: a point near the viewer (w close to d) is drawn big. Returns [x, y, z, scale]. */
export function project(p: V4, d: number): [number, number, number, number] {
  const s = d / (d - p[3]);
  return [p[0] * s, p[1] * s, p[2] * s, s];
}
