import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from kit import ASSETS, Build, bake_occlusion, export, render, srgb, studio, triangles  # noqa: E402

import bpy  # noqa: E402
from mathutils import Euler, Matrix, Vector  # noqa: E402


class B(Build):
    """Build, but box() takes a half-extent like every other call in this file (radius-style, centered)."""

    def box(self, finish, tint, center, half, **kw):
        return super().box(finish, tint, center, tuple(2 * h for h in half), **kw)


MODE = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'build'
OUT = ASSETS / 'gadgets_pier.glb'
RENDER = Path('/tmp/rr-art/gadgets_pier')
RENDER.mkdir(parents=True, exist_ok=True)
FONT = Path('/tmp/rr-art/fonts/Bungee-Regular.ttf')

# ------------------------------------------------------------------ palette
CREAM = srgb(0xFFF1D8)
CREAM2 = srgb(0xF4E3C4)
CORAL = srgb(0xFA674E)
ROSE = srgb(0xFF436A)
GOLD = srgb(0xFFB32D)
GOLD2 = srgb(0xFFCE63)
TEAL = srgb(0x21CDD0)
DEEPTEAL = srgb(0x14808C)
NAVY = srgb(0x293055)
PLUM = srgb(0x5A3566)
TIMBER = srgb(0xB98A5E)
TIMBER2 = srgb(0x9A6B47)
WEATHERED = srgb(0xA89880)
STEEL = srgb(0x8A9099)
STEEL_D = srgb(0x565B63)
STEEL_DK = srgb(0x3B3F45)
RED = srgb(0xD8362E)
YELLOW = srgb(0xFFCC2E)
BLACKISH = srgb(0x22201E)
RUBBER_BLACK = srgb(0x1C1C1E)
WHITE_NEON = srgb(0xF2F4F0)
BARNACLE = srgb(0xC9C2AE)
STAIN = srgb(0x4A5A4E)

SAND = srgb(0xE8C98A)
SAND_D = srgb(0xC9A868)
FOAM = srgb(0xF2F0EA)
LID_BLUE = srgb(0x2E9CC4)
CRAB_RED = srgb(0xE8402E)
CRAB_RED_D = srgb(0xB32A20)
CRAB_RED_L = srgb(0xFF6A4E)
CRAB_BELLY = srgb(0xF4CFA0)
EYE_WHITE = srgb(0xF6F6F2)
NET_ROPE = srgb(0x1E4A4C)
DOME_TEAL = srgb(0x1B8E86)
FACADE_CREAM = srgb(0xFBE9CE)
FACADE_CREAM2 = srgb(0xF0D3A8)

TAU = 2 * math.pi


def lighten(color, amount):
    return tuple(min(1.0, v + (1.0 - v) * amount) for v in color)


def darken(color, amount):
    return tuple(max(0.0, v * (1 - amount)) for v in color)


def rot2(dx, dy, deg):
    a = math.radians(deg)
    return dx * math.cos(a) - dy * math.sin(a), dx * math.sin(a) + dy * math.cos(a)


def add_text(b, text, size, extrude, bevel, finish, tint, matrix,
             align_x='CENTER', align_y='CENTER', font_path=FONT, resolution=1, bevel_res=1):
    """Converts a Blender text object to geometry and welds it into `b`'s bmesh."""
    font = bpy.data.fonts.load(str(font_path), check_existing=True)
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


def bulb_row(b, p0, p1, spacing, tint=GOLD2, scale=1.0):
    """A line of small 'lamp' bulbs between two points, roughly `spacing` apart."""
    p0, p1 = Vector(p0), Vector(p1)
    length = (p1 - p0).length
    n = max(2, round(length / spacing) + 1)
    for i in range(n):
        p = p0.lerp(p1, i / (n - 1))
        b.lathe('lamp', tint, [(0.0, 0.0), (0.016 * scale, 0.008 * scale), (0.018 * scale, 0.022 * scale), (0.0, 0.032 * scale)],
                center=tuple(p), steps=6)


def striped_sphere(b, finish, center, radius, colors, steps=14, bands=8):
    """A sphere built from latitude rings, each ring a flat colour band (lathe-with-tints)."""
    cx, cy, cz = center
    rings, tints = [], []
    for i in range(bands + 1):
        t = i / bands
        theta = math.pi * t
        z = radius * math.cos(theta)
        r = radius * math.sin(theta)
        ring = [Vector((cx + r * math.cos(a), cy + r * math.sin(a), cz + z))
                for a in (TAU * k / steps for k in range(steps))]
        rings.append(ring)
        tints.append(colors[i % len(colors)])
    b.loft(finish, colors[0], rings, caps=True, tints=tints)


def ellipse_dome(b, finish, center, rx, ry, rz, tint, steps=14, bands=7, cap_t=1.0):
    """A squashed dome (half-ellipsoid), latitude rings from the pole (cap_t of the way down) to the equator."""
    cx, cy, cz = center
    rings = []
    for i in range(bands + 1):
        t = (i / bands) * cap_t
        theta = (math.pi / 2) * t
        z = rz * math.cos(theta)
        rr = math.sin(theta)
        ring = [Vector((cx + rx * rr * math.cos(a), cy + ry * rr * math.sin(a), cz + z))
                for a in (TAU * k / steps for k in range(steps))]
        rings.append(ring)
    b.loft(finish, tint, rings, caps=True)


def _clip_half(poly, point, normal):
    px, py = point
    nx, ny = normal
    out = []
    n = len(poly)
    for i in range(n):
        cur = poly[i]
        nxt = poly[(i + 1) % n]
        dc = nx * (cur[0] - px) + ny * (cur[1] - py)
        dn = nx * (nxt[0] - px) + ny * (nxt[1] - py)
        c_in, n_in = dc <= 1e-9, dn <= 1e-9
        if c_in:
            out.append(cur)
        if c_in != n_in:
            t = dc / (dc - dn)
            out.append((cur[0] + t * (nxt[0] - cur[0]), cur[1] + t * (nxt[1] - cur[1])))
    return out


def diagonal_bands(w, h, band_width, flip=False):
    sign = -1 if flip else 1
    step = band_width * math.sqrt(2)
    corners = [(0.0, 0.0), (w, 0.0), (w, h), (0.0, h)]
    values = [x + sign * y for x, y in corners]
    k0 = math.floor(min(values) / step) - 1
    k1 = math.ceil(max(values) / step) + 1
    bands = []
    for k in range(k0, k1):
        lo, hi = k * step, (k + 1) * step
        poly = _clip_half(corners, (lo, 0.0), (-1, -sign))
        poly = _clip_half(poly, (hi, 0.0), (1, sign))
        if len(poly) >= 3:
            bands.append((poly, k))
    return bands


def striped_board(build, w, h, depth, center, stripe_width, colors, flip=False, rotate=(0, 0, 0), bevel=0.006):
    for poly, k in diagonal_bands(w, h, stripe_width, flip):
        outline = [(x - w / 2, z - h / 2) for x, z in poly]
        build.slab('paint', colors[k % len(colors)], outline, depth, center=center, rotate=rotate, bevel=bevel)


# ==================================================================== pier_stack

