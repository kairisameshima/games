"""Roller Rush storefront kit: surf shop, taco stand, arcade, ice cream parlour, sunglasses
kiosk and two background blocks. Front faces -Y, origin at ground-contact front-centre.

Run: /Applications/Blender.app/Contents/MacOS/Blender -b --python-exit-code 3 --python art/shops.py -- [mode]
Modes: 'preview' (fast, no bake, quick renders), anything else = full (bake + contact sheets + export).
"""
import math
import random
import sys
from pathlib import Path

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector

sys.path.insert(0, str(Path(__file__).parent))
import kit
import signs
from kit import Build, srgb

OUT = kit.ASSETS / 'shops.glb'
PREVIEW = Path('/tmp/rr-art/shops')
PREVIEW.mkdir(parents=True, exist_ok=True)
FONT = '/tmp/rr-art/fonts/Bungee-Regular.ttf'

MODE = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 1 else 'full'
PREVIEW_MODE = MODE == 'preview'

WHITE = srgb(0xFFFFFF)
CREAM = srgb(0xFFF1D8)
CORAL = srgb(0xFA674E)
ROSE = srgb(0xFF436A)
GOLD = srgb(0xFFB32D)
TEAL = srgb(0x21CDD0)
DEEPTEAL = srgb(0x14808C)
NAVY = srgb(0x293055)
PLUM = srgb(0x5A3566)
Point = tuple
TIMBER = srgb(0xB98A5E)
TIMBER2 = srgb(0x9A6B47)
WEATHERED = srgb(0xA89880)
FOLIAGE = srgb(0x4F8F3A)
BLEACH = srgb(0x9DB56A)


# --------------------------------------------------------------------------- generic helpers

def tint_var(color, spread=0.04, seed=None):
    rng = random.Random(seed)
    return tuple(max(0.0, min(1.0, c + rng.uniform(-spread, spread))) for c in color)


def rect_panel(b: Build, finish: str, tint, p_bl: Vector, u_vec: Vector, v_vec: Vector, w: float, h: float,
               uv_name: str | None = None) -> None:
    """Flat rectangle: bl corner + right axis (u) + up axis (v). Visible-face normal = u x v."""
    bl = Vector(p_bl)
    br = bl + Vector(u_vec) * w
    tr = br + Vector(v_vec) * h
    tl = bl + Vector(v_vec) * h
    uv = None
    if uv_name:
        u0, v0, u1, v1 = signs.uv(uv_name)
        uv = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    b.quad(finish, tint, [bl, br, tr, tl], uv)


def disc(b: Build, finish: str, tint, center: Vector, radius: float, segments: int = 20, flip: bool = False) -> None:
    pts = [Vector(center) + Vector((math.cos(a) * radius, 0, math.sin(a) * radius))
           for a in (2 * math.pi * i / segments for i in range(segments))]
    # Default ring lies in the XZ plane; this helper is only used for the -Y facing porthole glass.
    corners = [Vector((p.x, center[1], p.z)) for p in pts]
    if flip:
        corners = list(reversed(corners))
    b.quad(finish, tint, corners)


def scallop_valance(b: Build, finish: str, tints: list, cx: float, cy: float, ztop: float, width: float, n: int,
                     radius: float, depth: float = 0.03) -> None:
    """A row of n semicircular canvas scallops hanging from (cx..width, ztop) at depth y=cy."""
    steps = 10
    r = width / (2 * n) if radius is None else radius
    span = width / n
    for i in range(n):
        x = cx - width / 2 + span / 2 + i * span
        outline = [(r * math.cos(a), -r * math.sin(a)) for a in
                   (math.pi * k / steps for k in range(steps + 1))]
        outline = [(px * (span / (2 * r)), pz) for px, pz in outline]
        b.slab(finish, tints[i % len(tints)], outline, depth, center=(x, cy, ztop))


def surfboard(b: Build, tint, origin: Vector, rotate: tuple, length: float = 1.7,
              width: float = 0.42, thickness: float = 0.055, steps: int = 10) -> None:
    """A simple rounded-nose, round-tail board standing on its tail at `origin`. `rotate` in radians, like box()."""
    m = Euler(rotate).to_matrix().to_4x4()
    up = (m @ Vector((0, 0, 1, 0))).to_3d()
    side = (m @ Vector((1, 0, 0, 0))).to_3d()
    thick = (m @ Vector((0, 1, 0, 0))).to_3d()
    rings = []
    for i in range(steps + 1):
        t = i / steps
        w = width * (0.1 + 0.9 * math.sin(math.pi * min(1.0, 0.06 + 0.9 * t)) ** 0.6)
        th = thickness * (0.3 + 0.7 * math.sin(math.pi * t))
        c = Vector(origin) + up * length * t
        rings.append([c + side * math.cos(a) * w / 2 + thick * math.sin(a) * th / 2
                      for a in (0, math.pi / 2, math.pi, 3 * math.pi / 2)])
    b.loft('paint', tint, rings)


def add_text(b: Build, text: str, size: float, extrude: float, bevel: float, finish: str, tint, matrix: Matrix,
             align_x: str = 'CENTER', align_y: str = 'CENTER', font_path: str = FONT, resolution: int = 1,
             bevel_res: int = 1) -> None:
    """Converts a Blender text object to geometry and welds it into `b`'s bmesh."""
    font = bpy.data.fonts.load(font_path, check_existing=True)
    data = bpy.data.curves.new('sign_text', 'FONT')
    data.body = text
    data.font = font
    data.size = size
    data.extrude = extrude / 2
    data.bevel_depth = bevel
    data.bevel_resolution = bevel_res
    data.resolution_u = resolution
    data.align_x = align_x
    data.align_y = align_y
    obj = bpy.data.objects.new('sign_text', data)
    bpy.context.scene.collection.objects.link(obj)
    bpy.context.view_layer.update()
    depsgraph = bpy.context.evaluated_depsgraph_get()
    mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(depsgraph))
    slot = b._slot(finish)
    vmap = {}
    for v in mesh.vertices:
        vmap[v.index] = b.bm.verts.new(matrix @ Vector(v.co))
    for poly in mesh.polygons:
        try:
            face = b.bm.faces.new([vmap[i] for i in poly.vertices])
        except ValueError:
            continue
        face.material_index = slot
        face.smooth = True
        for loop in face.loops:
            loop[b.tint] = (*tint, 1)
    b.bm.normal_update()
    bpy.data.objects.remove(obj)
    bpy.data.meshes.remove(mesh)
    bpy.data.curves.remove(data)


def sloped_awning(b: Build, tints: list, cx: float, width: float, n: int, attach_z: float, drop: float,
                   depth: float, thick: float = 0.06) -> float:
    """n flush-mounted sloped canvas stripes (loft, so the back edge butts the wall with no overlap).
    Returns the z of the finished front-bottom edge, for hanging a valance."""
    seg = width / n
    front_z = attach_z - drop
    cross = [(0, attach_z), (-depth, front_z), (-depth, front_z - thick), (0, attach_z - thick)]
    for i in range(n):
        x0, x1 = cx - width / 2 + i * seg, cx - width / 2 + (i + 1) * seg
        rings = [[(x, y, z) for y, z in cross] for x in (x0, x1)]
        b.loft('cloth', tints[i % len(tints)], rings)
    return front_z - thick


def lamp_bulb(b: Build, tint, center: Point, radius: float = 0.035, steps: int = 5) -> None:
    profile = [(0, -radius), (radius, -radius * 0.2), (radius * 0.7, radius * 0.6), (0, radius)]
    b.lathe('lamp', tint, profile, center=center, steps=steps)


