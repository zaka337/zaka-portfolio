/* Checks the perfume boutique (/labs/boutique) without a browser. Run it before pushing a change to the boutique:

     node --experimental-strip-types scripts/check-boutique.mjs

   It looks at four things:
     1. the packed files: every file the manifest names exists, its name still carries the hash of its content, and the total stays small;
     2. the catalogue (lib/boutique-data.ts): ten bottles, each with its own name, three sizes, notes, and a detail model in the manifest;
     3. the rules of the page: it stays out of search and the sitemap, it says it is a demo, and the checkout has nothing to type into;
     4. the sources: plain ASCII (a raw non-ASCII character in JSX text crashes the Turbopack build here, see the notes in docs/BOUTIQUE.md).
   Exits 1 and says what is wrong if any of it fails. */

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { BRAND, DEMO_LINE, FAMILIES, PRODUCTS } from "../lib/boutique-data.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
let problems = 0;
const bad = (msg) => { problems++; console.error("  PROBLEM: " + msg); };
const ok = (msg) => console.log("  ok: " + msg);

/* ── 1. the packed files ───────────────────────────────────────────────── */
console.log("Packed files");
const manifestPath = join(root, "public", "labs", "boutique-manifest.json");
if (!existsSync(manifestPath)) { bad("public/labs/boutique-manifest.json is missing (run node scripts/pack-boutique.mjs)"); }
else {
  const m = JSON.parse(readFileSync(manifestPath, "utf8"));
  const urls = [];
  const walk = (v) => { if (typeof v === "string" && v.startsWith("/labs/boutique/")) urls.push(v); else if (v && typeof v === "object") Object.values(v).forEach(walk); };
  walk(m);
  let bytes = 0;
  for (const u of new Set(urls)) {
    const file = join(root, "public", u);
    if (!existsSync(file)) { bad(`${u}: named in the manifest but not on disk`); continue; }
    const buf = readFileSync(file);
    bytes += buf.length;
    const want = /\.([0-9a-f]{10})\.[a-z.]+$/.exec(u)?.[1];
    const have = createHash("sha1").update(buf).digest("hex").slice(0, 10);
    if (!want) bad(`${u}: the name has no content hash (the files are cached for a year, so they need one)`);
    else if (want !== have) bad(`${u}: the name says ${want} but the content hashes to ${have}`);
  }
  const onDisk = readdirSync(join(root, "public", "labs", "boutique"));
  for (const f of onDisk) if (!urls.includes("/labs/boutique/" + f)) bad(`public/labs/boutique/${f}: on disk but not in the manifest (a leftover from an older pack)`);
  const mb = bytes / 1e6;
  if (mb > 8) bad(`the packed files are ${mb.toFixed(1)} MB (8 MB at most)`); else ok(`${new Set(urls).size} files, ${mb.toFixed(2)} MB, names match their content`);
  const manKb = statSync(manifestPath).size / 1024;
  if (manKb > 200) bad(`the manifest is ${manKb.toFixed(0)} KB (200 KB at most: every visit downloads it first)`); else ok(`manifest ${manKb.toFixed(0)} KB`);

  /* ── 2. the catalogue ─────────────────────────────────────────────────── */
  console.log("\nCatalogue");
  if (PRODUCTS.length !== 10) bad(`${PRODUCTS.length} fragrances, the brief is ten`); else ok("ten fragrances");
  const names = new Set(), keys = new Set();
  const famIds = new Set(FAMILIES.map((f) => f.id));
  for (const p of PRODUCTS) {
    if (names.has(p.name.toLowerCase())) bad(`${p.key}: the name ${p.name} is used twice`);
    names.add(p.name.toLowerCase()); keys.add(p.key);
    if (!famIds.has(p.family)) bad(`${p.key}: unknown family ${p.family}`);
    if (p.sizes.length < 1 || p.sizes.some((s) => !(s.ml > 0) || !(s.price > 0))) bad(`${p.key}: a size or price is not a positive number`);
    for (const part of ["top", "heart", "base"]) if (!p.notes[part]?.length) bad(`${p.key}: no ${part} notes`);
    if (!m.bottles?.detail?.[p.key]) bad(`${p.key}: no detail model in the manifest (the close-up cannot open it)`);
  }
  for (const k of Object.keys(m.bottles?.detail ?? {})) if (!keys.has(k)) bad(`${k}: a detail model with no fragrance in lib/boutique-data.ts`);
  // Invented names only. This list is a tripwire for a careless edit (a real house or a famous product name); it is not a clearance search.
  const REAL = ["chanel", "gucci", "creed", "tom ford", "yves saint", "armani", "versace", "guerlain", "hermes", "jo malone", "byredo", "le labo", "margiela", "lancome", "rabanne", "givenchy", "bleu de", "sauvage", "aventus", "coco", "j'adore", "miss dior", "eau sauvage", "opium", "obsession", "acqua di", "black orchid", "baccarat", "oud wood", "santal 33"];
  for (const p of PRODUCTS) for (const r of REAL) if ((p.name + " " + p.line).toLowerCase().includes(r)) bad(`${p.key}: "${p.name}" contains "${r}", which looks like a real house or product`);
  ok("names are unique and none looks like a real product");
}

