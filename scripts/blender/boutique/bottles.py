"""
The ten bottles of the Satti Dior collection, modelled from numbers. No bottle is a recoloured copy of another: each has its own outline,
glass (or metal / porcelain), liquid, cap, collar and finish.

How a bottle is made
  * An outline is a short list of key points (half-width a, height z, depth/width ratio, squareness exponent, corner radius), in mm via K().
    Rounded corners are cut into it (fillet), and it is spun into rings of N points each (make_ring): a ring is an oval, a rounded
    rectangle or a faceted polygon, depending on the squareness exponent and N. Rings can twist and flute.
  * Clear and coloured bottles are hollow: the inner outline is the outer one moved in by the wall thickness (offset_profile),
    with a thick glass base. The liquid is a separate solid inside the cavity with a hair of air round it, filled to a level.
  * Caps, collars and solid bottles use the same rings, without a cavity.
"""
import math

import bpy

import blib as L
from blib import MM

# Detail switches: the pictures use the defaults; the web export builds the same bottles lighter (fewer arc steps, no lettering, no inner glass shell).
LOD = {"steps": 4, "text": True, "inner": True, "seg_cap": 64, "flute_n": 128}
# Every bottle put in the shop, in the order it was made: key, name, location, turn about z, scale (read by web_export.py)
PLACEMENTS = []


def set_lod(steps=4, text=True, inner=True, seg_cap=64, flute_n=128):
    LOD.update(steps=steps, text=text, inner=inner, seg_cap=seg_cap, flute_n=flute_n)


def place(bt, name, loc, rot_z=0.0, scale=1.0):
    PLACEMENTS.append({"key": bt.key, "name": name, "loc": [float(v) for v in loc], "rot": float(rot_z), "scale": float(scale)})


# ---------------------------------------------------------------- outlines
def K(a, z, asp=1.0, e=2.0, r=0.0):
    """One key point of an outline (all in mm): half-width a, height z, depth/width ratio, squareness (2 = oval, 6 = rounded rectangle), corner radius."""
    return (a * MM, z * MM, a * asp * MM, e, r * MM)


def arc(cx, cz, ra, rz, p0, p1, n, asp=(1.0, 1.0), e=(2.0, 2.0), r_last=0.0):
    """Key points along an ellipse in the (a, z) plane: a = cx + ra cos t, z = cz + rz sin t, t from p0 to p1 degrees. Shape blends from asp[0], e[0] to asp[1], e[1]."""
    out = []
    for i in range(n + 1):
        u = i / n
        t = math.radians(p0 + (p1 - p0) * u)
        out.append(K(cx + ra * math.cos(t), cz + rz * math.sin(t), asp[0] + (asp[1] - asp[0]) * u, e[0] + (e[1] - e[0]) * u, r_last if i == n else 0.0))
    return out


def ribs(a0, z0, z1, amp, n, step=1.0):
    """Key points of a ribbed side: n rounded ribs between z0 and z1."""
    out, z = [], z0
    while z <= z1 + 1e-9:
        out.append(K(a0 + amp * math.sin(2 * math.pi * n * (z - z0) / (z1 - z0)), z))
        z += step
    return out


