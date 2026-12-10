# Satti Dior boutique (Blender scripts)

A luxury perfume boutique built entirely from numbers: no downloaded models, textures or fonts-as-assets. Blender runs headless, builds the room and the
ten bottles from Python, lights them, and either **renders pictures** (the first group below) or **bakes the files the web page loads** (the second group).
**SATTI DIOR** is the owner's chosen name for a fictional house (the one constant `BRAND` in `blib.py`; the web page has its own in `lib/boutique-data.ts`).
"Dior" is a registered perfume trademark, the owner was warned and chose it anyway; see `docs/BOUTIQUE.md`. No real perfume house or product is copied.
This is a demo: nothing here takes payments.

The page that uses all this is `/labs/boutique`; its notes are in `docs/BOUTIQUE.md`.

## Files

| File | What it does |
| --- | --- |
| `blib.py` | Shared helpers: meshes (box, lathe, fluted wall panel, 3D text), procedural materials (marble, walnut, plaster, leather, glass, liquid, metal, emission), lights, camera, Cycles setup. |
| `bottles.py` | The ten hero bottles B01-B10. Each is made from an outline (key points, rounded corners, wall thickness) spun into rings; clear and coloured bottles are hollow with the liquid inside. |
| `store.py` | The room: floor, walls, ring light, wall bays with nine shelves each, island counters, the round exhibition table, checkout, lounge, signs, lights. |
| `lineup.py` | Picture 1: the collection on a dark marble stage. |
| `hero.py` | Pictures of the room from a named camera (`entrance`, `table`, `wall`, `sign`, `shelf`, `lounge`). |
| `webx.py` | Shared pieces of the web pipeline: which material becomes which class on the page, the six big surfaces that are baked as grids, how objects are cut into small triangles for per-vertex light. |
| `web_bottles.py` | Writes the ten bottles twice: a light version for shelves and tables, and a detailed version (every part separate, with its own material) for the close-up view. |
| `web_textures.py` | Bakes the colour pictures the page puts on surfaces: floor, walnut, black marble, cream marble (colour only, no light). |
| `web_bake.py` | Builds the shop and bakes its light with Cycles (the planes on dense grids, everything else per vertex, one probe above every bottle). Saves a `.blend` for the export. The slow step. |
| `web_export.py` | Reads that `.blend` and writes the room as chunks, the light of the six planes as pictures, and the placement of every bottle. Takes seconds. |
| `web_probe.py` | One HDR picture of the whole shop from its middle, for the page's reflections. |
| `build_web.ps1` | Runs bottles, textures, bake, export and probe one after another (about 25 minutes on an i5-1145G7; start it detached). |

Then `node scripts/pack-boutique.mjs` (in the repo root, no Blender needed) turns `renders/web_export`, `web_bottles`, `web_tex` and `web_probe.hdr` into the small
hashed files in `public/labs/boutique/` and `public/labs/boutique-manifest.json`. `node --experimental-strip-types scripts/check-boutique.mjs` checks the result.
The work files in `renders/` (about 70 MB) are not committed.

## Run

Blender 5.2 LTS (tested on 5.2.5). On Windows, from PowerShell, with the temp folders off the system drive.

### The web files (what the site uses)

```powershell
# everything, detached, progress in scripts\blender\boutique\renders\build_web.log
Start-Process powershell -ArgumentList '-NoProfile','-File','scripts\blender\boutique\build_web.ps1' -WindowStyle Hidden

# only some steps, or a quicker bake
powershell -File scripts\blender\boutique\build_web.ps1 -Only bottles,textures
powershell -File scripts\blender\boutique\build_web.ps1 -Only bake,export -Samples 24

node scripts\pack-boutique.mjs
node --experimental-strip-types scripts\check-boutique.mjs
```

### Pictures (not used by the site)

```powershell
$env:TEMP = 'D:\DevCache\temp'; $env:TMP = 'D:\DevCache\temp'
$b = 'D:\Tools\Blender\blender-5.2.5-windows-x64\blender.exe'

# quick test (about a minute)
& $b -b -P scripts\blender\boutique\lineup.py -- --out out\lineup.png --w 960 --h 540 --samples 48

# final quality
& $b -b -P scripts\blender\boutique\lineup.py -- --out out\lineup.png --w 1920 --h 1080 --samples 160
& $b -b -P scripts\blender\boutique\hero.py   -- --out out\store.png  --cam entrance --w 1920 --h 1080 --samples 128 --N 96 --shelf-N 56
```

Options common to both: `--power` (all lights together), `--exposure`, `--view` (`"Khronos PBR Neutral"` is the default and keeps product colours true; `AgX` is
the alternative), `--N` (smoothness of the table/hero bottles), `--save-blend file.blend`. `lineup.py` also has `--wall` (the glow behind the hero);
`hero.py` has `--emit` (glowing parts) and `--shelf-N` (smoothness of the many shelf bottles).

Rendering is on the CPU (Cycles + OpenImageDenoise), so no graphics card is needed. A 960x540 line-up takes about a minute on an i5-1145G7.

## Notes

- Units are metres, z is up, the shop front is at y = 0 and the shop runs towards +y. The page uses x, up, -y (`web_export.py` converts); on the page the shop front
  is z = 0 and the back wall z = -12.5.
- **Lettering is not exported.** The letters in the Blender scene use a Windows system serif (Constantia), which cannot be shipped with a web page, so the
  web export leaves every text object out and the page draws all lettering itself (`components/boutique/engine/signs.ts`). This is why renaming the house for the
  web needs no Blender run. For the pictures, the font should be replaced by a free (OFL) one before they are published anywhere.
- Light linking keeps the key lights off the backdrop in `lineup.py` (`light_to` in `blib.py`).
- Smell cannot be shown in a picture; the fragrance information on the page is notes and families as text, never a claim about scent.
- The bake stores light as `round(255 * (value / lmMax) ** (1 / 2.2))` and the page undoes it, so a re-bake with a different `lmMax` changes the manifest too (the pack
  script copies it across).
