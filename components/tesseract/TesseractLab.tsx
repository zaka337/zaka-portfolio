"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { PROJECTS } from "@/lib/projects";
import { audioRunning, setSound, unlockSound } from "@/lib/sound";
import { CELLS, EDGES, VERTS, dot4, identity, mul, mulV, norm4, orthonormalize, planeRotation, project, rotationInPlane, type M4, type V4 } from "@/lib/tesseract4d";
import { EDGE_FROM, createIntro, type CId, type Intro, type IntroOut } from "./intro";
import "./tesseract.css";

/* The five cursors that build this page on a first visit (intro.ts has the choreography and the sound; the same cast as the home screen's
   intro, components/homebuild). Plays once per session; ?build replays it, ?build&t=2.4 freezes it at that second, &speed=0.5 is slow
   motion, &lite=1 is the phone version. Never for reduced motion or the "calm" setting. */
const CURSORS: Array<{ id: CId; name: string; role: string; color: string }> = [
  { id: "c1", name: "Next.js", role: "layout", color: "#ff9b6e" },
  { id: "c2", name: "React", role: "components", color: "#8ec0ff" },
  { id: "c3", name: "TypeScript", role: "type", color: "#7ddfa8" },
  { id: "c4", name: "Three.js", role: "3D", color: "#c3a6ff" },
  { id: "c5", name: "CSS", role: "style", color: "#ffd36b" },
];
const SHOWN_KEY = "zk-tess-shown";

/* PROTOTYPE: the projects as the faces of a tesseract, a four-dimensional cube (maths in lib/tesseract4d.ts).

   A tesseract has 8 cubic cells. Each cell is one of the eight destinations (six projects, About, Contact) and has its own poster mapped
   onto one of its square faces, so the posters are part of the 4D object: they turn, warp and pass through each other with it. Drag to turn
   the shape through the fourth dimension, or choose a cell: the shape turns until that cell is the big cube at the front, and then turns
   again (in ordinary 3D) until its poster faces you, upright.

   Everything on screen is redrawn every frame from 16 corners; nothing is pre-rendered. The ink colour follows the theme (light or dark),
   also when it is switched while the page is open. Linked from the tools hub, the Projects page, Ctrl+K and the terminal, and kept out of
   search and the sitemap while it is a prototype (docs/TESSERACT.md). The normal Projects page is untouched. Without WebGL it shows the
   eight places as a plain list. */

interface Item { id: string; n: string; title: string; kind: string; year: string; pitch: string; chips: string[]; href: string; shot?: string }

const buildItems = (): Item[] => {
  const p = (slug: string, n: string): Item => {
    const x = PROJECTS.find((q) => q.slug === slug)!;
    return { id: slug, n, title: x.title, kind: x.kind, year: x.year, pitch: x.pitch, chips: x.chips.slice(0, 4), href: `/projects/${slug}`, shot: x.shot };
  };
  // the order of CELLS: near (w+), far (w-), x+, x-, y+, y-, z+, z-
  return [
    p("qa-with-zaka", "01"),
    { id: "contact", n: "07", title: "Contact", kind: "Start a project brief", year: "NOW", pitch: "Tell me what you need. A short form, or a call at a time that suits us both.", chips: ["Brief", "Call", "Email"], href: "/contact-me" },
    p("zong-health-scanner", "02"),
    p("momcare-ai", "03"),
    p("glamourhub", "04"),
    p("bazaarbox", "05"),
    p("portfolio", "06"),
    { id: "about", n: "08", title: "About", kind: "Story, toolkit, journey", year: "2026", pitch: "From a first line of HTML to production apps: who is behind all this.", chips: ["Story", "Toolkit", "Journey"], href: "/about" },
  ];
};

/* ---- which face of its cell carries a project's poster ----
   Every square face belongs to two cells, so the eight posters must sit on eight different faces. Going round the cells in this order
   (w+, x+, y+, z+, w-, x-, y-, z-), each one uses the face it shares with the next, and no two ever share a face. */
const RING = [0, 2, 4, 6, 1, 3, 5, 7];

const det3 = (a: number[], b: number[], c: number[]) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
const det4 = (a: V4, b: V4, c: V4, d: V4) => {
  const m = [a, b, c, d]; let s = 0;
  for (let j = 0; j < 4; j++) { const cols = [0, 1, 2, 3].filter((k) => k !== j); s += (j % 2 ? -1 : 1) * m[0][j] * det3(cols.map((k) => m[1][k]), cols.map((k) => m[2][k]), cols.map((k) => m[3][k])); }
  return s;
};
interface Face { quad: [V4, V4, V4, V4]; u: V4; v: V4; nbr: number; owner: number }
/** The face that cell `ci` shares with cell `nb` (the cell's poster is on the front side of it) */
function faceFor(ci: number, nb: number): Face {
  const A = CELLS[ci], B = CELLS[nb];
  const shared = A.verts.filter((v) => B.verts.includes(v));
  const ring = A.faces.find((f) => f.every((v) => shared.includes(v)))!;
  let q = ring.map((i) => VERTS[i]) as [V4, V4, V4, V4];
  const axes = (k: [V4, V4, V4, V4]) => ({ u: k[1].map((x, i) => (x - k[0][i]) / 2) as V4, v: k[3].map((x, i) => (x - k[0][i]) / 2) as V4 });
  let { u, v } = axes(q);
  // never mirrored once the cell is at the front: the frame (u, v, neighbour, cell) must be right-handed
  if (det4(u, v, B.center, A.center) < 0) { q = [q[1], q[0], q[3], q[2]]; ({ u, v } = axes(q)); }
  return { quad: q, u, v, nbr: nb, owner: ci };
}
/** All 24 faces. Going round the ring, each cell owns the faces it shares with the next three cells (the fourth, opposite, shares none), so
    every face has exactly one owner: its poster is on the front side, and the other cell's poster is on the back side. */
