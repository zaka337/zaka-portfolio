# The 3D About page

`/about` is a scroll story with five chapters (hero, story, toolkit, journey, facts) and a closing block. On a computer that can
draw it, the page gets a 3D world behind the words: one fixed canvas, one little world per chapter, all drawn as ink on paper (or
light ink on the dark ground). The page is complete without it: the words, the links, the scroll story and the plain 2D scenery are
the page; the world is an extra that appears behind them once it is ready and takes itself away whenever it should.

## What a visitor sees

| Chapter | The world |
|---|---|
| Hero | The portrait of the avatar made of thousands of pins (pin art) that follow the pointer; scrolling dives into the iris and the ground turns dark, then the camera flies on through the iris into a tunnel of drifting cubes and rings until the next chapter turns up (the plain page has nothing to show there) |
| Story | A machine of real gears (teeth that mesh), two layers joined by an axle; scrolling is the crank, the camera travels round it |
| Toolkit | A flight down a tunnel of rings; one big gate per skill group, the skills float past as engraved labels |
| Journey | A roller coaster through the years; each year is a monumental block of cubes (bold crossed hatching, every cube outlined, see "The years of the journey") that builds itself as the rider comes near, standing where the camera of that beat sees it; cubes drift past |
| Facts | A gallery of five little worlds, one per fact (a pixel wall with one cube a pixel off that snaps into line, a clock running to midnight, a mug with steam and `</>`, a city of unfinished towers with three done, a giant `1px` and two frames that snap together); the camera whooshes from one to the next |
| Closing | The plain paper block (the world is not drawn behind it) |

The words of each chapter stay on the left on a wide screen and the world takes the right. On a **tall screen** (width at most 9/10 of
the height: a phone upright, a tablet held upright, a narrow window) the words go to the top and the world takes the lower part.
That is one line in two places that must agree: the css media query `(max-aspect-ratio: 9/10)` in `about3d.css` and `frame.portrait`
in `world.ts`. A phone held sideways is a wide screen. In the journey the lens is *shifted*, not turned, so that the numeral of each
beat fills the lower right of the screen (the engine measures the numeral's real box in its beat's view, `stands` in `journey.ts`).

## When it does NOT start (the plain page stays)

| Case | Result |
|---|---|
| Reduced motion (system setting) or the site's own "calm" switch (the `Aa` button) | no world; turning calm off brings it back |
| `?world=off` | no world |
| The visitor pressed **Plain version** (bottom left) | no world, remembered in `localStorage` key `zk-about-plain`; the button then reads **3D version** and brings it back |
| No WebGL, or the browser draws in software (SwiftShader, llvmpipe, basic render) | no world (software drawing cannot run this at a speed worth watching) |
| The device cannot keep up (about 150 frames over 40 ms) | the engine takes itself away and leaves the plain page |
| The GL context is lost, or a frame throws | the same: plain page |
| Print | the canvas and the button are hidden |

Phones, in-app browsers (Facebook, Instagram, LinkedIn, TikTok, Snapchat, Twitter) and `?lite`: the **lite tier**: pixel ratio capped
at 1.25, no multisampling, fewer instances, and it starts only after the first touch or scroll (or after 6 seconds), so the phone's
first paint is left alone. Computers start a moment after the page has settled (idle time).

Test and debug switches: `?world=force` ignores the software and slow-device rules (and never lowers quality), `?lite` is the phone
tier on a computer, `?awdebug` exposes `window.__awDebug` (`pose` puts the camera anywhere, `fog` overrides the fog distances).
`window.__aboutWorld.info()` reports GPU, pixel ratio, frame count, frame time, tier, which zones are built.

## How it works

- `components/about3d/AboutWorld.tsx`: the client wrapper: decides whether and when to start, adds `data-world` to `.st-root` while the
  world runs, owns the **Plain version** button, watches the calm switch. Dynamic-imports `world.ts`, so none of the 3D is in the
  page's first load.