def swirl_cone(b: Build, tints: list, center: Point, radius: float, height: float, steps: int = 20,
               rings: int = 8) -> None:
    """A soft-serve cone: tapering lathe rings with a banded tint per level and a slight spiral offset."""
    row = []
    for i in range(rings + 1):
        t = i / rings
        r = radius * (1 - t) ** 0.7
        h = height * t
        spiral = 0.4 * r * math.sin(t * math.pi * 2.2)
        row.append((r, h, spiral))
    loft_rings = []
    for r, h, spiral in row:
        ring = [Vector(center) + Vector((math.cos(a) * r + spiral * 0.3, math.sin(a) * r, h))
                for a in (2 * math.pi * k / steps for k in range(steps))]
        loft_rings.append(ring)
    level_tints = [tints[i % len(tints)] for i in range(rings + 1)]
    b.loft('paint', tints[0], loft_rings, tints=level_tints)


# --------------------------------------------------------------------------- +X side-wall detail kit
# All of these assume the decorated wall's outward face normal is +X, sitting at x=xw, horizontal
# extent along Y, vertical extent along Z -- which is exactly the wall the in-game chase camera reads most.

def downpipe(b: Build, tint, xw: float, y: float, z0: float, z1: float, radius: float = 0.03, brackets: int = 3) -> None:
    b.tube('metal', tint, [(xw + radius, y, z0), (xw + radius, y, z1)], radius, steps=8)
    for i in range(brackets):
        z = z0 + (z1 - z0) * (i + 0.5) / brackets
        b.box('metal', tint_var(tint, seed=i), (xw + radius * 2.3, y, z), (0.07, 0.05, 0.025), bevel=0.006, segments=1)


def meter_box(b: Build, tint, xw: float, y: float, z: float, size: tuple = (0.14, 0.3, 0.4)) -> None:
    dx, dy, dz = size
    b.box('metal', tint, (xw + dx / 2, y, z), size)
    b.box('paint', tint_var(tint, spread=0.1, seed=4), (xw + dx + 0.004, y, z), (0.008, dy * 0.7, dz * 0.65))


def ac_unit(b: Build, body, xw: float, y: float, z: float, size: tuple = (0.42, 0.6, 0.4)) -> None:
    dx, dy, dz = size
    b.box('metal', body, (xw + dx / 2, y, z), size)
    for i in range(4):
        yy = y - dy * 0.32 + i * dy * 0.21
        b.box('metal', tint_var(body, spread=0.04, seed=i), (xw + dx + 0.008, yy, z), (0.012, dy * 0.13, dz * 0.65),
              bevel=0.006, segments=1)
    for sy in (-1, 1):
        b.box('steel', srgb(0x55555A), (xw + dx * 0.4, y + sy * dy * 0.44, z - dz / 2 - 0.05), (dx * 0.7, 0.035, 0.1),
              bevel=0.006, segments=1)
    rect_panel(b, 'paint', srgb(0x5C4E3C), Vector((xw + 0.002, y - 0.05, z - dz / 2 - 0.08)), Vector((0, 1, 0)),
               Vector((0, 0, -1)), 0.1, 0.55)


def vent_grille(b: Build, tint, xw: float, y: float, z: float, w: float = 0.3, h: float = 0.22, slats: int = 5) -> None:
    b.box('metal', tint, (xw + 0.014, y, z), (0.028, w, h), bevel=0.006, segments=1)
    for i in range(slats):
        zz = z - h / 2 + h * (i + 0.5) / slats
        b.box('metal', tint_var(srgb(0x24231F), spread=0.03, seed=i), (xw + 0.034, y, zz), (0.01, w * 0.85, h / slats * 0.45),
              bevel=0.004, segments=1)


def side_window(b: Build, frame_tint, glass_tint, xw: float, y: float, z: float, w: float = 0.7, h: float = 1.0,
                 glass_finish: str = 'glass', sill: bool = True) -> None:
    b.box('paint', frame_tint, (xw + 0.018, y, z), (0.036, w, h))
    rect_panel(b, glass_finish, glass_tint, Vector((xw + 0.04, y - w / 2 + 0.05, z - h / 2 + 0.05)),
               Vector((0, 1, 0)), Vector((0, 0, 1)), w - 0.1, h - 0.1)
    if sill:
        b.box('plaster', tint_var(frame_tint, spread=0.05, seed=2), (xw + 0.05, y, z - h / 2 - 0.025), (0.09, w + 0.12, 0.04))


def quoins(b: Build, tint, x: float, y: float, z0: float, z1: float, n: int = 5) -> None:
    seg = (z1 - z0) / n
    for i in range(n):
        z = z0 + seg * (i + 0.5)
        proud = 0.018 if i % 2 == 0 else 0.0
        b.box('plaster', tint_var(tint, seed=i), (x, y, z), (0.2 + proud, 0.2 + proud, seg * 0.82), segments=1)


def parapet(b: Build, tint, cx: float, cy: float, z: float, w: float, d: float) -> None:
    b.box('metal', tint, (cx, cy, z), (w, d, 0.08))
    b.box('metal', tint_var(tint, spread=0.03, seed=7), (cx, cy, z + 0.07), (w - 0.16, d - 0.16, 0.06))


def string_lights(b: Build, tint, p0: Point, p1: Point, sag: float, n: int, radius: float = 0.016) -> None:
    pts = []
    steps = 16
    for i in range(steps + 1):
        t = i / steps
        x = p0[0] + (p1[0] - p0[0]) * t
        y = p0[1] + (p1[1] - p0[1]) * t
        z = p0[2] + (p1[2] - p0[2]) * t - sag * math.sin(math.pi * t)
        pts.append((x, y, z))
    b.tube('steel', srgb(0x2E2C28), pts, 0.006, steps=5)
    for i in range(n):
        t = (i + 0.5) / n
        x = p0[0] + (p1[0] - p0[0]) * t
        y = p0[1] + (p1[1] - p0[1]) * t
        z = p0[2] + (p1[2] - p0[2]) * t - sag * math.sin(math.pi * t) - 0.03
        lamp_bulb(b, tint if i % 2 == 0 else GOLD, (x, y, z), radius=radius)


def roof_sign(b: Build, text: str, cx: float, cy: float, z0: float, width: float, letter_size: float,
              post_tint, text_tint, finish: str = 'gloss', lamp_strip: bool = True) -> None:
    """Two posts and a header beam above the roofline, carrying large far-readable letters on the -Y face."""
    header_h = letter_size * 1.6
    header_z = z0 + 0.5 + header_h / 2
    for sx in (-1, 1):
        b.box('metal', post_tint, (cx + sx * (width / 2 - 0.08), cy, z0 + 0.25), (0.1, 0.1, 0.5))
    b.box('paint', tint_var(post_tint, spread=0.05, seed=11), (cx, cy, header_z), (width, 0.12, header_h))
    add_text(b, text, letter_size, 0.06, 0.01, finish, text_tint,
             Matrix.Translation((cx, cy - 0.08, header_z)) @ Euler((math.radians(90), 0, 0)).to_matrix().to_4x4(),
             bevel_res=0)
    if lamp_strip:
        b.box('lamp', GOLD, (cx, cy - 0.07, header_z - header_h / 2 - 0.04), (width - 0.1, 0.03, 0.025))


def pixel_ghost(b: Build, tint, xw: float, y: float, z: float, cell: float = 0.045) -> None:
    rows = ['0011100', '0111110', '1111111', '1111111', '1111111', '1101011', '1010101']
    h, w = len(rows), len(rows[0])
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch == '1':
                yy = y + (c - w / 2 + 0.5) * cell
                zz = z + (h / 2 - r - 0.5) * cell
                b.box('neon', tint, (xw, yy, zz), (0.025, cell * 0.92, cell * 0.92), bevel=0.004)
    for ex in (-1, 1):
        yy = y + ex * 1.3 * cell
        b.box('paint', srgb(0x101018), (xw + 0.012, yy, z + 1.3 * cell), (0.02, cell * 0.5, cell * 0.6))


