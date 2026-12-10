"""
Writes the ten bottles for the web page, twice each:
  light  (shelves, tables): few triangles, one solid mesh + one see-through mesh per bottle, material in vertex data   -> bottles_near.* and bottles_far.*
  detail (the close-up view): every part separate with its own material numbers                                     -> bottle_<key>.json / bottle_<key>.bin

  blender -b -P scripts/blender/boutique/web_bottles.py -- --out renders/web_bottles

Bottles are written in the page's axes (x, up, -y) with the origin in the middle of the base; the label side faces +z.
"""
import argparse
import json
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import bpy  # noqa: E402
import numpy as np  # noqa: E402

import blib as L  # noqa: E402
import bottles as B  # noqa: E402
import webx as X  # noqa: E402

# materials whose colour comes from a procedural node tree: (colour, metal, rough)
FALLBACK = {"Cap walnut": ((0.07, 0.035, 0.016), 0.0, 0.34)}


def mat_info(m):
    """Reads one material into plain numbers: role (glass / solid), linear colour, metal, rough, ior, whether it is clear."""
    name = m.name.split(".")[0]
    bsdf = next((n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if bsdf is None:
        return {"name": name, "role": "solid", "col": [0.5, 0.5, 0.5], "metal": 0.0, "rough": 0.5, "ior": 1.5}
    col = bsdf.inputs["Base Color"].default_value
    info = {"name": name, "col": [round(col[0], 4), round(col[1], 4), round(col[2], 4)], "metal": round(float(bsdf.inputs["Metallic"].default_value), 3),
            "rough": round(float(bsdf.inputs["Roughness"].default_value), 3), "ior": round(float(bsdf.inputs["IOR"].default_value), 3)}
    if name in FALLBACK:
        c, mt, rg = FALLBACK[name]
        info.update(col=list(c), metal=mt, rough=rg)
    trans = float(bsdf.inputs["Transmission Weight"].default_value)
    info["role"] = "glass" if trans > 0.5 else "solid"
    if info["role"] == "glass":
        info["clear"] = bool(min(info["col"]) > 0.7)
        info["liquid"] = name.endswith("liquid")
    return info


def part_arrays(ob, dg):
    bm = X.world_bmesh(ob, dg)
    X.split_sharp(bm, math.radians(40.0))
    X.smooth_all(bm)
    me = bpy.data.meshes.new("tmp")
    bm.to_mesh(me)
    bm.free()
    me.calc_loop_triangles()
    n = len(me.vertices)
    pos = np.empty(n * 3, np.float32)
    me.vertices.foreach_get("co", pos)
    nor = np.empty(n * 3, np.float32)
    me.vertex_normals.foreach_get("vector", nor)
    tri = np.empty(len(me.loop_triangles) * 3, np.int32)
    me.loop_triangles.foreach_get("vertices", tri)
    bpy.data.meshes.remove(me)
    pos = pos.reshape(-1, 3)
    nor = nor.reshape(-1, 3)
    t3 = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], axis=1).astype(np.float32)
    return t3(pos), t3(nor), tri.reshape(-1, 3)


def srgb8(c):
    c = np.clip(np.asarray(c, np.float32), 0.0, 1.0)
    return np.round(255.0 * np.where(c <= 0.0031308, c * 12.92, 1.055 * np.power(c, 1 / 2.4) - 0.055)).astype(np.uint8)


def build_bottle(key, N):
    bt = B.build(key, N, L.col("tmp"))
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    parts = []
    for ob in bt.parts:
        if not ob.data.materials:
            continue
        info = mat_info(ob.data.materials[0])
        pos, nor, tri = part_arrays(ob, dg)
        if len(tri) == 0:
            continue
        parts.append((ob.name, info, pos, nor, tri))
    for ob in bt.parts:
        bpy.data.objects.remove(ob)
    return bt, parts