def fillet(kps, steps=4):
    """Replaces every key point that has a corner radius by an arc. Returns plain (a, z, b, e) points."""
    out = []
    n = len(kps)
    for i, (a, z, b, e, r) in enumerate(kps):
        if i == 0 or i == n - 1 or r <= 1e-7:
            out.append((a, z, b, e))
            continue
        p0, p2 = kps[i - 1], kps[i + 1]
        v1, v2 = (p0[0] - a, p0[1] - z), (p2[0] - a, p2[1] - z)
        l1, l2 = math.hypot(*v1), math.hypot(*v2)
        if l1 < 1e-9 or l2 < 1e-9:
            out.append((a, z, b, e))
            continue
        u1, u2 = (v1[0] / l1, v1[1] / l1), (v2[0] / l2, v2[1] / l2)
        ang = math.acos(max(-1.0, min(1.0, u1[0] * u2[0] + u1[1] * u2[1])))
        if ang < 0.02 or ang > math.pi - 0.02:
            out.append((a, z, b, e))
            continue
        t = math.tan(ang / 2)
        d = min(r / t, l1 * 0.5, l2 * 0.5)
        reff = d * t
        bis = (u1[0] + u2[0], u1[1] + u2[1])
        bl = math.hypot(*bis)
        bis = (bis[0] / bl, bis[1] / bl)
        dc = reff / math.sin(ang / 2)
        cx, cz = a + bis[0] * dc, z + bis[1] * dc
        t1, t2 = (a + u1[0] * d, z + u1[1] * d), (a + u2[0] * d, z + u2[1] * d)
        a1, a2 = math.atan2(t1[1] - cz, t1[0] - cx), math.atan2(t2[1] - cz, t2[0] - cx)
        da = a2 - a1
        while da > math.pi:
            da -= 2 * math.pi
        while da < -math.pi:
            da += 2 * math.pi
        for k in range(steps + 1):
            tt = a1 + da * k / steps
            out.append((cx + reff * math.cos(tt), cz + reff * math.sin(tt), b, e))
    clean = [out[0]]
    for q in out[1:]:
        if abs(q[0] - clean[-1][0]) + abs(q[1] - clean[-1][1]) > 1e-7:
            clean.append(q)
    return clean


def _unit(dx, dz):
    ln = math.hypot(dx, dz)
    return (dx / ln, dz / ln) if ln > 1e-12 else (0.0, 0.0)


def offset_profile(kps, d):
    """Moves an outline to its left by d (mitred corners). The left of an outer outline is into the glass, the left of an inner (cavity) outline is into the cavity."""
    n = len(kps)
    out = []
    for i, (a, z, b, e, r) in enumerate(kps):
        normals = []
        if i > 0:
            u = _unit(a - kps[i - 1][0], z - kps[i - 1][1])
            normals.append((-u[1], u[0]))
        if i < n - 1:
            u = _unit(kps[i + 1][0] - a, kps[i + 1][1] - z)
            normals.append((-u[1], u[0]))
        if len(normals) == 2:
            (n1x, n1z), (n2x, n2z) = normals
            den = max(1.0 + n1x * n2x + n1z * n2z, 0.35)
            mx, mz = (n1x + n2x) / den, (n1z + n2z) / den
        else:
            mx, mz = normals[0]
        na, nz = max(a + d * mx, 0.4 * MM), z + d * mz
        out.append((na, nz, max(b - (a - na), 0.4 * MM), e, max(r - d, 0.0)))
    return out


def clip_z(kps, zc):
    """Cuts an outline off at height zc (the surface of the liquid)."""
    out = [kps[0]]
    for i in range(1, len(kps)):
        a0, z0, b0, e0, _ = kps[i - 1]
        a1, z1, b1, e1, r1 = kps[i]
        if z1 <= zc:
            out.append(kps[i])
            continue
        if z1 > z0:
            t = (zc - z0) / (z1 - z0)
            out.append((a0 + (a1 - a0) * t, zc, b0 + (b1 - b0) * t, e0 + (e1 - e0) * t, 0.0))
        break
    return out


# ---------------------------------------------------------------- rings and meshes
def make_ring(a, b, e, z, N, twist=0.0, flute=(0, 0.0)):
    pts = []
    k = 2.0 / e
    ct, st = math.cos(twist), math.sin(twist)
    for i in range(N):
        t = 2.0 * math.pi * i / N
        c, s = math.cos(t), math.sin(t)
        x = a * math.copysign(abs(c) ** k, c)
        y = b * math.copysign(abs(s) ** k, s)
        if flute[0]:
            m = 1.0 + flute[1] * math.cos(flute[0] * t)
            x *= m
            y *= m
        if twist:
            x, y = x * ct - y * st, x * st + y * ct
        pts.append((x, y, z))
    return pts