def crate(b, center, half, tint, rot=0.0):
    """A loose plastic drink crate: body, a darker top lip, and a stripe band on the rotated front face."""
    cx, cy, cz = center
    hx, hy, hz = half
    b.box('plaster', tint, center, half, bevel=0.016, rotate=(0, 0, math.radians(rot)), segments=1)
    dark = darken(tint, 0.32)
    b.box('plaster', dark, (cx, cy, cz + hz - 0.013), (hx + 0.009, hy + 0.009, 0.013),
          bevel=0.006, rotate=(0, 0, math.radians(rot)), segments=1)
    nx, ny = rot2(0.0, -1.0, rot)
    band = darken(tint, 0.2)
    b.box('plaster', band, (cx + nx * (hy + 0.004), cy + ny * (hy + 0.004), cz - hz * 0.1),
          (hx * 0.86, 0.006, hz * 0.16), bevel=0.004, rotate=(0, 0, math.radians(rot)), segments=1)
    for s in (-1, 1):
        hx2, hy2 = rot2(hx * 0.62, -hy - 0.006, rot)
        b.box('rubber', BLACKISH, (cx + hx2, cy + hy2, cz + hz * 0.55 * s), (0.028, 0.012, 0.02),
              bevel=0.004, rotate=(0, 0, math.radians(rot)), segments=1)


def sand_bucket(b, center, radius=0.1, height=0.16, tint=TEAL):
    cx, cy, cz = center
    b.lathe('plaster', tint, [(radius * 0.72, 0.0), (radius, 0.03), (radius * 0.9, height)], center=(cx, cy, cz), steps=12)
    b.tube('chrome', STEEL, [(cx - radius * 0.78, cy, cz + height), (cx, cy, cz + height + radius * 1.0),
                              (cx + radius * 0.78, cy, cz + height)], 0.011, steps=6, caps=False)


def sand_castle(b, cx, cy):
    """Stacked tapering drums with crenellated turrets and a paper flag, built up from the ground."""
    z = 0.0
    drums = [(0.30, 0.30, 6, 0.24), (0.195, 0.22, 5, 0.155), (0.12, 0.16, 0, 0.0)]
    for radius, height, n_merlon, merlon_r in drums:
        b.lathe('sand', SAND, [(radius * 0.86, 0.0), (radius, 0.03), (radius * 0.9, height)], center=(cx, cy, z), steps=14)
        if n_merlon:
            for i in range(n_merlon):
                a = TAU * i / n_merlon
                mx, my = cx + merlon_r * math.cos(a), cy + merlon_r * math.sin(a)
                b.box('sand', SAND_D, (mx, my, z + height + 0.035), (0.045, 0.045, 0.038), bevel=0.006, segments=1)
        z += height
    b.tube('timber', TIMBER2, [(cx, cy, z), (cx, cy, z + 0.26)], 0.012, steps=6)
    flag_z = z + 0.18
    b.quad('cloth', ROSE, [(cx, cy, flag_z), (cx, cy, flag_z - 0.1), (cx + 0.13, cy, flag_z - 0.05)])
    b.quad('cloth', ROSE, [(cx + 0.13, cy, flag_z - 0.05), (cx, cy, flag_z - 0.1), (cx, cy, flag_z)])


def foam_cooler(b, center, half):
    cx, cy, cz = center
    hx, hy, hz = half
    b.box('plaster', FOAM, center, half, bevel=0.04, segments=2)
    b.box('plaster', LID_BLUE, (cx, cy, cz + hz - 0.022), (hx + 0.006, hy + 0.006, 0.022), bevel=0.02, segments=1)
    b.box('rubber', BLACKISH, (cx, cy - hy - 0.003, cz + hz * 0.1), (hx * 0.46, 0.01, 0.03), bevel=0.01, segments=1)


def build_pier_stack():
    """Smashable pile: tilted plastic crates, striped beach balls, a sand castle, a cooler and sand buckets."""
    b = B('pier_stack')
    W, D, H = 2.0, 0.9, 1.15
    sand_castle(b, 0.16, -0.08)
    crate(b, (-0.62, 0.08, 0.16), (0.26, 0.22, 0.16), TEAL, rot=-6)
    crate(b, (-0.58, 0.0, 0.465), (0.22, 0.19, 0.145), CORAL, rot=11)
    crate(b, (0.60, -0.1, 0.17), (0.27, 0.22, 0.17), GOLD, rot=6)
    crate(b, (0.66, 0.2, 0.12), (0.18, 0.16, 0.12), CREAM, rot=-10)
    striped_sphere(b, 'gloss', (-0.15, -0.12, 0.27), 0.27, [CORAL, CREAM, TEAL, GOLD2], bands=7)
    striped_sphere(b, 'gloss', (0.20, 0.28, 0.16), 0.16, [ROSE, CREAM, DEEPTEAL], bands=6)
    foam_cooler(b, (-0.80, 0.14, 0.155), (0.17, 0.14, 0.155))
    sand_bucket(b, (-0.30, 0.34, 0.0), radius=0.095, height=0.15, tint=TEAL)
    sand_bucket(b, (0.85, 0.3, 0.0), radius=0.085, height=0.13, tint=CORAL)
    obj = b.finish()
    return obj, (W, D, H)


def build_pier_stack_piece(name, kind):
    b = B(name)
    if kind == 'crate':
        crate(b, (0.0, 0.0, 0.0), (0.20, 0.17, 0.165), GOLD, rot=8)
    elif kind == 'ball':
        striped_sphere(b, 'gloss', (0.0, 0.0, 0.0), 0.2, [CORAL, CREAM, TEAL], bands=6)
    else:
        sand_bucket(b, (0.0, 0.0, -0.09), radius=0.12, height=0.18, tint=TEAL)
    obj = b.finish()
    return obj, (0.4, 0.4, 0.4)


# ==================================================================== pier_crawl

RIB_HALF = [
    (3.47, 0.00),
    (3.47, 1.58),
    (3.00, 1.78),
    (2.20, 1.90),
    (1.20, 1.97),
    (0.0, 2.00),
]
RIB_RADIUS = 0.13
CRAWL_LEN = 1.5
CRAWL_W = 6.9
ORANGE_FLOAT = srgb(0xFF7A1A)


def rib_path():
    """Left foot (z=0) through the apex to the right foot (z=0): both sides reach the ground."""
    left_part = [(-x, z) for x, z in RIB_HALF]
    right_part = list(reversed(RIB_HALF))[1:]
    return [(x, 0.0, z) for x, z in left_part] + [(x, 0.0, z) for x, z in right_part]


def net_patch(b, x, y0, y1, z_top, sag, tint=NET_ROPE):
    """A loose draped net corner between two rib positions, double-sided so it reads from both flanks."""
    top_a, top_b = Vector((x, y0, z_top)), Vector((x, y1, z_top))
    low = Vector((x - sag * 0.4, (y0 + y1) / 2, z_top - sag))
    b.quad('weave', tint, [top_a, top_b, low])
    b.quad('weave', tint, [low, top_b, top_a])


def float_ball(b, center, radius=0.06, tint=ORANGE_FLOAT):
    b.lathe('gloss', tint, [(0.0, -radius), (radius, -radius * 0.2), (radius * 0.75, radius * 0.55), (0.0, radius)],
            center=center, steps=8)


