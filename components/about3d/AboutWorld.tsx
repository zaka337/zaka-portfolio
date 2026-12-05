"use client";

import { useEffect, useRef, type RefObject } from "react";

/* Starts the 3D world behind the About page (components/about3d/world.ts) and takes it away again whenever it should go.
   The page is complete without it: text, links, the scroll story. The world is an extra that appears behind the text once it is
   ready, so nothing here may ever leave the page in a worse state than it found it.

   When it does NOT start (the plain page stays):
     - reduced motion (the system setting or the site's own "calm" switch), or ?world=off
     - the visitor chose "Plain version" (remembered in localStorage: zk-about-plain)
     - no WebGL, a software renderer (SwiftShader and the like), or a device that cannot keep up (the engine reports it)
   Test and debug switches: ?world=force ignores the software-renderer and slow-device rules; ?lite is the phone version.

   When it starts: on a computer a moment after the page has settled; on a phone only once the visitor touches or scrolls the page
   (or after 6 seconds), so the first paint and the phone's first seconds are left alone. */

interface WorldInfo { info(): Record<string, unknown> }
declare global { interface Window { __aboutWorld?: WorldInfo } }

const IN_APP = /FBAN|FBAV|Instagram|LinkedInApp|Snapchat|TikTok|musical_ly|Twitter/i;
const KEY = "zk-about-plain";

export default function AboutWorld({ rootRef }: { rootRef: RefObject<HTMLElement | null> }) {
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = rootRef.current, b = btn.current;
    if (!root || !b) return;
    const qs = new URLSearchParams(location.search);
    const mode = qs.get("world");
    const lite = qs.has("lite") || window.matchMedia("(max-width: 768px)").matches || IN_APP.test(navigator.userAgent || "");
    const calmNow = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.hasAttribute("data-calm");
    const wantsPlain = () => { try { return localStorage.getItem(KEY) === "1"; } catch { return false; } };

    let world: { stop(): void; info(): Record<string, unknown> } | null = null;
    let cancelled = false, starting = false;
    const timers: number[] = [];

    const setBtn = (s: "3d" | "plain" | "none") => {
      b.hidden = s === "none";
      b.textContent = s === "3d" ? "Plain version" : "3D version";
      b.setAttribute("aria-label", s === "3d" ? "Switch to the plain version of this page" : "Switch to the 3D version of this page");
    };
    const take = (why?: string) => {
      if (why) console.info("[about3d] the plain page stays:", why);
      const w = world; world = null;
      root.removeAttribute("data-world");
      delete window.__aboutWorld;
      try { w?.stop(); } catch { /* it is going away anyway */ }
    };

    const begin = async (force = false) => {
      if (cancelled || world || starting) return;
      if (mode === "off" || calmNow()) { setBtn("none"); return; }
      if (!force && wantsPlain() && mode !== "force") { setBtn("plain"); return; }
      starting = true;
      try {
        const { startWorld } = await import("./world");
        if (cancelled) return;
        const w = await startWorld({
          root, lite, force: mode === "force",
          onFail: (why) => { take(why); setBtn(why === "too-slow" || why === "context-lost" ? "plain" : "none"); },
        });
        if (cancelled) { w?.stop(); return; }
        if (!w) return;
        world = w;
        root.dataset.world = "on";
        window.__aboutWorld = { info: () => w.info() };
        setBtn("3d");
      } catch (e) {
        console.warn("[about3d] could not start", e);
        take();
        setBtn("none");
      } finally {
        starting = false;
      }
    };

    b.onclick = () => {
      if (world) {
        try { localStorage.setItem(KEY, "1"); } catch { /* it just is not remembered */ }
        take();
        setBtn("plain");
        window.scrollBy(0, 0);
      } else {
        try { localStorage.removeItem(KEY); } catch { /* ignore */ }
        void begin(true);
      }
    };

    // the site's own "calm" switch (Aa button) takes the world away and gives it back
    const mo = new MutationObserver(() => {
      if (calmNow()) { take(); setBtn("none"); } else if (!world) void begin();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-calm"] });

    // when to start
    const events = ["pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;
    const onFirst = () => { events.forEach((e) => window.removeEventListener(e, onFirst)); void begin(); };
    if (mode === "force") {
      void begin();
    } else if (lite) {
      events.forEach((e) => window.addEventListener(e, onFirst, { passive: true }));
      timers.push(window.setTimeout(onFirst, 6000));
    } else {
      const go = () => void begin();
      const after = () => { if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(go, { timeout: 2500 }); else timers.push(window.setTimeout(go, 800)); };
      if (document.readyState === "complete") timers.push(window.setTimeout(after, 350));
      else window.addEventListener("load", () => timers.push(window.setTimeout(after, 350)), { once: true });
    }

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
      events.forEach((e) => window.removeEventListener(e, onFirst));
      mo.disconnect();
      b.onclick = null;
      take();
    };
  }, [rootRef]);

  return <button ref={btn} type="button" className="aw-plain" hidden>Plain version</button>;
}
