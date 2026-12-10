/* Tests for the orrery lab: the packed pictures and the maths of lib/orrery.ts (docs/ORRERY.md). No browser needed.
   Run: node --no-warnings --experimental-strip-types scripts/check-orrery.mjs   (Node 22.6 or newer; the flag is not needed from 22.18)

   What it checks
   1. the files on disk are the ones the manifest names: sizes, formats, a clean depth map, the colour and depth pictures lie on each other,
      the hash (rev) is the hash of what is there, and the whole set stays under its size budget
   2. the cameras: orthonormal, looking at the middle; a point seen by the target camera lands in another view exactly where a direct projection puts it
   3. which pictures get mixed: weights add up to 1, are exact on the grid, and are a true bilinear mix (their mean angle is the camera angle)
   4. the motion: the pointer turns the object towards itself, the idle drift and the opening sweep stay inside the range, the smoothing does not
      depend on the frame rate, the loading order starts with the middle picture
   (How good the picture looks between the rendered angles is measured in a real browser: docs/ORRERY.md, "How good is it".) */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { register } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// lib/orrery.ts imports "./orrery-manifest" without an extension, like the rest of the site (the bundler finds the file); Node wants the extension,
// so this teaches it to try ".ts" for a relative import that is not found
register(
  "data:text/javascript," +
    encodeURIComponent(`export async function resolve(specifier, context, nextResolve) {
  try { return await nextResolve(specifier, context); }
  catch (e) {
    if (e && e.code === "ERR_MODULE_NOT_FOUND" && /^\\.{1,2}\\//.test(specifier) && !/\\.[cm]?[jt]sx?$/.test(specifier)) return nextResolve(specifier + ".ts", context);
    throw e;
  }
}`),
);
const L = await import(pathToFileURL(join(root, "lib/orrery.ts")).href);
const { ORRERY: M } = L;

let passed = 0, failed = 0;
const ok = (cond, msg) => { if (cond) passed++; else { failed++; console.error("FAIL: " + msg); } };
const near = (x, y, eps = 1e-9) => Math.abs(x - y) <= eps;
const nearV = (p, q, eps = 1e-9) => p.length === q.length && p.every((v, i) => near(v, q[i], eps));
const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
const len = (p) => Math.hypot(p[0], p[1], p[2]);

/* ── 1. the files ───────────────────────────────────────────────────────── */
const DIR = join(root, "public", L.ORRERY_DIR);
const NC = M.cols.length, NR = M.rows.length;
ok(M.views.length === NR && M.views.every((row) => row.length === NC), "views is not rows x columns");
ok(M.depth.length === NR && M.depth.every((row) => row.length === NC), "depth is not rows x columns");
ok(M.center[0] >= 0 && M.center[0] < NC && M.center[1] >= 0 && M.center[1] < NR, "the middle picture is outside the grid");
ok(M.cols[M.center[0]] === 0 && M.rows[M.center[1]] === 0, "the middle picture is not the one looking straight at the object (0, 0)");
ok(M.cols.every((c, i) => i === 0 || c > M.cols[i - 1]) && M.rows.every((r, i) => i === 0 || r < M.rows[i - 1]), "the columns must rise and the rows fall (the file layout of pack-orrery.mjs)");
ok(typeof M.rev === "string" && /^[0-9a-f]{10}$/.test(M.rev), "rev is not a 10 digit hash");
ok(L.ORRERY_STILL === `${L.ORRERY_DIR}/${M.views[M.center[1]][M.center[0]]}?v=${M.rev}`, "the still picture is not the middle view with the hash on it");

let totalBytes = 0;
const hash = createHash("sha1");
for (const name of [...M.views.flat(), ...M.depth.flat()].sort()) {
  const f = join(DIR, name);
  if (!existsSync(f)) { ok(false, `${name} is in the manifest but not on disk`); continue; }
  totalBytes += statSync(f).size;
  hash.update(name).update(readFileSync(f));
}
ok(hash.digest("hex").slice(0, 10) === M.rev, "rev does not match the files on disk: run node scripts/pack-orrery.mjs again");
ok(totalBytes < 2400 * 1024, `the packed pictures are ${(totalBytes / 1024).toFixed(0)} KB, over the 2400 KB budget (docs/ORRERY.md)`);

