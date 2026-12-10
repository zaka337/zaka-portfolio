"""
Shared helpers for the boutique scripts. Blender 5.x, run headless:  blender -b -P <script> -- <options>

Everything is built from numbers (plain-data meshes, procedural materials, lights), so a picture changes when a number changes
and Blender renders again. No downloaded models or textures are used.
Units are metres, z is up. The shop front is at y = 0 and the shop runs towards +y; a camera standing in the doorway looks along +y.
"""
import math
import os
import sys
import time

import bmesh
import bpy
from mathutils import Vector

BRAND = "SATTI DIOR"         # the owner's chosen name (2026-12-11). NOTE: "Dior" is a registered perfume trademark; the owner was warned and chose it.
BRAND_FIT = min(1.0, 7.0 / len(BRAND))    # lettering was sized for a 7-letter name; longer names shrink to fit the same label or sign
TAGLINE = "MAISON DE PARFUM"
MM = 0.001

WARM = (1.0, 0.66, 0.36)         # about 2700 K
WARM_SOFT = (1.0, 0.78, 0.55)    # about 3300 K
GOLD = (1.0, 0.766, 0.336)
BRASS = (0.86, 0.64, 0.30)
CHAMPAGNE = (0.95, 0.80, 0.55)

_cols = {}
_font = {"obj": None, "tried": False}


def script_args():
    return sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []


# ---------------------------------------------------------------- collections and meshes (plain data, no operators, so they work headless)
def col(name):
    c = _cols.get(name)
    if c is None:
        c = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(c)
        _cols[name] = c
    return c


def link(ob, c=None):
    (c or bpy.context.scene.collection).objects.link(ob)
    return ob


def finish(name, verts, faces, mat=None, smooth=True, c=None, sharp=math.radians(38.0), recalc=True):
    """Makes a mesh object. Faces may be listed in any order (normals are recalculated outwards when the mesh is closed).
    Smooth shading, but edges sharper than `sharp` stay crisp."""
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    bm = bmesh.new()
    bm.from_mesh(me)
    if recalc:
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if smooth and sharp:
        for e in bm.edges:
            if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > sharp:
                e.smooth = False
    bm.to_mesh(me)
    bm.free()
    me.polygons.foreach_set("use_smooth", [bool(smooth)] * len(me.polygons))
    ob = bpy.data.objects.new(name, me)
    if mat is not None:
        me.materials.append(mat)
    return link(ob, c)


def bevel(ob, width, segments=3):
    b = ob.modifiers.new("Bevel", "BEVEL")
    b.width = width
    b.segments = segments
    b.limit_method = "ANGLE"
    w = ob.modifiers.new("Normals", "WEIGHTED_NORMAL")
    w.keep_sharp = True


def box(name, size, loc, mat, bevel_w=0.0, bevel_seg=3, rot=(0.0, 0.0, 0.0), c=None):
    """A box centred on `loc`."""
    hx, hy, hz = size[0] / 2, size[1] / 2, size[2] / 2
    v = [(-hx, -hy, -hz), (hx, -hy, -hz), (hx, hy, -hz), (-hx, hy, -hz), (-hx, -hy, hz), (hx, -hy, hz), (hx, hy, hz), (-hx, hy, hz)]
    f = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    ob = finish(name, v, f, mat, smooth=bevel_w > 0, c=c)
    ob.location = loc
    ob.rotation_euler = rot
    if bevel_w > 0:
        bevel(ob, bevel_w, bevel_seg)
    return ob


