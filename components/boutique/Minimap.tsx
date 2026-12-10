"use client";

import { useEffect, useRef } from "react";
import { FURNITURE, POSTS, TABLE } from "./engine/layout";

/* A small plan of the shop in the corner: the walls, the furniture, and an arrow where you stand. North (the back wall) is up. */

const X0 = -6, X1 = 6, Z0 = -13;       // metres shown: 12 across, and as far down as the picture goes (190px at 8.7px a metre is 22 m, to z = 9: the plaza where you start, the shop, the back wall)
const W = 104, H = 190;

export default function Minimap({ pose }: { pose: () => { x: number; z: number; yaw: number } }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr;
    const g = cv.getContext("2d");
    if (!g) return;
    const s = (W * dpr) / (X1 - X0);
    const px = (x: number) => (x - X0) * s, pz = (z: number) => (z - Z0) * s;
    let raf = 0, last = "";

    const draw = () => {
      const p = pose();
      const key = `${p.x.toFixed(2)},${p.z.toFixed(2)},${p.yaw.toFixed(2)}`;
      if (key !== last) {
        last = key;
        g.clearRect(0, 0, cv.width, cv.height);
        // the shop and the plaza
        g.fillStyle = "rgba(244,236,218,0.07)"; g.fillRect(px(-11), pz(0.4), px(11) - px(-11), pz(14) - pz(0.4));
        g.fillStyle = "rgba(217,181,107,0.10)"; g.fillRect(px(-5), pz(-12.5), px(5) - px(-5), pz(0) - pz(-12.5));
        g.strokeStyle = "rgba(217,181,107,0.75)"; g.lineWidth = 1.5 * dpr;
        g.beginPath();
        g.moveTo(px(-1.2), pz(0)); g.lineTo(px(-5), pz(0)); g.lineTo(px(-5), pz(-12.5)); g.lineTo(px(5), pz(-12.5)); g.lineTo(px(5), pz(0)); g.lineTo(px(1.2), pz(0));
        g.stroke();
        g.strokeStyle = "rgba(244,236,218,0.55)"; g.beginPath(); g.moveTo(px(-1.2), pz(0)); g.lineTo(px(1.2), pz(0)); g.stroke();
        // furniture
        g.fillStyle = "rgba(217,181,107,0.45)";
        for (const b of FURNITURE) g.fillRect(px(b.x0), pz(b.z0), px(b.x1) - px(b.x0), pz(b.z1) - pz(b.z0));
        g.fillStyle = "rgba(217,181,107,0.3)";
        for (const c of POSTS) { if (c.z > 0) continue; g.beginPath(); g.arc(px(c.x), pz(c.z), c.r * s, 0, Math.PI * 2); g.fill(); }
        g.beginPath(); g.arc(px(TABLE.x), pz(TABLE.z), 1.08 * s, 0, Math.PI * 2); g.fillStyle = "rgba(244,236,218,0.16)"; g.fill();
        // you
        g.save(); g.translate(px(p.x), pz(p.z)); g.rotate(-p.yaw);
        g.fillStyle = "#f2d89c"; g.strokeStyle = "#1a1109"; g.lineWidth = 1.2 * dpr;
        g.beginPath(); g.moveTo(0, -7 * dpr); g.lineTo(5 * dpr, 6 * dpr); g.lineTo(0, 3 * dpr); g.lineTo(-5 * dpr, 6 * dpr); g.closePath(); g.fill(); g.stroke();
        g.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [pose]);

  return <div className="bq-map" aria-hidden="true"><canvas ref={ref} style={{ width: W, height: H, pointerEvents: "none" }} /></div>;
}
