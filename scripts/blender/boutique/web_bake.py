"""
Bakes the shop's light for the web page (see webx.py for the idea). One Blender run; it ends by saving a .blend that web_export.py reads.

  blender -b -P scripts/blender/boutique/web_bake.py -- --blend renders/web_scene.blend [--samples 96] [--floor-step 0.02] [--wall-step 0.05]
          [--power 1.0] [--emit 1.0] [--skip-bake]

--skip-bake builds and prepares everything without baking (a quick way to test the export). A quick bake test: --floor-step 0.25 --wall-step 0.25 --samples 8.
"""
import argparse
import json
import os
import sys
import time
from types import SimpleNamespace

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Matrix  # noqa: E402

import blib as L  # noqa: E402
import bottles as B  # noqa: E402
import store as S  # noqa: E402
import webx as X  # noqa: E402


def t(msg, t0=[time.time()]):
    print("[%7.1fs] %s" % (time.time() - t0[0], msg), flush=True)


def prepare_lit(dg):
    """Replaces every lit object by a copy cut into small triangles, in world space, with a point colour attribute to bake into.
    (The back wall's fluted walnut is not one of them: it takes its light from the back wall's grid instead.)"""
    todo = []
    for ob in list(bpy.data.objects):
        if ob.type != "MESH" or ob.hide_render or X.is_bottle_part(ob) or X.mat_key(ob) not in X.LIT or ob.name.startswith(("Back flutes", "Back backing")):
            continue
        bm = X.world_bmesh(ob, dg)
        X.split_sharp(bm)
        X.subdivide(bm, 0.05, 0.09)
        X.smooth_all(bm)
        todo.append((ob, bm))
    made = []
    for ob, bm in todo:
        name, mat, colls = ob.name, ob.data.materials[0], list(ob.users_collection)
        me = bpy.data.meshes.new("WEB " + name)
        bm.to_mesh(me)
        bm.free()
        me.materials.append(mat)
        at = me.color_attributes.new("Bake", "FLOAT_COLOR", "POINT")
        me.color_attributes.active_color = at
        new = bpy.data.objects.new("WEB " + name, me)
        for c in colls:
            c.objects.link(new)
        bpy.data.objects.remove(ob)
        made.append(new)
    return made


def make_planes(args, M):
    """Hides the room's boxes and puts a dense grid on each surface that the page draws as a picture."""
    made = []
    mats = {m.name.split(".")[0]: m for m in bpy.data.materials}
    for (name, origin, u, v, su, sv, normal, replaces, mat_name) in X.PLANES:
        for n in replaces:
            o = bpy.data.objects.get(n)
            if o is not None:
                o.hide_render = True
                o.hide_viewport = True
        step = args.floor_step if name == "floor" else args.wall_step
        ob = X.grid_mesh(name, origin, u, v, su, sv, step, normal, mats[mat_name])
        L.link(ob, L.col("Bake grids"))
        made.append(ob)
    return made


def make_probes():
    """One small sphere above every bottle: its colours say how much light the bottle stands in."""
    bm = bmesh.new()
    spans = []
    for pl in B.PLACEMENTS:
        x, y, z = pl["loc"]
        a = len(bm.verts)
        bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.012, matrix=Matrix.Translation((x, y, z + 0.19)))
        spans.append((a, len(bm.verts)))
    me = bpy.data.meshes.new("PROBES")
    bm.to_mesh(me)
    bm.free()
    mat = L.principled("Probe white", base=(0.8, 0.8, 0.8), rough=1.0)
    me.materials.append(mat)
    at = me.color_attributes.new("Bake", "FLOAT_COLOR", "POINT")
    me.color_attributes.active_color = at
    ob = bpy.data.objects.new("PROBES", me)
    L.link(ob, L.col("Bake probes"))
    return ob, spans


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--blend", default="renders/web_scene.blend")
    ap.add_argument("--samples", type=int, default=96)
    ap.add_argument("--floor-step", dest="floor_step", type=float, default=0.02)
    ap.add_argument("--wall-step", dest="wall_step", type=float, default=0.05)
    ap.add_argument("--power", type=float, default=1.0)
    ap.add_argument("--emit", type=float, default=1.0)
    ap.add_argument("--skip-bake", dest="skip_bake", action="store_true")
    a = ap.parse_args(L.script_args())

    bpy.ops.wm.read_factory_settings(use_empty=True)
    B.set_lod(steps=2, text=False, inner=False, seg_cap=24, flute_n=48)      # the bottles only have to cast light and shade here
    args = SimpleNamespace(emit=a.emit, power=a.power, N=24, shelf_N=16)
    M = S.build(args)
    bpy.context.view_layer.update()
    t("shop built: %d objects, %d bottles placed" % (len(bpy.data.objects), len(B.PLACEMENTS)))

    dg = bpy.context.evaluated_depsgraph_get()
    lit = prepare_lit(dg)
    t("lit objects cut up: %d objects, %d vertices" % (len(lit), sum(len(o.data.vertices) for o in lit)))
    planes = make_planes(a, M)
    t("grids: " + ", ".join("%s %d" % (o["plane"], len(o.data.vertices)) for o in planes))
    probes, spans = make_probes()
    t("probes: %d" % len(B.PLACEMENTS))

    sc = bpy.context.scene
    L.render_setup(64, 64, a.samples, 0.0, view="Standard")
    sc.cycles.samples = a.samples
    sc.cycles.use_adaptive_sampling = False
    sc.cycles.use_denoising = False
    sc.cycles.sample_clamp_indirect = 6.0
    sc.cycles.max_bounces, sc.cycles.diffuse_bounces, sc.cycles.glossy_bounces = 8, 4, 3

    if not a.skip_bake:
        bakes = lit + planes + [probes]
        bpy.ops.object.select_all(action="DESELECT")
        for ob in bakes:
            ob.select_set(True)
        bpy.context.view_layer.objects.active = bakes[0]
        n = sum(len(o.data.vertices) for o in bakes)
        t("baking %d objects, %d points, %d samples each" % (len(bakes), n, a.samples))
        r = bpy.ops.object.bake(type="DIFFUSE", pass_filter={"DIRECT", "INDIRECT"}, target="VERTEX_COLORS")
        t("bake: %s" % r)

    sc["placements"] = json.dumps(B.PLACEMENTS)
    sc["probe_spans"] = json.dumps(spans)
    sc["bake_samples"] = 0 if a.skip_bake else a.samples
    os.makedirs(os.path.dirname(os.path.abspath(a.blend)), exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(a.blend))
    t("saved " + a.blend)


main()