// `grey` reads a height map as one byte per pixel: it is saved as a palette PNG (sharp's choice, and lossless: 256 grey values fit a palette), which
// decodes to three equal channels, so the first one is taken
const raw = async (file, grey) => {
  const img = grey ? sharp(join(DIR, file)).extractChannel(0) : sharp(join(DIR, file)).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height, ch: info.channels };
};
let worstCover = 1;
const stats = [];
for (let r = 0; r < NR; r++) {
  for (let c = 0; c < NC; c++) {
    const v = await raw(M.views[r][c], false), d = await raw(M.depth[r][c], true);
    const tag = `view ${c},${r}`;
    ok(v.w === M.size && v.h === M.size && v.ch === 4, `${tag}: the colour picture is ${v.w}x${v.h} with ${v.ch} channels, not ${M.size}x${M.size} RGBA`);
    ok(d.w === M.size && d.h === M.size && d.ch === 1, `${tag}: the depth map is ${d.w}x${d.h} with ${d.ch} channels, not ${M.size}x${M.size} grey`);
    // the colour picture and its depth map must lie on each other: where there is object in one there is object in the other
    let both = 0, onlyColour = 0, onlyDepth = 0, maxByte = 0, minByte = 255;
    for (let i = 0; i < M.size * M.size; i++) {
      const col = v.data[i * 4 + 3] >= 64, dep = d.data[i] > 0;
      if (col && dep) both++; else if (col) onlyColour++; else if (dep) onlyDepth++;
      if (dep) { if (d.data[i] > maxByte) maxByte = d.data[i]; if (d.data[i] < minByte) minByte = d.data[i]; }
    }
    const cover = both / Math.max(1, both + onlyColour + onlyDepth);
    worstCover = Math.min(worstCover, cover);
    ok(cover > 0.93, `${tag}: the colour picture and its depth map only overlap ${(100 * cover).toFixed(1)} % (they are not the same view?)`);
    const objectShare = (both + onlyColour) / (M.size * M.size);
    ok(objectShare > 0.1 && objectShare < 0.35, `${tag}: the object covers ${(100 * objectShare).toFixed(1)} % of the picture (expected 10 to 35 %)`);
    ok(minByte >= 1 && maxByte <= 255, `${tag}: depth bytes out of range`);
    stats.push({ tag, cover, objectShare });
  }
}

// the depth encoding: 255 is nearest. At the middle of the middle picture the gold Z sits at the centre of the scene, so its depth is the camera distance
const mid = await raw(M.depth[M.center[1]][M.center[0]], true);
const midByte = mid.data[(M.size / 2) * M.size + M.size / 2];
ok(midByte > 0, "the middle of the middle depth map is empty (the Z should be there)");
const midDepth = L.decodeDepth(midByte, M.camDist, M.heightR);
ok(Math.abs(midDepth - M.camDist) < 0.5, `the middle of the middle depth map decodes to ${midDepth.toFixed(2)}, expected about ${M.camDist} (is near/far the right way round?)`);
ok(L.decodeDepth(255, M.camDist, M.heightR) === M.camDist - M.heightR && near(L.decodeDepth(1, M.camDist, M.heightR), M.camDist + M.heightR) && L.decodeDepth(0, M.camDist, M.heightR) === Infinity, "decodeDepth: the ends are wrong (255 nearest, 1 farthest, 0 nothing)");
ok(L.decodeDepth(200, M.camDist, M.heightR) < L.decodeDepth(100, M.camDist, M.heightR), "decodeDepth: a larger byte must be nearer");

/* ── 2. the cameras ─────────────────────────────────────────────────────── */
const D = M.camDist;
const c00 = L.camera(0, 0, D);
ok(nearV(c00.c, [0, -D, 0]) && nearV(c00.d, [0, 1, 0]) && nearV(c00.r, [1, 0, 0]) && nearV(c00.up, [0, 0, 1]), "camera(0, 0): it should be at (0, -D, 0) looking along +y, right = +x, up = +z");
for (const [a, b] of [[10, 6], [-10, -6], [3.7, -2.2], [-6, 4], [0, 6], [10, 0]]) {
  const k = L.camera(a, b, D);
  ok(near(len(k.r), 1) && near(len(k.up), 1) && near(len(k.d), 1), `camera(${a}, ${b}): the axes are not unit length`);
  ok(near(dot(k.r, k.up), 0) && near(dot(k.r, k.d), 0) && near(dot(k.up, k.d), 0), `camera(${a}, ${b}): the axes are not at right angles`);
  ok(nearV(k.c, k.d.map((x) => -x * D)), `camera(${a}, ${b}): it does not look at the middle of the object`);
  ok(k.up[2] > 0.9, `camera(${a}, ${b}): "up" does not point up`);
}
{
  // a point the target camera sees lands in another view exactly where a direct projection puts it, and in the target itself where it was
  const T = L.camera(3.7, -2.2, D), V = L.camera(-6, 4, D), F = M.focal;
  for (const [u, vUp, z] of [[0.5, 0.5, 16], [0.43, 0.61, 15.2], [0.2, 0.8, 17.4], [0.9, 0.1, 14.3]]) {
    const dir = L.rayDir(T, F, u, vUp);
    const P = [T.c[0] + z * dir[0], T.c[1] + z * dir[1], T.c[2] + z * dir[2]];
    const q = [dot([P[0] - V.c[0], P[1] - V.c[1], P[2] - V.c[2]], V.r), dot([P[0] - V.c[0], P[1] - V.c[1], P[2] - V.c[2]], V.up), dot([P[0] - V.c[0], P[1] - V.c[1], P[2] - V.c[2]], V.d)];
    const direct = [0.5 + (F * q[0]) / q[2], 0.5 - (F * q[1]) / q[2], q[2]];
    ok(nearV(L.project(L.relative(T, V), dir, F, z), direct, 1e-9), `project(): ${[u, vUp, z]} lands somewhere else than a direct projection`);
    ok(nearV(L.project(L.relative(T, T), dir, F, z), [u, 1 - vUp, z], 1e-9), `project(): a camera does not see its own point where it was (${[u, vUp, z]})`);
  }
}