def rib_x_at(z):
    """X of the rib curve's right flank at height z (0 at the foot, 0 at the apex)."""
    for j in range(len(RIB_HALF) - 1):
        z0, z1 = RIB_HALF[j][1], RIB_HALF[j + 1][1]
        if z0 <= z <= z1:
            t = 0 if z1 == z0 else (z - z0) / (z1 - z0)
            return RIB_HALF[j][0] + (RIB_HALF[j + 1][0] - RIB_HALF[j][0]) * t
    return RIB_HALF[-1][0]


def awning_strip(b, side, y0, y1, z0, z1, colors, outset=0.02):
    """A striped canvas band following the rib curve between two heights, draped over one flank."""
    n = 6
    rings = []
    for i in range(n + 1):
        z = z0 + (z1 - z0) * i / n
        x = side * (rib_x_at(z) + outset)
        rings.append([(x, y0, z), (x, y1, z)])
    tints = [colors[i % len(colors)] for i in range(len(rings))]
    b.loft('weave', colors[0], rings, caps=False, closed=False, tints=tints)


def chevron(b, apex, width, thickness, height, tint=TEAL, finish='neon', depth=0.03):
    """Raised downward chevron (bottom apex, arms rising to the top corners)."""
    ax, ay, az = apex
    half = width / 2
    arm_len = math.hypot(half, height)
    for s in (-1, 1):
        mx = ax + s * half / 2
        mz = az + height / 2
        theta = math.atan2(-height, s * half)
        b.box(finish, tint, (mx, ay, mz), (arm_len / 2, depth / 2, thickness / 2),
              rotate=(0, theta, 0), bevel=0.01, segments=1)


def build_pier_crawl():
    """One 1.5 m tile of a weathered boat-hull crawl tunnel: three thick ribs, a striped cabana
    awning along both flanks and over the ridge, glowing bulbs along the front edge, and a net
    with orange floats."""
    b = B('pier_crawl')
    rib_ys = (-0.5, 0.0, 0.5)
    awning_colors = [CORAL, CREAM]
    for y in rib_ys:
        path = [(x, y, z) for x, _, z in rib_path()]
        b.tube('timber', WEATHERED, path, RIB_RADIUS, steps=10, caps=False)
        for s in (-1, 1):
            b.tube('timber', TIMBER2, [(s * 3.0, y, 1.1), (s * 3.3, y, 1.68)], RIB_RADIUS * 0.5, steps=6)
        for s in (-1, 1):
            b.lathe('sand', BARNACLE, [(0.0, 0.0), (0.022, 0.012), (0.015, 0.026), (0.0, 0.032)],
                    center=(s * 3.47, y, 0.04), steps=8)
    half = CRAWL_LEN / 2
    for s in (-1, 1):
        b.box('timber', TIMBER, (s * 3.33, 0.0, 1.65), (0.065, half, 0.065), bevel=0.012, segments=1)
        awning_strip(b, s, -half, half, 0.95, 1.85, awning_colors)
    b.box('timber', TIMBER, (0.0, 0.0, 2.06), (0.08, half, 0.07), bevel=0.012, segments=1)
    b.box('weave', GOLD2, (0.0, 0.0, 2.1), (1.5, half - 0.02, 0.025), bevel=0.01, segments=1)
    # Strips of light under the awning. Without them it is a black lid over her at night.
    for s in (-1, 1):
        b.tube('neon', srgb(0xC2603A), [(s * 1.15, -half, 1.88), (s * 1.15, half, 1.88)], 0.03, steps=6, caps=False)
    # Along the arch. A straight string would hang across the outer lanes.
    arch = rib_path()
    for (xa, _, za), (xb, _, zb) in zip(arch, arch[1:]):
        bulb_row(b, (xa, -half + 0.015, za), (xb, -half + 0.015, zb), 0.3, tint=GOLD2)
    for y0, y1 in ((-0.5, 0.0), (0.0, 0.5)):
        for s in (-1, 1):
            net_patch(b, s * 2.85, y0, y1, 1.80, 0.22)
            float_ball(b, (s * 2.7, (y0 + y1) / 2, 1.56))
    obj = b.finish()
    return obj, (CRAWL_W, CRAWL_LEN, 2.15)


def build_pier_crawl_front():
    """Entrance frame for the crawl tunnel: a stout arch holding a gate-style glowing chevron panel
    full width, a hazard-striped border and a LOW sign, like the gate_wide obstacle."""
    b = B('pier_crawl_front')
    depth = 0.35
    radius = 0.19
    path = [(x, 0.0, z) for x, _, z in rib_path()]
    b.tube('timber', TIMBER2, path, radius, steps=8, caps=True)
    for s in (-1, 1):
        b.lathe('sand', BARNACLE, [(0.0, 0.0), (0.04, 0.02), (0.027, 0.045), (0.0, 0.055)],
                center=(s * 3.47, 0.0, 0.06), steps=6)
    # It hangs as high as the signs that she slides under, or it would look like a hurdle.
    panel_w, panel_bot, panel_top = 6.1, 1.47, 2.02
    panel_cz = (panel_bot + panel_top) / 2
    panel_h = panel_top - panel_bot
    panel_y = -depth / 2 - 0.04
    b.box('paint', NAVY, (0.0, panel_y + 0.04, panel_cz), (panel_w / 2, 0.04, panel_h / 2), bevel=0.012)
    n_chev = 5
    gap = panel_w / (n_chev + 0.4)
    for i in range(n_chev):
        cx = -panel_w / 2 + gap * (i + 0.7)
        chevron(b, (cx, panel_y - 0.025, panel_bot + 0.1), gap * 0.92, 0.09, panel_h - 0.2, tint=WHITE_NEON)
    striped_board(b, panel_w + 0.1, 0.1, 0.03, (0.0, panel_y - 0.02, panel_top + 0.05), 0.24, [YELLOW, BLACKISH])
    striped_board(b, panel_w + 0.1, 0.1, 0.03, (0.0, panel_y - 0.02, panel_bot - 0.05), 0.24, [YELLOW, BLACKISH])
    bulb_row(b, (-panel_w / 2 - 0.05, panel_y - 0.03, panel_top + 0.05), (panel_w / 2 + 0.05, panel_y - 0.03, panel_top + 0.05), 0.62, scale=1.3)
    sign_w, sign_h = 1.3, 0.46
    sign_z = 2.26
    sign_y = -depth / 2 - 0.05
    striped_board(b, sign_w, sign_h, 0.03, (0.0, sign_y, sign_z), 0.13, [YELLOW, BLACKISH])
    b.box('steel', STEEL_DK, (0.0, sign_y, sign_z), (sign_w / 2 + 0.03, 0.014, sign_h / 2 + 0.03), bevel=0.006, segments=1)
    add_text(b, 'LOW', 0.26, 0.05, 0.01, 'paint', BLACKISH,
             Matrix.Translation((0.0, sign_y - 0.03, sign_z - 0.1)) @ Euler((math.radians(90), 0, 0)).to_matrix().to_4x4())
    bulb_row(b, (-sign_w / 2, sign_y - 0.02, sign_z + sign_h / 2 + 0.03), (sign_w / 2, sign_y - 0.02, sign_z + sign_h / 2 + 0.03), 0.18)
    obj = b.finish()
    return obj, (CRAWL_W, depth, 2.6)


# ==================================================================== pier_pad

