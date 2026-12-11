"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND, BRAND_CAPS, DEMO_LINE, SMELL_LINE, TAGLINE, AREAS as AREA_TEXT, bagCount, byKey, type AreaId, type BottleKey } from "@/lib/boutique-data";
import type { Engine, PlaceId } from "./engine/engine";
import type { Owner } from "./engine/owner";
import { AREAS as PLACES } from "./engine/layout";
import type { EngineEvents, Focus, QualityInfo } from "./engine/types";
import { useBag } from "./useBag";
import { BagPanel, GoPanel, HelpPanel, Icon, ProductDetail, StationPanel } from "./panels";
import OwnerPanel from "./owner-panel";
import Minimap from "./Minimap";
import Plain from "./Plain";
import "./boutique.css";

/* The perfume boutique lab: a walkable 3D shop, modelled and lit in Blender and drawn live in the browser (docs/BOUTIQUE.md).

   This file is the page around the 3D engine (components/boutique/engine): the opening screen with its loading bar, the heads-up display, the panels
   (bottle, bag, demo checkout, fragrance station, go-to, help), the sound switch, and the plain version that takes over when 3D is not possible
   or not wanted. The engine knows nothing of React: it tells this file what the visitor is looking at, and this file tells it what to do.

   It stays out of search engines (it is linked from the tools hub, Ctrl+K, the terminal and the Projects page, like the other labs). */

type Phase = "boot" | "loading" | "ready" | "playing" | "plain";
type PanelState = { k: "product"; key: string } | { k: "bag" } | { k: "station" } | { k: "go" } | { k: "help" } | { k: "owner"; owner: Owner } | null;

declare global { interface Window { __boutique?: { engine: Engine; info(): Record<string, unknown>; pose(): { x: number; z: number; yaw: number }; teleport(id: PlaceId): void } } }

const PLAIN_KEY = "zk-boutique-plain";
const IN_APP = /FBAN|FBAV|Instagram|LinkedInApp|Snapchat|TikTok|musical_ly|Twitter/i;

const SUBS: Record<string, string> = {
  table: "The whole collection on one table", station: "Find a scent that suits you", lounge: "Sit back for a moment",
  checkout: "The demo till", entrance: "Welcome", plaza: "Outside the glass doors",
};

