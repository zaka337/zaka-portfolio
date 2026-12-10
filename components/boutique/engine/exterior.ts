import * as THREE from "three";
import { glassMaterial, metalMaterial, skyMaterial, stoneMaterial, type Shared } from "./materials";
import { DOOR, PLAZA, PORTAL } from "./layout";
import { BRAND_CAPS } from "@/lib/boutique-data";
import { textPlane } from "./signs";

/* Outside: the night plaza, the stone front with its glass portal and sliding doors, street lamps, planters and hedges, the sky.
   Everything is simple shapes; the atmosphere is the lit shop front mirrored in the wet-looking ground. */

export const FRONT_TOP = 5.6;        // the stone front is taller than the shop behind it
const BRASS: [number, number, number] = [0.86, 0.64, 0.30];

export interface Exterior {
  group: THREE.Group;
  ground: THREE.Mesh;                 // samples the live reflection, so it is hidden while the reflection is drawn
  sky: THREE.Mesh;
  doors: Doors;
  lampLights: THREE.Vector3[];
}

export class Doors {
  group = new THREE.Group();
  left = new THREE.Group();
  right = new THREE.Group();
  open = 0;
  private target = 0;
  constructor(glass: THREE.Material, brass: THREE.Material) {
    for (const [leaf, sign] of [[this.left, -1], [this.right, 1]] as const) {
      const w = DOOR.half, h = DOOR.top;
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glass);
      pane.position.set(sign * w / 2, h / 2, DOOR.z);
      leaf.add(pane);
      const bar = (bw: number, bh: number, x: number, y: number) => {
        const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.05), brass);
        b.position.set(x, y, DOOR.z); leaf.add(b);
      };
      bar(0.045, h, sign * 0.0225, h / 2); bar(0.045, h, sign * (w - 0.0225), h / 2);          // stiles
      bar(w, 0.05, sign * w / 2, 0.025); bar(w, 0.05, sign * w / 2, h - 0.025);                // rails
      const pull = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.9, 0.03), brass);              // a tall brass handle on each leaf
      pull.position.set(sign * 0.12, 1.1, DOOR.z + 0.06); leaf.add(pull);
      this.group.add(leaf);
    }
  }
  /** Opens when someone is in front of them (outside or inside), closes when they leave. Returns the openness 0..1. */
  update(dt: number, px: number, pz: number) {
    const near = Math.abs(px) < 2.3 && pz > -2.6 && pz < 3.6;
    this.target = near ? 1 : 0;
    const speed = near ? 1.25 : 0.8;
    this.open += Math.sign(this.target - this.open) * Math.min(Math.abs(this.target - this.open), dt * speed);
    const e = this.open * this.open * (3 - 2 * this.open);                  // ease in and out
    this.left.position.x = -e * 1.16;
    this.right.position.x = e * 1.16;
    return this.open;
  }
  get moving() { return this.open > 0.001 && this.open < 0.999; }
  get wantsOpen() { return this.target > 0.5; }
}

function glowSprite(strength: number): THREE.Sprite {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,226,170,1)"); gr.addColorStop(0.18, "rgba(255,196,120,0.55)"); gr.addColorStop(0.5, "rgba(255,160,80,0.14)"); gr.addColorStop(1, "rgba(255,140,60,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: new THREE.Color(strength, strength, strength) });
  return new THREE.Sprite(m);
}

