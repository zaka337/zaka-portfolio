/* Writes lib/pageDates.ts: the date each page's own content last changed, read from git history, for the sitemap's <lastmod>.

   Why a generated, committed file: the sitemap used to give every page one fixed date. A real date per page is what a
   crawler can trust. Vercel builds from a shallow clone with no history, so the dates cannot be read at build time;
   they are read here, on a computer that has the full history, and committed.

   How a date is chosen: for each address, the files that make up its content are listed in ROUTES (or found by folder
   for the guides, glossary and service pages: one file per page). The date is the day of the newest commit that touched
   any of those files, skipping the commits in IGNORE (changes that touched many pages in the same mechanical way and did
   not change what a page says). A file with changes that are not committed yet counts as today. The six case studies share
   one data file, so each one is dated by its own entry in it (see projectEntryDate).

   Run:  node scripts/page-dates.mjs        (after editing a page's content, before committing)
   It prints a table: address, date, and the commit that set the date. Nothing is guessed: no commit, no date. */

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 24 }).trim();
const NL = String.fromCharCode(10);

/* Commits that touched many pages without changing what they say. Each one is explained so the list can be checked. */
const IGNORE = {
  "295ea7b": "lint fixes across many files, and the README",
  "93bdf53": "the move to the new domain: canonical addresses changed, page content did not",
  "9a869d8": "the mobile speed pass: when the extras start, which page preloads the 3D head, how long the loader shows; no page says anything different (docs/PERF-MOBILE.md)",
  "5eeb257": "a comment in lib/sitepulseLinks.ts and a docs note that sitepulse 0.2.0 is on npm; no page says anything different (the llmcheck page shares that file)",
};

const slugs = (dir) => (existsSync(join(root, dir)) ? readdirSync(join(root, dir)).filter((f) => f.endsWith(".ts") && f !== "index.ts").map((f) => f.slice(0, -3)).sort() : []);

/* Address -> the files (or folders) that make up that page's content. */
const ROUTES = {
  "/": ["app/page.tsx", "components/HomeScreen.tsx", "components/homebuild", "components/face"],
  // The About page has its own copy of the story (`cv` in lib/scrollStory.ts) and never reads lib/resume.ts (checked 2026-12-06:
  // git log -S'lib/resume' finds no import in app/about). Listing it here moved the About date whenever the resume changed.
  "/about": ["app/about"],
  "/projects": ["app/projects/(featured)", "lib/projects.ts"],
  "/resume": ["app/resume", "lib/resume.ts"],
  "/certificates": ["app/certificates", "components/certificates", "lib/certificates.ts"],
  "/hire": ["app/hire", "components/hire", "lib/estimate.ts"],
  "/ur/hire": ["app/ur/hire", "app/ur/layout.tsx", "lib/ur.ts", "components/i18n"],
  "/tldr": ["app/tldr", "components/tldr"],
  "/ur/tldr": ["app/ur/tldr", "app/ur/layout.tsx", "lib/ur.ts", "components/i18n"],
  "/tools": ["app/tools/page.tsx", "lib/tools.ts", "components/tools/toolshub.css"],
  "/services": ["app/services/page.tsx", "components/services", "lib/services.ts", "lib/estimate.ts"],
  "/tools/site-check": ["app/tools/site-check", "components/tools/SiteCheck.tsx", "components/tools/sitecheck.css", "lib/sitepulse", "app/api/site-check"],
  "/tools/llmcheck": ["app/tools/llmcheck", "components/tools/llmcheck.css", "lib/sitepulseLinks.ts"],
  "/contact-me": ["app/contact-me"],
  "/mini-mayhem": ["app/mini-mayhem", "components/mayhem"],
  "/contact": ["app/contact", "components/phones"],
  "/qa-challenge": ["app/qa-challenge", "components/qa", "lib/qaBugs.ts"],
  "/projects/all": ["app/projects/all"],
  "/privacy": ["app/privacy"],
  "/guides": ["app/guides/page.tsx", "lib/kb/guides/index.ts"],
  "/glossary": ["app/glossary/page.tsx", "lib/kb/glossary/index.ts"],
};
// each project's case study: its page template (shared) and its own entry in lib/projects.ts (found below by comparing that entry between commits)
const projectSlugs = [...readFileSync(join(root, "lib/projects.ts"), "utf8").matchAll(/^\s{4}slug:\s*"([a-z0-9-]+)"/gm)].map((m) => m[1]);
for (const s of new Set(projectSlugs)) ROUTES[`/projects/${s}`] = ["app/projects/[slug]"];
for (const s of slugs("lib/kb/guides")) ROUTES[`/guides/${s}`] = [`lib/kb/guides/${s}.ts`];
for (const s of slugs("lib/kb/glossary")) ROUTES[`/glossary/${s}`] = [`lib/kb/glossary/${s}.ts`];
for (const s of slugs("lib/kb/services")) ROUTES[`/services/${s}`] = [`lib/kb/services/${s}.ts`, "lib/services.ts", "lib/estimate.ts"];