const ALL_FACES: Face[] = RING.flatMap((ci, r) => [1, 2, 3].map((d) => faceFor(ci, RING[(r + d) % 8])));
/** The face that carries a cell's poster when it is chosen: the one it shares with the next cell in the ring */
const PRIMARY = (ci: number) => faceFor(ci, RING[(RING.indexOf(ci) + 1) % 8]);

/* ---- the posters, drawn on canvases ---- */
const wrapLines = (g: CanvasRenderingContext2D, text: string, maxW: number): string[] => {
  const out: string[] = []; let line = "";
  for (const w of text.split(" ")) { const t = line ? line + " " + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }
  if (line) out.push(line);
  return out;
};

/** One cell's poster (square, because it goes on a square face): paper, ink frame, big title that always fits, a screenshot when there is one */
function paintPoster(cv: HTMLCanvasElement, it: Item, img?: HTMLImageElement) {
  const S = cv.width, g = cv.getContext("2d")!, P = Math.round(S * 0.06), IW = S - 2 * P;
  g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, S, S);
  g.strokeStyle = "#0d0d0d"; g.lineWidth = S * 0.012; g.strokeRect(S * 0.014, S * 0.014, S - S * 0.028, S - S * 0.028);
  g.fillStyle = "#0d0d0d"; g.textBaseline = "alphabetic";
  const mono = (w: number, px: number) => `${w} ${px}px ui-monospace, Menlo, Consolas, monospace`;
  g.font = mono(700, S * 0.04); g.fillText(`${it.n}  /  ${it.year}`, P, P + S * 0.03);
  g.font = mono(500, S * 0.032); g.globalAlpha = 0.65; g.fillText(it.kind.toUpperCase().slice(0, 34), P, P + S * 0.03 + S * 0.05); g.globalAlpha = 1;
  // the title: as big as it can be while it fits in two lines
  const title = it.title.toUpperCase(); let fs = S * 0.15, lines: string[] = [];
  for (; fs > S * 0.06; fs -= 3) { g.font = `900 ${fs}px "Helvetica Neue", Helvetica, Arial, sans-serif`; lines = wrapLines(g, title, IW); if (lines.length <= 2 && lines.every((l) => g.measureText(l).width <= IW)) break; }
  let y = P + S * 0.03 + S * 0.05 + fs * 1.0;
  for (const l of lines.slice(0, 2)) { g.fillText(l, P, y); y += fs * 1.02; }
  const titleBottom = y - fs * 0.5;
  // the bottom: chips, and above them the pitch
  const chipsY = S - P - S * 0.005;
  g.font = mono(700, S * 0.03); g.fillText(it.chips.join("  ·  ").slice(0, 40), P, chipsY);
  g.font = `500 ${S * 0.04}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
  const pl = wrapLines(g, it.pitch, IW).slice(0, 2), lh = S * 0.05;
  const pitchTop = chipsY - S * 0.07 - pl.length * lh;
  pl.forEach((l, i) => g.fillText(l, P, pitchTop + lh * (i + 1) - lh * 0.2));
  // the middle: a screenshot, terminal lines, or (Contact, About) a big outlined number
  const areaTop = titleBottom + S * 0.015, areaH = Math.max(S * 0.1, pitchTop - areaTop - S * 0.01);
  if (img && img.naturalWidth) {
    const bh = Math.min(areaH, S * 0.36);
    g.save(); g.beginPath(); g.rect(P, areaTop, IW, bh); g.clip();
    const sc = Math.max(IW / img.naturalWidth, bh / img.naturalHeight);
    g.drawImage(img, P + (IW - img.naturalWidth * sc) / 2, areaTop + (bh - img.naturalHeight * sc) / 2, img.naturalWidth * sc, img.naturalHeight * sc);
    g.restore(); g.lineWidth = S * 0.008; g.strokeRect(P, areaTop, IW, bh);
  } else if (it.href.startsWith("/projects/")) {
    g.font = mono(700, S * 0.034); g.globalAlpha = 0.55;
    g.fillText(`$ open ${it.id}`, P, areaTop + S * 0.06); g.fillText("source and case study", P, areaTop + S * 0.11); g.globalAlpha = 1;
  } else {
    const nf = Math.min(areaH * 1.15, S * 0.32);
    g.font = `900 ${nf}px "Helvetica Neue", Helvetica, Arial, sans-serif`; g.lineWidth = S * 0.007; g.strokeStyle = "#0d0d0d";
    g.strokeText(it.n, P, areaTop + areaH * 0.9);
  }
}

/** 3D axis-angle rotation, as a 4D turn that leaves w alone */
function axisTurn(a: [number, number, number], th: number): M4 {
  const c = Math.cos(th), s = Math.sin(th), t = 1 - c, [x, y, z] = a, m = identity();
  const r = [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) m[i * 4 + j] = r[i * 3 + j];
  return m;
}

interface Anim { kind: "4d" | "3d"; u?: V4; v?: V4; axis?: [number, number, number]; total: number; done: number; t: number; dur: number; idx: number }

export default function TesseractLab() {
  const host = useRef<HTMLDivElement>(null);
  const [items] = useState(buildItems);
  const [sel, setSel] = useState<number | null>(null);
  const [front, setFront] = useState(0);
  const [mode, setMode] = useState<"4d" | "3d">("4d");
  const [auto, setAuto] = useState(true);
  const api = useRef<{ bring: (i: number) => void; release: () => void; setAuto: (b: boolean) => void; setMode: (m: "4d" | "3d") => void } | null>(null);
  // The intro has sound (lib/sound.ts), but a browser only lets audio start after a tap or key press and the intro starts by itself, so
  // while it runs a small "Tap for sound" button is offered unless the audio is already awake. The tap turns sound on for good.
  const [go, setGo] = useState(false);
  const [snd, setSnd] = useState<"hidden" | "ask" | "thanks">("hidden");
  const thanksTimer = useRef(0);
  const onSound = () => {
    const ok = setSound(true); // inside the tap: this is what lets the browser start the audio
    unlockSound();
    setSnd(ok ? "thanks" : "hidden");
    window.clearTimeout(thanksTimer.current);
    if (ok) thanksTimer.current = window.setTimeout(() => setSnd("hidden"), 1600);
  };
  useEffect(() => () => window.clearTimeout(thanksTimer.current), []);

  useEffect(() => {
    const el = host.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.hasAttribute("data-calm");
    // ---- does the intro play? first visit of the session, or ?build; never when calm ----
    const qs = new URLSearchParams(location.search);
    let shown = false; try { shown = sessionStorage.getItem(SHOWN_KEY) === "1"; } catch { /* storage blocked: it just plays */ }
    const seekQ = qs.has("t") ? Number(qs.get("t")) : NaN, speedQ = qs.has("speed") ? Number(qs.get("speed")) : NaN;
    const willPlay = !calm && (qs.has("build") || qs.has("t") || !shown);
    const ua = navigator.userAgent || "";
    const lite = qs.has("lite") || window.matchMedia("(max-width: 768px)").matches || /FBAN|FBAV|Instagram|LinkedInApp|Snapchat|TikTok|musical_ly|Twitter/i.test(ua);
    // what the intro has drawn so far: all zero until it starts (nothing of the shape shows), all one when it is over or never plays
    const introOut: IntroOut = { edgeP: new Float32Array(EDGES.length), dotK: new Float32Array(VERTS.length), tintK: new Float32Array(8), posterK: new Float32Array(8), turn: 0.25 };
    if (!willPlay) { introOut.edgeP.fill(1); introOut.dotK.fill(1); introOut.tintK.fill(1); introOut.posterK.fill(1); introOut.turn = 1; el.removeAttribute("data-pre"); }
    let intro: Intro | null = null, introLive = willPlay, introT = 0, introSkipping = false, introFrozen = false, cancelled = false, introTimer = 0;
    const speedK = Number.isFinite(speedQ) && speedQ > 0 ? speedQ : 1;
    const inkNow = () => getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#0d0d0d";

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (err) {
      // No WebGL (an old device, or the browser has 3D switched off). The page is linked from the site, so it must not end as an error
      // page: show the eight places as a plain list instead.
      console.error("the tesseract needs WebGL, showing the plain list instead", err);
      el.removeAttribute("data-pre");
      el.setAttribute("data-nogl", ""); // the stylesheet does the rest (tesseract.css, "no WebGL")
      return;
    }
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.domElement.className = "tl-canvas";
    el.prepend(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 10);
    const world = new THREE.Group();
    scene.add(world);

    // edges: 32 thin ink tubes, re-aimed every frame; corners: 16 dots
    const inkMats: THREE.MeshBasicMaterial[] = [];
    const inkMat = (extra: THREE.MeshBasicMaterialParameters = {}) => { const m = new THREE.MeshBasicMaterial({ color: inkNow(), ...extra }); inkMats.push(m); return m; };
    const edgeMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 6, 1, true), inkMat(), EDGES.length);
    const dotMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), inkMat(), VERTS.length);
    edgeMesh.frustumCulled = false; dotMesh.frustumCulled = false;
    world.add(edgeMesh, dotMesh);

    // a faint tint on every cell, so each cube reads as a volume
    const tints = CELLS.map((c) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(c.faces.length * 6 * 3), 3).setUsage(THREE.DynamicDrawUsage));
      const m = new THREE.Mesh(geo, inkMat({ transparent: true, opacity: 0.018, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 }));
      m.frustumCulled = false; world.add(m);
      return m;
    });

    // the ink follows the theme: switching light/dark while the page is open recolours the shape at once
    const mo = new MutationObserver(() => { const c = inkNow(); inkMats.forEach((m) => m.color.set(c)); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    // the posters: one texture per cell, shown on the faces of the shape. Every face carries two: the owner's on its front side and the other cell's on
    // its back side. Each is a subdivided square, so the 4D perspective bends the picture the way it bends the cube.
    const N = 8;
    const texes = items.map((it) => {
      const cv = document.createElement("canvas"); cv.width = 768; cv.height = 768;
      paintPoster(cv, it);
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      if (it.shot) { const im = new Image(); im.onload = () => { paintPoster(cv, it, im); tex.needsUpdate = true; }; im.src = it.shot; }
      return tex;
    });
    const idx: number[] = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a0 = j * (N + 1) + i, b0 = a0 + 1, c0 = a0 + N + 1, d0 = c0 + 1; idx.push(a0, b0, d0, a0, d0, c0); }
    const uvFor = (flip: boolean) => {
      const uv = new Float32Array((N + 1) * (N + 1) * 2);
      for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { uv[(j * (N + 1) + i) * 2] = flip ? 1 - i / N : i / N; uv[(j * (N + 1) + i) * 2 + 1] = j / N; }
      return new THREE.BufferAttribute(uv, 2);
    };
    const posters: THREE.Mesh[] = [];
    const faceMeshes = ALL_FACES.map((fc) => {
      const pos = new THREE.BufferAttribute(new Float32Array((N + 1) * (N + 1) * 3), 3).setUsage(THREE.DynamicDrawUsage);
      const mk = (side: THREE.Side, cell: number, flip: boolean) => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", pos); geo.setAttribute("uv", uvFor(flip)); geo.setIndex(idx);
        geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100); // it moves every frame: always test it
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: texes[cell], side, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, transparent: willPlay, opacity: willPlay ? 0 : 1 }));
        m.frustumCulled = false; m.userData.cell = cell; world.add(m); posters.push(m);
        return m;
      };
      return { fc, pos, front: mk(THREE.FrontSide, fc.owner, false), back: mk(THREE.BackSide, fc.nbr, true) };
    });
    const faces = CELLS.map((_c, ci) => PRIMARY(ci)); // the face each cell turns towards you

    const state: { R: M4; auto: boolean; mode: "4d" | "3d"; sel: number | null; hover: number; anim: Anim | null; drag: { x: number; y: number } | null } = {
      R: identity(), auto: !calm, mode: "4d", sel: null, hover: -1, anim: null, drag: null,
    };
    state.R = mul(planeRotation(0, 2, 0.5), mul(planeRotation(1, 2, -0.35), mul(planeRotation(0, 3, 0.5), planeRotation(1, 3, 0.3))));
    const D = 4.2; // distance of the 4D eye
    const rot = (i: number, j: number, a: number) => { state.R = mul(planeRotation(i, j, a), state.R); };

    /* choose a cell: first turn the shape in 4D until the cell's middle points at the 4D eye (it becomes the big cube at the front), then in
       ordinary 3D until the cell's poster faces the viewer, upright */
    const startFacing = (idx: number) => {
      const f = faces[idx], Rm = state.R;
      const u = mulV(Rm, f.u), v = mulV(Rm, f.v), n = mulV(Rm, CELLS[f.nbr].center);
      const U = norm4([u[0], u[1], u[2], 0]), V0 = [v[0], v[1], v[2]], Nn = norm4([n[0], n[1], n[2], 0]);
      const k = U[0] * V0[0] + U[1] * V0[1] + U[2] * V0[2], Vv = norm4([V0[0] - k * U[0], V0[1] - k * U[1], V0[2] - k * U[2], 0]);
      // Q takes (u, v, n) to (x, y, z): its rows are u, v, n
      const Q = [U[0], U[1], U[2], Vv[0], Vv[1], Vv[2], Nn[0], Nn[1], Nn[2]];
      const tr = Q[0] + Q[4] + Q[8], th = Math.acos(Math.max(-1, Math.min(1, (tr - 1) / 2)));
      if (th < 1e-3) { state.sel = idx; setSel(idx); return; }
      let ax: [number, number, number];
      if (th > Math.PI - 1e-3) { // half a turn: the axis is in the symmetric part
        const B = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (Q[i * 3 + j] + (i === j ? 1 : 0)) / 2));
        const col = [0, 1, 2].map((j) => Math.hypot(B[0][j], B[1][j], B[2][j])); const j = col.indexOf(Math.max(...col));
        ax = [B[0][j], B[1][j], B[2][j]].map((x) => x / col[j]) as [number, number, number];
      } else {
        const s = 2 * Math.sin(th); ax = [(Q[7] - Q[5]) / s, (Q[2] - Q[6]) / s, (Q[3] - Q[1]) / s];
      }
      state.anim = { kind: "3d", axis: ax, total: th, done: 0, t: 0, dur: calm ? 0.0001 : 0.85, idx };
    };
    const bring = (idx: number) => {
      const c = mulV(state.R, CELLS[idx].center), ew: V4 = [0, 0, 0, 1];
      const d = Math.max(-1, Math.min(1, dot4(c, ew))), theta = Math.acos(d);
      state.sel = null; setSel(null);
      if (theta < 1e-3) { startFacing(idx); return; }
      let v: V4 = [ew[0] - d * c[0], ew[1] - d * c[1], ew[2] - d * c[2], ew[3] - d * c[3]];
      if (Math.hypot(...v) < 1e-6) { const e: V4 = [1, 0, 0, 0]; const k = dot4(e, c); v = [e[0] - k * c[0], e[1] - k * c[1], e[2] - k * c[2], e[3] - k * c[3]]; }
      state.anim = { kind: "4d", u: c, v: norm4(v), total: theta, done: 0, t: 0, dur: calm ? 0.0001 : 1.0, idx };
    };
    const release = () => { state.sel = null; setSel(null); };
    api.current = { bring, release, setAuto: (b) => { state.auto = b; }, setMode: (m) => { state.mode = m; } };

    // the middle of a poster on screen, for tests
    const faceCenterScreen = (ci: number) => {
      const P = faces[ci].quad.map((p) => project(mulV(state.R, p), D));
      const v = new THREE.Vector3(P.reduce((s, p) => s + p[0], 0) / 4, P.reduce((s, p) => s + p[1], 0) / 4, P.reduce((s, p) => s + p[2], 0) / 4);
      world.localToWorld(v); v.project(camera);
      const r = renderer.domElement.getBoundingClientRect();
      return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
    };
    /* ---- where things are on screen, for the cursors of the intro (the camera never moves, the shape sits at world.position) ---- */
    const cr = { left: 0, top: 0, width: 1, height: 1 }; // the canvas's box, kept by resize()
    const v3 = new THREE.Vector3();
    const screenOf = (x: number, y: number, z: number): [number, number] => {
      v3.set(x + world.position.x, y + world.position.y, z + world.position.z).project(camera);
      return [cr.left + ((v3.x + 1) / 2) * cr.width, cr.top + ((1 - v3.y) / 2) * cr.height];
    };
    const cornerP = (i: number) => project(mulV(state.R, VERTS[i]), D);
    const meanScreen = (pts: Array<[number, number, number, number]>) => screenOf(pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length, pts.reduce((s, p) => s + p[2], 0) / pts.length);
    const vertexScreen = (i: number) => { const p = cornerP(i); return screenOf(p[0], p[1], p[2]); };
    const edgeTip = (a: number, b: number, u: number) => { const A = cornerP(a), B = cornerP(b); return screenOf(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u); };
    const cellScreen = (ci: number) => meanScreen(CELLS[ci].verts.map(cornerP));
    const posterScreen = (ci: number) => meanScreen(faces[ci].quad.map((p) => project(mulV(state.R, p), D)));

    /* ---- the intro: five cursors build the page. It writes progress numbers into introOut (read by the frame loop below) and moves
       DOM elements; the page is locked while it runs and any click, key, wheel, touch or resize skips it ---- */
    const bits = () => ({
      cur: Object.fromEntries(CURSORS.map((c) => [c.id, el.querySelector<HTMLElement>(`[data-tl="cur-${c.id}"]`)!])) as Record<CId, HTMLElement>,
      rips: Array.from(el.querySelectorAll<HTMLElement>("[data-tl^='rip']")),
      eyebrow: el.querySelector<HTMLElement>(".tl-title .tl-eyebrow")!, h1: el.querySelector<HTMLElement>(".tl-title h1")!, lede: el.querySelector<HTMLElement>(".tl-lede"),
      index: Array.from(el.querySelectorAll<HTMLElement>(".tl-index li")), hud: el.querySelector<HTMLElement>(".tl-hud")!, controls: el.querySelector<HTMLElement>(".tl-controls")!, top: el.querySelector<HTMLElement>(".tl-top")!,
    });
    const skipEvents = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    const skip = (e?: Event) => {
      if (e && (e.target as Element | null)?.closest?.(".tl-sound")) return; // a tap on the sound button is not a wish to skip
      if (introLive && intro) introSkipping = true;
    };
    const endIntro = () => {
      if (!introLive && !intro) return;
      introLive = false;
      try { intro?.finish(); } catch { /* the plain page is what is left */ }
      intro = null;
      introOut.edgeP.fill(1); introOut.dotK.fill(1); introOut.tintK.fill(1); introOut.posterK.fill(1); introOut.turn = 1;
      for (const m of posters) { const mat = m.material as THREE.MeshBasicMaterial; mat.opacity = 1; if (mat.transparent) { mat.transparent = false; mat.needsUpdate = true; } m.visible = true; }
      skipEvents.forEach((n) => removeEventListener(n, skip, true)); removeEventListener("resize", skip);
      el.removeAttribute("data-pre"); el.removeAttribute("data-live");
      if (!introFrozen) { try { sessionStorage.setItem(SHOWN_KEY, "1"); } catch { /* ignore */ } }
      setGo(false); setSnd("hidden");
    };
    const startIntro = () => {
      if (cancelled || !introLive) return;
      try {
        resize(); // the layout is final now (fonts are in): measure it
        intro = createIntro({ ...bits(), vertexScreen, edgeTip, cellScreen, posterScreen, out: introOut, lite, speed: speedK });
        el.removeAttribute("data-pre"); el.setAttribute("data-live", "");
        if (Number.isFinite(seekQ)) { introFrozen = true; introT = Math.max(0, Math.min(intro.duration, seekQ)); intro.render(introT, false, false); setGo(true); return; }
        intro.render(0, false, false);
        skipEvents.forEach((n) => addEventListener(n, skip, { capture: true, passive: true })); addEventListener("resize", skip);
        setGo(true); setSnd(audioRunning() ? "hidden" : "ask");
      } catch (err) {
        console.error("the tesseract intro could not start, showing the page as it is", err);
        endIntro();
      }
    };

    const tessHook = {
      bring, release, rotate: rot, faceCenterScreen,
      state: () => ({ sel: state.sel, hover: state.hover, anim: state.anim ? state.anim.kind : null }), setAuto: (b: boolean) => { state.auto = b; },
      intro: () => ({ live: introLive, started: !!intro, t: introT, duration: intro ? intro.duration : 0, frozen: introFrozen, skipping: introSkipping }),
      skipIntro: () => skip(),
    };

    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
    const pick = (cx: number, cy: number) => {
      const r = renderer.domElement.getBoundingClientRect();
      ptr.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ptr, camera);
      const hit = ray.intersectObjects(posters, false)[0]; // the nearest one: a real 3D hit, so a poster behind another cannot be clicked
      return hit ? (hit.object.userData.cell as number) : -1;
    };

    (window as unknown as { __tess?: unknown }).__tess = { ...tessHook, pickAt: pick };

    let moved = 0;
    const down = (e: PointerEvent) => { if (introLive) return; state.drag = { x: e.clientX, y: e.clientY }; moved = 0; renderer.domElement.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (introLive) return;
      if (state.drag) {
        const dx = e.clientX - state.drag.x, dy = e.clientY - state.drag.y;
        state.drag = { x: e.clientX, y: e.clientY }; moved += Math.abs(dx) + Math.abs(dy);
        if (state.anim) return;
        if (state.mode === "4d") { rot(0, 3, dx * 0.006); rot(1, 3, dy * 0.006); } else { rot(0, 2, dx * 0.006); rot(1, 2, dy * 0.006); }
      } else {
        const h = pick(e.clientX, e.clientY);
        if (h !== state.hover) { state.hover = h; renderer.domElement.style.cursor = h >= 0 ? "pointer" : "grab"; }
      }
    };
    const up = (e: PointerEvent) => {
      if (introLive) return;
      const wasDrag = moved > 6; state.drag = null;
      try { renderer.domElement.releasePointerCapture(e.pointerId); } catch { /* not captured */ }
      if (!wasDrag) { const h = pick(e.clientX, e.clientY); if (h >= 0 && !state.anim) bring(h); }
    };
    renderer.domElement.addEventListener("pointerdown", down);
    renderer.domElement.addEventListener("pointermove", move);
    renderer.domElement.addEventListener("pointerup", up);
    renderer.domElement.style.cursor = "grab";

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false); camera.aspect = w / Math.max(1, h);
      camera.position.z = camera.aspect < 0.9 ? 10 / Math.max(0.5, camera.aspect * 1.1) : 10; // a tall phone screen: step back so it all fits
      world.position.set(camera.aspect > 1.25 ? 0.8 : 0, camera.aspect < 0.9 ? 0.3 : 0, 0);   // a wide screen: make room for the title
      camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      const r = renderer.domElement.getBoundingClientRect(); cr.left = r.left; cr.top = r.top; cr.width = r.width || 1; cr.height = r.height || 1;
    };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();

    // ---- every frame: turn, project the corners, aim the edges, bend the posters ----
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up3 = new THREE.Vector3(0, 1, 0), a3 = new THREE.Vector3(), b3 = new THREE.Vector3(), d3 = new THREE.Vector3(), s3 = new THREE.Vector3(), p3 = new THREE.Vector3();
    let raf = 0, last = performance.now(), lastFrontSet = 0;
    const ease = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    const bi0 = () => { let b = -9, i = 0; CELLS.forEach((c, ci) => { const w = mulV(state.R, c.center)[3]; if (w > b) { b = w; i = ci; } }); return i; };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (state.anim) {
        const a = state.anim; a.t += dt;
        const p = ease(Math.min(1, a.t / a.dur)), target = a.total * p;
        if (target > a.done) {
          state.R = mul(a.kind === "4d" ? rotationInPlane(a.u!, a.v!, target - a.done) : axisTurn(a.axis!, target - a.done), state.R);
          a.done = target;
        }
        if (a.t >= a.dur) {
          state.R = orthonormalize(state.R); state.anim = null;
          if (a.kind === "4d") startFacing(a.idx); else { state.sel = a.idx; setSel(a.idx); }
        }
      } else if (state.auto && !state.drag && state.sel === null && !introFrozen) {
        const tk = introLive ? introOut.turn : 1; // the shape drifts slowly while the cursors build it, then picks up its pace
        rot(0, 3, 0.16 * dt * tk); rot(1, 3, 0.11 * dt * tk); rot(2, 3, 0.07 * dt * tk); rot(0, 2, 0.03 * dt * tk);
      }
      if (Math.floor(now / 1500) !== Math.floor((now - dt * 1000) / 1500)) state.R = orthonormalize(state.R);

      // the intro's clock (after the turn, before anything is drawn: its cursors follow the shape as it is right now)
      if (intro) {
        try {
          if (!introFrozen) introT += dt * (introSkipping ? 9 : speedK);
          const end = intro.duration;
          if (introT >= end || (introSkipping && introT >= end - 0.4)) { intro.render(end, !introFrozen, introSkipping); endIntro(); }
          else intro.render(introT, !introFrozen, introSkipping);
        } catch (err) { console.error("the tesseract intro failed, showing the page as it is", err); endIntro(); }
      }

      const P3 = VERTS.map((v) => project(mulV(state.R, v), D));
      for (let i = 0; i < VERTS.length; i++) { const [x, y, z, s] = P3[i]; s3.setScalar(0.034 * s * introOut.dotK[i]); p3.set(x, y, z); m4.compose(p3, q.identity(), s3); dotMesh.setMatrixAt(i, m4); }
      for (let i = 0; i < EDGES.length; i++) {
        // while the intro draws it, an edge grows from the corner the pen started at, up to the pen's tip
        let ia = EDGES[i][0], ib = EDGES[i][1];
        if (EDGE_FROM[i] === ib) { ib = ia; ia = EDGES[i][1]; }
        const A = P3[ia], B = P3[ib], pe = introOut.edgeP[i];
        a3.set(A[0], A[1], A[2]); b3.set(A[0] + (B[0] - A[0]) * pe, A[1] + (B[1] - A[1]) * pe, A[2] + (B[2] - A[2]) * pe); d3.subVectors(b3, a3);
        const len = d3.length(), r = 0.014 * ((A[3] + B[3]) / 2) * (pe > 0.002 ? 1 : 0);
        q.setFromUnitVectors(up3, len > 1e-9 ? d3.normalize() : d3.set(0, 1, 0)); p3.addVectors(a3, b3).multiplyScalar(0.5); s3.set(r, len, r);
        m4.compose(p3, q, s3); edgeMesh.setMatrixAt(i, m4);
      }
      edgeMesh.instanceMatrix.needsUpdate = true; dotMesh.instanceMatrix.needsUpdate = true;

      CELLS.forEach((c, ci) => {
        // the cell's tint
        const tp = tints[ci].geometry.getAttribute("position") as THREE.BufferAttribute, arr = tp.array as Float32Array;
        let k = 0;
        for (const f of c.faces) for (const t of [0, 1, 2, 0, 2, 3]) { const pp = P3[f[t]]; arr[k++] = pp[0]; arr[k++] = pp[1]; arr[k++] = pp[2]; }
        tp.needsUpdate = true;
        (tints[ci].material as THREE.MeshBasicMaterial).opacity = (ci === state.hover || ci === state.sel ? 0.08 : 0.018) * introOut.tintK[ci];
      });
      // the posters: a grid of points across each face, each placed in 4D and then projected, so the picture bends with the perspective
      for (const fm of faceMeshes) {
        const Rq = fm.fc.quad.map((pt) => mulV(state.R, pt)), pr = fm.pos.array as Float32Array;
        for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
          const aa = 0.045 + 0.91 * (i / N), bb = 0.045 + 0.91 * (j / N);
          const w0 = (1 - aa) * (1 - bb), w1 = aa * (1 - bb), w2 = aa * bb, w3 = (1 - aa) * bb;
          const P4: V4 = [0, 1, 2, 3].map((d) => w0 * Rq[0][d] + w1 * Rq[1][d] + w2 * Rq[2][d] + w3 * Rq[3][d]) as V4;
          const o = project(P4, D), at = (j * (N + 1) + i) * 3;
          pr[at] = o[0]; pr[at + 1] = o[1]; pr[at + 2] = o[2];
        }
        fm.pos.needsUpdate = true;
      }
      posters.forEach((m) => {
        const mat = m.material as THREE.MeshBasicMaterial;
        mat.color.setScalar(m.userData.cell === state.hover && m.userData.cell !== state.sel ? 1 : 0.96);
        if (introLive) { const k = introOut.posterK[m.userData.cell as number]; mat.opacity = k; m.visible = k > 0.003; } // the React cursor places each poster
      });

      if (now - lastFrontSet > 150) { lastFrontSet = now; const b = bi0(); setFront((f) => (f === b ? f : b)); }
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);
    // the intro starts when the fonts are in (every rectangle is measured on the final layout). A timer, not a frame: a hidden pane runs none.
    if (willPlay) (document.fonts?.ready ?? Promise.resolve()).then(() => { introTimer = window.setTimeout(startIntro, 80); });

    const onKey = (e: KeyboardEvent) => {
      if (introLive) return;
      if (e.key === "Escape") release();
      else if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const cur = state.sel ?? bi0(); bring((cur + (e.key === "ArrowRight" ? 1 : 7)) % 8); }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelled = true; window.clearTimeout(introTimer); introLive = false; intro = null;
      skipEvents.forEach((n) => removeEventListener(n, skip, true)); removeEventListener("resize", skip);
      cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); window.removeEventListener("keydown", onKey);
      renderer.domElement.removeEventListener("pointerdown", down); renderer.domElement.removeEventListener("pointermove", move); renderer.domElement.removeEventListener("pointerup", up);
      posters.forEach((m) => { (m.material as THREE.MeshBasicMaterial).map?.dispose(); (m.material as THREE.Material).dispose(); m.geometry.dispose(); });
      tints.forEach((m) => { m.geometry.dispose(); });
      inkMats.forEach((m) => m.dispose());
      edgeMesh.geometry.dispose(); dotMesh.geometry.dispose();
      renderer.dispose(); renderer.domElement.remove(); api.current = null;
      delete (window as unknown as { __tess?: unknown }).__tess;
    };
  }, [items]);

  const toggleMode = useCallback(() => { const m = mode === "4d" ? "3d" : "4d"; setMode(m); api.current?.setMode(m); }, [mode]);
  const toggleAuto = useCallback(() => { setAuto((a) => { api.current?.setAuto(!a); return !a; }); }, []);
  const open = sel !== null ? items[sel] : null;

  return (
    <main className="tl-root" ref={host} data-pre="">
      <header className="tl-top">
        <Link href="/projects" prefetch={false} className="tl-back">{'←'} The normal projects page</Link>
        <span className="tl-tag">PROTOTYPE {'·'} A 4D VIEW</span>
      </header>

      <div className="tl-title">
        <p className="tl-eyebrow">A 4D CUBE</p>
        <h1>The<br />tesseract.</h1>
        <p className="tl-lede">A tesseract has exactly eight cubic cells. Here each cell is one of my projects, plus About and Contact, and its poster is on one of its faces. Drag to turn it through the fourth dimension, or choose a cell and it turns to face you.</p>
        <p className="tl-nogl-note">This browser could not start the 3D view, so here are the same eight places as a plain list.</p>
        <ol className="tl-index" aria-label="Choose a cell">
          {items.map((it, i) => (
            <li key={it.id}><button type="button" aria-current={sel === i ? "true" : undefined} data-front={front === i && sel === null ? "" : undefined} onClick={() => api.current?.bring(i)}><span>{it.n}</span>{it.title}</button></li>
          ))}
        </ol>
      </div>

      <div className="tl-hud" aria-live="polite">
        <span>NEAREST IN THE 4TH DIMENSION</span>
        <b>{items[front].title}</b>
      </div>

      <div className="tl-controls">
        <button type="button" className="tl-btn" aria-pressed={mode === "4d"} onClick={toggleMode}>Drag turns it in: {mode === "4d" ? "4D" : "3D"}</button>
        <button type="button" className="tl-btn" aria-pressed={auto} onClick={toggleAuto}>Auto-turn: {auto ? "on" : "off"}</button>
        <button type="button" className="tl-btn" onClick={() => api.current?.bring((open ? sel! + 1 : front + 1) % 8)}>Next cell</button>
      </div>

      {open && (
        <aside className="tl-panel" role="dialog" aria-label={`${open.title}, opened`}>
          <p className="tl-eyebrow">{open.n} {'·'} {open.title}</p>
          <p className="tl-sr-only">{open.pitch}</p>
          <div className="tl-actions">
            <Link className="tl-go" href={open.href} prefetch={false}>Open {open.id === "contact" || open.id === "about" ? "page" : "case study"} {'→'}</Link>
            <button type="button" className="tl-btn" onClick={() => api.current?.release()}>Back to the shape</button>
          </div>
        </aside>
      )}

      <nav className="tl-list" aria-label="The eight cells as plain links">
        {items.map((it) => <Link key={it.id} href={it.href} prefetch={false}>{it.title}</Link>)}
      </nav>

      {/* While the intro plays: "Skip intro" (any click, key press or scroll skips too: this says so) and, unless the audio is already awake, "Tap for sound" */}
      <div className="tl-bar" data-go={go ? "" : undefined}>
        <button type="button" className="tl-sound" data-state={snd} onClick={onSound}>
          <svg viewBox="0 0 20 16" width="16" height="13" aria-hidden="true"><path d="M1 5.5h3.6L9 2v12L4.6 10.5H1z" /><path d="M12.2 5.2c1.4 1.5 1.4 4.1 0 5.6M14.6 3c2.6 2.7 2.6 7.3 0 10" /></svg>
          <span>{snd === "thanks" ? "Sound on" : "Tap for sound"}</span>
        </button>
        <button type="button" className="tl-skip">Skip intro</button>
      </div>
      <div className="tl-layer" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => <div key={i} className="tl-rip" data-tl={`rip${i}`} />)}
        {CURSORS.map((c) => (
          <div key={c.id} className="tl-cur" data-tl={`cur-${c.id}`} data-pose="arrow" style={{ ["--c" as string]: c.color }}>
            <div className="tl-glyph">
              <svg className="tl-arrow" viewBox="0 0 16 22" width="16" height="22"><path d="M1 1v16.2l4-3.8 2.9 6.6 2.5-1.1-2.9-6.5h5.7z" /></svg>
              <svg className="tl-beam" viewBox="0 0 16 22" width="16" height="22"><path d="M4 2h8M8 2v18M4 20h8" /></svg>
              <i className="tl-dot" />
            </div>
            <span className="tl-chip"><b>{c.name}</b> <em>{c.role}</em></span>
          </div>
        ))}
      </div>
    </main>
  );
}