PAD_DIAM = 1.9


def build_pier_pad_rim():
    """Padded trampoline rim: a dark spring frame under a thick ring of bright, alternating padded
    bumper segments, like a carnival dunk-tank trampoline, so it reads from across the deck."""
    b = B('pier_pad_rim')
    outer, inner = PAD_DIAM / 2, 0.78
    b.lathe('steel', STEEL_DK, [(inner * 0.9, 0.0), (outer * 0.93, 0.012), (outer * 0.9, 0.022), (inner * 0.86, 0.016)],
            center=(0, 0, 0), steps=28)
    for i in range(16):
        a = TAU * (i + 0.5) / 16
        x, y = inner * 0.9 * math.cos(a), inner * 0.9 * math.sin(a)
        tint = RED if i % 2 == 0 else GOLD2
        b.quad('cloth', tint, [(x, y, 0.07), (x * 1.12, y * 1.12, 0.01), (x * 1.1, y * 1.1, 0.1)])
    mean_r, tube_r, ring_z = 0.865, 0.065, 0.07
    n_wedge = 10
    colors = [RED, GOLD2, DEEPTEAL, CREAM, CORAL]
    for i in range(n_wedge):
        a0, a1 = TAU * i / n_wedge, TAU * (i + 1) / n_wedge
        path = [(mean_r * math.cos(a0 + (a1 - a0) * t / 8), mean_r * math.sin(a0 + (a1 - a0) * t / 8), ring_z) for t in range(9)]
        b.tube('cloth', colors[i % len(colors)], path, tube_r, steps=10, caps=True)
        sx, sy = mean_r * math.cos(a1), mean_r * math.sin(a1)
        b.lathe('chrome', STEEL, [(0.0, -0.008), (tube_r * 0.45, 0.0), (0.0, 0.01)], center=(sx, sy, ring_z), steps=8)
    obj = b.finish()
    return obj, (PAD_DIAM, PAD_DIAM, 0.14)


def build_pier_pad_skin():
    """Bouncy skin disc with a bold concentric bullseye, origin at its middle, z = 0.10."""
    b = B('pier_pad_skin')
    bands = [(0.76, RED, 0.095), (0.66, WHITE_NEON, 0.1), (0.5, DEEPTEAL, 0.108), (0.34, WHITE_NEON, 0.112),
              (0.17, RED, 0.116), (0.045, GOLD2, 0.118)]
    rings, tints = [], []
    for radius, tint, z in bands:
        rings.append([Vector((radius * math.cos(a), radius * math.sin(a), z)) for a in (TAU * k / 24 for k in range(24))])
        tints.append(tint)
    b.loft('cloth', bands[0][1], rings, caps=False, tints=tints)
    obj = b.finish()
    return obj, (1.56, 1.56, 0.03)


# ==================================================================== pier_board

BOARD_LEN = 3.5
BOARD_TOP = 3.3
BOARD_THICK = 0.09


def board_point(z):
    t = max(0.0, min(1.0, z / BOARD_TOP))
    return 0.75 * t ** 1.5


def board_profile(steps=14):
    return [(board_point(BOARD_TOP * i / steps), BOARD_TOP * i / steps) for i in range(steps + 1)]


def board_outline():
    front = board_profile()
    back = [(x + BOARD_THICK, z) for x, z in front]
    return front + list(reversed(back))


def textured_mural(b, steps=14):
    """The painted gadgets_pier_signs atlas, UV-mapped across the curved riding face so it reads
    as a real surf mural (not painted stripes), continuing seamlessly into the next module."""
    half = BOARD_LEN / 2
    white = (1.0, 1.0, 1.0)
    for i in range(steps):
        z0 = BOARD_TOP * i / steps
        z1 = BOARD_TOP * (i + 1) / steps
        # Riding face normal points -X (the wall leans back toward +X), so the mural sits a hair
        # toward -X of the structural shell, or the solid wall in front of it would hide it.
        x0, x1 = board_point(z0) - 0.004, board_point(z1) - 0.004
        v0, v1 = z0 / BOARD_TOP, z1 / BOARD_TOP
        b.quad('gadgets_pier_signs', white, [(x0, half, z0), (x0, -half, z0), (x1, -half, z1), (x1, half, z1)],
               uv=[(0.0, v0), (1.0, v0), (1.0, v1), (0.0, v1)])


def build_pier_board():
    """One 3.5 m tiling module of a leaning ride wall: the gadgets_pier_signs surf mural painted
    on the riding face, over a timber scaffold with water piles."""
    b = B('pier_board')
    half = BOARD_LEN / 2
    b.slab('paint', srgb(0xF4F0E6), board_outline(), BOARD_LEN, center=(0, 0, 0), bevel=0.012)
    textured_mural(b)
    for i in range(5):
        yc = -1.5 + i * 0.78
        z = 0.14 + (i % 2) * 0.1
        x = board_point(z)
        b.box('paint', srgb(0x8f9a9a), (x + 0.005, yc, z), (0.012, 0.42, 0.016), rotate=(0, 0.35, 0), bevel=0.005, segments=1)
    post_x, post_y = 1.42, -half
    b.tube('timber', WEATHERED, [(post_x, post_y, -3.4), (post_x, post_y, BOARD_TOP + 0.05)], 0.095, steps=8, caps=True)
    for z in (0.8, 1.8, 2.8):
        b.box('timber', TIMBER, (0.95, 0.0, z), (0.05, half, 0.05), bevel=0.01, segments=1)
        b.tube('timber', TIMBER2, [(post_x, post_y, z - 0.35), (board_point(z) + BOARD_THICK + 0.05, post_y, z)], 0.028, steps=6)
    for z in (0.9, 2.1):
        b.box('timber', TIMBER2, (board_point(z) + BOARD_THICK + 0.12, 0.0, z), (0.12, half, 0.035), bevel=0.008, segments=1)
    obj = b.finish()
    return obj, (1.6, BOARD_LEN, BOARD_TOP - (-3.4))


def build_pier_board_end():
    """End post for the ride wall, topped with a beacon and a frosted neon strip."""
    b = B('pier_board_end')
    top_z = 3.5
    b.tube('timber', WEATHERED, [(0, 0, -3.4), (0, 0, top_z)], 0.13, steps=10, caps=True)
    b.box('neon', WHITE_NEON, (0, -0.1, (top_z - 0.2) / 2), (0.03, 0.012, (top_z - 0.2) / 2), bevel=0.006, segments=1)
    b.lathe('lamp', GOLD2, [(0.0, 0.0), (0.1, 0.02), (0.11, 0.14), (0.085, 0.2), (0.0, 0.24)], center=(0, 0, top_z), steps=12)
    for i in range(3):
        z = -3.0 + i * 1.6
        b.box('chrome', STEEL, (0, -0.14, z), (0.045, 0.02, 0.05), bevel=0.006, segments=1)
    obj = b.finish()
    return obj, (0.28, 0.28, top_z - (-3.4))


# ==================================================================== pier_mover

