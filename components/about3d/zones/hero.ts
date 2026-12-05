import * as THREE from "three";
import type { Zone, Frame, Pose, ZoneLook } from "../types";
import { Ink, circleSegs, fatLines, mergeSegs, rng, smooth, clamp01 } from "../ink";
import { makeDrift } from "../drift";

/* HERO: the owner's face as a wall of pins (a pin-art toy). Every pin is one instance of a long box; where it sits, how far it is pushed
   out and what colour its tip is all come from the photo (public/face-still.webp), so the face reads as a halftone and, as the
   camera swings, as a relief. Move the pointer and the pins under it are pushed out; click and a wave runs across the wall.
   Scrolling: the pins sink away from the middle outwards and a dark iris opens behind them (the plain page does the same with a
   growing black circle) until the whole screen is dark. Then, where the plain page has nothing left to show, the camera flies on
   through the iris into a tunnel of drifting cubes and rings, until the next chapter turns up. */

const CROP = { x: 150, y: 22, w: 500, h: 720 };
const WALL_H = 10;
const SINK = 70;
const TUN_Z = 150;       // how far the camera flies on through the iris, in the units of the wall (the head is 10 high)
const TUN_AT = 0.72;     // the chapter progress at which the flight starts (the pins are gone and the screen is dark)

interface Relief { cols: number; rows: number; tone: Float32Array; alpha: Float32Array }

async function loadRelief(cols: number, rows: number): Promise<Relief> {
  const img = new Image();
  img.decoding = "async";
  img.src = "/face-still.webp";
  await img.decode();
  const S = 3;
  const cv = document.createElement("canvas");
  cv.width = cols * S; cv.height = rows * S;
  const g = cv.getContext("2d", { willReadFrequently: true })!;
  g.imageSmoothingQuality = "high";
  g.drawImage(img, CROP.x, CROP.y, CROP.w, CROP.h, 0, 0, cv.width, cv.height);
  const d = g.getImageData(0, 0, cv.width, cv.height).data;
  const tone = new Float32Array(cols * rows), alpha = new Float32Array(cols * rows);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let sa = 0, sl = 0;
      for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
        const o = ((y * S + j) * cv.width + (x * S + i)) * 4;
        const a = d[o + 3] / 255;
        sa += a;
        sl += a * (0.2126 * d[o] + 0.7152 * d[o + 1] + 0.0722 * d[o + 2]) / 255;
      }
      alpha[y * cols + x] = sa / (S * S);
      tone[y * cols + x] = sa > 0.01 ? sl / sa : 1;
    }
  }
  return { cols, rows, tone, alpha };
}

const VERT = /* glsl */ `
attribute vec2 aCell;
attribute vec3 aData;            // tone, relief, delay
uniform float uPitch, uZ0, uLen, uIntro, uCollapse, uTime;
uniform vec4 uRip[4];            // x, y, start time, strength
uniform vec3 uPtr;               // x, y, strength
varying vec3 vN, vLocal;
varying float vDepth, vTone, vK;
void main() {
  float tone = aData.x, rel = aData.y, delay = aData.z;
  float on = smoothstep(0.0, 1.0, clamp(uIntro * 1.7 - delay * 0.7, 0.0, 1.0));
  float z = rel * uZ0 * on;
  z += sin(uTime * 0.8 + aCell.x * 0.45 + aCell.y * 0.33) * 0.045 * on;
  for (int i = 0; i < 4; i++) {
    vec4 r = uRip[i];
    float age = uTime - r.z;
    if (age > 0.0 && age < 3.2) {
      float w = length(aCell - r.xy) - age * 5.5;
      z += r.w * exp(-w * w * 0.8) * (1.0 - age / 3.2);
    }
  }
  vec2 dp = aCell - uPtr.xy;
  z += uPtr.z * 1.4 * exp(-dot(dp, dp) * 0.32);
  float k = smoothstep(delay * 0.6, delay * 0.6 + 0.4, uCollapse);
  z -= k * k * ${SINK.toFixed(1)};
  vec3 wpos = vec3(aCell + position.xy * uPitch * 0.88, z + (position.z - 0.5) * uLen);
  vN = normal;
  vLocal = position;
  vTone = tone;
  vK = k;
  vec4 vp = viewMatrix * modelMatrix * vec4(wpos, 1.0);
  vDepth = -vp.z;
  gl_Position = projectionMatrix * vp;
}`;

