"use client";

import { memo, useEffect, useState, type ComponentType } from "react";
import { flushSync } from "react-dom";
import LoaderCleanup from "@/components/LoaderCleanup";
import Guard from "@/components/Guard";
import type {} from "@/lib/extrasGate"; // the shape of window.__zkx

/* The extras. None of them is needed to read a page, so they are not downloaded or started while the page is still
   loading (that is what made the phone busy for the first seconds). They come in, once, as soon as the visitor does
   something (a key, a click or tap, a mouse move: see lib/extrasGate.ts) or a little after the page has settled, and then
   they are exactly as before. They arrive a little at a time (see SLICE_MS below), and only when the last one is in is
   whatever the visitor pressed in the meantime handed over to them (lib/extrasGate.ts).

   Every extra sits in its own Guard: if one cannot load or throws on some phone, only that one is left out and the
   page itself carries on (see components/Guard.tsx). */
type Extra = readonly [name: string, load: () => Promise<{ default: ComponentType }>];
const EXTRAS: readonly Extra[] = [
  // The living full stop that follows the pointer
  ["Cursor", () => import("@/components/CustomCursor")],
  // A secret command line (` key, or long-press the face on a phone)
  ["Terminal", () => import("@/components/Terminal")],
  // Shift+X: the page redrawn as a blueprint
  ["XRay", () => import("@/components/XRay")],
  // Talk to the avatar out loud (`talk` in the terminal, or Shift+V)
  ["Voice", () => import("@/components/Voice")],
  // The avatar copies your head through the camera (`camera` in the terminal, or Shift+C). The face tracker itself is
  // only downloaded when someone turns it on.
  ["LookBack", () => import("@/components/LookBack")],
  // The note that appears when a visitor finds a hidden thing (lib/secrets.ts)
  ["SecretToast", () => import("@/components/SecretToast")],
  // Dark paper lit by a lamp that follows the pointer (`lamp` in the terminal, or hold the theme button)
  ["Lamp", () => import("@/components/Lamp")],
  // A one minute walk around the site (`tour` in the terminal, or ask the avatar for a tour)
  ["Tour", () => import("@/components/Tour")],
  // Tiny made-up sounds, off until asked (`sound` in the terminal)
  ["Sound", () => import("@/components/Sound")],
  // `print` in the terminal: the resume as a till receipt
  ["Receipt", () => import("@/components/Receipt")],
  // A small ink bug wanders across seven of the pages; squash it
  ["BugHunt", () => import("@/components/BugHunt")],
  // A paper plane flies off when the project brief is sent
  ["PaperPlane", () => import("@/components/PaperPlane")],
  // The "Aa" button: bigger text, easy-read font, contrast, calm mode, read the page aloud
  ["Access", () => import("@/components/Access")],
  // Ctrl+K (or /): search the whole site from the keyboard
  ["Palette", () => import("@/components/Palette")],
  // Hold D and move the mouse: the full stop draws in ink, and the ink fades
  ["Doodle", () => import("@/components/Doodle")],
  // "Get drawn": the five cursors draw the visitor's portrait in ink. Only a tiny listener is loaded up front; the sheet and the
  // face tracker come the first time someone asks (terminal `portrait`, Ctrl+K, or /?portrait).
  ["Portrait", () => import("@/components/portrait/PortraitLoader")],
  // A paper curtain with the next page's name on it covers each page change (not with Reduce Motion)
  ["Transition", () => import("@/components/Transition")],
  // The installable, offline version of the site: registers the service worker, offers "install as an app",
  // and shows an offline bar. Does nothing in development.
  ["Pwa", () => import("@/components/PwaProvider")],
];

// A phone has little to spare while the page loads, a computer has plenty: it only waits a moment (the cursor is what it
// would miss). Both then still wait for a quiet moment.
const SETTLE_PHONE_MS = 2500;
const SETTLE_DESKTOP_MS = 300;

/* They are brought in a little at a time, so that the page is never frozen for one long stretch (a long stretch is what makes a
   phone feel stuck, and what a speed test counts against the page). Asking for the code, and putting the extras on the page,
   are both cut up like this: none of our tasks runs for more than about SLICE_MS before it hands the thread back. A hand-back
   is a macrotask on a message channel: no timer delay, and the browser can paint and answer a tap between two of them. */
