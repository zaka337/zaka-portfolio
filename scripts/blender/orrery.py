"""
The Orrery: a gold armillary sphere (three rings, little planets, two poles) around a smoked-glass globe with a gold Z inside it,
rendered from a grid of camera angles for the /labs/orrery page (docs/ORRERY.md).

Run it headless, from the repository root, with Blender 5.x:

  blender -b -P scripts/blender/orrery.py -- --out <folder> [--size 1024] [--samples 96] [--cols 5] [--rows 3]
          [--ax 10] [--ay 6] [--only 2,1;0,0] [--no-depth] [--depth-only] [--save-blend scene.blend] [--exposure 0]
          [--world 0.10] [--zglow 0.45] [--globe-depth 0.08]

It writes:
  <out>/v_<col>_<row>.png        the colour views (RGBA, transparent background), one per camera angle
  <out>/depth_<col>_<row>.png    the same views as height maps (16 bit, linear; white = near, black = far; alpha = the silhouette)
  <out>/meta.json                everything the page needs to turn those pictures back into one tilting 3D object

Why a grid of renders and not a 3D model: gold and glass look best when they are path traced (real reflections, real refraction),
which a phone cannot do live. So the object is rendered once, from many angles, and the page blends between the pictures.
The scene is built entirely by this script (no .blend needed), so the picture can be changed by editing a number and rendering again.
"""
import argparse
import json
import math
import os
import sys
import time

import bmesh
import bpy
from mathutils import Vector

# ---- the camera: a long lens far away, so the object is seen almost flat-on and a tilt is a small, clean change of view ----
CAM_DIST = 16.0          # distance from the middle of the object to the camera
FOCAL_MM = 120.0
SENSOR_MM = 36.0
HEIGHT_R = 2.0           # the height map covers +-2.0 world units around the middle (everything in the scene is inside)


def parse():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--size", type=int, default=1024)
    ap.add_argument("--samples", type=int, default=96)
    ap.add_argument("--cols", type=int, default=5)
    ap.add_argument("--rows", type=int, default=3)
    ap.add_argument("--ax", type=float, default=10.0, help="how far the camera swings left and right, in degrees")
    ap.add_argument("--ay", type=float, default=6.0, help="how far the camera swings up and down, in degrees")
    ap.add_argument("--only", default="", help="render only these views, e.g. 2,1;0,0 (column,row, counted from 0)")
    ap.add_argument("--no-depth", action="store_true")
    ap.add_argument("--depth-only", action="store_true")
    ap.add_argument("--globe-depth", type=float, default=0.08, help="how deep the glass globe is in the height map (1 = its real size, 0.08 = nearly flat, which keeps the Z inside it in front)")
    ap.add_argument("--save-blend", default="")
    ap.add_argument("--exposure", type=float, default=0.0)
    ap.add_argument("--world", type=float, default=0.10, help="brightness of the studio all round (what the metal reflects between the soft boxes)")
    ap.add_argument("--zglow", type=float, default=0.45, help="how much the Z glows from inside (0 = not at all; above about 0.8 it washes out)")
    return ap.parse_args(argv)


# ---------------------------------------------------------------- mesh helpers (plain data, no operators, so they work headless)
def link(ob):
    bpy.context.scene.collection.objects.link(ob)
    return ob


def finish(name, verts, faces, mat=None, smooth=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)   # outward, whatever order the faces were listed in
    bm.to_mesh(me)
    bm.free()
    if smooth:
        me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    ob = bpy.data.objects.new(name, me)
    if mat is not None:
        me.materials.append(mat)
    return link(ob)


def torus(name, R, r, mat, nu=200, nv=28):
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
            c = ((i + 1) % nu) * nv + (j + 1) % nv
            d = i * nv + (j + 1) % nv
            faces.append((a, b, c, d))
    return finish(name, verts, faces, mat)


