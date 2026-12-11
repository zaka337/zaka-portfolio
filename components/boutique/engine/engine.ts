import * as THREE from "three";
import { Audio, createAudio } from "./audio";
import { AREAS, areaAt, EYE, HOTSPOTS, LOUNGE, START } from "./layout";
import { Mirror } from "./mirror";
import { Player } from "./player";
import { Inspector } from "./inspector";
import { buildWorld, type World } from "./world";
import type { EngineEvents, Focus, Manifest } from "./types";
import type { Salesman } from "./salesman";
import type { Owner } from "./owner";

/* The loop that ties the page together: it builds the world, walks the visitor round it, finds what they are looking at, draws the reflection and the
   scene, and watches the frame rate so a slower machine gets a lighter picture instead of a stutter. */

export type PlaceId = "entrance" | "station" | "table" | "checkout" | "lounge" | "her" | "him" | "unisex" | "exclusive" | "new" | "plaza";
/* Where "Go to" puts the visitor: a spot clear of the furniture, turned to look at the place. yaw 0 looks along -z (into the shop). */
const toward = (x: number, z: number, tx: number, tz: number): [number, number, number] => [x, z, Math.atan2(-(tx - x), -(tz - z))];
const PLACES: Record<PlaceId, [number, number, number]> = {
  plaza: [START.x, START.z, START.yaw],
  entrance: [0, -1.2, 0],
  station: toward(-3.0, -2.6, -3.0, -1.45),
  table: [0, -3.2, 0],
  checkout: toward(2.8, -9.7, 3.0, -10.9),
  lounge: toward(-1.3, -9.6, -2.3, -10.7),
  her: toward(-2.4, -3.6, -5, -5.4),
  unisex: toward(-2.4, -7.6, -5, -7.8),
  exclusive: toward(-2.3, -9.8, -4.9, -11.0),
  him: toward(2.4, -3.6, 5, -5.4),
  new: toward(2.4, -7.6, 5, -7.8),
};

const SOFTWARE = /SwiftShader|llvmpipe|Software|Basic Render|softpipe/i;

export interface Engine {
  canvas: HTMLCanvasElement;
  enter(sound: boolean): void;
  resume(): void;
  setUiOpen(open: boolean): void;
  inspect(key: string): Promise<void>;
  closeInspector(): void;
  /** Where the close-up bottle should sit, so a side panel does not cover it: pixels taken by a panel on the left, or by a sheet at the bottom. */
  inspectorInset(left: number, bottom: number): void;
  inspectorReset(): void;
  /** Draws n pictures one after another, waiting for the graphics card each time, and says how long they took in milliseconds (for testing the speed). */
  bench(n?: number): { median: number; mean: number; p90: number; w: number; h: number };
  teleport(id: PlaceId): void;
  /** For testing: the pieces of the running engine. */
  debug: { scene: THREE.Scene; renderer: THREE.WebGLRenderer; camera: THREE.PerspectiveCamera; mirror: Mirror; world: World; salesman: Salesman | null };
  /** Turns the sound on (making it the first time, which needs a click) or off. */
  setSound(on: boolean): boolean;
  setQuality(t: "auto" | 0 | 1 | 2 | 3): void;
  audio: Audio | null;
  /** The owner behind the counter (null on lite devices, or while he is still loading). */
  owner: Owner | null;
  player: Player;
  pose(): { x: number; z: number; yaw: number };
  info(): Record<string, unknown>;
  dispose(): void;
}

