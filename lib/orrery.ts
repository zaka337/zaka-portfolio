/* The orrery lab (components/orrery/OrreryLab.tsx, docs/ORRERY.md): the parts that need no browser, so scripts/check-orrery.mjs can test them in Node.

   The picture is a gold armillary sphere made in Blender and rendered from a grid of camera angles (scripts/blender/orrery.py). The page does
   not turn a 3D model: it blends those pictures. Every picture has a depth map that says how far in front of the middle, or behind it, each
   part of the object is. For the angle you look from, the shader takes the nearest rendered angle, walks along each pixel's line of sight
   through that angle's depth map until it meets the object, and then reads the colour of that same spot from the four rendered angles nearest
   to where you look (leaving out any that cannot see it, because something is in front of it there) and mixes them. So the shapes move with
   real parallax and the reflections on the gold and in the glass change the way real ones do.

   The camera is the one of the Blender script: a pinhole at distance `camDist` from the middle of the object, on a sphere around it. `a` swings
   it left and right, `b` up and down (degrees). Everything below uses the same axes, so a number here is a number there. */
import { ORRERY } from "./orrery-manifest";

export const ORRERY_DIR = "/labs/orrery";
export const ORRERY_ALT =
  "A gold armillary sphere: a glass globe with a gold letter Z inside it, held in three tilted gold rings with little planets and two poles. It turns a little as you move the pointer.";

export interface OrreryManifest {
  /** the format version of this file */
  v: number;
  /** a short hash of every packed picture: it goes on the end of their addresses, so they can be cached for a year and a new render still arrives */
  rev: string;
  /** pixels along one side of every picture (they are square) */
  size: number;
  /** distance from the camera to the middle of the object, in the units of the scene */
  camDist: number;
  /** the lens in image widths: a point x across and z away lands at 0.5 + focal * x / z in the picture */
  focal: number;
  /** the depth map covers camDist +- heightR */
  heightR: number;
  /** camera angles of the columns (left/right) and of the rows (up/down), in degrees */
  cols: number[];
  rows: number[];
  /** views[row][col] is the file of that picture, relative to ORRERY_DIR */
  views: string[][];
  /** depth[row][col] is the height map of that picture: 8 bit grey, 0 = nothing there, 1..255 = far..near */
  depth: string[][];
  /** [column, row] of the middle picture */
  center: [number, number];
}

/** The address of one of the packed files. `?v=rev` changes whenever the pictures do, which is what lets next.config.ts cache them for good. */
export const assetUrl = (name: string, m: OrreryManifest = ORRERY) => `${ORRERY_DIR}/${name}?v=${m.rev}`;

/** The picture that shows before the 3D starts, and without it (no WebGL, motion switched off): the middle view. */
export const stillOf = (m: OrreryManifest = ORRERY) => assetUrl(m.views[m.center[1]][m.center[0]], m);
export const ORRERY_STILL = stillOf();

export const rad = (deg: number) => (deg * Math.PI) / 180;
export const clamp = (x: number, lo: number, hi: number) => (x < lo ? lo : x > hi ? hi : x);

// ------------------------------------------------------------------------------------------------ the cameras
export type Vec3 = [number, number, number];
const dot = (p: Vec3, q: Vec3) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
const sub = (p: Vec3, q: Vec3): Vec3 => [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
const cross = (p: Vec3, q: Vec3): Vec3 => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];

export interface Cam { c: Vec3; r: Vec3; up: Vec3; d: Vec3 }

/** The camera of scripts/blender/orrery.py (place_camera): position c, and its right, up and viewing directions. a, b in degrees. */
export function camera(aDeg: number, bDeg: number, camDist: number): Cam {
  const a = rad(aDeg), b = rad(bDeg);
  const c: Vec3 = [camDist * Math.sin(a) * Math.cos(b), -camDist * Math.cos(a) * Math.cos(b), camDist * Math.sin(b)];
  const d: Vec3 = [-c[0] / camDist, -c[1] / camDist, -c[2] / camDist];
  const r: Vec3 = [Math.cos(a), Math.sin(a), 0];
  return { c, r, up: cross(r, d), d };
}

