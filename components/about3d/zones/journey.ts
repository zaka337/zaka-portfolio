import * as THREE from "three";
import { noPause, type Zone, type Frame, type Pose, type Pause } from "../types";
import { Ink, fatLines, mergeSegs, rng, clamp01 } from "../ink";
import { makeVoxelText, type Voxels } from "../voxels";
import { makeDrift, type Drift } from "../drift";

/* JOURNEY: a roller coaster through the years. The track is laid in front of the camera as it rides; each year stands up beside it as
   a giant block of cubes that builds itself as the camera comes near. The camera reaches year i exactly when the page shows beat i
   ((i + 0.5) / N of the way through the chapter), and the numeral is put where that moment's camera sees it: to the right of the middle
   of the screen, face on, so the words can sit on the left and the 3D on the right. The years are read from the page, so the plain
   page and this can never disagree. */

const POINTS: [number, number, number][] = [
  [0, 0, 24], [4, 2, -18], [-8, 8, -58], [-16, 3, -96], [-2, -7, -130], [20, -3, -162], [26, 8, -196],
  [10, 17, -230], [-14, 12, -262], [-28, 2, -296], [-12, -8, -330], [10, -5, -362], [14, 0, -396],
];
const GROUND = -46;
const REACH = 0.965;      // how far along the track the last scroll position goes
const CELL = 2.3;         // size of one cube of a numeral (a year is a 2 x 2 block of digits: 11 cubes wide, 15 high)
const NUM_W = 11 * CELL, NUM_H = 15 * CELL;
const DIST = 54;          // how far in front of the camera a numeral stands at its beat
const TAN_X = Math.tan((20 * Math.PI) / 180); // and how far to the right of the middle of the screen (20 degrees)
const TAN_Y = Math.tan((2 * Math.PI) / 180);
const CLEAR = 17;         // a numeral is never closer than this to the track

