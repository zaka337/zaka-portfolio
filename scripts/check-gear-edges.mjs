// Checks the gears of the 3D About page (components/about3d/gearShape.ts):
//   1. gearEdges() finds exactly the edges THREE.EdgesGeometry finds on the extruded gear (it is only a faster way to the same lines)
//   2. the outline, now made of straight pieces, is within a hair of the arcs it replaced (so the gears look as they did)
//   3. how much cheaper it is (plain Node, so only a rough guide to what the browser does)
// Run: node --no-warnings --experimental-strip-types scripts/check-gear-edges.mjs   (Node 22.6 or newer; the flag is not needed from 22.18)
import * as THREE from "three";
import { CURVE_SEGMENTS, MODULE, gearEdges, pitchRadius, shapeOf } from "../components/about3d/gearShape.ts";

let failed = 0;
const bad = (msg) => { failed++; console.log("FAIL " + msg); };

/* the outline as it was before: every curve is an arc, which three.js turns into 20 points (here kept only to compare with) */
function oldShapeOf(teeth, spokes) {
  const Rp = pitchRadius(teeth), m = MODULE;
  const tip = Rp + 0.7 * m, root = Rp - 0.87 * m;
  const step = (Math.PI * 2) / teeth;
  const prof = [[0.15, root], [0.30, tip], [0.60, tip], [0.75, root]];
  const sh = new THREE.Shape();
  for (let i = 0; i < teeth; i++) {
    prof.forEach(([f, r], j) => {
      const a = (i + f) * step;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0 && j === 0) sh.moveTo(x, y); else sh.lineTo(x, y);
    });
    sh.absarc(0, 0, root, (i + 0.75) * step, (i + 1.15) * step, false);
  }
  sh.closePath();
  const hub = Math.max(0.9, root * 0.2), rim = root - Math.max(0.9, root * 0.14), bore = hub * 0.42;
  const bp = new THREE.Path();
  bp.absarc(0, 0, bore, 0, Math.PI * 2, true);
  sh.holes.push(bp);
  if (rim - hub > 1.6) {
    for (let k = 0; k < spokes; k++) {
      const a0 = (k / spokes) * Math.PI * 2 + 0.16, a1 = ((k + 1) / spokes) * Math.PI * 2 - 0.16;
      const w = new THREE.Path();
      w.absarc(0, 0, rim, a0, a1, false);
      w.absarc(0, 0, hub + 0.5, a1, a0, true);
      w.closePath();
      sh.holes.push(w);
    }
  }
  return sh;
}

const key = (v) => Math.round(v * 1e4);
/** a set of segments, each written the same way whichever end comes first */
function segSet(a) {
  const s = new Map();
  for (let i = 0; i < a.length; i += 6) {
    const p = `${key(a[i])},${key(a[i + 1])},${key(a[i + 2])}`, q = `${key(a[i + 3])},${key(a[i + 4])},${key(a[i + 5])}`;
    const k = p < q ? `${p}|${q}` : `${q}|${p}`;
    s.set(k, (s.get(k) || 0) + 1);
  }
  return s;
}

function distToSegs(px, py, segs) {
  let best = Infinity;
  for (const [ax, ay, bx, by] of segs) {
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
    const d = Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
    if (d < best) best = d;
  }
  return best;
}
function outlineOf(shape) {
  const { shape: o, holes } = shape.extractPoints(CURVE_SEGMENTS);
  const pts = [], segs = [];
  for (const ring of [o, ...holes]) for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    pts.push([a.x, a.y]); segs.push([a.x, a.y, b.x, b.y]);
  }
  return { pts, segs };
}

// the six gears of the story chapter (teeth, thickness, spokes as story.ts gives them) and a spread of others
const used = [[26, 2.4, 5], [17, 2.4, 5], [11, 2.4, 3], [14, 2.0, 4], [22, 2.0, 5], [13, 2.0, 4]];
const extra = [];
for (let t = 8; t <= 40; t += 4) extra.push([t, 2.2, t > 16 ? 5 : t > 12 ? 4 : 3]);

