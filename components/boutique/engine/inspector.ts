import * as THREE from "three";
import { BRAND_CAPS, byKey } from "@/lib/boutique-data";
import { detailGeometry, fetchBin, type DetailPartGeo } from "./assets";
import { labelTexture } from "./signs";
import type { Manifest, PartInfo } from "./types";

/* The close-up viewer: one bottle at full detail (thousands of triangles, real glass that bends the light), standing on a black marble plinth in a
   little studio. The shop is not drawn while it is open. Drag to turn the bottle, scroll or pinch to come closer. The studio's "lights" are
   a few glowing panels baked into a reflection picture (three's PMREM), which is what makes glass and gold look like glass and gold. */

const lin = (c: number[]) => new THREE.Color().setRGB(c[0], c[1], c[2], THREE.LinearSRGBColorSpace);

export class Inspector {
  active = false;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(28, 1, 0.01, 10);
  private holder = new THREE.Group();          // turned by the visitor
  private bottle = new THREE.Group();
  private built = false;
  private cache = new Map<string, DetailPartGeo[]>();
  private yaw = 0.6; private pitch = 0.12;
  private yawVel = 0;                          // radians a second: the bottle keeps turning a little after a flick
  private dragging = false;
  private zoomF = 1; private zoomT = 1;
  private idle = 0;
  private baseDist = 0.5;
  private w = 1; private h = 1; private insetL = 0; private insetB = 0;
  private fitW = 0.1;
  private mid = new THREE.Vector3();
  private env: THREE.WebGLRenderTarget | null = null;
  private owned: THREE.Material[] = [];
  private bgTex: THREE.CanvasTexture | null = null;

  constructor(private renderer: THREE.WebGLRenderer, private man: Manifest) {}

