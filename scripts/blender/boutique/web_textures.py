"""
Bakes the colour pictures the page puts on surfaces. Light is not in them (web_bake.py bakes that); these are the materials' own colours.
  floor.png      the whole floor seen from above (1 cm per pixel by default), with its tile joints and veins
  walnut.png     a 1.2 m square of walnut, grain running up the picture
  nero.png       a 1.2 m square of black marble with gold veins
  champagne.png  a 1.2 m square of cream marble

  blender -b -P scripts/blender/boutique/web_textures.py -- --out renders/web_tex [--px-per-m 100] [--tile-px 1024]
"""
import argparse
import json
import os
import sys
from types import SimpleNamespace

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import bpy  # noqa: E402

import blib as L  # noqa: E402
import bottles as B  # noqa: E402
import store as S  # noqa: E402
import webx as X  # noqa: E402

HW, D = X.HW, X.D


def bake_to_png(ob, mat, w, h, path, uv_name):
    img = bpy.data.images.new("bake_" + os.path.basename(path), w, h, alpha=False)
    img.colorspace_settings.name = "sRGB"
    nt = mat.node_tree
    node = nt.nodes.new("ShaderNodeTexImage")
    node.image = img
    nt.nodes.active = node
    for o in bpy.data.objects:
        o.select_set(False)
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    ob.data.uv_layers.active = ob.data.uv_layers[uv_name]
    r = bpy.ops.object.bake(type="DIFFUSE", pass_filter={"COLOR"}, margin=0, use_clear=True, target="IMAGE_TEXTURES")
    img.filepath_raw = path
    img.file_format = "PNG"
    img.save()
    nt.nodes.remove(node)
    print("baked %s %dx%d %s" % (os.path.basename(path), w, h, r), flush=True)


def floor_uv(ob):
    """Floor top face: u runs along x over the room's width, v along y over its depth. Every other face is put out of the picture."""
    me = ob.data
    uv = me.uv_layers.new(name="BakeUV")
    m = ob.matrix_world
    for poly in me.polygons:
        up = (m.to_3x3() @ poly.normal).z > 0.9
        for li in poly.loop_indices:
            if up:
                p = m @ me.vertices[me.loops[li].vertex_index].co
                uv.data[li].uv = ((p.x + HW) / (2 * HW), p.y / D)
            else:
                uv.data[li].uv = (2.0, 2.0)


def swatch(name, mat, size, vertical):
    """A flat square with the material on it. vertical: stands in the x-z plane (grain up the picture); otherwise lies in x-y."""
    h = size / 2
    if vertical:
        verts = [(-h, 0, -h), (h, 0, -h), (h, 0, h), (-h, 0, h)]
    else:
        verts = [(-h, -h, 0), (h, -h, 0), (h, h, 0), (-h, h, 0)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], [(0, 1, 2, 3)])
    me.update()
    me.materials.append(mat)
    uv = me.uv_layers.new(name="BakeUV")
    for i, li in enumerate(me.polygons[0].loop_indices):
        uv.data[li].uv = [(0, 0), (1, 0), (1, 1), (0, 1)][i]
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="renders/web_tex")
    ap.add_argument("--px-per-m", dest="ppm", type=int, default=100)
    ap.add_argument("--tile-px", dest="tile", type=int, default=1024)
    a = ap.parse_args(L.script_args())
    out = os.path.abspath(a.out)
    os.makedirs(out, exist_ok=True)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    B.set_lod(steps=1, text=False, inner=False, seg_cap=8, flute_n=8)
    S.build(SimpleNamespace(emit=1.0, power=1.0, N=8, shelf_N=8))
    bpy.context.view_layer.update()
    for o in list(bpy.data.objects):
        if o.name != "Floor":
            bpy.data.objects.remove(o)
    L.render_setup(64, 64, 1, 0.0, view="Standard")
    bpy.context.scene.cycles.samples = 1
    mats = {m.name.split(".")[0]: m for m in bpy.data.materials}

    fl = bpy.data.objects["Floor"]
    floor_uv(fl)
    w, h = round(2 * HW * a.ppm), round(D * a.ppm)
    bake_to_png(fl, mats["Floor marble"], w, h, os.path.join(out, "floor.png"), "BakeUV")

    for fname, mname, vertical in (("walnut", "Walnut", True), ("nero", "Nero marble", False), ("champagne", "Champagne marble", False)):
        ob = swatch(fname, mats[mname], 1.2, vertical)
        bake_to_png(ob, mats[mname], a.tile, a.tile, os.path.join(out, fname + ".png"), "BakeUV")
        bpy.data.objects.remove(ob)

    json.dump({"floor": {"w": w, "h": h, "ppm": a.ppm, "origin": [-HW, 0.0], "size": [2 * HW, D]}, "tile": {"px": a.tile, "metres": 1.2}},
              open(os.path.join(out, "textures.json"), "w"))


main()