let worstDev = 0;
const timeOf = (f, n = 5) => { f(); const t0 = performance.now(); for (let i = 0; i < n; i++) f(); return (performance.now() - t0) / n; };
let oldTotal = 0, newTotal = 0;
console.log("teeth  old points -> new points   old edges / new edges   same?   outline off by at most   ms old (extrude + edges) -> ms new");
for (const [teeth, thick, spokes] of [...used, ...extra]) {
  const isUsed = used.some((u) => u[0] === teeth && u[1] === thick);
  const nu = shapeOf(teeth, spokes), od = oldShapeOf(teeth, spokes);

  // 1. same edges as EdgesGeometry, on the very same solid
  const geo = new THREE.ExtrudeGeometry(nu, { depth: thick, bevelEnabled: false, curveSegments: CURVE_SEGMENTS });
  geo.translate(0, 0, -thick / 2);
  const ref = new THREE.EdgesGeometry(geo, 38).getAttribute("position").array;
  const mine = gearEdges(nu, thick, 38);
  const A = segSet(ref), B = segSet(mine);
  let only = 0;
  for (const k of A.keys()) if (!B.has(k)) only++;
  let extraSegs = 0;
  for (const k of B.keys()) if (!A.has(k)) extraSegs++;
  const same = only === 0 && extraSegs === 0 && A.size === B.size;
  if (!same) bad(`${teeth} teeth: EdgesGeometry finds ${A.size} edges, gearEdges ${B.size} (${only} only in EdgesGeometry, ${extraSegs} only in gearEdges)`);

  // 2. the outline is within a hair of the old one (both ways)
  const o1 = outlineOf(nu), o2 = outlineOf(od);
  let dev = 0;
  for (const [x, y] of o1.pts) dev = Math.max(dev, distToSegs(x, y, o2.segs));
  for (const [x, y] of o2.pts) dev = Math.max(dev, distToSegs(x, y, o1.segs));
  worstDev = Math.max(worstDev, dev);
  if (dev > 0.008) bad(`${teeth} teeth: the outline is ${dev.toFixed(4)} units off the old one`); // (a gear is about 20 units across: 0.008 is under a pixel at the closest the camera comes)

  // 3. cost
  const msOld = timeOf(() => { const g = new THREE.ExtrudeGeometry(od, { depth: thick, bevelEnabled: false, curveSegments: 10 }); new THREE.EdgesGeometry(g, 38); });
  const msNew = timeOf(() => { new THREE.ExtrudeGeometry(nu, { depth: thick, bevelEnabled: false, curveSegments: CURVE_SEGMENTS }); gearEdges(nu, thick, 38); });
  if (isUsed) { oldTotal += msOld; newTotal += msNew; }
  console.log(`${String(teeth).padStart(5)}  ${String(o2.pts.length).padStart(10)} -> ${String(o1.pts.length).padStart(10)}   ${String(A.size).padStart(6)} / ${String(B.size).padEnd(6)}   ${same ? "yes " : "NO  "}   ${dev.toFixed(4).padStart(10)} units${isUsed ? "" : " (extra)"}   ${msOld.toFixed(1).padStart(6)} -> ${msNew.toFixed(1)}`);
  geo.dispose();
}
console.log(`\nthe six gears of the story chapter together: ${oldTotal.toFixed(1)} ms before, ${newTotal.toFixed(1)} ms now (plain Node: the browser is slower, the ratio is the point)`);
console.log(`worst difference between the new outline and the arcs it replaced: ${worstDev.toFixed(4)} units (a gear is 20 units across; on a 730 px screen that is a fraction of a pixel)`);
console.log(failed ? `\n${failed} problem(s)` : "\nAll checks passed.");
process.exit(failed ? 1 : 0);
