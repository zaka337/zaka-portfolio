"""
The Satti Dior boutique interior, rendered from a named camera.

  blender -b -P scripts/blender/boutique/hero.py -- --out <picture.png> [--cam entrance|table|wall] [--w 1600] [--h 900] [--samples 128]
          [--exposure 0] [--power 1.0] [--emit 1.0] [--N 64] [--shelf-N 40] [--view "Khronos PBR Neutral"] [--save-blend scene.blend]

--power scales the spot and area lights; --emit scales the glowing parts (LED lines, back panels, the sign); --N is the ring detail of the table bottles,
--shelf-N that of the shelf bottles (they are many, so they are lighter).
"""
import argparse
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import bpy  # noqa: E402

import blib as L  # noqa: E402
import store as S  # noqa: E402

# name: (camera position, look-at point, lens in mm, f-stop, focus distance in m)
CAMERAS = {
    "entrance": ((0.0, 0.7, 1.62), (0.0, 8.0, 1.55), 22.0, 5.6, 6.0),
    "table": ((-2.1, 2.6, 1.55), (0.0, 6.4, 1.10), 32.0, 6.3, 4.6),
    "wall": ((2.4, 3.2, 1.55), (-4.6, 7.0, 2.0), 26.0, 5.6, 6.0),
    "sign": ((0.0, 7.5, 1.7), (0.0, 12.5, 2.3), 35.0, 5.6, 5.0),
    "shelf": ((-1.6, 4.0, 1.6), (-5.0, 4.8, 2.0), 35.0, 5.6, 3.6),
    "lounge": ((0.6, 8.3, 1.5), (-2.4, 10.9, 0.8), 28.0, 5.6, 4.0),
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--cam", default="entrance", choices=sorted(CAMERAS))
    ap.add_argument("--w", type=int, default=1600)
    ap.add_argument("--h", type=int, default=900)
    ap.add_argument("--samples", type=int, default=128)
    ap.add_argument("--exposure", type=float, default=0.0)
    ap.add_argument("--power", type=float, default=1.0)
    ap.add_argument("--emit", type=float, default=1.0)
    ap.add_argument("--N", type=int, default=64)
    ap.add_argument("--shelf-N", dest="shelf_N", type=int, default=40)
    ap.add_argument("--view", default="")
    ap.add_argument("--save-blend", default="")
    args = ap.parse_args(L.script_args())

    bpy.ops.wm.read_factory_settings(use_empty=True)
    t0 = time.time()
    S.build(args)
    print("store built in %.1fs (%d objects)" % (time.time() - t0, len(bpy.data.objects)), flush=True)

    loc, target, lens, fstop, focus = CAMERAS[args.cam]
    L.camera(loc, target, lens=lens, fstop=fstop, focus=focus, clip=(0.1, 80.0))
    L.render_setup(args.w, args.h, args.samples, args.exposure, view=args.view or "Khronos PBR Neutral")
    if args.save_blend:
        bpy.ops.wm.save_as_mainfile(filepath=args.save_blend)
    L.render_to(args.out)
    print("done in %.1fs" % (time.time() - t0), flush=True)


main()