def sphere(name, radius, mat, nu=96, nv=48):
    verts = [(0.0, 0.0, radius)]
    for j in range(1, nv):
        ph = math.pi * j / nv
        for i in range(nu):
            th = 2 * math.pi * i / nu
            verts.append((radius * math.sin(ph) * math.cos(th), radius * math.sin(ph) * math.sin(th), radius * math.cos(ph)))
    verts.append((0.0, 0.0, -radius))
    faces = []
    for i in range(nu):
        faces.append((0, 1 + i, 1 + (i + 1) % nu))
    for j in range(nv - 2):
        for i in range(nu):
            a = 1 + j * nu + i
            b = 1 + j * nu + (i + 1) % nu
            faces.append((a, a + nu, b + nu, b))
    last = len(verts) - 1
    base = 1 + (nv - 2) * nu
    for i in range(nu):
        faces.append((last, base + (i + 1) % nu, base + i))
    return finish(name, verts, faces, mat)


def box(name, sx, sy, sz, mat, smooth=True):
    hx, hy, hz = sx / 2, sy / 2, sz / 2
    verts = [(-hx, -hy, -hz), (hx, -hy, -hz), (hx, hy, -hz), (-hx, hy, -hz), (-hx, -hy, hz), (hx, -hy, hz), (hx, hy, hz), (-hx, hy, hz)]
    faces = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    return finish(name, verts, faces, mat, smooth)


def frustum(name, r0, r1, h, mat, seg=48):
    verts, faces = [], []
    for z, r in ((-h / 2, r0), (h / 2, r1)):
        for i in range(seg):
            th = 2 * math.pi * i / seg
            verts.append((r * math.cos(th), r * math.sin(th), z))
    for i in range(seg):
        b = (i + 1) % seg
        faces.append((i, b, seg + b, seg + i))
    verts.append((0.0, 0.0, -h / 2))
    verts.append((0.0, 0.0, h / 2))
    bc, tc = 2 * seg, 2 * seg + 1
    for i in range(seg):
        b = (i + 1) % seg
        faces.append((bc, b, i))
        faces.append((tc, seg + i, seg + b))
    return finish(name, verts, faces, mat)


def ticks(name, R, count, mat, length=0.11, width=0.022, depth=0.03, every_long=6):
    """Little scale marks standing out from a ring (every `every_long`th is longer), like the degrees on an armillary."""
    verts, faces = [], []
    for n in range(count):
        th = 2 * math.pi * n / count
        ln = length * (1.7 if n % every_long == 0 else 1.0)
        c = Vector((math.cos(th), math.sin(th), 0.0))      # radial
        t = Vector((-math.sin(th), math.cos(th), 0.0))     # along the ring
        u = Vector((0.0, 0.0, 1.0))
        mid = c * (R + ln / 2)
        base = len(verts)
        for sr in (-1, 1):
            for st in (-1, 1):
                for su in (-1, 1):
                    p = mid + c * (sr * ln / 2) + t * (st * width / 2) + u * (su * depth / 2)
                    verts.append((p.x, p.y, p.z))
        # cube corner order: index = sr*4 + st*2 + su (with -1 -> 0, +1 -> 1)
        q = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
        for f in q:
            faces.append(tuple(base + k for k in f))
    return finish(name, verts, faces, mat, smooth=False)


# ---------------------------------------------------------------- materials
def principled(name, values):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if bsdf is None:
        bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
        out = next((n for n in nt.nodes if n.type == "OUTPUT_MATERIAL"), None) or nt.nodes.new("ShaderNodeOutputMaterial")
        nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    for k, v in values.items():
        sock = bsdf.inputs.get(k)
        if sock is None:
            print("WARNING: the Principled BSDF has no input called", k, flush=True)
            continue
        sock.default_value = v
    return m


def bevel(ob, width, segments=5):
    b = ob.modifiers.new("Bevel", "BEVEL")
    b.width = width
    b.segments = segments
    b.limit_method = "ANGLE"
    w = ob.modifiers.new("Normals", "WEIGHTED_NORMAL")
    w.keep_sharp = True


