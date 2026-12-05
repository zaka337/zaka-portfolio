import * as THREE from "three";
import { noPause, type Zone, type Frame, type Pose, type Pause } from "../types";
import { Ink, fatLines, edgeSegs, smooth } from "../ink";
import { buildGear, meshAngle, pitchRadius, type Gear } from "../gears";
import { keyPose, type Key } from "../cam";

/* STORY: a mechanism. Two trains of real gears (teeth that mesh) on two layers, joined by one axle through a compound gear; scrolling
   is the crank. The camera travels round it: first the whole machine, then in between the gears, then over the top to see how thick
   the metal is. */

const KEYS: Key[] = [
  [34, 14, 70, 4, 2, -1, 36],
  [14, 16, 48, 6, 2, 0, 34],
  [-16, 9, 40, 2, 0, -1, 34],
  [-6, 27, 36, 6, 0, -2, 36],
];

export async function createStory(ink: Ink, lite: boolean, pause: Pause = noPause): Promise<Zone> {
  const scene = new THREE.Scene();
  const gears: Gear[] = [];
  const R = pitchRadius;
  const rad = (d: number) => (d * Math.PI) / 180;
  const at = (x: number, y: number, n1: number, n2: number, deg: number): [number, number] => [x + Math.cos(rad(deg)) * (R(n1) + R(n2)), y + Math.sin(rad(deg)) * (R(n1) + R(n2))];

  // where each gear stands (it only takes the tooth counts), front layer: 26 -> 17 -> 11; back layer, joined to the first gear by an
  // axle: 14 (turns with 26) -> 22 -> 13
  const N1 = 26, N2 = 17, N3 = 11, N1b = 14, N4 = 22, N5 = 13;
  const D12 = 38, D23 = -32, D14 = 205, D45 = 246;
  const [x2, y2] = at(0, 0, N1, N2, D12);
  const [x3, y3] = at(x2, y2, N2, N3, D23);
  const [x4, y4] = at(0, 0, N1b, N4, D14);
  const [x5, y5] = at(x4, y4, N4, N5, D45);
  const plan: [number, number, number, number, number][] = [ // teeth, thickness, x, y, z
    [N1, 2.4, 0, 0, 0], [N2, 2.4, x2, y2, 0], [N3, 2.4, x3, y3, 0],
    [N1b, 2.0, 0, 0, -5.4], [N4, 2.0, x4, y4, -5.4], [N5, 2.0, x5, y5, -5.4],
  ];
  // The gears are built smallest first: code that has not run yet runs slowly the first time, and that first time should be a small
  // gear (about 10 ms) and not the biggest (about 30 ms), which is a dropped frame for anyone scrolling while it is built.
  const built: Gear[] = [];
  for (const i of plan.map((_, k) => k).sort((a, b) => plan[a][0] - plan[b][0])) {
    const [teeth, thick, x, y, z] = plan[i];
    const g = await buildGear(ink, teeth, thick, teeth > 16 ? 5 : teeth > 12 ? 4 : 3, pause);
    g.group.position.set(x, y, z);
    scene.add(g.group);
    gears.push(g);
    built[i] = g;
    await pause();
  }
  const [g1, g2, g3, g1b, g4, g5] = built;

  const axle = new THREE.CylinderGeometry(0.5, 0.5, 11.5, 18, 1);
  axle.rotateX(Math.PI / 2);
  axle.translate(0, 0, -2.5);
  const axleMesh = new THREE.Mesh(axle, ink.solid());
  const axleLines = fatLines(edgeSegs(axle, 30), ink.lines({ width: 1.2, alpha: 0.8 }));
  scene.add(axleMesh, axleLines);

  // a faint floor of tiny crosses far below gives the machine somewhere to stand and the camera something to move against
  const crossSegs: number[] = [];
  const span = lite ? 4 : 6;
  for (let i = -span; i <= span; i++) for (let j = -span; j <= span; j++) {
    const x = i * 14, z = j * 14 - 4, y = -26;
    crossSegs.push(x - 0.7, y, z, x + 0.7, y, z, x, y, z - 0.7, x, y, z + 0.7);
  }
  const floor = fatLines(new Float32Array(crossSegs), ink.lines({ width: 1, alpha: 0.35 }));
  scene.add(floor);

  const all = [g1, g2, g3, g1b, g4, g5];
  return {
    scene,
    look: () => ({ bg: "deep", fogNear: 70, fogFar: 190 }),
    update(c, f) {
      const a1 = -(c * Math.PI * 2 * 2.4) - f.t * 0.12;
      const a2 = meshAngle(N1, N2, a1, rad(D12));
      const a3 = meshAngle(N2, N3, a2, rad(D23));
      const a1b = a1 + 0.3;
      const a4 = meshAngle(N1b, N4, a1b, rad(D14));
      const a5 = meshAngle(N4, N5, a4, rad(D45));
      g1.group.rotation.z = a1; g2.group.rotation.z = a2; g3.group.rotation.z = a3;
      g1b.group.rotation.z = a1b; g4.group.rotation.z = a4; g5.group.rotation.z = a5;
      void all;
    },
    camera(c, f: Frame, out: Pose) {
      keyPose(KEYS, c, out);
      out.px += f.ptr.x * 3.2; out.py += f.ptr.y * 2;
      out.cx = f.portrait ? 0.5 : 0.56; out.cy = 0.5;
      out.roll = Math.sin(c * Math.PI * 2) * 0.05 + f.ptr.x * 0.02 + smooth(0.8, 1, c) * 0.04;
    },
    dispose() {
      gears.forEach((g) => g.dispose());
      axle.dispose(); axleLines.geometry.dispose(); floor.geometry.dispose();
    },
  };
}
