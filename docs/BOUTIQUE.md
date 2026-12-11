# The perfume boutique (/labs/boutique)

A luxury perfume shop you can walk through in 3D. You start on the plaza, the glass doors open as you come near, and inside there is a back-lit brand wall, island counters, a round exhibition table, a lounge, a till and a fragrance discovery station. Ten invented fragrances stand on the shelves and the counters: press **E** (or tap) to pick one up, turn it in the light, read its notes, and put it in a bag. The checkout is a clearly labelled **demo**: it takes no payment and asks for no details.

The shop was **modelled and lit in Blender** (from Python, no downloaded models or textures) and is **drawn live in the browser with three.js**. The light you see is baked, so a laptop without a good graphics card can walk it.

It started as the owner's master prompt (2026-12-10): a game-quality luxury boutique, ten distinct hero bottles, pick up / rotate / zoom with an information panel, a bag and a demo checkout, audio, and "no low-poly, no placeholder as final, no fake buttons, never claim an untested feature works".

## Read this first

- **The brand is "Satti Dior". "Dior" is a registered trademark of a very famous perfume house.** The owner chose the name (2026-12-11) after being warned once. The page says in several places that it is a fictional demo and that nothing is for sale, and it is `noindex`, but a trademark owner could still object to a perfume shop called "... Dior" on a public site. If anyone ever does, the fix is one line (see "Renaming the house" below). Nothing on the page copies a real house's bottle, logo, name or notes.
- **Unreal Engine was not used**, although the prompt named it. Reasons: it is not installed and is tens of gigabytes; it needs the owner's Epic sign-in; the owner's laptop (Intel Iris Xe) cannot run Lumen or Nanite; a UE5 build cannot run in a web page (Pixel Streaming needs a paid cloud GPU, which breaks the owner's free-only rule). Blender (free) plus three.js (free) give a walkable shop in the browser.
- **A website cannot show or play a smell.** The notes are words, the families are words, and the page says so (`SMELL_LINE` in `lib/boutique-data.ts`). Nothing claims that a colour, a sound or a shape "is" a scent.
- **Every fragrance, note list, size and price is made up.** None of the ten names was found as a real perfume in a web search on 2026-12-11 (the first idea for B06, "Prism Verse", sounded like the real "Prisme Vert" by Patek Maison, so it became "Sunlit Facet"). A web search is not a trademark clearance.

## How to move

| Input | Does |
|---|---|
| W A S D or the arrow keys | walk |
| Mouse | look (the "Enter" button captures the mouse; **Esc** frees it, and a click carries on) |
| Shift | hurry |
| E | pick up the bottle you are looking at, or use the station and the till |
| B, G, M | bag, Go to, mute |
| Phone: left thumb / right thumb / tap | walk / look / pick up the bottle in the middle of the screen |
| Pick-up view: drag, wheel, double-click | turn the bottle, zoom, reset |

Walls, counters and the glass are solid (a small collision map in `engine/collide.ts`). The doors slide by themselves when you are within a few metres.

## Where it is linked

Same rule as every page of this site ("a link to everything", see `docs/TOOLS.md`):

| Place | How |
|---|---|
| The tools hub, `/tools` ("Look around") | the `boutique` card in `lib/tools.ts` |
| The Projects page | a "Walk a 3D shop" button, `prefetch={false}` (it is a heavy page) |
| Ctrl+K | "Satti Dior: a walkable perfume boutique" (`lib/palette.ts`; try "perfume", "shop", "boutique") |
| The terminal | type `boutique`, `shop` or `perfume`; or `open boutique`, `open shop`, `open perfume`, `open store` (`components/Terminal.tsx`) |
| Mistyped addresses | `/boutique`, `/perfume`, `/satti-dior`, `/labs/perfume` redirect to the lab (`next.config.ts`) |

It is **`noindex`, not in the sitemap, not in `llms.txt`** (`app/labs/boutique/page.tsx`): it is a demo for visitors, not a page meant to rank, and a canvas page with little text should not compete with the real pages. `scripts/check-seo-pages.mjs` guards the links and the `noindex`.

## How it is built

### Blender side (`scripts/blender/boutique/`, see the README there)

`build_web.ps1` runs five steps in order (about 25 minutes on an i5-1145G7, most of it the light bake; start it detached):

| Step | Script | Makes |
|---|---|---|
| bottles | `web_bottles.py` (uses `bottles.py`) | the ten bottles twice: a light version for shelves and counters, and a detailed version for the close-up |
| textures | `web_textures.py` | the colour pictures: floor, walnut, black marble, cream marble |
| bake | `web_bake.py` (uses `store.py`, `webx.py`) | builds the shop and bakes its light (Cycles on the CPU, 160 samples): the big flat surfaces on grids, everything else per vertex, one small probe above every bottle |
| export | `web_export.py` | the room as chunks, the light of the six big surfaces as pictures, every bottle's placement |
| probe | `web_probe.py` | one HDR picture of the whole shop, used for reflections |

`scripts/pack-boutique.mjs` then writes the files the page loads into `public/labs/boutique/` (named after a hash of their content, so they can be cached for a year) and one small `public/labs/boutique-manifest.json` that says which is which. Planes are lossless WebP (they hold data, not colour), colour pictures are WebP, geometry is gzip. The finished set is about **6 MB**, in 24 files; the room is about 250,000 vertices and 436,000 triangles in 44 chunks; there are 676 bottles. The Blender work files (`scripts/blender/boutique/renders/`, about 70 MB) are not committed (`.gitignore`); `build_web.ps1` makes them again.

### Browser side (`components/boutique/`)

| Piece | File |
|---|---|
| The page and its metadata (`noindex`) | `app/labs/boutique/page.tsx` |
| The shell: start-up, the loader and the gate, the HUD, the panels, the plain version, the bag | `components/boutique/BoutiqueLab.tsx`, `panels.tsx`, `Plain.tsx`, `Minimap.tsx`, `useBag.ts`, `boutique.css` |
| The catalogue (the one place for names, notes, families, sizes, prices, the demo wording) | `lib/boutique-data.ts` |
| The engine (nothing in it is React) | `components/boutique/engine/` |
| `engine.ts` | the renderer, the loop, the quality tiers and the governor, the "go to" places |
| `world.ts`, `assets.ts`, `materials.ts` | loads the packed files and builds the shop |
| `bottles.ts`, `inspector.ts` | the 676 instanced bottles (with levels of detail) and the close-up studio |
| `player.ts`, `collide.ts` | walking, looking, touch, collision |
| `mirror.ts`, `exterior.ts`, `signs.ts` | the floor reflection pass, the plaza and the doors, the lettering and the station screen |
| `audio.ts` | the sound, all made with Web Audio (no audio files): a slow lounge piece (a warm pad, a soft electric-piano note now and then, a deep note under each chord), the hush of the room and of the street, footsteps that change with the floor, the doors, the click of glass when a bottle is picked up. It starts from the "Enter" button and has a mute switch |

How a surface is drawn: the baked light times the material's colour, plus a reflection of the probe picture (bent to the room's box so it moves as you walk), plus its own glow where it has one. The polished floor also gets a live mirror pass. Bottles are instanced; the one you pick up is swapped for its detailed model in a small studio with its own lights.

