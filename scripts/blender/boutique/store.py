"""
The Satti Dior boutique, built from numbers: the room, walnut-and-brass shelf bays, the central display table, island counters, the checkout,
the back-wall sign, and the lighting. Units are metres, z is up. The shop front is at y = 0, the back wall at y = D.

  x from -HW to +HW (10 m wide), y from 0 to D (12.5 m deep), ceiling at H (4.2 m).
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import bpy  # noqa: E402

import blib as L  # noqa: E402
import bottles as B  # noqa: E402

HW, D, H = 5.0, 12.5, 4.2
TABLE = (0.0, 6.4)


def materials(emit=1.0):
    M = {}
    M["floor"] = L.marble("Floor marble", base=(0.90, 0.86, 0.78), scale=0.45, tile=1.2, joint=0.003, rough=0.07, seed=2.0, tint=0.06, coat=0.75)
    M["plaster"] = L.plaster("Warm greige plaster", color=(0.30, 0.26, 0.21))
    M["ceiling"] = L.plaster("Ceiling plaster", color=(0.20, 0.17, 0.14))
    M["walnut"] = L.walnut("Walnut")
    M["dark_marble"] = L.marble("Nero marble", base=(0.020, 0.020, 0.025), vein=(0.30, 0.28, 0.24), gold=(0.78, 0.58, 0.30), scale=2.2, rough=0.05,
                                dark=True, seed=5.0, gold_amt=0.3, thin=0.26)
    M["cream_marble"] = L.marble("Champagne marble", base=(0.72, 0.66, 0.56), scale=1.2, rough=0.06, seed=7.0, coat=0.7)
    M["leather"] = L.leather("Cognac leather", color=(0.20, 0.085, 0.04))
    M["rug"] = L.plaster("Wool rug", color=(0.19, 0.15, 0.11), bump_s=0.3)
    M["shade"] = L.emission("Lamp shade", (1.0, 0.78, 0.50), 1.6 * emit)
    M["letters"] = L.emission("Lit letters", (1.0, 0.80, 0.52), 4.0 * emit)
    M["brass"] = L.metal("Brass", L.BRASS, 0.24)
    M["gold"] = L.metal("Letter gold", (0.97, 0.78, 0.42), 0.16)
    M["gold_sign"] = L.metal("Sign gold", (0.97, 0.78, 0.42), 0.34)      # satin: polished gold would only mirror the dark room
    M["glass"] = L.thin_glass("Shelf glass", (0.93, 0.97, 0.96))
    M["led"] = L.emission("LED line", L.WARM, 14 * emit)
    M["panel"] = L.emission("Shelf back panel", (1.0, 0.72, 0.44), 0.55 * emit)
    M["sign"] = L.emission_radial("Sign panel", (1.0, 0.52, 0.22), 0.62 * emit, 0.09 * emit, scale=(1 / 1.8, 0.0, 1 / 1.7), r0=0.0, r1=1.25)
    M["cove"] = L.emission("Cove light", L.WARM, 7 * emit)
    M["downlight"] = L.emission("Downlight", (1.0, 0.86, 0.66), 30 * emit)
    M["ring"] = L.emission("Ring light", L.WARM_SOFT, 12 * emit)
    M["dark"] = L.principled("Dark metal", base=(0.02, 0.02, 0.022), metal=1.0, rough=0.35)
    return M


def templates(N, c):
    """One hidden copy of each bottle, for filling shelves (clones share the meshes, so 100 bottles cost little)."""
    tpl = {}
    for key in B.ALL:
        bt = B.build(key, N, c)
        bt.root(c)
        bt.hide()
        tpl[key] = bt
    return tpl


# ---------------------------------------------------------------- the room
def shell(M, c):
    L.box("Floor", (2 * HW, D, 0.1), (0, D / 2, -0.05), M["floor"], c=c)
    L.box("Ceiling", (2 * HW + 0.6, D + 0.6, 0.2), (0, D / 2, H + 0.1), M["ceiling"], c=c)
    L.box("Wall left", (0.3, D, H), (-HW - 0.15, D / 2, H / 2), M["plaster"], c=c)
    L.box("Wall right", (0.3, D, H), (HW + 0.15, D / 2, H / 2), M["plaster"], c=c)
    L.box("Wall back", (2 * HW + 0.6, 0.3, H), (0, D + 0.15, H / 2), M["plaster"], c=c)
    L.box("Wall front", (2 * HW + 0.6, 0.3, H), (0, -0.15, H / 2), M["plaster"], c=c)
    # brass inlays in the floor: two rings round the table and a line near the walls
    cx, cy = TABLE
    L.disc_ring("Inlay ring outer", 3.00, 3.016, 0.003, (cx, cy, 0.0), M["brass"], c=c)
    L.disc_ring("Inlay ring inner", 2.35, 2.362, 0.003, (cx, cy, 0.0), M["brass"], c=c)
    for name, size, loc in (("front", (2 * HW - 1.0, 0.014, 0.003), (0, 0.5, 0.0015)), ("back", (2 * HW - 1.0, 0.014, 0.003), (0, D - 0.5, 0.0015)),
                            ("left", (0.014, D - 1.0, 0.003), (-HW + 0.5, D / 2, 0.0015)), ("right", (0.014, D - 1.0, 0.003), (HW - 0.5, D / 2, 0.0015))):
        L.box("Inlay line " + name, size, loc, M["brass"], c=c)
    # skirting
    L.box("Skirting left", (0.02, D, 0.10), (-HW + 0.01, D / 2, 0.05), M["brass"], c=c)
    L.box("Skirting right", (0.02, D, 0.10), (HW - 0.01, D / 2, 0.05), M["brass"], c=c)
    # cove light lines: they graze the walls and wash the ceiling
    L.box("Cove left", (0.06, D - 0.6, 0.012), (-HW + 0.32, D / 2, H - 0.006), M["cove"], c=c)
    L.box("Cove right", (0.06, D - 0.6, 0.012), (HW - 0.32, D / 2, H - 0.006), M["cove"], c=c)
    L.box("Cove back", (2 * HW - 0.6, 0.06, 0.012), (0, D - 0.32, H - 0.006), M["cove"], c=c)


def back_wall(M, c):
    """Fluted walnut either side of a glowing panel with the house name in brass letters."""
    at = D - 0.04
    L.box("Back backing", (2 * HW, 0.04, H), (0, D - 0.02, H / 2), M["walnut"], c=c)
    L.fluted("Back flutes left", -HW, -1.85, 0.0, H, at, 0.06, 0.022, M["walnut"], axis="x", sign=-1.0, c=c)
    L.fluted("Back flutes right", 1.85, HW, 0.0, H, at, 0.06, 0.022, M["walnut"], axis="x", sign=-1.0, c=c)
    L.box("Sign panel", (3.6, 0.04, 3.4), (0, D - 0.03, 2.3), M["sign"], c=c)
    for name, size, loc in (("top", (3.72, 0.07, 0.05), (0, D - 0.04, 4.0)), ("bottom", (3.72, 0.07, 0.05), (0, D - 0.04, 0.6)),
                            ("left", (0.05, 0.07, 3.4), (-1.85, D - 0.04, 2.3)), ("right", (0.05, 0.07, 3.4), (1.85, D - 0.04, 2.3))):
        L.box("Sign frame " + name, size, loc, M["brass"], bevel_w=0.004, c=c)
    # letters are extruded both ways round their plane, so the plane sits half a letter-depth in front of the panel face (D - 0.05)
    L.text3d("Sign name", L.BRAND, 0.40, (0, D - 0.0705, 2.55), M["gold_sign"], extrude=0.016, bevel_d=0.004, spacing=1.38, c=c)
    L.text3d("Sign tagline", L.TAGLINE, 0.105, (0, D - 0.0595, 1.95), M["gold_sign"], extrude=0.008, bevel_d=0.002, spacing=2.1, c=c)


# ---------------------------------------------------------------- the displays
# Which bottles fill which bay: (side, bay number) -> bottle keys. The area signs sit over the bays: FOR HER over left 0-1, UNISEX over left 2-3,
# EXCLUSIVE over left 4, FOR HIM over right 0-1, NEW ARRIVALS over right 2-3 (area_signs()).
AREA_KEYS = {
    (-1, 0): ["B04", "B06", "B08", "B05"], (-1, 1): ["B08", "B04", "B06", "B05"],
    (-1, 2): ["B01", "B03", "B09", "B05"], (-1, 3): ["B09", "B01", "B05", "B03"],
    (-1, 4): ["B10", "B06", "B10", "B05"],
    (1, 0): ["B02", "B07", "B03", "B09"], (1, 1): ["B07", "B03", "B02", "B09"],
    (1, 2): ["B08", "B09", "B07", "B01"], (1, 3): ["B01", "B07", "B08", "B09"],
}
SHELF_Z = [1.0 + 0.3 * k for k in range(9)]      # nine glass shelves 30 cm apart, like a real fragrance wall
PER_SHELF = 8


def bays(side, count, M, tpl, c, y_first=2.9, pitch=1.9):
    """Wall bays: a walnut cabinet, a glowing back, nine glass shelves with an LED line under each, eight bottles on every shelf (sizes and turns vary)."""
    xw, inward = side * HW, -side
    tagside = "L" if side < 0 else "R"
    for i in range(count):
        keys = AREA_KEYS[(side, i)]
        y0 = y_first + pitch * i
        tag = "%s%d" % (tagside, i)
        L.box("Bay %s base" % tag, (0.50, 1.80, 0.85), (xw + inward * 0.25, y0, 0.425), M["walnut"], bevel_w=0.004, c=c)
        L.box("Bay %s top" % tag, (0.54, 1.84, 0.03), (xw + inward * 0.27, y0, 0.865), M["dark_marble"], bevel_w=0.002, c=c)
        L.box("Bay %s glow" % tag, (0.03, 1.80, 2.75), (xw + inward * 0.015, y0, 2.255), M["panel"], c=c)
        L.box("Bay %s cap" % tag, (0.50, 1.84, 0.06), (xw + inward * 0.25, y0, 3.65), M["brass"], bevel_w=0.004, c=c)
        for lvl, z in enumerate(SHELF_Z):
            L.box("Bay %s shelf %d" % (tag, lvl), (0.38, 1.80, 0.014), (xw + inward * 0.21, y0, z), M["glass"], c=c)
            L.box("Bay %s led %d" % (tag, lvl), (0.012, 1.74, 0.008), (xw + inward * 0.385, y0, z - 0.012), M["led"], c=c)
            for j in range(PER_SHELF):
                n = i * 31 + lvl * 7 + j * 13 + (5 if side > 0 else 0)
                key = keys[n % len(keys)]
                turn = math.radians(90 * side * -1 + (n * 37) % 25 - 12)
                B.clone(tpl[key], "%s s%d b%d" % (tag, lvl, j), (xw + inward * 0.2, y0 + (j - (PER_SHELF - 1) / 2) * 0.215, z + 0.007), turn,
                        scale=0.9 + 0.05 * (n % 5), c=c)
    for i in range(count + 1):
        L.box("Bay %s upright %d" % (tagside, i), (0.46, 0.04, 3.7), (xw + inward * 0.23, y_first - pitch / 2 + pitch * i, 1.85), M["brass"], bevel_w=0.003, c=c)


def area_signs(M, c):
    """Lit brass lettering above the bays, so a visitor can tell the areas apart."""
    for side, label, y in ((-1, "FOR HER", 3.85), (-1, "UNISEX", 7.65), (-1, "EXCLUSIVE", 10.5), (1, "FOR HIM", 3.85), (1, "NEW ARRIVALS", 7.65)):
        L.text3d("Area sign " + label, label, 0.13, (side * (HW - 0.0075), y, 3.98), M["letters"], rot=(math.pi / 2, 0.0, -side * math.pi / 2), extrude=0.006,
                 bevel_d=0.0015, spacing=1.7, c=c)


def _group(name, loc, rot_z, c):
    e = bpy.data.objects.new(name, None)
    e.empty_display_type = "PLAIN_AXES"
    e.empty_display_size = 0.05
    L.link(e, c)
    e.location = loc
    e.rotation_euler = (0.0, 0.0, rot_z)
    return e


def armchair(name, loc, rot_z, M, c):
    """A club armchair that faces -y before the turn: leather seat, back and arms on brass legs."""
    g = _group(name, loc, rot_z, c)
    parts = [L.box(name + " seat", (0.74, 0.66, 0.16), (0, -0.02, 0.34), M["leather"], bevel_w=0.04, c=c),
             L.box(name + " back", (0.74, 0.14, 0.48), (0, 0.31, 0.62), M["leather"], bevel_w=0.04, rot=(0.12, 0.0, 0.0), c=c),
             L.box(name + " arm L", (0.12, 0.66, 0.24), (-0.31, -0.02, 0.50), M["leather"], bevel_w=0.035, c=c),
             L.box(name + " arm R", (0.12, 0.66, 0.24), (0.31, -0.02, 0.50), M["leather"], bevel_w=0.035, c=c)]
    for sx in (-0.30, 0.30):
        for sy in (-0.27, 0.25):
            parts.append(L.cyl(name + " leg", 0.018, 0.26, (sx, sy, 0.0), M["brass"], seg=12, c=c))
    for p in parts:
        p.parent = g
    return g


def lounge(M, tpl, c, cx=-2.3, cy=10.7):
    """A seating corner for trying a scent in peace: rug, two armchairs, a marble coffee table with two bottles on it, a floor lamp."""
    L.cyl("Rug", 1.9, 0.012, (cx, cy, 0.0), M["rug"], seg=96, c=c)
    L.disc_ring("Rug trim", 1.86, 1.90, 0.013, (cx, cy, 0.0), M["brass"], c=c)
    L.cyl("Coffee table foot", 0.26, 0.02, (cx, cy, 0.012), M["brass"], seg=48, bevel_w=0.002, c=c)
    L.cyl("Coffee table stem", 0.05, 0.40, (cx, cy, 0.03), M["brass"], seg=24, c=c)
    L.cyl("Coffee table top", 0.44, 0.035, (cx, cy, 0.43), M["dark_marble"], seg=64, bevel_w=0.003, c=c)
    L.disc_ring("Coffee table trim", 0.44, 0.452, 0.035, (cx, cy, 0.43), M["brass"], c=c)
    B.clone(tpl["B04"], "Lounge bottle white", (cx - 0.12, cy + 0.06, 0.465), math.radians(20), c=c)
    B.clone(tpl["B03"], "Lounge bottle amber", (cx + 0.14, cy - 0.05, 0.465), math.radians(-30), c=c)
    armchair("Armchair west", (cx - 1.1, cy, 0.0), math.pi / 2, M, c)           # faces +x, towards the table
    armchair("Armchair east", (cx + 1.1, cy, 0.0), -math.pi / 2, M, c)          # faces -x
    lx, ly = cx - 1.75, cy + 1.05
    L.cyl("Lamp foot", 0.17, 0.02, (lx, ly, 0.0), M["brass"], seg=32, c=c)
    L.cyl("Lamp pole", 0.011, 1.5, (lx, ly, 0.02), M["brass"], seg=12, c=c)
    L.cyl("Lamp shade", 0.20, 0.30, (lx, ly, 1.5), M["shade"], seg=48, c=c)


def centre(M, tpl, N, c):
    """The round exhibition table: a champagne marble top on a walnut column, nine bottles in an outer ring and eight in an inner ring, the collector's
    edition on a slim pedestal in the middle, a ring light above."""
    cx, cy = TABLE
    L.cyl("Table plinth", 1.45, 0.14, (cx, cy, 0.0), M["dark_marble"], seg=96, bevel_w=0.004, c=c)
    L.disc_ring("Table plinth trim", 1.45, 1.47, 0.006, (cx, cy, 0.14), M["brass"], c=c)
    L.cyl("Table column", 0.50, 0.76, (cx, cy, 0.14), M["walnut"], seg=64, c=c)
    L.cyl("Table top", 1.08, 0.05, (cx, cy, 0.90), M["cream_marble"], seg=96, bevel_w=0.004, c=c)
    L.disc_ring("Table top trim", 1.08, 1.096, 0.05, (cx, cy, 0.90), M["brass"], c=c)
    L.cyl("Table pedestal", 0.21, 0.30, (cx, cy, 0.95), M["dark_marble"], seg=64, bevel_w=0.003, c=c)
    L.disc_ring("Pedestal trim", 0.21, 0.222, 0.012, (cx, cy, 1.238), M["brass"], c=c)
    keys = ["B01", "B02", "B03", "B04", "B05", "B06", "B07", "B08", "B09"]
    for k, key in enumerate(keys):                       # outer ring, full detail, each turned to face outwards
        phi = math.radians(-90 + 360 * k / len(keys))
        bt = B.build(key, N, c)
        root = bt.root(c)
        root.location = (cx + 0.84 * math.cos(phi), cy + 0.84 * math.sin(phi), 0.95)
        root.rotation_euler = (0.0, 0.0, phi + math.pi / 2)
        B.place(bt, "Table outer " + key, root.location, phi + math.pi / 2)
    inner = ["B07", "B04", "B09", "B02", "B06", "B01", "B08", "B05"]
    for k, key in enumerate(inner):                      # inner ring, between the outer ones, shared meshes
        phi = math.radians(-90 + 22.5 + 360 * k / len(inner))
        B.clone(tpl[key], "Table inner " + key, (cx + 0.52 * math.cos(phi), cy + 0.52 * math.sin(phi), 0.95), phi + math.pi / 2, c=c)
    bt = B.build("B10", N, c)
    root = bt.root(c)
    root.location = (cx, cy, 1.245)
    root.rotation_euler = (0.0, 0.0, 0.0)
    B.place(bt, "Table hero B10", root.location, 0.0)
    # the ring light: a brass ring with a glowing inner ring, hung on three rods
    L.torus("Ring light brass", 1.25, 0.022, M["brass"], loc=(cx, cy, 3.2), c=c)
    L.torus("Ring light glow", 1.25, 0.012, M["ring"], loc=(cx, cy, 3.175), c=c)
    for k in range(3):
        a = math.radians(90 + 120 * k)
        L.cyl("Ring light rod %d" % k, 0.004, H - 3.2, (cx + 1.25 * math.cos(a), cy + 1.25 * math.sin(a), 3.2), M["brass"], seg=8, c=c)


def islands(M, tpl, c):
    for sx in (-3.0, 3.0):
        x, y = sx, 5.6
        t = "L" if sx < 0 else "R"
        L.box("Island %s base" % t, (0.9, 2.6, 0.82), (x, y, 0.41), M["walnut"], bevel_w=0.01, c=c)
        L.box("Island %s toe" % t, (0.82, 2.5, 0.07), (x, y, 0.035), M["dark"], c=c)
        L.box("Island %s top" % t, (1.0, 2.7, 0.04), (x, y, 0.84), M["dark_marble"], bevel_w=0.003, c=c)
        L.box("Island %s brass" % t, (1.02, 2.72, 0.006), (x, y, 0.8175), M["brass"], c=c)
        for j in range(4):
            key = B.ALL[(j * 3 + (4 if sx > 0 else 0) + 1) % 10]
            B.clone(tpl[key], "Island %s b%d" % (t, j), (x, y + (j - 1.5) * 0.62, 0.86), 0.0, c=c)


def checkout(M, c):
    x, y = 3.0, 10.9
    L.box("Checkout body", (3.2, 0.85, 1.0), (x, y, 0.5), M["walnut"], bevel_w=0.008, c=c)
    L.box("Checkout top", (3.3, 0.95, 0.05), (x, y, 1.025), M["dark_marble"], bevel_w=0.004, c=c)
    L.box("Checkout brass line", (3.32, 0.97, 0.006), (x, y, 0.995), M["brass"], c=c)
    L.box("Checkout tablet", (0.30, 0.20, 0.012), (x - 0.7, y - 0.12, 1.056), M["dark"], bevel_w=0.003, c=c)


STATION = (-3.0, 1.45)       # the fragrance discovery station: a lectern where a visitor chooses a mood and a family


def station(M, c):
    x, y = STATION
    L.box("Station base", (0.62, 0.46, 0.86), (x, y, 0.43), M["walnut"], bevel_w=0.008, c=c)
    L.box("Station toe", (0.54, 0.40, 0.06), (x, y, 0.03), M["dark"], c=c)
    L.box("Station slab", (0.74, 0.58, 0.04), (x, y, 0.88), M["dark_marble"], bevel_w=0.003, c=c)
    L.box("Station slab line", (0.76, 0.60, 0.006), (x, y, 0.857), M["brass"], c=c)
    L.box("Station screen", (0.52, 0.018, 0.34), (x, y - 0.02, 1.13), M["panel"], rot=(math.radians(-18), 0.0, 0.0), c=c)
    for name, sx in (("L", -0.275), ("R", 0.275)):
        L.box("Station frame " + name, (0.02, 0.03, 0.36), (x + sx, y - 0.02, 1.13), M["brass"], bevel_w=0.003, rot=(math.radians(-18), 0.0, 0.0), c=c)
    L.box("Station frame top", (0.57, 0.03, 0.02), (x, y - 0.065, 1.30), M["brass"], bevel_w=0.003, rot=(math.radians(-18), 0.0, 0.0), c=c)
    L.box("Station frame bottom", (0.57, 0.03, 0.02), (x, y + 0.025, 0.96), M["brass"], bevel_w=0.003, rot=(math.radians(-18), 0.0, 0.0), c=c)
    L.text3d("Station sign", "SCENT DISCOVERY", 0.10, (x, 0.056, 2.15), M["letters"], rot=(math.pi / 2, 0.0, math.pi), extrude=0.006, bevel_d=0.0015, spacing=1.7, c=c)


# ---------------------------------------------------------------- light
def lights(power, M, c):
    cx, cy = TABLE
    zc = H - 0.1
    spots = []
    for sx in (-1.1, 1.1):
        for sy in (-1.1, 1.1):
            spots.append(("Table spot", (cx + sx, cy + sy, zc), (cx, cy, 1.0), 450, 34))
    for sx in (-3.0, 3.0):
        for sy in (-0.7, 0.7):
            spots.append(("Island spot", (sx, 5.6 + sy * 1.2, zc), (sx, 5.6 + sy * 1.2, 0.9), 200, 36))
    for side, count in ((-1, 5), (1, 4)):
        for i in range(count):
            y0 = 2.9 + 1.9 * i
            spots.append(("Bay spot", (side * (HW - 1.3), y0, zc), (side * (HW - 0.25), y0, 2.1), 260, 58))
    spots.append(("Checkout spot", (3.0, 10.4, zc), (3.0, 10.9, 1.05), 220, 40))
    spots.append(("Station spot", (STATION[0], STATION[1] + 0.5, zc), (STATION[0], STATION[1], 0.95), 220, 44))
    for name, loc, target, w, cone in spots:
        L.spot(name, loc, target, w * power, cone, 0.75, L.WARM_SOFT, 0.05, c=c)
        L.cyl("Downlight disc", 0.05, 0.004, (loc[0], loc[1], H - 0.004), M["downlight"], seg=24, c=c)
        L.disc_ring("Downlight trim", 0.05, 0.06, 0.006, (loc[0], loc[1], H - 0.006), M["brass"], seg=24, c=c)
    for sx in (-1.5, 1.5):                      # two narrow spots that wash the brand sign, so its letters are lit gold and not a dark outline
        L.spot("Sign wash", (sx, D - 1.3, H - 0.1), (0.0, D - 0.07, 2.4), 400 * power, 75, 0.8, L.WARM_SOFT, 0.06, c=c)
    L.point("Lamp light", (-4.05, 11.75, 1.62), 25 * power, L.WARM, 0.12, c=c)
    L.spot("Lounge spot", (-2.3, 10.7, zc), (-2.3, 10.7, 0.45), 260 * power, 42, 0.7, L.WARM_SOFT, 0.05, c=c)
    L.area("Soft fill", (0.0, 6.3, H - 0.15), (0.0, 6.3, 0.0), 7.0, 60 * power, (1.0, 0.86, 0.68), size_y=9.0, c=c)
    L.area("Entrance fill", (0.0, 0.8, 3.2), (0.0, 6.0, 0.8), 4.0, 50 * power, (1.0, 0.95, 0.88), size_y=2.0, c=c)


def build(args):
    """Builds everything and returns nothing; the entry script sets up the camera and renders."""
    M = materials(args.emit)
    stage = L.col("Architecture")
    furn = L.col("Displays")
    prod = L.col("Products")
    lit = L.col("Lights")
    tpl_col = L.col("Bottle templates")
    shell(M, stage)
    back_wall(M, stage)
    tpl = templates(args.shelf_N, tpl_col)
    bays(-1, 5, M, tpl, furn)
    bays(1, 4, M, tpl, furn)
    area_signs(M, stage)
    islands(M, tpl, furn)
    checkout(M, furn)
    station(M, furn)
    lounge(M, tpl, furn)
    centre(M, tpl, args.N, prod)
    L.world((0.004, 0.0035, 0.003), 1.0)
    lights(args.power, M, lit)
    return M
