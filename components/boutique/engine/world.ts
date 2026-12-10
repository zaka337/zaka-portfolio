import * as THREE from "three";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";
import { chunkGeometry, fetchBin, fetchBitmap, lightBottles } from "./assets";
import { BottleField } from "./bottles";
import { buildExterior, type Exterior } from "./exterior";
import { BRAND_CAPS } from "@/lib/boutique-data";
import { DEPTH, H, HW, PORTAL } from "./layout";
import { glassMaterial, glowMaterial, litMaterial, makeShared, metalMaterial, planeMaterial, type Shared } from "./materials";
import { stationScreen, textPlane } from "./signs";
import type { Manifest } from "./types";

/* Builds the whole scene from the manifest: the Blender room (chunks and light pictures), the bottles, the plaza and the front. */

export interface World {
  scene: THREE.Scene;
  shared: Shared;
  envTexture: THREE.Texture;
  envHeight: number;
  field: BottleField;
  exterior: Exterior;
  floor: THREE.Mesh;
  mirrorHidden: THREE.Object3D[];
  stats: { chunks: number; triangles: number; bytes: number };
  dispose(): void;
}

const WARM: [number, number, number] = [1.0, 0.66, 0.36];
const WARM_SOFT: [number, number, number] = [1.0, 0.78, 0.55];

const quad = (a: number[], b: number[], c: number[], d: number[]) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.computeBoundingSphere();
  return g;
};
const toPage = (v: number[]) => new THREE.Vector3(v[0], v[2], -v[1]);        // Blender (x, y, z up) -> the page's (x, up, -y)

function texFromBitmap(b: ImageBitmap, o: { srgb?: boolean; repeat?: "mirror" | "repeat" | "clamp"; mips?: boolean; aniso?: number }): THREE.Texture {
  const t = new THREE.Texture(b);
  t.flipY = false;
  t.colorSpace = o.srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  const w = o.repeat === "mirror" ? THREE.MirroredRepeatWrapping : o.repeat === "repeat" ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.wrapS = t.wrapT = w;
  t.generateMipmaps = !!o.mips;
  t.minFilter = o.mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = o.aniso ?? 1;
  t.needsUpdate = true;
  return t;
}