/* ── 3. which pictures get mixed ────────────────────────────────────────── */
const all = (n) => [...Array(n).keys()];
for (let r = 0; r < NR; r++) {
  for (let c = 0; c < NC; c++) {
    const n = L.pick(M, M.cols[c], M.rows[r], all(NC), all(NR));
    const mine = n.filter((e) => e.layer === r * NC + c).reduce((s, e) => s + e.w, 0);
    ok(n.length === 4 && near(mine, 1) && near(n.reduce((s, e) => s + e.w, 0), 1), `pick() at the rendered angle (${M.cols[c]}, ${M.rows[r]}): that picture should have all the weight`);
  }
}
{
  let seed = 12345;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const ax = M.cols[NC - 1], ay = M.rows[0];
  for (let i = 0; i < 2000; i++) {
    const az = (rnd() * 2 - 1) * ax, el = (rnd() * 2 - 1) * ay;
    const n = L.pick(M, az, el, all(NC), all(NR));
    const sum = n.reduce((s, e) => s + e.w, 0);
    if (!near(sum, 1, 1e-12) || n.length !== 4 || n.some((e) => e.w < -1e-15)) { ok(false, `pick(${az}, ${el}): weights ${n.map((e) => e.w)} are not 4 non-negative numbers adding up to 1`); break; }
    const ma = n.reduce((s, e) => s + e.w * e.a, 0), mb = n.reduce((s, e) => s + e.w * e.b, 0);
    if (!near(ma, az, 1e-9) || !near(mb, el, 1e-9)) { ok(false, `pick(${az}, ${el}): the weighted mean angle is (${ma}, ${mb}), not the camera angle`); break; }
    const gapA = Math.max(...M.cols.slice(1).map((c, k) => c - M.cols[k])), gapB = Math.max(...M.rows.slice(1).map((r, k) => M.rows[k] - r));
    if (n.some((e) => e.w > 0 && (Math.abs(e.a - az) > gapA + 1e-9 || Math.abs(e.b - el) > gapB + 1e-9))) { ok(false, `pick(${az}, ${el}): a picture from more than one cell away has weight`); break; }
  }
  passed++;
  // outside the range it sticks to the edge; with only the middle picture loaded it is the only one used; with part of the grid loaded only that part is
  const edge = L.pick(M, 99, -99, all(NC), all(NR));
  ok(edge.filter((e) => e.w > 0).length === 1 && edge.find((e) => e.w > 0).a === M.cols[NC - 1] && edge.find((e) => e.w > 0).b === M.rows[NR - 1], "pick() outside the range (far right, far down) should stick to that corner picture");
  const only = L.pick(M, 7, 3, [M.center[0]], [M.center[1]]);
  ok(only.every((e) => e.layer === M.center[1] * NC + M.center[0]) && near(only.reduce((s, e) => s + e.w, 0), 1), "pick() with only the middle picture loaded should use only the middle picture");
  const part = L.pick(M, -2.5, 4, [1, 2, 3], [M.center[1]]);
  ok(part.every((e) => e.layer >= M.center[1] * NC + 1 && e.layer <= M.center[1] * NC + 3) && near(part.reduce((s, e) => s + e.w, 0), 1), "pick() with the middle row's three middle columns loaded should use only those");
}
ok(L.bracket([10, -10, 0, 5, -5], 2).lo === 2 && L.bracket([10, -10, 0, 5, -5], 2).hi === 3 && near(L.bracket([10, -10, 0, 5, -5], 2).t, 0.4), "bracket() on an unsorted list");
ok(L.bracket([0], 4).lo === 0 && L.bracket([0], 4).t === 0, "bracket() with one entry");
{
  const nb = (layer, w) => ({ layer, a: 0, b: 0, w });
  ok(L.chooseReference([nb(1, 0.4), nb(2, 0.6), nb(3, 0), nb(4, 0)], -1) === 2, "chooseReference: with none used yet it takes the heaviest");
  ok(L.chooseReference([nb(1, 0.46), nb(2, 0.54), nb(3, 0), nb(4, 0)], 1) === 1, "chooseReference: it should keep the picture it has while it is nearly as heavy");
  ok(L.chooseReference([nb(1, 0.2), nb(2, 0.8), nb(3, 0), nb(4, 0)], 1) === 2, "chooseReference: it should switch when another is clearly heavier");
  ok(L.chooseReference([nb(1, 0), nb(2, 1), nb(3, 0), nb(4, 0)], 1) === 2, "chooseReference: a picture with no weight must not be kept");
}

