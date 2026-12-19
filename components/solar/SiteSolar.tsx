"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { GUIDE_OF_CHECK } from "@/lib/kb/checkGuides";
import { formatMarkdown } from "@/lib/sitepulse/report";
import type { CheckResult, Report } from "@/lib/sitepulse/types";
import { SITE_URL } from "@/lib/site";
import { useScrollUnlock } from "@/lib/scrollStory";
import { STAR_FRAG, STAR_VERT, NEBULA_FRAG, NEBULA_VERT } from "./commonShaders";
import { BODY_VERT, EARTH_FRAG, GAS_FRAG, ICE_FRAG, LAVA_FRAG, MOON_FRAG2, RING_FRAG2, RING_VERT2, ROCK_FRAG, SHELL_FRAG, SHELL_VERT, SUN_FRAG } from "./solarShaders";
import "./solar.css";

/* /tools/site-solar: a real website check, shown as a solar system (docs/SOLAR.md).

   The visitor types a public web address; /api/site-check runs the sitepulse scanner on it (the same route and the same safety limits
   as /tools/site-check) and the report drives the scene. The sun is the website. Each of the five planets is one category of checks:
   performance (a hot world, lava cracks), accessibility (a dry rocky world), security (seas and a ring that is the shield), SEO (a gas
   giant) and links (a small ice world). A storm on a planet is a warning or a failure in that category, and its size follows the
   category score. The satellite is the scanner: while a scan runs it tours the planets, afterwards it flies to the one you pick.
   Before any scan the planets are calm and say so; nothing here is invented data.

   Everything is drawn from maths in the shaders (solarShaders.ts), nothing is downloaded. Planets that are small on screen use fewer
   noise octaves. The page measures its own frame time and lowers or raises the render resolution to stay smooth. */

interface Def {
  id: "performance" | "accessibility" | "security" | "seo" | "links"; name: string; r: number; orbit: number; start: number; spin: number; frag: string;
  storm: [number, number, number]; dist: number; blurb: string; checks: string[];
  shell?: { color: number; gain: number; pow: number; scale: number; lit: number };
}

const DEFS: Def[] = [
  { id: "performance", name: "Performance", r: 0.6, orbit: 7, start: 0.5, spin: 0.10, frag: LAVA_FRAG, storm: [0.3, 0.2, 0.9], dist: 4.4,
    blurb: "How quickly and lightly the page arrives. Heat on this world means slowness.", checks: ["Server response time", "Text compression", "HTML size", "Redirect chain"],
    shell: { color: 0xff4a14, gain: 0.55, pow: 3.0, scale: 1.12, lit: 0.4 } },
  { id: "accessibility", name: "Accessibility", r: 0.85, orbit: 10.5, start: 2.3, spin: 0.06, frag: ROCK_FRAG, storm: [-0.4, 0.3, 0.85], dist: 5.6,
    blurb: "Whether people who use screen readers, keyboards or zoom can use the page. The dust storm marks a barrier.", checks: ["Images have alt text", "Form fields have labels", "Links and buttons have names", "Heading order", "Pinch zoom allowed", "Main landmark"],
    shell: { color: 0xd98a52, gain: 0.30, pow: 3.0, scale: 1.09, lit: 0.8 } },
  { id: "security", name: "Security", r: 1.1, orbit: 15, start: 4.0, spin: 0.04, frag: EARTH_FRAG, storm: [-0.3, -0.5, 0.82], dist: 9.6,
    blurb: "The protections a website switches on for its visitors. The ring is the shield; a red storm means one is missing.",
    checks: ["Served over HTTPS", "HTTP redirects to HTTPS", "Strict-Transport-Security (HSTS)", "Content-Security-Policy", "X-Content-Type-Options", "Clickjacking protection", "Referrer-Policy", "Permissions-Policy", "Cookie flags", "No mixed content", "Post-quantum key exchange", "Server version not disclosed"],
    shell: { color: 0x4a8dff, gain: 0.85, pow: 3.4, scale: 1.12, lit: 1.0 } },
  { id: "seo", name: "SEO", r: 2.6, orbit: 22, start: 5.3, spin: 0.05, frag: GAS_FRAG, storm: [-0.55, 0.05, 0.83], dist: 27,
    blurb: "Whether search engines can find, read and show the page. The great storm marks something they cannot read.",
    checks: ["Page loads (HTTP 200)", "Page title", "Meta description", "One main heading (h1)", "Canonical address", "Page language", "Mobile viewport", "Social sharing tags", "Page can be indexed", "robots.txt", "XML sitemap", "Structured data (JSON-LD)", "Favicon"],
    shell: { color: 0xd8a870, gain: 0.30, pow: 3.2, scale: 1.05, lit: 0.8 } },
  { id: "links", name: "Links", r: 0.55, orbit: 28, start: 1.1, spin: 0.03, frag: ICE_FRAG, storm: [0.2, 0.3, 0.9], dist: 4.2,
    blurb: "Whether the links on the page still lead somewhere. A broken link is a crack that glows red.", checks: ["No broken links"],
    shell: { color: 0x9cc8ff, gain: 0.40, pow: 3.0, scale: 1.1, lit: 0.8 } },
];