export async function buildWorld(renderer: THREE.WebGLRenderer, man: Manifest, report: (p: number, label: string) => void, lite: boolean): Promise<World> {
  // ---- download everything at once, with one progress bar
  const weights: Record<string, number> = { static: 0.52, planes: 0.1, tex: 0.12, probe: 0.06, near: 0.1, far: 0.1 };
  const prog: Record<string, number> = {};
  const tell = (k: string, f: number) => { prog[k] = f; report(Object.entries(weights).reduce((s, [n, w]) => s + w * (prog[n] ?? 0), 0) * 0.85, "Carrying the shop in"); };
  const counted = <T,>(k: string, items: number, f: (done: () => void) => Promise<T>) => { let n = 0; return f(() => tell(k, ++n / items)); };
  const bytes = (k: string) => (buf: Promise<ArrayBuffer>) => buf.then((b) => { tell(k, 1); return b; });

  const planeNames = Object.keys(man.planes);
  const texNames = ["floor", "walnut", "nero", "champagne"] as const;
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const [staticBuf, planeBitmaps, texBitmaps, hdr, nearBuf, farBuf] = await Promise.all([
    bytes("static")(fetchBin(man.static.bin, (got) => tell("static", Math.min(0.98, got / (3.3e6))))),
    counted("planes", planeNames.length, (done) => Promise.all(planeNames.map((n) => fetchBitmap(man.planes[n].url).then((b) => { done(); return b; })))),
    counted("tex", texNames.length, (done) => Promise.all(texNames.map((n) => fetchBitmap(man.tex[n]).then((b) => { done(); return b; })))),
    new HDRLoader().loadAsync(man.probe).then((t) => { tell("probe", 1); return t; }),
    bytes("near")(fetchBin(man.bottles.near.bin)),
    bytes("far")(fetchBin(man.bottles.far.bin)),
  ]);

  report(0.88, "Setting the lights");

  // ---- the reflection picture, filtered by roughness (three's PMREM)
  const pmrem = new THREE.PMREMGenerator(renderer);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  const rt = pmrem.fromEquirectangular(hdr);
  const envHeight = rt.height;
  const envTexture = rt.texture;
  pmrem.dispose(); hdr.dispose();

  const shared = makeShared(man.lmMax);
  shared.env.value = envTexture;

  // ---- pictures
  const planeTex: Record<string, THREE.Texture> = {};
  planeNames.forEach((n, i) => { planeTex[n] = texFromBitmap(planeBitmaps[i], { srgb: false }); });
  const tex: Record<string, THREE.Texture> = {};
  texNames.forEach((n, i) => { tex[n] = texFromBitmap(texBitmaps[i], { srgb: true, repeat: n === "floor" ? "clamp" : "mirror", mips: true, aniso }); });

  // ---- materials
  const P = (name: string) => {
    const p = man.planes[name];
    return { light: planeTex[name], origin: toPage(p.origin), ax: toPage(p.u), ay: toPage(p.v), su: p.su, sv: p.sv };
  };
  const wb = P("wall_b");
  const mats: Record<string, THREE.Material> = {
    walnut: litMaterial(shared, { albedo: [1, 1, 1], tex: tex.walnut, texMetres: 1.2, rough: 0.4, spec: 0.35, grainUp: true }, envHeight),
    walnut_back: litMaterial(shared, { albedo: [1, 1, 1], tex: tex.walnut, texMetres: 1.2, rough: 0.4, spec: 0.3, grainUp: true, planar: { u: wb.light, origin: wb.origin, ax: wb.ax, ay: wb.ay, su: wb.su, sv: wb.sv } }, envHeight),
    dark_marble: litMaterial(shared, { albedo: [1, 1, 1], tex: tex.nero, texMetres: 1.2, rough: 0.05, spec: 1.0 }, envHeight),
    cream_marble: litMaterial(shared, { albedo: [1, 1, 1], tex: tex.champagne, texMetres: 1.2, rough: 0.06, spec: 0.9 }, envHeight),
    leather: litMaterial(shared, { albedo: [0.20, 0.085, 0.04], rough: 0.42, spec: 0.5 }, envHeight),
    rug: litMaterial(shared, { albedo: [0.19, 0.15, 0.11], rough: 1, spec: 0 }, envHeight),
    brass: metalMaterial(shared, [0.86, 0.64, 0.30], 0.24, envHeight),
    dark: metalMaterial(shared, [0.02, 0.02, 0.022], 0.35, envHeight),
    glass: glassMaterial(shared, envHeight),
    led: glowMaterial(WARM, 14), panel: glowMaterial([1, 0.72, 0.44], 0.55), cove: glowMaterial(WARM, 7), downlight: glowMaterial([1, 0.86, 0.66], 30),
    ring: glowMaterial(WARM_SOFT, 12), shade: glowMaterial([1, 0.78, 0.5], 1.6), letters: glowMaterial([1, 0.8, 0.52], 4),
    sign: glowMaterial([1.0, 0.52, 0.22], 0.62, { cx: 0, cy: 2.3, sx: 1 / 1.8, sy: 1 / 1.7, centre: 0.62, edge: 0.09, r1: 1.25 }),
  };

  const scene = new THREE.Scene();
  const mirrorHidden: THREE.Object3D[] = [];
  let triangles = 0;

  // ---- the room's furniture and fittings, as the chunks Blender cut
  const room = new THREE.Group();
  for (const c of man.static.chunks) {
    const m = mats[c.cls];
    if (!m) { console.warn("[boutique] no material for", c.cls); continue; }
    const mesh = new THREE.Mesh(chunkGeometry(c, staticBuf), m);
    mesh.position.set(c.min[0], c.min[1], c.min[2]);
    mesh.scale.set(c.size[0], c.size[1], c.size[2]);
    mesh.updateMatrix(); mesh.matrixAutoUpdate = false;
    mesh.name = c.cls;
    if (c.cls === "glass") mesh.renderOrder = 4;
    if (c.cls === "rug") mirrorHidden.push(mesh);          // lies flat on the floor: never seen in the floor's reflection, and 95 000 triangles
    triangles += c.m;
    room.add(mesh);
  }
  scene.add(room);

  // ---- the big flat surfaces, drawn from the light pictures
  const FL = man.texInfo.floor;
  const z0 = 0.38, zb = -DEPTH;
  const planes = new THREE.Group();
  const addPlane = (name: string, geo: THREE.BufferGeometry, mat: THREE.Material) => { const m = new THREE.Mesh(geo, mat); m.name = name; planes.add(m); return m; };
  const floor = addPlane("floor", quad([-HW, 0, z0], [HW, 0, z0], [HW, 0, zb], [-HW, 0, zb]), planeMaterial(shared, {
    ...P("floor"), albedo: [1, 1, 1], tex: { map: tex.floor, kind: "floor", floor: { origin: [FL.origin[0], FL.origin[1]], size: [FL.size[0], FL.size[1]] } }, rough: 0.07, spec: 1.7, mirror: true,
  }, envHeight));
  mirrorHidden.push(floor);
  addPlane("ceiling", quad([-HW, H, z0], [HW, H, z0], [HW, H, zb], [-HW, H, zb]), planeMaterial(shared, { ...P("ceiling"), albedo: [0.20, 0.17, 0.14], rough: 0.9, spec: 0 }, envHeight));
  const plaster = (name: string) => planeMaterial(shared, { ...P(name), albedo: [0.30, 0.26, 0.21], rough: 0.85, spec: 0.05 }, envHeight);
  addPlane("wall_l", quad([-HW, 0, z0], [-HW, 0, zb], [-HW, H, zb], [-HW, H, z0]), plaster("wall_l"));
  addPlane("wall_r", quad([HW, 0, z0], [HW, H, z0], [HW, H, zb], [HW, 0, zb]), plaster("wall_r"));
  addPlane("wall_b", quad([-HW, 0, zb + 0.04], [HW, 0, zb + 0.04], [HW, H, zb + 0.04], [-HW, H, zb + 0.04]),
    planeMaterial(shared, { ...P("wall_b"), albedo: [1, 1, 1], tex: { map: tex.walnut, kind: "swatch", metres: 1.2 }, rough: 0.4, spec: 0.3 }, envHeight));
  const wf = plaster("wall_f");                                       // the inside of the front wall, beside and above the glass
  addPlane("wall_f1", quad([-HW, 0, 0], [PORTAL.x0, 0, 0], [PORTAL.x0, H, 0], [-HW, H, 0]), wf);
  addPlane("wall_f2", quad([PORTAL.x1, 0, 0], [HW, 0, 0], [HW, H, 0], [PORTAL.x1, H, 0]), wf);
  addPlane("wall_f3", quad([PORTAL.x0, PORTAL.top, 0], [PORTAL.x1, PORTAL.top, 0], [PORTAL.x1, H, 0], [PORTAL.x0, H, 0]), wf);
  planes.children.forEach((m) => { ((m as THREE.Mesh).material as THREE.ShaderMaterial).side = THREE.DoubleSide; });
  scene.add(planes);

  // ---- lettering (drawn on canvases; the Blender scene has brass letters in a font that cannot be shipped)
  const lettering = new THREE.Group();
  const put = (m: THREE.Mesh, x: number, y: number, z: number, ry = 0) => { m.position.set(x, y, z); m.rotation.y = ry; lettering.add(m); return m; };
  put(textPlane(BRAND_CAPS, { width: 3.5, height: 0.8, px: 520, size: 0.27, tracking: 0.42, color: "#f5d994", edge: "rgba(90,40,10,0.55)", glow: "#ffb25a", strength: 1.0 }), 0, 2.55, -(DEPTH - 0.05) + 0.006);
  put(textPlane("MAISON DE PARFUM", { width: 3.4, height: 0.22, px: 520, size: 0.1, tracking: 0.95, color: "#fff0c4", edge: "rgba(70,30,5,0.6)", glow: "#ffb25a", strength: 1.7, weight: 600 }), 0, 1.95, -(DEPTH - 0.05) + 0.006);
  const areas: Array<[number, string, number]> = [[-1, "FOR HER", 3.85], [-1, "UNISEX", 7.65], [-1, "EXCLUSIVE", 10.5], [1, "FOR HIM", 3.85], [1, "NEW ARRIVALS", 7.65]];
  for (const [side, label, y] of areas) {
    put(textPlane(label, { width: 3.2, height: 0.3, px: 360, size: 0.13, tracking: 0.55, color: "#ffe3b0", glow: "#ffbb66", strength: 2.4, weight: 600 }), side * (HW - 0.012), 4.05, -y, side < 0 ? Math.PI / 2 : -Math.PI / 2);
  }
  put(textPlane("SCENT DISCOVERY", { width: 2.6, height: 0.3, px: 360, size: 0.1, tracking: 0.6, color: "#ffe3b0", glow: "#ffbb66", strength: 2.4, weight: 600 }), -3.0, 2.2, -0.012, Math.PI);
  // the discovery station's screen: Blender made it a plain glowing panel (tilted back 18 degrees), so the page lays a picture just in front of it
  // (it leans towards the front glass, so the picture goes on both faces: whichever side the visitor walks up on, they read it)
  const screen = stationScreen();
  screen.position.set(-3.0, 1.1332, -1.4202); screen.rotation.x = -Math.PI / 10;
  const screenBack = new THREE.Mesh(screen.geometry, screen.material);
  screenBack.position.set(-3.0, 1.1268, -1.4398); screenBack.rotation.set(-Math.PI / 10, Math.PI, 0);
  lettering.add(screen, screenBack);
  scene.add(lettering);

  // ---- the bottles
  const nearGeo = lightBottles(man.bottles.near, nearBuf), farGeo = lightBottles(man.bottles.far, farBuf);
  const field = new BottleField(man.layout, nearGeo, farGeo, shared, envHeight);
  scene.add(field.group);

  // ---- outside
  const exterior = buildExterior(shared, envHeight);
  scene.add(exterior.group);
  mirrorHidden.push(exterior.ground);

  report(0.95, "Polishing the floor");
  const stats = { chunks: man.static.chunks.length, triangles, bytes: staticBuf.byteLength };
  void lite;
  return {
    scene, shared, envTexture, envHeight, field, exterior, floor, mirrorHidden, stats,
    dispose() {
      scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); const mm = m.material; if (Array.isArray(mm)) mm.forEach((x) => x.dispose()); else mm.dispose(); } });
      Object.values(planeTex).forEach((t) => t.dispose()); Object.values(tex).forEach((t) => t.dispose());
      rt.dispose();
    },
  };
}
