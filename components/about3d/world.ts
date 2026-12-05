import * as THREE from "three";
import { Ink, clamp01, smooth } from "./ink";
import type { Frame, Palette, Pause, Pose, Zone, ZoneLook } from "./types";
import { createHero } from "./zones/hero";
import { createStory } from "./zones/story";
import { createToolkit } from "./zones/toolkit";
import { createJourney } from "./zones/journey";
import { createFacts } from "./zones/facts";

/* The engine of the 3D About page. One fixed canvas behind the text. The page's chapters are sticky blocks that scroll over one
   another; each chapter has a zone (its own scene and camera), and every frame the engine draws each visible zone into exactly the
   rectangle its block covers, shifted by the block's own offset. In the middle of a page turn two zones are on screen at once, one
   above the seam and one below, and both slide up with their text.

   The text keeps its own animation (pure CSS from --p, see lib/scrollStory.ts); the engine eases the scroll with the same time constant
   (100 ms), so the 3D and the words move together.

   Rules this file keeps (the site's perf rules): nothing is read from the layout per frame (chapters are measured once and on resize),
   no CSS variable is written per frame, all easing is time based, and if the device cannot keep up the world takes itself away and the
   plain page is what is left. */

export interface WorldOptions {
  root: HTMLElement;
  lite: boolean;
  force: boolean;
  onFail: (why: string) => void;
}
export interface World {
  stop(): void;
  info(): Record<string, unknown>;
}

const readPalette = (): Palette => {
  const css = getComputedStyle(document.documentElement);
  const col = (name: string, fb: string) => new THREE.Color().setStyle(css.getPropertyValue(name).trim() || fb, THREE.LinearSRGBColorSpace);
  return { paper: col("--paper", "#f1ede2"), ink: col("--ink", "#0d0d0d"), deep: col("--deep", "#0d0d0d"), onDeep: col("--on-deep", "#f1ede2") };
};

const lum = (c: THREE.Color) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;