/** The direction of the line of sight through the picture point (u, vUp), both 0..1 and vUp counted upwards. It is scaled so that the point at
    depth z along the camera's axis is c + z * dir. */
export function rayDir(cam: Cam, focal: number, u: number, vUp: number): Vec3 {
  const su = (u - 0.5) / focal, sv = (vUp - 0.5) / focal;
  return [cam.d[0] + su * cam.r[0] + sv * cam.up[0], cam.d[1] + su * cam.r[1] + sv * cam.up[1], cam.d[2] + su * cam.r[2] + sv * cam.up[2]];
}

/** What the shader needs to follow a line of sight of the target camera into another view: the point at depth z of that line is, in the other
    camera's own coordinates, q0 + z * (r . dir, up . dir, d . dir). */
export interface Rel { q0: Vec3; r: Vec3; up: Vec3; d: Vec3 }
export function relative(target: Cam, view: Cam): Rel {
  const rel = sub(target.c, view.c);
  return { q0: [dot(rel, view.r), dot(rel, view.up), dot(rel, view.d)], r: view.r, up: view.up, d: view.d };
}

/** Where the point at depth z of the target's line of sight `dir` lands in the other view: [u, v counted downwards (like a texture), depth there]. */
export function project(rel: Rel, dir: Vec3, focal: number, z: number): Vec3 {
  const qx = rel.q0[0] + z * dot(rel.r, dir), qy = rel.q0[1] + z * dot(rel.up, dir), qz = rel.q0[2] + z * dot(rel.d, dir);
  return [0.5 + (focal * qx) / qz, 0.5 - (focal * qy) / qz, qz];
}

/** The depth stored in the depth map (a byte) as a distance along the camera's axis; Infinity for "nothing there". */
export const decodeDepth = (byte: number, camDist: number, heightR: number) => (byte === 0 ? Infinity : camDist + heightR - ((byte - 1) / 254) * 2 * heightR);

// ------------------------------------------------------------------------------------------------ which pictures to mix
/** The two nearest entries of `angles` around `x` (the list may be in any order) and how far x is from the first to the second (0..1). Outside the
    list it sticks to the end. */
export function bracket(angles: number[], x: number): { lo: number; hi: number; t: number } {
  const order = angles.map((_, i) => i).sort((p, q) => angles[p] - angles[q]);
  const first = order[0], last = order[order.length - 1];
  if (order.length === 1 || x <= angles[first]) return { lo: first, hi: first, t: 0 };
  if (x >= angles[last]) return { lo: last, hi: last, t: 0 };
  for (let n = 0; n < order.length - 1; n++) {
    const a = angles[order[n]], b = angles[order[n + 1]];
    if (x >= a && x <= b) return { lo: order[n], hi: order[n + 1], t: b === a ? 0 : (x - a) / (b - a) };
  }
  return { lo: last, hi: last, t: 0 };
}

export interface Neighbour {
  /** which layer of the picture array this is (row * number of columns + column) */
  layer: number;
  /** the camera angle this picture was rendered from, in degrees */
  a: number;
  b: number;
  /** how much of it goes into the mix (the four add up to 1) */
  w: number;
}

/** The four pictures to mix for a camera at (az, el) degrees, out of the ones that are loaded. `colsLoaded` / `rowsLoaded` are the column and row
    numbers that have all been loaded (the page loads the middle one, then the rest of the middle row, then the other rows, so the loaded part
    is always a complete little grid). Always four entries; unused ones have weight 0. */