def crab_claw(b, parent_center, side):
    """One raised claw: a round tapered arm ending in two curved, tapering jaws that open like
    real pincers (not flat paddles). Kept under z = 0.86 so the crab stays within its height limit."""
    cx, cy, cz = parent_center
    elbow = (cx + side * 0.26, cy - 0.04, cz + 0.16)
    b.tube('gloss', CRAB_RED, [(cx, cy, cz), elbow], 0.095, steps=10, caps=False)
    hand = (elbow[0] + side * 0.09, elbow[1] - 0.13, elbow[2] + 0.1)
    b.lathe('gloss', CRAB_RED, [(0.0, -0.05), (0.13, -0.02), (0.145, 0.05), (0.09, 0.1), (0.0, 0.1)],
            center=hand, steps=12)
    for bend, tint in ((1, CRAB_RED_L), (-1, CRAB_RED)):
        p0 = hand
        p1 = (hand[0], hand[1] - 0.08, hand[2] + 0.035 * bend)
        p2 = (hand[0] + side * 0.012, hand[1] - 0.16, hand[2] + 0.1 * bend)
        b.tube('gloss', tint, [p0, p1, p2], lambda t: 0.05 * (1 - 0.74 * t), steps=10, caps=True)
    b.lathe('skin', CRAB_BELLY, [(0.0, -0.01), (0.03, 0.0), (0.0, 0.012)], center=hand, steps=8)


SPOTS = [(-0.26, 0.1, 0.06), (0.22, -0.05, 0.05), (0.0, 0.3, 0.055), (-0.1, -0.22, 0.045),
         (0.3, 0.2, 0.05), (-0.3, -0.12, 0.04), (0.12, 0.38, 0.045)]


def ball_profile(r, n=7, top=1.0, bottom=1.0):
    """A proper round (r, z) half-circle profile, pole to pole, so lathe() stays smooth up close."""
    return [(r * math.sin(math.pi * i / (n - 1)) * (top if i < n / 2 else bottom), -r * math.cos(math.pi * i / (n - 1)))
            for i in range(n)]


def build_pier_mover():
    """A giant, friendly red crab that scuttles sideways into a lane; legs are separate children
    for the swing. Wide flat shell, lighter spotted belly, big eyes that watch the player, a
    sailor hat, and real curved pincers."""
    b = B('pier_mover')
    body_z = 0.38
    ellipse_dome(b, 'gloss', (0.0, 0.0, body_z), 0.48, 0.6, 0.22, CRAB_RED, steps=18, bands=9)
    for fx, fy, r in SPOTS:
        b.lathe('gloss', lighten(CRAB_RED, 0.22), [(0.0, 0.0), (r, 0.006), (0.0, 0.012)],
                center=(fx, fy, body_z + 0.2 - (fx * fx + fy * fy) * 0.25), steps=8)
    ellipse_dome(b, 'skin', (0.0, 0.2, body_z - 0.12), 0.4, 0.42, 0.12, CRAB_BELLY, steps=16, bands=6, cap_t=0.85)
    for s in (-1, 1):
        stalk_base = (s * 0.16, -0.56, body_z + 0.2)
        stalk_top = (s * 0.2, -0.76, body_z + 0.44)
        b.tube('gloss', CRAB_RED, [stalk_base, stalk_top], 0.04, steps=10, caps=False)
        eye_r = 0.09
        b.lathe('gloss', EYE_WHITE, ball_profile(eye_r, n=9, top=1.05, bottom=0.95), center=stalk_top, steps=14)
        pupil = (stalk_top[0], stalk_top[1] - eye_r * 0.74, stalk_top[2] + eye_r * 0.12)
        b.lathe('skin', BLACKISH, ball_profile(eye_r * 0.58, n=6, top=0.6, bottom=0.9), center=pupil, steps=10)
        glint = (pupil[0] - eye_r * 0.18, pupil[1] - 0.006, pupil[2] + eye_r * 0.22)
        b.lathe('gloss', WHITE_NEON, ball_profile(eye_r * 0.16, n=5), center=glint, steps=6)
    hat = (0.0, 0.08, body_z + 0.25)
    b.lathe('cloth', WHITE_NEON, [(0.16, 0.0), (0.165, 0.016), (0.1, 0.022)], center=hat, steps=16)
    b.lathe('cloth', srgb(0x1E2A5E), [(0.1, 0.022), (0.1, 0.045), (0.094, 0.045), (0.094, 0.022)], center=hat, steps=16)
    b.lathe('cloth', WHITE_NEON, [(0.094, 0.045), (0.088, 0.1), (0.06, 0.11)], center=hat, steps=16)
    for s in (-1, 1):
        crab_claw(b, (s * 0.4, -0.26, body_z + 0.05), s)
    for s in (-1, 1):
        b.box('skin', CRAB_RED_D, (s * 0.06, -0.58, body_z - 0.16), (0.045, 0.05, 0.03), bevel=0.01, segments=1)
    obj = b.finish()

    def leg_cluster(name, side):
        lb = B(name)
        for i in range(3):
            t = i / 2
            hip_y = -0.28 + t * 0.56
            hip = (0.0, hip_y, 0.0)
            knee = (side * 0.34, hip_y, -0.14)
            foot = (side * 0.58, hip_y + (t - 0.5) * 0.22, -0.4)
            lb.tube('gloss', CRAB_RED, [hip, knee], lambda u: 0.054 * (1 - 0.35 * u), steps=8, caps=False)
            lb.tube('gloss', CRAB_RED_D, [knee, foot], lambda u: 0.036 * (1 - 0.55 * u), steps=8, caps=False)
        leg_obj = lb.finish(parent=obj)
        leg_obj.location = (side * 0.3, 0.0, body_z - 0.1)
        return leg_obj

    left = leg_cluster('pier_mover_left', -1)
    right = leg_cluster('pier_mover_right', 1)
    return obj, (0.96, 1.52, 0.88), [left, right]


# ==================================================================== pier_facade
#
# Front-at-y=0 convention: every solid mass spans y in [0, its own depth], flush with the front
# plane; decals sit a hair in front (y slightly negative) to avoid z-fighting with their backing.

FACADE_W = 46.0
OPEN_W = 8.4
# Matches src/tunnel.ts exactly: straight walls to WALL_TOP, then a half-ellipse vault rising VAULT more.
OPEN_SPRING = 2.2
OPEN_RISE = 3.7
TOWER_CX = 9.0
TOWER_HALF_W = 2.9
TOWER_DEPTH = 2.4
WING_DEPTH = 1.6
HEADER_DEPTH = 1.3
HEADER_HALF_W = 5.85
HEADER_TOP = OPEN_SPRING + OPEN_RISE + 3.3


def arch_arc(half_w, spring_h, rise, steps=16):
    """Half-ellipse vault from (-half_w, spring_h) to (half_w, spring_h), apex at (0, spring_h + rise).

    Same parametrisation as the tunnel tube's cross-section (src/tunnel.ts `profile()`), so the
    facade's opening lines up exactly with the tube behind it.
    """
    pts = []
    for i in range(steps + 1):
        a = math.pi * (1 - i / steps)
        pts.append((half_w * math.cos(a), spring_h + rise * math.sin(a)))
    return pts


def arch_window_outline(half_w, z0, height, spring_frac=0.62, steps=8):
    """Bottom-left, bottom-right, then the arc traced right-to-left back over the top: a simple,
    correctly-wound rectangle-with-a-round-top (not a bowtie)."""
    spring = z0 + height * spring_frac
    rise = z0 + height - spring
    arc = arch_arc(half_w, spring, rise, steps=steps)
    return [(-half_w, z0), (half_w, z0)] + list(reversed(arc))