def icon_tube_yz(b: Build, tint, path: list, x: float, y: float, z: float, radius: float = 0.018,
                 steps: int = 8, closed: bool = True) -> None:
    pts = [(x, y + dy, z + dz) for dy, dz in path]
    b.tube('neon', tint, pts if not closed else pts + [pts[0]], radius, steps=steps)


def outline_surfboard(scale: float = 0.28) -> list:
    steps = 14
    left, right = [], []
    for i in range(steps + 1):
        t = i / steps
        w = scale * (0.12 + 0.88 * math.sin(math.pi * min(1.0, 0.06 + 0.9 * t)) ** 0.6)
        z = -scale * 1.3 + t * scale * 2.6
        left.append((-w / 2, z))
        right.append((w / 2, z))
    return left + list(reversed(right))


def outline_taco(scale: float = 0.26) -> list:
    steps = 12
    shell = [(scale * math.cos(a), -scale * 0.15 + scale * 0.85 * math.sin(a))
             for a in (math.radians(200) - math.radians(220) * k / steps for k in range(steps + 1))]
    frill = [(-scale * 0.5, scale * 0.35), (-scale * 0.42, scale * 0.58), (-scale * 0.3, scale * 0.37),
             (-scale * 0.18, scale * 0.6), (-scale * 0.05, scale * 0.38)]
    return shell + frill + [shell[0]]


def outline_cone(scale: float = 0.28) -> list:
    tip = (0, -scale * 0.95)
    pts = [tip]
    n = 10
    for i in range(n + 1):
        t = i / n
        y = -scale * 0.45 + t * scale * 0.9
        bump = scale * 0.38 * math.sin(math.pi * t) + scale * 0.1 * math.sin(3 * math.pi * t)
        pts.append((y, scale * 0.15 + bump))
    pts.append(tip)
    return pts


def window_reveal_y(b: Build, y0: float, x: float, z: float, w: float, h: float, depth: float, frame_tint,
                     pane_finish: str, pane_tint, sill: bool = True) -> None:
    """Window on a wall whose outward normal is -Y, at y=y0. A projecting lintel and sill (both proud of the
    wall, the lintel further out) throw the shadow that reads as a deep reveal without needing a thick wall."""
    cheek = 0.05
    b.box('plaster', tint_var(frame_tint, spread=0.03, seed=1), (x, y0 - depth * 0.55, z + h / 2 + cheek / 2),
          (w + 0.14, depth, cheek), segments=1)
    rect_panel(b, pane_finish, pane_tint, Vector((x - (w - 0.1) / 2, y0 - 0.018, z - (h - 0.1) / 2)),
               Vector((1, 0, 0)), Vector((0, 0, 1)), w - 0.1, h - 0.1)
    if sill:
        b.box('plaster', tint_var(frame_tint, spread=0.05, seed=5), (x, y0 - depth * 0.65, z - h / 2 - 0.045),
              (w + 0.16, depth * 0.85, 0.05), segments=1)


def window_reveal_x(b: Build, xw: float, y: float, z: float, w: float, h: float, depth: float, frame_tint,
                     pane_finish: str, pane_tint, sill: bool = True) -> None:
    """Window on a wall whose outward normal is +X, at x=xw. Mirrors window_reveal_y onto the side wall."""
    cheek = 0.05
    b.box('plaster', tint_var(frame_tint, spread=0.03, seed=1), (xw + depth * 0.55, y, z + h / 2 + cheek / 2),
          (depth, w + 0.14, cheek), segments=1)
    rect_panel(b, pane_finish, pane_tint, Vector((xw + 0.018, y - (w - 0.1) / 2, z - (h - 0.1) / 2)),
               Vector((0, 1, 0)), Vector((0, 0, 1)), w - 0.1, h - 0.1)
    if sill:
        b.box('plaster', tint_var(frame_tint, spread=0.05, seed=5), (xw + depth * 0.65, y, z - h / 2 - 0.045),
              (depth * 0.85, w + 0.16, 0.05), segments=1)


def baluster_rail(b: Build, tint, cx: float, y: float, z_top: float, width: float, height: float = 0.5,
                   n: int = 10, radius: float = 0.016) -> None:
    b.box('metal', tint, (cx, y, z_top), (width, 0.03, 0.035), segments=1)
    b.box('metal', tint, (cx, y, z_top - height), (width, 0.03, 0.035), segments=1)
    for i in range(n):
        x = cx - width / 2 + width * (i + 0.5) / n
        b.tube('metal', tint, [(x, y, z_top - height + 0.02), (x, y, z_top - 0.02)], radius, steps=5)


def blade_sign(b: Build, bracket_tint, panel_tint, xw: float, y: float, z: float, project: float = 1.0,
               panel_w: float = 0.62, panel_h: float = 0.62) -> tuple:
    """A bracket projecting +X from the wall, carrying a double-sided panel perpendicular to the front."""
    xp = xw + project
    b.tube('metal', bracket_tint, [(xw, y, z + panel_h * 0.4), (xp, y, z + panel_h * 0.4)], 0.032, steps=8)
    b.tube('metal', bracket_tint, [(xw, y, z - panel_h * 0.4), (xp, y, z - panel_h * 0.4)], 0.028, steps=8)
    b.box('paint', panel_tint, (xp, y, z), (0.05, panel_w, panel_h))
    return xp, y, z


# --------------------------------------------------------------------------- shop_surf