export function pick(m: Pick<OrreryManifest, "cols" | "rows">, az: number, el: number, colsLoaded: number[], rowsLoaded: number[]): Neighbour[] {
  const cAng = colsLoaded.map((c) => m.cols[c]), rAng = rowsLoaded.map((r) => m.rows[r]);
  const bc = bracket(cAng, az), br = bracket(rAng, el);
  const merged: Neighbour[] = [];
  for (const [rs, wr] of [[br.lo, 1 - br.t], [br.hi, br.t]] as const) {
    for (const [cs, wc] of [[bc.lo, 1 - bc.t], [bc.hi, bc.t]] as const) {
      const c = colsLoaded[cs], r = rowsLoaded[rs], w = wr * wc;
      const layer = r * m.cols.length + c;
      const same = merged.find((q) => q.layer === layer); // the two ends of an axis can be the same picture: add the weights up
      if (same) same.w += w; else merged.push({ layer, a: m.cols[c], b: m.rows[r], w });
    }
  }
  while (merged.length < 4) merged.push({ layer: merged[0].layer, a: merged[0].a, b: merged[0].b, w: 0 });
  return merged;
}

/** Which picture's depth map to walk through: the one with the most weight, but the one used a moment ago stays unless another has clearly more,
    so the choice does not flip back and forth where two are about equally near. `current` is a layer number or -1. */
export function chooseReference(neigh: Neighbour[], current: number, margin = 0.1): number {
  let best = neigh[0];
  for (const n of neigh) if (n.w > best.w) best = n;
  const cur = neigh.find((n) => n.layer === current && n.w > 0);
  return cur && cur.w >= best.w - margin ? cur.layer : best.layer;
}

// ------------------------------------------------------------------------------------------------ motion
/** Exponential smoothing that does not depend on the frame rate: after `tau` seconds it has covered 63 % of the way to the target. */
export const damp = (cur: number, target: number, dt: number, tau: number) => cur + (target - cur) * (1 - Math.exp(-dt / tau));

/** Where the camera goes for a pointer at (nx, ny), each from -1 (left / top of the screen) to 1 (right / bottom): the object turns its face
    towards the pointer, so the camera goes the other way round it. Degrees. */
export function pointerToAngle(nx: number, ny: number, ax: number, ay: number): [number, number] {
  return [-clamp(nx, -1, 1) * ax, clamp(ny, -1, 1) * ay];
}

/** The slow drift when nobody is touching it, so it never looks like a still picture. Degrees. */
export function idleAngle(t: number, ax: number, ay: number): [number, number] {
  return [ax * 0.62 * Math.sin(t * 0.52), ay * 0.55 * Math.sin(t * 0.37 + 1.3)];
}

/** The show-off at the start: u from 0 to 1 sweeps across the whole range and comes back to the middle, easing in and out. Degrees. */
export function sweepAngle(u: number, ax: number, ay: number): [number, number] {
  const env = Math.sin(Math.PI * clamp(u, 0, 1)); // 0 -> 1 -> 0
  return [ax * 0.96 * env * Math.sin(u * Math.PI * 2.5), ay * 0.8 * env * Math.sin(u * Math.PI * 3 + 0.9)];
}

/** The order the pictures are loaded in: the middle one first (it is what shows), then the rest of the middle row, then the other rows, each row
    only counting once all its pictures are there. Entries are [col, row]. */
export function loadOrder(m: Pick<OrreryManifest, "cols" | "rows" | "center">, middleRowOnly: boolean): Array<[number, number]> {
  const [cc, cr] = m.center;
  const byDistance = (a: number, b: number) => Math.abs(a - cc) - Math.abs(b - cc) || a - b;
  const colsOrdered = m.cols.map((_, i) => i).sort(byDistance);
  const out: Array<[number, number]> = colsOrdered.map((c) => [c, cr]);
  if (middleRowOnly) return out;
  const otherRows = m.rows.map((_, i) => i).filter((r) => r !== cr).sort((a, b) => Math.abs(a - cr) - Math.abs(b - cr) || a - b);
  for (const r of otherRows) for (const c of colsOrdered) out.push([c, r]);
  return out;
}

export { ORRERY };