def lathe(name, profile, mat, seg=64, loc=(0.0, 0.0, 0.0), bevel_w=0.0, bevel_seg=3, smooth=True, loop=False, caps=True, c=None,
          rot=(0.0, 0.0, 0.0)):
    """Spins a profile [(radius, z), ...] round the z axis. loop=True closes the profile into a hollow ring section (no caps)."""
    verts, ring = [], []
    for (r, z) in profile:
        if r <= 1e-9:
            ring.append((True, len(verts)))
            verts.append((0.0, 0.0, z))
        else:
            ring.append((False, len(verts)))
            for i in range(seg):
                t = 2 * math.pi * i / seg
                verts.append((r * math.cos(t), r * math.sin(t), z))
    faces = []
    pairs = list(zip(ring[:-1], ring[1:]))
    if loop:
        pairs.append((ring[-1], ring[0]))
    for (pa, ia), (pb, ib) in pairs:
        for i in range(seg):
            j = (i + 1) % seg
            if not pa and not pb:
                faces.append((ia + i, ia + j, ib + j, ib + i))
            elif pa and not pb:
                faces.append((ia, ib + i, ib + j))
            elif not pa and pb:
                faces.append((ia + i, ia + j, ib))
    if caps and not loop:
        if not ring[0][0]:
            faces.append(tuple(range(ring[0][1], ring[0][1] + seg)))
        if not ring[-1][0]:
            faces.append(tuple(range(ring[-1][1], ring[-1][1] + seg)))
    ob = finish(name, verts, faces, mat, smooth=smooth, c=c)
    ob.location = loc
    ob.rotation_euler = rot
    if bevel_w > 0:
        bevel(ob, bevel_w, bevel_seg)
    return ob


def cyl(name, r, h, loc, mat, seg=64, bevel_w=0.0, c=None):
    """A cylinder standing on `loc` (the centre of its bottom)."""
    return lathe(name, [(r, 0.0), (r, h)], mat, seg=seg, loc=loc, bevel_w=bevel_w, c=c)


def disc_ring(name, r_in, r_out, thick, loc, mat, seg=160, c=None):
    """A flat ring (an inlay line in a floor, a trim ring). loc is the centre of its bottom."""
    return lathe(name, [(r_in, 0.0), (r_out, 0.0), (r_out, thick), (r_in, thick)], mat, seg=seg, loc=loc, loop=True, smooth=False, c=c)


def torus(name, R, r, mat, loc=(0.0, 0.0, 0.0), nu=160, nv=20, c=None, rot=(0.0, 0.0, 0.0)):
    verts, faces = [], []
    for i in range(nu):
        th = 2 * math.pi * i / nu
        for j in range(nv):
            ph = 2 * math.pi * j / nv
            rad = R + r * math.cos(ph)
            verts.append((rad * math.cos(th), rad * math.sin(th), r * math.sin(ph)))
    for i in range(nu):
        for j in range(nv):
            a = i * nv + j
            b = ((i + 1) % nu) * nv + j
            cc = ((i + 1) % nu) * nv + (j + 1) % nv
            d = i * nv + (j + 1) % nv
            faces.append((a, b, cc, d))
    ob = finish(name, verts, faces, mat, c=c)
    ob.location = loc
    ob.rotation_euler = rot
    return ob


def fluted(name, s0, s1, z0, z1, at, pitch, depth, mat, axis="x", sign=-1.0, steps=10, c=None):
    """A reeded wall panel (half-round ribs side by side).
    axis "x": the panel runs along x at y = at and the ribs stand out towards sign * y. axis "y": it runs along y at x = at and the ribs stand out towards sign * x."""
    n = max(1, int(round((s1 - s0) / pitch)))
    pitch = (s1 - s0) / n
    pts = []
    for i in range(n):
        for k in range(steps + 1):
            if i > 0 and k == 0:
                continue                      # the valley point is shared with the previous rib
            u = k / steps
            pts.append((s0 + pitch * (i + u), depth * math.sqrt(max(0.0, 1.0 - (2.0 * u - 1.0) ** 2))))
    verts, faces = [], []
    for (s, p) in pts:
        for z in (z0, z1):
            verts.append((s, at + sign * p, z) if axis == "x" else (at + sign * p, s, z))
    for i in range(len(pts) - 1):
        a, b = 2 * i, 2 * i + 2
        faces.append((a, b, b + 1, a + 1))
    if sign != (-1.0 if axis == "x" else 1.0):     # make the faces look into the room
        faces = [tuple(reversed(f)) for f in faces]
    return finish(name, verts, faces, mat, smooth=True, c=c, recalc=False)