def rings_mesh(name, rings, N, mat, caps=True, smooth=True, loop=False, c=None):
    verts = [p for ring in rings for p in ring]
    faces = []
    count = len(rings)
    for k in range(count - 1 + (1 if loop else 0)):
        i0, i1 = k * N, ((k + 1) % count) * N
        for i in range(N):
            j = (i + 1) % N
            faces.append((i0 + i, i0 + j, i1 + j, i1 + i))
    if caps and not loop:
        faces.append(tuple(range(N)))
        faces.append(tuple(range((count - 1) * N, count * N)))
    return L.finish(name, verts, faces, mat, smooth=smooth, c=c)


def _rings(pts, N, z0, twist, flute):
    return [make_ring(a, b, e, z + z0 * MM, N, twist * z, flute) for (a, z, b, e) in pts]


def vessel(name, outer, N, glass_mat, liquid_mat=None, wall=3.0, base_t=9.0, fill_z=None, gap=0.35, z0=0.0, twist=0.0, flute=(0, 0.0),
           smooth=True, c=None, steps=None):
    """Hollow glass with a thick base, and the liquid inside it. Returns (glass object, liquid object or None)."""
    steps = steps or LOD["steps"]
    wall, base_t, gap = wall * MM, base_t * MM, gap * MM
    inner = [(a, max(z, base_t), b, e, r) for (a, z, b, e, r) in offset_profile(outer, wall)]
    ro = _rings(fillet(outer, steps), N, z0, twist, flute)
    ri = _rings(fillet(inner, steps), N, z0, twist, flute)
    g = rings_mesh(name + " glass", (ro + ri[::-1]) if LOD["inner"] else ro, N, glass_mat, True, smooth, False, c)
    liq = None
    if liquid_mat is not None and fill_z is not None:
        lq = clip_z(offset_profile(inner, gap), fill_z * MM)
        liq = rings_mesh(name + " liquid", _rings(fillet(lq, steps), N, z0, twist, flute), N, liquid_mat, True, smooth, False, c)
    return g, liq


def solid(name, kps, N, mat, z0=0.0, twist=0.0, flute=(0, 0.0), smooth=True, c=None, steps=None, fil=True):
    pts = fillet(kps, steps or LOD["steps"]) if fil else [(a, z, b, e) for (a, z, b, e, r) in kps]
    return rings_mesh(name, _rings(pts, N, z0, twist, flute), N, mat, True, smooth, False, c)


def ring_band(name, kps, N, mat, z0=0.0, smooth=True, c=None, steps=3):
    """A hollow ring (a collar or a band): the outline is a closed section spun round."""
    steps = min(steps, LOD["steps"])
    return rings_mesh(name, _rings(fillet(kps, steps), N, z0, 0.0, (0, 0.0)), N, mat, False, smooth, True, c)


# ---------------------------------------------------------------- materials shared by the bottles
_M = {}


def M(key):
    if key not in _M:
        _M[key] = _make(key)
    return _M[key]


