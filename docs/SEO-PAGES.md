# The explainer pages: guides, glossary, service details

Built 2026-12-04 as "SEO Phase 1" (a local commit, not pushed until the owner says "push it live"). The idea: a small site ranks by being clearly about something, and by every page leading to the next one. So there are pages that each answer one specific question, and links that carry a reader from the easiest answer to the hardest, then back to a hub.

| Family | Address | Pages | Content (one file per page) | Route |
|---|---|---|---|---|
| Guides to the website health check | `/guides`, `/guides/<slug>` | hub + 11 | `lib/kb/guides/*.ts` | `app/guides/page.tsx`, `app/guides/[slug]/page.tsx` |
| QA glossary | `/glossary`, `/glossary/<slug>` | hub + 6 | `lib/kb/glossary/*.ts` | `app/glossary/page.tsx`, `app/glossary/[slug]/page.tsx` |
| Service details | `/services/<slug>` | 5 | `lib/kb/services/*.ts` | `app/services/[slug]/page.tsx` |

Shared pieces: `lib/kb/types.ts` (the shape of a page), `components/kb/` (renderer, parts, stylesheet `kb.css`), `components/kb/GuideLinks.tsx` (the block of guide links on `/tools/site-check`), `lib/kb/checkGuides.ts` (which guide explains which check; used by the checker's results list).

## The rules (from the owner)

- **Every statement must be true and checkable.** No invented results, testimonials, prices, client names or numbers. A number on a guide is read from the scanner (`lib/sitepulse`, the generated copy of sitepulse) or from the page it describes; a thing about Google, MDN, WCAG, Next.js or Playwright is something their own page says (see "Checking the outside sources").
- **Fewer, better pages.** A page earns its place by saying something specific: the exact rule the scanner applies, a real example from this site, a real snippet from the QA challenge. A page that would be a paragraph is folded into another one. AI-written drafts are edited until they say things only this site can say.
- **Specific addresses, and no brand name in the title** of a topic page (`title: { absolute: ... }`, 60 characters at most). The hub pages and the home page may keep the brand.
- **Only mark up what a visitor can see.** No FAQ structured data: the questions on these pages are visible text only. (Google stopped showing FAQ rich results on 2026-05-07 and removed its documentation, so the markup would do nothing.)
- **Static server components, no new script.** The pages ship the same JavaScript as any other page of the site. The only client pieces are `ScrollUnlock` (already on every page) and, on service pages, `ServiceAsk` (the "Ask about this" button that fills in the contact form; already used on `/services`). Links use `prefetch={false}`.
- **Never change, rename or redirect an existing address.** The Search Console Change of Address (old vercel.app address to the new domain, confirmed 2026-12-04) has to stay in place until at least 2027-06-02, and the redirect rule in `next.config.ts` stays exactly as it is. The Urdu pages (`/ur/*`) are untouched.
- **Services have no prices.** Each piece is priced in writing before work starts. The facts on a service page (what you get, what is needed, what is not included, the typical time) are read from `lib/services.ts`, the same data `/services` uses, so the two cannot disagree. A page file only adds what a longer page can say. `{time}` in an FAQ answer is replaced by the estimator's timeline when the page is built.

## How a page is built

One file of plain data per page (`lib/kb/types.ts`: `Guide`, `Term`, `ServicePage`). Text uses a tiny inline markup: `**bold**`, `` `code` `` and `[label](address)` (an address that starts with `/` is a page of this site and becomes a `next/link`; an outside address opens in a new tab with `rel="noopener noreferrer"`). Blocks are `p`, `h2`, `h3`, `ul`, `ol`, `code`, `table` (always with a caption) and `note`. Do not type non-ASCII characters into JSX text (it crashes the Turbopack compiler); the content files are plain `.ts`, where they are fine.

A guide also names the scanner checks it explains (`checks`). Each of the 36 checks belongs to exactly one guide, and the hub and the "checks covered" table on each guide read titles and points from the scanner's own check list, so they cannot drift from it.

## The link ladder

Each page links to the one before it and the one after it (easier to harder) and back to its hub. The order is the order of the list in each folder's `index.ts`.

- `/guides`: title and description length, then image alt text and labels, then headings and landmarks, then head tags (viewport, canonical, language, Open Graph, favicon), then indexing (robots.txt, sitemap, noindex), then JSON-LD, then broken links, then speed (response time, compression, redirects), then HTTPS and HSTS, then security headers and cookies, then Content-Security-Policy.
- `/glossary`: regression testing, boundary value analysis, off-by-one error, double-submit bug, visual regression testing, flaky test.
- `/services`: website health audit, Playwright test automation, Next.js marketing website, n8n workflow automation, AI feature quality testing.

Cross links: every guide ends with the free checker (`/tools/site-check`) and links to the audit and to one more service page (the Next.js site, or the tests); the audit page links to all eleven guides; the checker links to all eleven guides (as plain links in the server HTML) and, after a scan, each problem links to the guide that explains it; the glossary pages link to the QA challenge, the case studies and the services; `/tools/llmcheck` links to the AI quality service and to the flaky-test term; `/services` links each offer to its detail page.

## Dates in the sitemap

`app/sitemap.ts` reads `lib/pageDates.ts`, which `scripts/page-dates.mjs` writes from the git history: for each address, the date of the last commit that touched that page's own files (its route, its content file, the components only it uses). Uncommitted changes count as today. Three commits are ignored on purpose because they touched pages without changing what a reader sees: `295ea7b` (lint and README), `93bdf53` (the domain move) and `9a869d8` (the mobile speed pass: when the extras start and what is preloaded, not what a page says; it touched the home page's component and the projects page's animation timing). Vercel builds from a shallow clone, which has no history, so the dates are committed in the generated file and not worked out at build time.

After any change to a page, run `node scripts/page-dates.mjs` and commit the result. A project case study's date is the later of its template and its own entry in `lib/projects.ts`; the template is shared, so changing it moves all six.

## Dates in structured data

A `dateModified` (or `datePublished`, `dateCreated`) in a page's JSON-LD is always the full date, time and time zone, made by `isoDateTime()` in `lib/seo.ts` from the page's date in `lib/pageDates.ts` (`2026-12-05` becomes `2026-12-05T00:00:00+05:00`: the day is real, the time is the start of that day in Pakistan). A bare date was rejected by Google's Profile page check on 2026-12-05 ("Invalid datetime value for 'dateModified'", Search Console, for `/about`), so the About page's `ProfilePage` was fixed, and the guide, glossary and service pages, which had the same bare date, were changed with it. `scripts/check-seo-pages.mjs` reads `app/` and `components/` and fails if one of those three properties is not wrapped in `isoDateTime(`. The About page's date used to be a fixed `LAST_UPDATED` constant (2026-11-03, long out of date); it now follows `dateOf("/about")` like every other page.

## Adding a page

1. Add the content file to `lib/kb/guides`, `glossary` or `services`, and list it in that folder's `index.ts` at the right step of the ladder. The file name is the address and must equal `slug`.
2. A guide: name its `checks`, and add each check to `lib/kb/checkGuides.ts`.
3. Add it to `lib/palette.ts` (Ctrl+K) and `public/llms.txt`. A new hub or family also needs `lib/tools.ts` (the cards), `components/Terminal.tsx` (`open <name>`) and `app/sitemap.ts`.
4. `node scripts/page-dates.mjs`
5. `node --experimental-strip-types scripts/check-seo-pages.mjs` (title and description lengths, every check explained once, every link in the content goes to a real page, every address is in the sitemap data, llms.txt and the Ctrl+K list, no price on a service page). It must print "All checks passed."
6. `node scripts/verify-guide-sources.mjs` after adding an outside source (it fetches each outside page and tests the statement the guide makes about it).
7. Build, then run the browser tests below.

## Checking the outside sources

`scripts/verify-guide-sources.mjs` fetches every outside page the guides cite and tests, with plain regular expressions, the statements the guides make about them (for example that Google says a robots.txt file is not a way to keep a page out of Google, that W3C says placeholder text is not a replacement for labels, that Google no longer shows FAQ rich results). Run on 2026-12-05: 50 of 50 checks passed (eight of them are the post-quantum section of the HTTPS guide: NIST, the IETF RFC, Cloudflare twice, OpenSSL, Go, nginx and the NSA). Google serves its pages in a language picked from the visitor's address, so the script asks for English explicitly.

## Tests (outside the repository, in `D:\Projects\Zaka_Promo\_tmp`)

Run all of them against a production build (`npm run build`, then `next start`), with `TEMP`, `TMP` set to `D:/DevCache/temp` and `NODE_PATH` set to `D:/Projects/Zaka_Promo/poster/node_modules`, and delete the browser profiles afterwards.

- `seo-phase1.cjs <base> <shotsDir>`: the sitemap (49 addresses since `/certificates` was added on 2026-12-05, 48 before; real dates, hreflang kept), robots.txt, llms.txt; for each of the 24 new pages: title and description length, canonical, Open Graph, one h1 and no skipped heading level, structured data parses and says what the page is (no FAQ markup, no price), dates match, every internal link resolves (and every `#anchor` exists), outside links use `rel="noopener"`, the ladder links are the right ones, axe (WCAG 2.2 AA and best practice) finds nothing, nothing is prefetched, no console errors; the same pages on a phone (no sideways scrolling, tap targets, contrast); first-load script (the files each page's own HTML names, summed from the files) against `/services` and the lightest pages of the site (`/resume`, `/privacy`: 584 KB decoded, the new pages are 584 to 585 KB, `/services` is 586 KB); the hubs; the detail pages' typical time against `/services`; "Ask about this" filling in the contact form; the checker's guide links (and a real scan of example.com with links to the guides); the llmcheck page; Ctrl+K (nine new searches and five old ones keep their first result); the terminal's `open guides` and `open glossary`; the tools hub.
- `tools-hub-ui.cjs` (`GROUPS.explore` is 10 now: the certificates page, the Tesseract lab and the privacy page were added), `services-ui.cjs`, `sitecheck-ui.cjs`, `llmcheck-page-ui.cjs`, `phone-sweep.cjs`: the existing suites for the pages these changes touched.
- Lighthouse 12 with its default settings (mobile emulation, simulated slow 4G and 4x CPU slowdown; no `--preset`), a fresh Chrome profile for every run: `npx --yes lighthouse@12 <url> --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new"`, with `TEMP`, `TMP` and `npm_config_cache` set so C: does not fill up. On 2026-12-04 it was run through a small runner that calls the same Lighthouse and records how busy the machine was before each run.
  - Result on 2026-12-04 (a local production build over plain HTTP/1.1, a machine shared with other sessions, 3 runs per page; 9 pages, 27 runs): accessibility 100 and SEO 100 on every run; best practices 96 on every run (the four points lost are one console error, the missing `/_vercel/insights/script.js`, which only exists on Vercel); performance 44 to 82 on the new pages (median 64), in two modes: a simulated largest paint of 1.5 to 2.8 s, or of 7.2 to 7.4 s. The existing `/services` page showed the same two modes in the same runs (29 to 78). The largest paint is the lead paragraph on every new page, never an image.
  - The slow mode is a property of the whole site, not of these pages: every page preloads the 1 MB `Avatar.glb` and ships about 585 KB (decoded) of first-load script, and the new pages ship exactly as much as `/resume` and `/privacy`, the lightest pages. The speed-pass session traced the cause (its notes are in the shared notes folder). Lab numbers on this machine move a lot with its load: use ranges, not one run.

## What is not verified

- **Nothing is known about Google.** These pages have not been indexed, ranked or clicked; there is no Search Console data for them yet. The plan is to read Search Console after 4 to 8 weeks and fix pages that are stuck (add an internal link from a page that gets clicks, or rewrite).
- **No real phone or Safari.** The phone tests are emulated Chrome.
- **The sitemap dates are as good as the commit history.** A page's date moves when any file only that page uses changes, including a wording fix.
- **The scanner's checks look at one page's HTML.** The guides say so; they do not claim a pass is proof that a site is secure, fast or accessible.
- **The outside sources can change.** Rerun `scripts/verify-guide-sources.mjs` now and then.
