import * as THREE from "three";

/* The outline of a gear, and the sharp edges of the extruded gear worked out from that outline. This file imports nothing but three, so
   scripts/check-gear-edges.mjs can load it in plain Node and compare the edges with THREE.EdgesGeometry.

   Why it is written like this: a gear used to be built from arcs (three.js turns every arc into 20 points) and its edges were found by
   THREE.EdgesGeometry walking every triangle. For the biggest gear that was about 850 points and 25-30 ms for the edges alone, a step
   long enough to drop two frames for a visitor who was scrolling while the worlds were being built. Now the outline is a polyline with
   only as many points as the eye can see (about 350 points) and the edges come straight from it (about 1 ms). */

export const MODULE = 0.9;
export const pitchRadius = (teeth: number) => (teeth * MODULE) / 2;

/** the outline is made of straight pieces only, so this does nothing to the shape; ExtrudeGeometry and extractPoints are both told it */
export const CURVE_SEGMENTS = 10;
const ROOT_CHORDS = 3;   // the root between two teeth is a few degrees of a big circle: three chords are off by about a thousandth of a unit
const WINDOW_SEGS = 16;  // a spoke window is an arc of about 54 degrees: a point every 3.4 degrees (the arc is 8 units from the middle, so off by 0.004)
const BORE_SEGS = 20;

/** the points of an arc, both ends included, as a list of [x, y] */
function arc(r: number, a0: number, a1: number, n: number): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    out.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return out;
}

const polygon = (pts: [number, number][]): THREE.Path => {
  const p = new THREE.Path();
  pts.forEach(([x, y], i) => (i === 0 ? p.moveTo(x, y) : p.lineTo(x, y)));
  p.closePath();
  return p;
};

export function shapeOf(teeth: number, spokes: number): THREE.Shape {
  const Rp = pitchRadius(teeth), m = MODULE;
  const tip = Rp + 0.7 * m, root = Rp - 0.87 * m;
  const step = (Math.PI * 2) / teeth;
  const prof: [number, number][] = [[0.15, root], [0.30, tip], [0.60, tip], [0.75, root]];
  const sh = new THREE.Shape();
  for (let i = 0; i < teeth; i++) {
    prof.forEach(([f, r], j) => {
      const a = (i + f) * step;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0 && j === 0) sh.moveTo(x, y); else sh.lineTo(x, y);
    });
    // the root between two teeth runs from 0.75 of this step to 0.15 of the next; the next tooth's first point is its far end
    for (let k = 1; k < ROOT_CHORDS; k++) {
      const a = (i + 0.75 + (0.4 * k) / ROOT_CHORDS) * step;
      sh.lineTo(Math.cos(a) * root, Math.sin(a) * root);
    }
  }
  sh.closePath();

  const hub = Math.max(0.9, root * 0.2), rim = root - Math.max(0.9, root * 0.14), bore = hub * 0.42;
  sh.holes.push(polygon(arc(bore, 0, Math.PI * 2, BORE_SEGS).slice(0, -1)));
  if (rim - hub > 1.6) {
    for (let k = 0; k < spokes; k++) {
      const a0 = (k / spokes) * Math.PI * 2 + 0.16, a1 = ((k + 1) / spokes) * Math.PI * 2 - 0.16;
      sh.holes.push(polygon([...arc(rim, a0, a1, WINDOW_SEGS), ...arc(hub + 0.5, a1, a0, WINDOW_SEGS)]));
    }
  }
  return sh;
}

/* The sharp edges of the gear that ExtrudeGeometry makes from `shape` (depth `thickness`, centred on z = 0), as line segments (a, b, a, b,
   ... with x y z each): the outline of the front face and of the back face, and a straight line between them at every corner of the
   outline that turns by `angle` degrees or more. That is what THREE.EdgesGeometry finds on that solid (two neighbouring faces whose
   normals are at least `angle` apart: a side wall against the face is 90 degrees; two walls are as far apart as the outline turns;
   the triangles of one face lie flat). */
export function gearEdges(shape: THREE.Shape, thickness: number, angle = 38): Float32Array {
  const { shape: outer, holes } = shape.extractPoints(CURVE_SEGMENTS);
  const z0 = -thickness / 2, z1 = thickness / 2;
  const limit = Math.cos(THREE.MathUtils.degToRad(angle));
  const out: number[] = [];

  const ring = (raw: THREE.Vector2[]) => {
    // a closed outline repeats its first point at the end, and ExtrudeGeometry drops that point: so do the same (and any point that sits on the one before)
    const p: THREE.Vector2[] = [];
    for (const v of raw) if (!p.length || p[p.length - 1].distanceToSquared(v) > 1e-12) p.push(v);
    while (p.length > 1 && p[p.length - 1].distanceToSquared(p[0]) <= 1e-12) p.pop();
    const n = p.length;
    if (n < 3) return;
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[(i + 1) % n], c = p[(i + 2) % n];
      out.push(a.x, a.y, z0, b.x, b.y, z0, a.x, a.y, z1, b.x, b.y, z1);
      // the walls on the two sides of the corner at b: their normals are the directions a>b and b>c turned a quarter, so the angle between them is the angle between the directions
      const d1x = b.x - a.x, d1y = b.y - a.y, d2x = c.x - b.x, d2y = c.y - b.y;
      const cos = (d1x * d2x + d1y * d2y) / (Math.hypot(d1x, d1y) * Math.hypot(d2x, d2y));
      if (cos <= limit) out.push(b.x, b.y, z0, b.x, b.y, z1);
    }
  };
  ring(outer);
  for (const h of holes) ring(h);
  return new Float32Array(out);
}
