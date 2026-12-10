/* Packs what the Blender side made (scripts/blender/boutique, see build_web.ps1) into the files the boutique page loads.

     node scripts/pack-boutique.mjs [--export web_export] [--bottles web_bottles] [--tex web_tex] [--probe web_probe.hdr]

   Reads  scripts/blender/boutique/renders/<those names>
   Writes public/labs/boutique/<name>.<hash>.<ext>   (the files are named after their content, so they can be cached for a year)
          public/labs/boutique-manifest.json         (the one file that says which is which; small tables are inside it)

   Rules: pictures that hold light (the planes) are lossless WebP because their values are data, not colour; the colour pictures are WebP q88;
   the geometry is gzip (the page unzips it with DecompressionStream). Nothing is downloaded: sharp comes with Next.js. */

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const renders = join(root, "scripts", "blender", "boutique", "renders");
const outDir = join(root, "public", "labs", "boutique");
const manifestPath = join(root, "public", "labs", "boutique-manifest.json");

const arg = (name, dflt) => {
  const i = process.argv.indexOf("--" + name);
  return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : dflt;
};
const EXPORT = join(renders, arg("export", "web_export"));
const BOTTLES = join(renders, arg("bottles", "web_bottles"));
const TEX = join(renders, arg("tex", "web_tex"));
const PROBE = join(renders, arg("probe", "web_probe.hdr"));

const need = (p) => { if (!existsSync(p)) { console.error("pack-boutique: missing " + p); process.exit(1); } return p; };
const json = (p) => JSON.parse(readFileSync(need(p), "utf8"));
const hash = (buf) => createHash("sha1").update(buf).digest("hex").slice(0, 10);

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
let total = 0;
const put = (name, ext, buf) => {
  const file = `${name}.${hash(buf)}.${ext}`;
  writeFileSync(join(outDir, file), buf);
  total += buf.length;
  console.log(`  ${file.padEnd(40)} ${(buf.length / 1024).toFixed(0).padStart(6)} KB`);
  return "/labs/boutique/" + file;
};
const gz = (buf) => gzipSync(buf, { level: 9 });

const manifest = { version: 1, built: new Date().toISOString().slice(0, 10) };

// ---- the room and furniture
console.log("static");
const st = json(join(EXPORT, "static.json"));
manifest.lmMax = st.lmMax;
manifest.static = { chunks: st.chunks, bin: put("static", "bin.gz", gz(readFileSync(need(join(EXPORT, "static.bin"))))) };

// ---- the light of the six big surfaces
console.log("planes");
const pl = json(join(EXPORT, "planes.json"));
manifest.planes = {};
for (const [name, p] of Object.entries(pl.planes)) {
  const raw = readFileSync(need(join(EXPORT, `plane_${name}.u8`)));
  if (raw.length !== p.w * p.h * 3) { console.error(`pack-boutique: plane_${name}.u8 has ${raw.length} bytes, expected ${p.w * p.h * 3}`); process.exit(1); }
  const webp = await sharp(raw, { raw: { width: p.w, height: p.h, channels: 3 } }).webp({ lossless: true, effort: 6 }).toBuffer();
  manifest.planes[name] = { ...p, url: put("plane_" + name, "webp", webp) };
}

// ---- colour pictures
console.log("textures");
manifest.tex = {};
const tex = json(join(TEX, "textures.json"));
manifest.texInfo = tex;
for (const [name, q] of [["floor", 90], ["walnut", 88], ["nero", 88], ["champagne", 88]]) {
  const webp = await sharp(readFileSync(need(join(TEX, name + ".png")))).removeAlpha().webp({ quality: q, effort: 6 }).toBuffer();
  manifest.tex[name] = put("tex_" + name, "webp", webp);
}

// ---- the reflection picture
console.log("probe");
manifest.probe = put("probe", "hdr", readFileSync(need(PROBE)));

// ---- bottles in the shop (placements) and the two shelf versions
console.log("layout + bottles");
manifest.layout = json(join(EXPORT, "layout.json"));
manifest.bottles = { near: null, far: null, detail: {} };
for (const tag of ["near", "far"]) {
  const meta = json(join(BOTTLES, `bottles_${tag}.json`));
  manifest.bottles[tag] = { ...meta, bin: put("bottles_" + tag, "bin.gz", gz(readFileSync(need(join(BOTTLES, `bottles_${tag}.bin`))))) };
}
for (const f of readdirSync(BOTTLES).filter((n) => /^bottle_B\d\d\.json$/.test(n)).sort()) {
  const key = f.slice(7, 10);
  const meta = json(join(BOTTLES, f));
  manifest.bottles.detail[key] = { ...meta, bin: put("detail_" + key, "bin.gz", gz(readFileSync(need(join(BOTTLES, `bottle_${key}.bin`))))) };
}

writeFileSync(manifestPath, JSON.stringify(manifest));
console.log(`\npack-boutique: ${(total / 1e6).toFixed(2)} MB of files + manifest ${(statSync(manifestPath).size / 1024).toFixed(0)} KB -> ${outDir}`);