def _make(key):
    if key == "gold":
        return L.metal("Gold polished", L.GOLD, 0.12)
    if key == "gold_satin":
        return L.metal("Gold brushed", (0.95, 0.76, 0.42), 0.30)
    if key == "brass":
        return L.metal("Brass", L.BRASS, 0.26)
    if key == "rosegold":
        return L.metal("Rose gold", (0.96, 0.62, 0.50), 0.14)
    if key == "chrome":
        return L.metal("Chrome", (0.92, 0.92, 0.94), 0.05)
    if key == "steel":
        return L.metal("Steel brushed", (0.62, 0.63, 0.66), 0.30)
    if key == "black_lacquer":
        return L.principled("Black lacquer", base=(0.007, 0.007, 0.009), rough=0.05, coat=1.0, coat_r=0.02)
    if key == "black_matte":
        return L.principled("Black matte", base=(0.012, 0.012, 0.014), rough=0.5)
    if key == "porcelain":
        return L.principled("White porcelain", base=(0.86, 0.85, 0.81), rough=0.12, coat=0.6, coat_r=0.03)
    if key == "paper":
        return L.principled("Label paper", base=(0.88, 0.84, 0.74), rough=0.7)
    if key == "silver_label":
        return L.metal("Silver foil", (0.85, 0.86, 0.88), 0.22)
    if key == "walnut_cap":
        return L.walnut("Cap walnut", dark=(0.030, 0.014, 0.006), light=(0.13, 0.062, 0.028), rough=0.34, coat=0.08, stretch=(60.0, 60.0, 6.0), seed=2.0)
    raise KeyError(key)


# ---------------------------------------------------------------- the ten designs
class Bottle:
    def __init__(self, key, name, parts, height, half_w):
        self.key, self.name, self.parts, self.height, self.half_w = key, name, parts, height, half_w
        self.empty = None

    def root(self, c=None):
        """An empty at the bottle's base; every part hangs from it, so moving the empty moves the bottle."""
        e = bpy.data.objects.new(self.name, None)
        e.empty_display_type = "PLAIN_AXES"
        e.empty_display_size = 0.01
        L.link(e, c)
        for p in self.parts:
            p.parent = e
        self.empty = e
        return e

    def hide(self):
        for p in self.parts:
            p.hide_render = True
            p.hide_viewport = True


def clone(bt, name, loc, rot_z=0.0, scale=1.0, c=None):
    """A copy that shares the same meshes and materials (cheap): used to fill shelves."""
    e = bpy.data.objects.new(name, None)
    e.empty_display_type = "PLAIN_AXES"
    e.empty_display_size = 0.01
    L.link(e, c)
    e.location = loc
    e.rotation_euler = (0.0, 0.0, rot_z)
    e.scale = (scale, scale, scale)
    place(bt, name, loc, rot_z, scale)
    for p in bt.parts:
        q = bpy.data.objects.new(p.name + " " + name, p.data)
        q.location, q.rotation_euler, q.scale = p.location, p.rotation_euler, p.scale
        q.parent = e
        L.link(q, c)
    return e


def _label(p, key, c, half_depth_mm, z_mm, w_mm, h_mm, mat="paper", no=None, name_mat="gold", no_mat="black_matte", size=3.0):
    """A flat label on the front (-y) of a bottle, with the house name and a number in raised letters."""
    y = -(half_depth_mm + 0.13) * MM
    p.append(L.box(key + " label", (w_mm * MM, 0.25 * MM, h_mm * MM), (0, y, z_mm * MM), M(mat), c=c))
    if not LOD["text"]:
        return
    p.append(L.text3d(key + " name", L.BRAND, size * MM, (0, y - 0.2 * MM, (z_mm + h_mm * 0.18) * MM), M(name_mat), extrude=0.25 * MM, bevel_d=0.04 * MM,
                      spacing=1.35, c=c))
    if no:
        p.append(L.text3d(key + " no", no, size * 0.62 * MM, (0, y - 0.2 * MM, (z_mm - h_mm * 0.22) * MM), M(no_mat),
                          extrude=0.2 * MM, bevel_d=0.03 * MM, spacing=1.2, c=c))