# ---------------------------------------------------------------- the scene
def build(args):
    scene = bpy.context.scene

    gold = principled("Gold", {"Base Color": (1.0, 0.766, 0.336, 1.0), "Metallic": 1.0, "Roughness": 0.17})
    gold_soft = principled("GoldSatin", {"Base Color": (1.0, 0.72, 0.30, 1.0), "Metallic": 1.0, "Roughness": 0.32})
    glass = principled("SmokedGlass", {"Base Color": (0.62, 0.72, 0.78, 1.0), "Metallic": 0.0, "Roughness": 0.015, "IOR": 1.5, "Transmission Weight": 1.0})
    bead = principled("GlassBead", {"Base Color": (0.95, 0.98, 1.0, 1.0), "Metallic": 0.0, "Roughness": 0.0, "IOR": 1.55, "Transmission Weight": 1.0})

    # the globe and the Z inside it
    sphere("Globe", 0.84, glass)
    zgold = gold
    if args.zglow > 0:
        zgold = principled("GoldGlow", {"Base Color": (1.0, 0.766, 0.336, 1.0), "Metallic": 1.0, "Roughness": 0.17,
                                        "Emission Color": (1.0, 0.70, 0.22, 1.0), "Emission Strength": args.zglow})
    zw, zh, zt, zd = 1.0, 1.04, 0.25, 0.28            # width, height, stroke thickness and depth of the Z
    top = box("Z top", zw, zd, zt, zgold)
    top.location = (0.0, 0.0, zh / 2 - zt / 2)
    bot = box("Z bottom", zw, zd, zt, zgold)
    bot.location = (0.0, 0.0, -(zh / 2 - zt / 2))
    dx, dz = zw / 2 - zt / 2 - 0.02, zh / 2 - zt / 2     # the diagonal runs from the top right down to the bottom left
    diag = box("Z diagonal", math.hypot(2 * dx, 2 * dz) + zt * 0.5, zd, zt, zgold)
    diag.rotation_euler = (0.0, -math.atan2(dz, dx), 0.0)
    for ob in (top, bot, diag):
        bevel(ob, 0.055, 5)

    # the rings (each one tilted its own way), with scale marks on two of them
    specs = [
        ("Ring equator", 1.52, 0.050, (math.radians(16), 0.0, math.radians(-9)), gold, True),   # tipped, so it opens into an ellipse instead of a line
        ("Ring meridian", 1.34, 0.045, (math.radians(90), 0.0, math.radians(26)), gold, False),
        ("Ring inclined", 1.74, 0.040, (math.radians(64), 0.0, math.radians(-38)), gold_soft, True),
        ("Ring inner", 1.06, 0.032, (math.radians(78), 0.0, math.radians(-62)), gold, False),
    ]
    rings = {}
    for name, R, r, rot, mat, with_ticks in specs:
        ob = torus(name, R, r, mat)
        ob.rotation_euler = rot
        rings[name] = (ob, R)
        if with_ticks:
            tk = ticks(name + " marks", R + r * 0.6, 72, gold_soft)
            tk.rotation_euler = rot

    # little planets on the rings
    def on_ring(name, ang_deg, rad, mat):
        ob, R = rings[name]
        a = math.radians(ang_deg)
        # matrix_world is not up to date before the first view-layer update, so build the rotation by hand
        local = Vector((R * math.cos(a), R * math.sin(a), 0.0))
        local.rotate(ob.rotation_euler)
        s = sphere("Planet on " + name, rad, mat)
        s.location = local
    on_ring("Ring inclined", 38, 0.15, gold)
    on_ring("Ring meridian", 205, 0.105, gold)
    on_ring("Ring equator", 305, 0.085, bead)
    on_ring("Ring equator", 118, 0.055, gold)
    on_ring("Ring inner", 250, 0.06, gold)

    # the two poles (a rod and a finial each), outside the globe
    for sign in (1, -1):
        rod = frustum("Pole", 0.022, 0.022, 1.2, gold)
        rod.location = (0.0, 0.0, sign * (0.84 + 0.6))
        fin = sphere("Finial", 0.075, gold, 48, 24)
        fin.location = (0.0, 0.0, sign * (0.84 + 1.2 + 0.03))

    # ---- light: dim world, and big soft boxes that only show up in the reflections and in the glass ----
    world = bpy.data.worlds.new("Studio")
    scene.world = world
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    w = args.world
    bg.inputs["Color"].default_value = (w, w * 1.05, w * 1.25, 1.0)
    bg.inputs["Strength"].default_value = 1.0

    def area(name, loc, sx, sy, power, color):
        ld = bpy.data.lights.new(name, "AREA")
        ld.shape = "RECTANGLE"
        ld.size, ld.size_y, ld.energy, ld.color = sx, sy, power, color
        ob = bpy.data.objects.new(name, ld)
        link(ob)
        ob.location = loc
        ob.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        ob.visible_camera = False
        return ob

    area("Key", (-7.0, -10.0, 7.0), 6.0, 4.0, 3600, (1.0, 0.95, 0.88))
    area("Fill", (9.0, -9.0, 1.5), 5.0, 5.0, 900, (0.80, 0.90, 1.0))
    area("Rim left", (-10.0, 6.0, 2.0), 1.2, 9.0, 2600, (1.0, 1.0, 1.0))
    area("Rim right", (10.0, 6.5, 0.0), 1.2, 9.0, 2600, (0.70, 0.85, 1.0))
    area("Top", (0.0, -1.0, 11.0), 7.0, 7.0, 520, (1.0, 1.0, 1.0))      # these two show up, upside down and bright, inside the globe,
    area("Bounce", (0.0, -6.0, -8.0), 7.0, 7.0, 500, (1.0, 0.82, 0.55))  # so they are kept low or they wash out the Z
    area("Back", (0.0, 11.0, 1.0), 6.0, 6.0, 380, (1.0, 1.0, 1.0))

    # ---- the camera ----
    cd = bpy.data.cameras.new("Camera")
    cd.lens = FOCAL_MM
    cd.sensor_width = SENSOR_MM
    cd.sensor_fit = "HORIZONTAL"
    cd.clip_start, cd.clip_end = 1.0, 100.0
    cam = bpy.data.objects.new("Camera", cd)
    link(cam)
    scene.camera = cam

    # ---- render settings ----
    r = scene.render
    r.engine = "CYCLES"
    r.resolution_x = r.resolution_y = args.size
    r.resolution_percentage = 100
    r.film_transparent = True
    r.image_settings.file_format = "PNG"
    r.image_settings.color_mode = "RGBA"
    r.image_settings.color_depth = "8"
    r.image_settings.compression = 15
    cy = scene.cycles
    cy.device = "CPU"
    cy.samples = args.samples
    cy.use_adaptive_sampling = True
    cy.adaptive_threshold = 0.02
    cy.adaptive_min_samples = 16
    cy.max_bounces, cy.diffuse_bounces, cy.glossy_bounces = 16, 2, 8
    cy.transmission_bounces, cy.transparent_max_bounces, cy.volume_bounces = 12, 8, 0
    cy.sample_clamp_indirect = 8.0
    cy.blur_glossy = 0.4
    cy.caustics_reflective = False
    cy.caustics_refractive = False
    for prop, val in (("use_denoising", True), ("denoiser", "OPENIMAGEDENOISE"), ("denoising_input_passes", "RGB_ALBEDO_NORMAL"), ("denoising_use_gpu", False)):
        try:
            setattr(cy, prop, val)
        except Exception as e:  # a name that moved between versions must not stop the render
            print("note: could not set cycles." + prop, "->", str(e)[:80], flush=True)
    color_management(scene, args.exposure, "picture")
    return scene, cam


