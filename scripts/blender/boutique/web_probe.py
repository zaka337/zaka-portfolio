"""
Takes the picture the page uses for reflections: the whole shop seen from its middle in every direction (equirectangular, HDR).
Metal and glass in the page reflect this picture, bent to the room's box so a reflection moves when you walk.

  blender -b -P scripts/blender/boutique/web_probe.py -- --out renders/web_probe.hdr [--samples 96] [--width 1024] [--at 0 5.8 1.7]
"""
import argparse
import math
import os
import sys
import time
from types import SimpleNamespace

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import bpy  # noqa: E402

import blib as L  # noqa: E402
import bottles as B  # noqa: E402
import store as S  # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="renders/web_probe.hdr")
    ap.add_argument("--samples", type=int, default=96)
    ap.add_argument("--width", type=int, default=1024)
    ap.add_argument("--at", type=float, nargs=3, default=[0.0, 5.8, 1.7])
    ap.add_argument("--power", type=float, default=1.0)
    ap.add_argument("--emit", type=float, default=1.0)
    a = ap.parse_args(L.script_args())
    t0 = time.time()

    bpy.ops.wm.read_factory_settings(use_empty=True)
    B.set_lod(steps=2, text=False, inner=False, seg_cap=24, flute_n=48)
    S.build(SimpleNamespace(emit=a.emit, power=a.power, N=24, shelf_N=16))
    bpy.context.view_layer.update()
    print("[%5.1fs] built" % (time.time() - t0), flush=True)

    sc = bpy.context.scene
    L.render_setup(a.width, a.width // 2, a.samples, 0.0, view="Standard", clamp=60.0)
    sc.cycles.use_denoising = True
    cam = bpy.data.cameras.new("probe")
    cam.type = "PANO"
    cam.panorama_type = "EQUIRECTANGULAR"
    cam.clip_start = 0.02
    ob = bpy.data.objects.new("probe", cam)
    sc.collection.objects.link(ob)
    ob.location = tuple(a.at)
    # The picture's centre looks along +x and its right edge towards -y (Blender), which is how three.js lays out an equirectangular picture
    # (centre = the page's +x, right = the page's +z). Up is +z.
    ob.rotation_euler = (math.pi / 2, 0.0, -math.pi / 2)
    sc.camera = ob
    sc.render.image_settings.file_format = "HDR"
    sc.render.image_settings.color_depth = "32"
    sc.render.filepath = os.path.abspath(a.out)
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    bpy.ops.render.render(write_still=True)
    print("[%5.1fs] saved %s" % (time.time() - t0, a.out), flush=True)


main()
