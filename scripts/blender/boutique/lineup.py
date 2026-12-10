"""
The collection picture: the ten Satti Dior bottles on a dark marble stage, lit like a product commercial.

  blender -b -P scripts/blender/boutique/lineup.py -- --out <picture.png> [--w 1600] [--h 900] [--samples 128] [--exposure 0] [--power 1.0]
          [--N 96] [--save-blend scene.blend]

--power scales every light together (to find the right brightness quickly); --N is how many points round each bottle ring (96 is smooth, 40 is light).
"""
import argparse
import math
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import bpy  # noqa: E402

import blib as L  # noqa: E402
import bottles as B  # noqa: E402

# (bottle, x, y, z of the surface it stands on, turn in degrees): front row on the floor, a staggered row on the riser, the collector's edition
# on its own tall plinth at the back, so nothing stands in front of its pedestal.
RISER_Z, PLINTH_Z, HERO_Y = 0.045, 0.19, 0.24
LAYOUT = [
    ("B01", -0.340, -0.090, 0.0, -7), ("B03", -0.170, -0.090, 0.0, 6), ("B05", 0.0, -0.090, 0.0, 0), ("B07", 0.170, -0.090, 0.0, -5), ("B09", 0.340, -0.090, 0.0, 8),
    ("B02", -0.255, 0.065, RISER_Z, 9), ("B04", -0.085, 0.065, RISER_Z, -8), ("B06", 0.085, 0.065, RISER_Z, 6), ("B08", 0.255, 0.065, RISER_Z, -9),
    ("B10", 0.0, HERO_Y, PLINTH_Z, 0),
]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--w", type=int, default=1600)
    ap.add_argument("--h", type=int, default=900)
    ap.add_argument("--samples", type=int, default=128)
    ap.add_argument("--exposure", type=float, default=0.0)
    ap.add_argument("--power", type=float, default=1.0)
    ap.add_argument("--N", type=int, default=96)
    ap.add_argument("--view", default="", help='colour transform: "Khronos PBR Neutral" (default, truer product colours) or "AgX"')
    ap.add_argument("--wall", type=float, default=70.0, help="watts of the light that glows on the wall behind the hero")
    ap.add_argument("--save-blend", default="")
    args = ap.parse_args(L.script_args())

    bpy.ops.wm.read_factory_settings(use_empty=True)
    t0 = time.time()
    P = args.power

    # ---- the stage
    stage = L.col("Stage")
    back = L.col("Backdrop")
    floor_m = L.marble("Stage floor", base=(0.024, 0.024, 0.029), vein=(0.28, 0.26, 0.22), gold=(0.75, 0.56, 0.28), scale=1.8, rough=0.045, dark=True,
                       seed=3.0, gold_amt=0.26, coat=1.0, thin=0.24)
    dark_m = L.marble("Stage dark marble", base=(0.018, 0.018, 0.022), vein=(0.26, 0.24, 0.21), gold=(0.75, 0.56, 0.28), scale=5.0, rough=0.05,
                      dark=True, seed=4.0, gold_amt=0.28, coat=1.0, thin=0.24)
    wood_m = L.walnut("Stage walnut", dark=(0.022, 0.011, 0.005), light=(0.115, 0.058, 0.026))
    brass_m = L.metal("Stage brass", L.BRASS, 0.2)
    L.box("Stage floor", (3.2, 2.6, 0.06), (0, 0.1, -0.03), floor_m, c=stage)
    L.box("Riser", (0.70, 0.17, RISER_Z), (0, 0.065, RISER_Z / 2), dark_m, bevel_w=0.002, c=stage)
    L.box("Riser brass line", (0.704, 0.004, 0.005), (0, -0.0205, RISER_Z - 0.006), brass_m, c=stage)
    L.box("Riser brass base", (0.704, 0.004, 0.003), (0, -0.0205, 0.004), brass_m, c=stage)
    L.box("Plinth", (0.16, 0.16, PLINTH_Z), (0, HERO_Y, PLINTH_Z / 2), dark_m, bevel_w=0.002, c=stage)
    L.box("Plinth top plate", (0.172, 0.172, 0.006), (0, HERO_Y, PLINTH_Z - 0.001), brass_m, bevel_w=0.001, c=stage)
    L.box("Plinth brass line", (0.164, 0.004, 0.004), (0, HERO_Y - 0.0805, PLINTH_Z - 0.02), brass_m, c=stage)
    L.fluted("Backdrop", -1.6, 1.6, 0.0, 1.5, at=0.66, pitch=0.034, depth=0.012, mat=wood_m, axis="x", sign=-1.0, c=back)
    L.box("Backdrop wall", (3.3, 0.04, 1.5), (0, 0.682, 0.75), wood_m, c=back)

    # ---- the bottles
    bc = L.col("Bottles")
    for key, x, y, z, rot in LAYOUT:
        t1 = time.time()
        bt = B.build(key, args.N, bc)
        root = bt.root(bc)
        root.location = (x, y, z)
        root.rotation_euler = (0.0, 0.0, math.radians(rot))
        print("%s built in %.1fs (%d parts)" % (key, time.time() - t1, len(bt.parts)), flush=True)

    # ---- light. Light linking: the main lights shine on the stage and the bottles only; the wall has a light of its own, so it can be a deep warm
    # brown with a pool of glow behind the hero instead of a flat bright screen.
    L.world((0.006, 0.0055, 0.005), 1.0)
    lc = L.col("Lights")
    recv = bpy.data.collections.new("Lit by the main lights")
    recv.children.link(stage)
    recv.children.link(bc)
    for ob in (L.area("Key", (-1.2, -1.4, 1.0), (0, 0.05, 0.12), 1.2, 104 * P, (1.0, 0.94, 0.85), size_y=0.8, c=lc),
               L.area("Fill", (1.5, -1.2, 0.5), (0, 0.05, 0.12), 1.4, 26 * P, (0.82, 0.90, 1.0), size_y=1.0, c=lc),
               L.area("Top", (0.0, 0.0, 1.5), (0, 0.08, 0.0), 1.2, 36 * P, (1.0, 0.95, 0.88), c=lc),
               L.area("Rim left", (-0.66, 0.44, 0.24), (0.0, 0.05, 0.14), 0.09, 78 * P, (1.0, 0.82, 0.60), size_y=0.6, c=lc),
               L.area("Rim right", (0.66, 0.44, 0.24), (0.0, 0.05, 0.14), 0.09, 78 * P, (1.0, 0.90, 0.78), size_y=0.6, c=lc),
               L.spot("Hero spot", (0.10, -0.35, 1.05), (0.0, HERO_Y, PLINTH_Z + 0.12), 52 * P, 14.0, 0.5, L.WARM_SOFT, 0.03, c=lc)):
        L.light_to(ob, recv)
    L.light_to(L.spot("Wall glow", (0.0, 0.05, 1.25), (0.0, 0.66, 0.30), args.wall * P, 40.0, 0.95, (1.0, 0.72, 0.42), 0.10, c=lc), back)

    # ---- camera and render
    L.camera((0.0, -2.0, 0.22), (0.0, 0.05, 0.14), lens=80.0, fstop=8.0, focus=2.12)
    L.render_setup(args.w, args.h, args.samples, args.exposure, view=args.view or "Khronos PBR Neutral")
    print("scene ready in %.1fs" % (time.time() - t0), flush=True)
    if args.save_blend:
        bpy.ops.wm.save_as_mainfile(filepath=args.save_blend)
    L.render_to(args.out)
    print("done in %.1fs" % (time.time() - t0), flush=True)


main()