# ---------------------------------------------------------------- text
def font():
    """A system serif font for the signs (only used to make the letters' shapes; swap for a free font before the page ships)."""
    if not _font["tried"]:
        _font["tried"] = True
        for p in (r"C:\Windows\Fonts\constan.ttf", r"C:\Windows\Fonts\pala.ttf", r"C:\Windows\Fonts\georgia.ttf", r"C:\Windows\Fonts\times.ttf"):
            if os.path.exists(p):
                try:
                    _font["obj"] = bpy.data.fonts.load(p)
                    print("font:", p, flush=True)
                    break
                except Exception as ex:
                    print("font failed:", p, str(ex)[:80], flush=True)
    return _font["obj"]


def text3d(name, body, size, loc, mat, rot=(math.pi / 2, 0.0, 0.0), extrude=0.004, bevel_d=0.0006, align="CENTER", spacing=1.0, c=None, surf=None):
    """Raised letters. The default rotation stands them up facing -y (towards a camera looking along +y).
    Letters are extruded both ways round their plane. surf=(a, b, e) (metres) makes them follow a curved front: the letters sit on a superellipse with
    half-width a, half-depth b and exponent e (e = 2, a = b is a round bottle), so a name printed on a round bottle hugs the glass instead of floating."""
    if body == BRAND:
        size *= BRAND_FIT
    cu = bpy.data.curves.new(name, "FONT")
    cu.body = body
    cu.size = size
    cu.extrude = extrude
    cu.bevel_depth = bevel_d
    cu.bevel_resolution = 2
    cu.align_x = align
    cu.align_y = "CENTER"
    cu.space_character = spacing
    f = font()
    if f is not None:
        cu.font = f
    cu.materials.append(mat)
    ob = bpy.data.objects.new(name, cu)
    ob.location = loc
    ob.rotation_euler = rot
    link(ob, c)
    if surf is None:
        return ob
    a, b, e = surf
    bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    for v in me.vertices:                      # local x is world x, local z points out of the front; pull the letters back where the glass curves away
        t = min(abs(v.co.x) / a, 0.9999)
        v.co.z -= b - b * (1.0 - t ** e) ** (1.0 / e)
    me.update()
    if not me.materials:
        me.materials.append(mat)
    mob = bpy.data.objects.new(name, me)
    mob.location, mob.rotation_euler = ob.location, ob.rotation_euler
    link(mob, c)
    bpy.data.objects.remove(ob)
    bpy.data.curves.remove(cu)
    return mob


# ---------------------------------------------------------------- materials
def _rgba(c):
    return (c[0], c[1], c[2], 1.0) if len(c) == 3 else tuple(c)


SOCK = {"base": "Base Color", "metal": "Metallic", "rough": "Roughness", "ior": "IOR", "trans": "Transmission Weight",
        "emit": "Emission Color", "emit_s": "Emission Strength", "coat": "Coat Weight", "coat_r": "Coat Roughness",
        "spec": "Specular IOR Level", "sheen": "Sheen Weight", "sheen_r": "Sheen Roughness", "alpha": "Alpha"}


def principled(name, **kw):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if bsdf is None:
        bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
        out = next((n for n in nt.nodes if n.type == "OUTPUT_MATERIAL"), None) or nt.nodes.new("ShaderNodeOutputMaterial")
        nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    for k, v in kw.items():
        s = bsdf.inputs.get(SOCK.get(k, k))
        if s is None:
            print("WARNING: no Principled input called", k, flush=True)
            continue
        s.default_value = _rgba(v) if k in ("base", "emit") else v
    return m