export function buildExterior(shared: Shared, envHeight: number): Exterior {
  const group = new THREE.Group();
  const lamps: Array<[number, number, number]> = [[-6.2, 3.6, 3.6], [6.2, 3.6, 3.6], [-6.2, 3.6, 9.5], [6.2, 3.6, 9.5]];
  const pools = lamps.map(([x, , z]) => [x, 0.05, z, 3.2] as [number, number, number, number]);
  const spill = { at: [0, 1.9, 0.6] as [number, number, number], k: 1.1, reach: 6.5 };

  const brass = metalMaterial(shared, BRASS, 0.24, envHeight);
  const glass = glassMaterial(shared, envHeight);
  const stone = (opts: Partial<Parameters<typeof stoneMaterial>[1]> = {}) => stoneMaterial(shared, { base: [0.045, 0.042, 0.04], rough: 0.4, spec: 0.5, ambient: 0.012, spill, pools, poolK: 0.6, ...opts }, envHeight);
  const add = (m: THREE.Object3D, x: number, y: number, z: number) => { m.position.set(x, y, z); group.add(m); return m; };
  const box = (w: number, h: number, d: number, mat: THREE.Material) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);

  // ---- the ground: dark paving, wet-looking, with the lit front mirrored in it
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 52), stoneMaterial(shared, {
    base: [0.05, 0.05, 0.055], rough: 0.2, spec: 1.0, ambient: 0.010, pools, poolK: 0.9, spill: { at: [0, 0.4, 0.8], k: 1.5, reach: 7.5 }, paving: true, mirror: true,
  }, envHeight));
  ground.rotation.x = -Math.PI / 2;
  add(ground, 0, 0, 26.38);

  // ---- the stone front, either side of and above the glass portal
  const fm = stone({ flute: 9, grain: 0.18 });
  const th = 0.16, zf = 0.38 - th / 2;                                      // a thin slab: only the outer face can be seen
  add(box(17 + PORTAL.x0, FRONT_TOP, th, fm), (-17 + PORTAL.x0) / 2, FRONT_TOP / 2, zf);
  add(box(17 - PORTAL.x1, FRONT_TOP, th, fm), (17 + PORTAL.x1) / 2, FRONT_TOP / 2, zf);
  add(box(PORTAL.x1 - PORTAL.x0, FRONT_TOP - PORTAL.top, th, fm), 0, (FRONT_TOP + PORTAL.top) / 2, zf);
  // the way the building turns the corner on each side (so nothing looks hollow from a side angle)
  add(box(0.3, FRONT_TOP, 1.2, fm), -17, FRONT_TOP / 2, 0.0);
  add(box(0.3, FRONT_TOP, 1.2, fm), 17, FRONT_TOP / 2, 0.0);

  // ---- the portal: brass frame, a fixed glass front, two sliding leaves
  const frame = (w: number, h: number, x: number, y: number) => add(box(w, h, 0.34, brass), x, y, 0.19);
  frame(0.09, PORTAL.top, PORTAL.x0, PORTAL.top / 2); frame(0.09, PORTAL.top, PORTAL.x1, PORTAL.top / 2);
  frame(PORTAL.x1 - PORTAL.x0 + 0.09, 0.09, 0, PORTAL.top);
  frame(0.06, PORTAL.top, -1.2, PORTAL.top / 2); frame(0.06, PORTAL.top, 1.2, PORTAL.top / 2);
  frame(PORTAL.x1 - PORTAL.x0, 0.05, 0, DOOR.top);
  frame(PORTAL.x1 - PORTAL.x0, 0.05, 0, 0.025);
  const glassAt = (x: number, y: number, w: number, h: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glass); return add(m, x, y, 0.22); };
  glassAt(-1.9, DOOR.top / 2, 1.4, DOOR.top); glassAt(1.9, DOOR.top / 2, 1.4, DOOR.top);
  glassAt(0, (DOOR.top + PORTAL.top) / 2, PORTAL.x1 - PORTAL.x0, PORTAL.top - DOOR.top);
  const doors = new Doors(glass, brass);
  group.add(doors.group);

  // the brass threshold
  add(box(PORTAL.x1 - PORTAL.x0, 0.012, 0.42, brass), 0, 0.006, 0.17);

  // ---- the name over the door, lit
  const sign = textPlane(BRAND_CAPS, { width: 5.2, height: 1.0, px: 300, size: 0.46, tracking: 0.42, color: "#f6dca0", glow: "#ffb25a", strength: 2.0 });
  add(sign, 0, 4.55, 0.395);
  const tag = textPlane("MAISON DE PARFUM", { width: 4.0, height: 0.3, px: 300, size: 0.1, tracking: 0.7, color: "#f0cf8e", glow: "#ffb25a", strength: 1.5 });
  add(tag, 0, 3.98, 0.395);
  const fascia = box(5.4, 0.012, 0.02, brass);                                     // a thin brass rule above the sign
  add(fascia, 0, 3.74, 0.39);
  const halo = glowSprite(0.55); halo.scale.set(9, 2.6, 1); add(halo, 0, 4.4, 0.6);

  // ---- street lamps
  const lampLights: THREE.Vector3[] = [];
  const poleMat = metalMaterial(shared, [0.04, 0.04, 0.045], 0.35, envHeight);
  for (const [x, y, z] of lamps) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, y, 12), poleMat);
    add(pole, x, y / 2, z);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.18, 16), brass); add(foot, x, 0.09, z);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 6.2, 3.6) }));
    add(head, x, y + 0.2, z);
    const gl = glowSprite(0.8); gl.scale.set(2.4, 2.4, 1); add(gl, x, y + 0.2, z);
    lampLights.push(new THREE.Vector3(x, y, z));
  }

  // ---- planters beside the door, boxwood balls on top
  const planterMat = stone({ base: [0.035, 0.033, 0.032], grain: 0.25 });
  const leafMat = stone({ base: [0.012, 0.034, 0.014], grain: 0.45, spec: 0.1 });
  for (const x of [-3.4, 3.4]) {
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.7, 32), planterMat), x, 0.35, 1.7);
    add(box(0.9, 0.03, 0.9, brass), x, 0.7, 1.7);
    add(new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16), leafMat), x, 1.15, 1.7);
  }

  // ---- hedges round the plaza, and the plaza's edge
  const hedge = stone({ base: [0.010, 0.028, 0.012], grain: 0.5, spec: 0.05 });
  const hh = 1.1;
  add(box(0.9, hh, PLAZA.z1 - 0.4, hedge), PLAZA.x0 - 0.45, hh / 2, (PLAZA.z1 + 0.4) / 2);
  add(box(0.9, hh, PLAZA.z1 - 0.4, hedge), PLAZA.x1 + 0.45, hh / 2, (PLAZA.z1 + 0.4) / 2);
  add(box(PLAZA.x1 - PLAZA.x0 + 1.8, hh, 0.9, hedge), 0, hh / 2, PLAZA.z1 + 0.45);

  // ---- sky
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), skyMaterial());
  sky.frustumCulled = false; sky.renderOrder = 1000;      // drawn last of the opaque things, so it is only worked out where nothing else is in front
  group.add(sky);

  return { group, ground, sky, doors, lampLights };
}