def b01(N, c):
    """Clear rectangular tablet: thick-based clear glass, a smoked-glass cap, a brass band."""
    p = []
    glass, liq = L.glass("B01 glass", (0.96, 0.99, 0.99)), L.liquid("B01 liquid", (0.97, 0.94, 0.80))
    outer = [K(18, 0, .58, 6.5), K(27, 0, .58, 6.5, 2.4), K(27, 76, .58, 6.5, 3.4), K(10.5, 76, 1, 2, 1.0), K(10.5, 84, 1, 2)]
    p += [o for o in vessel("B01 body", outer, N, glass, liq, wall=3.2, base_t=12, fill_z=66, c=c) if o is not None]
    smoked = L.glass("B01 smoked glass", (0.10, 0.10, 0.12), shadow=(0.25, 0.25, 0.28))
    p.append(solid("B01 cap", [K(13.5, 84, .8, 4.5), K(15, 84, .8, 4.5, .9), K(15, 106, .8, 4.5, 2.4), K(13, 106, .8, 4.5)], N, smoked, c=c))
    p.append(ring_band("B01 band", [K(14.2, 84, .8, 4.5), K(15.5, 84, .8, 4.5, .4), K(15.5, 88.5, .8, 4.5, .4), K(14.2, 88.5, .8, 4.5)], N, M("brass"), c=c))
    _label(p, "B01", c, 27 * .58, 38, 24, 24, no="No. 01")
    return Bottle("B01", "Bottle 01 Tablet", p, 106 * MM, 27 * MM)


def b02(N, c):
    """Black lacquer: a tapered slab with a matte black cap, a gold collar and a gold stripe."""
    p = []
    lac, matte, gold = M("black_lacquer"), M("black_matte"), M("gold")
    p.append(solid("B02 body", [K(15, 0, .6, 5.5), K(24, 0, .6, 5.5, 2.2), K(22.6, 88, .6, 5.5, 6.0), K(12, 98, 1, 2, 2.0), K(12, 102, 1, 2)], N, lac, c=c))
    p.append(solid("B02 cap", [K(12.5, 102, 1, 2), K(15.5, 102, 1, 2, .8), K(15.5, 128, 1, 2, 1.8), K(13, 128, 1, 2)], N, matte, c=c))
    p.append(ring_band("B02 collar", [K(13, 100, 1, 2), K(16.1, 100, 1, 2, .4), K(16.1, 105, 1, 2, .4), K(13, 105, 1, 2)], N, gold, c=c))
    p.append(L.box("B02 stripe", (6 * MM, 0.25 * MM, 52 * MM), (0, -(23.3 * .6 + .13) * MM, 46 * MM), gold, c=c))
    return Bottle("B02", "Bottle 02 Obsidian", p, 128 * MM, 24 * MM)


def b03(N, c):
    """Amber apothecary: round amber glass, dark liquid, a walnut cap with a brass ring, a paper band."""
    p = []
    glass, liq = L.glass("B03 amber glass", (0.55, 0.20, 0.035), shadow=(0.75, 0.42, 0.14)), L.liquid("B03 liquid", (0.50, 0.16, 0.02))
    outer = [K(18, 0), K(31, 0, 1, 2, 3.0)] + arc(12.5, 56, 18.5, 32, 0, 90, 16, r_last=4.0) + [K(12.5, 100)]
    p += [o for o in vessel("B03 body", outer, N, glass, liq, wall=2.6, base_t=8, fill_z=50, c=c) if o is not None]
    p.append(solid("B03 cap", [K(12.5, 100), K(15.5, 100, 1, 2, .6), K(15.5, 127.5, 1, 2, 4.0), K(10, 127.5)], N, M("walnut_cap"), c=c))
    p.append(ring_band("B03 ring", [K(12.7, 96), K(14.3, 96, 1, 2, .4), K(14.3, 101.5, 1, 2, .4), K(12.7, 101.5)], N, M("brass"), c=c))
    p.append(ring_band("B03 label band", [K(31, 18), K(31.35, 18, 1, 2, .1), K(31.35, 42, 1, 2, .1), K(31, 42)], N, M("paper"), c=c))
    wrap = (31.35 * MM, 31.35 * MM, 2.0)       # the label band is a cylinder: the letters follow it
    if LOD["text"]:
        p.append(L.text3d("B03 name", L.BRAND, 4.2 * MM, (0, -31.55 * MM, 32 * MM), M("black_matte"), extrude=.25 * MM, bevel_d=.04 * MM, spacing=1.35, c=c, surf=wrap))
    if LOD["text"]:
        p.append(L.text3d("B03 no", "No. 03", 2.4 * MM, (0, -31.55 * MM, 24 * MM), M("gold"), extrude=.2 * MM, bevel_d=.03 * MM, spacing=1.2, c=c, surf=wrap))
    return Bottle("B03", "Bottle 03 Amber", p, 127.5 * MM, 31 * MM)