class NB:
    """A small helper to build a material's node tree from code."""

    def __init__(self, name):
        self.m = bpy.data.materials.new(name)
        self.m.use_nodes = True
        self.nt = self.m.node_tree
        self.nt.nodes.clear()

    def node(self, kind, **props):
        n = self.nt.nodes.new(kind)
        for k, v in props.items():
            setattr(n, k, v)
        return n

    def link(self, a, b):
        self.nt.links.new(a, b)

    def put(self, sock, v):
        if isinstance(v, bpy.types.NodeSocket):
            self.nt.links.new(v, sock)
        else:
            sock.default_value = _rgba(v) if sock.type == "RGBA" else v

    def principled(self, **kw):
        n = self.node("ShaderNodeBsdfPrincipled")
        for k, v in kw.items():
            s = n.inputs.get(SOCK.get(k, k))
            if s is None:
                print("WARNING: no Principled input called", k, flush=True)
                continue
            self.put(s, v)
        return n

    def output(self, shader_socket):
        out = self.node("ShaderNodeOutputMaterial")
        self.link(shader_socket, out.inputs["Surface"])
        return out


def _pick(sockets, name, typ):
    return next(s for s in sockets if s.name == name and s.type == typ)


def mixc(nb, a, b, fac, blend="MIX"):
    """Mixes two colours (sockets or tuples) by a factor (socket or number). Returns the colour output socket."""
    n = nb.node("ShaderNodeMix", data_type="RGBA", blend_type=blend)
    nb.put(_pick(n.inputs, "Factor", "VALUE"), fac)
    nb.put(_pick(n.inputs, "A", "RGBA"), a)
    nb.put(_pick(n.inputs, "B", "RGBA"), b)
    return _pick(n.outputs, "Result", "RGBA")


def mathn(nb, op, a, b=None, c=None, clamp=False):
    n = nb.node("ShaderNodeMath", operation=op, use_clamp=clamp)
    nb.put(n.inputs[0], a)
    if b is not None:
        nb.put(n.inputs[1], b)
    if c is not None:
        nb.put(n.inputs[2], c)
    return n.outputs[0]


def maprange(nb, v, fmin, fmax, tmin=0.0, tmax=1.0, clamp=True, interp="LINEAR"):
    n = nb.node("ShaderNodeMapRange", clamp=clamp, interpolation_type=interp)
    nb.put(n.inputs["Value"], v)
    n.inputs["From Min"].default_value = fmin
    n.inputs["From Max"].default_value = fmax
    n.inputs["To Min"].default_value = tmin
    n.inputs["To Max"].default_value = tmax
    return n.outputs["Result"]


def bump(nb, height, strength=0.2, dist=0.001):
    n = nb.node("ShaderNodeBump")
    n.inputs["Strength"].default_value = strength
    n.inputs["Distance"].default_value = dist
    nb.put(n.inputs["Height"], height)
    return n.outputs["Normal"]


def noise(nb, vec, scale, detail=5.0, rough=0.5, distortion=0.0):
    n = nb.node("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value = scale
    n.inputs["Detail"].default_value = detail
    n.inputs["Roughness"].default_value = rough
    n.inputs["Distortion"].default_value = distortion
    nb.link(vec, n.inputs["Vector"])
    return n.outputs["Fac"]


def ramp(nb, fac, stops):
    """A colour ramp. stops = [(position, colour), ...] in rising order."""
    n = nb.node("ShaderNodeValToRGB")
    el = n.color_ramp.elements
    first, last = stops[0], stops[-1]
    el[0].color = _rgba(first[1])
    el[1].color = _rgba(last[1])
    el[0].position = first[0]
    el[1].position = last[0]
    for p, colr in stops[1:-1]:
        e = el.new(p)
        e.color = _rgba(colr)
    nb.link(fac, n.inputs["Fac"])
    return n.outputs["Color"]


def lerp3(a, b, t):
    return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))