export default function BoutiqueLab() {
  const [phase, setPhase] = useState<Phase>("boot");
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Getting ready");
  const [note, setNote] = useState<string | null>(null);        // why the plain version is showing
  const [panel, setPanel] = useState<PanelState>(null);
  const [focus, setFocus] = useState<Focus | null>(null);
  const [area, setArea] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [toast, setToast] = useState("");
  const [ownerLine, setOwnerLine] = useState<string | null>(null);   // what the owner says unasked (the greeting), shown as a subtitle
  const [hint, setHint] = useState(true);
  const [paused, setPaused] = useState(false);
  const [touch, setTouch] = useState(false);
  const [dragLook, setDragLook] = useState(false);               // no pointer lock here: drag to look
  const [slow, setSlow] = useState(false);                       // drawing 3D in software: the plain version is kinder
  const [qInfo, setQInfo] = useState<QualityInfo | null>(null);
  const [quality, setQuality] = useState("auto");
  const bag = useBag();

  const stage = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const panelRef = useRef<PanelState>(null);
  const toastTimer = useRef(0);
  const lastBottle = useRef<{ key: BottleKey; at: number } | null>(null);   // the last bottle looked at or picked up: "this one" for the owner

  const say = useCallback((t: string) => {
    setToast(t);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2600);
  }, []);

  /* ---- panels: opening one frees the mouse and stops walking; closing it hands both back ---- */
  const openPanel = useCallback((p: NonNullable<PanelState>) => {
    const eng = engineRef.current, prev = panelRef.current;
    panelRef.current = p;
    setPanel(p);
    if (!eng) return;
    if (p.k === "product") {
      eng.inspect(p.key).catch(() => { say("That bottle could not be opened. Try again."); panelRef.current = null; setPanel(null); eng.closeInspector(); eng.setUiOpen(false); eng.resume(); });
    } else {
      if (prev?.k === "product") eng.closeInspector();
      eng.setUiOpen(true);
    }
  }, [say]);

  const closePanel = useCallback(() => {
    const eng = engineRef.current, prev = panelRef.current;
    if (!prev) return;
    panelRef.current = null;
    setPanel(null);
    if (!eng) return;
    if (prev.k === "product") eng.closeInspector();
    eng.setUiOpen(false);
    eng.resume();
  }, []);

  const togglePanel = useCallback((p: NonNullable<PanelState>) => {
    if (panelRef.current?.k === p.k) closePanel(); else openPanel(p);
  }, [openPanel, closePanel]);

  /* ---- start: decide between the 3D shop and the plain page, then load ---- */
  useEffect(() => {
    const qs = new URLSearchParams(location.search);
    let plain = false;
    try { plain = localStorage.getItem(PLAIN_KEY) === "1"; } catch { /* no storage: the choice is not remembered */ }
    if (qs.get("plain") === "1") plain = true;
    if (qs.get("plain") === "0") { plain = false; try { localStorage.removeItem(PLAIN_KEY); } catch { /* same */ } }

    let cancelled = false, eng: Engine | null = null, canvas: HTMLCanvasElement | null = null;
    const fall = (why: string) => { if (cancelled) return; setNote(why); setPhase("plain"); };

    if (typeof DecompressionStream === "undefined" || typeof ResizeObserver === "undefined") { queueMicrotask(() => fall("This browser is too old to draw the 3D shop, so here is the plain version.")); return; }
    if (plain) { queueMicrotask(() => { if (!cancelled) setPhase("plain"); }); return; }

    const lite = qs.has("lite") || matchMedia("(max-width: 768px)").matches || matchMedia("(pointer: coarse)").matches || IN_APP.test(navigator.userAgent || "");
    queueMicrotask(() => { if (!cancelled) setPhase("loading"); });

    const events: EngineEvents = {
      onProgress: (p, l) => { if (!cancelled) { setProgress(p); setStatus(l); } },
      onFocus: (f) => { setFocus(f); if (f?.kind === "bottle" && f.key) lastBottle.current = { key: f.key as BottleKey, at: Date.now() }; },
      onInspect: (key) => { lastBottle.current = { key: key as BottleKey, at: Date.now() }; openPanel({ k: "product", key }); },
      onOwner: () => { const o = eng?.owner; if (o) openPanel({ k: "owner", owner: o }); },
      onOwnerSay: (t) => setOwnerLine(t),
      onStation: () => openPanel({ k: "station" }),
      onCheckout: () => openPanel({ k: "bag" }),
      onLock: (l) => setLocked(l),
      onDragMode: (on) => setDragLook(on),
      onArea: (a) => setArea(a),
      onQuality: (q) => setQInfo(q),
      onFail: (why) => { if (why === "context-lost") fall("The graphics card stopped the 3D shop (it ran out of memory, perhaps). Here is the plain version."); },
    };

    (async () => {
      try {
        const [{ loadManifest }, { createEngine }] = await Promise.all([import("./engine/assets"), import("./engine/engine")]);
        const man = await loadManifest();
        if (cancelled) return;
        canvas = document.createElement("canvas");
        canvas.className = "bq-canvas";
        canvas.tabIndex = 0;
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", `A first-person view of the ${BRAND} boutique. The plain version of this page lists everything in text.`);
        stage.current?.appendChild(canvas);
        eng = await createEngine(canvas, man, events, lite);
        if (cancelled) { eng.dispose(); canvas.remove(); return; }
        engineRef.current = eng;
        window.__boutique = { engine: eng, info: () => eng!.info(), pose: () => eng!.pose(), teleport: (id) => eng!.teleport(id) };
        const info = eng.info();
        setTouch(eng.player.touch);
        setDragLook(eng.player.dragLook);
        setSlow(Boolean(info.software) && !qs.has("force"));
        setPhase("ready");
      } catch (e) {
        console.warn("[boutique] the 3D shop could not start", e);
        if (!cancelled) { canvas?.remove(); fall("The 3D shop could not start on this device, so here is the plain version."); }
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(toastTimer.current);
      eng?.dispose();
      canvas?.remove();
      engineRef.current = null;
      delete window.__boutique;
    };
  }, [openPanel]);

  /* the page behind never scrolls while the shop is up */
  useEffect(() => {
    const h = document.documentElement, was = h.style.overflow;
    h.style.overflow = "hidden";
    return () => { h.style.overflow = was; };
  }, []);

  /* ---- Enter ---- */
  const enter = (sound: boolean) => {
    const eng = engineRef.current;
    if (!eng || phase !== "ready") return;
    eng.enter(sound);
    setSoundOn(sound);
    setPhase("playing");
    setHint(true);
  };

  useEffect(() => {
    if (phase !== "playing") return;
    const t = window.setTimeout(() => setHint(false), 16000);
    return () => window.clearTimeout(t);
  }, [phase]);

  /* ---- "Click to continue" when the mouse was let go (Esc) with nothing open ---- */
  const wantsPause = phase === "playing" && !panel && !locked && !touch && !dragLook;
  useEffect(() => {
    if (!wantsPause) return;
    const t = window.setTimeout(() => setPaused(true), 450);
    return () => { window.clearTimeout(t); setPaused(false); };
  }, [wantsPause]);

  /* ---- keys: Esc closes a panel; B, G, H and M are shortcuts for the buttons ---- */
  const toggleSound = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    setSoundOn((on) => eng.setSound(!on));
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if ((e.target as HTMLElement | null)?.closest?.("input, textarea, select, [contenteditable]")) return;
      const k = e.key.toLowerCase();
      if (k === "escape") { if (panelRef.current) { e.preventDefault(); closePanel(); } return; }
      if (phase !== "playing") return;
      if (k === "b") togglePanel({ k: "bag" });
      else if (k === "g") togglePanel({ k: "go" });
      else if (k === "h" || k === "?") togglePanel({ k: "help" });
      else if (k === "m") toggleSound();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, closePanel, togglePanel, toggleSound]);

  /* ---- keep the close-up bottle clear of the panel that sits beside it ---- */
  const inspecting = panel?.k === "product";
  useEffect(() => {
    const eng = engineRef.current;
    if (!eng || !inspecting) return;
    const apply = () => {
      const w = window.innerWidth;
      if (w > 760) eng.inspectorInset(Math.min(430, w - 24) + 28, 0); else eng.inspectorInset(0, Math.round(window.innerHeight * 0.52));
    };
    apply();
    window.addEventListener("resize", apply);
    return () => { window.removeEventListener("resize", apply); eng.inspectorInset(0, 0); };
  }, [inspecting]);

  /* ---- focus moves into a panel when it opens and back to the shop when it closes ---- */
  const hadPanel = useRef(false);
  useEffect(() => {
    if (panel) {
      hadPanel.current = true;
      const t = window.setTimeout(() => document.querySelector<HTMLElement>(".bq-root .bq-panel .bq-x")?.focus({ preventScroll: true }), 60);
      return () => window.clearTimeout(t);
    }
    if (hadPanel.current) { hadPanel.current = false; stage.current?.querySelector("canvas")?.focus({ preventScroll: true }); }
  }, [panel]);

  const goPlain = () => {
    try { localStorage.setItem(PLAIN_KEY, "1"); } catch { /* ignore */ }
    window.location.assign(window.location.pathname);
  };
  const go3d = () => {
    try { localStorage.removeItem(PLAIN_KEY); } catch { /* ignore */ }
    window.location.assign(window.location.pathname + "?plain=0");
  };
  const getPose = useCallback(() => engineRef.current?.pose() ?? { x: 0, z: 7.5, yaw: 0 }, []);

  /* ---- what is shown ---- */
  const bagN = bagCount(bag.lines);
  const placeName = area === "plaza" ? "Outside" : area ? PLACES.find((a) => a.id === area)?.name ?? BRAND_CAPS : BRAND_CAPS;
  const placeSub = area ? (area in AREA_TEXT ? AREA_TEXT[area as AreaId].blurb : SUBS[area] ?? TAGLINE) : TAGLINE;
  const focusP = focus?.kind === "bottle" && focus.key ? byKey(focus.key) : undefined;
  const prompt = focus ? (focus.kind === "owner" ? { t: "Talk to the Store Owner", s: "Ask for a recommendation" } : focusP ? { t: focusP.name, s: "Pick up and look closer" } : focus.kind === "station" ? { t: "Fragrance discovery", s: "Find a scent that suits you" } : { t: "Checkout (demo)", s: "Open your bag" }) : null;
  const product = panel?.k === "product" ? byKey(panel.key) : undefined;

  if (phase === "plain") {
    return (
      <div className="bq-root">
        <Plain bag={bag} say={say} note={note} canEnter={!note && typeof DecompressionStream !== "undefined"} onEnter={go3d} />
        <div className="bq-toast" data-on={toast ? "" : undefined} role="status">{toast}</div>
      </div>
    );
  }

  return (
    <div className="bq-root" data-phase={phase} data-panel={panel ? panel.k : undefined}>
      <div className="bq-stage" ref={stage} />

      {/* the opening screen: it is also the loading screen */}
      <div className="bq-intro" data-gone={phase === "playing" ? "" : undefined} aria-hidden={phase === "playing"} role="dialog" aria-label={`${BRAND_CAPS}, a demo boutique`}>
        <div className="bq-intro-in">
          <h1 className="bq-mark">{BRAND_CAPS}</h1>
          <p className="bq-sub">{TAGLINE}</p>
          <p className="bq-lede">Walk into a luxury perfume boutique. Pick up the bottles, turn them in your hand, read the notes, and fill a bag.</p>
          <ul className="bq-keys">
            <li className="bq-keys-desktop"><span className="bq-kbd">W</span> <span className="bq-kbd">A</span> <span className="bq-kbd">S</span> <span className="bq-kbd">D</span> walk</li>
            <li className="bq-keys-desktop"><span className="bq-kbd">Mouse</span> look</li>
            <li className="bq-keys-desktop"><span className="bq-kbd">E</span> pick up</li>
            <li className="bq-keys-touch">Left thumb walks</li>
            <li className="bq-keys-touch">Right thumb looks</li>
            <li className="bq-keys-touch">Tap to pick up</li>
          </ul>
          <div className="bq-bar" role="progressbar" aria-label="Loading the shop" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}><i style={{ width: `${Math.round(progress * 100)}%` }} /></div>
          <p className="bq-status" aria-live="polite">{phase === "ready" ? "Ready" : status}</p>
          {slow && <p className="bq-demo" style={{ marginBottom: 16 }}>This browser is drawing 3D without a graphics card, so the shop may be slow here. The plain version is smoother.</p>}
          <div className="bq-actions">
            <button type="button" className="bq-btn is-primary" disabled={phase !== "ready"} onClick={() => enter(true)}>Enter with sound</button>
            <button type="button" className="bq-btn" disabled={phase !== "ready"} onClick={() => enter(false)}>Enter silently</button>
            <button type="button" className="bq-btn is-quiet" onClick={goPlain}>Plain version</button>
          </div>
          <p className="bq-demo"><b>Demo.</b> {DEMO_LINE} {SMELL_LINE}</p>
          <p className="bq-demo" style={{ marginTop: 14 }}><Link href="/tools" prefetch={false} className="bq-link">Back to the site</Link></p>
        </div>
      </div>

      {/* the heads-up display */}
      {phase === "playing" && (
        <div className="bq-hud" data-on="">
          <div className="bq-top">
            <div className="bq-place">
              <b>{placeName}</b>
              <span>{placeSub}</span>
              <em className="bq-demo-tag">Demo boutique. Nothing is for sale.</em>
            </div>
            <div className="bq-tools">
              <button type="button" className="bq-chip is-icon" onClick={() => togglePanel({ k: "go" })} aria-label="Go to a part of the shop (G)" title="Go to (G)">{Icon.go}</button>
              <button type="button" className="bq-chip is-icon" onClick={toggleSound} aria-label={soundOn ? "Turn the sound off (M)" : "Turn the sound on (M)"} aria-pressed={soundOn} title="Sound (M)">{soundOn ? Icon.sound : Icon.mute}</button>
              <button type="button" className="bq-chip is-icon" onClick={() => togglePanel({ k: "help" })} aria-label="Help and controls (H)" title="Help (H)">{Icon.help}</button>
              <button type="button" className="bq-chip" onClick={() => togglePanel({ k: "bag" })} aria-label={`Your bag, ${bagN} ${bagN === 1 ? "item" : "items"} (B)`} title="Bag (B)">
                {Icon.bag}<span className="bq-chip-t">Bag</span>{bagN > 0 && <span className="bq-count">{bagN}</span>}
              </button>
              <Link href="/tools" prefetch={false} className="bq-chip is-icon" aria-label="Leave the boutique" title="Leave">{Icon.exit}</Link>
            </div>
          </div>

          {!inspecting && <div className="bq-cross" data-hot={focus ? "" : undefined} />}
          {prompt && !panel && (
            <div className="bq-prompt">
              <span className="bq-kbd">{touch ? "Tap" : "E"}</span>
              <div><b>{prompt.t}</b><small>{prompt.s}</small></div>
            </div>
          )}
          {inspecting && <div className="bq-hint is-inspect">{touch ? "Drag to turn the bottle. Pinch to zoom." : "Drag to turn the bottle. Scroll to zoom. Double-click to reset."}</div>}
          {!panel && hint && <div className="bq-hint" data-off={hint ? undefined : ""}>{touch ? "Left thumb walks. Right thumb looks. Tap a bottle to pick it up." : (dragLook ? "WASD walk. Drag to look round. Shift hurries. E picks up." : "WASD walk. Mouse looks. Shift hurries. E picks up. Esc frees the mouse.")}</div>}
          {!touch && <Minimap pose={getPose} />}
          <div className="bq-sr" aria-live="polite">{prompt ? `${prompt.t}. ${prompt.s}` : ""}</div>
        </div>
      )}

      {/* panels */}
      {phase === "playing" && panel?.k === "product" && product && (
        <aside className="bq-panel" role="dialog" aria-label={product.name}>
          <div className="bq-ph">
            <small>No. {product.key.slice(1)} - {AREA_TEXT[product.area].name}</small>
            <div className="bq-ph-btns">
              <button type="button" className="bq-x" onClick={closePanel} aria-label="Put it back and return to the shop">{Icon.close}</button>
            </div>
          </div>
          <ProductDetail key={product.key} p={product} bag={bag} say={say} footer={
            <div className="bq-row" style={{ marginTop: 8 }}>
              <button type="button" className="bq-btn is-small is-quiet" onClick={() => openPanel({ k: "bag" })}>Bag{bagN ? ` (${bagN})` : ""}</button>
              <span className="bq-sp" />
              <button type="button" className="bq-btn is-small" onClick={closePanel}>Back to the shop</button>
            </div>
          } />
        </aside>
      )}
      {phase === "playing" && panel?.k === "owner" && (
        <OwnerPanel
          owner={panel.owner} bag={bag} say={say}
          nearKey={() => (lastBottle.current && Date.now() - lastBottle.current.at < 120000 ? lastBottle.current.key : null)}
          area={() => area}
          onClose={closePanel} onOpenBag={() => openPanel({ k: "bag" })} onOpenStation={() => openPanel({ k: "station" })}
        />
      )}
      {phase === "playing" && !panel && ownerLine && <div className="bq-ownerline" role="status"><b>Store owner</b>{ownerLine}</div>}
      {phase === "playing" && panel?.k === "bag" && <BagPanel bag={bag} onClose={closePanel} onGoShop={closePanel} />}
      {phase === "playing" && panel?.k === "station" && <StationPanel bag={bag} say={say} onClose={closePanel} onLook={(k) => openPanel({ k: "product", key: k })} />}
      {phase === "playing" && panel?.k === "go" && <GoPanel onClose={closePanel} onGo={(id) => { engineRef.current?.teleport(id); closePanel(); }} />}
      {phase === "playing" && panel?.k === "help" && (
        <HelpPanel
          touch={touch} quality={quality} tier={qInfo?.tier ?? 0}
          onQuality={(t) => { setQuality(String(t)); engineRef.current?.setQuality(t); }}
          onPlain={goPlain} onClose={closePanel}
        />
      )}

      {paused && (
        <div className="bq-pause" role="dialog" aria-label="Paused">
          <div>
            <h2 className="bq-mark">PAUSED</h2>
            <p className="bq-lede" style={{ marginBottom: 18 }}>The mouse is free. Click to carry on walking.</p>
            <button type="button" className="bq-btn is-primary" onClick={() => { setPaused(false); engineRef.current?.resume(); }}>Continue</button>
          </div>
        </div>
      )}
      <div className="bq-toast" data-on={toast ? "" : undefined} role="status">{toast}</div>
    </div>
  );
}