def b04(N, c):
    """Minimalist white: one porcelain-white oval, a flush cap, a hair of gold."""
    p = []
    por, gold = M("porcelain"), M("gold")
    p.append(solid("B04 body", [K(12, 0, .62, 2.4), K(24, 0, .62, 2.4, 2.5), K(24, 96, .62, 2.4, 9.0), K(13, 102, .9, 2.1)], N, por, c=c))
    p.append(solid("B04 cap", [K(12, 102, .9, 2.1), K(13.2, 102, .9, 2.1, .5), K(13.2, 119, .9, 2.1, 1.6), K(10, 119, .9, 2.1)], N, por, c=c))
    p.append(ring_band("B04 line", [K(12.9, 102, .9, 2.1), K(13.6, 102, .9, 2.1, .2), K(13.6, 103.4, .9, 2.1, .2), K(12.9, 103.4, .9, 2.1)], N, gold, c=c))
    oval = (24 * MM, 24 * .62 * MM, 2.4)       # the body's cross-section: the letters follow its curve
    if LOD["text"]:
        p.append(L.text3d("B04 name", L.BRAND, 3.4 * MM, (0, -(24 * .62 + .15) * MM, 52 * MM), gold, extrude=.2 * MM, bevel_d=.03 * MM, spacing=1.4, c=c, surf=oval))
    if LOD["text"]:
        p.append(L.text3d("B04 no", "No. 04", 2.0 * MM, (0, -(24 * .62 + .15) * MM, 45 * MM), gold, extrude=.2 * MM, bevel_d=.03 * MM, spacing=1.2, c=c, surf=oval))
    return Bottle("B04", "Bottle 04 White", p, 119 * MM, 24 * MM)


def b05(N, c):
    """Gold metal: a ribbed brushed-gold column with a polished gold cap and a black ring."""
    p = []
    body = [K(14, 0), K(22, 0, 1, 2, 2.5)] + ribs(22, 6, 76, 0.7, 6) + [K(22, 80, 1, 2, 3.0), K(13, 88, 1, 2, 2.0), K(13, 92)]
    p.append(solid("B05 body", body, N, M("gold_satin"), c=c, steps=3))
    p.append(solid("B05 cap", [K(12.5, 92), K(15.5, 92, 1, 2, .5), K(15.5, 112, 1, 2, 1.8), K(13, 112)], N, M("gold"), c=c))
    p.append(ring_band("B05 ring", [K(13.8, 90), K(15.9, 90, 1, 2, .3), K(15.9, 92.8, 1, 2, .3), K(13.8, 92.8)], N, M("black_matte"), c=c))
    return Bottle("B05", "Bottle 05 Gold", p, 112 * MM, 22 * MM)