def _coords(nb, scale=(1.0, 1.0, 1.0), seed=0.0):
    tc = nb.node("ShaderNodeTexCoord")
    mp = nb.node("ShaderNodeMapping")
    mp.inputs["Location"].default_value = (seed * 1.7, seed * 0.9, seed * 2.3)
    mp.inputs["Scale"].default_value = scale
    nb.link(tc.outputs["Object"], mp.inputs["Vector"])
    return tc.outputs["Object"], mp.outputs["Vector"]


def marble(name, base=(0.90, 0.86, 0.78), vein=(0.50, 0.45, 0.38), gold=(0.80, 0.62, 0.34), scale=0.6, tile=0.0, joint=0.0025, rough=0.09,
           seed=0.0, tint=0.05, coat=0.5, gold_amt=0.5, dark=False, thin=1.0):
    """Polished marble: swirling veins (a distorted wave), cloudy variation, thin gold veins, and (if tile > 0) tile joints and a slight tone change per tile.
    thin < 1 makes the veins narrower (0.3 is a few fine lines on black stone)."""
    nb = NB(name)
    obj, vec = _coords(nb, (scale, scale, scale), seed)
    w1 = nb.node("ShaderNodeTexWave", wave_type="BANDS", bands_direction="DIAGONAL", wave_profile="SIN")
    for k, v in (("Scale", 1.1), ("Distortion", 10.0), ("Detail", 5.0), ("Detail Scale", 1.3), ("Detail Roughness", 0.65)):
        w1.inputs[k].default_value = v
    nb.link(vec, w1.inputs["Vector"])
    if dark:
        stops = [(0.0, vein), (0.03 * thin, lerp3(vein, base, 0.5)), (0.10 * thin, base), (1.0, base)]
    else:
        stops = [(0.0, vein), (0.05 * thin, lerp3(vein, base, 0.45)), (0.16 * thin, base), (1.0, base)]
    color = ramp(nb, w1.outputs["Fac"], stops)
    cloud = noise(nb, vec, 1.7, 8.0, 0.6)
    color = mixc(nb, color, maprange(nb, cloud, 0.3, 0.7, 0.90, 1.0), 1.0, "MULTIPLY")
    w2 = nb.node("ShaderNodeTexWave", wave_type="BANDS", bands_direction="DIAGONAL", wave_profile="SIN")
    for k, v in (("Scale", 0.7), ("Distortion", 13.0), ("Detail", 4.0), ("Detail Scale", 1.6), ("Detail Roughness", 0.6), ("Phase Offset", 1.7)):
        w2.inputs[k].default_value = v
    nb.link(vec, w2.inputs["Vector"])
    gv = maprange(nb, w2.outputs["Fac"], 0.0, 0.05, 1.0, 0.0)
    color = mixc(nb, color, gold, mathn(nb, "MULTIPLY", gv, gold_amt), "MIX")
    rough_v, normal = rough, None
    if tile > 0:
        br = nb.node("ShaderNodeTexBrick", offset=0.0, squash=1.0)
        for k, v in (("Scale", 1.0 / tile), ("Brick Width", 1.0), ("Row Height", 1.0), ("Mortar Size", joint / tile), ("Mortar Smooth", 0.0)):
            br.inputs[k].default_value = v
        br.inputs["Color1"].default_value = (0.0, 0.0, 0.0, 1.0)
        br.inputs["Color2"].default_value = (1.0, 1.0, 1.0, 1.0)
        br.inputs["Mortar"].default_value = (0.0, 0.0, 0.0, 1.0)
        nb.link(obj, br.inputs["Vector"])
        jf = br.outputs["Fac"]
        color = mixc(nb, color, maprange(nb, br.outputs["Color"], 0.0, 1.0, 1.0 - tint, 1.0), 1.0, "MULTIPLY")
        color = mixc(nb, color, lerp3(vein, base, 0.35), jf, "MIX")
        rough_v = mathn(nb, "MULTIPLY_ADD", jf, 0.5, rough)
        normal = bump(nb, mathn(nb, "SUBTRACT", 1.0, jf), 0.5, 0.0015)
    kw = dict(base=color, rough=rough_v, coat=coat, coat_r=0.02)
    if normal is not None:
        kw["Normal"] = normal
    bsdf = nb.principled(**kw)
    nb.output(bsdf.outputs["BSDF"])
    return nb.m


