import * as THREE from "three";
import { BRAND_CAPS } from "@/lib/boutique-data";

/* Lettering. The Blender scene has real brass letters, but they use a font that cannot be shipped with a web page, so the page draws its own
   lettering on a canvas (the best serif the visitor's system has) and lays it on a flat plane. Nothing is downloaded. */

const SERIF = '"Didot", "Bodoni MT", "Playfair Display", "Hoefler Text", "Baskerville", "Times New Roman", Georgia, serif';

export interface TextOpts {
  width: number;                // metres
  height: number;               // metres
  px?: number;                  // canvas pixels per metre
  size: number;                 // cap height of the lettering, metres
  tracking?: number;            // extra space between letters, in em
  color?: string;
  edge?: string;                // a darker line round the letters (helps them read on a glowing panel)
  glow?: string;
  strength?: number;            // brightness multiplier (above 1 glows after tone mapping)
  weight?: number | string;
  family?: string;
}

export function drawText(text: string, o: TextOpts): THREE.CanvasTexture {
  const ppm = o.px ?? 512;
  const cv = document.createElement("canvas");
  cv.width = Math.max(64, Math.round(o.width * ppm));
  cv.height = Math.max(32, Math.round(o.height * ppm));
  const g = cv.getContext("2d")!;
  let fontPx = o.size * ppm / 0.7;                        // cap height is about 0.7 of the font size
  const family = o.family ?? SERIF;
  g.textBaseline = "alphabetic";
  const measure = (px: number) => {
    g.font = `${o.weight ?? 500} ${px}px ${family}`;
    const track = (o.tracking ?? 0.2) * px;
    const widths = [...text].map((c) => g.measureText(c).width);
    return { track, widths, total: widths.reduce((a, b) => a + b, 0) + track * (widths.length - 1) };
  };
  let m = measure(fontPx);
  // The letters must fit the sign (a different system font is wider or narrower than the one this was designed with): shrink them if they do not.
  const room = cv.width * 0.96;
  if (m.total > room) { fontPx *= room / m.total; m = measure(fontPx); }
  const chars = [...text], { track, widths, total } = m;
  let x = (cv.width - total) / 2;
  const y = cv.height / 2 + (fontPx * 0.7) / 2;
  if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = fontPx * 0.18; }
  g.fillStyle = o.color ?? "#f3d493";
  for (let i = 0; i < chars.length; i++) {
    if (o.edge) { g.lineWidth = fontPx * 0.035; g.strokeStyle = o.edge; g.strokeText(chars[i], x, y); }
    g.fillText(chars[i], x, y);
    x += widths[i] + track;
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

/** A flat sign. It faces +z (rotate it to face elsewhere). */
export function textPlane(text: string, o: TextOpts): THREE.Mesh {
  const tex = drawText(text, o);
  const s = o.strength ?? 1;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, color: new THREE.Color(s, s, s), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(o.width, o.height), mat);
  m.renderOrder = 2;
  return m;
}

