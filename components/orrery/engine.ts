/* The orrery's engine (docs/ORRERY.md): raw WebGL2, no three.js, because the whole scene is one full-screen shader over a few pictures.
   The maths that needs no browser is in lib/orrery.ts (and tested by scripts/check-orrery.mjs); this file is the part that touches the
   browser: the canvas, the textures, loading the pictures in a good order, the pointer, the phone's tilt, the loop.

   Per pixel the shader (1) walks along that pixel's line of sight through the depth map of the rendered angle nearest to the camera (the
   "reference", kept while it stays one of the nearest, so it does not flip back and forth) until it meets the object, (2) looks that same spot
   up in the four rendered angles nearest to where the camera is, leaves out any whose own depth map says something else is in front of the spot
   there, and mixes the rest (premultiplied, so the edges stay clean). Where the line of sight meets nothing the pixel stays transparent, and the
   page behind shows. */
import { ORRERY as M, assetUrl, camera, chooseReference, clamp, damp, idleAngle, loadOrder, pick, pointerToAngle, rad, relative, sweepAngle, type Cam, type Neighbour } from "@/lib/orrery";

const VERT = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); // one big triangle that covers the canvas
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const frag = (steps: number) => `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArray;

uniform sampler2DArray uViews;   // the rendered angles, premultiplied RGBA
uniform sampler2DArray uDepth;   // their height maps: 0 = nothing, 1..255 = far..near
uniform vec2  uRes;
uniform float uFocal, uZNear, uZFar, uHR, uThick, uSee, uRef;
uniform vec3  uTR, uTU, uTD;     // the target camera: right, up and viewing direction
uniform vec3  uR[5], uU[5], uD[5], uQ0[5];   // for the reference view (0) and the four neighbours (1..4): the target's line of sight in their coordinates
uniform float uW[4], uLayer[4];
out vec4 outColor;

const int STEPS = ${steps};
const int REFINE = 6;

// the depth stored where the point q (in that view's camera coordinates) lands in its picture; 1e9 where there is nothing
float depthAt(float layer, vec3 q) {
  vec2 uv = vec2(0.5 + uFocal * q.x / q.z, 0.5 - uFocal * q.y / q.z);
  if (uv.x < 0.0 || uv.x >= 1.0 || uv.y < 0.0 || uv.y >= 1.0) return 1e9;
  float b = texelFetch(uDepth, ivec3(ivec2(uv * vec2(textureSize(uDepth, 0).xy)), int(layer + 0.5)), 0).r * 255.0;
  return b < 0.5 ? 1e9 : uZFar - (b - 1.0) * (2.0 * uHR / 254.0);
}

void main() {
  vec2 p = gl_FragCoord.xy / uRes;   // counted upwards, like the camera's up
  vec3 dir = uTD + ((p.x - 0.5) / uFocal) * uTR + ((p.y - 0.5) / uFocal) * uTU;

  // 1. along the line of sight, from the nearest depth to the farthest, in steps smaller than the thickest thing we want to catch,
  //    until the line is inside the thin slab just behind the surface the reference's height map says is there; then narrow it down
  vec3 q0 = uQ0[0];
  vec3 q1 = vec3(dot(uR[0], dir), dot(uU[0], dir), dot(uD[0], dir));
  float dz = (uZFar - uZNear) / float(STEPS - 1);
  float zPrev = uZNear - dz;
  float hit = -1.0;
  for (int s = 0; s < STEPS; s++) {
    float z = uZNear + dz * float(s);
    vec3 q = q0 + z * q1;
    float zm = depthAt(uRef, q);
    if (q.z >= zm && q.z - zm <= uThick) {
      float lo = zPrev, hi = z;
      for (int k = 0; k < REFINE; k++) {
        float mid = 0.5 * (lo + hi);
        vec3 qm = q0 + mid * q1;
        if (qm.z >= depthAt(uRef, qm)) hi = mid; else lo = mid;
      }
      hit = hi;
      break;
    }
    zPrev = z;
  }
  if (hit < 0.0) { outColor = vec4(0.0); return; }

  // 2. that spot, as seen from each of the four nearest rendered angles; one whose own height map says something else is there (it is hidden
  //    from that angle) is left out, and the rest are mixed by their weights
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (int i = 0; i < 4; i++) {
    float w = uW[i];
    if (w <= 0.0) continue;
    vec3 q = uQ0[i + 1] + hit * vec3(dot(uR[i + 1], dir), dot(uU[i + 1], dir), dot(uD[i + 1], dir));
    if (uLayer[i] != uRef && abs(q.z - depthAt(uLayer[i], q)) > uSee) continue;
    vec2 uv = vec2(0.5 + uFocal * q.x / q.z, 0.5 - uFocal * q.y / q.z);
    acc += w * textureLod(uViews, vec3(uv, uLayer[i]), 0.0);
    wsum += w;
  }
  outColor = wsum > 0.0 ? acc / wsum : vec4(0.0);
}`;

