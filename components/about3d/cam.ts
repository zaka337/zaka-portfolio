import type { Pose } from "./types";

/* A camera path from a few key poses: position, look-at point and field of view, joined by a Catmull-Rom spline so the camera glides
   through the keys instead of changing direction at each one. */
export type Key = [px: number, py: number, pz: number, lx: number, ly: number, lz: number, fov: number];

const cr = (p0: number, p1: number, p2: number, p3: number, t: number) =>
  0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);

export function keyPose(keys: Key[], c: number, out: Pose) {
  const n = keys.length;
  const u = Math.min(Math.max(c, 0), 1) * (n - 1);
  const i = Math.min(n - 2, Math.floor(u)), t = u - i;
  const k0 = keys[Math.max(0, i - 1)], k1 = keys[i], k2 = keys[i + 1], k3 = keys[Math.min(n - 1, i + 2)];
  const v = (j: number) => cr(k0[j], k1[j], k2[j], k3[j], t);
  out.px = v(0); out.py = v(1); out.pz = v(2);
  out.lx = v(3); out.ly = v(4); out.lz = v(5);
  out.fov = v(6);
  out.roll = 0; out.cx = 0.5; out.cy = 0.5;
}