const status = (s: number) => (s > 0.66 ? "Problems found" : s > 0.25 ? "Needs attention" : "Healthy");
const band = (s: number) => (s > 0.66 ? "bad" : s > 0.25 ? "mid" : "ok");
const TAG: Record<CheckResult["status"], string> = { pass: "PASS", warn: "IMPROVE", fail: "FAIL", skip: "SKIPPED" };
const EXAMPLES = ["example.com", new URL(SITE_URL).host];
const hostOf = (u: string) => { try { return new URL(u).host; } catch { return u; } };

/** How stormy a planet is, 0 (calm) to 1 (fierce): any failure puts it above 0.66 ("problems"), any warning above 0.25 ("attention"), the score decides where in the band */
function levelOf(report: Report, id: Def["id"]): number {
  const c = report.categories[id];
  if (!c || c.score === null) return 0;
  const lack = Math.max(0, Math.min(1, (100 - c.score) / 100));
  if (c.fail > 0) return Math.min(1, 0.7 + lack * 0.6);
  if (c.warn > 0) return 0.3 + Math.min(0.3, lack * 0.8);
  return 0;
}

export default function SiteSolar({ children }: { children?: React.ReactNode }) {
  const host = useRef<HTMLElement>(null);
  const hud = useRef<HTMLSpanElement>(null);
  const labels = useRef<Array<HTMLButtonElement | null>>([]);
  const satLabel = useRef<HTMLSpanElement>(null);
  const api = useRef<{ select: (i: number | null) => void; setLevels: (l: number[]) => void; setScanning: (b: boolean) => void } | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [levels, setLevelsState] = useState<number[]>([0, 0, 0, 0, 0]);
  const [phase, setPhase] = useState<"idle" | "running" | "done" | "error">("idle");
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [aiOn, setAiOn] = useState(false);
  const [ai, setAi] = useState<Record<string, { state: "busy" | "done" | "error"; text: string }>>({});
  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useScrollUnlock();
  const [nogl, setNogl] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !matchMedia("(pointer: coarse)").matches, alpha: false, powerPreference: "high-performance" });
    } catch { setNogl(true); return; }
    const phone = matchMedia("(pointer: coarse)").matches && Math.min(innerWidth, innerHeight) < 700;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0;
    const dprMax = phone ? 1.25 : Math.min(window.devicePixelRatio || 1, 2);
    let dpr = Math.min(dprMax, 1.25);
    renderer.setPixelRatio(dpr);
    renderer.domElement.className = "sl-canvas";
    renderer.domElement.setAttribute("aria-label", "A live 3D solar system: a sun, five planets and a scanner satellite. Drag to turn the view, choose a planet to fly to it.");
    el.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 600);
    const disposables: Array<{ dispose: () => void }> = [];
    const keep = <T extends { dispose: () => void }>(x: T): T => { disposables.push(x); return x; };

    const sunPos = { value: new THREE.Vector3(0, 0, 0) };
    const timeU = { value: 0 };
    const calmU = { value: calm };
    const seg = phone ? [64, 44] : [112, 76];

    // sun
    const sunMat = keep(new THREE.ShaderMaterial({ vertexShader: BODY_VERT, fragmentShader: SUN_FRAG, uniforms: { uSunPos: sunPos, uTime: timeU, uCalm: calmU, uOct: { value: 5 }, uStorm: { value: 0 }, uStormDir: { value: new THREE.Vector3(0, 0, 1) } } }));
    const sun = new THREE.Mesh(keep(new THREE.SphereGeometry(3, 96, 64)), sunMat);
    scene.add(sun);
    const shell = (color: number, gain: number, pow: number, lit: number, sunU = sunPos) => keep(new THREE.ShaderMaterial({
      vertexShader: SHELL_VERT, fragmentShader: SHELL_FRAG, uniforms: { uColor: { value: new THREE.Color(color) }, uGain: { value: gain }, uPow: { value: pow }, uLit: { value: lit }, uSunPos: sunU },
      side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    const coronaGeo = keep(new THREE.SphereGeometry(1, 48, 32));
    const c1 = new THREE.Mesh(coronaGeo, shell(0xff9b3a, 1.1, 1.6, 0)); c1.scale.setScalar(3.5); scene.add(c1);
    const c2 = new THREE.Mesh(coronaGeo, shell(0xff6a1a, 0.55, 1.2, 0)); c2.scale.setScalar(5.6); scene.add(c2);
    const c3 = new THREE.Mesh(coronaGeo, shell(0xffb070, 0.25, 1.0, 0)); c3.scale.setScalar(9.5); scene.add(c3);

    const sunLight = new THREE.PointLight(0xfff0dc, 70, 0, 1);
    scene.add(sunLight);
    scene.add(new THREE.AmbientLight(0x2a3a66, 0.9));

    // planets
    const sphere = keep(new THREE.SphereGeometry(1, seg[0], seg[1]));
    interface P { def: Def; group: THREE.Group; mesh: THREE.Mesh; storm: { value: number }; target: number; oct: { value: number }; ang: number; w: number; rot: number; orbitLine: THREE.LineLoop }
    const planets: P[] = DEFS.map((def) => {
      const storm = { value: 0 };
      const oct = { value: 5 };
      const mat = keep(new THREE.ShaderMaterial({
        vertexShader: BODY_VERT, fragmentShader: def.frag,
        uniforms: { uSunPos: sunPos, uTime: timeU, uStorm: storm, uStormDir: { value: new THREE.Vector3(...def.storm).normalize() }, uCalm: calmU, uOct: oct, uR: { value: def.r } },
      }));
      const group = new THREE.Group();
      const mesh = new THREE.Mesh(sphere, mat);
      mesh.scale.setScalar(def.r);
      group.add(mesh);
      if (def.shell) {
        const sh = new THREE.Mesh(coronaGeo, shell(def.shell.color, def.shell.gain, def.shell.pow, def.shell.lit));
        sh.scale.setScalar(def.r * def.shell.scale);
        group.add(sh);
      }
      scene.add(group);
      // orbit line
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < 256; i++) { const a = (i / 256) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * def.orbit, 0, Math.sin(a) * def.orbit)); }
      const lg = keep(new THREE.BufferGeometry().setFromPoints(pts));
      const lm = keep(new THREE.LineBasicMaterial({ color: 0x8a96d8, transparent: true, opacity: 0.2 }));
      const orbitLine = new THREE.LineLoop(lg, lm);
      scene.add(orbitLine);
      return { def, group, mesh, storm, target: 0, oct, ang: def.start, w: 1.4 / Math.pow(def.orbit, 1.5), rot: 0, orbitLine };
    });

    // the security planet's ring and moon
    const sec = planets[2];
    const RING_OUT = sec.def.r * 2.4;
    const ringMat = keep(new THREE.ShaderMaterial({
      vertexShader: RING_VERT2, fragmentShader: RING_FRAG2,
      uniforms: { uSunPos: sunPos, uCenter: { value: new THREE.Vector3() }, uOuter: { value: RING_OUT }, uStorm: sec.storm, uPlanetR: { value: sec.def.r } },
      transparent: true, side: THREE.DoubleSide, depthWrite: false,
    }));
    const ringGeo = keep(new THREE.RingGeometry(sec.def.r * 1.45, RING_OUT, 192, 1));
    ringGeo.rotateX(-Math.PI / 2);
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.set(THREE.MathUtils.degToRad(4), THREE.MathUtils.degToRad(-14), THREE.MathUtils.degToRad(8));
    sec.group.add(ring);
    const moonMat = keep(new THREE.ShaderMaterial({ vertexShader: BODY_VERT, fragmentShader: MOON_FRAG2, uniforms: { uSunPos: sunPos, uTime: timeU, uStorm: { value: 0 }, uStormDir: { value: new THREE.Vector3(0, 0, 1) }, uCalm: calmU, uOct: { value: 4 }, uR: { value: 0.28 } } }));
    const moon = new THREE.Mesh(sphere, moonMat);
    moon.scale.setScalar(0.28);
    sec.group.add(moon);

    // asteroid belt between security and SEO
    const NB = phone ? 900 : 2200;
    const bp = new Float32Array(NB * 3), bs = new Float32Array(NB), bc = new Float32Array(NB * 3);
    let seed = 777;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < NB; i++) {
      const a = rnd() * Math.PI * 2, rr = 17.6 + rnd() * 2.6;
      bp.set([Math.cos(a) * rr, (rnd() - 0.5) * 0.7, Math.sin(a) * rr], i * 3);
      bs[i] = 1.0 + rnd() * 2.2;
      const g = 0.35 + rnd() * 0.4;
      bc.set([g * 1.0, g * 0.88, g * 0.74], i * 3);
    }
    const beltGeo = keep(new THREE.BufferGeometry());
    beltGeo.setAttribute("position", new THREE.BufferAttribute(bp, 3));
    beltGeo.setAttribute("aSize", new THREE.BufferAttribute(bs, 1));
    beltGeo.setAttribute("aColor", new THREE.BufferAttribute(bc, 3));
    const beltU = { uPx: { value: dpr }, uTime: timeU };
    const belt = new THREE.Points(beltGeo, keep(new THREE.ShaderMaterial({ vertexShader: STAR_VERT, fragmentShader: STAR_FRAG, uniforms: beltU, transparent: true, depthWrite: false })));
    belt.frustumCulled = false;
    scene.add(belt);

    // the scanner satellite (sitepulse)
    const sat = new THREE.Group();
    const metal = keep(new THREE.MeshStandardMaterial({ color: 0xc9ccd6, metalness: 0.85, roughness: 0.32 }));
    const gold = keep(new THREE.MeshStandardMaterial({ color: 0xc9a14a, metalness: 0.9, roughness: 0.35 }));
    const panelM = keep(new THREE.MeshStandardMaterial({ color: 0x17265a, metalness: 0.7, roughness: 0.28, emissive: 0x050a22 }));
    const glowM = keep(new THREE.MeshBasicMaterial({ color: 0x5ff0ff }));
    const boxG = keep(new THREE.BoxGeometry(1, 1, 1));
    const cylG = keep(new THREE.CylinderGeometry(1, 1, 1, 20));
    const coneG = keep(new THREE.ConeGeometry(1, 1, 24, 1, true));
    const add = (g: THREE.BufferGeometry, m: THREE.Material, s: [number, number, number], p: [number, number, number], rx = 0) => {
      const o = new THREE.Mesh(g, m); o.scale.set(...s); o.position.set(...p); o.rotation.x = rx; sat.add(o); return o;
    };
    add(boxG, gold, [0.34, 0.34, 0.5], [0, 0, 0]);
    add(boxG, metal, [0.36, 0.36, 0.06], [0, 0, 0.28]);
    add(cylG, metal, [0.02, 0.02, 1.5], [0, 0, 0]).rotation.z = Math.PI / 2;
    add(boxG, panelM, [0.62, 0.012, 0.34], [-0.55, 0, 0]);
    add(boxG, panelM, [0.62, 0.012, 0.34], [0.55, 0, 0]);
    const dish = add(coneG, metal, [0.2, 0.12, 0.2], [0, 0, -0.34], -Math.PI / 2);
    dish.material = metal; (dish.material as THREE.Material).side = THREE.DoubleSide;
    add(cylG, metal, [0.012, 0.012, 0.22], [0, 0, -0.27]).rotation.x = Math.PI / 2;
    add(boxG, glowM, [0.06, 0.06, 0.06], [0.1, 0.19, 0.0]);
    sat.scale.setScalar(0.4);
    scene.add(sat);
    const beam = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.035, 0.035, 1, 10, 1, true)), keep(new THREE.MeshBasicMaterial({ color: 0x5ff0ff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })));
    beam.visible = false;
    scene.add(beam);

    // background
    const nebula = new THREE.Mesh(keep(new THREE.BoxGeometry(2, 2, 2)), keep(new THREE.ShaderMaterial({ vertexShader: NEBULA_VERT, fragmentShader: NEBULA_FRAG, side: THREE.BackSide, depthWrite: false, depthTest: false })));
    nebula.renderOrder = -2; nebula.frustumCulled = false; scene.add(nebula);
    const NS = phone ? 1200 : 3000;
    const sp = new Float32Array(NS * 3), ss = new Float32Array(NS), sc = new Float32Array(NS * 3);
    for (let i = 0; i < NS; i++) {
      const u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      sp.set([s * Math.cos(a) * 300, u * 300, s * Math.sin(a) * 300], i * 3);
      const b = Math.pow(rnd(), 6); ss[i] = 1.2 + b * 3.4;
      const warm = rnd();
      sc.set([0.75 + warm * 0.25, 0.85 + (1 - Math.abs(warm - 0.5)) * 0.1, 1.0 - warm * 0.3].map((x) => x * (0.45 + b * 0.9)), i * 3);
    }
    const starGeo = keep(new THREE.BufferGeometry());
    starGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    starGeo.setAttribute("aSize", new THREE.BufferAttribute(ss, 1));
    starGeo.setAttribute("aColor", new THREE.BufferAttribute(sc, 3));
    const starU = { uPx: { value: dpr }, uTime: timeU };
    const stars = new THREE.Points(starGeo, keep(new THREE.ShaderMaterial({ vertexShader: STAR_VERT, fragmentShader: STAR_FRAG, uniforms: starU, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })));
    stars.frustumCulled = false; scene.add(stars);

    // camera
    const view = { yaw: 0.5, pitch: 0.55, zoom: 1, vy: 0, vp: 0 };
    const focus = new THREE.Vector3(), focusT = new THREE.Vector3();
    let panAmt = 0, panY = 0, dist = 60, distT = 60, selected: number | null = null, idle = 0, scanning = false;
    const overviewDist = () => Math.max(62, 60 / Math.min(Math.max(camera.aspect, 0.5), 1.6) * 1.7);
    const select = (i: number | null) => {
      selected = i; view.zoom = 1; idle = 0;
      planets.forEach((p, k) => { (p.orbitLine.material as THREE.LineBasicMaterial).opacity = i === k ? 0.55 : 0.2; });
      if (i === null) { focusT.set(0, 0, 0); distT = overviewDist(); }
      else {
        const p = planets[i];
        const toCam = new THREE.Vector3(camera.position.x - p.group.position.x, 0, camera.position.z - p.group.position.z).normalize();
        const toSun = new THREE.Vector3(-p.group.position.x, 0, -p.group.position.z).normalize();
        const want = toCam.add(toSun.multiplyScalar(0.7));
        const so = p.def.storm;
        // rotation.y = t turns an object-space direction at angle f to angle f + t (angle = atan2(x, z))
        p.rot = Math.atan2(want.x, want.z) - Math.atan2(so[0], so[2]);
      }
      setSel(i);
    };

    let dragging = false, lastX = 0, lastY = 0, moved = 0;
    const cvs = renderer.domElement;
    const down = (e: PointerEvent) => { dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY; cvs.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      view.vy = dx * 0.005; view.vp = dy * 0.005; idle = 0;
      view.yaw -= view.vy; view.pitch = THREE.MathUtils.clamp(view.pitch + view.vp, -1.2, 1.35);
    };
    const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
    const up = (e: PointerEvent) => {
      dragging = false;
      if (moved < 6) {
        const r = cvs.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(planets.map((p) => p.mesh), false)[0];
        if (hit) { const k = planets.findIndex((p) => p.mesh === hit.object); select(k); }
      }
    };
    const wheel = (e: WheelEvent) => { if (!e.ctrlKey) return; e.preventDefault(); // only a pinch or ctrl+wheel zooms: a plain wheel must scroll the page
      view.zoom = THREE.MathUtils.clamp(view.zoom * (1 + e.deltaY * 0.0012), 0.35, 2.6); idle = 0; };
    cvs.addEventListener("pointerdown", down); cvs.addEventListener("pointermove", move); cvs.addEventListener("pointerup", up); cvs.addEventListener("pointercancel", () => { dragging = false; });
    cvs.addEventListener("wheel", wheel, { passive: false });

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      if (selected === null) distT = overviewDist();
    };
    const ro = new ResizeObserver(resize); ro.observe(el); resize(); dist = distT;

    // frame loop
    let raf = 0, last = performance.now(), acc = 0, frames = 0, shown = 0, lastAdapt = last, slowFrames = 0, fps = 0;
    const satPos = new THREE.Vector3(sec.def.orbit + 3, 1, 0);
    const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
    const proj = new THREE.Vector3();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.1); last = now;
      timeU.value += dt * (calm ? 0.1 : 1);
      acc += dt; frames++;
      const k = 1 - Math.exp(-dt * 3);

      for (const p of planets) {
        if (!calm) { p.ang += p.w * dt; p.rot += p.def.spin * dt * (selected === planets.indexOf(p) ? 0.25 : 1); }
        p.group.position.set(Math.cos(p.ang) * p.def.orbit, 0, Math.sin(p.ang) * p.def.orbit);
        p.mesh.rotation.y = p.rot;
        p.storm.value += (p.target - p.storm.value) * Math.min(1, dt * 2.5);
      }
      belt.rotation.y += calm ? 0 : dt * 0.012;
      sun.rotation.y += calm ? 0 : dt * 0.01;
      (sec.group.children as THREE.Object3D[]).forEach(() => {});
      const ma = timeU.value * 0.35;
      moon.position.set(Math.cos(ma) * sec.def.r * 3.3, Math.sin(ma) * sec.def.r * 0.7 + sec.def.r * 0.4, Math.sin(ma) * sec.def.r * 3.3 * 0.8);
      moon.rotation.y += dt * 0.05;
      (ringMat.uniforms.uCenter.value as THREE.Vector3).copy(sec.group.position);

      // camera
      if (selected !== null) { focusT.copy(planets[selected].group.position); distT = planets[selected].def.dist; }
      focus.lerp(focusT, k); dist += (distT * view.zoom - dist) * k;
      if (!dragging) {
        idle += dt;
        view.yaw -= view.vy; view.pitch = THREE.MathUtils.clamp(view.pitch + view.vp, -1.2, 1.35);
        view.vy *= 0.93; view.vp *= 0.93;
        if (!calm && idle > 4 && selected === null) view.yaw += dt * 0.02;
      }
      camera.position.set(focus.x + Math.sin(view.yaw) * Math.cos(view.pitch) * dist, focus.y + Math.sin(view.pitch) * dist, focus.z + Math.cos(view.yaw) * Math.cos(view.pitch) * dist);
      camera.lookAt(focus);
      // wide screen overview: slide the system right, clear of the list on the left
      panAmt += ((camera.aspect > 1.15 ? (selected === null ? 0.09 : -0.07) : 0) - panAmt) * k;
      // narrow screen: the form and the list fill the top, so the system sits lower in the overview
      panY += ((camera.aspect <= 1.15 && selected === null ? 0.2 : 0) - panY) * k;
      if (Math.abs(panAmt) > 0.001 || Math.abs(panY) > 0.001) {
        camera.updateMatrixWorld();
        const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * dist;
        const pan = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(-panAmt * 2 * halfH * camera.aspect)
          .addScaledVector(new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1), panY * 2 * halfH);
        camera.position.add(pan); camera.lookAt(focus.clone().add(pan));
      }

      // satellite: parks near the security planet, flies to whatever is selected
      const tour = Math.floor(timeU.value * 0.4) % planets.length;
      const tgt = planets[scanning ? tour : selected ?? 2];
      const R = tgt.def.r * (tgt.def.id === "security" ? 3.0 : 2.1) + 0.5;
      const a = timeU.value * 0.6;
      tmp.set(Math.cos(a) * R, Math.sin(a * 0.8) * R * 0.45, Math.sin(a) * R).add(tgt.group.position);
      satPos.lerp(tmp, 1 - Math.exp(-dt * (selected === null ? 2 : 1.4)));
      sat.position.copy(satPos);
      sat.scale.setScalar(THREE.MathUtils.clamp(dist * 0.011, 0.14, 0.7));
      sat.lookAt(tgt.group.position);
      const near = satPos.distanceTo(tgt.group.position) < R * 1.25;
      if ((selected !== null || scanning) && near) {
        tmp2.copy(satPos).sub(tgt.group.position).normalize();
        tmp.copy(tgt.group.position).addScaledVector(tmp2, tgt.def.r * 1.02);
        const len = satPos.distanceTo(tmp);
        beam.position.copy(satPos).add(tmp).multiplyScalar(0.5);
        beam.scale.set(1, len, 1);
        beam.quaternion.setFromUnitVectors(UP, tmp2.clone().negate());
        (beam.material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.25 * Math.sin(timeU.value * 6);
        beam.visible = true;
      } else beam.visible = false;

      // level of detail: fewer noise octaves for small planets; the labels follow the planets and keep apart
      const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const H = renderer.domElement.height;
      const W = el.clientWidth, Hh = el.clientHeight;
      const items: Array<{ node: HTMLElement | null; x: number; y: number; w: number; show: boolean; sat: boolean }> = [];
      planets.forEach((p, i) => {
        const d = camera.position.distanceTo(p.group.position);
        const px = (p.def.r / (d * half)) * (H / 2);
        p.oct.value = px > 160 ? 5 : px > 70 ? 4 : px > 28 ? 3 : 2;
        proj.copy(p.group.position); proj.y += p.def.r * (p.def.id === "security" ? 2.6 : 1.35); proj.project(camera);
        const vis = proj.z < 1 && Math.abs(proj.x) < 1.1 && Math.abs(proj.y) < 1.1;
        items.push({ node: labels.current[i], x: ((proj.x + 1) / 2) * W, y: ((1 - proj.y) / 2) * Hh, w: 0, show: vis && (selected === null || selected === i), sat: false });
      });
      proj.copy(satPos); proj.y += 0.5; proj.project(camera);
      items.push({ node: satLabel.current, x: ((proj.x + 1) / 2) * W, y: ((1 - proj.y) / 2) * Hh, w: 0, show: proj.z < 1 && Math.abs(proj.x) < 1.1 && Math.abs(proj.y) < 1.1 && (selected === null || proj.y > -0.7), sat: true });
      items.forEach((it, i) => { it.w = (i < DEFS.length ? DEFS[i].name.length : 17) * 7 + 22; }); // estimated from the text: reading the real width every frame forces a layout
      // push labels that would sit on top of each other apart (each label is about 22 px tall)
      const LH = 24;
      const live = items.filter((it) => it.show).sort((m, n) => m.y - n.y);
      for (let pass = 0; pass < 3; pass++) {
        for (let m = 0; m < live.length; m++) for (let n = m + 1; n < live.length; n++) {
          const A = live[m], B = live[n];
          if (Math.abs(A.x - B.x) < (A.w + B.w) / 2 + 6 && Math.abs(A.y - B.y) < LH) B.y = A.y + LH; // the lower one moves down
        }
      }
      for (const it of items) {
        if (!it.node) continue;
        it.node.style.opacity = it.show ? "1" : "0";
        if (!it.sat) it.node.style.pointerEvents = it.show ? "auto" : "none";
        it.node.style.transform = `translate(${it.x}px, ${it.y}px) translate(-50%, -100%)`;
      }

      renderer.render(scene, camera);

      if (acc >= 0.5) {
        fps = frames / acc;
        const ms = 1000 * acc / frames;
        if (hud.current) hud.current.textContent = `${Math.round(fps)} FPS  |  ${ms.toFixed(1)} MS  |  RESOLUTION x${dpr.toFixed(2)}`;
        (window as unknown as { __solar?: unknown }).__solar = { fps, dpr, ms, sel: selected, planets }; // planets: for tests
        if (now - lastAdapt > 1500 && ++shown > 2) {
          if (ms > 17.5) slowFrames++; else slowFrames = 0;
          if (slowFrames >= 1 && dpr > 0.55) { dpr = Math.max(0.55, dpr - 0.2); renderer.setPixelRatio(dpr); starU.uPx.value = dpr; beltU.uPx.value = dpr; resize(); lastAdapt = now; slowFrames = 0; }
          else if (ms < 7.5 && dpr < dprMax) { dpr = Math.min(dprMax, dpr + 0.25); renderer.setPixelRatio(dpr); starU.uPx.value = dpr; beltU.uPx.value = dpr; resize(); lastAdapt = now; }
        }
        acc = 0; frames = 0;
      }
    };
    select(null); focus.set(0, 0, 0); dist = distT;
    raf = requestAnimationFrame(loop);

    api.current = {
      select,
      setLevels: (l) => { planets.forEach((p, i) => { p.target = l[i] ?? 0; }); },
      setScanning: (b) => { scanning = b; },
    };

    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      cvs.removeEventListener("pointerdown", down); cvs.removeEventListener("pointermove", move); cvs.removeEventListener("pointerup", up); cvs.removeEventListener("wheel", wheel);
      disposables.forEach((d) => d.dispose());
      renderer.dispose(); renderer.domElement.remove(); api.current = null;
      delete (window as unknown as { __solar?: unknown }).__solar;
    };
  }, []);

  const d = sel !== null ? DEFS[sel] : null;
  const level = (i: number) => levels[i] ?? 0;
  const scanned = phase === "done" && report !== null;
  const resultsOf = (id: Def["id"]) => (report ? report.results.filter((r) => r.category === id) : []);

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("url");
      if (q) setUrl(q.slice(0, 300));
      fetch("/api/site-explain").then((r) => r.json()).then((j) => setAiOn(j?.enabled === true)).catch(() => {});
      if (window.location.search.includes("hud")) host.current?.setAttribute("data-hud", "");
    } catch { /* an empty box is fine */ }
    return () => abortRef.current?.abort();
  }, []);

  const run = useCallback(async (target: string) => {
    const value = target.trim();
    if (!value) { inputRef.current?.focus(); return; }
    abortRef.current?.abort();
    const ctl = new AbortController();
    abortRef.current = ctl;
    let timedOut = false;
    const timer = window.setTimeout(() => { timedOut = true; ctl.abort(); }, 28000);
    setPhase("running"); setError(""); setCopied(false); setAi({});
    api.current?.setScanning(true);
    try {
      const res = await fetch("/api/site-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: value }), signal: ctl.signal });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        const rep = data.report as Report;
        const lv = DEFS.map((p) => levelOf(rep, p.id));
        setReport(rep); setLevelsState(lv); setPhase("done");
        api.current?.setLevels(lv);
        // fly to the worst planet, or back to the overview when everything is calm
        const worst = lv.reduce((best, v, i) => (v > lv[best] ? i : best), 0);
        api.current?.select(lv[worst] > 0 ? worst : null);
      } else {
        setError(typeof data?.message === "string" ? data.message : "The check could not be completed. Please try again.");
        setPhase("error");
      }
    } catch {
      if (ctl.signal.aborted && !timedOut) return; // replaced by a newer check
      setError(timedOut ? "That took too long. The site may be very slow, or not answering." : "Could not reach the checker. Check your connection and try again.");
      setPhase("error");
    } finally {
      window.clearTimeout(timer);
      api.current?.setScanning(false);
    }
  }, []);

  const explain = async (id: Def["id"]) => {
    const items = resultsOf(id).filter((r) => r.status === "warn" || r.status === "fail").map((r) => ({ id: r.id, status: r.status }));
    setAi((a) => ({ ...a, [id]: { state: "busy", text: "" } }));
    try {
      const res = await fetch("/api/site-explain", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ category: id, items }) });
      const j = await res.json().catch(() => null);
      setAi((a) => ({ ...a, [id]: res.ok && j?.ok ? { state: "done", text: String(j.text) } : { state: "error", text: typeof j?.message === "string" ? j.message : "The explanation could not be made right now." } }));
    } catch {
      setAi((a) => ({ ...a, [id]: { state: "error", text: "Could not reach the explanation service." } }));
    }
  };

  const copySummary = async () => {
    if (!report) return;
    try { await navigator.clipboard.writeText(formatMarkdown(report)); setCopied(true); window.setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); }
  };

  const counts = report?.summary;

  return (
    <>
    <section className="sl-root" ref={host} aria-label="Your website as a solar system">
      <header className="sl-top">
        <Link href="/tools" prefetch={false} className="sl-back">{"<"} All tools</Link>
        <span className="sl-tag">FREE | NO ACCOUNT | NOTHING STORED</span>
      </header>

      <div className="sl-title">
        <p className="sl-eyebrow">FREE WEBSITE HEALTH CHECK</p>
        <h1>Your website, as a solar&nbsp;system.</h1>
        <p className="sl-lede">Type a public address. The scanner satellite checks it, and each planet shows one group of the 36 checks: a storm means something to fix.</p>
        <form className="sl-form" onSubmit={(e) => { e.preventDefault(); void run(url); }} noValidate>
          <label htmlFor="sl-url" className="sl-vh">Web address</label>
          <div className="sl-row">
            <input id="sl-url" ref={inputRef} className="sl-input" type="text" inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off" placeholder="your-site.com" value={url} maxLength={300} onChange={(e) => setUrl(e.target.value)} />
            <button className="sl-go" type="submit" disabled={phase === "running"}>{phase === "running" ? "Scanning..." : "Scan"}</button>
          </div>
          <div className="sl-eg">
            <span>TRY</span>
            {EXAMPLES.map((ex) => (
              <button key={ex} type="button" disabled={phase === "running"} onClick={() => { setUrl(ex); void run(ex); }}>{ex}</button>
            ))}
          </div>
        </form>
        <p className="sl-nogl" hidden={!nogl}>This browser could not start the 3D view. The full list of results is below the scene.</p>
        <p className="sl-live" role="status" aria-live="polite">
          {phase === "running" && `Scanning ${hostOf(url.includes("://") ? url : "https://" + url.trim())}...`}
          {phase === "error" && error}
          {scanned && report && `${hostOf(report.finalUrl)}: score ${report.score}, grade ${report.grade}. ${counts?.fail ?? 0} to fix, ${counts?.warn ?? 0} to improve.`}
        </p>
        <ol className="sl-list" aria-label="Planets">
          {DEFS.map((p, i) => (
            <li key={p.id}>
              <button type="button" aria-current={sel === i ? "true" : undefined} onClick={() => api.current?.select(sel === i ? null : i)}>
                <i className="sl-dot" data-s={scanned ? band(level(i)) : "idle"} />{p.name}<span>{p.checks.length}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {DEFS.map((p, i) => (
        <button key={p.id} type="button" className="sl-label" data-on={sel === i ? "" : undefined} ref={(n) => { labels.current[i] = n; }} onClick={() => api.current?.select(sel === i ? null : i)}>{p.name}</button>
      ))}
      <span className="sl-label sl-sat" ref={satLabel}>SITEPULSE SCANNER</span>

      <div className="sl-hud" aria-live="off"><span ref={hud}>MEASURING...</span></div>

      {d && sel !== null && (
        <aside className="sl-panel" aria-live="polite">
          <p className="sl-eyebrow">{scanned ? hostOf(report!.finalUrl).toUpperCase() + " | " : ""}{d.checks.length} {d.checks.length === 1 ? "CHECK" : "CHECKS"}</p>
          <h2>{d.name}</h2>
          {scanned ? <p className="sl-status" data-s={band(level(sel))}>{report!.categories[d.id].score === null ? "Could not be checked" : status(level(sel))}{report!.categories[d.id].score !== null ? " | " + report!.categories[d.id].score + " / 100" : ""}</p> : <p className="sl-status" data-s="idle">Not scanned yet</p>}
          <p className="sl-blurb">{d.blurb}</p>
          {scanned ? (
            <ul className="sl-results">
              {resultsOf(d.id).map((r) => (
                <li key={r.id} data-s={r.status}>
                  <b>{TAG[r.status]}</b> {r.title}
                  <span>{r.message}</span>
                  {r.fix && r.status !== "pass" && <span className="sl-fix">Fix: {r.fix}</span>}
                  {GUIDE_OF_CHECK[r.id] && (r.status === "warn" || r.status === "fail") && <Link href={`/guides/${GUIDE_OF_CHECK[r.id]}`} prefetch={false}>What this means</Link>}
                </li>
              ))}
            </ul>
          ) : (
            <>
              <ul>{d.checks.map((c) => <li key={c}>{c}</li>)}</ul>
              <p className="sl-note">These are the real checks. Scan a website to see how this planet looks for it.</p>
            </>
          )}
          {scanned && aiOn && level(sel) > 0.25 && (
            <div className="sl-ai">
              {!ai[d.id] || ai[d.id].state === "error" ? <button type="button" className="sl-btn" onClick={() => void explain(d.id)}>Explain this in plain words (AI)</button> : null}
              {ai[d.id]?.state === "busy" && <p className="sl-note">Writing...</p>}
              {ai[d.id]?.state === "error" && <p className="sl-note">{ai[d.id].text}</p>}
              {ai[d.id]?.state === "done" && <><p className="sl-ai-t">{ai[d.id].text}</p><p className="sl-note">Written by an AI from the findings above, so it can be wrong. The list is the source of truth.</p></>}
            </div>
          )}
          {scanned && level(sel) > 0.25 && <p className="sl-note"><Link href="/services/website-health-audit" prefetch={false}>Want these fixed? See the written audit</Link></p>}
        </aside>
      )}

      <div className="sl-controls">
        <button type="button" className="sl-btn" onClick={() => api.current?.select(null)} aria-pressed={sel === null}>Overview</button>
        {scanned && <button type="button" className="sl-btn" onClick={() => { inputRef.current?.focus(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Scan another</button>}
      </div>
    </section>

    {scanned && report && (
      <section className="sl-plain" aria-labelledby="sl-plain-h">
        <p className="sl-eyebrow">THE SAME RESULT AS A LIST</p>
        <h2 id="sl-plain-h">{hostOf(report.finalUrl)}: score {report.score} of 100, grade {report.grade}</h2>
        <p className="sl-sum">{counts?.pass ?? 0} passed, {counts?.warn ?? 0} to improve, {counts?.fail ?? 0} failed, {counts?.skip ?? 0} skipped. Checked {new Date(report.scannedAt).toLocaleString()}. Nothing is stored.</p>
        <div className="sl-plain-act">
          <button type="button" className="sl-btn" onClick={copySummary}>{copied ? "Copied" : "Copy as Markdown"}</button>
          <Link className="sl-btn" href={`/tools/site-check?url=${encodeURIComponent(report.finalUrl)}`} prefetch={false}>Open in the classic checker</Link>
        </div>
        {DEFS.map((p) => (
          <div key={p.id} className="sl-plain-cat">
            <h3>{p.name} <span>{report.categories[p.id].score === null ? "not checked" : report.categories[p.id].score + " / 100"}</span></h3>
            <ul>
              {resultsOf(p.id).map((r) => (
                <li key={r.id} data-s={r.status}><b>{TAG[r.status]}</b> {r.title}: {r.message}{r.fix && r.status !== "pass" ? " Fix: " + r.fix : ""}{GUIDE_OF_CHECK[r.id] && (r.status === "warn" || r.status === "fail") ? <> <Link href={`/guides/${GUIDE_OF_CHECK[r.id]}`} prefetch={false}>What this means</Link></> : null}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    )}

    {children}
    </>
  );
}