export async function startWorld(opts: WorldOptions): Promise<World | null> {
  const { root, lite, force } = opts;
  const fail = (why: string) => { try { opts.onFail(why); } catch { /* the page must survive this */ } };

  let renderer: THREE.WebGLRenderer;
  const qs = new URLSearchParams(location.search);
  const aaOverride = qs.has("awdebug") && qs.has("aa") ? qs.get("aa") === "1" : null; // ?awdebug&aa=0|1: a test can compare the two
  // ?awdebug only: how long each step of building the worlds took, so a test can say that none of them is long enough to be seen
  const dbgOn = qs.has("awdebug");
  const buildSteps: [number, number][] = [];  // [zone, ms]: the time between two pauses of that zone's builder
  const compileMs: [number, number][] = [];   // [zone, ms]: the time renderer.compile took for that zone
  const ms1 = (t: number) => Math.round(t * 10) / 10;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: aaOverride ?? !lite, alpha: false, powerPreference: "high-performance", stencil: false });
  } catch (e) {
    console.warn("[about3d] no WebGL, the plain page stays", e);
    fail("no-webgl");
    return null;
  }
  const gl = renderer.getContext();
  const dbg = gl.getExtension("WEBGL_debug_renderer_info");
  const gpu = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "unknown";
  if (!force && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpu)) {
    // a software renderer cannot run this at any speed worth watching: the plain page is the better page
    renderer.dispose();
    fail("software-renderer");
    return null;
  }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // colours are written raw, like the CSS ones
  renderer.autoClear = false;
  const canvas = renderer.domElement;
  canvas.className = "aw-canvas";
  canvas.setAttribute("aria-hidden", "true");
  root.prepend(canvas);

  const ink = new Ink();
  let pal = readPalette();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 400);
  const pose: Pose = { px: 0, py: 0, pz: 10, lx: 0, ly: 0, lz: 0, fov: 30, roll: 0, cx: 0.5, cy: 0.5 };

  // ---- chapters
  const chapters = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]"));
  const geo = chapters.map(() => ({ top: 0, h: 0 }));
  // the 3D iris opens more slowly than the plain page's, so the nav keeps its dark ink until it has covered the screen
  const hero = chapters[0];
  const heroDarkFrom = hero?.dataset.darkFrom;
  if (hero) hero.dataset.darkFrom = "0.72";
  let vw = 1, vh = 1;
  const measure = () => {
    const sy = window.scrollY;
    chapters.forEach((el, i) => { const r = el.getBoundingClientRect(); geo[i] = { top: r.top + sy, h: r.height }; });
    const rr = root.getBoundingClientRect();
    ctaTop = rr.top + sy + rr.height; // the page's closing block (not a chapter) comes after the last chapter
    const last = chapters[chapters.length - 1];
    if (last) { const r = last.getBoundingClientRect(); ctaTop = r.bottom + sy; }
  };
  let ctaTop = 0;

  // ---- size
  const dprCap = lite ? 1.25 : 1.75;
  let dpr = Math.min(window.devicePixelRatio || 1, dprCap);
  const dprMin = lite ? 0.75 : 0.9;
  const resize = () => {
    vw = window.innerWidth; vh = window.innerHeight;
    renderer.setPixelRatio(dpr);
    renderer.setSize(vw, vh, false);
    const b = renderer.getDrawingBufferSize(new THREE.Vector2());
    ink.setSize(b.x, b.y, b.x / vw);
    measure();
  };
  resize();

  // A shader program that is compiled on its first use stalls that frame (tens of milliseconds on a desktop GPU, far more on a phone).
  // So a zone's programs are handed to the driver as soon as the zone is built, long before it is first on screen: the driver compiles
  // them in parallel while the page carries on. The whole scene is made visible for the moment this is started (some zones keep things
  // hidden until their moment) and put back at once. This is renderer.compile, not compileAsync: compileAsync polls the programs from
  // a timer, and a timer that fires after the world has been stopped (renderer disposed, context lost) throws inside three.js.
  const prewarm = (z: Zone, n: number) => {
    const saved: [THREE.Object3D, boolean][] = [];
    const t0 = performance.now();
    try {
      z.scene.traverse((o) => { saved.push([o, o.visible]); o.visible = true; });
      renderer.compile(z.scene, camera);
    } catch { /* a program that cannot be prepared early is simply compiled when it is first drawn */ }
    for (const [o, v] of saved) o.visible = v;
    if (dbgOn) compileMs.push([n, ms1(performance.now() - t0)]);
  };

  // ---- zones: the hero first (the page is waiting for it), the others while the visitor reads
  const zones: (Zone | null)[] = chapters.map(() => null);
  try {
    zones[0] = await createHero(ink, lite);
    prewarm(zones[0], 0);
  } catch (e) {
    console.warn("[about3d] the hero could not be built", e);
    renderer.dispose(); canvas.remove();
    fail("hero");
    return null;
  }
  let stopped = false;
  // The other zones are built while the visitor reads, in small steps (a gear, a row of labels, a year): a step that has used up its few
  // milliseconds hands the thread back, and the next one waits for a moment the browser has to spare. Measured before this, building
  // them was a handful of 30-100 ms tasks in the first second, each one a dropped frame for a visitor who scrolls at once (far worse
  // on a phone). Now no step is long enough to be seen.
  const SLICE_MS = lite ? 3 : 5;
  let sliceStart = 0;
  let spare: IdleDeadline | null = null; // the browser's own word on how long this idle moment lasts
  const idle = () => new Promise<void>((r) => {
    if ("requestIdleCallback" in window) window.requestIdleCallback((d) => { spare = d; r(); }, { timeout: 250 });
    else { spare = null; setTimeout(r, 40); }
  });
  const STOPPED = new Error("stopped");
  let building = 0, stepFrom = 0; // which zone is being built, and when its current step began
  const pause: Pause = async () => {
    if (stopped) throw STOPPED;
    if (dbgOn) buildSteps.push([building, ms1(performance.now() - stepFrom)]);
    // carry on while the step is short and the browser says there is still time before the next frame; otherwise wait for the next moment
    if (spare && spare.timeRemaining() > 2 && performance.now() - sliceStart < SLICE_MS) { stepFrom = performance.now(); return; }
    await idle();
    if (stopped) throw STOPPED;
    sliceStart = stepFrom = performance.now();
  };
  const builders: (() => Promise<Zone>)[] = [
    () => createStory(ink, lite, pause), () => createToolkit(ink, lite, root, pause), () => createJourney(ink, lite, root, pause), () => createFacts(ink, lite, root, pause),
  ];
  (async () => {
    for (let i = 0; i < builders.length && !stopped; i++) {
      await idle();
      sliceStart = stepFrom = performance.now();
      building = i + 1;
      if (stopped) return;
      try {
        const z = await builders[i]();
        if (dbgOn) buildSteps.push([building, ms1(performance.now() - stepFrom)]); // (the last step of the zone)
        if (stopped) { z.dispose(); return; }
        await idle(); // (the programs are handed to the driver in a slice of their own)
        if (stopped) { z.dispose(); return; }
        zones[i + 1] = z;
        prewarm(z, i + 1);
      } catch (e) {
        if (e === STOPPED) return;
        console.warn("[about3d] a zone could not be built", i + 1, e);
      }
    }
  })();

  // ---- pointer
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: false, lastMove: 0 };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    ptr.tx = (e.clientX / window.innerWidth) * 2 - 1;
    ptr.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    ptr.on = true; ptr.lastMove = performance.now();
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  // ---- theme: the palette follows the site's light/dark switch
  const mo = new MutationObserver(() => { pal = readPalette(); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // ---- the look of a zone at this moment
  const bgA = new THREE.Color(), bgB = new THREE.Color(), fgA = new THREE.Color(), fgB = new THREE.Color();
  const bg = new THREE.Color(), fg = new THREE.Color();
  const lit = new THREE.Color(), shade = new THREE.Color(), tmp = new THREE.Color(), seam = new THREE.Color();
  const applyLook = (zl: ZoneLook) => {
    const paper = zl.bg === "paper";
    bgA.copy(paper ? pal.paper : pal.deep); fgA.copy(paper ? pal.ink : pal.onDeep);
    bgB.copy(paper ? pal.deep : pal.paper); fgB.copy(paper ? pal.onDeep : pal.ink);
    const f = zl.flip ?? 0;
    bg.lerpColors(bgA, bgB, f); fg.lerpColors(fgA, fgB, f);
    const lightK = smooth(0.3, 0.6, lum(bg));            // 1 on a light ground: surfaces are the paper, hatching is ink
    tmp.lerpColors(bg, fg, 0.3);                          // on a dark ground: surfaces are a dim version of the ink
    lit.lerpColors(tmp, bg, lightK);
    shade.lerpColors(bg, fg, lightK);
    const fogOverride = camDbg ? camDbg.fog : null; // ?awdebug only
    ink.setLook({ bg, lit, shade, ink: fg }, fogOverride ? fogOverride[0] : zl.fogNear, fogOverride ? fogOverride[1] : zl.fogFar);
    ink.u.uDeep.value.copy(pal.deep);
    renderer.setClearColor(bg, 1);
  };

  // ---- state
  type CamDbg = { pose: Partial<Pose> | null; fog: [number, number] | null; zones?: (Zone | null)[]; renderer?: THREE.WebGLRenderer; steps?: [number, number][]; compiles?: [number, number][] };
  const camDbg: CamDbg | null = dbgOn ? ((window as unknown as { __awDebug: CamDbg }).__awDebug = { pose: null, fog: null, zones, renderer, steps: buildSteps, compiles: compileMs }) : null;
  const frame: Frame = { t: 0, dt: 0.016, ptr: { x: 0, y: 0, on: false }, warp: 0, w: vw, h: vh, lite, portrait: vw <= vh * 0.9, ink };
  let S = window.scrollY, lastSy = S, velS = 0, last = performance.now(), time = 0, raf = 0;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frames = 0, slow = 0, fast = 0, cool = 0, over = 0, ema = 16;
  let lastFrameMs = 0;
  let broken = false;
  const gpuName = gpu;

  const drawPane = (i: number, stickyTop: number, c: number) => {
    const z = zones[i];
    if (!z) return;
    const y0 = Math.max(0, stickyTop), y1 = Math.min(vh, stickyTop + vh);
    if (y1 <= y0) return;
    const zl = z.look(c, frame);
    applyLook(zl);
    z.update(c, frame);
    z.camera(c, frame, pose);
    if (camDbg && camDbg.pose) Object.assign(pose, camDbg.pose); // ?awdebug: a test can put the camera anywhere (about3d-cam.cjs)
    camera.position.set(pose.px, pose.py, pose.pz);
    camera.up.set(0, 1, 0);
    camera.lookAt(pose.lx, pose.ly, pose.lz);
    if (pose.roll) camera.rotateZ(pose.roll);
    camera.fov = pose.fov + frame.warp * 7;
    camera.aspect = vw / vh;
    camera.setViewOffset(vw, vh, -(pose.cx - 0.5) * vw, -(pose.cy - 0.5) * vh - stickyTop, vw, vh);
    renderer.setScissor(0, vh - y1 - 1, vw, y1 - y0 + 2);
    renderer.setScissorTest(true);
    renderer.clear(true, true, false);
    renderer.render(z.scene, camera);
    // where this block's top edge is inside the screen (a page turn), a hairline marks the seam, so the cut through the scene reads as
    // the edge of a page and not as something broken
    if (stickyTop > 1 && stickyTop < vh - 1) {
      seam.lerpColors(bg, fg, 0.55);
      renderer.setClearColor(seam, 1);
      renderer.setScissor(0, vh - stickyTop - 1, vw, 2);
      renderer.clear(true, false, false);
    }
  };

  const render = (now: number) => {
    raf = 0;
    const dtReal = Math.min(0.1, (now - last) / 1000);
    last = now;
    const dt = Math.min(0.05, dtReal);
    time += dt;
    ink.u.uTime.value = time;
    const sy = window.scrollY;
    const k = reduce ? 1 : 1 - Math.exp(-dtReal / 0.1);
    S += (sy - S) * k;
    if (Math.abs(sy - S) < 0.25) S = sy;
    velS += ((sy - lastSy) / Math.max(dtReal, 0.004) - velS) * (1 - Math.exp(-dtReal * 9));
    lastSy = sy;
    ptr.x += (ptr.tx - ptr.x) * (1 - Math.exp(-dt * 6));
    ptr.y += (ptr.ty - ptr.y) * (1 - Math.exp(-dt * 6));
    if (ptr.on && now - ptr.lastMove > 2500) ptr.on = false;
    frame.t = time; frame.dt = dt; frame.w = vw; frame.h = vh; frame.portrait = vw <= vh * 0.9; // the same line as the css (max-aspect-ratio: 9/10)
    frame.ptr.x = ptr.x; frame.ptr.y = ptr.y; frame.ptr.on = ptr.on;
    frame.warp = clamp01(Math.abs(velS) / (vh * 3.2));

    // is anything of the world on screen? (past the last chapter the closing block covers the canvas)
    const visible = sy < ctaTop;
    if (visible) {
      try {
        for (let i = 0; i < chapters.length; i++) {
          const g = geo[i];
          const stickyTop = sy < g.top ? g.top - sy : Math.min(0, g.top + g.h - vh - sy);
          if (stickyTop >= vh || stickyTop + vh <= 0) continue;
          const span = g.h - vh;
          const c = span > 0 ? clamp01((S - g.top) / span) : 0;
          drawPane(i, stickyTop, c);
        }
        renderer.setScissorTest(false);
      } catch (e) {
        // a zone that throws would throw on every frame: the plain page is the better page
        console.warn("[about3d] a frame failed, the plain page takes over", e);
        broken = true;
        fail("render");
        return;
      }
    }

    // ---- how is the device coping? (a few slow frames mean nothing: only a sustained run does; ?world=force never adapts)
    frames++;
    if (frames > 60 && dtReal < 0.09) {
      ema += (dtReal * 1000 - ema) * 0.05;
      if (!force) {
        if (cool > 0) cool--;
        if (ema > 26) over++; else over = Math.max(0, over - 2);
        if (cool === 0 && over > 45 && dpr > dprMin) { dpr = Math.max(dprMin, dpr * 0.84); resize(); cool = 90; over = 0; slow = 0; }
        else if (ema > 40) { if (++slow > 150) { fail("too-slow"); return; } }
        else if (ema < 9.5 && cool === 0 && dpr < Math.min(window.devicePixelRatio || 1, dprCap)) { if (++fast > 300) { dpr = Math.min(Math.min(window.devicePixelRatio || 1, dprCap), dpr * 1.12); resize(); fast = 0; cool = 120; } }
        else { slow = 0; fast = 0; }
      }
    }
    lastFrameMs = ema;
    if (!stopped) raf = requestAnimationFrame(render);
  };

  const onLost = (e: Event) => { e.preventDefault(); fail("context-lost"); };
  canvas.addEventListener("webglcontextlost", onLost);
  const onResize = () => { resize(); };
  window.addEventListener("resize", onResize);
  const ro = new ResizeObserver(() => measure());
  ro.observe(root);
  window.addEventListener("load", measure);

  // first frame now, so the caller knows the world is up before it hides the plain decoration
  try {
    render(performance.now());
  } catch (e) {
    console.warn("[about3d] the first frame failed", e);
    stop();
    fail("render");
    return null;
  }
  if (broken) { stop(); return null; } // (the frame reported its own failure already)

  function stop() {
    stopped = true;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("load", measure);
    canvas.removeEventListener("webglcontextlost", onLost);
    ro.disconnect(); mo.disconnect();
    for (const z of zones) z?.dispose();
    ink.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
    if (hero) { if (heroDarkFrom === undefined) delete hero.dataset.darkFrom; else hero.dataset.darkFrom = heroDarkFrom; }
  }

  return {
    stop,
    info: () => ({ gpu: gpuName, dpr, frames, ms: Math.round(lastFrameMs * 10) / 10, lite, zones: zones.map((z) => !!z), S: Math.round(S), vw, vh }),
  };
}