/* ── 3. the rules of the page ──────────────────────────────────────────── */
console.log("\nRules of the page");
const page = read("app/labs/boutique/page.tsx");
if (!/index:\s*false/.test(page)) bad("the page is no longer noindex");
else ok("noindex");
if (read("app/sitemap.ts").includes("/labs")) bad("app/sitemap.ts lists a lab");
else ok("not in the sitemap");
if (!DEMO_LINE.toLowerCase().includes("nothing is for sale")) bad("DEMO_LINE no longer says that nothing is for sale");
const lab = read("components/boutique/BoutiqueLab.tsx"), panels = read("components/boutique/panels.tsx");
if (!/Demo boutique\. Nothing is for sale\./.test(lab)) bad("the always-visible demo tag is gone from the HUD (BoutiqueLab.tsx)");
else ok("the HUD always says it is a demo");
if (!/DEMO/.test(panels) || !/Place demo order/.test(panels)) bad("the bag or checkout no longer says it is a demo");
else ok("the bag and checkout are labelled DEMO");
// the checkout asks for nothing: no field of any kind may exist in the panels, and no word of a payment form
if (/<input|<textarea|<select|autoComplete|autocomplete/i.test(panels)) bad("panels.tsx has a form field; the checkout must have nothing to type into");
else if (/card number|cvv|cvc|expiry|billing|iban|postcode|zip code|street/i.test(panels)) bad("panels.tsx mentions payment or address details");
else ok("the checkout has nothing to type into");
if (/fetch\(|XMLHttpRequest|sendBeacon|navigator\.send/.test(read("components/boutique/useBag.ts") + panels)) bad("the bag or the panels send something over the network; the bag must stay in this tab");
else ok("the bag never leaves the tab");
if (!/smell/i.test(panels + read("lib/boutique-data.ts"))) bad("the page no longer says that a website cannot let you smell");
else ok(`says it cannot let you smell (${BRAND})`);

/* ── 4. the sources are plain ASCII ───────────────────────────────────── */
console.log("\nSources");
const files = [];
const walk = (dir) => { for (const e of readdirSync(join(root, dir), { withFileTypes: true })) { const p = dir + "/" + e.name; if (e.isDirectory()) walk(p); else if (/\.(tsx?|css)$/.test(e.name)) files.push(p); } };
walk("components/boutique"); walk("app/labs/boutique"); files.push("lib/boutique-data.ts");
let nonAscii = 0;
for (const f of files) {
  read(f).split(/\r?\n/).forEach((line, i) => { if (/[^\x00-\x7f]/.test(line)) { nonAscii++; bad(`${f}:${i + 1}: a character outside ASCII (use an escape or a JS expression: ${line.trim().slice(0, 60)})`); } });
}
if (!nonAscii) ok(`${files.length} source files, all plain ASCII (${relative(root, join(root, "components/boutique"))} and the page)`);

console.log(problems ? `\n${problems} problem(s).` : "\nAll checks passed.");
process.exit(problems ? 1 : 0);