def build_surf() -> bpy.types.Object:
    W, D, H = 8.0, 5.0, 5.0
    DOOR_H = 3.1
    RECESS = 1.7
    b = Build('shop_surf')
    wood = TIMBER
    wood2 = TIMBER2

    # Shell: side walls, back wall, front header above the doorway, parapet cap.
    b.box('planks', WEATHERED, (-W / 2 + 0.08, D / 2, H / 2), (0.16, D, H))
    b.box('planks', WEATHERED, (W / 2 - 0.08, D / 2, H / 2), (0.16, D, H))
    b.box('planks', tint_var(wood, seed=1), (0, D - 0.08, H / 2), (W - 0.3, 0.16, H), dense=1.4)
    b.box('planks', tint_var(wood, seed=2), (0, 0.08, (DOOR_H + H) / 2), (W, 0.16, H - DOOR_H))
    parapet(b, CORAL, 0, D / 2, H + 0.04, W + 0.2, D + 0.2)

    # +X side wall: the face the chase camera reads most. Plinth, quoins, door+step+awning, wall ad,
    # services (vent, AC, downpipe, meter box), cornice return.
    xw = W / 2
    b.box('planks', tint_var(WEATHERED, spread=0.03, seed=20), (xw + 0.004, D / 2, 0.22), (0.02, D, 0.44))
    quoins(b, wood2, xw, 0.1, 0.0, H, n=4)
    quoins(b, wood2, xw, D - 0.1, 0.0, H, n=4)
    side_window(b, srgb(0xE8E0CC), srgb(0x9FD6D6), xw, 1.55, 1.75, w=0.62, h=0.95)
    rect_panel(b, 'signs', WHITE, Vector((xw + 0.006, 2.55, 1.05)), Vector((0, 1, 0)), Vector((0, 0, 1)), 1.0, 0.75,
               uv_name='poster_surf')
    vent_grille(b, srgb(0x6B6B62), xw, 3.55, 2.1)
    ac_unit(b, srgb(0xDCD8CC), xw, 4.3, 2.5)
    downpipe(b, srgb(0x6B5B46), xw, 4.85, 0.05, H - 0.15)
    meter_box(b, srgb(0x7A7A7A), xw, 0.55, 1.0)
    b.box('metal', tint_var(CORAL, spread=0.04, seed=6), (xw + 0.07, D / 2, H + 0.02), (0.14, D + 0.1, 0.07))

    blade_sign(b, srgb(0x3A2E20), DEEPTEAL, xw, 0.75, 3.1, project=1.0, panel_w=0.66, panel_h=0.66)
    icon_tube_yz(b, TEAL, outline_surfboard(0.24), xw + 1.0 + 0.03, 0.75, 3.1, radius=0.018)
    icon_tube_yz(b, TEAL, outline_surfboard(0.24), xw + 1.0 - 0.03, 0.75, 3.1, radius=0.018)

    roof_sign(b, 'WAVEBREAK', 0, D * 0.55, H, 4.3, 0.56, DEEPTEAL, CREAM)
    string_lights(b, GOLD, (-W / 2 - 0.05, 0.1, H + 0.05), (W / 2 + 0.05, 0.1, H + 0.05), 0.12, 10)
    b.tube('metal', srgb(0x8A8A82), [(W / 3, D - 1.0, H + 0.08), (W / 3, D - 1.0, H + 0.3)], 0.035, steps=8)
    b.lathe('metal', srgb(0x8A8A82), [(0.05, 0), (0.0, 0.05)], center=(W / 3, D - 1.0, H + 0.3), steps=8)

    # Interior recess: floor, side cheeks, lit ceiling strip, back-wall stock graphic.
    b.box('planks', TIMBER2, (0, RECESS / 2, 0.02), (W - 0.4, RECESS, 0.04))
    rect_panel(b, 'planks', tint_var(wood2, seed=3), Vector((-W / 2 + 0.2, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1)),
               RECESS, DOOR_H)
    rect_panel(b, 'planks', tint_var(wood2, seed=4), Vector((W / 2 - 0.2, RECESS, 0)), Vector((0, -1, 0)), Vector((0, 0, 1)),
               RECESS, DOOR_H)
    rect_panel(b, 'signs', WHITE, Vector((-(W / 2 - 0.35), RECESS - 0.05, 0.05)), Vector((1, 0, 0)), Vector((0, 0, 1)),
               W - 0.7, DOOR_H - 0.3, uv_name='surf_back')
    b.box('lamp', srgb(0xFFE3A0), (0, RECESS * 0.5, DOOR_H - 0.12), (W - 0.6, 0.12, 0.05))

    # Rolled-up corrugated door bundled just under the header.
    b.tube('corrugated', srgb(0xC7CCD2), [(-W / 2 + 0.3, 0.1, DOOR_H + 0.18), (W / 2 - 0.3, 0.1, DOOR_H + 0.18)], 0.18, steps=12)

    # Canvas awning: flush-mounted sloped slab (loft, so it butts the wall with no overlap) plus a scalloped valance.
    awn_w, awn_d, awn_drop, awn_thick = W - 0.4, 1.1, 0.55, 0.06
    attach_z = DOOR_H + 0.18
    front_z = attach_z - awn_drop
    cross = [(0, attach_z), (-awn_d, front_z), (-awn_d, front_z - awn_thick), (0, attach_z - awn_thick)]
    awn_rings = [[(x, y, z) for y, z in cross] for x in (-awn_w / 2, awn_w / 2)]
    b.loft('cloth', DEEPTEAL, awn_rings)
    scallop_valance(b, 'cloth', [DEEPTEAL, CREAM], 0, -awn_d, front_z - awn_thick, awn_w, 14, 0.12)

    # 3D letters + neon wave.
    add_text(b, 'WAVEBREAK', 0.62, 0.09, 0.012, 'gloss', CREAM,
             Matrix.Translation((0, -0.02, H - 0.75)) @ Euler((math.radians(90), 0, 0)).to_matrix().to_4x4())
    wave_pts = [(-1.6, -0.04, 0.9), (-0.9, -0.04, 1.25), (-0.2, -0.04, 0.85), (0.5, -0.04, 1.25), (1.3, -0.04, 0.9)]
    wave_pts = [(x, y, H - 1.55 + z * 0.35) for x, y, z in wave_pts]
    b.tube('neon', TEAL, wave_pts, 0.045, steps=8)

    # Surfboards leaning outside, nose against the left wall, tails kicked out on the ground.
    wall_x = -W / 2 - 0.02
    boards = [(0.35, 0.16, CORAL, 1.75), (0.75, 0.13, srgb(0xFFFFFF), 1.6), (1.15, 0.19, GOLD, 1.8)]
    for y, lean, tint, length in boards:
        kick = math.sin(lean) * length
        surfboard(b, tint, Vector((wall_x + kick, y, 0)), (0, -lean, 0), length=length)

    obj = b.finish()
    kit.bake_occlusion([obj], floor=True) if not PREVIEW_MODE else None
    return obj


# --------------------------------------------------------------------------- shop_taco