def walnut(name, dark=(0.05, 0.026, 0.013), light=(0.21, 0.11, 0.05), rough=0.4, stretch=(34.0, 34.0, 2.2), coat=0.25, seed=0.0):
    """Walnut with the grain running along z (a long streaky noise)."""
    nb = NB(name)
    obj, vec = _coords(nb, stretch, seed)
    n1 = noise(nb, vec, 1.0, 6.0, 0.55, 0.3)
    color = ramp(nb, n1, [(0.26, dark), (0.50, lerp3(dark, light, 0.55)), (0.74, light)])
    _, vec2 = _coords(nb, tuple(s * 5.0 for s in stretch), seed + 3.0)
    pores = noise(nb, vec2, 1.0, 3.0, 0.5)
    color = mixc(nb, color, maprange(nb, pores, 0.35, 0.65, 0.82, 1.0), 1.0, "MULTIPLY")
    bsdf = nb.principled(base=color, rough=rough, coat=coat, coat_r=0.15, Normal=bump(nb, pores, 0.08, 0.0004))
    nb.output(bsdf.outputs["BSDF"])
    return nb.m


def plaster(name, color=(0.88, 0.84, 0.76), rough=0.85, bump_s=0.05):
    nb = NB(name)
    obj, vec = _coords(nb)
    n = noise(nb, vec, 220.0, 6.0, 0.6)
    bsdf = nb.principled(base=color, rough=rough, Normal=bump(nb, n, bump_s, 0.0006))
    nb.output(bsdf.outputs["BSDF"])
    return nb.m


def leather(name, color=(0.22, 0.095, 0.045), rough=0.42):
    nb = NB(name)
    obj, vec = _coords(nb)
    n = noise(nb, vec, 260.0, 4.0, 0.6)
    bsdf = nb.principled(base=color, rough=rough, sheen=0.3, sheen_r=0.5, Normal=bump(nb, n, 0.25, 0.0004))
    nb.output(bsdf.outputs["BSDF"])
    return nb.m


def emission(name, color, strength):
    nb = NB(name)
    em = nb.node("ShaderNodeEmission")
    em.inputs["Color"].default_value = _rgba(color)
    em.inputs["Strength"].default_value = strength
    nb.output(em.outputs["Emission"])
    return nb.m


def emission_radial(name, color, center, edge, scale=(1.0, 1.0, 1.0), r0=0.0, r1=1.0):
    """A glowing panel that is brightest in the middle and softer towards the edges. `scale` maps the object's own coordinates (metres, centred on the
    object) so that distance 1 is the panel's edge: (1/half_width, 0, 1/half_height) for a panel standing in the x-z plane."""
    nb = NB(name)
    obj, vec = _coords(nb, scale)
    ln = nb.node("ShaderNodeVectorMath", operation="LENGTH")
    nb.link(vec, ln.inputs[0])
    em = nb.node("ShaderNodeEmission")
    em.inputs["Color"].default_value = _rgba(color)
    nb.link(maprange(nb, ln.outputs["Value"], r0, r1, center, edge), em.inputs["Strength"])
    nb.output(em.outputs["Emission"])
    return nb.m


