import { cue, type CueName } from "@/lib/sound";
import { EDGES } from "@/lib/tesseract4d";

/* The five cursors that build the tesseract page (the same cast as the home screen's intro, components/homebuild/director.ts).

   A pure function of time: render(t) puts the whole page into the state it has at second t. Roles:
     Three.js  3D       traces the shape in ONE pen stroke (a tesseract's 32 edges form a closed path), its corners pop as the pen arrives
     CSS       style    visits each of the 8 cells and fills it in
     React     components  visits each face and places its poster
     TypeScript type    types the text and the list of projects
     Next.js   layout   drags out the title and the controls
   At the end the five meet, click together (one soft chord), the shape starts to turn, and the cursors turn back into full stops.

   The director never touches the 3D scene itself: it writes progress numbers into \`out\` (the scene reads them every frame) and moves
   DOM elements. Sound uses the site's own engine (lib/sound.ts): silent unless the visitor has sound on, and never when frozen or skipping. */

type V2 = [number, number];
export type CId = "c1" | "c2" | "c3" | "c4" | "c5";
const ALL: CId[] = ["c1", "c2", "c3", "c4", "c5"];

export interface IntroOut { edgeP: Float32Array; dotK: Float32Array; tintK: Float32Array; posterK: Float32Array; turn: number }
export interface IntroEnv {
  cur: Record<CId, HTMLElement>;
  rips: HTMLElement[];
  eyebrow: HTMLElement; h1: HTMLElement; lede: HTMLElement | null; index: HTMLElement[]; hud: HTMLElement; controls: HTMLElement; top: HTMLElement;
  vertexScreen: (i: number) => V2;
  /** the pen's tip on screen: the point a fraction u of the way along the drawn edge from corner `a` to corner `b` */
  edgeTip: (a: number, b: number, u: number) => V2;
  cellScreen: (ci: number) => V2;
  posterScreen: (ci: number) => V2;
  out: IntroOut;
  lite: boolean;
  speed?: number;
}
export interface Intro { duration: number; render: (t: number, live: boolean, skipping: boolean) => void; finish: () => void }

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const io3 = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const out3 = (u: number) => 1 - Math.pow(1 - u, 3);
const io2 = (u: number) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
const dist = (a: V2, b: V2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function arc(a: V2, b: V2, u: number, bend: number): V2 {
  const e = io3(u), d = dist(a, b) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d;
  const cx = (a[0] + b[0]) / 2 + nx * bend * d, cy = (a[1] + b[1]) / 2 + ny * bend * d, w = 1 - e;
  return [w * w * a[0] + 2 * w * e * cx + e * e * b[0], w * w * a[1] + 2 * w * e * cy + e * e * b[1]];
}

/** One closed walk along all 32 edges (every corner has four edges, an even number, so one exists): the Three.js cursor draws the shape with it */
function eulerCircuit(): Array<{ e: number; from: number; to: number }> {
  const adj: number[][] = Array.from({ length: 16 }, () => []);
  EDGES.forEach(([a, b], e) => { adj[a].push(e); adj[b].push(e); });
  const used = new Array(EDGES.length).fill(false);
  const stack = [0], popped: number[] = [];
  while (stack.length) {
    const v = stack[stack.length - 1];
    while (adj[v].length && used[adj[v][adj[v].length - 1]]) adj[v].pop();
    if (!adj[v].length) popped.push(stack.pop()!);
    else { const e = adj[v].pop()!; used[e] = true; const [a, b] = EDGES[e]; stack.push(a === v ? b : a); }
  }
  const walk = popped.reverse(), res: Array<{ e: number; from: number; to: number }> = [];
  for (let i = 0; i + 1 < walk.length; i++) {
    const a = walk[i], b = walk[i + 1];
    const e = EDGES.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a));
    res.push({ e, from: a, to: b });
  }
  return res;
}
const CIRCUIT = eulerCircuit();
/** for each edge, the corner the pen starts from (the scene draws the edge from there, so the stroke is the pen's own) */
export const EDGE_FROM: number[] = (() => { const f: number[] = new Array(EDGES.length).fill(0); CIRCUIT.forEach((s) => { f[s.e] = s.from; }); return f; })();

interface Beat { t0: number; t1: number; at: (t: number) => V2; beam?: boolean }
interface Cue { t: number; name: CueName; note?: number; dur?: number; gain?: number }
const NOTE: Record<CId, number> = { c1: 523.25, c2: 659.25, c3: 783.99, c4: 1046.5, c5: 1318.5 }; // the same chord as the home intro

