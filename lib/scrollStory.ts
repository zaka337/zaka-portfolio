import React, { useEffect } from "react";

/* Globals lock html/body for the 3D home page. Scroll-story pages need the
   viewport itself to scroll (body overflow visible), otherwise position:sticky
   pins against a non-scrolling body. */
export function useScrollUnlock() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prev = { hy: html.style.overflowY, bo: body.style.overflow, bh: body.style.height };
    html.style.overflowY = "auto";
    body.style.overflow = "visible";
    body.style.height = "auto";
    return () => {
      html.style.overflowY = prev.hy;
      body.style.overflow = prev.bo;
      body.style.height = prev.bh;
    };
  }, []);
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/* An element that reads --p and says so with data-pv. lo and hi are the slice of the chapter that belongs to it (a beat or
   panel carries --i and --n, its place and the count): its --q is 0 while the progress is at or below lo and 1 at or above hi.
   side is where the progress was at its last write: -1 below the slice, 0 inside it, 1 above it, UNSET not written yet. */
interface Marked { el: HTMLElement; lo: number; hi: number; side: number }
const UNSET = 2;
const NO_MARKS: Marked[] = [];

/* Writes --p (0..1 progress through each [data-chapter]) and --pg (whole page,
   on [data-pg] elements only) as CSS variables; all motion is then pure CSS.
   --p is eased toward the real scroll position every frame, so wheel notches and
   touch flings glide instead of stepping. Requires useScrollUnlock (window scrolls).
   root[data-tone] flips light/dark under the fixed nav: chapters declare
   data-tone="dark", or data-dark-from="0.6" (dark once their progress passes it).

   Where --p is written: on the chapter, and every element inside inherits it, so each change
   re-styles every beat of the chapter, visible or not (measured on the 3D About page: 1 to 1.6 ms
   of every frame). An element that reads --p can say so with data-pv. While root has data-world
   (the 3D version of the page, which hides the decoration that only the plain page moves) --p is
   written on those marked elements instead of on the chapter, and a beat or panel is left alone
   while the progress stays outside its slice on the same side as at its last write (its --q is
   0 or 1 either way, so nothing it shows can change). Without data-world, or in a chapter that
   marks nothing, --p goes on the chapter exactly as it always did. So in the 3D version every
   element that is visible and reads --p must carry data-pv, or it reads 0. */
export function useChapterProgress(rootRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const chapters = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]"));
    // --pg inherits, so writing it on the page root makes the browser re-style every
    // element on every frame (measured: ~4-5ms per frame). Write it only on the
    // elements that read it ([data-pg], the progress bar).
    const pgEls = Array.from(root.querySelectorAll<HTMLElement>("[data-pg]"));
    const pgTargets = pgEls.length ? pgEls : [root];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cur = new Map<HTMLElement, number>();
    const written = new Map<HTMLElement, number>();
    // the elements of each chapter that read --p (data-pv), and whether --p goes on them instead of on the chapters
    const marked = new Map<HTMLElement, Marked[]>();
    for (const el of chapters) {
      marked.set(el, Array.from(el.querySelectorAll<HTMLElement>("[data-pv]")).map((m) => {
        const i = parseFloat(m.style.getPropertyValue("--i")), n = parseFloat(m.style.getPropertyValue("--n"));
        const sliced = Number.isFinite(i) && Number.isFinite(n) && n > 0;
        return { el: m, lo: sliced ? i / n : -Infinity, hi: sliced ? (i + 1) / n : Infinity, side: UNSET };
      }));
    }
    let scoped = false;
    // Geometry is measured once (and on resize), never per frame: reading layout
    // right after writing styles would force a synchronous layout every frame.
    const geo = new Map<HTMLElement, { top: number; h: number }>();
    let rootGeo = { top: 0, h: 0 };
    let raf = 0;
    let lastT = 0;
    let activeUntil = 0;
    let lastPg = -1;
    let lastTone = "";

    const measure = () => {
      const sy = window.scrollY;
      for (const el of chapters) {
        const r = el.getBoundingClientRect();
        geo.set(el, { top: r.top + sy, h: r.height });
      }
      const rr = root.getBoundingClientRect();
      rootGeo = { top: rr.top + sy, h: rr.height };
    };

    // the page went to or came back from the 3D version: move --p to the other place, and write everything again
    const syncScope = () => {
      const want = root.hasAttribute("data-world");
      if (want === scoped) return;
      scoped = want;
      written.clear();
      for (const el of chapters) {
        const list = marked.get(el) ?? NO_MARKS;
        if (!list.length) continue;
        if (scoped) el.style.removeProperty("--p");
        for (const m of list) {
          m.side = UNSET;
          if (!scoped) m.el.style.removeProperty("--p");
        }
      }
    };

    const frame = (t: number) => {
      raf = 0;
      syncScope();
      const dt = lastT ? Math.min(64, t - lastT) : 16;
      lastT = t;
      const vh = window.innerHeight;
      const sy = window.scrollY;
      const k = 1 - Math.exp(-dt / 100);
      let moving = false;
      let tone = "light";

      for (const el of chapters) {
        const g = geo.get(el);
        if (!g) continue;
        const span = g.h - vh;
        const target = span > 0 ? clamp01((sy - g.top) / span) : 0;
        const near = g.top < sy + vh * 1.5 && g.top + g.h > sy - vh * 0.5;
        let c = cur.get(el);
        if (c === undefined || reduce || !near) {
          c = target;
        } else {
          c += (target - c) * k;
          if (Math.abs(target - c) < 0.0004) c = target;
          else moving = true;
        }
        cur.set(el, c);

        const v = Math.round(c * 10000) / 10000;
        if (written.get(el) !== v) {
          written.set(el, v);
          const s = String(v);
          const list = scoped ? marked.get(el) ?? NO_MARKS : NO_MARKS;
          if (list.length) {
            for (const m of list) {
              const side = v <= m.lo ? -1 : v >= m.hi ? 1 : 0;
              if (side !== 0 && side === m.side) continue; // --q is 0 (or 1) before and after: nothing it shows can change
              m.side = side;
              m.el.style.setProperty("--p", s);
            }
          } else el.style.setProperty("--p", s);
        }

        if (g.top <= sy + 28 && g.top + g.h > sy + 28) {
          const from = el.dataset.darkFrom;
          if (el.dataset.tone === "dark" || (from !== undefined && target >= parseFloat(from))) tone = "dark";
        }
      }

      if (tone !== lastTone) {
        lastTone = tone;
        root.dataset.tone = tone;
      }

      const total = rootGeo.h - vh;
      const pg = total > 0 ? Math.round(clamp01((sy - rootGeo.top) / total) * 1000) / 1000 : 0;
      if (pg !== lastPg) {
        lastPg = pg;
        const v = String(pg);
        for (const el of pgTargets) el.style.setProperty("--pg", v);
      }

      if (moving || performance.now() < activeUntil) raf = requestAnimationFrame(frame);
      else lastT = 0;
    };

    const wake = () => {
      activeUntil = performance.now() + 160;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const remeasure = () => {
      measure();
      wake();
    };

    measure();
    const ro = new ResizeObserver(remeasure);
    ro.observe(root);
    // the 3D version starting or stopping must move --p at once, not at the next scroll
    const mo = new MutationObserver(wake);
    mo.observe(root, { attributes: true, attributeFilter: ["data-world"] });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", remeasure);
    window.addEventListener("load", remeasure);
    wake();
    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("load", remeasure);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [rootRef]);
}

/** Typed helper for passing CSS custom properties through `style`. */
export const cv = (o: Record<string, string | number>) => o as React.CSSProperties;
