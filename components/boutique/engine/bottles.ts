import * as THREE from "three";
import type { LightBottleGeo } from "./assets";
import { bottleMaterial, type Shared } from "./materials";
import type { Layout } from "./types";

/* The bottles standing in the shop (676 of them). One InstancedMesh per bottle type and detail level: each frame the bottles that are in view are
   sorted into a near and a far version by distance, so the shelves behind you cost nothing and the far ones are cheap. Each bottle carries the
   colour of the light on its shelf (baked in Blender) and a hover flag. */

export interface Item {
  idx: number; key: string; name: string;
  x: number; y: number; z: number; rot: number; scale: number;
  light: [number, number, number];
  h: number; r: number;                  // height and radius, already scaled
}

const NEAR = 4.6;                        // metres: closer than this a bottle uses the detailed version

class Slot {
  mesh: THREE.InstancedMesh;
  light: THREE.InstancedBufferAttribute;
  hover: THREE.InstancedBufferAttribute;
  n = 0;
  constructor(geo: THREE.BufferGeometry, mat: THREE.Material, cap: number) {
    const g = geo.clone();
    this.light = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
    this.hover = new THREE.InstancedBufferAttribute(new Float32Array(cap), 1);
    this.light.setUsage(THREE.DynamicDrawUsage); this.hover.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute("aLight", this.light);
    g.setAttribute("aHover", this.hover);
    this.mesh = new THREE.InstancedMesh(g, mat, cap);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;       // the instances are culled one by one in update()
    this.mesh.count = 0;
  }
  push(it: Item, hovered: boolean) {
    const i = this.n++, m = this.mesh.instanceMatrix.array as Float32Array, c = Math.cos(it.rot) * it.scale, s = Math.sin(it.rot) * it.scale, o = i * 16;
    m[o] = c; m[o + 1] = 0; m[o + 2] = -s; m[o + 3] = 0;
    m[o + 4] = 0; m[o + 5] = it.scale; m[o + 6] = 0; m[o + 7] = 0;
    m[o + 8] = s; m[o + 9] = 0; m[o + 10] = c; m[o + 11] = 0;
    m[o + 12] = it.x; m[o + 13] = it.y; m[o + 14] = it.z; m[o + 15] = 1;
    const l = this.light.array as Float32Array;
    l[i * 3] = it.light[0]; l[i * 3 + 1] = it.light[1]; l[i * 3 + 2] = it.light[2];
    (this.hover.array as Float32Array)[i] = hovered ? 1 : 0;
  }
  begin() { this.n = 0; }
  end() {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true; this.light.needsUpdate = true; this.hover.needsUpdate = true;
  }
}

export class BottleField {
  group = new THREE.Group();
  items: Item[] = [];
  hovered = -1;
  private slots: Record<string, { near: Slot[]; far: Slot[] }> = {};
  private frustum = new THREE.Frustum();
  private pv = new THREE.Matrix4();
  private lastKey = "";
  private shared: Shared;

  constructor(layout: Layout, near: Record<string, LightBottleGeo>, far: Record<string, LightBottleGeo>, shared: Shared, envHeight: number) {
    this.shared = shared;
    const solid = bottleMaterial(shared, envHeight, false), clear = bottleMaterial(shared, envHeight, true);
    const count: Record<string, number> = {};
    for (const r of layout.rows) { const k = layout.keys[r[0]]; count[k] = (count[k] ?? 0) + 1; }
    for (const k of layout.keys) {
      const cap = count[k] ?? 0;
      const make = (g: Record<string, LightBottleGeo>) => {
        const out: Slot[] = [];
        if (g[k]?.solid) out.push(new Slot(g[k].solid!, solid, cap));
        if (g[k]?.clear) out.push(new Slot(g[k].clear!, clear, cap));
        return out;
      };
      const s = { near: make(near), far: make(far) };
      this.slots[k] = s;
      for (const sl of [...s.near, ...s.far]) { sl.mesh.renderOrder = sl.mesh.material === clear ? 3 : 0; this.group.add(sl.mesh); }
    }
    layout.rows.forEach((r, idx) => {
      const key = layout.keys[r[0]], g = near[key];
      this.items.push({ idx, key, name: r[9], x: r[1], y: r[2], z: r[3], rot: r[4], scale: r[5], light: [r[6], r[7], r[8]], h: (g?.height ?? 0.12) * r[5], r: (g?.halfW ?? 0.03) * r[5] });
    });
  }

