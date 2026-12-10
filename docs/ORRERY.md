# The orrery (/labs/orrery): a depth hero made in Blender

A gold armillary sphere (a glass globe with a gold Z inside it, held in three tilted rings with little planets and two poles), path traced in Blender, in front of a huge "ZAKA". Move the pointer and the object turns its face towards it; on a phone, drag (or switch the tilt on). The reflections on the gold and in the glass move the way real ones do, because they **are** real ones: they were rendered.

It is a **prototype / showpiece**: it is linked for visitors (see "Where it is linked") but kept out of search engines and the sitemap, like the Tesseract lab.

## How it works, in one paragraph

There is no 3D model on the page. Blender (Cycles, path traced) renders the object from a grid of camera angles, 5 across (-10, -5, 0, 5, 10 degrees) by 3 up and down (+6, 0, -6), so 15 pictures, plus a **depth map** for each of them (how far in front of, or behind, the middle of the object every pixel is). A WebGL2 fragment shader draws the page's picture: for every pixel it takes the rendered angle nearest to where you are looking, walks along that pixel's line of sight through **that angle's depth map** until it meets the object, and then reads the colour of the same spot from the four rendered angles around where you are looking (leaving out any that cannot see the spot, because something is in front of it there) and mixes them. The shapes move with real parallax and the shine is real, not faked.

## Files

| Piece | File |
|---|---|
| The Blender scene and renderer (the whole scene is built by the script; no .blend file) | `scripts/blender/orrery.py` |
| Packs the renders for the web (WebP pictures, 8 bit depth maps, the manifest, the hash) | `scripts/pack-orrery.mjs` |
| The packed files (15 pictures `v-<col>-<row>.webp`, 15 depth maps `d-<col>-<row>.png`) | `public/labs/orrery/` |
| The manifest the page reads (angles, file names, camera numbers, hash): **generated, never edited** | `lib/orrery-manifest.ts` |
| The maths with no browser in it (cameras, which pictures to mix, motion, load order) | `lib/orrery.ts` |
| The WebGL2 engine (shader, loading, input, the test hook) | `components/orrery/engine.ts` |
| The page's markup and the calm / no-WebGL switching | `components/orrery/OrreryLab.tsx` |
| All the styles (`.or-*`) | `components/orrery/orrery.css` |
| The page and its metadata (noindex) | `app/labs/orrery/page.tsx` |
| The tests | `scripts/check-orrery.mjs` |

## Making the pictures (Blender 5.2.5 LTS, any machine, CPU is enough)

Blender is not in the repository; the renders are. It was installed to `D:\Tools\Blender\blender-5.2.5-windows-x64\blender.exe`. The scene is code: change a number in `orrery.py` and render again.

```powershell
# the 15 colour pictures (a 9-column grid, every second column: 5 across at 5 degrees); about 17 minutes on an i5 laptop, 1024 px, 128 samples, denoised
blender -b --factory-startup -noaudio -P scripts/blender/orrery.py -- --out D:/DevCache/orrery/final --size 1024 --samples 128 --cols 9 --rows 3 --ax 10 --ay 6 --no-depth --only "0,0;2,0;4,0;6,0;8,0;0,1;2,1;4,1;6,1;8,1;0,2;2,2;4,2;6,2;8,2"
# their depth maps (one per picture, about a minute in all)
blender -b --factory-startup -noaudio -P scripts/blender/orrery.py -- --out D:/DevCache/orrery/final --size 1024 --samples 128 --cols 9 --rows 3 --ax 10 --ay 6 --depth-only --only "0,0;2,0;4,0;6,0;8,0;0,1;2,1;4,1;6,1;8,1;0,2;2,2;4,2;6,2;8,2"
# pack them for the web (writes public/labs/orrery and lib/orrery-manifest.ts)
node scripts/pack-orrery.mjs
```

Facts that matter, so nobody has to rediscover them:

- **The camera is a pinhole** 16 units from the middle of the object, 120 mm lens on a 36 mm sensor (so a point `x` across and `z` away lands at `0.5 + (120/36) * x / z` of the picture's width), on a sphere around the object. `a` swings it left and right, `b` up and down. `lib/orrery.ts` (`camera`, `relative`, `project`) is the same geometry, and the test checks it against a direct projection.
- **A long lens, small angles.** The object is seen almost flat-on and the whole range is only +-10 by +-6 degrees, which is what keeps a four-picture blend believable.
- **The depth map covers `camDist +- 2.0`** (everything in the scene is inside), stored as 8 bit grey: 0 = nothing there, 1..255 = far..near. One step is 0.016 units, which moves a point by less than a third of a pixel at the largest tilt. (Blender writes 16 bit; the pack script reduces it. The PNG is saved as a palette PNG by sharp, which is lossless for 256 grey values; the test reads it that way.)
- **The glass globe is squashed flat in the depth map** (`--globe-depth 0.08`, facing that picture's camera). With the globe's real front surface as its height, the gold Z inside it slides along with the glass between two rendered angles and shows up twice, ghosted. Flattened, the Z is in front of the glass and moves like the thing inside a globe.
- **Lighting:** a 520 W top soft box and a 380 W back one, a tipped ring, world brightness 0.10 (what the metal reflects between the boxes) and a 0.45 glow in the Z (above about 0.8 it washes out). `--world`, `--zglow` and `--exposure` are the knobs.
- **Rendering order:** `--only` takes `column,row` pairs of the grid given by `--cols`/`--rows` (`--cols 9` is 2.5 degree steps; the final set uses every second column). `pack-orrery.mjs` re-numbers whatever complete grid it finds, so a denser set needs no code change: render more cells, pack again (the page's loader and the blend work with any grid; the file size grows with it).

## What the page does

- **First paint is a real `<img>`** (the middle picture, `fetchPriority="high"`), inside the stage. It is what no-JS, no-WebGL and "calm" visitors see, and what the alt text describes. The engine puts a canvas on top and hides the picture (`data-live`) after its first drawn frame.
- **Progressive loading:** the middle picture first, then the rest of the middle row, then the other rows; a row only counts as loaded once all loaded columns have it, so the part that is loaded is always a complete little grid and the blend never has holes. A picture counts as loaded when it and its depth map are both there. Three loads at once, one texture upload per frame.
- **Lite mode** (`?lite`, a screen 768 px wide or less, or an in-app browser): the middle row only (5 pictures), a canvas of at most 768 px, 20 march steps instead of 28.
- **Input:** the pointer anywhere on the page (the object turns its face towards it: a pointer on the left sends the camera to +a), a finger dragging on the stage, the arrow keys (shift = bigger step), Home or 0 to centre, and on a phone an optional "Phone tilt" button (the device orientation; iOS asks for permission when tapped). After 2.4 s without input it drifts gently by itself ("Idle sway", can be switched off).
- **The opening sweep** (4.6 s, once per visit, cancelled by any input) shows the whole range; "Replay the sweep" runs it again.
- **The huge "ZAKA" behind** slides the opposite way to the camera, which is what makes the depth readable. Sideways it slides by the full amount; up and down by half (`TYPE_Y` in `engine.ts`), so that it stays clear of the words at the top left.
- **Calm:** with `prefers-reduced-motion` or the site's calm switch (the Aa panel) the page shows only the still picture, with a "Turn the tilt on" link; `?motion` forces the 3D. The calm switch is watched live, so flipping it takes the 3D away and gives it back without a reload.
- **No WebGL 2:** the still picture and a line saying why. If the graphics context is lost, the engine restarts itself.
- **Where the words stand (learned the hard way: the first version put the calm note under the huge black letters).** The word is centred, up to 52 % of the window's height, so its letters start at about 33 % of the height and, when the pointer is low, slide up by a few percent more. So: the title is one line (`white-space: nowrap`: wrapped to two lines it ran into the letters on a 1280 px screen); the intro line is shown only on screens wider than 760 px and taller than 880 px (`@media (max-height: 880px)` in `orrery.css`); the two notes (calm, no WebGL 2) stand at the bottom centre, where the buttons stand in the live mode, because the bottom is the one place the letters never reach and in those two modes the buttons are not shown. The browser test measures this at 155 window sizes, at both ends of the slide, from the font's own numbers for the capitals (checked once against a screenshot), and has a control that puts the old rules back and must find the overlap.
- **Test hook:** `window.__orrery` has `setAngle(a, b)`, `state()` (angle, what is loaded, which picture's depth map is used), `pixels()` (reads the canvas back), `setReference(0|1)` (1 = always the middle picture's depth map, the first version's way) and is removed when the engine goes.
- **Caching:** every packed file is asked for as `name?v=<hash of all of them>` (`assetUrl()` in `lib/orrery.ts`) and `next.config.ts` caches `/labs/orrery/:path+` for a year, immutable. A new render is a new hash, so a visitor can never get half old and half new pictures. The path is `:path+` on purpose: `:path*` would put the same header on the page itself.
- **Offline:** the orrery pictures are not in the offline copy of the site (`scripts/make-sw.mjs` lists what is saved; the labs are not on it).

## How good is it (measured 2026-12-10, Intel Iris Xe laptop GPU, real WebGL in the in-app browser)

The page's drawn canvas was read back and compared, pixel by pixel, with Blender renders:

| Where | Mean colour error (0 = same, 1 = opposite) |
|---|---|
| At a rendered angle (7 angles tried): the page shows that render | **0.005** (the floor: WebP loss and rounding) |
| Between rendered angles, four holdout renders Blender made at angles the page was never given (-7.5/+3, +2.5/-3, +7.5/+3, -2.5/0) | **0.060 to 0.083, mean 0.074** |
| The same four with the middle picture's depth map used for everything (the first version) | 0.056 to 0.103, mean 0.087 |
| A plain crossfade of the neighbours with no depth at all (the Python leave-one-out test) | about 0.20 |

About 9 percent of the object's pixels differ by more than 0.25 between rendered angles (probably the thin ticks of the rings and the sharpest reflections; not analysed). On screen, at normal size, the in-between angles look clean; zoomed in 3 times the edges of the thin rings show a little roughness.

- **Speed:** about 5 to 7 ms to draw one frame at 624 to 740 px (including reading it back) on that integrated GPU. In a headless Chrome 158 against the production build (the browser kit below) it held **60 frames a second** while swaying (frame time median 16.6 ms, 99th percentile 17.6 ms, worst 18.7 ms, which is the screen's refresh, not the shader), and drew its first frame about 0.9 s after load on localhost.
- **Not measured:** a real phone, an iPhone, Safari, the phone tilt's direction (the sign of the device orientation is untested on a device), or the frame rate on a weak GPU (the lite mode exists for that: middle row only, a 768 px canvas at most, 20 steps).
- **Size:** 15 pictures of about 91 KB and 15 depth maps of about 43 KB: about 2.0 MB for the whole set (30 files, all 200, immutable); a phone loads the middle row (about 0.7 MB). The check script keeps it under 2.4 MB.
- **A small pop when the reference changes.** The picture whose depth map is walked is the nearest rendered angle (kept while it stays one of the nearest). When it changes, the result jumps a little: a 0.15 degree step normally changes the canvas by about 0.005 on average, a reference change by about 0.02 (4 to 5 times). The pictures on either side of such a switch look the same at normal size (a faint flicker in the thin rings and the reflections at most). If it is ever noticed, the fix is to draw both references for about 150 ms after a switch and cross-fade them (the shader would call its march twice for those frames).

## Rules (so it stays good)

- **A link to everything (owner's rule).** The lab is on the tools hub (`lib/tools.ts`, `orrery`), in Ctrl+K (`lib/palette.ts`), in the terminal (`orrery`, `gold`, `sphere`, or `open orrery`; `components/Terminal.tsx`) and on the Projects page (a ghost button next to "See them in 4D", `prefetch={false}` because the page loads fifteen pictures). `scripts/check-seo-pages.mjs` fails if any of these goes missing.
- **Noindex, not in the sitemap, not in `public/llms.txt`.** A showpiece with nothing to search for. To make it a real page later: remove `index: false` in `app/labs/orrery/page.tsx`, add it to `app/sitemap.ts`, `scripts/page-dates.mjs` and `public/llms.txt`, give it text, and update the two guards in `scripts/check-seo-pages.mjs`.
- **No emojis** in any text on the page. **No raw non-ASCII characters in JSX text** (the SWC bug of this project): arrows and dots are written as `{'←'}`, `{'·'}`.
- **The floating buttons** (search, Aa, dark mode) cover the bottom right corner of every page: the controls on this page keep out of it (`max-width: calc(100% - 150px)` under 1100 px) and the camera readout is hidden on phones, where the buttons stack.
- **The global `canvas { pointer-events: none }`** rule of the site (for the 3D head) is overridden for `.or-canvas`, which takes drags.
- **The canvas is created and removed by the engine**, not by React, so StrictMode's double mount cannot leave a lost context behind.
- **If the pictures change, run the pack again** (it rewrites the hash and the manifest), then `node --no-warnings --experimental-strip-types scripts/check-orrery.mjs`.

## Tests

```powershell
node --no-warnings --experimental-strip-types scripts/check-orrery.mjs     # 158 checks: the files, the cameras, the blend weights, the motion
node --experimental-strip-types scripts/check-seo-pages.mjs                # the links, noindex, the sitemap
```

`check-orrery.mjs` checks: every file in the manifest exists with the right size and format; each colour picture and its depth map lie on each other (at least 99 percent overlap); the depth encoding is the right way round; the hash matches the files; the whole set is under its size budget; the cameras are orthonormal and look at the middle; a point seen by one camera lands in another exactly where a direct projection puts it; the blend weights are four non-negative numbers adding up to 1, exact at the rendered angles and a true bilinear mix (their mean angle is the camera angle); the pointer turns the object towards itself; the idle drift and the sweep stay in range; the smoothing does not depend on the frame rate; the middle picture loads first.

The part that needs a real GPU (how the picture looks between rendered angles) is measured in a browser with `window.__orrery`: set an angle, `pixels()`, compare with a Blender render made at that angle (`--only` with a denser `--cols`/`--rows` grid gives holdout renders). The numbers above came from that.

**The browser kit** (outside the repository, like the other labs' kits): `D:\Projects\Zaka_Promo\_tmp\orrery-ui.cjs`, against a production build (`npm run build`, then the `zaka-prod` preview or `npm start` on port 3100):

```powershell
$env:TEMP = 'D:\DevCache\temp'; $env:TMP = 'D:\DevCache\temp'; $env:NODE_PATH = 'D:\Projects\Zaka_Promo\poster\node_modules'   # keeps C: from filling up
node D:\Projects\Zaka_Promo\_tmp\orrery-ui.cjs http://localhost:3100 D:\DevCache\orrery\shots gpu    # or: soft (software GL), and a section name as a 4th argument
```

It runs 100 checks in real Chrome: the first frame and the 30 files (status, cache header, bytes); the canvas against the stored pictures at six rendered angles (error 0.005); three sweeps across the range (no jump bigger than the reference pop above); pointer, keyboard, sway and replay; a real frame rate (60 fps on the Iris Xe); the layout at 1280x800, 1024x768, 768x1024, 390x844 and 360x640 including hit tests against the search, Aa and dark-mode buttons (it waits for the site's opening cover "ZAKA." to go first: a hit test through it means nothing); **"the words never touch the huge word"** (155 window sizes, both ends of the huge word's slide, the live, calm and no-WebGL modes, the measuring checked against a screenshot, and a control that puts the old CSS back and must see the overlap); a finger drag on a phone; the dark theme; calm mode and `?motion`; no WebGL 2; axe (WCAG 2.2 AA); and the way in (hub card, Ctrl+K, the Projects page). Run one section with a 4th argument (`... gpu "huge word"`). `orrery-probe.cjs` next to it has two more modes: `sweep` prints the tilt sweep step by step and saves the pictures either side of the biggest jump, and `shots` saves screenshots of the words against the huge word at nine sizes and modes (look at them: the numbers once passed while the screenshot showed text under the black letters). Delete the `playwright_chromiumdev_profile-*` folders in `D:\DevCache\temp` afterwards.

## Not done, and ideas

- **Higgsfield (AI video / image) was not used.** The owner's first message said "higs", which was read as Higgsfield (never confirmed); this first phase is Claude + Blender only. A later phase could use it for a moving backdrop or a short loop behind the object, but only on free credits, and only after asking for each generation (the owner has to sign in himself).
- **A denser grid** (9 across by 5 up and down: 45 pictures, about 4 MB, about 70 minutes of rendering) would cut the in-between error further. It is a render and a pack, no code.
- **A real phone and Safari check**, and the phone tilt on a real device.
- **A "hero" use:** the engine is generic. Another object only needs another `orrery.py`-style scene and a pack.
