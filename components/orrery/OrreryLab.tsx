"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ORRERY, ORRERY_ALT, ORRERY_STILL } from "@/lib/orrery";
import { startOrrery, type Engine } from "./engine";
import "./orrery.css";

/* The orrery: a gold armillary sphere with a glass globe and a Z inside it, path traced in Blender from 15 camera angles. This page blends those
   pictures, each with its own depth map, so the object tilts with real parallax and real reflections, and there is no 3D model to download or draw
   (components/orrery/engine.ts, lib/orrery.ts; how it was made and tested: docs/ORRERY.md).

   It is a lab: linked from the tools hub (/tools), Ctrl+K, the terminal and the Projects page, and kept out of search engines and the sitemap. It
   starts after the picture is on screen (the still picture is real HTML, so it shows at once and without JavaScript). With motion switched off
   (the system setting or the site's Calm mode), or without WebGL 2, the still picture stays and the page says so. */

const LITE_UA = /FBAN|FBAV|Instagram|LinkedInApp|Snapchat|TikTok|musical_ly|Twitter/i;

export default function OrreryLab() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const typeEl = useRef<HTMLDivElement>(null);
  const hudAngle = useRef<HTMLSpanElement>(null);
  const hudViews = useRef<HTMLSpanElement>(null);
  const engine = useRef<Engine | null>(null);
  const start = useRef<() => void>(() => {});
  const [sway, setSway] = useState(true);
  const [tilt, setTilt] = useState(false);
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const qs = new URLSearchParams(location.search);
    const calmNow = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.hasAttribute("data-calm");
    const lite = qs.has("lite") || window.matchMedia("(max-width: 768px)").matches || LITE_UA.test(navigator.userAgent || "");
    let cancelled = false;

    const boot = (force: boolean) => {
      engine.current?.dispose();
      engine.current = null;
      el.removeAttribute("data-mode");
      const calm = calmNow();
      if (calm && !force) { el.setAttribute("data-mode", "calm"); return; }
      const e = startOrrery({
        stage: stage.current!, typeEl: typeEl.current, hudAngle: hudAngle.current, hudViews: hudViews.current, root: el,
        lite, intro: !calm, onRestore: () => { if (!cancelled) boot(force); },
      });
      if (!e) { el.setAttribute("data-mode", "nogl"); console.info("[orrery] this browser has no WebGL 2, so the still picture stays"); return; }
      engine.current = e;
    };
    start.current = () => boot(true);
    boot(qs.has("motion"));

    // the site's own calm switch (the Aa button) takes the motion away and gives it back, without a reload
    let wasCalm = calmNow();
    const mo = new MutationObserver(() => {
      const c = calmNow();
      if (c === wasCalm || cancelled) return;
      wasCalm = c;
      boot(qs.has("motion"));
      setSway(true); setTilt(false);                      // a new engine starts with the sway on and the phone's tilt off
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-calm"] });

    // the phone's tilt is offered only where the browser has the sensor (a phone or tablet); a laptop has the API but never sends an event
    const touch = window.matchMedia("(pointer: coarse)").matches && "DeviceOrientationEvent" in window;
    const t = window.setTimeout(() => { if (!cancelled) setCanTilt(touch); }, 0);

    return () => { cancelled = true; mo.disconnect(); window.clearTimeout(t); engine.current?.dispose(); engine.current = null; };
  }, []);

  const toggleSway = useCallback(() => { setSway((s) => { engine.current?.setSway(!s); return !s; }); }, []);
  // the sweep starts the idle sway again when it ends, so the button says so
  const replay = useCallback(() => { engine.current?.replay(); setSway(true); }, []);
  const toggleTilt = useCallback(async () => {
    const on = await engine.current?.gyro(!tilt);
    setTilt(Boolean(on));
  }, [tilt]);

  return (
    <main className="or-root" ref={root}>
      <div className="or-type" ref={typeEl} aria-hidden="true"><span>ZAKA</span></div>

      <div className="or-stage" ref={stage} role="img" aria-label={ORRERY_ALT}>
        {/* The real picture: it is what shows first, what stays without WebGL or with motion off, and what a screen reader's alt text describes.
            The canvas goes on top of it (engine.ts) and the engine hides it with data-live once the first frame is drawn. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- a 1024 px WebP made for this page: nothing for the image optimiser to improve */}
        <img className="or-still" src={ORRERY_STILL} width={ORRERY.size} height={ORRERY.size} alt="" fetchPriority="high" decoding="async" draggable={false} />
      </div>

      <header className="or-top">
        <Link href="/tools" prefetch={false} className="or-back">{'←'} All tools</Link>
        <span className="or-tag">LAB {'·'} A DEPTH HERO</span>
      </header>

      <div className="or-title">
        <p className="or-eyebrow">PATH TRACED IN BLENDER</p>
        <h1>The orrery.</h1>
        <p className="or-lede">Fifteen pictures of one gold object, each with a depth map, blended on your graphics card. There is no 3D model here: move the pointer, or tilt your phone, and the reflections move the way real ones do.</p>
      </div>

      <div className="or-notes">
        <p className="or-note or-note-calm">Motion is switched off in your settings, so this is the still picture. <button type="button" className="or-link" onClick={() => start.current()}>Turn the tilt on</button></p>
        <p className="or-note or-note-nogl">This browser could not start the 3D tilt (it needs WebGL 2), so this is the still picture.</p>
      </div>

      <div className="or-hud" aria-hidden="true">
        <span className="or-hud-label">CAMERA</span>
        <b ref={hudAngle}>A +0.0  B +0.0</b>
        <span className="or-hud-label">VIEWS LOADED <i ref={hudViews}>0/{ORRERY.rows.length * ORRERY.cols.length}</i></span>
      </div>

      <div className="or-controls">
        <button type="button" className="or-btn" aria-pressed={sway} onClick={toggleSway}>Idle sway: {sway ? "on" : "off"}</button>
        <button type="button" className="or-btn" onClick={replay}>Replay the sweep</button>
        {canTilt && <button type="button" className="or-btn" aria-pressed={tilt} onClick={toggleTilt}>Phone tilt: {tilt ? "on" : "off"}</button>}
      </div>
    </main>
  );
}