def build_taco() -> bpy.types.Object:
    W, D, H = 6.0, 4.0, 4.0
    DOOR_H = 2.5
    RECESS = 1.3
    b = Build('shop_taco')
    stucco = srgb(0xF3DEC0)

    # Stucco shell.
    b.box('plaster', stucco, (-W / 2 + 0.08, D / 2, H / 2), (0.16, D, H))
    b.box('plaster', stucco, (W / 2 - 0.08, D / 2, H / 2), (0.16, D, H))
    b.box('plaster', tint_var(stucco, seed=1), (0, D - 0.08, H / 2), (W - 0.3, 0.16, H), dense=1.2)
    b.box('plaster', tint_var(stucco, seed=2), (0, 0.08, (DOOR_H + H) / 2), (W, 0.16, H - DOOR_H))
    parapet(b, ROSE, 0, D / 2, H + 0.03, W + 0.2, D + 0.2)

    # +X side wall: kitchen door with step and a mini awning, services, wall ad, cornice return.
    xw = W / 2
    b.box('plaster', tint_var(srgb(0xD9BE96), seed=21), (xw + 0.004, D / 2, 0.2), (0.02, D, 0.4))
    quoins(b, tint_var(stucco, spread=0.04, seed=30), xw, 0.1, 0.0, H, n=4)
    quoins(b, tint_var(stucco, spread=0.04, seed=31), xw, D - 0.1, 0.0, H, n=4)
    b.box('paint', srgb(0x8A5A3C), (xw + 0.03, 0.9, 1.05), (0.05, 0.75, 2.05))
    b.box('metal', srgb(0x6E6E68), (xw + 0.06, 0.9, 0.04), (0.08, 0.95, 0.08))
    kdoor_z = 2.1
    b.box('cloth', ROSE, (xw + 0.3, 0.9, kdoor_z + 0.18), (0.5, 0.95, 0.05))
    b.box('cloth', srgb(0xFFF7E8), (xw + 0.3, 0.9, kdoor_z + 0.145), (0.48, 0.95, 0.02))
    rect_panel(b, 'signs', WHITE, Vector((xw + 0.006, 2.15, 1.55)), Vector((0, 1, 0)), Vector((0, 0, 1)), 0.85, 0.64,
               uv_name='poster_taco')
    vent_grille(b, srgb(0x5A5A52), xw, 2.95, 1.0, w=0.34, h=0.5, slats=6)
    ac_unit(b, srgb(0xE8E8E2), xw, 3.4, 2.3)
    downpipe(b, srgb(0xB58656), xw, 3.85, 0.05, H - 0.15)
    meter_box(b, srgb(0x7A7A7A), xw, 1.95, 2.9)
    b.box('metal', tint_var(ROSE, spread=0.04, seed=6), (xw + 0.07, D / 2, H - 0.01), (0.14, D + 0.1, 0.07))

    blade_sign(b, srgb(0xD98A3A), srgb(0xE24A3A), xw, 0.8, 2.75, project=0.95, panel_w=0.6, panel_h=0.6)
    icon_tube_yz(b, GOLD, outline_taco(0.22), xw + 0.95 + 0.03, 0.8, 2.75, radius=0.017)
    icon_tube_yz(b, GOLD, outline_taco(0.22), xw + 0.95 - 0.03, 0.8, 2.75, radius=0.017)

    roof_sign(b, 'SUNRISE', 0, D * 0.55, H, 3.6, 0.5, srgb(0x8A3A2A), GOLD)
    string_lights(b, ROSE, (-W / 2 - 0.05, 0.1, H + 0.04), (W / 2 + 0.05, 0.1, H + 0.04), 0.1, 8)

    # Tiled apron beneath the counter window.
    tile_w, tile_h, cols = 0.42, 0.26, 13
    tile_colors = [ROSE, GOLD, srgb(0xFFF7E8)]
    x0 = -W / 2 + 0.2
    for c in range(cols):
        tint = tint_var(tile_colors[c % 3], spread=0.02, seed=c)
        b.box('paint', tint, (x0 + c * tile_w + tile_w / 2, 0.05, 0.42), (tile_w - 0.03, 0.06, tile_h - 0.03), bevel=0.006)

    # Serving counter with a slab top, and three stools out front.
    b.box('plaster', srgb(0xFFF7E8), (0, 0.42, 0.52), (W - 0.5, 0.78, 1.0))
    b.box('gloss', CORAL, (0, 0.42, 1.04), (W - 0.3, 0.9, 0.06))
    for sx in (-1.6, 0.0, 1.6):
        b.lathe('chrome', srgb(0xDADFE3), [(0, 0), (0.02, 0), (0.02, 0.42), (0.16, 0.44), (0.16, 0.5)],
                center=(sx, 1.35, 0), steps=10)
        b.lathe('paint', TEAL, [(0.16, 0), (0.18, 0.03), (0.18, 0.05), (0, 0.05)], center=(sx, 1.35, 0.5), steps=12)

    # Recess: floor, back-wall stock graphic, menu board, warm ceiling glow.
    b.box('plaster', srgb(0xE9D3B4), (0, RECESS / 2 + 0.5, 0.02), (W - 0.4, RECESS, 0.04))
    rect_panel(b, 'signs', WHITE, Vector((-(W / 2 - 0.3), RECESS + 0.5 - 0.05, 0.05)), Vector((1, 0, 0)),
               Vector((0, 0, 1)), W - 0.6, DOOR_H - 0.3, uv_name='taco_back')
    rect_panel(b, 'signs', WHITE, Vector((-0.95, -0.02, 1.15)), Vector((1, 0, 0)), Vector((0, 0, 1)), 1.9, 1.35,
               uv_name='taco_menu')
    b.box('lamp', srgb(0xFFE3A0), (0, RECESS * 0.5 + 0.5, DOOR_H - 0.1), (W - 0.7, 0.12, 0.05))

    # Striped canvas awning with a scalloped, matching valance.
    front_bottom = sloped_awning(b, [GOLD, srgb(0xFFF7E8)], 0, W - 0.3, 8, DOOR_H + 0.15, 0.45, 0.9)
    scallop_valance(b, 'cloth', [GOLD, srgb(0xFFF7E8)], 0, -0.9, front_bottom, W - 0.3, 10, 0.1)

    # Shop name on the facade, plus a rooftop neon chili.
    add_text(b, 'SUNRISE', 0.5, 0.07, 0.01, 'gloss', GOLD,
             Matrix.Translation((-1.55, -0.02, H - 0.65)) @ Euler((math.radians(90), 0, 0)).to_matrix().to_4x4())

    chili_pts = [(1.95, -0.03, H + 0.6), (2.1, -0.03, H + 0.46), (2.1, -0.03, H + 0.26), (1.95, -0.03, H + 0.14),
                 (1.86, -0.03, H + 0.2)]

    def chili_r(t):
        return 0.1 * math.sin(math.pi * min(1.0, t * 1.15)) ** 0.5 + 0.012
    b.tube('neon', srgb(0xE2402E), chili_pts, chili_r, steps=8)
    b.tube('neon', FOLIAGE, [(1.9, -0.03, H + 0.6), (1.78, -0.03, H + 0.7), (1.7, -0.03, H + 0.66)], 0.022, steps=6)

    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


# --------------------------------------------------------------------------- shop_arcade