def thin_glass(name, tint=(1.0, 1.0, 1.0), rough=0.02):
    """A thin pane (a shelf): see-through with the faint, angle-dependent reflection of real glass, but with no refraction, so it is much cheaper to render
    than a solid glass and casts no shadow."""
    nb = NB(name)
    fr = nb.node("ShaderNodeFresnel")
    fr.inputs["IOR"].default_value = 1.5
    gl = nb.node("ShaderNodeBsdfGlossy")
    gl.inputs["Roughness"].default_value = rough
    tr = nb.node("ShaderNodeBsdfTransparent")
    tr.inputs["Color"].default_value = _rgba(tint)
    mx = nb.node("ShaderNodeMixShader")
    nb.link(fr.outputs["Fac"], mx.inputs[0])
    nb.link(tr.outputs["BSDF"], mx.inputs[1])
    nb.link(gl.outputs["BSDF"], mx.inputs[2])
    nb.output(mx.outputs["Shader"])
    return nb.m


def glass(name, tint=(1.0, 1.0, 1.0), rough=0.0, ior=1.5, shadow=None):
    """Glass that lights can shine through. Camera rays see real refraction; shadow rays pass straight through with a tint, so a bottle casts a
    soft coloured shadow instead of a black one (Cycles cannot do caustics on a CPU in a sensible time)."""
    nb = NB(name)
    bsdf = nb.principled(base=tint, rough=rough, ior=ior, trans=1.0)
    tr = nb.node("ShaderNodeBsdfTransparent")
    tr.inputs["Color"].default_value = _rgba(shadow if shadow is not None else lerp3(tint, (1.0, 1.0, 1.0), 0.55))
    lp = nb.node("ShaderNodeLightPath")
    mx = nb.node("ShaderNodeMixShader")
    nb.link(lp.outputs["Is Shadow Ray"], mx.inputs[0])
    nb.link(bsdf.outputs["BSDF"], mx.inputs[1])
    nb.link(tr.outputs["BSDF"], mx.inputs[2])
    nb.output(mx.outputs["Shader"])
    return nb.m


def liquid(name, tint, rough=0.0):
    return glass(name, tint, rough, 1.34, shadow=lerp3(tint, (1.0, 1.0, 1.0), 0.35))


def metal(name, color, rough=0.2, coat=0.0):
    return principled(name, base=color, metal=1.0, rough=rough, coat=coat)


# ---------------------------------------------------------------- world, camera, lights, render
def world(color=(0.01, 0.009, 0.008), strength=1.0):
    w = bpy.data.worlds.new("World")
    bpy.context.scene.world = w
    w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = _rgba(color)
    bg.inputs["Strength"].default_value = strength
    return w


def look_at(ob, target):
    ob.rotation_euler = (Vector(target) - Vector(ob.location)).to_track_quat("-Z", "Y").to_euler()


def camera(loc, target, lens=50.0, sensor=36.0, fstop=None, focus=None, shift=(0.0, 0.0), clip=(0.05, 300.0)):
    cd = bpy.data.cameras.new("Camera")
    cd.lens = lens
    cd.sensor_width = sensor
    cd.sensor_fit = "HORIZONTAL"
    cd.clip_start, cd.clip_end = clip
    cd.shift_x, cd.shift_y = shift
    if fstop:
        cd.dof.use_dof = True
        cd.dof.aperture_fstop = fstop
        cd.dof.focus_distance = focus if focus else (Vector(target) - Vector(loc)).length
    ob = bpy.data.objects.new("Camera", cd)
    link(ob)
    ob.location = loc
    look_at(ob, target)
    bpy.context.scene.camera = ob
    return ob


def area(name, loc, target, size, power, color=(1.0, 1.0, 1.0), size_y=None, c=None, camera_visible=False):
    ld = bpy.data.lights.new(name, "AREA")
    ld.shape = "RECTANGLE" if size_y else "SQUARE"
    ld.size = size
    if size_y:
        ld.size_y = size_y
    ld.energy = power
    ld.color = color
    ob = bpy.data.objects.new(name, ld)
    link(ob, c)
    ob.location = loc
    look_at(ob, target)
    ob.visible_camera = camera_visible
    return ob