- `components/about3d/world.ts`: the engine. One `<canvas class="aw-canvas">` (fixed, behind the text, `aria-hidden`). Each
  `[data-chapter]` has a zone (its own scene and camera). Every frame the engine draws each chapter that is on screen into exactly
  the rectangle its sticky block covers (scissor + `setViewOffset`), so in the middle of a page turn two zones are on screen at once,
  above and below a 2 px seam line, and both slide up with their text. Scroll is eased with the same 100 ms constant as the text
  (`lib/scrollStory.ts`), so words and world move together. Nothing is measured from the layout per frame (only the scroll position
  is read); the engine writes no CSS variable per frame (the text's own `--p` is written by `lib/scrollStory.ts`, see Smoothness);
  all easing is time based.
- `components/about3d/ink.ts`: the look. Three custom materials share one set of uniforms: `solid()` (flat bands of light, hatching in
  the shade, laid on the screen like a print), `boxes()` (instanced cubes with the cube's own edges in the fragment shader), `lines()`
  (every segment is a screen-space quad: the same few pixels wide at any distance and pixel density). Colours are raw sRGB (the
  renderer's output space is linear) and come from the CSS variables, so the site's dark theme works. Own fog to the zone's ground.
- `components/about3d/zones/*.ts`: `hero.ts`, `story.ts`, `toolkit.ts`, `journey.ts`, `facts.ts`; helpers `gears.ts` (meshing
  maths, building a gear) and `gearShape.ts` (a gear's outline and its edges; imports only three so a script can load it), `voxels.ts` (a 5 x 7 pixel font made of cubes, in two looks: the light hatching for small ornaments, and the bold look, `bold: true`, for the journey's years), `drift.ts` (cubes that turn and bob), `cam.ts` (camera paths from keys).
- `components/about3d/about3d.css`: everything is scoped to `.st-root[data-world]`: the sticky blocks become transparent windows, the
  journey panels stop sliding and take turns in place, the facts words move left, text gets a soft halo in the ground colour.
- `app/about/page.tsx`: renders `<AboutWorld />` and gives every journey panel `--i` and `--n` (its place and the count) for the
  panel CSS. The words themselves are read from the page by the zones (skills, years, facts), so the plain page and the 3D can never
  disagree. Every element that reads the chapter's `--p` carries `data-pv` (see Smoothness).

## The years of the journey (the bold numerals)

The five numerals (`2022` .. `2026`, read from the panels' `.st-panel-year`, each "20" over "22", 11 x 15 cubes, `CELL` 2.3) are the
headline of their chapter, so they use the **bold look** (`makeVoxelText(..., { bold: true })`, fragment shader `FRAG_BOLD` in
`voxels.ts`). The light look (one thin hatch on the front, bare paper on the top) read faint ("these 2022, 23 text should be more
visible"), and the lower rows fell apart because half of a cube's faces, seen from above, were bare paper. Small ornaments (the facts
chapter's `</>`, ticks, `1px`) keep the light look.

- **Every face is engraved.** The face you read is crossed (two diagonals 4 px apart, 1.8 px wide, laid on the screen like `inkShade`),
  a left side is crossed too, a right side has one direction, the top is a lighter hatch, the underside is solid; every cube has a
  1.9 px outline (`ink.boxes(VERT, FRAG_BOLD, uni, 1.9)`).
- **Both themes lay `uInk` on `uBg`.** Never on the dim `lit` / `shade` colours the other shaders use on a dark ground (the first
  version did that and the numerals went dim in the dark theme). What flips with the theme is which faces carry the most ink: on
  paper the underside is darkest, on a dark ground the top is brightest (`lk` in the shader is 1 on a light ground, 0 on a dark one).
- **Ghost: `uFirm`** = (the depth where a numeral is still full strength, the depth where it is only a ghost) = `(DIST + 6, DIST + 42)`.
  The numeral at hand (depth ~54) is full strength; the neighbours (~95 away) keep 22 % of the ink and 25 % of the outline, so two
  numerals that overlap on the screen do not turn into one grey tangle.
- **Close: `uClose`** = (the distance where a cube is gone, where it is full size) = `(22, 44)`, staggered per cube by its seed. A
  cube the rider flies past shrinks away instead of becoming a black slab across the words. `(0, 0)` is off, which is how the light
  look keeps its old behaviour.
- **Where a numeral stands:** `DIST` 54 ahead of the rider's eye at its beat and 20 degrees right of the middle of the screen, pushed
  right by 3 units, up to 8 times, while the track is nearer than `CLEAR` 17. `stands[]` is the measured box of each numeral in the
  view of its own beat (tangents of the angle from the lens axis). Tall screens use it to shift the lens (see above), wide screens
  use it for the slide below.
- **Wide screens: the lens slide.** At beat 3 (2025) the track swings across the whole view: for every sideways angle 0.2 .. 0.8 the
  numeral's centre is only 5 .. 12 units from the track at depth 54, so the push-right rule leaves it at a tangent of ~0.8 and its
  right edge landed at 98 .. 153 % of the width in all 9 window sizes measured (cropped). `camera()` now slides the lens (`out.cx`;
  the lens is moved, not turned) just far enough to land the right edge `max(14 px, 5 % of the width)` inside the screen. Measured
  slides at beat 3: 9 % of the width at 1536 x 730, 19 % at 1920 x 1080 / 1366 x 768 / 1280 x 720, 26 % at 1440 x 900, 41 % at
  1024 x 768, 3 % at 2560 x 1080; beats 0, 1, 2, 4 do not move (a few percent at 1024 x 768 and 1000 x 900). Between two beats the
  boxes are blended with a smoothstep, so the slide is a smooth sideways drift, not a jump.
- **Tall screens: a build range per numeral.** A numeral builds only in the last stretch before its beat: fully built at
  `dist + 4.5`, gone at `dist + 34.5`, where `dist` is its real distance from the eye at its own beat (57 for most, ~69 for 2025,
  which the track pushes aside). A fixed 62 .. 92 left 2025 a cloud of specks on a phone.
- **Tried and rejected:** standing 2025 "inside the bend" (depth 78, scaled up) so it needs no slide. It fixes the crop, but then the
  rider's later pass sweeps the numeral across the left (text) side of the screen, with dark cubes under the 2026 words at
  c = 0.78 .. 0.84.
- **Known and accepted:** at 2025 the ribbon of the track crosses the lower left of the numeral (it is the track being ridden); at
  1440 x 900 the left edge of the 2025 numeral (52 %) can touch the end of the longest body line; on some phones a numeral sits
  under the floating `Aa` button (older than this change).

## Rules that keep it fast (from the 120 fps pass, see `project_perf_120fps` in the notes)

- One draw per visible chapter, all lines in a few instanced draws; the scenes are built once, idle-time, after the hero.
- Pixel ratio capped (1.75 desktop, 1.25 lite) and lowered by 16 % steps if the average frame stays over 26 ms for a sustained run;
  raised again when there is room. `?world=force` never adapts.
- No per-frame allocation in the zones' update paths; far cubes shrink to nothing instead of being drawn as specks.
- Everything is disposed when the world stops (geometries, materials, renderer, context), including on navigation.
- A new element on the page that reads `--p` (an animation driven by the chapter's progress) gets `data-pv`, or it reads 0 in the 3D
  version. A beat or panel also gets `--i` and `--n` so that the hook can leave it alone while it is off screen.
- No `will-change` on small things: a layer is memory. The beats' layers are made only in the 3D version (`.st-root[data-world]` in
  `about3d.css`), so the plain page and the closing block are left as they were.

## Smoothness (what was measured, what was kept)

Measured on a real-GPU Chrome at 1536 x 730 (pixel ratio 1.25), a steady 1500 px/s scroll, per frame of the main thread. At 60 Hz
the page was already flat at 16.7 ms there; the work below makes each frame cheaper, so there is more room on a weaker machine or a
faster screen. Not measured: a real 120 Hz screen, a real phone, an integrated GPU under load.

- **Text beats are their own layers** (`will-change: transform, opacity` on `.st-hero-content`, `.st-beat`, `.st-journey .st-panel`,
  world mode only, `about3d.css`). Their motion is then done by the compositor and not re-drawn: raster work of the page went down by
  55 to 75 %, the GPU process by 40 to 57 %. Layers cost memory: do not add the property to every small element, and look at the layer
  count before adding more. The cost, at phone size (412 x 839 at pixel ratio 2.625, which is the lite tier; 22 elements are
  promoted; measured as the memory of Chrome's GPU process on a desktop GPU, median of 3 interleaved rounds with and without):
  the peak while scrolling through the page went from 71 to 78 MB and the memory at rest at the end from 58 to 77 MB. A real phone
  (and iOS Safari, which lays out its layers differently) was not tested. If a phone ever struggles, deleting that one `will-change`
  rule in `about3d.css` takes the layers away and changes nothing else. (Scripts: `about3d-layers.cjs` counts the layers,
  `about3d-gpumem.cjs` reads the GPU process counters of Windows; both strip the rule to compare.)
- **The worlds are built in slices** (`SLICE_MS` in `world.ts`: 5 ms on a computer, 3 ms on lite). A zone gives the thread back with
  `pause()` (idle time, deadline aware) between pieces, so building the five worlds never makes a long task that a scroll or a
  touch has to wait behind. A zone's shader programs are compiled as soon as it is built, in a slice of their own (`prewarm`, that is
  `renderer.compile`, not `compileAsync`: the async one polls from a timer that can fire after the world has stopped), so no
  compile lands in a visible frame (0.3 to 6 ms measured). Before this the first second held a handful of 30 to 100 ms tasks.
  **A slice only helps if no single step is long**, because a step cannot be interrupted: a step longer than the few milliseconds
  the browser has before the next frame is a dropped frame for a visitor who is scrolling at that moment. `?awdebug` records the
  length of every step (`window.__awDebug.steps`, `[zone, ms]`, and `.compiles`), and `about3d-steps.cjs` prints them (`--phone
  --cpu=4` is a phone-like machine, `--seq` the steps in order). Found that way, the story's gears took 25 to 34 ms a step (a
  development build; the production profile agreed): the biggest cost, `EdgesGeometry`, walked every triangle of a gear that had 850
  points, because three.js turns every arc into 20 points. Now the outline is straight pieces with only the points the eye can use
  (350) and the edges are worked out from the outline (`gearEdges` in `gearShape.ts`: the same lines as `EdgesGeometry`, checked by
  `scripts/check-gear-edges.mjs`: identical line sets for every gear, the outline within 0.005 units of the old arcs on the six
  gears in use, the six gears 54 > 4 ms in plain Node). Also: the gears are built smallest first (code that has not run yet runs
  slowly the first time, so that time should be on a small gear); the toolkit's labels are sized from one measure instead of a
  shrink loop (every new font size is slow the first time) and are drawn three words a step; the mug of the facts chapter is one step
  per solid; the journey's track is four steps. **Result, production build, this computer:** every step is 6 ms or less except the
  story's first (9 to 16 ms, the cold start of the code); a visitor who scrolls from the first moment (`about3d-early.cjs`, 700 px/s,
  the world's first 6 seconds) had 14, 5 and 4 frames over 20 ms in three runs before and has 1, 0, 0 and 0 in four runs now; at phone
  size 3 of 4 runs are clean (one run had five frames of 23 to 47 ms at about 3.9 s, not explained; before, every run had some and
  one had a 209 ms stall). The first visit of each chapter, with everything built and prepared, is as smooth as the second
  (`about3d-firstdraw.cjs`: 16.8 to 17.5 ms at every chapter's first appearance; about one 33 ms frame in a thousand somewhere in
  the first pass). **What is left:** on a main thread slowed 4 times (`--cpu=4`, a rough phone) the steps are still 25 to 50 ms
  (one outlier of 86 ms), most of it the cold start of three's `ExtrudeGeometry` for the gears; the idea not done is to triangulate
  the gears' faces ourselves (a ring of quads: no earcut) or in a worker. A real phone was not tested. The page's own load
  (hydration) holds two long tasks of 50 and 70 ms at about 0.3 s that have nothing to do with the world.
- **`--p` is written where it is read** (`lib/scrollStory.ts`). A custom property written on a chapter is inherited by everything
  inside it, so every change re-styled every beat, seen or not. While `.st-root` has `data-world`, `--p` goes on the elements that
  carry `data-pv` (beats, panels, hero content, scroll hint, progress bar) and an element is left alone while the progress stays
  outside its slice on the same side as at its last write (its `--q` is 0 or 1 either way). Without `data-world`, or in a chapter that
  marks nothing, `--p` goes on the chapter as it always did. **In the 3D version every element that is visible and reads `--p`
  must carry `data-pv`, or it reads 0.** Style + layout per frame, old way vs now (median of 3 interleaved rounds, quiet machine; the
  floor is a variant that writes no `--p` at all): toolkit 3.08 > 1.31 ms (floor 0.52), story 2.29 > 1.42 (0.59), journey 1.99 > 1.54
  (0.61), facts 1.68 > 1.09 (0.73). A first, noisier run agreed in direction in all four chapters. The total main-frame time is
  dominated by drawing the world and by noise (it moved by more than the gain except in the toolkit: 7.8 > 6.0 ms), so do not
  promise more than the style numbers. The look is unchanged: 61 animated elements at 18 scroll positions, in the 3D and in the
  plain version, in a forward and in a zigzag order, have the same computed opacity, transform and clip-path as before (0 differences).
  Screenshots of the plain hero still differ in a 290 px band between any two runs: that is the typed role line, which is time and
  not scroll.
- **What did not help:** writing `--p` on each consumer instead of the chapter, without the skip rule, measured the same as before.
  Changing only the rule or only the place does nothing; skipping the elements that are off screen is what saves the work.
- **Not done:** the world's `render` reads `window.scrollY` first thing in a frame; if styles are dirty at that moment (the hook has
  just written `--p`) the browser re-styles then and there, a handful of elements, about 0.4 to 0.6 ms. It moves work earlier more
  than it adds work, so a cached scroll value is not expected to gain much; it was not tried.

How to measure without fooling yourself (all of these have already fooled me once): compare variants **interleaved** in the same
minutes (A, B, A, B), never one after the other; stop every other `next dev` (a forgotten one burned 85 % of a core); expect
Windows Defender to scan a build or trace file that was written seconds ago; and never trust a run in an uncapped mode (it stalls in
ways a capped run never does). The scripts are in the test folder below: `about3d-trace.cjs` (a Chrome trace of a steady scroll,
per-frame sums; `--nop` writes no `--p`, `--nopv` strips `data-pv` to reproduce the old way), `about3d-pvab.cjs` (the interleaved
A / B / C comparison above), `about3d-pvshots.cjs` + `about3d-pvdiff.cjs` (computed styles of every animated element at fixed
positions, before and after, `--order=forward|reverse|zigzag`), `about3d-forced.cjs` (forced style recalcs and who caused them).
`?awdebug&aa=0` or `aa=1` turns multisampling off or on; `window.__awDebug.zones` and `.renderer` expose the zones and the renderer.

## Adding or changing a chapter's world

1. Keep the DOM beats: a zone reads its words from the page and uses the chapter's own progress `c` (0..1), the same number the text
   uses (`--p`). Beat `i` of `n` is on screen around `c = (i + 0.5) / n`.
2. A zone is `{ scene, look(c, f), update(c, f), camera(c, f, out), dispose() }` (`types.ts`). Draw with `ink.lines()`,
   `ink.solid()`, `ink.boxes()` only, so the look stays one look.
3. Put the world where the words are not: `out.cx` / `out.cy` shift the middle of the world on the screen (right of centre on a wide
   screen, below centre on a tall one).
4. Check it in the dark theme and as `?lite`, and that it still looks right with the camera nowhere near where you built it for
   (`?awdebug` + `window.__awDebug.pose`).

## Tests

The scripts live next to the promo tooling (`D:\Projects\Zaka_Promo\_tmp`): `about3d-shots.cjs` (stills at scroll positions, in
viewport heights; `--phone` is a Pixel 7, `--size=360x640` any phone size, `--dark` the dark theme), `about3d-cam.cjs` (a still from
any camera), `about3d-sheet.cjs` (stitches stills side by side), `about3d-suite.cjs` (behaviour: start, scroll-through frame times,
Plain version and its memory, reduced motion, calm, `?world=off`, lost context, phone lite tier, software renderer). The smoothness
scripts are named in the Smoothness section above (`about3d-steps`, `about3d-early`, `about3d-firstdraw`, `about3d-trace`,
`about3d-pvab`, `about3d-layers`, `about3d-gpumem`). Inside the repo: `node --no-warnings --experimental-strip-types
scripts/check-gear-edges.mjs` (the gears' edges against `THREE.EdgesGeometry`; run it after touching `gearShape.ts`).

The journey's numerals: `about3d-vis.cjs <base> <outdir>` shoots the five beats on the real GPU (the beat positions are measured from
the page; `--desk=1536x730@1.25`, `--phone` or `--size=412x839`, `--between` also shoots the half-way points where one numeral
leaves and the next builds, `--dark`, `--only=0,3`), and `about3d-scan.cjs <base> <outdir> <c1,c2,..> [--dark] [--phone]` shoots at
chapter progress `c` and prints the panels' opacities. `about3d-probe.cjs` (how far a numeral's centre is from the track, for a grid
of sideways angle and depth) and `about3d-edge.cjs` (where each numeral's right edge lands at 9 window sizes, `--shift` applies the
lens slide) read two temporary hooks, `window.__tmpProbe` and `window.__tmpStands`, which are NOT in the code: add them to
`journey.ts` for the run and take them out again.

Where a chapter sits, in viewport heights from the top of the page (chapter heights are in `app/about/about.css`; a chapter is pinned
for its height minus one screen): hero 0 (pinned to 1.4, then a page turn), story 2.4, toolkit 6.0, journey 12.4 (beat `i` of 5 at
`12.4 + 3.5 * (i + 0.5) / 5`), facts 16.9 (beat `i` of 6 at `16.9 + 3.8 * (i + 0.5) / 6`), closing block after 21.7. A real-GPU Chrome
(`--use-angle=d3d11`) is needed for frame times; a headless Chrome with no arguments still uses the real GPU, so a software test needs
`--use-angle=swiftshader --use-gl=angle --disable-gpu`.