const FRAG = /* glsl */ `
varying float vK;
uniform vec3 uDeep;
void main() {
  vec3 n = normalize(vN);
  vec3 c;
  if (n.z > 0.5) {
    float t = clamp((vTone - 0.10) / 0.74, 0.0, 1.0);
    t = floor(t * 5.0 + 0.5) / 5.0;
    c = mix(uShade, uLit, t);
  } else {
    c = inkShade(dot(n, uLight) * 0.5 + 0.5);
  }
  c = mix(c, uInk, cubeEdge(vLocal, uEdge) * 0.5);
  // a pin that is falling away fades into the dark of the iris, not into the paper
  c = mix(c, mix(uBg, uDeep, vK), smoothstep(uFogNear, uFogFar, vDepth));
  c = mix(c, uBg, uFade);
  gl_FragColor = vec4(c, 1.0);
}`;

export async function createHero(ink: Ink, lite: boolean): Promise<Zone> {
  const rows = lite ? 70 : 104;
  const cols = Math.round(rows * (CROP.w / CROP.h));
  let relief: Relief;
  try {
    relief = await loadRelief(cols, rows);
  } catch {
    // the photo did not load: a plain dome instead of the face, so the hero still has its wall
    const tone = new Float32Array(cols * rows), alpha = new Float32Array(cols * rows);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const dx = (x / cols - 0.5) * 2, dy = (y / rows - 0.5) * 2, r = Math.hypot(dx, dy * 0.8);
      alpha[y * cols + x] = r < 0.9 ? 1 : 0;
      tone[y * cols + x] = 0.35 + 0.5 * Math.max(0, 1 - r);
    }
    relief = { cols, rows, tone, alpha };
  }

  // a soft pillow from the silhouette, with the photo's own light and dark on top, so the eyes sink and the nose comes forward
  const n = cols * rows;
  let m = Float32Array.from(relief.alpha);
  for (let pass = 0; pass < 4; pass++) {
    const nx = new Float32Array(n);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      let s = 0, k = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
        const xx = x + i, yy = y + j;
        s += xx >= 0 && xx < cols && yy >= 0 && yy < rows ? m[yy * cols + xx] : 0; k++;
      }
      nx[y * cols + x] = s / k;
    }
    m = nx;
  }

  const pitch = WALL_H / rows;
  const cells: number[] = [], data: number[] = [];
  let cxm = 0, cym = 0, cnt = 0;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const i = y * cols + x;
    if (relief.alpha[i] < 0.12) continue;
    const t = relief.tone[i];
    const pillow = Math.pow(clamp01(m[i]), 1.7);
    const rel = clamp01(pillow * 0.78 + (t - 0.5) * 0.6 * relief.alpha[i] + 0.06) * (relief.alpha[i] > 0.5 ? 1 : relief.alpha[i] * 1.6);
    const px = (x - cols / 2 + 0.5) * pitch, py = (rows / 2 - y - 0.5) * pitch;
    cells.push(px, py);
    data.push(t, clamp01(rel), 0);
    cxm += px; cym += py; cnt++;
  }
  cxm /= cnt; cym /= cnt;
  let maxR = 0;
  for (let i = 0; i < cnt; i++) maxR = Math.max(maxR, Math.hypot(cells[i * 2] - cxm, cells[i * 2 + 1] - cym));
  for (let i = 0; i < cnt; i++) data[i * 3 + 2] = clamp01(Math.hypot(cells[i * 2] - cxm, cells[i * 2 + 1] - cym) / maxR);

  const box = new THREE.BoxGeometry(1, 1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = box.index;
  geo.setAttribute("position", box.getAttribute("position"));
  geo.setAttribute("normal", box.getAttribute("normal"));
  geo.setAttribute("aCell", new THREE.InstancedBufferAttribute(new Float32Array(cells), 2));
  geo.setAttribute("aData", new THREE.InstancedBufferAttribute(new Float32Array(data), 3));
  geo.instanceCount = cnt;

  const rip = [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, -99, 0));
  const uni = {
    uPitch: { value: pitch }, uZ0: { value: 2.2 }, uLen: { value: 3.4 },
    uIntro: { value: 0 }, uCollapse: { value: 0 }, uTime: ink.u.uTime,
    uRip: { value: rip }, uPtr: { value: new THREE.Vector3(0, 0, 0) },
  };
  const mat = ink.boxes(VERT, FRAG, uni, 1);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;

  // the iris: a dark disc behind the wall that opens from the middle of the face, with an ink line round its edge
  const irisMat = new THREE.ShaderMaterial({
    vertexShader: "void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform vec3 uDeep; void main() { gl_FragColor = vec4(uDeep, 1.0); }",
    uniforms: { uDeep: ink.u.uDeep },
  });
  const irisGeo = new THREE.CircleGeometry(1, 96);
  const iris = new THREE.Group();
  const disc = new THREE.Mesh(irisGeo, irisMat);
  const ring = fatLines(circleSegs(1, 96, 0.01), ink.lines({ width: 1.4, alpha: 0.9 }));
  iris.add(disc, ring);
  iris.position.set(cxm, cym, -12);
  iris.visible = false;

  // the way on: cubes drifting round the line the camera will fly along, and a ring every so often to read the speed by
  const tr = rng(7);
  const tcubes: { x: number; y: number; z: number; s: number }[] = [];
  const tn = lite ? 90 : 170;
  for (let i = 0; i < tn; i++) {
    const a = tr() * Math.PI * 2, rad = 2.8 + Math.pow(tr(), 0.7) * 13;
    tcubes.push({ x: cxm + Math.cos(a) * rad, y: cym + Math.sin(a) * rad, z: -26 - tr() * (TUN_Z + 70), s: 0.45 + Math.pow(tr(), 2.5) * 1.9 });
  }
  const tunnel = makeDrift(ink, tcubes, 9);
  tunnel.mesh.visible = false;
  const tunnelMat = tunnel.mesh.material as THREE.ShaderMaterial;
  const tRings: Float32Array[] = [];
  for (let i = 0; i < 9; i++) {
    const s = circleSegs(10 + (i % 3) * 2.2, 72, -34 - i * 24);
    for (let k = 0; k < s.length; k += 3) { s[k] += cxm; s[k + 1] += cym; }
    tRings.push(s);
  }
  const tunnelRings = fatLines(mergeSegs(tRings), ink.lines({ width: 1.2, alpha: 0.55 }));
  tunnelRings.visible = false;
  const tunnelRingMat = tunnelRings.material as THREE.ShaderMaterial;

  const scene = new THREE.Scene();
  scene.add(mesh, iris, tunnel.mesh, tunnelRings);

  // the wall's own sizes, for the camera and for turning the pointer into wall coordinates
  const wallW = cols * pitch;
  const FOV = 30;
  const fit = (f: Frame) => (f.portrait ? 0.58 : 0.8 * Math.min(1, Math.pow((f.w / f.h) / 1.6, 0.8))); // (tall: the words take the top, so the head must stay under them)
  const dist = (f: Frame) => {
    const th = Math.tan((FOV * Math.PI) / 360);
    const dh = WALL_H / (fit(f) * 2 * th);
    const dw = wallW / ((f.portrait ? 0.8 : 0.9) * 2 * th * (f.w / f.h)); // on a tall screen the words take the top: the head is a little smaller
    return Math.max(dh, dw);
  };
  const centre = (f: Frame) => (f.portrait ? { cx: 0.5, cy: 0.72 } : { cx: 0.745, cy: 0.52 });

  let t0 = -1, ripI = 0, lastRipT = 0, lastX = 0, lastY = 0;
  const ptrSm = { x: 0, y: 0, k: 0 };
  let lastFrame: Frame | null = null;

  const toWall = (f: Frame, sx: number, sy: number) => {
    const th = Math.tan((FOV * Math.PI) / 360);
    const ppu = f.h / (2 * dist(f) * th);   // pixels per world unit at the wall
    const c = centre(f);
    return { x: (sx - c.cx * f.w) / ppu + cxm, y: -(sy - c.cy * f.h) / ppu + cym };
  };
  const onDown = (e: PointerEvent) => {
    const f = lastFrame;
    if (!f || uni.uCollapse.value > 0.05) return;
    const p = toWall(f, e.clientX, e.clientY);
    rip[ripI].set(p.x, p.y, ink.u.uTime.value, 1.5);
    ripI = (ripI + 1) % rip.length;
  };
  window.addEventListener("pointerdown", onDown, { passive: true });

  return {
    scene,
    look(c) {
      return { bg: "paper", flip: smooth(0.7, 0.74, c), fogNear: 18, fogFar: 62 } satisfies ZoneLook;
    },
    update(c, f) {
      lastFrame = f;
      if (t0 < 0) t0 = f.t;
      const uc = smooth(0.3, TUN_AT, c);
      uni.uIntro.value = clamp01((f.t - t0) / 2.4);
      uni.uCollapse.value = uc;
      mesh.visible = uc < 0.995;
      // the iris: just ahead of the pins that are sinking, then on over the whole screen; once the whole screen is dark it goes (it is
      // the same dark as the ground) and the tunnel behind it fades in, so the camera has somewhere to fly
      const r = (maxR * Math.max(0, uc - 0.04)) / 0.56 + 90 * Math.pow(smooth(0.7, 1, uc), 2);
      iris.visible = uc > 0.02 && c < TUN_AT + 0.025;
      iris.scale.setScalar(Math.max(0.001, r));
      const inTunnel = c > TUN_AT + 0.02;
      tunnel.mesh.visible = inTunnel; tunnelRings.visible = inTunnel;
      if (inTunnel) {
        const gone = 1 - smooth(TUN_AT + 0.025, TUN_AT + 0.14, c);
        tunnelMat.uniforms.uFade.value = gone; tunnelRingMat.uniforms.uFade.value = gone;
      }
      // pointer -> a push under the pointer, and a small ripple now and then while it moves
      const sx = (f.ptr.x * 0.5 + 0.5) * f.w, sy = (0.5 - f.ptr.y * 0.5) * f.h;
      const p = toWall(f, sx, sy);
      const target = f.ptr.on && uc < 0.2 ? 1 : 0;
      ptrSm.k += (target - ptrSm.k) * (1 - Math.exp(-f.dt * 8));
      ptrSm.x += (p.x - ptrSm.x) * (1 - Math.exp(-f.dt * 14));
      ptrSm.y += (p.y - ptrSm.y) * (1 - Math.exp(-f.dt * 14));
      uni.uPtr.value.set(ptrSm.x, ptrSm.y, ptrSm.k);
      const moved = Math.hypot(sx - lastX, sy - lastY);
      if (f.ptr.on && moved > 90 && f.t - lastRipT > 0.22 && uc < 0.2) {
        rip[ripI].set(p.x, p.y, f.t, Math.min(0.9, moved / 400));
        ripI = (ripI + 1) % rip.length;
        lastRipT = f.t; lastX = sx; lastY = sy;
      }
    },
    camera(c, f, out: Pose) {
      const D = dist(f);
      const dive = smooth(0.3, 0.7, c);
      const r = D * (1 - dive * 0.4);
      // past the dive the camera flies on, straight ahead, through the iris (and the swing of the head's orbit goes with the head)
      const leave = clamp01((c - TUN_AT) / (1 - TUN_AT));
      const fly = -(D * 0.6 + TUN_Z) * Math.pow(leave, 1.5);
      const sway = 1 - smooth(TUN_AT, TUN_AT + 0.08, c);
      const yaw = (f.ptr.x * 0.2 + Math.sin(f.t * 0.23) * 0.045) * sway;
      const pitch = (-f.ptr.y * 0.11 + Math.sin(f.t * 0.19 + 1) * 0.02) * sway;
      out.px = Math.sin(yaw) * Math.cos(pitch) * r + cxm;
      out.py = Math.sin(pitch) * r + cym;
      out.pz = Math.cos(yaw) * Math.cos(pitch) * r + fly;
      out.lx = cxm; out.ly = cym; out.lz = fly;
      out.fov = FOV + 42 * smooth(TUN_AT, 0.9, c);      // the lens opens as the camera speeds up
      out.roll = -yaw * 0.12;
      const ce = centre(f);
      const mid = smooth(TUN_AT + 0.02, 0.92, c);       // and the middle of the world comes to the middle of the screen
      out.cx = ce.cx + (0.5 - ce.cx) * mid; out.cy = ce.cy + (0.5 - ce.cy) * mid;
    },
    dispose() {
      window.removeEventListener("pointerdown", onDown);
      geo.dispose(); box.dispose(); mat.dispose(); irisGeo.dispose(); irisMat.dispose();
      tunnel.dispose(); tunnelRings.geometry.dispose();
    },
  };
}