export function createIntro(env: IntroEnv): Intro {
  const K = env.lite ? 0.8 : 1, speed = env.speed && env.speed > 0 ? env.speed : 1;
  const T = (x: number) => x * K;                 // every time in the plan is in "desktop seconds"
  const vw = window.innerWidth, vh = window.innerHeight;
  const out = env.out;

  /* ---- measure everything once, before anything is hidden ---- */
  const rect = (e: Element | null) => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 ? { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2 } : null; };
  const R = { eyebrow: rect(env.eyebrow), h1: rect(env.h1), lede: rect(env.lede), hud: rect(env.hud), controls: rect(env.controls), index: env.index.map(rect) };
  const titleBox = R.h1 && R.eyebrow ? { l: Math.min(R.h1.l, R.eyebrow.l), t: R.eyebrow.t, r: Math.max(R.h1.r, R.eyebrow.r), b: R.h1.b } : null;

  /* ---- the plan ---- */
  const beats: Record<CId, Beat[]> = { c1: [], c2: [], c3: [], c4: [], c5: [] };
  const cues: Cue[] = [];
  const cu = (t: number, name: CueName, o: { c?: CId; dur?: number; gain?: number } = {}) => cues.push({ t, name, note: o.c ? NOTE[o.c] : undefined, dur: o.dur === undefined ? undefined : o.dur / speed, gain: o.gain });
  const spawnT: Record<CId, number> = { c1: 0, c3: T(0.1), c4: T(0.2), c5: T(0.35), c2: T(0.5) };
  const spawnAt: Record<CId, V2> = { c1: [-40, -40], c2: [vw + 40, 24], c3: [-40, vh * 0.5], c4: [-40, vh * 0.84], c5: [vw * 0.6, -44] };
  const bends: Record<CId, number> = { c1: 0.18, c2: -0.2, c3: 0.14, c4: -0.16, c5: 0.22 };
  ALL.forEach((c) => cu(spawnT[c], "appear", { c, gain: 0.8 }));

  // the ripples (one per click)
  const ripples: Array<{ t: number; at: () => V2; c: CId }> = [];
  const click = (t: number, at: () => V2, c: CId, gain = 1) => { ripples.push({ t, at, c }); cu(t, "click", { c, gain }); };

  // Next.js: drags out the title, later the controls and the caption
  const t1a = [T(0.45), T(1.25)] as const;
  if (titleBox) {
    beats.c1.push({ t0: t1a[0], t1: t1a[1], at: (t) => { const u = io3(seg(t, t1a[0], t1a[1])); return [lerp(titleBox.l - 8, titleBox.r + 8, u), lerp(titleBox.t - 8, titleBox.b + 8, u)]; } });
    cu(t1a[0], "slide", { dur: t1a[1] - t1a[0], gain: 0.8 }); click(t1a[1], () => [titleBox.r + 8, titleBox.b + 8], "c1");
  }
  const t1b = [T(3.45), T(4.15)] as const, t1c = [T(4.2), T(4.65)] as const;
  if (R.controls) {
    beats.c1.push({ t0: t1b[0], t1: t1b[1], at: (t) => { const u = io3(seg(t, t1b[0], t1b[1])); return [lerp(R.controls!.l - 6, R.controls!.r + 6, u), R.controls!.cy + Math.sin(u * 5) * 4]; } });
    cu(t1b[0], "zip", { dur: t1b[1] - t1b[0], gain: 1 }); click(t1b[1], () => [R.controls!.r + 6, R.controls!.cy], "c1", 0.8);
  }
  if (R.hud) {
    beats.c1.push({ t0: t1c[0], t1: t1c[1], at: (t) => { const u = io2(seg(t, t1c[0], t1c[1])); return [lerp(R.hud!.l, R.hud!.r, u), R.hud!.cy]; } });
    cu(t1c[0], "slide", { dur: t1c[1] - t1c[0], gain: 0.7 });
  }

  // Three.js: the whole shape in one stroke (32 edges), the corners pop as the pen reaches them
  const eA = T(0.75), eDur = T(2.75) / CIRCUIT.length;
  const edgeStart: number[] = new Array(EDGES.length).fill(0), edgeFrom: number[] = new Array(EDGES.length).fill(0), edgeTo: number[] = new Array(EDGES.length).fill(0);
  const firstReach: number[] = new Array(16).fill(1e9);
  CIRCUIT.forEach((s, k) => {
    const t0 = eA + k * eDur, t1 = t0 + eDur;
    edgeStart[s.e] = t0; edgeFrom[s.e] = s.from; edgeTo[s.e] = s.to;
    beats.c4.push({ t0, t1, at: (t) => env.edgeTip(s.from, s.to, seg(t, t0, t1)) });
    if (t0 < firstReach[s.from]) firstReach[s.from] = t0;
    if (t1 < firstReach[s.to]) firstReach[s.to] = t1;
    cu(t0, "scratch", { dur: t1 - t0, gain: 0.9 });
  });
  firstReach.forEach((t) => { if (t < 1e8) cu(t, "pop", { c: "c4", gain: 0.3 }); });

  // TypeScript: types the lede and the list (on a phone, where neither is shown, it types the caption)
  if (R.lede) {
    const a = T(1.3), b = T(2.55), L = R.lede;
    const lines = Math.max(1, Math.round(L.h / 24)), n = 34;
    beats.c3.push({ t0: a, t1: b, beam: true, at: (t) => { const u = seg(t, a, b), li = Math.min(lines - 1, Math.floor(u * lines)), within = u * lines - li; return [L.l + within * L.w + 6, L.t + (li + 0.5) * (L.h / lines)]; } });
    for (let i = 0; i < n; i++) cu(lerp(a, b, i / n), "type", { gain: 0.65 + ((i * 7) % 5) * 0.05 });
    env.index.forEach((_e, i) => {
      const r = R.index[i]; if (!r) return;
      const t0 = T(2.6) + i * T(0.13), t1 = t0 + T(0.13);
      beats.c3.push({ t0, t1, beam: true, at: (t) => [lerp(r.l, r.r, seg(t, t0, t1)) + 6, r.cy] });
      for (let k = 0; k < 3; k++) cu(lerp(t0, t1, k / 3), "type", { gain: 0.7 });
    });
  } else if (R.hud) {
    const a = T(1.3), b = T(2.4);
    beats.c3.push({ t0: a, t1: b, beam: true, at: (t) => [lerp(R.hud!.l, R.hud!.r, seg(t, a, b)) + 6, R.hud!.cy] });
    for (let i = 0; i < 20; i++) cu(lerp(a, b, i / 20), "type", { gain: 0.7 });
  }

  // CSS: visits each cell and fills it in. React: visits each face and places its poster (a little behind CSS)
  const hopA = T(2.2), hopStep = T(0.265), hopB = T(3.0), hopStepB = T(0.25);
  const tintAt: number[] = [], posterAt: number[] = [];
  for (let ci = 0; ci < 8; ci++) {
    const t0 = hopA + ci * hopStep, t1 = t0 + T(0.2);
    tintAt[ci] = t1;
    beats.c5.push({ t0, t1, at: (t) => { const p = env.cellScreen(ci), u = seg(t, t0, t1); return [p[0] + Math.sin(u * 6) * 3, p[1] + Math.cos(u * 6) * 3]; } });
    click(t1, () => env.cellScreen(ci), "c5", 0.8);
    const s0 = hopB + ci * hopStepB, s1 = s0 + T(0.2);
    posterAt[ci] = s1;
    beats.c2.push({ t0: s0, t1: s1, at: (t) => { const p = env.posterScreen(ci), u = seg(t, s0, s1); return [p[0] + Math.sin(u * 6) * 3, p[1] + Math.cos(u * 6) * 3]; } });
    click(s1, () => env.posterScreen(ci), "c2", 0.8); cu(s1 + 0.02, "pop", { c: "c2", gain: 0.7 });
  }

  // the finale: the five meet around the shape, one shared click, the shape starts to turn, the cursors become full stops and leave
  const gather = [T(5.0), T(5.45)] as const, release = T(5.55), exit = [T(6.1), T(6.75)] as const, END = T(6.85);
  const centre = (): V2 => { let x = 0, y = 0; for (let i = 0; i < 16; i++) { const p = env.vertexScreen(i); x += p[0]; y += p[1]; } return [x / 16, y / 16]; };
  const handle: Record<CId, V2> = { c4: [-1, -1], c5: [1, -1], c2: [1, 1], c1: [-1, 1], c3: [0, 1.25] };
  const spread = () => Math.min(vw, vh) * 0.2;
  ALL.forEach((c, i) => {
    beats[c].push({ t0: gather[0], t1: gather[1], at: (t) => { const u = out3(seg(t, gather[0], gather[1])), ce = centre(), h = handle[c], s = spread(); const last = beats[c][beats[c].length - 2]; const from = last ? last.at(last.t1) : ce; return [lerp(from[0], ce[0] + h[0] * s, u), lerp(from[1], ce[1] + h[1] * s, u)]; } });
    cu(gather[0] + i * 0.04, "grab", { c, gain: 0.9 });
    ripples.push({ t: release, at: () => { const ce = centre(), h = handle[c], s = spread(); return [ce[0] + h[0] * s, ce[1] + h[1] * s]; }, c });
  });
  cu(release, "chord"); cu(release + 0.03, "bloom", { gain: 0.8 });
  ALL.forEach((c, i) => cu(exit[0] + 0.1 + i * 0.035, "pip", { c }));
  cues.sort((a, b) => a.t - b.t);

  ALL.forEach((c) => beats[c].sort((a, b) => a.t0 - b.t0));

  /* ---- state ---- */
  const memo = new WeakMap<HTMLElement, Record<string, string>>();
  const sw = (e: HTMLElement, prop: string, v: string) => { let m = memo.get(e); if (!m) { m = {}; memo.set(e, m); } if (m[prop] === v) return; m[prop] = v; e.style.setProperty(prop, v); };
  const actors = ALL.map((c) => ({ id: c, node: env.cur[c], glyph: env.cur[c].firstElementChild as HTMLElement, chip: env.cur[c].querySelector<HTMLElement>(".tl-chip"), px: spawnAt[c][0], tilt: 0, hold: spawnAt[c] as V2 }));
  actors.forEach((a) => { const bs = beats[a.id]; a.hold = bs.length ? bs[bs.length - 1].at(gather[1]) : a.hold; });
  let lastT = 0, cueI = 0;
  const clipShown = "none";

  const render = (t: number, live: boolean, skipping: boolean) => {
    const dt = Math.max(1 / 240, Math.min(0.05, t - lastT)); if (t < lastT) cueI = 0; lastT = t;
    // the shape: edges drawn along the pen's path, corners popping, cells filled, posters placed
    for (let e = 0; e < EDGES.length; e++) out.edgeP[e] = clamp01((t - edgeStart[e]) / eDur);
    for (let v = 0; v < 16; v++) out.dotK[v] = out3(clamp01((t - firstReach[v]) / T(0.3)));
    for (let ci = 0; ci < 8; ci++) { out.tintK[ci] = out3(clamp01((t - tintAt[ci]) / T(0.4))); out.posterK[ci] = out3(clamp01((t - posterAt[ci] + T(0.12)) / T(0.4))); }
    out.turn = 0.25 + 0.75 * io2(seg(t, release, release + T(1.4)));
    // the page: title, lede, list, controls, caption
    const u1 = io3(seg(t, t1a[0], t1a[1]));
    sw(env.top, "opacity", seg(t, T(0.2), T(0.7)).toFixed(3));
    [env.eyebrow, env.h1].forEach((e) => { sw(e, "opacity", t < t1a[0] ? "0.01" : "1"); sw(e, "clip-path", u1 >= 1 ? clipShown : `inset(0 ${((1 - u1) * 100).toFixed(2)}% ${((1 - u1) * 100).toFixed(2)}% 0)`); });
    if (env.lede && R.lede) { const a = T(1.3), b = T(2.55), u = seg(t, a, b); sw(env.lede, "opacity", t < a ? "0.01" : "1"); sw(env.lede, "clip-path", u >= 1 ? clipShown : `inset(0 0 ${((1 - u) * 100).toFixed(2)}% 0)`); }
    env.index.forEach((e, i) => { const t0 = T(2.6) + i * T(0.13), u = seg(t, t0, t0 + T(0.13)); sw(e, "opacity", (u > 0 ? 0.01 + 0.99 * u : 0.01).toFixed(3)); sw(e, "clip-path", u >= 1 ? clipShown : `inset(0 ${((1 - u) * 100).toFixed(1)}% 0 0)`); });
    const uc = io3(seg(t, t1b[0], t1b[1]));
    sw(env.controls, "opacity", t < t1b[0] ? "0.01" : "1"); sw(env.controls, "clip-path", uc >= 1 ? clipShown : `inset(0 ${((1 - uc) * 100).toFixed(2)}% 0 0)`);
    const uh = seg(t, t1c[0], t1c[1]);
    sw(env.hud, "opacity", t < t1c[0] ? "0.01" : "1"); sw(env.hud, "clip-path", uh >= 1 ? clipShown : `inset(0 0 0 ${((1 - uh) * 100).toFixed(2)}%)`);
    if (!R.lede && R.hud) { const a = T(1.3), b = T(2.4); /* on a phone the caption is typed by TypeScript, earlier */ const ut = seg(t, a, b); if (ut > 0 && t < t1c[0]) { sw(env.hud, "opacity", "1"); sw(env.hud, "clip-path", `inset(0 ${((1 - ut) * 100).toFixed(1)}% 0 0)`); } }

    // ripples
    for (let i = 0; i < ripples.length && i < env.rips.length; i++) {
      const rp = ripples[i], n = env.rips[i], u = seg(t, rp.t, rp.t + 0.55);
      if (u <= 0 || u >= 1) { sw(n, "opacity", "0"); continue; }
      const p = rp.at();
      sw(n, "opacity", (0.9 * (1 - u)).toFixed(3));
      sw(n, "transform", `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) scale(${lerp(0.3, 1.8, out3(u)).toFixed(2)})`);
      sw(n, "border-color", getComputedStyle(env.cur[rp.c]).getPropertyValue("--c") || "#0d0d0d");
    }

    // cursors
    const ex = seg(t, exit[0], exit[1]);
    for (const a of actors) {
      const bs = beats[a.id];
      let pos: V2 | null = null, beam = false;
      if (t >= spawnT[a.id] && bs.length) {
        if (t < bs[0].t0) pos = arc(spawnAt[a.id], bs[0].at(bs[0].t0), seg(t, spawnT[a.id], bs[0].t0), bends[a.id]);
        else {
          pos = bs[bs.length - 1].at(bs[bs.length - 1].t1);
          for (let i = 0; i < bs.length; i++) {
            if (t <= bs[i].t1) {
              if (t >= bs[i].t0) { pos = bs[i].at(t); beam = !!bs[i].beam; }
              else { const pv = bs[i - 1]; pos = arc(pv.at(pv.t1), bs[i].at(bs[i].t0), seg(t, pv.t1, bs[i].t0), bends[a.id] * (i % 2 ? -1 : 1)); }
              break;
            }
          }
        }
      }
      if (!pos) { sw(a.node, "opacity", "0"); continue; }
      let opacity = 1, dot = 0;
      if (ex > 0) { const away: V2 = [pos[0] < vw / 2 ? -30 : vw + 30, pos[1] < vh / 2 ? -30 : vh + 30]; pos = arc(a.hold, away, io2(ex), 0.1); dot = clamp01(ex * 3); opacity = 1 - seg(ex, 0.55, 1); }
      const vx = (pos[0] - a.px) / dt; a.tilt += (Math.max(-14, Math.min(14, vx * 0.004)) - a.tilt) * (1 - Math.exp(-dt / 0.07)); a.px = pos[0];
      sw(a.node, "opacity", opacity.toFixed(3));
      sw(a.node, "transform", `translate(${pos[0].toFixed(1)}px,${pos[1].toFixed(1)}px)`);
      const pose = dot > 0.5 ? "dot" : beam ? "beam" : "arrow";
      if (a.node.getAttribute("data-pose") !== pose) a.node.setAttribute("data-pose", pose);
      sw(a.glyph, "transform", `rotate(${(-a.tilt * 0.6).toFixed(1)}deg)`);
      if (a.chip) sw(a.chip, "opacity", (1 - dot).toFixed(2));
    }

    // sound: only while it really plays (the engine itself stays silent unless the visitor has sound on)
    while (cueI < cues.length && cues[cueI].t <= t) { const c = cues[cueI++]; if (live && !skipping) cue(c.name, { note: c.note, dur: c.dur, gain: c.gain }); }
  };

  const finish = () => {
    out.edgeP.fill(1); out.dotK.fill(1); out.tintK.fill(1); out.posterK.fill(1); out.turn = 1;
    [env.eyebrow, env.h1, env.lede, env.hud, env.controls, env.top, ...env.index].forEach((e) => { if (!e) return; ["opacity", "clip-path"].forEach((p) => e.style.removeProperty(p)); });
  };
  void END;
  return { duration: END, render, finish };
}