def build_arcade() -> bpy.types.Object:
    W, D, H = 9.0, 5.0, 6.0
    DOOR_H = 3.4
    RECESS = 1.8
    b = Build('shop_arcade')
    body = srgb(0x4B2E83)
    header_c = srgb(0x7A4FB0)
    magenta, teal_n = srgb(0xFF2FA0), srgb(0x2FE0D0)

    # Cladding shell -- brighter violet, not navy mud, so it still reads warm under the low sun.
    b.box('metal', body, (-W / 2 + 0.08, D / 2, H / 2), (0.16, D, H))
    b.box('metal', body, (W / 2 - 0.08, D / 2, H / 2), (0.16, D, H))
    b.box('metal', tint_var(body, seed=1), (0, D - 0.08, H / 2), (W - 0.3, 0.16, H))
    b.box('metal', tint_var(header_c, seed=2), (0, 0.08, (DOOR_H + H) / 2), (W, 0.16, H - DOOR_H))
    parapet(b, header_c, 0, D / 2, H + 0.03, W + 0.2, D + 0.2)

    # Patterned checkerboard bulkhead tiles along the front base.
    tile = 0.62
    cols = int((W - 0.3) / tile)
    for c in range(cols):
        tint = magenta if c % 2 == 0 else srgb(0xFFEFD8)
        b.box('paint', tint, (-W / 2 + 0.2 + tile / 2 + c * tile, 0.04, 0.2), (tile - 0.02, 0.04, 0.36), bevel=0.004)

    # Marquee canopy over the entrance with a row of chasing bulbs and a neon-piped edge.
    front_bottom = sloped_awning(b, [header_c], 0, W - 0.6, 1, DOOR_H + 0.5, 0.1, 0.85, thick=0.1)
    n_bulbs = 8
    for i in range(n_bulbs):
        t = i / (n_bulbs - 1)
        x = -W / 2 + 0.6 + t * (W - 1.2)
        tint = GOLD if i % 2 == 0 else magenta
        lamp_bulb(b, tint, (x, -0.82, front_bottom - 0.02), radius=0.045)
    b.tube('neon', teal_n, [(-W / 2 + 0.3, -0.03, DOOR_H + 0.5 + 0.08), (W / 2 - 0.3, -0.03, DOOR_H + 0.5 + 0.08)],
           0.02, steps=6)
    b.tube('neon', magenta, [(-W / 2 + 0.3, -0.03, 0.08), (-W / 2 + 0.3, -0.03, DOOR_H - 0.1)], 0.02, steps=6)
    b.tube('neon', magenta, [(W / 2 - 0.3, -0.03, 0.08), (W / 2 - 0.3, -0.03, DOOR_H - 0.1)], 0.02, steps=6)
    b.tube('neon', magenta, [(-W / 2 + 0.3, -0.03, DOOR_H - 0.1), (W / 2 - 0.3, -0.03, DOOR_H - 0.1)], 0.02, steps=6)

    # Tall vertical blade sign at the left corner: a dark backer plus per-letter neon.
    blade_w, blade_h = 0.9, 2.6
    b.box('paint', srgb(0x0F0E1E), (-W / 2 - 0.08, -0.12, H - blade_h / 2 - 0.2), (0.12, blade_w, blade_h))
    letters = 'ARCADE'
    letter_tints = [teal_n, magenta]
    for i, ch in enumerate(letters):
        z = H - 0.55 - i * (blade_h / len(letters))
        add_text(b, ch, 0.34, 0.05, 0.008, 'neon', letter_tints[i % 2],
                  Matrix.Translation((-W / 2 - 0.14, 0.12, z)) @ Euler((math.radians(90), 0, math.radians(90))).to_matrix().to_4x4())

    # +X side wall: services, wall ad, a frosted side window, pixel-ghost blade sign, cornice return.
    xw = W / 2
    quoins(b, tint_var(body, spread=0.03, seed=40), xw, 0.1, 0.0, H, n=3)
    quoins(b, tint_var(body, spread=0.03, seed=41), xw, D - 0.1, 0.0, H, n=3)
    side_window(b, srgb(0x1A1730), srgb(0x6A6AA0), xw, 1.5, 2.0, w=0.5, h=0.7, glass_finish='glass', sill=True)
    rect_panel(b, 'signs', WHITE, Vector((xw + 0.006, 2.5, 1.1)), Vector((0, 1, 0)), Vector((0, 0, 1)), 0.85, 0.64,
               uv_name='poster_arcade')
    vent_grille(b, srgb(0x2A2A30), xw, 3.3, 1.0, w=0.34, h=0.5)
    ac_unit(b, srgb(0xC9C9D2), xw, 3.9, 2.4)
    downpipe(b, srgb(0x55555E), xw, 4.4, 0.05, H - 0.15)
    meter_box(b, srgb(0x6A6A70), xw, 0.55, 1.0)
    b.box('metal', tint_var(header_c, spread=0.04, seed=6), (xw + 0.07, D / 2, H - 0.01), (0.14, D + 0.1, 0.07))

    blade_sign(b, srgb(0x2A2440), srgb(0x120F24), xw, 0.85, 3.2, project=1.0, panel_w=0.62, panel_h=0.62)
    pixel_ghost(b, srgb(0xE8F6FF), xw + 1.03, 0.85, 3.2, cell=0.05)

    roof_sign(b, 'ARCADE', 0, D * 0.55, H, 4.0, 0.52, srgb(0x2A2440), magenta)
    string_lights(b, teal_n, (-W / 2 - 0.05, 0.1, H + 0.04), (W / 2 + 0.05, 0.1, H + 0.04), 0.1, 6)

    # Recess: floor, cabinets with real volume (body, marquee top, control shelf, joystick), glowing screens.
    b.box('metal', srgb(0x1A1830), (0, RECESS / 2, 0.02), (W - 0.4, RECESS, 0.04))
    rect_panel(b, 'signs', WHITE, Vector((-(W / 2 - 0.3), RECESS - 0.05, 0.1)), Vector((1, 0, 0)), Vector((0, 0, 1)),
               W - 0.6, DOOR_H - 0.55, uv_name='arcade_back')
    n_screens = 5
    screen_w = (W - 0.6) / n_screens
    glow_colors = [srgb(0x5ADCFF), srgb(0xFF78DC), srgb(0x78FF96), srgb(0xFFD23C), srgb(0xFF5A5A)]
    cab_body = [srgb(0x3A2A58), srgb(0x5A2A48), srgb(0x2A4A4A), srgb(0x4A3A20), srgb(0x5A2A2A)]
    cab_d, cab_h = 0.42, 1.55
    for i in range(n_screens):
        cx = -(W / 2 - 0.3) + screen_w * (i + 0.5)
        cy = RECESS - 0.1 - cab_d / 2
        b.box('metal', cab_body[i], (cx, cy, cab_h / 2 + 0.1), (screen_w * 0.72, cab_d, cab_h))
        b.box('metal', tint_var(glow_colors[i], spread=0.03, seed=i), (cx, cy, cab_h + 0.22), (screen_w * 0.76, cab_d + 0.05, 0.18))
        b.box('metal', srgb(0x1E1A2E), (cx, cy - cab_d / 2 + 0.05, 0.75), (screen_w * 0.6, cab_d * 0.4, 0.07),
              rotate=(math.radians(-20), 0, 0), segments=1)
        b.lathe('paint', srgb(0xC8C8C8), [(0, 0), (0.012, 0), (0.012, 0.05), (0.03, 0.06)], center=(cx - 0.12, cy - cab_d / 2 + 0.02, 0.8), steps=6)
        lamp_bulb(b, glow_colors[(i + 1) % n_screens], (cx + 0.12, cy - cab_d / 2 + 0.02, 0.78), radius=0.022)
        rect_panel(b, 'neon', glow_colors[i % len(glow_colors)], Vector((cx - screen_w * 0.26, cy - cab_d / 2 - 0.002, 1.0)),
                   Vector((1, 0, 0)), Vector((0, 0, 1)), screen_w * 0.52, 0.85)
    b.box('lamp', GOLD, (0, 0.05, 0.03), (W - 0.6, 0.06, 0.02))

    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def quarter_round(b: Build, finish: str, tint, center_xy: tuple, radius: float, z0: float, z1: float,
                   a0: float, a1: float, steps: int = 6) -> None:
    """A vertical quarter-cylinder blending two perpendicular walls, streamline-moderne style."""
    bottom = [Vector((center_xy[0] + radius * math.cos(a), center_xy[1] + radius * math.sin(a), z0))
              for a in (a0 + (a1 - a0) * k / steps for k in range(steps + 1))]
    top = [Vector((p.x, p.y, z1)) for p in bottom]
    b.loft(finish, tint, [bottom, top], closed=False, caps=False)


# --------------------------------------------------------------------------- shop_cream