def column(b, cx, y, base_z, top_z, radius, tint):
    """A classical round column: plinth, fluted-looking shaft, capital."""
    b.lathe('plaster', darken(tint, 0.18), [(radius * 1.35, 0.0), (radius * 1.3, 0.1), (radius * 1.05, 0.13)],
            center=(cx, y, base_z), steps=10)
    b.tube('plaster', tint, [(cx, y, base_z + 0.13), (cx, y, top_z - 0.16)], radius, steps=10, caps=False)
    b.lathe('plaster', lighten(tint, 0.12), [(radius * 1.0, 0.0), (radius * 1.1, 0.05), (radius * 1.38, 0.1), (radius * 1.0, 0.17)],
            center=(cx, y, top_z - 0.16), steps=10)


def arched_window(b, cx, y, z0, width, height, pane_tint, lit=True):
    """A round-topped window: cream frame proud of the wall, a lit or dark pane set back in it."""
    half_w = width / 2
    frame = arch_window_outline(half_w + 0.09, z0 - 0.05, height + 0.12)
    pane = arch_window_outline(half_w, z0, height)
    b.slab('plaster', FACADE_CREAM, frame, 0.09, center=(cx, y, 0), bevel=0.012)
    b.slab('window' if lit else 'glass', pane_tint, pane, 0.04, center=(cx, y - 0.05, 0), bevel=0.0)


def balcony(b, cx, y, z, width):
    b.box('plaster', FACADE_CREAM2, (cx, y + 0.24, z), (width / 2, 0.26, 0.045), bevel=0.018, segments=1)
    n = 7
    for i in range(n):
        bx = cx - width / 2 + width * (i + 0.5) / n
        b.tube('plaster', FACADE_CREAM, [(bx, y, z + 0.045), (bx, y, z + 0.32)], 0.022, steps=6, caps=False)
    b.box('plaster', FACADE_CREAM, (cx, y, z + 0.34), (width / 2 + 0.02, 0.03, 0.022), bevel=0.006, segments=1)


def sunburst(b, y, cz, radius, n=13, colors=(GOLD2, CORAL, DOME_TEAL)):
    """A fan of flat coloured rays, like a rising-sun marquee ornament."""
    for i in range(n):
        a0, a1 = math.pi * i / n, math.pi * (i + 1) / n
        tint = colors[i % len(colors)]
        p0 = (0.0, cz)
        p1 = (radius * math.cos(a0), cz + radius * math.sin(a0))
        p2 = (radius * math.cos(a1), cz + radius * math.sin(a1))
        b.quad('neon', tint, [(p0[0], y, p0[1]), (p1[0], y, p1[1]), (p2[0], y, p2[1])])


def icon_mermaid(b, cx, y, cz, r):
    b.quad('paint', DEEPTEAL, [(cx - r * 0.08, y, cz - r * 0.85), (cx + r * 0.3, y, cz - r * 0.2), (cx - r * 0.32, y, cz - r * 0.15)])
    b.quad('paint', DEEPTEAL, [(cx - r * 0.08, y, cz - r * 0.85), (cx - r * 0.32, y, cz - r * 0.15), (cx - r * 0.05, y, cz - r * 0.3)])
    b.lathe('paint', CRAB_BELLY, [(0.0, -r * 0.08), (r * 0.2, -r * 0.02), (r * 0.17, r * 0.32), (0.0, r * 0.38)], center=(cx, y, cz), steps=10)
    b.quad('paint', GOLD2, [(cx - r * 0.24, y, cz + r * 0.46), (cx + r * 0.24, y, cz + r * 0.46), (cx, y, cz + r * 0.08)])
    b.quad('paint', CRAB_BELLY, [(cx + r * 0.18, y, cz + r * 0.18), (cx + r * 0.46, y, cz + r * 0.42), (cx + r * 0.3, y, cz + r * 0.1)])


def icon_wave(b, cx, y, cz, r):
    bands = [(DEEPTEAL, -0.32), (TEAL, 0.0), (srgb(0xBFE8E2), 0.32)]
    for tint, dz in bands:
        z = cz + dz * r
        b.quad('paint', tint, [(cx - r * 0.88, y, z - r * 0.13), (cx + r * 0.88, y, z - r * 0.13),
                                (cx + r * 0.88, y, z + r * 0.1), (cx - r * 0.88, y, z + r * 0.1)])
    for sx in (-0.5, 0.0, 0.5):
        b.lathe('paint', WHITE_NEON, [(0.0, 0.0), (r * 0.08, 0.0), (0.0, r * 0.1)], center=(cx + sx * r, y - 0.01, cz + 0.32 * r), steps=8)


def icon_wheel(b, cx, y, cz, r):
    ring = [(cx + r * 0.72 * math.cos(a), y, cz + r * 0.72 * math.sin(a)) for a in (TAU * k / 16 for k in range(17))]
    b.tube('chrome', STEEL, ring, 0.018, steps=5, caps=False)
    for i in range(8):
        a = TAU * i / 8
        b.tube('chrome', STEEL, [(cx, y, cz), (cx + r * 0.72 * math.cos(a), y, cz + r * 0.72 * math.sin(a))], 0.013, steps=4, caps=False)
    b.lathe('gloss', GOLD2, [(0.0, -0.02), (0.04, 0.0), (0.0, 0.02)], center=(cx, y, cz), steps=8)
    b.box('timber', TIMBER2, (cx, y, cz - r * 0.78), (0.03, 0.03, r * 0.2), bevel=0.006, segments=1)


def roundel(b, cx, y, cz, radius, bg_tint, icon_fn):
    b.lathe('paint', bg_tint, [(radius * 0.94, 0.0), (radius, 0.02), (radius * 0.94, 0.04)], center=(cx, y, cz), steps=20)
    b.lathe('plaster', FACADE_CREAM, [(radius * 1.02, 0.0), (radius * 1.08, 0.015), (radius * 1.02, 0.03)], center=(cx, y, cz), steps=20)
    icon_fn(b, cx, y - 0.03, cz, radius * 0.78)


