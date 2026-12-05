import * as THREE from "three";
import { Ink, circleSegs, fatLines, mergeSegs } from "./ink";
import { noPause, type Pause } from "./types";
import { CURVE_SEGMENTS, MODULE, gearEdges, pitchRadius, shapeOf } from "./gearShape";

/* Real gears: an extruded outline with teeth and spoke windows, drawn as lit faces plus hairline edges. All gears in a train share one
   module (tooth size), so two of them placed Rp1 + Rp2 apart really do mesh; meshAngle() gives the angle the second must be turned to
   for a given angle of the first. The outline and its edges are in gearShape.ts. */

export { MODULE, pitchRadius };
const STEP_TOOTH = 0.45;   // a tooth is centred this far (in tooth steps) from where its step starts
const STEP_GAP = 0.95;     // and the gap between two teeth this far

export interface Gear {
  group: THREE.Group;
  teeth: number;
  dispose(): void;
}

export async function buildGear(ink: Ink, teeth: number, thickness: number, spokes = 5, pause: Pause = noPause): Promise<Gear> {
  const shape = shapeOf(teeth, spokes);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: CURVE_SEGMENTS });
  geo.translate(0, 0, -thickness / 2);
  await pause(); // (a gear is two steps: the solid, then its edges)
  const root = pitchRadius(teeth) - 0.87 * MODULE;
  const hub = Math.max(0.9, root * 0.2);
  const mesh = new THREE.Mesh(geo, ink.solid());
  const face = (z: number) => mergeSegs([circleSegs(hub, 28, z), circleSegs(root - 0.45, 64, z)]);
  const segs = mergeSegs([gearEdges(shape, thickness, 38), face(thickness / 2 + 0.01), face(-thickness / 2 - 0.01)]);
  const lines = fatLines(segs, ink.lines({ width: 1.25, alpha: 0.85 }));
  const group = new THREE.Group();
  group.add(mesh, lines);
  return {
    group, teeth,
    dispose() { geo.dispose(); lines.geometry.dispose(); },
  };
}

/* the angle gear 2 must be turned to when gear 1 (teeth n1, at angle a1) meshes with it and gear 2 lies in direction `dir` (radians, from
   gear 1 to gear 2) */
export function meshAngle(n1: number, n2: number, a1: number, dir: number): number {
  const s2 = (Math.PI * 2) / n2;
  return dir + Math.PI + (n1 / n2) * (dir - a1) - (STEP_GAP + STEP_TOOTH) * s2;
}