const SLICE_MS = 6;
// While the extras come in, what the visitor pressed is kept back for them (lib/extrasGate.ts). If no further extra has arrived for
// this long (a download that stalls), the ones that are there are given it, rather than keeping a key waiting for something that
// may never come.
const STALL_MS = 3000;
const nextTask = () => new Promise<void>((resolve) => {
  const c = new MessageChannel();
  c.port1.onmessage = () => { c.port1.close(); resolve(); };
  c.port2.postMessage(0);
});

type Loaded = { name: string; Comp: ComponentType };

// Memoised so that the ones already on the page are not drawn again each time a few more arrive.
const Slot = memo(function Slot({ name, Comp }: Loaded) {
  return <Guard name={name}><Comp /></Guard>;
});

function Extras() {
  const [loaded, setLoaded] = useState<Loaded[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let dead = false;
    let started = false;
    let timer = 0;
    let stall = 0;
    const gate = window.__zkx;

    const bringIn = async () => {
      // 1. ask for the code of every extra (each is its own small file; they download side by side)
      const asked: Promise<Loaded | null>[] = [];
      let spent = 0;
      for (let i = 0; i < EXTRAS.length; i++) {
        const t = performance.now();
        const [name, load] = EXTRAS[i];
        asked.push(load().then((m): Loaded | null => ({ name, Comp: m.default }), () => null));
        spent += performance.now() - t;
        if (spent > SLICE_MS) { await nextTask(); if (dead) return; spent = 0; }
      }
      // 2. put them on the page, one at a time as each arrives. Only when the last one is in does everything the visitor did in
      //    the meantime get handed over (the effect on "ready", below), so every extra hears it.
      const mounted: Loaded[] = [];
      spent = 0;
      for (let i = 0; i < asked.length; i++) {
        const one = await asked[i];
        if (dead) return;
        const last = i === asked.length - 1;
        if (one) mounted.push(one);
        else if (!last) continue; // one that could not load is simply left out
        const t = performance.now();
        flushSync(() => { setLoaded(mounted.slice()); if (last) setReady(true); });
        // From here on an extra is listening: whatever the visitor presses is kept back and handed over once, to all of them
        // (lib/extrasGate.ts), not heard now by the ones already here and again later.
        if (gate) gate.live = 1;
        window.clearTimeout(stall);
        if (!last) stall = window.setTimeout(() => window.__zkx?.flush(), STALL_MS);
        spent += performance.now() - t;
        if (!last && spent > SLICE_MS) { await nextTask(); if (dead) return; spent = 0; }
      }
    };

    const start = () => {
      if (started) return;
      started = true;
      window.clearTimeout(timer);
      void bringIn();
    };

    // the visitor did something (before this code was ready, or any time from now on)
    if (gate) { if (gate.hit) start(); else gate.cb = start; } else start();

    // otherwise: when the page has settled, at a quiet moment
    const settle = () => {
      const wait = window.matchMedia("(pointer: fine)").matches ? SETTLE_DESKTOP_MS : SETTLE_PHONE_MS;
      timer = window.setTimeout(() => {
        if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(start, { timeout: 2000 });
        else start();
      }, wait);
    };
    if (document.readyState === "complete") settle(); else window.addEventListener("load", settle, { once: true });

    return () => {
      dead = true;
      window.clearTimeout(timer);
      window.clearTimeout(stall);
      window.removeEventListener("load", settle);
      if (gate && gate.cb === start) gate.cb = null;
    };
  }, []);

  // The extras have now mounted and are listening (a child's effect runs before its parent's): hand over what the visitor
  // did while they were on their way.
  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => window.__zkx?.flush(), 0);
    return () => window.clearTimeout(t);
  }, [ready]);

  // Only the home page shows the 3D head, and it asks for the file itself (components/HomeScreen.tsx). On any other page the file is
  // fetched here instead, quietly and last, so that a click on "home" later finds it already on the phone. Not on Save-Data
  // or a very slow connection, and not in a hidden tab.
  useEffect(() => {
    if (!ready || window.location.pathname === "/") return;
    const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ""))) return;
    const warm = () => {
      if (document.hidden) return;
      void fetch("/Avatar.glb", { priority: "low" } as RequestInit).then((r) => r.arrayBuffer()).catch(() => { /* it is only a head start */ });
    };
    const t = typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(warm, { timeout: 5000 }) : window.setTimeout(warm, 3000);
    return () => { if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(t); else window.clearTimeout(t); };
  }, [ready]);

  return (
    <>
      {loaded.map(({ name, Comp }) => (
        <Slot key={name} name={name} Comp={Comp} />
      ))}
    </>
  );
}

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LoaderCleanup />
      <Extras />
      {children}
    </>
  );
}