/* ── 4. the motion ──────────────────────────────────────────────────────── */
{
  const AX = M.cols[NC - 1], AY = M.rows[0];
  const left = L.pointerToAngle(-1, 0, AX, AY), right = L.pointerToAngle(1, 0, AX, AY), top = L.pointerToAngle(0, -1, AX, AY), bottom = L.pointerToAngle(0, 1, AX, AY);
  ok(left[0] === AX && right[0] === -AX && left[1] === 0 && right[1] === 0, "pointerToAngle: a pointer on the left must send the camera to +a (the object turns its face to the left), on the right to -a");
  ok(top[1] === -AY && bottom[1] === AY, "pointerToAngle: a pointer at the top must send the camera down (-b: the object tips its face up), at the bottom up");
  ok(L.pointerToAngle(7, -9, AX, AY)[0] === -AX && L.pointerToAngle(7, -9, AX, AY)[1] === -AY, "pointerToAngle: it must clamp");
  let maxA = 0, maxB = 0;
  for (let t = 0; t < 600; t += 0.05) { const [a, b] = L.idleAngle(t, AX, AY); maxA = Math.max(maxA, Math.abs(a)); maxB = Math.max(maxB, Math.abs(b)); }
  ok(maxA <= AX * 0.62 + 1e-9 && maxB <= AY * 0.55 + 1e-9 && maxA > AX * 0.5 && maxB > AY * 0.45, `idleAngle: drifts to (${maxA.toFixed(2)}, ${maxB.toFixed(2)}), expected just inside ${(AX * 0.62).toFixed(2)} and ${(AY * 0.55).toFixed(2)}`);
  let sA = 0, sB = 0;
  for (let u = 0; u <= 1; u += 0.001) { const [a, b] = L.sweepAngle(u, AX, AY); sA = Math.max(sA, Math.abs(a)); sB = Math.max(sB, Math.abs(b)); }
  ok(sA <= AX && sB <= AY && sA > AX * 0.6 && sB > AY * 0.5, `sweepAngle: reaches (${sA.toFixed(2)}, ${sB.toFixed(2)}), it should cover most of the range and never leave it`);
  ok(nearV(L.sweepAngle(0, AX, AY), [0, 0], 1e-9) && nearV(L.sweepAngle(1, AX, AY), [0, 0], 1e-9), "sweepAngle: it should start and end in the middle");
  ok(L.damp(1, 5, 0, 0.1) === 1 && near(L.damp(1, 5, 100, 0.1), 5, 1e-9), "damp: no time = no move, a long time = arrived");
  ok(near(L.damp(L.damp(2, 8, 0.008, 0.25), 8, 0.008, 0.25), L.damp(2, 8, 0.016, 0.25), 1e-12), "damp: two short steps must equal one long one (the motion must not depend on the frame rate)");
  const order = L.loadOrder(M, false), lite = L.loadOrder(M, true);
  ok(order.length === NC * NR && new Set(order.map(([c, r]) => c + "," + r)).size === NC * NR, "loadOrder: every picture exactly once");
  ok(order[0][0] === M.center[0] && order[0][1] === M.center[1], "loadOrder: the middle picture must come first (it is what shows)");
  ok(order.slice(0, NC).every(([, r]) => r === M.center[1]), "loadOrder: the middle row must be complete before the other rows start");
  ok(lite.length === NC && lite.every(([, r]) => r === M.center[1]), "loadOrder (lite): the middle row only");
}

console.log(`orrery: ${M.cols.length} x ${M.rows.length} views, ${(totalBytes / 1024).toFixed(0)} KB packed, colour/depth overlap at worst ${(100 * worstCover).toFixed(1)} %`);
console.log(`${passed} checks passed${failed ? `, ${failed} FAILED` : ""}`);
process.exit(failed ? 1 : 0);