def merge(items):
    P, N, T, A, M, base = [], [], [], [], [], 0
    for (pos, nor, tri, alb, mr) in items:
        P.append(pos)
        N.append(nor)
        T.append(tri + base)
        A.append(np.tile(alb, (len(pos), 1)))
        M.append(np.tile(mr, (len(pos), 1)))
        base += len(pos)
    if not P:
        return None
    return np.concatenate(P), np.concatenate(N), np.concatenate(T), np.concatenate(A), np.concatenate(M)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="renders/web_bottles")
    ap.add_argument("--light-n", dest="light_n", type=int, default=24)
    ap.add_argument("--detail-n", dest="detail_n", type=int, default=72)
    a = ap.parse_args(L.script_args())
    out = os.path.abspath(a.out)
    os.makedirs(out, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)

    # the shelf versions: a near one and a far one (the page picks by distance)
    LIGHT = {"near": dict(steps=2, text=False, inner=False, seg_cap=a.light_n, flute_n=max(a.light_n, 48)),
             "far": dict(steps=1, text=False, inner=False, seg_cap=10, flute_n=14)}
    metas = {k: {"bottles": {}} for k in LIGHT}
    blobs = {k: bytearray() for k in LIGHT}

    def put(blob, arr):
        while len(blob) % 4:
            blob.append(0)
        off = len(blob)
        blob.extend(np.ascontiguousarray(arr).tobytes())
        return off

    def light_version(tag, key):
        B.set_lod(**LIGHT[tag])
        bt, parts = build_bottle(key, LIGHT[tag]["seg_cap"])
        solid, clear = [], []
        for (name, info, pos, nor, tri) in parts:
            if info["role"] == "glass" and info.get("clear") and not info.get("liquid"):
                clear.append((pos, nor, tri, srgb8(info["col"]).reshape(1, 3), np.zeros((1, 2), np.uint8)))
                continue
            flag = 255 if info["role"] == "glass" else 0                 # tinted glass and liquid glow when the shelf is lit from behind
            rough = 0.08 if info["role"] == "glass" else info["rough"]
            solid.append((pos, nor, tri, srgb8(info["col"]).reshape(1, 3), np.array([[round(255 * info["metal"]), round(255 * rough), flag]], np.uint8)))
        e = {"height": bt.height, "halfW": bt.half_w, "name": bt.name}
        blob1 = blobs[tag]
        for label, items in (("solid", solid), ("clear", clear)):
            m = merge(items)
            if m is None:
                continue
            pos, nor, tri, alb, mr = m
            nrm = np.zeros((len(pos), 4), np.int8)
            nrm[:, :3] = np.round(np.clip(nor, -1, 1) * 127)
            aa = np.zeros((len(pos), 4), np.uint8)
            aa[:, :3] = alb
            am = np.zeros((len(pos), 4), np.uint8)
            if label == "solid":
                am[:, :mr.shape[1]] = mr
            e[label] = {"n": int(len(pos)), "m": int(len(tri)), "pos": put(blob1, pos.astype(np.float32)), "nor": put(blob1, nrm), "alb": put(blob1, aa), "mr": put(blob1, am),
                        "idx": put(blob1, tri.astype(np.uint16).reshape(-1))}
        metas[tag]["bottles"][key] = e
        print("%-5s  %s  solid %s  clear %s" % (tag, key, e.get("solid", {}).get("m", 0), e.get("clear", {}).get("m", 0)), flush=True)

    for key in B.ALL:
        for tag in LIGHT:
            light_version(tag, key)

        # ---- detail version, one file per bottle
        B.set_lod(steps=3, text=False, inner=True, seg_cap=64, flute_n=96)
        bt, parts = build_bottle(key, a.detail_n)
        blob, plist, tris = bytearray(), [], 0
        for (name, info, pos, nor, tri) in parts:
            nrm = np.zeros((len(pos), 4), np.int16)
            nrm[:, :3] = np.round(np.clip(nor, -1, 1) * 32767)
            u32 = len(pos) > 65535
            p = dict(info)
            p.update(part=name, n=int(len(pos)), m=int(len(tri)), u32=bool(u32), pos=put(blob, pos.astype(np.float32)), nor=put(blob, nrm),
                     idx=put(blob, tri.astype(np.uint32 if u32 else np.uint16).reshape(-1)))
            plist.append(p)
            tris += len(tri)
        while len(blob) % 4:
            blob.append(0)
        open(os.path.join(out, "bottle_%s.bin" % key), "wb").write(bytes(blob))
        json.dump({"key": key, "name": bt.name, "height": bt.height, "halfW": bt.half_w, "parts": plist}, open(os.path.join(out, "bottle_%s.json" % key), "w"), separators=(",", ":"))
        print("detail %s  %d parts %d triangles %.2f MB" % (key, len(plist), tris, len(blob) / 1e6), flush=True)

    for tag in LIGHT:
        open(os.path.join(out, "bottles_%s.bin" % tag), "wb").write(bytes(blobs[tag]))
        json.dump(metas[tag], open(os.path.join(out, "bottles_%s.json" % tag), "w"), separators=(",", ":"))
        print("light bottles %s: %.2f MB" % (tag, len(blobs[tag]) / 1e6), flush=True)


main()
