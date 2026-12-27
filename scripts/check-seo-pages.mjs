/* Checks the explainer pages (guides, glossary, service details) for the things that go wrong quietly, before a build:
   titles and descriptions that search results would cut off, a check of the scanner that no guide explains (or two do),
   a link to a page that does not exist, a page that is missing from the sitemap data, the Ctrl+K list, the terminal or
   llms.txt, a price on a page that promises none.

   Run it from the project folder (Node 22 can read the TypeScript content files with this flag):

     node --experimental-strip-types scripts/check-seo-pages.mjs

   It reads files and prints; it changes nothing. Exit code 1 means a problem was found. The rendered pages are tested
   separately on a production build (docs/SEO-PAGES.md). */

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const SITE = "https://zakaullahwaheed.com";
const problems = [];
const bad = (m) => problems.push(m);
const read = (p) => readFileSync(join(root, p), "utf8");

/* ── load the content files ───────────────────────────────────────────── */
async function load(folder) {
  const out = [];
  for (const f of readdirSync(join(root, folder)).filter((x) => x.endsWith(".ts") && x !== "index.ts").sort()) {
    const mod = await import(pathToFileURL(join(root, folder, f)).href);
    out.push({ file: f.replace(/\.ts$/, ""), page: mod.default });
  }
  return out;
}
const guideFiles = await load("lib/kb/guides");
const termFiles = await load("lib/kb/glossary");
const serviceFiles = await load("lib/kb/services");

/* the order of the ladders is the order in each folder's index.ts */
function orderOf(folder, files) {
  const text = read(`${folder}/index.ts`);
  const m = /=\s*\[([^\]]+)\]/.exec(text);
  const names = m[1].split(",").map((x) => x.trim()).filter(Boolean);
  const imports = {};
  for (const im of text.matchAll(/import\s+(\w+)\s+from\s+"\.\/([^"]+)"/g)) imports[im[1]] = im[2];
  return names.map((n) => imports[n]).filter(Boolean);
}
const guideOrder = orderOf("lib/kb/guides", guideFiles);
const termOrder = orderOf("lib/kb/glossary", termFiles);
const serviceOrder = orderOf("lib/kb/services", serviceFiles);

for (const [name, order, files] of [["guides", guideOrder, guideFiles], ["glossary", termOrder, termFiles], ["services", serviceOrder, serviceFiles]]) {
  const have = files.map((f) => f.file).sort().join(",");
  if (order.slice().sort().join(",") !== have) bad(`${name}/index.ts does not list exactly the files in its folder`);
}

/* ── every page: names, lengths, unique ───────────────────────────────── */
const everything = [
  ...guideFiles.map((x) => ({ kind: "guide", path: `/guides/${x.file}`, ...x })),
  ...termFiles.map((x) => ({ kind: "term", path: `/glossary/${x.file}`, ...x })),
  ...serviceFiles.map((x) => ({ kind: "service", path: `/services/${x.file}`, ...x })),
];
const seen = { title: new Map(), description: new Map(), h1: new Map() };
for (const e of everything) {
  const p = e.page;
  if (p.slug !== e.file) bad(`${e.path}: slug "${p.slug}" is not the file name`);
  if (!p.title || p.title.length > 60) bad(`${e.path}: title is ${p.title ? p.title.length : 0} characters (60 at most): ${p.title}`);
  if (!p.description || p.description.length < 70 || p.description.length > 160) bad(`${e.path}: description is ${p.description ? p.description.length : 0} characters (70 to 160)`);
  if (!p.h1) bad(`${e.path}: no h1`);
  if (!p.lead || p.lead.length < 120) bad(`${e.path}: lead is short (${p.lead ? p.lead.length : 0} characters)`);
  if (!Array.isArray(p.faq) || p.faq.length < 2) bad(`${e.path}: needs at least two questions`);
  for (const f of p.faq || []) if (!f.q || !f.a) bad(`${e.path}: an empty question or answer`);
  for (const key of ["title", "description", "h1"]) {
    const v = p[key];
    if (seen[key].has(v)) bad(`${e.path}: same ${key} as ${seen[key].get(v)}`);
    seen[key].set(v, e.path);
  }
  const words = JSON.stringify(p.blocks).split(/\s+/).length;
  e.words = words;
  if (words < 250) bad(`${e.path}: only about ${words} words of body text; a page that thin should be folded into another`);
  if (/\{time\}/.test(JSON.stringify(p)) && e.kind !== "service") bad(`${e.path}: has a {time} token but is not a service page`);
}