const today = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; })();

/* The day the project's own entry (its object in PROJECTS and its line in PROJECT_META) last changed in lib/projects.ts.
   The six case studies share that file, so comparing the whole file would move all six dates for one project's edit. */
function projectEntryDate(slug) {
  const commits = git("log", "--format=%H|%h|%cs", "--", "lib/projects.ts").split(NL).filter(Boolean).map((l) => l.split("|"));
  const metaLine = new RegExp("^\\s*\"?" + slug + "\"?:\\s*\".*\",?$", "m");
  const entry = (src) => {
    const i = src.indexOf(`slug: "${slug}"`);
    const obj = i < 0 ? "" : src.slice(src.lastIndexOf(NL + "  {", i), src.indexOf(NL + "  },", i));
    const meta = src.match(metaLine);
    return obj + (meta ? meta[0] : "");
  };
  for (let k = 0; k < commits.length; k++) {
    const [full, short, date] = commits[k];
    if (IGNORE[short]) continue;
    const now = entry(git("show", `${full}:lib/projects.ts`));
    const before = k + 1 < commits.length ? entry(git("show", `${commits[k + 1][0]}:lib/projects.ts`)) : "";
    if (now !== before) return { date, why: `${short} (this project's own entry in lib/projects.ts)` };
  }
  return null;
}

const rows = [];
for (const [path, files] of Object.entries(ROUTES)) {
  const real = files.filter((f) => existsSync(join(root, f)));
  if (!real.length) continue; // a page that does not exist yet has no date
  const found = [];
  const dirty = git("status", "--porcelain", "--", ...real);
  if (dirty) found.push({ date: today, why: "changes not committed yet (today)" });
  else {
    const log = git("log", "-n", "40", "--format=%h|%cs|%s", "--", ...real).split(NL).filter(Boolean);
    const hit = log.map((l) => l.split("|")).find(([h]) => !IGNORE[h]);
    if (hit) found.push({ date: hit[1], why: `${hit[0]} ${hit.slice(2).join("|").slice(0, 70)}` });
  }
  if (path.startsWith("/projects/") && path !== "/projects/all") {
    const own = projectEntryDate(path.slice("/projects/".length));
    if (own) found.push(own);
  }
  const best = found.sort((x, y) => y.date.localeCompare(x.date))[0];
  rows.push(best ? { path, ...best } : { path, date: "", why: "NO COMMIT FOUND" });
}

const bad = rows.filter((r) => !r.date);
if (bad.length) { console.error("No date for:", bad.map((r) => r.path).join(", ")); process.exit(1); }

const body = rows.map((r) => `  ${JSON.stringify(r.path)}: ${JSON.stringify(r.date)},`).join(NL);
writeFileSync(
  join(root, "lib", "pageDates.ts"),
  `/* GENERATED by scripts/page-dates.mjs from git history. Do not edit by hand: change a page, then run the script again.
   The date a page's own content last changed, used for <lastmod> in app/sitemap.ts. */

export const PAGE_DATES: Record<string, string> = {
${body}
};

/** The date for an address; an address with no entry is a bug (the sitemap test checks every address has one) */
export const dateOf = (path: string): string => PAGE_DATES[path] ?? "2026-11-03";
`,
);

const w = Math.max(...rows.map((r) => r.path.length));
for (const r of rows) console.log(`${r.path.padEnd(w)}  ${r.date}  ${r.why}`);
console.log(`${NL}Wrote lib/pageDates.ts (${rows.length} addresses). Ignored commits: ${Object.keys(IGNORE).join(", ")}`);