export async function createJourney(ink: Ink, lite: boolean, root: HTMLElement, pause: Pause = noPause): Promise<Zone> {
  const scene = new THREE.Scene();
  const years = Array.from(root.querySelectorAll<HTMLElement>(".st-journey .st-panel-year")).map((e) => (e.textContent || "").trim()).filter(Boolean);
  const N = Math.max(1, years.length);
  const curve = new THREE.CatmullRomCurve3(POINTS.map((p) => new THREE.Vector3(...p)), false, "centripetal");
  curve.arcLengthDivisions = 900;
  const up = new THREE.Vector3(0, 1, 0);
  const LEN = curve.getLength(); // (this measures the whole curve in 900 pieces: a step of its own)
  await pause();

  // ---- the track: two rails and a spine, ties between them, and a support frame ("bent") every so often that stands on the ground
  const M = lite ? 300 : 460;
  const rails: number[] = [], railT: number[] = [], ties: number[] = [], tieT: number[] = [], legs: number[] = [], legT: number[] = [];
  const P = new THREE.Vector3(), T = new THREE.Vector3(), Rt = new THREE.Vector3(), Up = new THREE.Vector3();
  let prevL = new THREE.Vector3(), prevR = new THREE.Vector3(), prevS = new THREE.Vector3();
  const GAUGE = 0.78;
  const bentEvery = Math.max(2, Math.round(M / (LEN / (lite ? 34 : 26))));
  for (let i = 0; i <= M; i++) {
    if (i > 0 && i % 115 === 0) await pause(); // (a few steps, not one: every point on the curve is a search along its length)
    const u = i / M;
    curve.getPointAt(u, P); curve.getTangentAt(u, T);
    Rt.crossVectors(T, up).normalize();
    Up.crossVectors(Rt, T).normalize();
    const L = P.clone().addScaledVector(Rt, -GAUGE), Rr = P.clone().addScaledVector(Rt, GAUGE);
    const S = P.clone().addScaledVector(Up, -0.9); // the spine under the track
    if (i > 0) {
      rails.push(prevL.x, prevL.y, prevL.z, L.x, L.y, L.z, prevR.x, prevR.y, prevR.z, Rr.x, Rr.y, Rr.z, prevS.x, prevS.y, prevS.z, S.x, S.y, S.z);
      railT.push((i - 1) / M, u, (i - 1) / M, u, (i - 1) / M, u);
    }
    prevL = L; prevR = Rr; prevS = S;
    if (i % 2 === 0) {
      const a = P.clone().addScaledVector(Rt, -GAUGE - 0.25).addScaledVector(Up, -0.12), b = P.clone().addScaledVector(Rt, GAUGE + 0.25).addScaledVector(Up, -0.12);
      ties.push(a.x, a.y, a.z, b.x, b.y, b.z, a.x, a.y, a.z, S.x, S.y, S.z, b.x, b.y, b.z, S.x, S.y, S.z);
      tieT.push(u, u, u, u, u, u);
    }
    if (i % bentEvery === 0 && i > 0) {
      // two legs that splay outwards to the ground, two cross bars and two diagonals: the track stands on a frame
      const top = S.clone();
      const fl = new THREE.Vector3(top.x, GROUND, top.z).addScaledVector(Rt, -3.4);
      const fr = new THREE.Vector3(top.x, GROUND, top.z).addScaledVector(Rt, 3.4);
      const at = (k: number, side: THREE.Vector3) => top.clone().lerp(side, k);
      const a1 = at(0.36, fl), b1 = at(0.36, fr), a2 = at(0.7, fl), b2 = at(0.7, fr);
      legs.push(
        top.x, top.y, top.z, fl.x, fl.y, fl.z, top.x, top.y, top.z, fr.x, fr.y, fr.z,
        a1.x, a1.y, a1.z, b1.x, b1.y, b1.z, a2.x, a2.y, a2.z, b2.x, b2.y, b2.z,
        a1.x, a1.y, a1.z, b2.x, b2.y, b2.z, b1.x, b1.y, b1.z, a2.x, a2.y, a2.z,
      );
      for (let k = 0; k < 10; k++) legT.push(u);
    }
  }
  await pause();
  const matRail = ink.lines({ width: 2.3, alpha: 1, draw: 0 });
  const matTie = ink.lines({ width: 1.2, alpha: 0.8, draw: 0 });
  const matLeg = ink.lines({ width: 1, alpha: 0.42, draw: 0 });
  const railMesh = fatLines(new Float32Array(rails), matRail, new Float32Array(railT));
  const tieMesh = fatLines(new Float32Array(ties), matTie, new Float32Array(tieT));
  const legMesh = fatLines(new Float32Array(legs), matLeg, new Float32Array(legT));
  scene.add(railMesh, tieMesh, legMesh);

  // ---- the ground: a grid far below, so the ride has something to fly over
  const grid: number[] = [];
  const gs = lite ? 20 : 14;
  for (let z = -440; z <= 80; z += gs) grid.push(-180, GROUND, z, 180, GROUND, z);
  for (let x = -180; x <= 180; x += gs) grid.push(x, GROUND, -440, x, GROUND, 80);
  const ground = fatLines(new Float32Array(grid), ink.lines({ width: 1, alpha: 0.4 }));
  scene.add(ground);

  // ---- the camera: a rider a little above the rails, looking a little ahead
  const eye = new THREE.Vector3(), aim = new THREE.Vector3(), t0 = new THREE.Vector3(), t1 = new THREE.Vector3();
  let roll = 0;
  const poseAt = (c: number, e: THREE.Vector3, a: THREE.Vector3) => {
    const u = clamp01(c) * REACH;
    curve.getPointAt(u, e).addScaledVector(up, 1.5);
    curve.getPointAt(Math.min(1, u + 0.024), a).addScaledVector(up, 0.7);
    return u;
  };
  const ride = (c: number) => {
    const u = poseAt(c, eye, aim);
    curve.getTangentAt(u, t0); curve.getTangentAt(Math.min(1, u + 0.024), t1);
    roll = THREE.MathUtils.clamp(-(t0.x * t1.z - t0.z * t1.x) * 7, -0.25, 0.25); // lean into the bends, but not so far that the numerals tilt
    return u;
  };

  // ---- the years: each stands where the camera of its own beat sees it to the right of the middle of the screen
  const samples: THREE.Vector3[] = [];
  for (let i = 0; i <= 160; i++) samples.push(curve.getPointAt(i / 160));
  const nearest = (p: THREE.Vector3) => { let m = 1e9; for (const s of samples) m = Math.min(m, s.distanceTo(p)); return m; };
  const nums: { v: Voxels; dist: number }[] = []; // dist: how far the numeral is from the rider's eye at its own beat (57 for most; the track pushed one to 69)
  // where each numeral really stands in the view of its own beat: the edges of its box as tangents of the angle from the lens axis
  // (l, r: sideways, right is plus; t, b: up is plus). The track may have pushed a numeral aside, so this is measured, not assumed.
  const stands: { l: number; r: number; t: number; b: number }[] = [];
  const baseLines: Float32Array[] = [];
  const e = new THREE.Vector3(), a = new THREE.Vector3(), f = new THREE.Vector3(), rr = new THREE.Vector3(), uu = new THREE.Vector3(), dv = new THREE.Vector3();
  const nx = new THREE.Vector3(), ny = new THREE.Vector3();
  for (let i = 0; i < years.length; i++) {
    const y = years[i];
    await pause();
    poseAt((i + 0.5) / N, e, a);
    f.copy(a).sub(e).normalize();
    rr.crossVectors(f, up).normalize();
    uu.crossVectors(rr, f).normalize();
    const centre = e.clone().addScaledVector(f, DIST).addScaledVector(rr, DIST * TAN_X).addScaledVector(uu, DIST * TAN_Y);
    for (let k = 0; k < 8 && nearest(centre) < CLEAR; k++) centre.addScaledVector(rr, 3); // never in the track's way
    const v = makeVoxelText(ink, y, CELL, { near: true, range: [140, 280], rows: 2, bold: true });
    v.uniforms.uFirm?.value.set(DIST + 6, DIST + 42); // full strength at its own beat (depth ~54), a ghost at the beats either side (~95)
    v.uniforms.uClose.value.set(22, 44); // the cubes of a numeral the rider flies past shrink away (at its own beat the nearest are ~47 off)
    v.mesh.position.copy(centre);
    v.mesh.lookAt(e); // it faces the rider as the rider is at its beat
    scene.add(v.mesh);
    nums.push({ v, dist: centre.distanceTo(e) });
    nx.set(1, 0, 0).applyQuaternion(v.mesh.quaternion); ny.set(0, 1, 0).applyQuaternion(v.mesh.quaternion);
    const box = { l: 1e9, r: -1e9, t: -1e9, b: 1e9 };
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      dv.copy(centre).addScaledVector(nx, (sx * NUM_W) / 2).addScaledVector(ny, (sy * NUM_H) / 2).sub(e);
      const d = dv.dot(f), px = dv.dot(rr) / d, py = dv.dot(uu) / d;
      box.l = Math.min(box.l, px); box.r = Math.max(box.r, px); box.t = Math.max(box.t, py); box.b = Math.min(box.b, py);
    }
    stands.push(box);
    // a ring on the ground and a post under the numeral
    const ring: number[] = [];
    for (let k = 0; k < 40; k++) {
      const a0 = (k / 40) * Math.PI * 2, a1 = ((k + 1) / 40) * Math.PI * 2;
      ring.push(centre.x + Math.cos(a0) * 11, GROUND, centre.z + Math.sin(a0) * 11, centre.x + Math.cos(a1) * 11, GROUND, centre.z + Math.sin(a1) * 11);
    }
    baseLines.push(new Float32Array(ring), new Float32Array([centre.x, centre.y - v.height / 2, centre.z, centre.x, GROUND, centre.z]));
  }
  const bases = baseLines.length ? fatLines(mergeSegs(baseLines), ink.lines({ width: 1, alpha: 0.55 })) : null;
  if (bases) scene.add(bases);

  // ---- cubes drifting around the track: something near the camera to slide past
  const rand = rng(11);
  const cubes: { x: number; y: number; z: number; s: number }[] = [];
  const count = lite ? 120 : 260;
  for (let i = 0; i < count; i++) {
    const u = rand();
    curve.getPointAt(u, P); curve.getTangentAt(u, T);
    Rt.crossVectors(T, up).normalize();
    Up.crossVectors(Rt, T).normalize();
    const ang = rand() * Math.PI * 2, rad = 6 + Math.pow(rand(), 0.75) * 30;
    const s = 0.4 + Math.pow(rand(), 3) * 2.2;
    const p = P.clone().addScaledVector(Rt, Math.cos(ang) * rad).addScaledVector(Up, Math.sin(ang) * rad * 0.8);
    cubes.push({ x: p.x, y: p.y, z: p.z, s });
  }
  const drift: Drift = makeDrift(ink, cubes, 5);
  scene.add(drift.mesh);

  return {
    scene,
    look: () => ({ bg: "paper", fogNear: 50, fogFar: 230 }),
    update(c, f2) {
      const u = ride(c);
      // a numeral builds itself as the rider comes near. On a wide screen that starts far off; on a tall one the next numeral would
      // be a clutter of tiny cubes right beside the one being read, so it only shows in the last stretch: fully built a little beyond
      // its own distance at its beat, gone at about 41 further (the beats either side). (A fixed 62..92 left the numeral the track had
      // pushed aside, 2025, a cloud of specks at its own beat on a phone.)
      for (const n of nums) {
        n.v.uniforms.uCam.value.copy(eye);
        n.v.uniforms.uRange.value.set(f2.portrait ? n.dist + 4.5 : 140, f2.portrait ? n.dist + 34.5 : 280);
      }
      const draw = clamp01(u + 0.2);
      matRail.uniforms.uDraw.value = draw; matTie.uniforms.uDraw.value = draw; matLeg.uniforms.uDraw.value = draw;
    },
    camera(c, f2: Frame, out: Pose) {
      ride(c);
      out.px = eye.x + f2.ptr.x * 0.5; out.py = eye.y + f2.ptr.y * 0.3; out.pz = eye.z;
      out.lx = aim.x; out.ly = aim.y; out.lz = aim.z;
      // the measured box of the numeral of this beat; between two beats the box of one numeral is blended into the next
      let bl = 0, br = 0, bt = 0, bb = 0;
      if (stands.length) {
        bl = stands[0].l; br = stands[0].r; bt = stands[0].t; bb = stands[0].b;
        if (stands.length > 1) {
          const p = Math.min(stands.length - 1, Math.max(0, clamp01(c) * N - 0.5));
          const i0 = Math.min(stands.length - 2, Math.floor(p));
          const t = p - i0, k = t * t * (3 - 2 * t), s0 = stands[i0], s1 = stands[i0 + 1];
          bl = s0.l + (s1.l - s0.l) * k; br = s0.r + (s1.r - s0.r) * k; bt = s0.t + (s1.t - s0.t) * k; bb = s0.b + (s1.b - s0.b) * k;
        }
      }
      if (f2.portrait && stands.length) {
        // a tall screen: the words take the top, so the lens is shifted (not turned) until the numeral of this beat fills the lower right
        // of the screen, with the track running up beside it, and the lens is as wide as it takes to fit the numeral in.
        const hFrac = Math.min(0.36, Math.max(0.3, f2.h / 2500));                  // how much of the screen height the numeral takes
        const fpx = Math.min((0.66 * f2.w) / (br - bl), (hFrac * f2.h) / (bt - bb)); // pixels per unit of tangent: the box fits both ways
        const wpx = (br - bl) * fpx, hpx = (bt - bb) * fpx;
        const xr = f2.w - Math.max(10, f2.w * 0.03), yb = f2.h * 0.93;             // its right edge and its foot
        out.fov = (2 * Math.atan(f2.h / 2 / fpx) * 180) / Math.PI;
        out.cx = (xr - wpx - bl * fpx) / f2.w;                                      // where the lens axis lands, so the box lands there
        out.cy = (yb - hpx + bt * fpx) / f2.h;
        out.roll = roll * 0.3 + f2.ptr.x * 0.02; // the lean turns the picture round the lens axis, which is off to the side here
      } else {
        out.fov = 58;
        out.cx = 0.5; out.cy = 0.5;
        out.roll = roll + f2.ptr.x * 0.02;
        if (stands.length) {
          // a numeral must never run off the screen. The track can push one far to the side (2025 stood half off the right edge), and
          // a squarer window has less room to the right. When the measured right edge of this beat's numeral would land past the margin,
          // the lens slides (it does not turn) by just that much, so the whole picture moves left and the numeral lands inside.
          const fpx = f2.h / 2 / Math.tan((out.fov * Math.PI) / 360);   // pixels per unit of tangent
          const room = f2.w - Math.max(14, f2.w * 0.05);                // the furthest right its edge may land
          const edge = f2.w * 0.5 + br * fpx;                           // where it lands with the lens in the middle
          if (edge > room) out.cx = 0.5 - (edge - room) / f2.w;
        }
      }
    },
    dispose() {
      railMesh.geometry.dispose(); tieMesh.geometry.dispose(); legMesh.geometry.dispose(); ground.geometry.dispose(); bases?.geometry.dispose();
      nums.forEach((n) => n.v.dispose());
      drift.dispose();
    },
  };
}