def facade_tower(b, cx):
    base_w, depth, shaft_h = TOWER_HALF_W * 2, TOWER_DEPTH, 11.5
    tints = [FACADE_CREAM, FACADE_CREAM2]
    for i in range(5):
        z0 = i * (shaft_h / 5)
        b.box('plaster', tints[i % 2], (cx, depth / 2, z0 + shaft_h / 10), (base_w / 2 - 0.05, depth / 2, shaft_h / 10 - 0.03),
              bevel=0.02, segments=1)
    for px in (cx - base_w / 2 + 0.22, cx, cx + base_w / 2 - 0.22):
        column(b, px, -0.03, 0.0, shaft_h, 0.17, FACADE_CREAM)
    for i, z0 in enumerate((0.7, 4.3, 7.9)):
        lit = i != 1
        arched_window(b, cx, -0.14, z0, 1.1, 2.3, srgb(0xFFDFA0) if lit else srgb(0x335064), lit)
        if i == 1:
            balcony(b, cx, -0.14, z0 - 0.18, 1.5)
    b.box('plaster', FACADE_CREAM, (cx, depth / 2, shaft_h + 0.15), (base_w / 2 + 0.1, depth / 2 + 0.1, 0.15), bevel=0.02)
    dome_r, dome_h = base_w * 0.46, 2.6
    dome_profile = [(dome_r * 0.3, 0.0), (dome_r, dome_h * 0.1), (dome_r * 0.86, dome_h * 0.55), (dome_r * 0.3, dome_h * 0.92), (0.0, dome_h)]
    dome_z = shaft_h + 0.3
    b.lathe('metal', DOME_TEAL, dome_profile, center=(cx, depth / 2, dome_z), steps=16)
    for i in range(10):
        a = TAU * i / 10
        pts = [(cx + depth / 2 * 0 + r * math.cos(a), depth / 2 + r * math.sin(a), dome_z + h) for r, h in dome_profile]
        b.tube('metal', GOLD2 if i % 2 == 0 else FACADE_CREAM, pts, 0.022, steps=5, caps=False)
    cz = dome_z + dome_h
    b.tube('chrome', GOLD2, [(cx, depth / 2, cz), (cx, depth / 2, cz + 1.2)], 0.03, steps=6)
    b.lathe('gloss', GOLD2, [(0.0, 0.0), (0.09, 0.09), (0.0, 0.17)], center=(cx, depth / 2, cz + 1.2), steps=10)
    for s in (-1, 1):
        fz = cz + 0.8
        b.quad('cloth', CORAL if s < 0 else TEAL,
               [(cx, depth / 2, fz), (cx, depth / 2, fz - 0.4), (cx + s * 0.6, depth / 2, fz - 0.2)])
    bulb_row(b, (cx - base_w / 2, -0.02, shaft_h + 0.05), (cx + base_w / 2, -0.02, shaft_h + 0.05), 0.5)
    bulb_row(b, (cx - base_w / 2, -0.02, 0.0), (cx - base_w / 2, -0.02, shaft_h), 0.42, tint=GOLD2)
    bulb_row(b, (cx + base_w / 2, -0.02, 0.0), (cx + base_w / 2, -0.02, shaft_h), 0.42, tint=GOLD2)
    bulb_row(b, (cx - dome_r * 0.9, -0.02, dome_z - 0.1), (cx + dome_r * 0.9, -0.02, dome_z - 0.1), 0.3, tint=CREAM)


def facade_wing(b, x0, x1):
    """An arcade: repeated arched bays with awnings, lit windows and poster boards between piers."""
    cx, w = (x0 + x1) / 2, abs(x1 - x0)
    wing_h, depth = 6.6, WING_DEPTH
    bay_w, pier_w = 2.5, 0.3
    n_bay = max(2, round(w / (bay_w + pier_w)))
    unit = w / n_bay
    pane_tints = [srgb(0xFFDFA0), srgb(0x335064)]
    awning_colors = [CORAL, TEAL]
    for i in range(n_bay):
        bx = x0 + unit * (i + 0.5)
        arched_window(b, bx, -0.1, 0.25, unit - pier_w - 0.2, 2.7, pane_tints[i % 2], i % 2 == 0)
        b.box('weave', awning_colors[i % 2], (bx, depth * 0.55, 2.98), (unit / 2 - 0.02, depth * 0.3, 0.045),
              rotate=(math.radians(-13), 0, 0), bevel=0.01, segments=1)
        for sj, sx in enumerate((-1, 1)):
            b.box('paint', [GOLD2, ROSE, CREAM][(i + sj) % 3], (bx + sx * (unit / 2 - pier_w / 2 - 0.1), -0.02, 1.1),
                  (0.16, 0.012, 0.26), bevel=0.006, segments=1)
    for i in range(n_bay + 1):
        px = x0 + unit * i
        b.box('plaster', FACADE_CREAM2 if i % 2 else FACADE_CREAM, (px, depth / 2, wing_h / 2), (pier_w / 2, depth / 2, wing_h / 2),
              bevel=0.015, segments=1)
    b.box('plaster', srgb(0xE8C79A), (cx, depth * 0.55, wing_h + 0.1), (w / 2, depth * 0.55, 0.1), bevel=0.012)
    n_flag = n_bay + 1
    for i in range(n_flag):
        px = x0 + unit * i
        colors = [CORAL, TEAL, GOLD2, ROSE]
        b.tube('steel', STEEL_D, [(px, 0.1, wing_h + 0.2), (px, 0.1, wing_h + 1.1)], 0.02, steps=6, caps=False)
        tint = colors[i % len(colors)]
        fz = wing_h + 1.1
        b.quad('cloth', tint, [(px, 0.1, fz), (px, 0.1, fz - 0.35), (px + 0.55, 0.1, fz - 0.18)])
    roundel(b, cx, -0.12, wing_h * 0.56, 0.95,
            CREAM, [icon_mermaid, icon_wave, icon_wheel][round(x0) % 3])
    bulb_row(b, (x0, -0.03, wing_h + 0.16), (x1, -0.03, wing_h + 0.16), 0.5)
    bulb_row(b, (x0, -0.03, 0.2), (x1, -0.03, 0.2), 0.5, tint=GOLD2)
    pile_n = max(2, round(w / 6.0))
    for i in range(pile_n):
        px = x0 + w * (i + 0.5) / pile_n
        b.tube('steel', STEEL_D, [(px, depth / 2, -3.6), (px, depth / 2, -0.1)], 0.16, steps=8, caps=True)