export interface EngineOptions {
  /** the element the canvas goes into (it is made and removed here, so React never owns a canvas that has lost its context) */
  stage: HTMLElement;
  /** the huge word behind the object: it is moved the other way to the tilt */
  typeEl: HTMLElement | null;
  /** where the angle and the loaded count are written (plain text, a few times a second) */
  hudAngle: HTMLElement | null;
  hudViews: HTMLElement | null;
  /** the page root: gets data-live when the first frame is drawn */
  root: HTMLElement;
  /** a phone, or a slow connection: only the middle row of pictures, a smaller canvas, fewer steps */
  lite: boolean;
  /** play the one-time sweep at the start (never for reduced motion) */
  intro: boolean;
  /** the graphics card took the context away and gave it back: the page should start again */
  onRestore: () => void;
}

export interface Engine {
  dispose: () => void;
  setSway: (on: boolean) => void;
  replay: () => void;
  /** switches the phone's tilt on or off; true when it is on. On iPhone this has to be called from a tap (the browser asks first). */
  gyro: (on: boolean) => Promise<boolean>;
}

const AX = Math.max(...M.cols.map(Math.abs)), AY = Math.max(...M.rows.map(Math.abs));
const K = (M.heightR * M.focal) / M.camDist;          // how far a point one unit of height off the middle plane slides per radian, in picture widths
const TYPE_Y = 0.5;                                     // the huge word slides up and down by this fraction of what it slides sideways: the sideways slide is the depth cue, and a smaller up-and-down slide keeps it clear of the words at the top left (orrery.css)
const NC = M.cols.length;
const fmt = (v: number) => (v < 0 ? "-" : "+") + Math.abs(v).toFixed(1);