def color_management(scene, exposure, mode):
    vs = scene.view_settings
    names = ("Khronos PBR Neutral", "AgX", "Standard") if mode == "picture" else ("Raw", "Standard")
    for n in names:
        try:
            vs.view_transform = n
            break
        except TypeError:
            continue
    try:
        vs.look = "None"
    except TypeError:
        pass
    vs.exposure = exposure if mode == "picture" else 0.0
    vs.gamma = 1.0
    scene.display_settings.display_device = "sRGB"
    print("view transform:", vs.view_transform, "| exposure", vs.exposure, flush=True)


def place_camera(cam, a_deg, b_deg):
    a, b = math.radians(a_deg), math.radians(b_deg)
    pos = Vector((CAM_DIST * math.sin(a) * math.cos(b), -CAM_DIST * math.cos(a) * math.cos(b), CAM_DIST * math.sin(b)))
    cam.location = pos
    cam.rotation_euler = (Vector((0, 0, 0)) - pos).to_track_quat("-Z", "Y").to_euler()


def depth_material():
    """Paints every surface with how near it is to the camera: white = nearest part of the object, black = farthest."""
    m = bpy.data.materials.new("DepthOverride")
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    camd = nt.nodes.new("ShaderNodeCameraData")
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.clamp = True
    mr.inputs["From Min"].default_value = CAM_DIST - HEIGHT_R
    mr.inputs["From Max"].default_value = CAM_DIST + HEIGHT_R
    mr.inputs["To Min"].default_value = 1.0
    mr.inputs["To Max"].default_value = 0.0
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = 1.0
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(camd.outputs["View Z Depth"], mr.inputs["Value"])
    nt.links.new(mr.outputs["Result"], em.inputs["Color"])
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    return m