/* ── the checks of the scanner: each explained by exactly one guide ────── */
const checkIds = [];
for (const f of readdirSync(join(root, "lib/sitepulse/checks")).filter((x) => /^(accessibility|links|performance|security|seo)\.ts$/.test(x))) {
  for (const m of read(`lib/sitepulse/checks/${f}`).matchAll(/\bid:\s*"([a-z0-9-]+)"/g)) checkIds.push(m[1]);
}
const owner = new Map();
for (const g of guideFiles) for (const id of g.page.checks) {
  if (!checkIds.includes(id)) bad(`${g.file}: names a check that does not exist: ${id}`);
  if (owner.has(id)) bad(`check ${id} is explained by two guides: ${owner.get(id)} and ${g.file}`);
  owner.set(id, g.file);
}
for (const id of checkIds) if (!owner.has(id)) bad(`check ${id} is not explained by any guide`);

// lib/kb/checkGuides.ts (used by the checker's results list) must say the same thing as the guides themselves
const mapText = read("lib/kb/checkGuides.ts");
const mapped = new Map([...mapText.matchAll(/"([a-z0-9-]+)":\s*"([a-z0-9-]+)"/g)].map((m) => [m[1], m[2]]));
for (const [id, slug] of owner) if (mapped.get(id) !== slug) bad(`lib/kb/checkGuides.ts: ${id} should point at ${slug}, not ${mapped.get(id)}`);
for (const id of mapped.keys()) if (!owner.has(id)) bad(`lib/kb/checkGuides.ts: ${id} is not a check of any guide`);

// "36 checks" is written out in words in several places (pages that ship to the browser keep it as a plain number rather
// than import the check list), so a new check that is not counted there would leave the site contradicting itself
const COUNT_FILES = [
  "README.md", "app/tools/site-check/layout.tsx", "components/tools/SiteCheck.tsx", "components/kb/Parts.tsx", "docs/SITECHECK.md", "docs/SEO-PAGES.md",
  "lib/kb/services/website-health-audit.ts", "lib/palette.ts", "lib/tools.ts", "public/llms.txt",
];
for (const f of COUNT_FILES) {
  let found = 0;
  for (const m of read(f).matchAll(/\b(\d+)\s+(?:automatic\s+)?checks\b(?!\s+passed)/gi)) { // "42 of 42 checks passed" counts source checks, not these
    if (Number(m[1]) < 20) continue; // "4 checks" is about something else
    found++;
    if (Number(m[1]) !== checkIds.length) bad(`${f}: says ${m[1]} checks, but the scanner has ${checkIds.length}`);
  }
  if (!found) bad(`${f}: no longer says how many checks there are (if that is on purpose, take the file out of COUNT_FILES in scripts/check-seo-pages.mjs)`);
}

// the weights add up to the number a few guides quote ("5 of the 120 points")
const weights = [];
for (const f of readdirSync(join(root, "lib/sitepulse/checks")).filter((x) => /^(accessibility|links|performance|security|seo)\.ts$/.test(x))) {
  for (const m of read(`lib/sitepulse/checks/${f}`).matchAll(/\bweight:\s*(\d+)/g)) weights.push(Number(m[1]));
}
const totalWeight = weights.reduce((a, b) => a + b, 0);
if (weights.length !== checkIds.length) bad(`found ${weights.length} weights for ${checkIds.length} checks in lib/sitepulse/checks, so the total of the points cannot be checked`);
for (const e of everything) {
  for (const m of JSON.stringify(e.page).matchAll(/\b(?:of|out of)(?: the)?\s+(\d+)\s+points\b/gi)) {
    if (Number(m[1]) !== totalWeight) bad(`${e.path}: says "${m[0]}", but the checks weigh ${totalWeight} points together`);
  }
}