export function startOrrery(o: EngineOptions): Engine | null {
  const canvas = document.createElement("canvas");
  canvas.className = "or-canvas";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false });
  if (!gl) return null;

  // ---- program ----
  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.error("orrery shader:", gl.getShaderInfoLog(sh)); gl.deleteShader(sh); return null; }
    return sh;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT), fs = compile(gl.FRAGMENT_SHADER, frag(o.lite ? 20 : 28));
  if (!vs || !fs) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error("orrery program:", gl.getProgramInfoLog(prog)); return null; }
  gl.useProgram(prog);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const loc = { res: U("uRes"), focal: U("uFocal"), zNear: U("uZNear"), zFar: U("uZFar"), hr: U("uHR"), thick: U("uThick"), see: U("uSee"), ref: U("uRef"),
    tr: U("uTR"), tu: U("uTU"), td: U("uTD"), r: U("uR"), u: U("uU"), d: U("uD"), q0: U("uQ0"), w: U("uW"), layer: U("uLayer") };
  gl.uniform1i(U("uViews"), 0);
  gl.uniform1i(U("uDepth"), 1);
  gl.uniform1f(loc.focal, M.focal);
  gl.uniform1f(loc.zNear, M.camDist - M.heightR);
  gl.uniform1f(loc.zFar, M.camDist + M.heightR);
  gl.uniform1f(loc.hr, M.heightR);
  gl.uniform1f(loc.thick, 0.25);               // the thickest thing the line of sight may sink into behind the surface: a bit more than a ring
  gl.uniform1f(loc.see, 0.18);                 // how far from the surface a picture's own height map may put the spot before that picture counts as not seeing it
  gl.bindVertexArray(gl.createVertexArray());  // (nothing to feed it: the vertices come from gl_VertexID)
  gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);

  // ---- textures ----
  const S = M.size, layers = NC * M.rows.length;
  const views = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, views);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RGBA8, S, S, layers);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, v);
  const depthTex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, depthTex);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.R8, S, S, layers);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, v);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);

  // ---- the cameras of every picture (the same numbers the Blender script used) ----
  const camOf: Cam[] = [];
  for (let r = 0; r < M.rows.length; r++) for (let c = 0; c < NC; c++) camOf[r * NC + c] = camera(M.cols[c], M.rows[r], M.camDist);
  const centerLayer = M.center[1] * NC + M.center[0];
  const arrR = new Float32Array(15), arrU = new Float32Array(15), arrD = new Float32Array(15), arrQ = new Float32Array(15);
  const arrW = new Float32Array(4), arrL = new Float32Array(4);

  // ---- state ----
  const loaded = new Set<number>();
  let colsLoaded: number[] = [], rowsLoaded: number[] = [];
  let disposed = false, lost = false, dirty = true, drawn = false;
  let refLayer = -1;                                 // the picture whose depth map the lines of sight walk through (kept while it stays one of the nearest)
  let forceCentre = false;                           // tests only (the hook below)
  const queue: Array<{ layer: number; img: HTMLImageElement; height: HTMLImageElement }> = [];
  let a = 0, b = 0;                                  // the camera now (degrees), smoothed
  let pointerA = 0, pointerB = 0;                    // where the pointer wants it
  let lastInput = -1e9, swayOn = true, userMoved = false;
  let introAt = -1;
  const INTRO_S = 4.6;
  let dragging = false;
  let gyroOn = false, gyroBase: { g: number; b: number } | null = null;
  let raf = 0, lastT = 0, hudAt = 0;
  const t0 = performance.now();
  const maxRes = o.lite ? 768 : 1024;

  const resize = () => {
    const w = o.stage.getBoundingClientRect().width;
    const px = clamp(Math.round(w * Math.min(window.devicePixelRatio || 1, 2)), 256, maxRes);
    if (px !== canvas.width) {
      canvas.width = px; canvas.height = px;
      gl.viewport(0, 0, px, px);
      gl.uniform2f(loc.res, px, px);
      dirty = true;
    }
  };
  o.stage.appendChild(canvas);
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(o.stage);

  const recount = () => {
    const nc = M.cols.map((_, c) => c).filter((c) => loaded.has(M.center[1] * NC + c));
    colsLoaded = nc;
    rowsLoaded = M.rows.map((_, r) => r).filter((r) => nc.every((c) => loaded.has(r * NC + c)));
    if (o.hudViews) o.hudViews.textContent = `${loaded.size}/${o.lite ? NC : layers}`;
  };

  // ---- loading: the middle picture and the depth first, then the middle row, then the other rows ----
  const loadImg = (url: string) => new Promise<HTMLImageElement>((resolve, reject) => {
    const im = new Image();
    im.decoding = "async";
    im.src = url;
    im.decode().then(() => resolve(im), () => reject(new Error("could not load " + url)));
  });
  // a picture counts as loaded when it and its height map are both there
  const order = loadOrder(M, o.lite).map(([c, r]) => ({ layer: r * NC + c, url: assetUrl(M.views[r][c]), heightUrl: assetUrl(M.depth[r][c]) }));
  let nextJob = 0;
  const worker = async () => {
    while (!disposed) {
      const j = order[nextJob++];
      if (!j) return;
      try {
        const [img, height] = await Promise.all([loadImg(j.url), loadImg(j.heightUrl)]);
        if (!disposed) queue.push({ layer: j.layer, img, height });
      } catch (e) { console.warn(e); }
    }
  };
  void Promise.all([worker(), worker(), worker()]);

  const uploadOne = () => {
    const q = queue.shift();
    if (!q) return;
    gl.activeTexture(gl.TEXTURE0);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, q.layer, S, S, 1, gl.RGBA, gl.UNSIGNED_BYTE, q.img);
    gl.activeTexture(gl.TEXTURE1);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, q.layer, S, S, 1, gl.RED, gl.UNSIGNED_BYTE, q.height);
    loaded.add(q.layer); recount(); dirty = true;
  };

  // ---- drawing ----
  let neigh: Neighbour[] = [];
  const draw = () => {
    const cT = camera(a, b, M.camDist);
    neigh = pick(M, a, b, colsLoaded, rowsLoaded);
    refLayer = forceCentre ? centerLayer : chooseReference(neigh, refLayer);
    const set = (i: number, cam: Cam) => {
      const rel = relative(cT, cam);
      arrR.set(rel.r, i * 3); arrU.set(rel.up, i * 3); arrD.set(rel.d, i * 3); arrQ.set(rel.q0, i * 3);
    };
    set(0, camOf[refLayer]);
    gl.uniform1f(loc.ref, refLayer);
    for (let i = 0; i < 4; i++) { set(i + 1, camOf[neigh[i].layer]); arrW[i] = neigh[i].w; arrL[i] = neigh[i].layer; }
    gl.uniform3fv(loc.tr, cT.r); gl.uniform3fv(loc.tu, cT.up); gl.uniform3fv(loc.td, cT.d);
    gl.uniform3fv(loc.r, arrR); gl.uniform3fv(loc.u, arrU); gl.uniform3fv(loc.d, arrD); gl.uniform3fv(loc.q0, arrQ);
    gl.uniform1fv(loc.w, arrW); gl.uniform1fv(loc.layer, arrL);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!drawn) { drawn = true; o.root.setAttribute("data-live", ""); }
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (lost) return;
    const t = (now - t0) / 1000;
    const dt = Math.min(0.05, Math.max(0, (now - lastT) / 1000));
    lastT = now;
    uploadOne();
    if (!loaded.has(centerLayer)) return;

    if (o.intro && introAt < 0 && !userMoved) introAt = t;
    let tx: number, ty: number, tau: number;
    if (introAt >= 0 && t - introAt < INTRO_S && !userMoved) {
      [tx, ty] = sweepAngle((t - introAt) / INTRO_S, AX, AY); tau = 0.09;
    } else if (!swayOn || t - lastInput < 2.4) {
      tx = pointerA; ty = pointerB; tau = 0.1;
    } else {
      [tx, ty] = idleAngle(t, AX, AY); tau = 0.4;
    }
    const na = damp(a, tx, dt || 0.016, tau), nb = damp(b, ty, dt || 0.016, tau);
    if (Math.abs(na - a) > 2e-4 || Math.abs(nb - b) > 2e-4) dirty = true;
    a = clamp(na, -AX, AX); b = clamp(nb, -AY, AY);
    if (dirty) {
      dirty = false;
      draw();
      if (o.typeEl) {
        // the huge word is far behind the object: when the camera goes one way it slides the other way (a plane 1.4 height-units back, a little exaggerated)
        const w = o.stage.clientWidth;
        o.typeEl.style.transform = `translate3d(${(K * 1.4 * 1.7 * rad(a) * w).toFixed(1)}px, ${(-TYPE_Y * K * 1.4 * 1.7 * rad(b) * w).toFixed(1)}px, 0)`;
      }
    }
    if (o.hudAngle && now - hudAt > 100) { hudAt = now; o.hudAngle.textContent = `A ${fmt(a)}  B ${fmt(b)}`; }
  };
  raf = requestAnimationFrame(frame);

  // ---- input ----
  const point = (cx: number, cy: number) => {
    [pointerA, pointerB] = pointerToAngle((cx / window.innerWidth) * 2 - 1, (cy / window.innerHeight) * 2 - 1, AX, AY);
    lastInput = (performance.now() - t0) / 1000; userMoved = true;
  };
  const onMove = (e: PointerEvent) => { if (e.pointerType !== "touch" || dragging) point(e.clientX, e.clientY); };
  const onDown = (e: PointerEvent) => { if (e.pointerType === "touch") { dragging = true; point(e.clientX, e.clientY); } };
  const onUp = () => { dragging = false; };
  const onKey = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const step = (e.shiftKey ? 0.5 : 0.25);
    let hit = true;
    if (e.key === "ArrowLeft") pointerA = clamp(pointerA + AX * step, -AX, AX);
    else if (e.key === "ArrowRight") pointerA = clamp(pointerA - AX * step, -AX, AX);
    else if (e.key === "ArrowUp") pointerB = clamp(pointerB - AY * step, -AY, AY);
    else if (e.key === "ArrowDown") pointerB = clamp(pointerB + AY * step, -AY, AY);
    else if (e.key === "Home" || e.key === "0") { pointerA = 0; pointerB = 0; }
    else hit = false;
    if (hit) { lastInput = (performance.now() - t0) / 1000; userMoved = true; }
  };
  const onOrient = (e: DeviceOrientationEvent) => {
    if (e.gamma == null || e.beta == null) return;
    if (!gyroBase) gyroBase = { g: e.gamma, b: e.beta };
    [pointerA, pointerB] = pointerToAngle(clamp((e.gamma - gyroBase.g) / 22, -1, 1), clamp((e.beta - gyroBase.b) / 18, -1, 1), AX, AY);
    lastInput = (performance.now() - t0) / 1000; userMoved = true;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  o.stage.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  window.addEventListener("keydown", onKey);

  const onLost = (e: Event) => { e.preventDefault(); lost = true; o.root.removeAttribute("data-live"); };
  const onRestored = () => { lost = false; o.onRestore(); };
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);

  // a way in for tests (scripts and the browser's console): set the camera, ask what it is showing
  const hook = {
    setAngle: (aa: number, bb: number) => { a = clamp(aa, -AX, AX); b = clamp(bb, -AY, AY); pointerA = a; pointerB = b; swayOn = false; userMoved = true; lastInput = 1e9; dirty = true; },
    state: () => ({ a, b, loaded: [...loaded].sort((x, y) => x - y), cols: colsLoaded, rows: rowsLoaded, drawn, size: canvas.width, neigh, ref: refLayer }),
    /** tests only: 0 = the nearest picture's depth map (how it works), 1 = always the middle picture's (how the first version did it) */
    setReference: (mode: 0 | 1) => { forceCentre = mode === 1; dirty = true; },
    pixels: () => { draw(); const px = new Uint8Array(canvas.width * canvas.height * 4); gl.readPixels(0, 0, canvas.width, canvas.height, gl.RGBA, gl.UNSIGNED_BYTE, px); return { w: canvas.width, h: canvas.height, data: px }; },
  };
  (window as unknown as { __orrery?: unknown }).__orrery = hook;

  return {
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove); o.stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp); window.removeEventListener("keydown", onKey);
      window.removeEventListener("deviceorientation", onOrient);
      canvas.removeEventListener("webglcontextlost", onLost); canvas.removeEventListener("webglcontextrestored", onRestored);
      delete (window as unknown as { __orrery?: unknown }).__orrery;
      o.root.removeAttribute("data-live");
      if (o.typeEl) o.typeEl.style.transform = "";
      gl.deleteTexture(views); gl.deleteTexture(depthTex); gl.deleteProgram(prog);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    },
    setSway(on: boolean) { swayOn = on; if (on) lastInput = Math.min(lastInput, (performance.now() - t0) / 1000 - 2.4); },
    replay() { introAt = (performance.now() - t0) / 1000; userMoved = false; swayOn = true; lastInput = -1e9; },
    async gyro(on: boolean) {
      if (!on) { window.removeEventListener("deviceorientation", onOrient); gyroOn = false; gyroBase = null; return false; }
      if (gyroOn) return true;
      const DOE = (window as unknown as { DeviceOrientationEvent?: { requestPermission?: () => Promise<string> } }).DeviceOrientationEvent;
      if (!DOE) return false;
      if (typeof DOE.requestPermission === "function") {
        try { if ((await DOE.requestPermission()) !== "granted") return false; } catch { return false; }
      }
      gyroBase = null; gyroOn = true;
      window.addEventListener("deviceorientation", onOrient);
      return true;
    },
  };
}