def main():
    args = parse()
    os.makedirs(args.out, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene, cam = build(args)
    if args.save_blend:
        bpy.ops.wm.save_as_mainfile(filepath=args.save_blend)

    cols, rows = args.cols, args.rows
    a_deg = [(-args.ax + 2 * args.ax * i / (cols - 1)) if cols > 1 else 0.0 for i in range(cols)]
    b_deg = [(args.ay - 2 * args.ay * j / (rows - 1)) if rows > 1 else 0.0 for j in range(rows)]
    ci, rj = (cols - 1) // 2, (rows - 1) // 2
    views = [(i, j) for j in range(rows) for i in range(cols)]
    if args.only:
        views = [tuple(int(x) for x in p.split(",")) for p in args.only.split(";") if p.strip()]

    t_all = time.time()
    if not args.depth_only:
        for (i, j) in views:
            place_camera(cam, a_deg[i], b_deg[j])
            scene.render.filepath = os.path.join(args.out, "v_%d_%d.png" % (i, j))
            t0 = time.time()
            bpy.ops.render.render(write_still=True)
            print("view %d,%d  a=%.2f b=%.2f  %.1fs" % (i, j, a_deg[i], b_deg[j], time.time() - t0), flush=True)

    if not args.no_depth:
        vl = bpy.context.view_layer
        vl.material_override = depth_material()
        color_management(scene, 0.0, "data")
        scene.render.image_settings.color_depth = "16"
        scene.cycles.samples = 24
        scene.cycles.use_adaptive_sampling = False
        try:
            scene.cycles.use_denoising = False
        except Exception:
            pass
        scene.cycles.blur_glossy = 0.0
        globe = bpy.data.objects.get("Globe")
        for (i, j) in views:                                  # every view gets its own height map: the page uses the one nearest to where you look
            place_camera(cam, a_deg[i], b_deg[j])
            name = "depth_%d_%d.png" % (i, j)
            scene.render.filepath = os.path.join(args.out, name)
            # In the height map the glass globe is squashed flat (to a disc through its middle, facing this camera): the gold Z inside it is then
            # nearer than the glass, so it moves like the thing inside a globe when the page tilts the picture. With the real front of the globe
            # as its height the Z would slide along with the glass and show up twice, ghosted, between two rendered angles.
            if globe is not None and args.globe_depth < 1.0:
                globe.rotation_euler = cam.rotation_euler.copy()
                globe.scale = (1.0, 1.0, args.globe_depth)          # the camera looks along its own Z axis
            t0 = time.time()
            bpy.ops.render.render(write_still=True)
            if globe is not None:
                globe.rotation_euler = (0.0, 0.0, 0.0)
                globe.scale = (1.0, 1.0, 1.0)
            print("depth %s  %.1fs" % (name, time.time() - t0), flush=True)
        vl.material_override = None

    fov = 2 * math.atan((SENSOR_MM / 2) / FOCAL_MM)
    w_world = 2 * CAM_DIST * math.tan(fov / 2)
    meta = {
        "size": args.size, "cols": cols, "rows": rows, "a_deg": a_deg, "b_deg": b_deg, "center": [ci, rj],
        "cam_dist": CAM_DIST, "focal_mm": FOCAL_MM, "sensor_mm": SENSOR_MM, "fov_deg": math.degrees(fov), "w_world": w_world,
        "height_r": HEIGHT_R, "k_per_rad": HEIGHT_R / w_world, "samples": args.samples,
        "blender": bpy.app.version_string, "seconds": round(time.time() - t_all, 1),
    }
    with open(os.path.join(args.out, "meta.json"), "w") as f:
        json.dump(meta, f, indent=2)
    print("done in %.1fs" % (time.time() - t_all), flush=True)


main()
