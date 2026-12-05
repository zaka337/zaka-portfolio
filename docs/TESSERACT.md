# The Tesseract prototype (/labs/tesseract)

The projects as the eight cells of a tesseract, a four-dimensional cube. Drag to turn it through the fourth dimension, or pick a cell and the shape turns until that cell faces you; then "Open case study" goes to the real page. A five-cursor intro (the same cast and chord as the home screen's build) draws the cube on a first visit, with sound.

It is a **prototype**: it shows the same projects as `/projects`, it is heavy 3D, and it has only been tried on a laptop (never on a real phone or in Safari). So it is linked for visitors, but kept out of search engines and the sitemap.

## Where it is linked (added 2026-12-05, after the owner could not find it on the live site)

For a day it was live with no link anywhere. The owner's rule is "there should be a link to everything", so now:

| Place | How |
|---|---|
| The tools hub, `/tools` ("Look around") | a card, in `lib/tools.ts` (`tesseract`) |
| The Projects page, `/projects` | a "See them in 4D" button in the closing section, `prefetch={false}` (it is a heavy page) |
| Ctrl+K | the item "Tesseract: projects in 4D" (`lib/palette.ts`; searching "4d", "tesseract", "lab" or "hypercube" finds it) |
| The terminal | `tesseract`, `4d`, `lab`, or `open tesseract` / `open 4d` / `open lab` (`components/Terminal.tsx`) |

`scripts/check-seo-pages.mjs` keeps it that way: it fails if any page of the site has no card on the hub (and is not on the short `UNLISTED` list with a reason), if the lab is missing from Ctrl+K, the terminal or the Projects page, if the lab stops being `noindex`, or if the sitemap starts listing it.

## What it deliberately is not

- **Not in search engines.** `robots: noindex, nofollow` in `app/labs/tesseract/page.tsx`. Not in `app/sitemap.ts`, not in `public/llms.txt`, and not in `PAGE_DATES` (`scripts/page-dates.mjs`). Reason: it repeats the content of `/projects`, and a thin canvas page must not compete with it. Linking it for visitors does not change that.
- **Not a replacement for `/projects`.** The normal page is untouched and is the page search engines and visitors without 3D get.

To make it a real, indexable page later: remove `index: false`, add it to `app/sitemap.ts`, `scripts/page-dates.mjs` (`ROUTES`) and `public/llms.txt`, give it text a search engine can read, and update the two guards in `scripts/check-seo-pages.mjs` (the `noindex` and "not in the sitemap" lines).

## How it is built

| Piece | File |
|---|---|
| The maths: 16 corners, 32 edges, 8 cells, rotation in the six planes of 4D, perspective from the fourth axis | `lib/tesseract4d.ts` |
| The scene, posters, interaction, intro wiring | `components/tesseract/TesseractLab.tsx` |
| The intro director (a pure function of time), its cue list and sound | `components/tesseract/intro.ts` |
| All the styles (`.tl-*`) | `components/tesseract/tesseract.css` |
| The page and its metadata | `app/labs/tesseract/page.tsx` |

Everything on screen is redrawn every frame from the 16 corners; nothing is pre-rendered. The eight cells are six projects plus About and Contact. The ink colour follows the theme.

## Rules

- **The intro** plays once per browser session (`sessionStorage` key `zk-tess-shown`). `?build` replays it, `?build&t=2.4` freezes a frame (silent, no turning), `&speed=0.5` is slow motion, `&lite=1` the phone version (also used automatically at 768 px wide or less and in in-app browsers). It never plays for reduced motion or the site's "calm" setting.
- **Sound** needs a tap (browsers do not start audio by themselves), so the intro offers a "Tap for sound" pill; it is hidden if the audio is already awake.
- **No WebGL.** If the browser cannot create a WebGL context, `TesseractLab` sets `data-nogl` on the page and the stylesheet shows the title and the eight places as a plain list, with a line saying why (instead of the site's error page).
- **Keyboard and screen readers.** The eight places are also a plain list of links (`.tl-list`, off screen until it is focused), and the cell index is a list of buttons.
- **A global rule to override:** the site hides every `canvas` from the pointer (it is for the 3D head); `.tl-canvas` turns that back on.

## Tests

All outside the repository, in `D:\Projects\Zaka_Promo\_tmp`, against a production build:

- `tess-intro-live.cjs <base>`: the intro lock and skip, once per session, `?build`, tap for sound, the level at the audio output, a frozen frame is silent, reduced motion (26 checks).
- `lab-link-ui.cjs <base> <shotsDir>`: every link to the lab (hub, Projects page, Ctrl+K, terminal), the lab's own header, `noindex`, not in the sitemap, the plain list when WebGL is switched off, and a click-through crawl from the home page that finds every page of the site.
- Older: `tess-intro-frames.cjs`, `tess-intro-gpu.cjs`, `tess-intro-gif.cjs`, `tess-shots2.cjs`.

## Honest limits

- Never tried on a real phone or in Safari; only on a laptop GPU (Intel Iris Xe: the intro measures 6.8 s at 60 fps) and on software rendering (about 7 fps, so the intro takes about 18 s there).
- The intro's sound has been measured (level, timing) but its taste is the owner's to judge.
- On a dev server React's Strict Mode runs the effect twice and makes a stray sound; test sound on a production build.
