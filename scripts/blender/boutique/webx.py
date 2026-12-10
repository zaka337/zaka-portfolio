"""
Shared pieces of the web pipeline (web_bake.py bakes the light, web_export.py writes the files the page loads).

How the light gets to the page
  * The room's big flat surfaces (floor, ceiling, the four walls) are baked on dense grids ("BAKE floor" ...): one colour per grid point, written out as
    small pictures that the page lays over a plain quad.
  * Everything else that catches light (walnut, marble, leather, rug) is cut into small triangles ("WEB ...") and baked per vertex.
  * Metals, glass and glowing parts are not lit by a bake at all: the page gives them reflections and their own glow.
  * Each bottle gets a tiny probe above it, so the page can tint the bottle by the light on its shelf.
Coordinates stay Blender's (metres, z up); web_export.py turns them into the page's (x, up, -y).
"""
import math
import re

import bmesh
import bpy

HW, D, H = 5.0, 12.5, 4.2

# material name (without the .001 Blender adds to duplicates) -> the class the page knows
MAT_CLASS = {
    "Floor marble": "floor", "Warm greige plaster": "plaster", "Ceiling plaster": "ceiling", "Walnut": "walnut", "Nero marble": "dark_marble",
    "Champagne marble": "cream_marble", "Cognac leather": "leather", "Wool rug": "rug", "Lamp shade": "shade", "Lit letters": "letters",
    "Brass": "brass", "Letter gold": "gold", "Sign gold": "gold_sign", "Shelf glass": "glass", "LED line": "led", "Shelf back panel": "panel",
    "Sign panel": "sign", "Cove light": "cove", "Downlight": "downlight", "Ring light": "ring", "Dark metal": "dark", "Probe white": "probe",
}
LIT = {"walnut", "dark_marble", "cream_marble", "leather", "rug"}          # baked per vertex
BOTTLE_DATA = re.compile(r"^B(0[1-9]|10) ")                                  # mesh names of bottle parts (shared by every clone)

# the six surfaces baked as grids: name, origin, u axis, v axis, size u, size v, normal (into the room), the original objects they replace, material
PLANES = [
    ("floor", (-HW, 0.0, 0.0), (1, 0, 0), (0, 1, 0), 2 * HW, D, (0, 0, 1), ("Floor",), "Floor marble"),
    ("ceiling", (-HW, 0.0, H), (1, 0, 0), (0, 1, 0), 2 * HW, D, (0, 0, -1), ("Ceiling",), "Ceiling plaster"),
    ("wall_l", (-HW, 0.0, 0.0), (0, 1, 0), (0, 0, 1), D, H, (1, 0, 0), ("Wall left",), "Warm greige plaster"),
    ("wall_r", (HW, 0.0, 0.0), (0, 1, 0), (0, 0, 1), D, H, (-1, 0, 0), ("Wall right",), "Warm greige plaster"),
    ("wall_b", (-HW, D - 0.04, 0.0), (1, 0, 0), (0, 0, 1), 2 * HW, H, (0, -1, 0), ("Back backing",), "Walnut"),
    ("wall_f", (-HW, 0.0, 0.0), (1, 0, 0), (0, 0, 1), 2 * HW, H, (0, 1, 0), ("Wall front",), "Warm greige plaster"),
]


def mat_key(ob):
    """The class of an object's first material, or None."""
    data = ob.data if ob.type in ("MESH", "FONT", "CURVE") else None
    if data is None or not data.materials or data.materials[0] is None:
        return None
    return MAT_CLASS.get(data.materials[0].name.split(".")[0])


def is_bottle_part(ob):
    return ob.type == "MESH" and bool(BOTTLE_DATA.match(ob.data.name))


def is_text(ob):
    return ob.type == "FONT"


def world_bmesh(ob, dg):
    """The object as it renders (modifiers applied) in world space, as a bmesh."""
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    bm = bmesh.new()
    bm.from_mesh(me)
    bpy.data.meshes.remove(me)
    bm.transform(ob.matrix_world)
    return bm


def split_sharp(bm, angle=math.radians(35.0)):
    """Cuts the mesh along its hard edges so every vertex has one normal (a vertex on a box corner becomes three)."""
    hard = [e for e in bm.edges if len(e.link_faces) == 2 and (not e.smooth or e.calc_face_angle(0.0) > angle)]
    if hard:
        bmesh.ops.split_edges(bm, edges=hard)


def subdivide(bm, top_len=0.05, side_len=0.09, max_passes=9):
    """Cuts long edges in half until none is longer than top_len (on faces that face up or down) or side_len (the others)."""
    big = [f for f in bm.faces if len(f.verts) > 4]
    if big:
        bmesh.ops.poke(bm, faces=big)
    for _ in range(max_passes):
        bm.normal_update()
        todo = []
        for e in bm.edges:
            ln = e.calc_length()
            if ln <= top_len:
                continue
            lim = side_len
            for f in e.link_faces:
                if abs(f.normal.z) > 0.7:
                    lim = top_len
                    break
            if ln > lim:
                todo.append(e)
        if not todo:
            break
        bmesh.ops.subdivide_edges(bm, edges=todo, cuts=1, use_grid_fill=True)
    bm.normal_update()


def smooth_all(bm):
    for f in bm.faces:
        f.smooth = True


def grid_mesh(name, origin, u, v, su, sv, step, normal, mat):
    """A flat grid of quads (nx x ny cells of about `step` metres) facing `normal`, with a point colour attribute to bake into."""
    nx, ny = max(1, round(su / step)), max(1, round(sv / step))
    ux, uy, uz = u
    vx, vy, vz = v
    ox, oy, oz = origin
    verts = []
    for j in range(ny + 1):
        fv = sv * j / ny
        for i in range(nx + 1):
            fu = su * i / nx
            verts.append((ox + ux * fu + vx * fv, oy + uy * fu + vy * fv, oz + uz * fu + vz * fv))
    cx = (uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx)
    flip = (cx[0] * normal[0] + cx[1] * normal[1] + cx[2] * normal[2]) < 0
    faces = []
    w = nx + 1
    for j in range(ny):
        for i in range(nx):
            a, b, c, d = j * w + i, j * w + i + 1, (j + 1) * w + i + 1, (j + 1) * w + i
            faces.append((a, d, c, b) if flip else (a, b, c, d))
    me = bpy.data.meshes.new("BAKE " + name)
    me.from_pydata(verts, [], faces)
    me.update()
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    if mat is not None:
        me.materials.append(mat)
    at = me.color_attributes.new("Bake", "FLOAT_COLOR", "POINT")
    me.color_attributes.active_color = at
    ob = bpy.data.objects.new("BAKE " + name, me)
    ob["grid"] = [nx, ny]
    ob["plane"] = name
    return ob