def b06(N, c):
    """Crystal: an eight-sided twisted cut-glass bottle, a faceted gem for a cap, a silver collar."""
    p = []
    n8 = 8
    tw = 0.55 / 0.080                                  # a quarter turn over the body (radians per metre)
    glass, liq = L.glass("B06 crystal", (0.95, 0.98, 1.0), ior=1.55), L.liquid("B06 liquid", (0.74, 0.92, 0.95))
    outer = [K(20, 0), K(30, 0)] + [K(30, z) for z in range(10, 81, 10)] + [K(22, 86), K(12, 92)]
    p += [o for o in vessel("B06 body", outer, n8, glass, liq, wall=6, base_t=16, fill_z=60, twist=tw, smooth=False, c=c) if o is not None]
    gem = [K(10, 95), K(17, 95), K(18.5, 99), K(19, 103), K(17.5, 112), K(15, 120), K(10, 124), K(5, 126)]
    p.append(solid("B06 gem", gem, n8, glass, twist=tw, smooth=False, c=c, fil=False))
    p.append(ring_band("B06 collar", [K(12.4, 90), K(13.4, 90, 1, 2, .3), K(13.4, 95, 1, 2, .3), K(12.4, 95)], min(64, LOD["seg_cap"]), M("chrome"), c=c))
    return Bottle("B06", "Bottle 06 Crystal", p, 126 * MM, 30 * MM)


def b07(N, c):
    """Deep blue flask: cobalt glass, a wide flat body flowing into a round neck, a chrome cap, a silver label."""
    p = []
    glass, liq = L.glass("B07 cobalt glass", (0.03, 0.10, 0.60), shadow=(0.30, 0.45, 0.85)), L.liquid("B07 liquid", (0.01, 0.05, 0.45))
    outer = [K(18, 0, .5, 3.8), K(32, 0, .5, 3.8, 3.0)] + arc(11, 62, 21, 28, 0, 90, 14, asp=(.5, 1.0), e=(3.8, 2.0), r_last=4.0) + [K(11, 98, 1, 2)]
    p += [o for o in vessel("B07 body", outer, N, glass, liq, wall=3.0, base_t=11, fill_z=56, c=c) if o is not None]
    p.append(solid("B07 cap", [K(12, 98, 1, 3.2), K(15, 98, 1, 3.2, .6), K(15, 122, 1, 3.2, 2.4), K(13, 122, 1, 3.2)], N, M("chrome"), c=c))
    _label(p, "B07", c, 32 * .5, 32, 30, 20, mat="silver_label", name_mat="black_matte", no_mat="black_matte", size=3.2, no="No. 07")
    return Bottle("B07", "Bottle 07 Cobalt", p, 122 * MM, 32 * MM)


def b08(N, c):
    """Rose bulb: a round blush-pink flask, a rose-gold dome cap."""
    p = []
    glass, liq = L.glass("B08 rose glass", (0.92, 0.48, 0.58), shadow=(0.95, 0.70, 0.76)), L.liquid("B08 liquid", (0.90, 0.38, 0.50))
    outer = [K(10, 0), K(17, 0, 1, 2, 3.0)] + arc(0, 40, 34, 34, -50, 73.8, 18, r_last=4.0) + [K(9.5, 88)]
    p += [o for o in vessel("B08 body", outer, N, glass, liq, wall=2.4, base_t=9, fill_z=56, c=c) if o is not None]
    p.append(solid("B08 dome", [K(8.5, 88), K(11, 88, 1, 2, .4)] + arc(0, 94, 11, 16, 0, 86, 10), N, M("rosegold"), c=c))
    p.append(ring_band("B08 collar", [K(9.75, 85), K(12, 85, 1, 2, .4), K(12, 90, 1, 2, .4), K(9.75, 90)], N, M("rosegold"), c=c))
    return Bottle("B08", "Bottle 08 Rose", p, 110 * MM, 34 * MM)