def spot(name, loc, target, power, cone_deg=40.0, blend=0.6, color=WARM_SOFT, radius=0.05, c=None):
    ld = bpy.data.lights.new(name, "SPOT")
    ld.energy = power
    ld.color = color
    ld.spot_size = math.radians(cone_deg)
    ld.spot_blend = blend
    ld.shadow_soft_size = radius
    ob = bpy.data.objects.new(name, ld)
    link(ob, c)
    ob.location = loc
    look_at(ob, target)
    return ob


def light_to(ob, coll):
    """Light linking: this light shines only on the objects of the collection `coll` (and its children). Lets a key light skip the backdrop."""
    ob.light_linking.receiver_collection = coll
    return ob


def point(name, loc, power, color=WARM, radius=0.1, c=None):
    ld = bpy.data.lights.new(name, "POINT")
    ld.energy = power
    ld.color = color
    ld.shadow_soft_size = radius
    ob = bpy.data.objects.new(name, ld)
    link(ob, c)
    ob.location = loc
    return ob


def color_management(scene, exposure=0.0, transforms=("AgX", "Khronos PBR Neutral", "Standard"), look=None):
    vs = scene.view_settings
    for n in transforms:
        try:
            vs.view_transform = n
            break
        except TypeError:
            continue
    if look:
        for cand in (look, "AgX - " + look):
            try:
                vs.look = cand
                break
            except TypeError:
                continue
    vs.exposure = exposure
    vs.gamma = 1.0
    scene.display_settings.display_device = "sRGB"
    print("view transform:", vs.view_transform, "| look:", vs.look, "| exposure", vs.exposure, flush=True)


def render_setup(width, height, samples, exposure=0.0, look=None, clamp=5.0, threshold=0.02, view=None):
    """view: the colour transform to try first (None = AgX; "Khronos PBR Neutral" keeps product colours truer)."""
    scene = bpy.context.scene
    r = scene.render
    r.engine = "CYCLES"
    r.resolution_x, r.resolution_y, r.resolution_percentage = width, height, 100
    r.film_transparent = False
    r.image_settings.file_format = "PNG"
    r.image_settings.color_mode = "RGB"
    r.image_settings.color_depth = "8"
    r.image_settings.compression = 15
    cy = scene.cycles
    cy.device = "CPU"
    cy.samples = samples
    cy.use_adaptive_sampling = True
    cy.adaptive_threshold = threshold
    cy.adaptive_min_samples = 16
    cy.max_bounces, cy.diffuse_bounces, cy.glossy_bounces = 12, 4, 6
    cy.transmission_bounces, cy.transparent_max_bounces, cy.volume_bounces = 10, 10, 0
    cy.sample_clamp_indirect = clamp
    cy.caustics_reflective = False
    cy.caustics_refractive = False
    for prop, val in (("use_denoising", True), ("denoiser", "OPENIMAGEDENOISE"), ("denoising_input_passes", "RGB_ALBEDO_NORMAL"),
                      ("denoising_prefilter", "ACCURATE"), ("denoising_use_gpu", False)):
        try:
            setattr(cy, prop, val)
        except Exception as ex:           # a name that moved between versions must not stop the render
            print("note: could not set cycles." + prop, "->", str(ex)[:80], flush=True)
    order = ("AgX", "Khronos PBR Neutral", "Standard")
    if view:
        order = (view,) + tuple(t for t in order if t != view)
    color_management(scene, exposure, transforms=order, look=look)
    return scene


def render_to(path):
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    bpy.context.scene.render.filepath = path
    t0 = time.time()
    bpy.ops.render.render(write_still=True)
    print("rendered %s in %.1fs" % (path, time.time() - t0), flush=True)