/** The screen of the fragrance discovery station. Blender made it a plain glowing panel, so the page lays this picture over it (0.5 x 0.32 m, faces +z). */
export function stationScreen(): THREE.Mesh {
  const W = 1000, Ht = 640;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = Ht;
  const g = cv.getContext("2d")!;
  const bg = g.createLinearGradient(0, 0, 0, Ht);
  bg.addColorStop(0, "#15100b"); bg.addColorStop(1, "#0a0806");
  g.fillStyle = bg; g.fillRect(0, 0, W, Ht);
  const glow = g.createRadialGradient(W / 2, Ht * 0.42, 20, W / 2, Ht * 0.42, W * 0.62);
  glow.addColorStop(0, "rgba(214,170,96,0.20)"); glow.addColorStop(1, "rgba(214,170,96,0)");
  g.fillStyle = glow; g.fillRect(0, 0, W, Ht);
  // a thin gold frame with small corner marks
  g.strokeStyle = "rgba(214,176,106,0.75)"; g.lineWidth = 3; g.strokeRect(26, 26, W - 52, Ht - 52);
  g.strokeStyle = "rgba(214,176,106,0.35)"; g.lineWidth = 1.5; g.strokeRect(40, 40, W - 80, Ht - 80);
  g.textAlign = "left"; g.textBaseline = "alphabetic";
  const spaced = (text: string, cx: number, y: number, px: number, track: number, color: string, weight = 500, italic = false) => {
    g.font = `${italic ? "italic " : ""}${weight} ${px}px ${SERIF}`;
    const w = [...text].map((c) => g.measureText(c).width), total = w.reduce((a, b) => a + b, 0) + track * px * (w.length - 1);
    let x = cx - total / 2;
    g.fillStyle = color;
    [...text].forEach((c, i) => { g.fillText(c, x, y); x += w[i] + track * px; });
  };
  spaced(BRAND_CAPS, W / 2, 112, 30, 0.5, "#d8b676", 600);
  g.fillStyle = "rgba(214,176,106,0.5)"; g.fillRect(W / 2 - 60, 134, 120, 2);
  spaced("Find your scent", W / 2, 250, 92, 0.02, "#f6e6c4", 500, true);
  spaced("Choose what you like. The best three appear.", W / 2, 306, 28, 0.04, "#bfa57a", 500);
  // the five families, as dots in a row
  const fam: Array<[string, string]> = [["FRESH", "#9bd5d1"], ["FLORAL", "#e8a6bb"], ["WOODY", "#b0814f"], ["AMBER", "#e0a63c"], ["GREEN", "#74b074"]];
  const gap = 168, x0 = W / 2 - gap * 2;
  fam.forEach(([name, col], i) => {
    const x = x0 + gap * i;
    const r = g.createRadialGradient(x - 8, 392, 4, x, 400, 34);
    r.addColorStop(0, "#ffffff"); r.addColorStop(0.25, col); r.addColorStop(1, "rgba(0,0,0,0.55)");
    g.fillStyle = r; g.beginPath(); g.arc(x, 400, 32, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "rgba(246,230,196,0.55)"; g.lineWidth = 2; g.beginPath(); g.arc(x, 400, 38, 0, Math.PI * 2); g.stroke();
    spaced(name, x, 478, 22, 0.28, "#e9d6ac", 500);
  });
  // the hint, with a small key
  g.strokeStyle = "rgba(246,230,196,0.7)"; g.lineWidth = 2.5; g.strokeRect(W / 2 - 150, 524, 40, 40);
  spaced("E", W / 2 - 130, 554, 26, 0, "#f6e6c4", 600);
  g.textAlign = "left"; spaced("to begin", W / 2 + 6, 553, 28, 0.08, "#cdb88f", 500);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const mat = new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.5, 1.5, 1.5), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  return new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.32), mat);
}

/** A label for a bottle (the paper label of the close-up viewer), drawn the same way. */
export function labelTexture(brand: string, no: string, name: string, ink: string, paper: string): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = 512; cv.height = 384;
  const g = cv.getContext("2d")!;
  g.fillStyle = paper; g.fillRect(0, 0, cv.width, cv.height);
  g.strokeStyle = ink; g.globalAlpha = 0.55; g.lineWidth = 3; g.strokeRect(14, 14, cv.width - 28, cv.height - 28); g.globalAlpha = 1;
  g.fillStyle = ink; g.textAlign = "center";
  g.font = `600 44px ${SERIF}`;
  let x = cv.width / 2 - (brand.length * 40) / 2;
  for (const c of brand) { g.fillText(c, x + 20, 128); x += 40; }
  g.font = `500 26px ${SERIF}`; g.globalAlpha = 0.8;
  g.fillText("MAISON DE PARFUM", cv.width / 2, 170);
  g.globalAlpha = 1;
  g.fillRect(cv.width / 2 - 36, 196, 72, 2);
  g.font = `italic 500 40px ${SERIF}`;
  g.fillText(name, cv.width / 2, 260);
  g.font = `500 28px ${SERIF}`; g.globalAlpha = 0.8;
  g.fillText(no, cv.width / 2, 330);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