  private build() {
    if (this.built) return;
    this.built = true;
    // the studio's light, as a picture
    const studio = new THREE.Scene();
    const room = new THREE.Mesh(new THREE.BoxGeometry(8, 6, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.018, 0.013, 0.01), side: THREE.BackSide }));
    studio.add(room);
    const panel = (w: number, h: number, c: [number, number, number], x: number, y: number, z: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...c), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0.3, 0); studio.add(m); return m;
    };
    panel(4.6, 2.8, [2.7, 2.35, 1.9], 0.5, 1.4, 3.0);           // a big soft box in front: the gradient on a bottle's flat face
    panel(0.9, 3.4, [9.5, 8.4, 6.8], -2.7, 1.3, 1.5);          // a tall warm strip on the left: the bright vertical edge of the glass
    panel(0.7, 3.4, [6.0, 6.8, 8.0], 2.9, 1.3, -0.8);          // a cool strip on the right, for the other edge
    panel(2.4, 2.4, [4.2, 3.5, 2.7], 0.3, 3.2, 0.2);            // the top light
    panel(6.0, 6.0, [0.36, 0.2, 0.1], 0, -2.6, 0);              // warm bounce from the plinth side
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.env = pmrem.fromScene(studio, 0.03);
    pmrem.dispose();
    studio.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } });
    this.scene.environment = this.env.texture;

    // the backdrop: warm glow behind, dark at the edges
    const cv = document.createElement("canvas"); cv.width = 512; cv.height = 512;
    const g = cv.getContext("2d")!;
    const gr = g.createRadialGradient(256, 215, 6, 256, 256, 400);
    gr.addColorStop(0, "#d6c19a"); gr.addColorStop(0.22, "#9b7c52"); gr.addColorStop(0.5, "#3d2a19"); gr.addColorStop(0.8, "#120c07"); gr.addColorStop(1, "#060403");
    g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
    this.bgTex = new THREE.CanvasTexture(cv); this.bgTex.colorSpace = THREE.SRGBColorSpace;
    this.scene.background = this.bgTex;

    // the plinth: black marble with a thin brass ring
    const marble = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(0.012, 0.012, 0.016), roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.07, envMapIntensity: 0.8 });
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.112, 0.03, 96), marble);
    plinth.position.y = -0.015;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.0016, 10, 128), new THREE.MeshStandardMaterial({ color: lin([0.86, 0.64, 0.30]), metalness: 1, roughness: 0.2 }));
    ring.rotation.x = Math.PI / 2; ring.position.y = -0.0005;
    this.scene.add(plinth, ring, this.holder);
    this.holder.add(this.bottle);
    this.owned.push(marble, ring.material as THREE.Material);
  }

  private material(p: PartInfo, key: string, geo: THREE.BufferGeometry): THREE.Material {
    const col = lin(p.col);
    if (p.role === "glass") {
      const thin = !p.liquid;
      const m = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(1, 1, 1), transmission: 1, ior: p.ior || 1.5, roughness: Math.min(0.18, Math.max(0.015, p.rough * 0.6)), metalness: 0,
        thickness: p.liquid ? 0.05 : 0.016, attenuationColor: col, attenuationDistance: p.liquid ? 0.05 : p.clear ? 0.7 : 0.014, specularIntensity: 1, envMapIntensity: 1.15,
      });
      void thin;
      return m;
    }
    const nm = p.name.toLowerCase();
    if (nm.includes("label")) {
      const pr = byKey(key);
      geo.computeBoundingBox();
      const bb = geo.boundingBox!;
      const pos = geo.getAttribute("position"), nor = geo.getAttribute("normal");
      const uv = new Float32Array(pos.count * 2), w = bb.max.x - bb.min.x, h = bb.max.y - bb.min.y;
      for (let i = 0; i < pos.count; i++) { if (nor.getZ(i) > 0.5) { uv[i * 2] = (pos.getX(i) - bb.min.x) / w; uv[i * 2 + 1] = (pos.getY(i) - bb.min.y) / h; } }
      geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      const map = labelTexture(BRAND_CAPS, `No. ${Number(key.slice(1))}`, pr?.name ?? "", "#2a1d12", "#e9e0cc");
      map.flipY = true;
      // "transparent" only so that it is drawn after the glass: the glass refracts what was drawn before it, and would show a second, shifted label
      return new THREE.MeshStandardMaterial({ map, roughness: 0.7, metalness: 0, transparent: true });
    }
    if (nm.includes("lacquer")) return new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.18, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03 });
    if (nm.includes("porcelain")) return new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.22, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.05 });
    if (nm.includes("walnut")) return new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.38, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.2 });
    return new THREE.MeshStandardMaterial({ color: col, metalness: p.metal, roughness: Math.max(0.05, p.rough) });
  }

  async open(key: string) {
    this.build();
    const d = this.man.bottles.detail[key];
    if (!d) throw new Error("no bottle " + key);
    let parts = this.cache.get(key);
    if (!parts) { parts = detailGeometry(d, await fetchBin(d.bin)); this.cache.set(key, parts); }
    // replace the bottle
    for (const c of [...this.bottle.children]) { this.bottle.remove(c); }
    this.owned.splice(2).forEach((m) => m.dispose());
    for (const { info, geo } of parts) {
      const mat = this.material(info, key, geo);
      this.owned.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = info.role === "glass" ? 2 : 0;
      this.bottle.add(mesh);
    }
    const bh = d.height, bw = d.halfW * 2;
    this.mid.set(0, bh * 0.5, 0);
    this.fit(bh, bw);
    this.reset();
    this.active = true;
  }

  close() { this.active = false; this.dragging = false; }

  /** The picture's size, and how much of its left edge (a side panel) or bottom edge (a sheet) is covered: the bottle is centred in what is left. */
  resize(w: number, h: number, left = this.insetL, bottom = this.insetB) {
    this.w = w; this.h = h; this.insetL = left; this.insetB = bottom;
    this.camera.aspect = w / h;
    if (left > 0 || bottom > 0) this.camera.setViewOffset(w, h, -left / 2, bottom / 2, w, h); else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
    if (this.active) this.fit(this.mid.y * 2, this.fitW);
  }
  private fit(bh: number, bw: number) {
    this.fitW = bw;
    const t = Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2);
    const fv = Math.max(0.3, (this.h - this.insetB) / this.h), fh = Math.max(0.3, (this.w - this.insetL) / this.w);
    this.baseDist = Math.max(bh / (2 * 0.62 * t * fv), (bw * 1.5) / (2 * t * this.camera.aspect * fh)) + 0.03;
  }
  /** A drag of dx, dy pixels. */
  rotate(dx: number, dy: number) {
    this.dragging = true; this.idle = 0;
    this.yaw += dx * 0.009;
    this.pitch = Math.max(-0.55, Math.min(0.75, this.pitch + dy * 0.005));
    this.yawVel = this.yawVel * 0.5 + dx * 0.009 * 60 * 0.5;
  }
  release() { this.dragging = false; }
  zoom(d: number) { this.zoomT = Math.max(0.34, Math.min(1.6, this.zoomT * Math.exp(d * 0.0012))); this.idle = 0; }
  reset() { this.yaw = 0.55; this.pitch = 0.1; this.yawVel = 0; this.dragging = false; this.zoomF = this.zoomT = 1; this.idle = 0; }

  update(dt: number) {
    this.idle += dt;
    if (this.dragging) this.yawVel *= Math.exp(-dt * 14);                // held still: no flick left
    else { this.yaw += this.yawVel * dt; this.yawVel *= Math.exp(-dt * 3.2); }
    if (!this.dragging && this.idle > 3) this.yaw += dt * 0.28;
    this.zoomF += (this.zoomT - this.zoomF) * (1 - Math.exp(-dt * 9));
    this.holder.rotation.set(0, this.yaw, 0);
    const dist = this.baseDist * this.zoomF;
    const cy = this.mid.y + Math.sin(this.pitch) * dist * 0.5;
    this.camera.position.set(0, cy, Math.cos(this.pitch * 0.5) * dist);
    this.camera.lookAt(this.mid);
  }

  render(r: THREE.WebGLRenderer) { r.render(this.scene, this.camera); }

  dispose() {
    this.owned.forEach((m) => m.dispose());
    this.cache.forEach((ps) => ps.forEach((p) => p.geo.dispose()));
    this.env?.dispose(); this.bgTex?.dispose();
  }
}