  /** Sorts the bottles in view into their detail levels. Skips the work when nothing has changed since the last frame. */
  update(camera: THREE.Camera) {
    camera.updateMatrixWorld();
    const e = camera.matrixWorld.elements;
    const key = [e[12], e[13], e[14], e[0], e[2], e[4], e[6], e[8], e[10], this.hovered].map((v) => v.toFixed(3)).join(",");
    if (key === this.lastKey) return;
    this.lastKey = key;
    this.pv.multiplyMatrices((camera as THREE.PerspectiveCamera).projectionMatrix, camera.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.pv);
    const cx = e[12], cy = e[13], cz = e[14];
    for (const k in this.slots) for (const s of [...this.slots[k].near, ...this.slots[k].far]) s.begin();
    const sph = new THREE.Sphere();
    for (const it of this.items) {
      sph.center.set(it.x, it.y + it.h / 2, it.z); sph.radius = it.h * 0.6 + 0.02;
      if (!this.frustum.intersectsSphere(sph)) continue;
      const dx = it.x - cx, dy = it.y - cy, dz = it.z - cz;
      const lod = dx * dx + dy * dy + dz * dz < NEAR * NEAR ? "near" : "far";
      for (const s of this.slots[it.key][lod]) s.push(it, it.idx === this.hovered);
    }
    for (const k in this.slots) for (const s of [...this.slots[k].near, ...this.slots[k].far]) s.end();
  }

  /** The bottle the ray passes through, if any within `max` metres (a vertical stick of the bottle's radius, a little fattened). */
  pick(origin: THREE.Vector3, dir: THREE.Vector3, max: number): { item: Item; dist: number } | null {
    let best: { item: Item; dist: number } | null = null;
    for (const it of this.items) {
      const dx = it.x - origin.x, dz = it.z - origin.z;
      if (dx * dx + dz * dz > (max + 0.2) * (max + 0.2)) continue;
      // closest approach of the ray to the segment (it.x, it.y .. it.y + h, it.z)
      const t = ((it.x - origin.x) * dir.x + (it.y + it.h * 0.5 - origin.y) * dir.y + (it.z - origin.z) * dir.z);
      if (t < 0.1 || t > max) continue;
      const px = origin.x + dir.x * t, py = origin.y + dir.y * t, pz = origin.z + dir.z * t;
      const dy = Math.max(it.y, Math.min(py, it.y + it.h)) - py;
      const ddx = px - it.x, ddz = pz - it.z;
      const rr = it.r * 1.25 + 0.012 + t * 0.006;
      if (ddx * ddx + ddz * ddz + dy * dy < rr * rr && (!best || t < best.dist)) best = { item: it, dist: t };
    }
    return best;
  }

  /** A loose copy of one bottle (its near version) to be carried in a hand: the same geometry and materials as the shelf ones, one instance. */
  makeHeld(key: string): { group: THREE.Group; height: number; dispose(): void } | null {
    const s = this.slots[key];
    if (!s) return null;
    const group = new THREE.Group();
    const it = this.items.find((i) => i.key === key);
    const fake: Item = { idx: -1, key, name: "held", x: 0, y: 0, z: 0, rot: 0, scale: it?.scale ?? 1, light: [0.62, 0.47, 0.3], h: it?.h ?? 0.14, r: it?.r ?? 0.03 };
    const mine: Slot[] = [];
    for (const sl of s.near) {
      const h = new Slot(sl.mesh.geometry, sl.mesh.material as THREE.Material, 1);
      h.begin(); h.push(fake, false); h.end();
      h.mesh.renderOrder = sl.mesh.renderOrder;
      group.add(h.mesh); mine.push(h);
    }
    return { group, height: fake.h, dispose: () => { for (const h of mine) h.mesh.geometry.dispose(); } };
  }

  setHover(idx: number) { if (idx !== this.hovered) { this.hovered = idx; this.lastKey = ""; } }
  dispose() { this.group.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).geometry.dispose(); }); }
}
