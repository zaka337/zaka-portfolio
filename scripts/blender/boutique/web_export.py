"""
Writes the files the web page loads from the baked scene (web_bake.py makes the .blend). Nothing is baked or rendered here, so it takes seconds.

  blender -b renders/web_scene.blend -P scripts/blender/boutique/web_export.py -- --out renders/web_export

Writes to --out:
  static.json, static.bin   the room and furniture, one chunk per (material class, zone): quantised positions, normals, baked light (lit classes only)
  planes.json, plane_<name>.u8   the baked light of the six big surfaces, as raw RGB pictures (web pack script turns them into WebP)
  layout.json               every bottle placed in the shop (type, position, turn, size, the light it stands in)
Light is stored as  round(255 * (value / lmMax) ** (1 / 2.2)) ; the page undoes it. Coordinates are the page's: x, up, -y (Blender's y runs into the shop).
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
import webx as X  # noqa: E402

SKIP_NAMES = {"Wall back"}                       # hidden behind the back panel
CLASSES_OUT = {"walnut", "walnut_back", "dark_marble", "cream_marble", "leather", "rug", "shade", "letters", "brass", "gold", "gold_sign", "glass", "led",
               "panel", "sign", "cove", "downlight", "ring", "dark"}
ZONE_Y = 6.0


def t3(a):
    """Blender (x, y, z up) -> page (x, up, -y)."""
    a = np.asarray(a, dtype=np.float32)
    return np.stack([a[..., 0], a[..., 2], -a[..., 1]], axis=-1)


def arrays(me, want_col):
    me.calc_loop_triangles()
    n = len(me.vertices)
    pos = np.empty(n * 3, np.float32)
    me.vertices.foreach_get("co", pos)
    nor = np.empty(n * 3, np.float32)
    me.vertex_normals.foreach_get("vector", nor)
    nt = len(me.loop_triangles)
    tri = np.empty(nt * 3, np.int32)
    me.loop_triangles.foreach_get("vertices", tri)
    col = None
    if want_col and "Bake" in me.color_attributes:
        col = np.empty(n * 4, np.float32)
        me.color_attributes["Bake"].data.foreach_get("color", col)
        col = np.nan_to_num(col.reshape(-1, 4)[:, :3], nan=0.0, posinf=0.0, neginf=0.0)
    return pos.reshape(-1, 3), nor.reshape(-1, 3), tri.reshape(-1, 3), col


def smooth_cols(tri, col, iters=1, w=0.5):
    """Mixes every vertex colour with the mean of its neighbours (along triangle edges): takes the grain out of the bake."""
    if col is None or iters <= 0:
        return col
    a = np.concatenate([tri[:, 0], tri[:, 1], tri[:, 2], tri[:, 1], tri[:, 2], tri[:, 0]])
    b = np.concatenate([tri[:, 1], tri[:, 2], tri[:, 0], tri[:, 0], tri[:, 1], tri[:, 2]])
    for _ in range(iters):
        acc = np.zeros_like(col)
        cnt = np.zeros((len(col), 1), np.float32)
        np.add.at(acc, a, col[b])
        np.add.at(cnt, a, 1.0)
        mean = np.where(cnt > 0, acc / np.maximum(cnt, 1.0), col)
        col = (1.0 - w) * col + w * mean
    return col


def blur2d(img, passes=1):
    """A 5-tap binomial blur on both axes (edges repeat). img is (h, w, 3)."""
    k = np.array([1, 4, 6, 4, 1], np.float32) / 16.0
    for _ in range(passes):
        for axis in (0, 1):
            p = np.pad(img, [(2, 2) if i == axis else (0, 0) for i in range(3)], mode="edge")
            out = np.zeros_like(img)
            for i in range(5):
                sl = [slice(None)] * 3
                sl[axis] = slice(i, i + img.shape[axis])
                out += k[i] * p[tuple(sl)]
            img = out
    return img


def enc8(v, lm_max):
    return np.round(255.0 * np.clip(v / lm_max, 0.0, 1.0) ** (1.0 / 2.2)).astype(np.uint8)


def object_arrays(ob, dg, lit):
    if ob.name.startswith("WEB "):
        return arrays(ob.data, lit)
    bm = X.world_bmesh(ob, dg)
    X.split_sharp(bm)
    X.smooth_all(bm)
    me = bpy.data.meshes.new("tmp")
    bm.to_mesh(me)
    bm.free()
    out = arrays(me, False)
    bpy.data.meshes.remove(me)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="renders/web_export")
    a = ap.parse_args(L.script_args())
    out = os.path.abspath(a.out)
    os.makedirs(out, exist_ok=True)
    sc = bpy.context.scene
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()

    # ---- the chunks
    groups, skipped = {}, {}
    all_lit = []
    for ob in bpy.data.objects:
        if ob.type != "MESH" or X.is_bottle_part(ob) or ob.name.startswith(("BAKE", "PROBES")) or ob.name in SKIP_NAMES:
            continue
        if ob.hide_render:
            continue
        cls = X.mat_key(ob)
        if ob.name.startswith("Back flutes"):
            cls = "walnut_back"
        if cls not in CLASSES_OUT:
            skipped[cls] = skipped.get(cls, 0) + 1
            continue
        lit = cls in X.LIT
        pos, nor, tri, col = object_arrays(ob, dg, lit)
        if not len(tri):
            continue
        if lit and col is None:
            print("WARNING: no baked light on", ob.name, flush=True)
            col = np.full((len(pos), 3), 0.5, np.float32)
        if lit:
            col = smooth_cols(tri, col, iters=1, w=0.5)
            all_lit.append(col)
        c = pos.mean(0)
        zone = (1 if c[0] > 0 else 0, int(max(0, min(2, c[1] // ZONE_Y))))
        groups.setdefault((cls, zone), []).append((pos, nor, tri, col))
    if skipped:
        print("skipped classes:", skipped, flush=True)

    cat = np.concatenate(all_lit) if all_lit else np.zeros((1, 3), np.float32)
    lm_max = float(max(1.0, math.ceil(np.percentile(cat.max(axis=1), 99.9))))
    print("lit vertices %d, light p50 %.3f p99.9 %.3f max %.3f -> lmMax %.1f" % (len(cat), np.percentile(cat.mean(axis=1), 50), np.percentile(cat.max(axis=1), 99.9), cat.max(), lm_max), flush=True)

    blob = bytearray()

    def put(arr):
        while len(blob) % 4:
            blob.append(0)
        off = len(blob)
        blob.extend(np.ascontiguousarray(arr).tobytes())
        return off

    chunks, tot_v, tot_t = [], 0, 0
    for (cls, zone), parts in sorted(groups.items()):
        base, P, N, T, C = 0, [], [], [], []
        for pos, nor, tri, col in parts:
            P.append(pos)
            N.append(nor)
            T.append(tri + base)
            if col is not None:
                C.append(col)
            base += len(pos)
        P, N, T = np.concatenate(P), np.concatenate(N), np.concatenate(T)
        tp, tn = t3(P), t3(N)
        mn, mx = tp.min(0), tp.max(0)
        size = np.maximum(mx - mn, 1e-5)
        q = np.round((tp - mn) / size * 65535.0).astype(np.uint16)
        nrm = np.zeros((len(P), 4), np.int8)
        ln = np.maximum(np.linalg.norm(tn, axis=1, keepdims=True), 1e-6)
        nrm[:, :3] = np.round(np.clip(tn / ln, -1.0, 1.0) * 127.0)
        u32 = len(P) > 65535
        e = {"cls": cls, "zone": "%d%d" % zone, "n": int(len(P)), "m": int(len(T)), "u32": bool(u32), "min": [float(v) for v in mn], "size": [float(v) for v in size],
             "pos": put(q), "nor": put(nrm), "idx": put(T.astype(np.uint32 if u32 else np.uint16).reshape(-1))}
        if C:
            Cc = np.concatenate(C)
            rgba = np.full((len(P), 4), 255, np.uint8)
            rgba[:, :3] = enc8(Cc, lm_max)
            e["col"] = put(rgba)
        chunks.append(e)
        tot_v += len(P)
        tot_t += len(T)
    while len(blob) % 4:
        blob.append(0)
    open(os.path.join(out, "static.bin"), "wb").write(bytes(blob))
    json.dump({"lmMax": lm_max, "chunks": chunks}, open(os.path.join(out, "static.json"), "w"), separators=(",", ":"))
    print("static: %d chunks, %d vertices, %d triangles, %.2f MB" % (len(chunks), tot_v, tot_t, len(blob) / 1e6), flush=True)
    for cls in sorted({c["cls"] for c in chunks}):
        cs = [c for c in chunks if c["cls"] == cls]
        print("   %-13s %2d chunks %7d verts %7d tris" % (cls, len(cs), sum(c["n"] for c in cs), sum(c["m"] for c in cs)), flush=True)

    # ---- the six surfaces as pictures
    planes = {}
    for (name, origin, u, v, su, sv, normal, replaces, mat_name) in X.PLANES:
        ob = bpy.data.objects.get("BAKE " + name)
        if ob is None:
            continue
        nx, ny = ob["grid"]
        n = len(ob.data.vertices)
        col = np.empty(n * 4, np.float32)
        ob.data.color_attributes["Bake"].data.foreach_get("color", col)
        img = np.nan_to_num(col.reshape(-1, 4)[:, :3].reshape(ny + 1, nx + 1, 3), nan=0.0)
        img = blur2d(img, 2 if name == "floor" else 1)
        raw = enc8(img, lm_max)
        open(os.path.join(out, "plane_%s.u8" % name), "wb").write(raw.tobytes())
        planes[name] = {"w": int(nx + 1), "h": int(ny + 1), "origin": list(origin), "u": list(u), "v": list(v), "su": su, "sv": sv,
                        "mean": [round(float(x), 4) for x in img.reshape(-1, 3).mean(0)], "max": round(float(img.max()), 3)}
        print("plane %-8s %4d x %4d  mean %s max %.2f" % (name, nx + 1, ny + 1, planes[name]["mean"], img.max()), flush=True)
    json.dump({"lmMax": lm_max, "planes": planes}, open(os.path.join(out, "planes.json"), "w"), separators=(",", ":"))

    # ---- the bottles that stand in the shop, with the light each one stands in
    placements = json.loads(sc["placements"])
    spans = json.loads(sc["probe_spans"])
    probes = bpy.data.objects.get("PROBES")
    lights = None
    if probes is not None and "Bake" in probes.data.color_attributes and sc.get("bake_samples", 0):
        pc = np.empty(len(probes.data.vertices) * 4, np.float32)
        probes.data.color_attributes["Bake"].data.foreach_get("color", pc)
        pc = np.nan_to_num(pc.reshape(-1, 4)[:, :3])
        lights = [pc[a:b].mean(0) for (a, b) in spans]
    keys = sorted({p["key"] for p in placements})
    rows = []
    for i, p in enumerate(placements):
        x, y, z = p["loc"]
        lt = lights[i] if lights is not None else (1.0, 1.0, 1.0)
        rows.append([keys.index(p["key"]), round(x, 4), round(z, 4), round(-y, 4), round(p["rot"], 4), round(p["scale"], 3), round(float(lt[0]), 3), round(float(lt[1]), 3), round(float(lt[2]), 3), p["name"]])
    json.dump({"keys": keys, "cols": ["key", "x", "y", "z", "rot", "scale", "lr", "lg", "lb", "name"], "rows": rows, "baked": lights is not None},
              open(os.path.join(out, "layout.json"), "w"), separators=(",", ":"))
    if lights is not None:
        arr = np.array(lights)
        print("bottle light: mean %s min %.3f max %.3f" % (arr.mean(0).round(3), arr.min(), arr.max()), flush=True)
    print("layout: %d bottles" % len(rows), flush=True)


main()