export async function createEngine(canvas: HTMLCanvasElement, man: Manifest, ev: EngineEvents, liteWanted: boolean): Promise<Engine> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !liteWanted, powerPreference: "high-performance", alpha: false, stencil: false });
  const gl = renderer.getContext();
  const dbg = gl.getExtension("WEBGL_debug_renderer_info");
  const gpu = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
  const software = SOFTWARE.test(gpu);
  const lite = liteWanted || software;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(0x000000, 1);
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); ev.onFail?.("context-lost"); });

  const world: World = await buildWorld(renderer, man, (p, l) => ev.onProgress?.(p, l), lite);
  const camera = new THREE.PerspectiveCamera(68, 1, 0.05, 400);
  const player = new Player(canvas, camera);
  const floatOk = renderer.capabilities.isWebGL2 && (renderer.extensions.has("EXT_color_buffer_float") || renderer.extensions.has("EXT_color_buffer_half_float"));
  const mirror = new Mirror(world.shared, floatOk);
  let audio: Audio | null = null;
  let inspector: Inspector | null = null;
  let inspecting = false;
  let salesman: Salesman | null = null;
  let owner: Owner | null = null;
  let disposed = false;
  let inspectToken = 0;                       // a newer open or a close cancels one that is still loading
  const inset = { l: 0, b: 0 };

  // ---- quality
  const baseDpr = Math.min(window.devicePixelRatio || 1, player.touch ? 1.5 : 2);
  let mirrorWait = 0;
  // From the best picture to the lightest. "every" is how often the floor's reflection is redrawn (2 = every other frame: it is blurry and slow-moving, so this is hard to see).
  const TIERS = [
    { dpr: Math.min(baseDpr, 1.5), mirror: 0.5, every: 1 },
    { dpr: Math.min(baseDpr, 1.25), mirror: 0.4, every: 2 },
    { dpr: Math.min(baseDpr, 1.1), mirror: 0.34, every: 2 },
    { dpr: 1, mirror: 0, every: 1 },
  ];
  let tier = software ? 3 : lite ? 2 : 0;
  let auto = true;
  let dprScale = software ? 0.7 : 1;
  const applyTier = () => {
    const t = TIERS[tier];
    mirror.on = t.mirror > 0 && floatOk;
    mirror.scale = t.mirror || 0.4;
    if (owner) owner.level = tier >= 2 ? 1 : 0;
    world.shared.reflectOn.value = mirror.on ? 1 : 0;
    resize();
    ev.onQuality?.({ tier, pixelRatio: renderer.getPixelRatio(), reflection: mirror.on, fps });
  };

  let width = 0, height = 0;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    width = Math.max(2, Math.round(r.width)); height = Math.max(2, Math.round(r.height));
    renderer.setPixelRatio(TIERS[tier].dpr * dprScale);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = camera.aspect < 1 ? Math.min(92, 68 + (1 / camera.aspect - 1) * 24) : 68;
    camera.updateProjectionMatrix();
    const db = renderer.getDrawingBufferSize(new THREE.Vector2());
    mirror.resize(db.x, db.y);
    inspector?.resize(width, height, inset.l, inset.b);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  // ---- interaction
  let focus: Focus | null = null;
  let focusIdx = -1;
  let area: string | null = null;
  const dir = new THREE.Vector3();
  const interact = () => {
    if (inspecting || !focus) return;
    audio?.ui();
    if (focus.kind === "bottle" && focus.key) ev.onInspect?.(focus.key);
    else if (focus.kind === "station") ev.onStation?.();
    else if (focus.kind === "checkout") ev.onCheckout?.();
    else if (focus.kind === "owner") ev.onOwner?.();
  };
  player.onTap = interact;
  player.onKey = (k) => { if (k === "e" || k === "enter") interact(); };
  player.onLock = (l) => ev.onLock?.(l);
  player.onDragMode = (on) => ev.onDragMode?.(on);

  const surfaceAt = (x: number, z: number): "marble" | "rug" | "stone" => {
    if (z > 0.45) return "stone";
    if (Math.hypot(x - LOUNGE.x, z - LOUNGE.z) < 1.85) return "rug";
    return "marble";
  };

  // ---- the loop
  let last = performance.now();
  let fps = 60;
  let acc = 0, frames = 0, warm = 90, started = false;
  const lastDoorWanted = { v: false };

  let slow = 0;                                // how many windows in a row were too slow
  const governor = (raw: number) => {
    fps += (1 / Math.max(Math.min(raw, 0.05), 1e-3) - fps) * 0.05;
    if (!auto || !started || inspecting) return;
    if (warm > 0) { warm--; return; }
    if (raw > 0.25) return;                    // a hidden or throttled tab, or a one-off stall: not what this machine can do
    acc += raw; frames++;
    if (frames >= 75) {
      const avg = acc / frames;
      acc = 0; frames = 0;
      if (avg > 0.024 && tier < 3) {
        if (++slow >= 2 || avg > 0.04) { slow = 0; tier++; warm = 60; applyTier(); }
      } else if (avg > 0.034 && tier === 3 && dprScale > 0.62) {
        if (++slow >= 2) { slow = 0; dprScale -= 0.1; warm = 45; resize(); ev.onQuality?.({ tier, pixelRatio: renderer.getPixelRatio(), reflection: mirror.on, fps }); }
      } else slow = 0;
    }
  };

  const tick = (now: number) => {
    const raw = (now - last) / 1000;
    const dt = Math.min(0.05, raw);
    last = now;
    world.shared.time.value = now / 1000;
    governor(raw);

    if (inspecting && inspector) {
      inspector.update(dt);
      inspector.render(renderer);
      return;
    }

    // doors, steps, the shop's own sounds
    const d = world.exterior.doors;
    const open = d.update(dt, player.pos.x, player.pos.z);
    if (d.wantsOpen !== lastDoorWanted.v) { lastDoorWanted.v = d.wantsOpen; if (started) audio?.door(d.wantsOpen); }
    const s = player.update(dt, open);
    if (s.stepped && started) audio?.step(surfaceAt(player.pos.x, player.pos.z), s.speed > 2.6);
    audio?.setZone(player.pos.z < 0.2 ? 1 : 0, dt);

    if (owner) owner.update(dt, camera); else salesman?.update(dt, camera);

    // what is the visitor looking at?
    if (player.enabled) {
      camera.getWorldDirection(dir);
      const hit = world.field.pick(camera.position, dir, 3.1);
      let f: Focus | null = null, idx = -1;
      if (hit) { f = { kind: "bottle", key: hit.item.key, label: hit.item.key }; idx = hit.item.idx; }
      else if (owner && owner.canTalk(player.pos.x, player.pos.z, dir.x, dir.z)) { f = { kind: "owner", label: "Talk to the Store Owner" }; }
      else {
        for (const h of HOTSPOTS) {
          const dx = h.x - player.pos.x, dz = h.z - player.pos.z, dist = Math.hypot(dx, dz);
          if (dist < h.r && (dx * dir.x + dz * dir.z) / (dist * Math.hypot(dir.x, dir.z) + 1e-4) > 0.3) { f = { kind: h.id, label: h.label }; break; }
        }
      }
      world.field.setHover(idx);
      const changed = (f?.kind ?? "") !== (focus?.kind ?? "") || (f?.key ?? "") !== (focus?.key ?? "") || idx !== focusIdx;
      focus = f; focusIdx = idx;
      if (changed) ev.onFocus?.(f);
    } else if (focus) { world.field.setHover(-1); focus = null; focusIdx = -1; ev.onFocus?.(null); }

    const a = areaAt(player.pos.x, player.pos.z);
    const aid = a ? a.id : player.pos.z > 0.45 ? "plaza" : null;
    if (aid !== area) { area = aid; ev.onArea?.(aid); }

    draw();
  };

  /** One picture: the reflection first, then the scene. */
  function draw() {
    world.exterior.sky.position.copy(camera.position);
    if (mirror.on && --mirrorWait <= 0) {
      mirrorWait = TIERS[tier].every;
      mirror.prepare(camera);
      mirror.render(renderer, world.scene, world.mirrorHidden, (c) => world.field.update(c));
    }
    world.field.update(camera);
    renderer.render(world.scene, camera);
  }

  // ---- first frame: compile everything now so walking in does not stall
  applyTier();
  player.setPose(START.x, START.z, START.yaw);
  camera.position.set(START.x, EYE, START.z);
  camera.updateMatrixWorld();
  world.field.update(camera);
  try { await renderer.compileAsync(world.scene, camera); } catch { /* compiled on first draw instead */ }
  ev.onProgress?.(1, "Ready");
  renderer.render(world.scene, camera);

  // the owner behind the counter: loaded after the shop is up, and not at all on the lite mode (phones, touch screens, narrow windows, in-app browsers, no graphics card)
  if (lite && new URLSearchParams(location.search).get("owner") !== "1") console.info("[boutique] lite mode: the owner is not loaded (add ?owner=1 to the address to load him anyway)");
  const ownerQ = new URLSearchParams(location.search).get("owner");      // ?owner=0 hides him, ?owner=1 shows him even on the lite mode
  if (ownerQ !== "0" && (!lite || ownerQ === "1")) {
    Promise.all([import("./salesman"), import("./owner")]).then(async ([{ loadSalesman }, { Owner: OwnerCls }]) => {
      const s = await loadSalesman(world.scene, world.envTexture);
      if (disposed) { s.dispose(); return; }
      salesman = s;
      owner = new OwnerCls(s, world.field, world.scene, { say: (t) => ev.onOwnerSay?.(t) });
      owner.level = tier >= 2 ? 1 : 0;
      try { await renderer.compileAsync(world.scene, camera); } catch { /* compiled on first draw */ }
    }).catch((err) => { console.warn("[boutique] the owner could not load; the shop works without him", err); });
  }

  const onVis = () => { if (document.hidden) renderer.setAnimationLoop(null); else if (started) { last = performance.now(); renderer.setAnimationLoop(tick); } };
  document.addEventListener("visibilitychange", onVis);

  // ---- the close-up viewer: drag turns the bottle, the wheel or a pinch comes closer, a double click starts again
  const ptrs = new Map<number, { x: number; y: number }>();
  let pinch = 0;
  const gap = () => { const a = [...ptrs.values()]; return a.length >= 2 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) : 0; };
  const pDown = (e: PointerEvent) => { if (!inspecting) return; try { canvas.setPointerCapture(e.pointerId); } catch { /* fine */ } ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); pinch = gap(); };
  const pMove = (e: PointerEvent) => {
    const p = ptrs.get(e.pointerId);
    if (!inspecting || !p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size >= 2) { const g = gap(); if (pinch) inspector?.zoom(-(g - pinch) * 2.4); pinch = g; }
    else inspector?.rotate(dx, dy);
  };
  const pUp = (e: PointerEvent) => { ptrs.delete(e.pointerId); pinch = gap(); if (ptrs.size === 0) inspector?.release(); };
  const onWheel = (e: WheelEvent) => { if (!inspecting) return; e.preventDefault(); inspector?.zoom(e.deltaY); };
  const onDbl = () => { if (inspecting) inspector?.reset(); };
  canvas.addEventListener("pointerdown", pDown);
  canvas.addEventListener("pointermove", pMove);
  canvas.addEventListener("pointerup", pUp);
  canvas.addEventListener("pointercancel", pUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("dblclick", onDbl);

  const engine: Engine = {
    canvas,
    enter(sound) {
      started = true; warm = 90; last = performance.now();
      player.enabled = true;
      if (sound && !audio) { audio = createAudio(); audio?.start(); }
      renderer.setAnimationLoop(tick);
      player.requestLock();
    },
    resume() { player.enabled = true; player.requestLock(); },
    setUiOpen(open) {
      if (open) { player.enabled = false; player.releaseLock(); } else if (!inspecting) player.enabled = true;
    },
    async inspect(key) {
      const token = ++inspectToken;
      if (!inspector) inspector = new Inspector(renderer, man);
      inspector.resize(width, height, inset.l, inset.b);
      player.enabled = false; player.releaseLock();
      await inspector.open(key);
      if (token !== inspectToken) return;               // it was closed, or another bottle was picked, while this one loaded
      inspecting = true;
      audio?.pick();
    },
    closeInspector() {
      inspectToken++;
      if (!inspecting) return;
      inspecting = false; ptrs.clear(); inspector?.close(); audio?.put();
      last = performance.now();
    },
    inspectorInset(l, b) { inset.l = l; inset.b = b; inspector?.resize(width, height, l, b); },
    inspectorReset: () => inspector?.reset(),
    bench(n = 30) {
      const gl = renderer.getContext(), t: number[] = [];
      const px = new Uint8Array(4);
      for (let i = 0; i < n; i++) { const t0 = performance.now(); draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); t.push(performance.now() - t0); }   // reading a pixel back makes the browser wait for the graphics card
      t.sort((a, b) => a - b);
      const db = renderer.getDrawingBufferSize(new THREE.Vector2());
      return { median: t[n >> 1], mean: t.reduce((a, b) => a + b, 0) / n, p90: t[Math.floor(n * 0.9)], w: db.x, h: db.y };
    },
    teleport(id) {
      const [x, z, yaw] = PLACES[id];
      player.setPose(x, z, yaw);
      audio?.ui();
    },
    setSound(on) {
      if (on && !audio) { audio = createAudio(); audio?.start(); }
      else audio?.setMuted(!on);
      return !!audio && on;
    },
    setQuality(t) {
      if (t === "auto") { auto = true; return; }
      auto = false; tier = t; dprScale = 1; applyTier();
    },
    debug: { scene: world.scene, renderer, camera, mirror, world, get salesman() { return salesman; } },
    get audio() { return audio; },
    get owner() { return owner; },
    player,
    pose: () => ({ x: player.pos.x, z: player.pos.z, yaw: player.yaw }),
    info: () => ({
      gpu, software, lite, tier, fps: Math.round(fps), dpr: renderer.getPixelRatio(), reflection: mirror.on, drawCalls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
      textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries, programs: renderer.info.programs?.length, world: world.stats, areas: AREAS.length,
    }),
    dispose() {
      disposed = true; owner?.dispose(); salesman?.dispose();
      renderer.setAnimationLoop(null);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointerdown", pDown);
      canvas.removeEventListener("pointermove", pMove);
      canvas.removeEventListener("pointerup", pUp);
      canvas.removeEventListener("pointercancel", pUp);
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("dblclick", onDbl);
      player.dispose(); audio?.dispose(); inspector?.dispose(); mirror.dispose(); world.dispose();
      renderer.dispose(); renderer.forceContextLoss();
    },
  };
  return engine;
}