def build_pier_facade():
    """1920s fun-pier gateway: twin cupola towers, a shallow arched opening and a bulb-lit BOARDWALK marquee.

    The opening is never filled: the header's own lower boundary *is* the arch curve, so the
    archway is a true gap between the towers rather than a hole cut into a solid wall.
    """
    b = B('pier_facade')
    half_w = FACADE_W / 2
    arc = arch_arc(OPEN_W / 2, OPEN_SPRING, OPEN_RISE)
    apex_z = OPEN_SPRING + OPEN_RISE

    header_outline = ([(-HEADER_HALF_W, OPEN_SPRING)] + arc + [(HEADER_HALF_W, OPEN_SPRING),
                       (HEADER_HALF_W, HEADER_TOP), (-HEADER_HALF_W, HEADER_TOP)])
    b.slab('plaster', FACADE_CREAM, header_outline, HEADER_DEPTH, center=(0, HEADER_DEPTH / 2, 0), bevel=0.02)

    for s in (-1, 1):
        b.box('paint', BLACKISH, (s * OPEN_W / 2, HEADER_DEPTH * 0.3, OPEN_SPRING / 2), (0.05, HEADER_DEPTH * 0.3, OPEN_SPRING / 2),
              bevel=0.01, segments=1)
        bulb_row(b, (s * OPEN_W / 2, -0.02, 0.0), (s * OPEN_W / 2, -0.02, OPEN_SPRING), 0.5)
    for i in range(len(arc) - 1):
        p0, p1 = arc[i], arc[i + 1]
        bulb_row(b, (p0[0], -0.02, p0[1] + 0.1), (p1[0], -0.02, p1[1] + 0.1), 0.45)

    for cx in (-TOWER_CX, TOWER_CX):
        facade_tower(b, cx)
    facade_wing(b, -half_w + 0.1, -TOWER_CX - TOWER_HALF_W - 0.2)
    facade_wing(b, TOWER_CX + TOWER_HALF_W + 0.2, half_w - 0.1)

    sunburst(b, -0.02, apex_z + 0.15, HEADER_HALF_W - 0.5, n=15)
    bulb_row(b, (-OPEN_W / 2 - 0.3, -0.03, apex_z - 0.2), (OPEN_W / 2 + 0.3, -0.03, apex_z - 0.2), 0.3, tint=GOLD2)

    letters_h = 1.6
    sign_z = apex_z + 1.7
    sign_y = HEADER_DEPTH + 0.02
    b.box('paint', NAVY, (0.0, HEADER_DEPTH - 0.03, sign_z), (HEADER_HALF_W - 0.3, 0.05, letters_h * 0.72), bevel=0.02)
    add_text(b, 'BOARDWALK', letters_h, 0.1, 0.018, 'neon', srgb(0xFFE9C0),
             Matrix.Translation((0, -sign_y, sign_z)) @ Euler((math.radians(90), 0, 0)).to_matrix().to_4x4())
    bulb_row(b, (-HEADER_HALF_W + 0.5, -0.03, sign_z + letters_h * 0.6), (HEADER_HALF_W - 0.5, -0.03, sign_z + letters_h * 0.6), 0.5, tint=GOLD2)
    bulb_row(b, (-HEADER_HALF_W + 0.5, -0.03, sign_z - letters_h * 0.6), (HEADER_HALF_W - 0.5, -0.03, sign_z - letters_h * 0.6), 0.5, tint=CREAM)
    bulb_row(b, (-HEADER_HALF_W + 0.3, -0.03, OPEN_SPRING), (-HEADER_HALF_W + 0.3, -0.03, sign_z + letters_h * 0.7), 0.4, tint=CORAL)
    bulb_row(b, (HEADER_HALF_W - 0.3, -0.03, OPEN_SPRING), (HEADER_HALF_W - 0.3, -0.03, sign_z + letters_h * 0.7), 0.4, tint=CORAL)

    star_z = sign_z + letters_h * 0.8
    star_r = 0.8
    pts = []
    for i in range(10):
        r = star_r if i % 2 == 0 else star_r * 0.42
        a = math.pi / 2 + i * math.pi / 5
        pts.append((r * math.cos(a), r * math.sin(a)))
    b.slab('gloss', GOLD2, pts, 0.16, center=(0, -0.04, star_z), rotate=(math.radians(90), 0, 0), bevel=0.02)
    bulb_row(b, (-star_r - 0.1, -0.05, star_z), (star_r + 0.1, -0.05, star_z), 0.3, tint=WHITE_NEON)

    for s in (-1, 1):
        fz = HEADER_TOP + 0.4
        px = s * HEADER_HALF_W * 0.85
        b.tube('steel', STEEL_D, [(px, 0.1, HEADER_TOP - 0.2), (px, 0.1, fz)], 0.025, steps=6, caps=False)
        b.quad('cloth', CORAL if s < 0 else TEAL, [(px, 0.1, fz), (px, 0.1, fz - 0.45), (px + s * 0.7, 0.1, fz - 0.22)])

    obj = b.finish()
    return obj, (FACADE_W, TOWER_DEPTH, 16.0)


# ------------------------------------------------------------------ pipeline

BUILDERS = [
    ('pier_stack', build_pier_stack),
    ('pier_stack_piece_a', lambda: build_pier_stack_piece('pier_stack_piece_a', 'crate')),
    ('pier_stack_piece_b', lambda: build_pier_stack_piece('pier_stack_piece_b', 'ball')),
    ('pier_stack_piece_c', lambda: build_pier_stack_piece('pier_stack_piece_c', 'bucket')),
    ('pier_crawl', build_pier_crawl),
    ('pier_crawl_front', build_pier_crawl_front),
    ('pier_pad_rim', build_pier_pad_rim),
    ('pier_pad_skin', build_pier_pad_skin),
    ('pier_board', build_pier_board),
    ('pier_board_end', build_pier_board_end),
    ('pier_mover', build_pier_mover),
    ('pier_facade', build_pier_facade),
]

ONLY = None
if '--' in sys.argv:
    args = sys.argv[sys.argv.index('--') + 1:]
    MODE = args[0] if args else 'build'
    if len(args) > 1:
        ONLY = set(args[1:])


def main():
    import bpy as _bpy
    _bpy.ops.wm.read_factory_settings(use_empty=True)
    objects = []
    children = {}
    sizes = {}
    for name, fn in BUILDERS:
        if ONLY and name not in ONLY:
            continue
        result = fn()
        obj, size = result[0], result[1]
        kids = result[2] if len(result) > 2 else []
        objects.append(obj)
        children[obj.name] = kids
        sizes[name] = size
        print(f'BUILT {name} size={tuple(round(s, 3) for s in size)}', file=sys.stderr)

    for obj in objects:
        fam = [obj, *children.get(obj.name, [])]
        print(f'TRIS {obj.name} {sum(triangles(fam).values())}', file=sys.stderr)

    def target_z(size):
        return size[2] * 0.4

    if MODE in ('preview', 'contact'):
        cursor = 0.0
        slots = {}
        for obj in objects:
            size = sizes[obj.name]
            cursor += max(size) * 0.6 + 6.0
            obj.location.x = cursor
            slots[obj.name] = cursor
            cursor += max(size) * 0.6 + 6.0

    if MODE == 'preview':
        studio()
        for obj in objects:
            size = sizes[obj.name]
            dist = max(4.0, max(size) * 2.3)
            render(str(RENDER / f'{obj.name}_prev.png'), (slots[obj.name], 0, target_z(size)), dist,
                   azimuth=-30, elevation=14, ground=(0.32, 0.26, 0.22))
        return

    if MODE == 'contact':
        for dusk, tag in ((False, 'sunset'), (True, 'dusk')):
            for o in list(bpy.data.objects):
                if o.type == 'LIGHT':
                    bpy.data.objects.remove(o)
            for world in list(bpy.data.worlds):
                bpy.data.worlds.remove(world)
            for light in list(bpy.data.lights):
                bpy.data.lights.remove(light)
            studio(dusk=dusk)
            out = RENDER / tag
            out.mkdir(parents=True, exist_ok=True)
            for obj in objects:
                size = sizes[obj.name]
                tz = target_z(size)
                game_dist = max(7.0, max(size) * 1.5)
                render(str(out / f'{obj.name}_game.png'), (slots[obj.name], 0, tz), game_dist,
                       azimuth=-35, elevation=10, lens=35, size=(640, 480), ground=(0.32, 0.26, 0.22))
                close_dist = max(1.6, min(size[0], size[2]) * 2.2)
                render(str(out / f'{obj.name}_close.png'), (slots[obj.name], 0, tz), close_dist,
                       azimuth=-25, elevation=16, lens=55, size=(640, 480), ground=(0.32, 0.26, 0.22))
        return

    for obj in objects:
        fam = [obj, *children.get(obj.name, [])]
        for other in objects:
            other_fam = [other, *children.get(other.name, [])]
            for item in other_fam:
                item.hide_render = other is not obj
        bake_occlusion(fam, floor=True)
    for obj in objects:
        obj.hide_render = False
        for kid in children.get(obj.name, []):
            kid.hide_render = False
    export(OUT, objects)


main()