def b09(N, c):
    """Fluted emerald cylinder: deep green glass with sixteen flutes, a brushed steel cap with a gold line."""
    p = []
    n = max(N, LOD["flute_n"])
    glass, liq = L.glass("B09 emerald glass", (0.04, 0.42, 0.26), rough=0.05, shadow=(0.30, 0.72, 0.50)), L.liquid("B09 liquid", (0.03, 0.30, 0.18))
    outer = [K(12, 0), K(19, 0, 1, 2, 2.4), K(19, 102, 1, 2, 6.0), K(10.5, 108, 1, 2, 2.0), K(10.5, 114, 1, 2)]
    p += [o for o in vessel("B09 body", outer, n, glass, liq, wall=3.4, base_t=11, fill_z=88, flute=(16, 0.045), c=c) if o is not None]
    p.append(solid("B09 cap", [K(11.5, 114), K(14.5, 114, 1, 2, .5), K(14.5, 142, 1, 2, 2.0), K(12, 142)], min(64, LOD["seg_cap"]), M("steel"), c=c))
    p.append(ring_band("B09 line", [K(14.2, 126), K(14.9, 126, 1, 2, .2), K(14.9, 128.2, 1, 2, .2), K(14.2, 128.2)], 64, M("gold"), c=c))
    return Bottle("B09", "Bottle 09 Emerald", p, 142 * MM, 19 * MM)


def b10(N, c):
    """Collector's edition: a crystal pedestal, a burgundy urn, and a gold crown stopper with ten spikes."""
    p = []
    clear = L.glass("B10 base glass", (0.90, 0.83, 0.68), rough=0.12, ior=1.55, shadow=(0.86, 0.78, 0.62))      # champagne, lightly frosted, so it reads as a solid base
    gold = M("gold")
    p.append(solid("B10 pedestal", [K(30, 0, .9, 8), K(36, 0, .9, 8, 1.4), K(36, 13, .9, 8, 1.4), K(31, 13, .9, 8)], N, clear, c=c))
    p.append(ring_band("B10 plinth line", [K(35.6, 0, .9, 8), K(36.5, 0, .9, 8, .3), K(36.5, 2.2, .9, 8, .3), K(35.6, 2.2, .9, 8)], N, gold, c=c))
    glass, liq = L.glass("B10 burgundy glass", (0.38, 0.015, 0.06), shadow=(0.70, 0.30, 0.38)), L.liquid("B10 liquid", (0.30, 0.01, 0.04))
    outer = [K(20, 0)] + arc(26, 36, 12, 36, -90, 0, 12) + arc(10, 36, 28, 48, 0, 90, 18, r_last=4.0)[1:] + [K(10, 98)]
    p += [o for o in vessel("B10 urn", outer, N, glass, liq, wall=3.4, base_t=10, fill_z=70, z0=13, c=c) if o is not None]
    zc = 13 + 98
    p.append(solid("B10 stopper", [K(7, 0), K(12.5, 0, 1, 2, .6), K(12.5, 5, 1, 2, 3.0), K(8.5, 13, 1, 2, 2.0), K(5.5, 18)], N, gold, z0=zc, c=c))
    for k in range(10):
        th = 2 * math.pi * k / 10
        sp = solid("B10 spike %d" % k, [K(2.0, 0), K(0.3, 12)], min(24, LOD["seg_cap"]), gold, c=c)
        sp.location = (8 * MM * math.cos(th), 8 * MM * math.sin(th), (zc + 9) * MM)
        sp.rotation_euler = (0.0, math.radians(24), th)
        p.append(sp)
    p.append(L.box("B10 plate", (22 * MM, 0.3 * MM, 6 * MM), (0, -(36 * .9 + .15) * MM, 6.5 * MM), gold, c=c))
    if LOD["text"]:
        p.append(L.text3d("B10 plate text", "No. 10", 2.6 * MM, (0, -(36 * .9 + .4) * MM, 6.5 * MM), M("black_matte"), extrude=.2 * MM, bevel_d=.03 * MM, spacing=1.3, c=c))
    return Bottle("B10", "Bottle 10 Collector", p, 150 * MM, 38 * MM)


BUILDERS = {"B01": b01, "B02": b02, "B03": b03, "B04": b04, "B05": b05, "B06": b06, "B07": b07, "B08": b08, "B09": b09, "B10": b10}
ALL = list(BUILDERS)


def build(key, N=96, c=None):
    return BUILDERS[key](N, c)
