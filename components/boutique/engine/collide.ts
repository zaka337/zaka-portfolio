import { DOOR_BOX, FURNITURE, PLAZA, POSTS, RADIUS, WALLS } from "./layout";
import type { Box } from "./types";

/* Walking: a circle (the player's body) pushed out of boxes and posts, so you slide along a wall instead of stopping dead against it. */

const pushBox = (p: { x: number; z: number }, r: number, b: Box): boolean => {
  const cx = Math.max(b.x0, Math.min(p.x, b.x1)), cz = Math.max(b.z0, Math.min(p.z, b.z1));
  let dx = p.x - cx, dz = p.z - cz;
  const d2 = dx * dx + dz * dz;
  if (d2 >= r * r) return false;
  if (d2 > 1e-9) {
    const d = Math.sqrt(d2), k = (r - d) / d;
    p.x += dx * k; p.z += dz * k;
  } else {                                   // the centre is inside the box: leave by the nearest side
    dx = Math.min(p.x - b.x0, b.x1 - p.x); dz = Math.min(p.z - b.z0, b.z1 - p.z);
    if (dx < dz) p.x += (p.x - b.x0 < b.x1 - p.x ? -(dx + r) : dx + r);
    else p.z += (p.z - b.z0 < b.z1 - p.z ? -(dz + r) : dz + r);
  }
  return true;
};

/** Moves the point out of anything solid. `doorOpen` is 0 (shut) to 1 (open); the doors only let you through when they are almost fully open. */
export function resolve(p: { x: number; z: number }, doorOpen: number, r = RADIUS) {
  for (let it = 0; it < 4; it++) {
    let hit = false;
    for (const b of WALLS) hit = pushBox(p, r, b) || hit;
    for (const b of FURNITURE) hit = pushBox(p, r, b) || hit;
    if (doorOpen < 0.8) hit = pushBox(p, r, DOOR_BOX) || hit;
    for (const c of POSTS) {
      const dx = p.x - c.x, dz = p.z - c.z, rr = c.r + r, d2 = dx * dx + dz * dz;
      if (d2 < rr * rr) {
        const d = Math.sqrt(d2) || 1e-4, k = (rr - d) / d;
        p.x += dx * k; p.z += dz * k; hit = true;
      }
    }
    // the edge of the plaza (the street beyond is not part of the demo)
    if (p.x < PLAZA.x0 + r) { p.x = PLAZA.x0 + r; hit = true; }
    if (p.x > PLAZA.x1 - r) { p.x = PLAZA.x1 - r; hit = true; }
    if (p.z > PLAZA.z1 - r) { p.z = PLAZA.z1 - r; hit = true; }
    if (!hit) break;
  }
}