**Quality.** Four tiers (High, Medium, Low, Lowest) change the pixel ratio and how often the floor mirror is redrawn (on Lowest there is no mirror). "Automatic" watches the real frame time and steps down when it is slow (on Lowest it then shrinks the picture a little more). A phone, a touch screen, an in-app browser or `?lite` start on Low without edge smoothing; a browser that draws 3D in software starts on Lowest. The Help panel has the choice.

**The plain version.** If WebGL is missing, the device is too old, the graphics card is lost, the 3D shop cannot load, or the visitor chooses it ("Switch to the plain version", or `?plain=1`; `?plain=0` undoes it), the page shows every fragrance as text with the same bag, the same demo checkout and the same fragrance finder. A screen-reader user can use it too: the canvas has a label that says the plain version lists everything in text.

## The demo rules (do not weaken these)

1. The page says it is a demo wherever money or ordering appears: the bar on the 3D view ("Demo boutique. Nothing is for sale."), the bag, the checkout, the thank-you.
2. **No field to type into** in the checkout: no card, no name, no address, no email. "Place demo order" shows an invented order number and nothing leaves the page; the bag lives in this tab's `sessionStorage` (`bq-bag`) and is gone when the tab closes.
3. No request leaves the page except loading its own files. `scripts/check-boutique.mjs` fails if the bag or the panels start sending anything or grow a form field.
4. No claim that a visual reproduces a smell.
5. Invented names only; no real house, product, logo or bottle is copied.

## Checks and tests

Automatic (no browser):

```powershell
node --experimental-strip-types scripts/check-boutique.mjs     # packed files vs manifest (hashes, sizes), the catalogue, the demo rules, ASCII sources
node --experimental-strip-types scripts/check-seo-pages.mjs    # links, noindex, not in the sitemap
npx tsc --noEmit
npx eslint components/boutique app/labs/boutique lib/boutique-data.ts
```

By hand in a real browser (the preview pane, Chrome on an Intel Iris Xe laptop), on 2026-12-10 and 2026-12-11:

- starting, the loader, the gate, entering (pointer lock) and the pause screen when the mouse is released;
- walking in, the doors, collision at the counters, the Go-to places, the minimap;
- picking up all ten bottles; drag-to-turn, wheel zoom, double-click reset; the notes panel; add to bag; the bag; the demo checkout; the thank-you;
- the station panel (fragrance finder, with its 3D screen on the lectern) and the Help panel;
- the plain version, and the switch both ways;
- a phone-sized window: the layout of every panel, touch walking and looking (with synthetic touch events), lite mode;
- sound: the audio context runs, the output is steady and does not clip (measured); **not** judged by ear;
- no errors in the console during all of the above;
- speed, measured on the GPU with timer queries: about 8 ms a frame in total at a 1920x912 window on the Iris Xe (main pass 6.2 ms, floor mirror 2.1 ms). The embedded browser pane throttles animation frames when it is not focused, so a real frames-per-second number was **not** measured there.

**Not tested**: a real phone or tablet, Safari, Firefox, a screen reader, a long session (memory), a game controller, the ear-quality of the sound. Say so if anyone asks.

## The owner behind the counter

The owner is the Avaturn model from the home page (public/Avatar.glb, full body), standing behind the checkout (SALESMAN in engine/layout.ts). Loaded on every machine except phones (a phone = a phone user agent, or a touch-first screen no bigger than 600 px); ?owner=1 forces him, ?owner=0 hides him. On the lite and software tiers his body animates at half rate.

- engine/salesman.ts loads and places him; engine/rig.ts poses bones by direction and a two-bone arm solver; engine/idle.ts is the body language (breathing, one idle action at a time, gaze with limits, arm commands, fingers, blinks via components/face/life.ts); engine/owner.ts is the behaviour (notice, greet once per visit, follow, gestures, the bottle he presents); engine/voice.ts is the browser voice (off until the visitor turns it on).
- lib/boutique-owner.ts is the dialogue: scripted, catalogue-only, no AI, no network. It returns lines and plain actions. components/boutique/owner-panel.tsx is the panel. Test the dialogue with node --experimental-strip-types scripts/check-owner.mjs.
- Known limits: no lip sync (the model has no jaw or mouth shapes), painted eyes (the head does the looking), a T-shirt and cap (what the Avaturn export gave), the presented bottle appears on the counter rather than coming off the shelf, no stock or sales data so he says so.

## Limits (be honest about these)

- The light is **baked**: if a visitor opens a door or moves a bottle, the shadows do not change. Only the doors, the reflections and the bottle you hold change as you play.
- The web shop is simpler than the Blender pictures: no path-traced glass, no per-pixel global light, no soft shadows from moving things. The Blender renders in `scripts/blender/boutique/renders/` (not committed) look richer than the page.
- A bottle you walk past on a shelf is a light version; the detailed model appears when you pick it up.
- No physics (you cannot knock anything over), no other people, no voice.
- Rendering cost scales with window size; a 4K window on an integrated GPU should step down to a lower tier on its own (the governor is built for it, but it was not tried at 4K).

## Renaming the house, or changing a fragrance

- **A name, a note, a price, a size, a story:** edit `lib/boutique-data.ts` only. Nothing else has to change. (The label on a picked-up bottle is drawn from this file, so it follows.)
- **The house name:** change `BRAND` and `BRAND_CAPS` in `lib/boutique-data.ts`. The signs, the bottle labels, the station screen, the headings and the plain version all follow. No Blender run is needed: the Blender scene's own letters use a font that cannot be shipped with a web page, so the packed room has no lettering in it and the page draws all of it. (For the Blender pictures in `renders/`, which are not on the site, also change `BRAND` in `scripts/blender/boutique/blib.py`.) Then run `check-boutique.mjs`.
- **Replacing the Blender output:** run `build_web.ps1`, then `node scripts/pack-boutique.mjs` (all names get new hashes; the old files are deleted from `public/labs/boutique/` by the pack script), then check, then commit the folder.

## Offline and caching

- The packed files are served with `Cache-Control: public, max-age=31536000, immutable` (`next.config.ts`). The manifest sits outside that folder on purpose, so it is always revalidated.
- The service worker (`scripts/sw-template.js`) leaves `/labs/boutique/*` and the manifest alone, so a stale manifest can never point at files a later deploy removed. The page itself is saved for offline like any other page; offline, the 3D shop cannot load its files, so the visitor gets the plain version.

## Content-security-policy

The production headers (`next.config.ts`) allow `'self'`, `data:` and `blob:` for images and connections, and `'wasm-unsafe-eval'` for scripts. The boutique needs nothing beyond that: all files are the site's own, nothing is fetched from another host, there are no fonts to load (the lettering is drawn into a canvas with the system's serif). Checked in a production build (`npm run build`, `npm run start`) on 2026-12-11: the page, the manifest and every packed file load with status 200, the packed files carry the one-year `immutable` header and the manifest `max-age=0`, entering the shop, picking up a bottle, the bag, the demo checkout and the plain version all ran with no console errors (the only ones were the Vercel analytics script, which does not exist on a local server), and the four redirects answer 308 to `/labs/boutique`.