/* ── routes that exist, so every link inside the content can be tested ─ */
const routes = new Set();
(function walk(dir, base) {
  for (const name of readdirSync(join(root, dir))) {
    const full = join(dir, name);
    if (statSync(join(root, full)).isDirectory()) {
      const seg = /^\(.*\)$/.test(name) ? "" : `/${name}`;
      walk(full, base + seg);
    } else if (name === "page.tsx") routes.add(base || "/");
  }
})("app", "");
const projectSlugs = [...read("lib/projects.ts").matchAll(/\bslug:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);
const dynamic = {
  "/projects/[slug]": projectSlugs.map((s) => `/projects/${s}`),
  "/guides/[slug]": guideFiles.map((g) => `/guides/${g.file}`),
  "/glossary/[slug]": termFiles.map((g) => `/glossary/${g.file}`),
  "/services/[slug]": serviceFiles.map((g) => `/services/${g.file}`),
};
for (const [pattern, list] of Object.entries(dynamic)) {
  if (!routes.has(pattern)) bad(`there is no route for ${pattern}`);
  routes.delete(pattern);
  for (const r of list) routes.add(r);
}

const linksOf = (page) => {
  const text = JSON.stringify(page);
  const found = new Set();
  for (const m of text.matchAll(/\]\((\/[^)\s"]*)\)/g)) found.add(m[1]);
  for (const m of text.matchAll(/"href":"(\/[^"]*)"/g)) found.add(m[1]);
  return [...found];
};
const external = [];
for (const e of everything) {
  e.links = linksOf(e.page);
  for (const l of e.links) {
    const path = l.replace(/[#?].*$/, "") || "/";
    if (!routes.has(path)) bad(`${e.path}: links to ${l}, which is not a page of this site`);
  }
  for (const m of JSON.stringify(e.page).matchAll(/https?:\/\/[^"\s)\\]+/g)) external.push({ from: e.path, url: m[0] });
}

/* ── no prices on the service pages; the pages promise none ───────────── */
for (const e of serviceFiles) {
  // a code sample may contain an example amount (a test case that checks "$199"); the text around it may not name a price
  const { blocks, ...rest } = e.page;
  const text = JSON.stringify({ rest, blocks: blocks.filter((b) => b.t !== "code") });
  if (/(\$|usd|pkr|eur|gbp|rs\.?|€|£)\s?\d|\d\s?(usd|pkr|dollars|rupees|euros)/i.test(text)) bad(`/services/${e.file}: looks like it names a price`);
}

/* ── wired in everywhere the rules ask ────────────────────────────────── */
const hubs = ["/guides", "/glossary"];
const allNew = [...hubs, ...everything.map((e) => e.path)];
const llms = read("public/llms.txt");
const palette = read("lib/palette.ts");
const dates = read("lib/pageDates.ts");
const sitemap = read("app/sitemap.ts");
for (const p of allNew) {
  if (!llms.includes(`${SITE}${p})`)) bad(`${p}: missing from public/llms.txt`);
  if (!palette.includes(`"${p}"`)) bad(`${p}: missing from the Ctrl+K list (lib/palette.ts)`);
  if (!new RegExp(`"${p}":\\s*"\\d{4}-\\d{2}-\\d{2}"`).test(dates)) bad(`${p}: no date in lib/pageDates.ts (run node scripts/page-dates.mjs)`);
}
if (!/GUIDES\.map/.test(sitemap) || !/TERMS\.map/.test(sitemap) || !/SERVICE_PAGES\.map/.test(sitemap) || !/"\/guides"/.test(sitemap) || !/"\/glossary"/.test(sitemap)) bad("app/sitemap.ts does not list every family of new pages");
const tools = read("lib/tools.ts");
for (const h of hubs) if (!tools.includes(`href: "${h}"`)) bad(`${h}: missing from the tools hub (lib/tools.ts)`);
const terminal = read("components/Terminal.tsx");
for (const h of hubs) if (!terminal.includes(`to: "${h}"`)) bad(`${h}: missing from the terminal's open list (components/Terminal.tsx)`);

/* ── /certificates: the data, the files it points at, the places that must list the page ─────────────
   (the entries are real documents: docs/CERTIFICATES.md says what may and may not be published) */
const certMod = await import(pathToFileURL(join(root, "lib/certificates.ts")).href);
{
  const { CREDENTIALS, GROUPS } = certMod;
  const certPath = "/certificates";
  const ids = new Set();
  for (const c of CREDENTIALS) {
    const where = `lib/certificates.ts, ${c.id}`;
    const shown = Object.fromEntries(Object.entries(c).filter(([k]) => k !== "source")); // `source` is a note for whoever edits the file; it is never published
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.id)) bad(`${where}: the id must be lowercase words joined by hyphens`);
    if (ids.has(c.id)) bad(`${where}: id used twice`);
    ids.add(c.id);
    if (!GROUPS.some((g) => g.kind === c.kind)) bad(`${where}: kind "${c.kind}" has no group`);
    for (const key of ["title", "issuer", "doc", "date", "summary", "source"]) if (!String(c[key] ?? "").trim()) bad(`${where}: ${key} is empty`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(c.sort)) bad(`${where}: sort must be YYYY-MM-DD`);
    if (c.summary.length < 40 || c.summary.length > 420) bad(`${where}: the summary is ${c.summary.length} characters (40 to 420)`);
    if (!c.links.length) bad(`${where}: no link to the document or to the issuer's own page`);
    for (const l of c.links) {
      if (!l.label || !l.href) { bad(`${where}: a link with no label or no address`); continue; }
      if (/^https?:\/\//.test(l.href)) {
        if (!l.href.startsWith("https://")) bad(`${where}: ${l.href} is not https`);
      } else if (/\.[a-z0-9]+$/i.test(l.href)) {
        if (!existsSync(join(root, "public", l.href))) bad(`${where}: ${l.href} is not a file in public/`);
      } else if (!routes.has(l.href.replace(/[#?].*$/, "") || "/")) bad(`${where}: links to ${l.href}, which is not a page of this site`);
      if (l.href.includes("linkedin.com/feed/update") && !/^https:\/\/www\.linkedin\.com\/feed\/update\/urn:li:activity:\d{15,}\/$/.test(l.href)) bad(`${where}: ${l.href} is not a LinkedIn post address`);
    }
    const text = JSON.stringify(shown);
    if (/commission|cashback|cash reward|\bPKR\b|student id/i.test(text)) bad(`${where}: mentions money terms or a student ID, which are not published`);
    if (/by harvard|harvard (university )?(certificate|program|course)/i.test(text)) bad(`${where}: says Harvard issues or runs it; Aspire says it became independent of Harvard in 2021 (see the source note)`);
  }
  for (const g of GROUPS) if (!CREDENTIALS.some((c) => c.kind === g.kind)) bad(`lib/certificates.ts: the group "${g.title}" has no entries`);

  if (!llms.includes(`${SITE}${certPath})`)) bad(`${certPath}: missing from public/llms.txt`);
  if (!palette.includes(`"${certPath}"`)) bad(`${certPath}: missing from the Ctrl+K list (lib/palette.ts)`);
  if (!new RegExp(`"${certPath}":\\s*"\\d{4}-\\d{2}-\\d{2}"`).test(dates)) bad(`${certPath}: no date in lib/pageDates.ts (run node scripts/page-dates.mjs)`);
  if (!sitemap.includes(`page("${certPath}"`)) bad(`app/sitemap.ts does not list ${certPath}`);
  if (!tools.includes(`href: "${certPath}"`)) bad(`${certPath}: missing from the tools hub (lib/tools.ts)`);
  if (!terminal.includes(`to: "${certPath}"`)) bad(`${certPath}: missing from the terminal's open list (components/Terminal.tsx)`);
  if (!read("app/about/page.tsx").includes(`href="${certPath}"`)) bad(`app/about/page.tsx no longer links to ${certPath}`);
  if (!read("next.config.ts").includes(`to("${certPath}"`)) bad(`next.config.ts: the mistyped addresses of ${certPath} are not redirected`);

  const src = read("app/certificates/page.tsx");
  const desc = /const DESC = "([^"]+)"/.exec(src)?.[1] ?? "";
  const title = (/absolute:\s*`([^`]+)`/.exec(src)?.[1] ?? "").replace("${SITE_NAME}", "Zaka Ullah Waheed");
  if (title.length < 10 || title.length > 60) bad(`${certPath}: the title is ${title.length} characters (60 at most): ${title}`);
  if (desc.length < 70 || desc.length > 160) bad(`${certPath}: the description is ${desc.length} characters (70 to 160)`);
  console.log(`Certificates page: ${CREDENTIALS.length} entries in ${GROUPS.length} groups, title ${title.length}, description ${desc.length}\n`);
}

/* ── nothing is left without a link ───────────────────────────────────────
   Every page of the site is a card on the tools hub (lib/tools.ts), or is on the short list below with the reason it is not.
   (The Tesseract lab was built and pushed with no link anywhere, so nobody could find it; the owner's rule is "there should be
   a link to everything", and this check is what keeps a new page from being forgotten the same way.) The pages inside a family
   (a guide, a glossary term, a service page, a case study) are linked from the hub page of their family; the ladder checks below
   test that. */
const UNLISTED = {
  "/": "the home page: every other page links back to it, and the hub is one click from it",
  "/tools": "the hub itself",
  "/offline": "the page the service worker shows when there is no connection; nobody is sent there on purpose",
  "/backstage": "the secrets page of the hidden hunt: it opens only after a visitor has found the hidden things (components/SecretToast.tsx)",
  "/ur/tldr": "the Urdu version of /tldr, opened with the language switch on that page (its hub card says ALSO IN URDU)",
  "/ur/hire": "the Urdu version of /hire, opened with the language switch on that page (its hub card says ALSO IN URDU)",
};
const inHub = (p) => tools.includes(`href: "${p}"`) || tools.includes(`href: "${p}#`);
for (const p of [...routes].sort()) {
  if (/^\/(guides|glossary|services|projects)\/[^/]+$/.test(p) && p !== "/projects/all") continue; // inside a family
  if (UNLISTED[p]) { if (inHub(p)) bad(`${p}: is on the tools hub now, so take it off the UNLISTED list in scripts/check-seo-pages.mjs`); continue; }
  if (!inHub(p)) bad(`${p}: has no card on the tools hub (lib/tools.ts), so a visitor cannot find it. Add a card, or add the page to UNLISTED with the reason`);
}
for (const p of Object.keys(UNLISTED)) if (!routes.has(p)) bad(`${p}: is on the UNLISTED list but is not a page of the site any more`);
// the places that point at the pages that used to have no link at all
for (const p of ["/labs/tesseract", "/labs/boutique", "/labs/racer", "/privacy"]) {
  if (!palette.includes(`"${p}"`)) bad(`${p}: missing from the Ctrl+K list (lib/palette.ts)`);
  if (!terminal.includes(`to: "${p}"`)) bad(`${p}: missing from the terminal's open list (components/Terminal.tsx)`);
}
if (!read("app/projects/(featured)/page.tsx").includes('href="/labs/tesseract"')) bad("the Projects page no longer links to /labs/tesseract");
if (!read("app/projects/(featured)/page.tsx").includes('href="/labs/boutique"')) bad("the Projects page no longer links to /labs/boutique");
if (!read("app/projects/(featured)/page.tsx").includes('href="/labs/racer"')) bad("the Projects page no longer links to /labs/racer");
if (!read("components/PlayDoor.tsx").includes('href="/labs/racer"')) bad("the home page sticker no longer opens /labs/racer");
if (!inHub("/labs/racer")) bad("/labs/racer has no card on the tools hub (it is a static game in public/, so it is not among the routes checked above)");
if (!/noindex/.test(read("public/labs/racer/index.html"))) bad("/labs/racer is no longer noindex (docs/RACER.md says why it is)");
if (!read("app/contact-me/page.tsx").includes('href="/privacy"')) bad("the contact page no longer links to /privacy");
// the lab is linked for visitors but stays out of search and the sitemap: it shows the same projects as /projects and must not compete with it
if (!/index:\s*false/.test(read("app/labs/tesseract/page.tsx"))) bad("/labs/tesseract is no longer noindex (docs/TESSERACT.md says why it is)");
if (!/index:\s*false/.test(read("app/labs/boutique/page.tsx"))) bad("/labs/boutique is no longer noindex (docs/BOUTIQUE.md says why it is)");
if (sitemap.includes("/labs")) bad("app/sitemap.ts lists a lab, and the labs are meant to stay out of the sitemap (docs/TESSERACT.md, docs/BOUTIQUE.md)");

/* ── the link ladder, as a map ────────────────────────────────────────── */
const lines = [];
const chain = (name, order) => {
  lines.push(`${name}: hub -> ${order.join(" -> ")} (each page links to the next, the one before, and back to the hub)`);
};
chain("/guides", guideOrder);
chain("/glossary", termOrder);
chain("/services", serviceOrder);

const onlyKind = (k) => everything.filter((e) => e.kind === k);
const guideToService = onlyKind("guide").map((g) => [g.file, g.links.filter((l) => l.startsWith("/services/")).length]);
const serviceToGuide = onlyKind("service").map((s) => [s.file, s.links.filter((l) => l.startsWith("/guides")).length, s.links.some((l) => l.startsWith("/tools/site-check"))]);
for (const [f, n] of guideToService) if (!n) bad(`guide ${f} does not link to any service page`);
// every service page points to at least one explainer, tool or case study of the site that backs it up
for (const s of onlyKind("service")) {
  if (!s.links.some((l) => /^\/(guides|glossary|tools|qa-challenge|projects)/.test(l))) bad(`${s.path}: links to no guide, glossary page, tool or case study`);
}

/* ── dates in structured data ─────────────────────────────────────────────
   Google's Profile page check rejected a bare date as dateModified ("Invalid datetime value for 'dateModified'", Search
   Console, 2026-12-05). Every date a page puts into its JSON-LD goes through isoDateTime() in lib/seo.ts, which gives the
   full date, time and time zone. This reads the source of app/ and components/; the rendered output is tested on a build. */
{
  const sources = [];
  const walkSources = (dir) => {
    for (const name of readdirSync(join(root, dir))) {
      const full = join(dir, name);
      if (statSync(join(root, full)).isDirectory()) walkSources(full);
      else if (/\.(tsx?|mjs)$/.test(name)) sources.push(full);
    }
  };
  walkSources("app");
  walkSources("components");
  let wrapped = 0;
  for (const f of sources) {
    const src = read(f);
    for (const m of src.matchAll(/\b(dateModified|datePublished|dateCreated)\s*:\s*(?![\s]|isoDateTime\()/g)) bad(`${f.split("\\").join("/")}: ${m[1]} is not wrapped in isoDateTime() (lib/seo.ts); Google rejects a bare date there`);
    wrapped += (src.match(/\bisoDateTime\(/g) ?? []).length;
  }
  if (!wrapped) bad("no page calls isoDateTime() any more, so the dates in structured data are no longer checked (lib/seo.ts)");
  if (!/export const isoDateTime\b/.test(read("lib/seo.ts"))) bad("lib/seo.ts no longer exports isoDateTime");
}

/* ── report ───────────────────────────────────────────────────────────── */
console.log(`Pages: ${guideFiles.length} guides, ${termFiles.length} glossary terms, ${serviceFiles.length} service pages (+ 2 hubs)`);
console.log(`Checks of the scanner: ${checkIds.length}, each explained by one guide: ${[...owner.keys()].length}\n`);
for (const e of everything) console.log(`${e.path.padEnd(78)} title ${String(e.page.title.length).padStart(2)}  desc ${String(e.page.description.length).padStart(3)}  ~${String(e.words).padStart(4)} words  ${e.links.length} internal links`);
console.log("");
console.log(lines.join("\n"));
console.log("\nguides that link to a service page:", guideToService.map(([f, n]) => `${f.slice(0, 22)}(${n})`).join(" "));
console.log("service pages: links to guides / to the checker:", serviceToGuide.map(([f, n, c]) => `${f}(${n}/${c ? "yes" : "no"})`).join(" "));
console.log(`external links to verify: ${new Set(external.map((x) => x.url)).size}`);
if (process.argv.includes("--urls")) for (const u of [...new Set(external.map((x) => x.url))].sort()) console.log("  " + u);

if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const p of problems) console.log(" - " + p);
  process.exit(1);
}
console.log("\nAll checks passed.");