def build_cream() -> bpy.types.Object:
    W, D, H = 6.0, 4.0, 4.0
    DOOR_H = 2.6
    RECESS = 1.3
    R = 0.3
    b = Build('shop_cream')
    bands = [(0.0, 1.3, CREAM), (1.3, 2.6, ROSE), (2.6, H, TEAL)]

    # Rounded front corner piers, banded to match the wall stripes.
    for z0, z1, tint in bands:
        quarter_round(b, 'plaster', tint, (-W / 2 + R, R), R, z0, z1, math.pi, 1.5 * math.pi)
        quarter_round(b, 'plaster', tint, (W / 2 - R, R), R, z0, z1, 1.5 * math.pi, 2 * math.pi)

    # Straight side walls (starting past the rounded piers) and back wall, banded.
    for z0, z1, tint in bands:
        zc, zh = (z0 + z1) / 2, z1 - z0
        b.box('plaster', tint, (-W / 2 + 0.03, R + (D - R) / 2, zc), (0.1, D - R, zh))
        b.box('plaster', tint, (W / 2 - 0.03, R + (D - R) / 2, zc), (0.1, D - R, zh))
    b.box('plaster', tint_var(CREAM, seed=5), (0, D - 0.08, H / 2), (W - 2 * R, 0.16, H), dense=1.2)
    b.box('plaster', TEAL, (0, 0.08, (DOOR_H + H) / 2), (W - 2 * R, 0.16, H - DOOR_H))
    parapet(b, srgb(0xE8ECEE), 0, D / 2, H + 0.02, W + 0.1, D + 0.1)

    # Chrome trim lines at the band boundaries, continued as a cornice return on the +X wall.
    for z in (1.3, 2.6):
        b.box('chrome', srgb(0xE8ECEE), (0, 0.02, z), (W - 2 * R + 0.1, 0.03, 0.025))
    b.box('chrome', srgb(0xE8ECEE), (W / 2 + 0.02, D / 2, 0.08), (0.03, D + 0.05, 0.16))

    # +X side wall (past the rounded pier): services, wall ad, window, plinth kick, downpipe.
    xw = W / 2 + 0.02
    b.box('chrome', srgb(0xE8ECEE), (xw, R + (D - R) / 2, 0.06), (0.02, D - R, 0.1))
    side_window(b, srgb(0xE8ECEE), srgb(0xBFE3EA), xw, 1.0, 2.1, w=0.5, h=0.7, glass_finish='glass')
    rect_panel(b, 'signs', WHITE, Vector((xw + 0.004, 1.9, 1.05)), Vector((0, 1, 0)), Vector((0, 0, 1)), 0.85, 0.64,
               uv_name='poster_cream')
    vent_grille(b, srgb(0xB9C6C6), xw, 2.9, 1.6, w=0.3, h=0.46)
    ac_unit(b, srgb(0xF2F2EC), xw, 3.5, 2.3)
    downpipe(b, srgb(0xB9C6C6), xw, D - 0.2, 0.1, H - 0.1)
    meter_box(b, srgb(0x9AAAAA), xw, 0.5, 0.75)

    blade_sign(b, srgb(0xE8ECEE), ROSE, xw, 0.75, 2.9, project=0.95, panel_w=0.58, panel_h=0.58)
    icon_tube_yz(b, srgb(0xFFF1D8), outline_cone(0.2), xw + 0.95 + 0.03, 0.75, 2.9, radius=0.016)
    icon_tube_yz(b, srgb(0xFFF1D8), outline_cone(0.2), xw + 0.95 - 0.03, 0.75, 2.9, radius=0.016)

    roof_sign(b, 'TWIRL', -2.0, D * 0.5, H, 2.0, 0.42, srgb(0xE8ECEE), ROSE)
    string_lights(b, ROSE, (-W / 2, 0.08, H + 0.03), (W / 2, 0.08, H + 0.03), 0.08, 6)

    # Porthole window with a chrome rim, beside the doorway.
    disc(b, 'chrome', srgb(0xE8ECEE), (W / 2 - R - 0.55, -0.01, 3.0), 0.42, 24)
    disc(b, 'glass', srgb(0xBFE3EA), (W / 2 - R - 0.55, -0.025, 3.0), 0.35, 24)

    # Recess: floor, counter, back-wall stock graphic, warm glow.
    b.box('plaster', srgb(0xF7E9DC), (0, RECESS / 2, 0.02), (W - 2 * R - 0.2, RECESS, 0.04))
    b.box('gloss', srgb(0xFFF7E8), (0, RECESS - 0.35, 0.5), (W - 1.0, 0.6, 1.0))
    rect_panel(b, 'signs', WHITE, Vector((-(W / 2 - R - 0.15), RECESS - 0.05, 0.05)), Vector((1, 0, 0)),
               Vector((0, 0, 1)), W - 2 * R - 0.3, DOOR_H - 0.3, uv_name='cream_back')
    b.box('lamp', srgb(0xFFE3A0), (0, RECESS * 0.5, DOOR_H - 0.1), (W - 2 * R - 0.4, 0.1, 0.05))

    # Giant rooftop soft-serve cone (waffle point rising from the roof, swirl on top) and the shop's gloss name.
    b.lathe('paint', srgb(0xE8C79A), [(0.02, 0), (0.27, 0.45)], center=(0, D / 2, H), steps=18)
    swirl_cone(b, [srgb(0xFFD6E3), srgb(0xFFF1D8), srgb(0xFFC2D6)], (0, D / 2, H + 0.45), 0.8, 1.3, steps=18, rings=9)
    add_text(b, 'TWIRL', 0.46, 0.06, 0.01, 'gloss', srgb(0xFFF7E8),
             Matrix.Translation((0, -0.02, H - 0.65)) @ Euler((math.radians(90), 0, 0)).to_matrix().to_4x4())

    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


# --------------------------------------------------------------------------- kiosk

def build_kiosk() -> bpy.types.Object:
    S = 2.6
    COUNTER_H = 1.0
    b = Build('kiosk')
    half = S / 2

    # Counter block, display graphic wrapped on all four faces so it reads from any approach.
    b.box('paint', GOLD, (0, half, COUNTER_H / 2), (S - 0.04, S - 0.04, COUNTER_H))
    for (bl, u) in [((-half, -0.01, 0.0), (1, 0, 0)), ((half, S + 0.01, 0.0), (-1, 0, 0)),
                    ((-half - 0.01, S, 0.0), (0, -1, 0)), ((half + 0.01, 0.0, 0.0), (0, 1, 0))]:
        rect_panel(b, 'signs', WHITE, Vector(bl), Vector(u), Vector((0, 0, 1)), S, COUNTER_H, uv_name='kiosk_display')
    b.box('gloss', srgb(0xFFF1D8), (0, half, COUNTER_H + 0.03), (S + 0.12, S + 0.12, 0.06))

    # Four corner posts up to a conical cabana roof.
    roof_z = COUNTER_H + 1.3
    for sx, sy in [(-1, -1), (1, -1), (-1, 1), (1, 1)]:
        px, py = sx * (half - 0.08), half + sy * (half - 0.08)
        b.box('metal', TEAL, (px, py, (COUNTER_H + roof_z) / 2), (0.08, 0.08, roof_z - COUNTER_H))
    b.box('metal', GOLD, (0, half, roof_z), (S + 0.3, S + 0.3, 0.06))
    b.lathe('cloth', GOLD, [(0.78, 0), (0.1, 0.55), (0, 0.6)], center=(0, half, roof_z + 0.03), steps=16)
    b.lathe('metal', TEAL, [(0, 0), (0.04, 0.08), (0, 0.14)], center=(0, half, roof_z + 0.63), steps=8)

    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


# --------------------------------------------------------------------------- block_hotel

def build_hotel() -> bpy.types.Object:
    W, D, H = 14.0, 8.0, 15.0
    R = 0.5
    b = Build('block_hotel')
    body = srgb(0xFCD9BE)
    rng = random.Random(4)

    # Shell: back and -X side walls stay simple; the front/+X corner is rounded art-deco style.
    b.box('plaster', body, (-W / 2 + 0.08, D / 2, H / 2), (0.16, D, H))
    b.box('plaster', body, (W / 2 - 0.08, R + (D - R) / 2, H / 2), (0.16, D - R, H))
    b.box('plaster', tint_var(body, seed=8), (0, D - 0.08, H / 2), (W - 0.3, 0.16, H))
    b.box('plaster', tint_var(body, seed=9), (-R / 2, 0.08, H / 2), (W - R, 0.16, H))
    quarter_round(b, 'plaster', body, (W / 2 - R, R), R, 0.0, H, 1.5 * math.pi, 2 * math.pi, steps=10)
    parapet(b, srgb(0xE8C79A), 0, D / 2, H + 0.05, W + 0.3, D + 0.3)
    rect_panel(b, 'signs', WHITE, Vector((-W / 2 + 0.4, -0.02, 0.2)), Vector((1, 0, 0)), Vector((0, 0, 1)),
               W - 1.6, 1.3, uv_name='hotel_deco')

    floors = 5
    floor_h = H / floors
    front_cols = [-W / 2 + 0.9 + c * ((W - R) - 1.8) / 4 for c in range(5)]
    side_cols = [R + 0.9 + c * (D - R - 1.8) / 2 for c in range(3)]
    for f in range(1, floors):
        z = f * floor_h
        b.box('plaster', tint_var(body, seed=f), (0, -0.25, z), (W - R - 0.6, 0.5, 0.1))
        baluster_rail(b, srgb(0xBFE8E2), 0, -0.47, z + 0.85, W - R - 0.6, height=0.8, n=13)
        b.box('plaster', tint_var(body, seed=f + 20), (W / 2 + 0.1, D * 0.4, z), (0.12, D * 0.5, 0.08), segments=1)
    for f in range(floors):
        z0 = f * floor_h + 1.55
        for x in front_cols:
            lit = rng.random() < 0.4
            pane = srgb(0xFFDFA0) if lit else srgb(0x335064)
            window_reveal_y(b, 0.0, x, z0, 1.0, 1.4, 0.15, tint_var(body, spread=0.02, seed=int(x * 10)),
                             'window' if lit else 'glass', pane)
        for y in side_cols:
            lit = rng.random() < 0.35
            pane = srgb(0xFFDFA0) if lit else srgb(0x335064)
            window_reveal_x(b, W / 2, y, z0, 0.95, 1.3, 0.15, tint_var(body, spread=0.02, seed=int(y * 10) + 50),
                             'window' if lit else 'glass', pane)
    ac_unit(b, srgb(0xE0E0DA), W / 2, R + 1.0, floor_h * 1.5 + 0.3, size=(0.4, 0.5, 0.36))
    ac_unit(b, srgb(0xE0E0DA), W / 2, D - 1.2, floor_h * 3.5 + 0.3, size=(0.4, 0.5, 0.36))
    for x in (-W / 2 + 2.2, W / 2 - R - 1.5):
        sloped_awning(b, [CORAL], x + 0.7, 1.4, 1, 2.1, 0.35, 0.5)

    # Vertical neon HOTEL blade sign on the +X wall, facing the approaching street.
    blade_h = 2.4
    b.box('paint', srgb(0x2A1E14), (W / 2 + 0.1, 1.1, H - blade_h / 2 - 0.4), (0.14, 0.85, blade_h))
    letters = 'HOTEL'
    letter_tints = [ROSE, GOLD]
    for i, ch in enumerate(letters):
        z = H - 0.75 - i * (blade_h / len(letters))
        add_text(b, ch, 0.32, 0.05, 0.008, 'neon', letter_tints[i % 2],
                  Matrix.Translation((W / 2 + 0.18, 1.1, z)) @ Euler((math.radians(90), 0, math.radians(90))).to_matrix().to_4x4())

    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


# --------------------------------------------------------------------------- block_brick

def build_brick() -> bpy.types.Object:
    W, D, H = 12.0, 8.0, 11.0
    b = Build('block_brick')
    brick = srgb(0xC06A42)
    rng = random.Random(14)

    b.box('plaster', brick, (0, D / 2, H / 2), (W, D, H))
    parapet(b, srgb(0x8A8A82), 0, D / 2, H + 0.04, W + 0.2, D + 0.2)
    for z in (3.6, 7.2):
        b.box('plaster', tint_var(brick, spread=0.03, seed=20), (0, -0.03, z), (W, 0.06, 0.1), segments=1)
        b.box('plaster', tint_var(brick, spread=0.03, seed=21), (W / 2 + 0.03, D / 2, z), (0.06, D, 0.1), segments=1)

    mural_w = 9.0
    mural_h = mural_w * (768 / 1024)
    rect_panel(b, 'signs', WHITE, Vector((-mural_w / 2, -0.02, 1.0)), Vector((1, 0, 0)), Vector((0, 0, 1)),
               mural_w, mural_h, uv_name='mural')
    for sx in (-1, 1):
        b.box('plaster', tint_var(brick, spread=0.02, seed=22), (sx * (mural_w / 2 + 0.22), -0.02, (1.0 + mural_h / 2)),
              (0.3, 0.06, mural_h + 0.3), segments=1)
    rect_panel(b, 'signs', WHITE, Vector((W / 2 + 0.02, D - 3.0, 1.2)), Vector((0, 1, 0)), Vector((0, 0, 1)),
               2.0, 4.0, uv_name='ghost_ad')

    # Windows above and beside the mural on the front face.
    for x in (-mural_w / 2 - 0.75, mural_w / 2 + 0.75):
        lit = rng.random() < 0.4
        pane = srgb(0xFFDFA0) if lit else srgb(0x335064)
        window_reveal_y(b, 0.0, x, 1.0 + mural_h * 0.5, 0.7, mural_h * 0.55, 0.12, brick,
                         'window' if lit else 'glass', pane)
    for x in (-3.0, -1.0, 1.0, 3.0):
        lit = rng.random() < 0.4
        pane = srgb(0xFFDFA0) if lit else srgb(0x335064)
        window_reveal_y(b, 0.0, x, mural_h + 2.1, 0.85, 1.1, 0.12, brick, 'window' if lit else 'glass', pane)

    # +X side wall: a window-and-AC grid, matching the belt courses wrapping from the front.
    for row in range(2):
        z = 4.2 + row * 3.4
        for y in (1.2, 7.0):
            lit = rng.random() < 0.4
            pane = srgb(0xFFDFA0) if lit else srgb(0x335064)
            window_reveal_x(b, W / 2, y, z, 0.85, 1.15, 0.12, brick, 'window' if lit else 'glass', pane)
    ac_unit(b, srgb(0xC9C9BE), W / 2, 1.2, 2.0, size=(0.4, 0.5, 0.36))
    ac_unit(b, srgb(0xC9C9BE), W / 2, 7.0, 7.6, size=(0.4, 0.5, 0.36))

    # Fire escape on the +X side: platforms, rails and a connecting ladder.
    steel = srgb(0x4A4A50)
    for z in (2.5, 5.5, 8.5):
        b.box('steel', steel, (W / 2 + 0.5, D - 3.0, z), (1.0, 1.4, 0.06))
        b.tube('steel', steel, [(W / 2 + 0.05, D - 3.6, z), (W / 2 + 0.05, D - 3.6, z + 0.9)], 0.02, steps=6)
        b.tube('steel', steel, [(W / 2 + 0.95, D - 3.6, z), (W / 2 + 0.95, D - 3.6, z + 0.9)], 0.02, steps=6)
    for z0, z1 in ((2.5, 5.5), (5.5, 8.5)):
        b.tube('steel', srgb(0x3A3A40), [(W / 2 + 1.0, D - 2.0, z0), (W / 2 + 0.5, D - 2.0, z1)], 0.025, steps=6)

    # Roof water tank on angled legs.
    tank_x, tank_y = -W / 4, D / 2
    tank_wood = srgb(0x8A8F78)
    b.lathe('corrugated', tank_wood, [(0, 0), (0.9, 0), (0.9, 1.6), (0, 1.6)], center=(tank_x, tank_y, H + 0.5), steps=16)
    b.lathe('metal', tank_wood, [(0.9, 0), (0, 0.7)], center=(tank_x, tank_y, H + 2.1), steps=16)
    for ang in range(4):
        a = ang * math.pi / 2 + math.pi / 4
        x, y = tank_x + 0.75 * math.cos(a), tank_y + 0.75 * math.sin(a)
        b.tube('steel', srgb(0x55554A), [(x, y, H + 0.05), (tank_x + (x - tank_x) * 0.3, tank_y + (y - tank_y) * 0.3, H + 0.5)],
               0.03, steps=6)

    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def game_cam(target_z: float, distance: float, cam_height: float = 2.4) -> float:
    """Elevation (degrees) that puts the camera at an absolute height, matching the in-game chase camera."""
    return math.degrees(math.asin(max(-0.99, min(0.99, (cam_height - target_z) / distance))))


def main() -> None:
    kit.reset()
    objects = [build_surf(), build_taco(), build_arcade(), build_cream(), build_kiosk(), build_hotel(), build_brick()]
    for o in objects:
        print('TRIS', o.name, kit.triangles([o]), file=sys.stderr)
        dim = o.dimensions
        print('DIM', o.name, round(dim.x, 2), round(dim.y, 2), round(dim.z, 2), file=sys.stderr)
    for dusk in ((False, True) if not PREVIEW_MODE else (False,)):
        for light in [o for o in bpy.data.objects if o.type == 'LIGHT']:
            bpy.data.objects.remove(light, do_unlink=True)
        kit.studio(dusk=dusk)
        tag = 'dusk' if dusk else 'sunset'
        for i, o in enumerate(objects):
            for j, other in enumerate(objects):
                other.hide_render = i != j
            size = o.dimensions
            tall = size.z > 8
            target_z = min(4.5, size.z * 0.35) if tall else min(2.5, size.z * 0.5)
            distance = max(28.0, size.z * 3.1) if tall else max(10.0, size.z * 1.9 + size.x * 0.35)
            kit.render(str(PREVIEW / f'{o.name}_{tag}.png'), (0, size.y * 0.3, target_z), distance,
                       -32, game_cam(target_z, distance), samples=24 if PREVIEW_MODE else 48)
        for o in objects:
            o.hide_render = False
    if not PREVIEW_MODE:
        kit.export(OUT, objects)


if __name__ == '__main__':
    main()
