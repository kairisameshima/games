import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

import bpy
from mathutils import Matrix, Vector

import aquarium_leaf
import aquarium_signs
from kit import ASSETS, Build, bake_occlusion, export, render, srgb, studio, triangles

PREVIEW = Path('/tmp/rr-art/aquarium')
OUT = ASSETS / 'aquarium.glb'
TAU = 2 * math.pi

# --------------------------------------------------------------------- palette --
STEEL = srgb(0x9FB2BE)
STEEL_DARK = srgb(0x3A4650)
STEEL_DARKER = srgb(0x1E262C)
GLOW_TEAL = srgb(0x6BFBEF)
GLOW_MAGENTA = srgb(0xFF6AC0)
ROCK = srgb(0x8B8A78)
ROCK_DARK = srgb(0x55564C)
WRECK_WOOD = srgb(0x4B382A)
WRECK_WOOD_DARK = srgb(0x2A1F16)
RUST = srgb(0xC1552E)
RUST_DARK = srgb(0x7A3620)
BONE = srgb(0xE9E2D0)
WHITE = srgb(0xFFFFFF)

CORAL_MAGENTA = srgb(0xE23D9C)
CORAL_YELLOW = srgb(0xFFD23F)
CORAL_TEAL = srgb(0x22C2AE)

PLUSH_COLORS = [srgb(0xFF9A5A), srgb(0x5AAAFF), srgb(0xFFD23C), srgb(0xAA78E6), srgb(0x5AD2A0)]


def tint_var(color, spread=0.05, seed=None):
    rng = random.Random(seed)
    return tuple(max(0.0, min(1.0, c + rng.uniform(-spread, spread))) for c in color)


def rect_panel(b: Build, finish: str, tint, p_bl: Vector, u_vec: Vector, v_vec: Vector, w: float, h: float,
               uv_name: str | None = None, atlas=aquarium_signs) -> None:
    """Flat rectangle: bl corner + right axis (u) + up axis (v). Visible-face normal = u x v."""
    bl = Vector(p_bl)
    br = bl + Vector(u_vec) * w
    tr = br + Vector(v_vec) * h
    tl = bl + Vector(v_vec) * h
    uv = None
    if uv_name:
        u0, v0, u1, v1 = atlas.uv(uv_name) if atlas is aquarium_signs else atlas.uv_rect(uv_name)
        uv = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    b.quad(finish, tint, [bl, br, tr, tl], uv)


def ring(center: Vector, radius: float, segments: int, normal_z: float = 1.0) -> list:
    return [center + Vector((math.cos(a) * radius, math.sin(a) * radius, 0)) * (1 if normal_z > 0 else 1)
            for a in (TAU * i / segments for i in range(segments))]


def disc(b: Build, finish: str, tint, center: Vector, radius: float, segments: int = 20, up: bool = True) -> None:
    """A filled flat polygon in the XY plane, facing +Z (up) or -Z (down)."""
    pts = ring(Vector(center), radius, segments)
    if not up:
        pts = list(reversed(pts))
    b.quad(finish, tint, pts)


def leaf_blade(b: Build, uv_name: str, tint, base: Vector, dirv: Vector, up: Vector, length: float,
               width: float, bend: Vector, segments: int = 4) -> None:
    """A stacked quad strip mapped onto an `aquarium_leaf` card, bending by `bend` along its length."""
    u0, v0, u1, v1 = aquarium_leaf.uv_rect(uv_name)
    side = dirv.cross(up)
    side = side.normalized() if side.length > 1e-6 else Vector((1, 0, 0))
    rows = []
    for i in range(segments + 1):
        t = i / segments
        c = base + up * (length * t) + bend * (t * t) + dirv * 0
        w = width * (1 - 0.7 * t)
        rows.append((c - side * w / 2, c + side * w / 2, v0 + (v1 - v0) * t))
    for i in range(segments):
        a0, b0, va = rows[i]
        a1, b1, vb = rows[i + 1]
        b.quad('aquarium_leaf', tint, [a0, b0, b1, a1], uv=[(u0, va), (u1, va), (u1, vb), (u0, vb)])


def wavy_rings(length: float, amp: float, waves: float, depth: float, thickness: float, z: float, steps: int = 28) -> list:
    """Rings for a loft: a flat rectangular cross-section swept along a gentle sine path in X/Y."""
    rings_out = []
    for i in range(steps + 1):
        t = i / steps
        x = -length / 2 + length * t
        y = amp * math.sin(waves * TAU * t)
        slope = amp * waves * TAU * math.cos(waves * TAU * t) * (TAU / length)
        ang = math.atan2(slope, 1.0)
        rx, ry = -math.sin(ang), math.cos(ang)
        p0 = Vector((x + rx * depth / 2, y + ry * depth / 2, z - thickness / 2))
        p1 = Vector((x - rx * depth / 2, y - ry * depth / 2, z - thickness / 2))
        p2 = Vector((x - rx * depth / 2, y - ry * depth / 2, z + thickness / 2))
        p3 = Vector((x + rx * depth / 2, y + ry * depth / 2, z + thickness / 2))
        rings_out.append([p0, p1, p2, p3])
    return rings_out


# ============================================================== structural --

def rib_arch(name: str = 'rib_arch') -> bpy.types.Object:
    """One steel rib of the vault, from the near footing beside the track to the gallery's back wall:
    a slim double profile in brushed steel with a continuous cyan light on the inner edge, joined to its
    neighbours (7 m away) by three longitudinal beams that meet theirs halfway."""
    build = Build(name)
    gallery_floor = -0.48  # matches the shared FLOOR constant (src/scenery.ts)
    half_span = 3.5  # half of RIB_SPACING, so beam stubs from neighbours meet in the middle
    steps = 40
    profile = []
    arch_pts = [
        (-4.75, -0.65), (-4.75, 1.5), (-4.05, 3.55), (-2.55, 5.6), (-0.75, 7.15),
        (1.3, 8.15), (3.5, 8.6), (5.7, 8.5), (7.6, 7.75), (9.15, 6.3), (10.2, 4.3), (10.75, 2.0), (10.85, gallery_floor),
    ]
    total = sum(math.hypot(arch_pts[i + 1][0] - arch_pts[i][0], arch_pts[i + 1][1] - arch_pts[i][1]) for i in range(len(arch_pts) - 1))
    profile.append(arch_pts[0])
    for i in range(len(arch_pts) - 1):
        x0, z0 = arch_pts[i]
        x1, z1 = arch_pts[i + 1]
        seg = math.hypot(x1 - x0, z1 - z0)
        n = max(1, round(steps * seg / total))
        for k in range(1, n + 1):
            t = k / n
            profile.append((x0 + (x1 - x0) * t, z0 + (z1 - z0) * t))
    for sign, off in ((-1, -0.055), (1, 0.055)):
        path = [Vector((x, off, z)) for x, z in profile]
        build.tube('steel', STEEL, path, radius=0.045, steps=8, caps=True)
    # Cross-ties between the two rails, every few points.
    for i in range(0, len(profile), 6):
        x, z = profile[i]
        build.box('steel', STEEL_DARK, (x, 0, z), (0.02, 0.15, 0.03), bevel=0.006)
    light_path = [Vector((x, -0.12, z)) for x, z in profile]
    build.tube('lamp', GLOW_TEAL, light_path, radius=0.026, steps=6, caps=True)
    for x, z in (profile[0], profile[-1]):
        build.box('steel', STEEL_DARKER, (x, 0, z - 0.1), (0.5, 0.5, 0.22), bevel=0.02)
    # Three longitudinal beams, one near each foot and one at the apex, reaching halfway to the next rib.
    for frac in (0.06, 0.5, 0.94):
        idx = min(len(profile) - 1, int(frac * (len(profile) - 1)))
        x, z = profile[idx]
        for sign in (-1, 1):
            build.tube('steel', STEEL_DARK, [(x, 0, z), (x, sign * half_span, z)], radius=0.035, steps=8, caps=True)
    return build.finish()


def lamp_jelly(name: str = 'lamp_jelly') -> bpy.types.Object:
    """Street light replacement: a glowing jellyfish on a slim stem, at the shared LAMP positions."""
    build = Build(name)
    h = 3.3
    bell_h = h - 0.1  # where the pole meets the bell, so the two profiles share a radius and a height
    build.lathe('metal', STEEL_DARK, [(0.055, 0), (0.065, 0.05), (0.045, h * 0.78), (0.03, bell_h)], steps=14)
    build.lathe('lamp', GLOW_TEAL, [(0.03, bell_h), (0.1, bell_h + 0.08), (0.24, bell_h + 0.14),
                                     (0.36, bell_h + 0.26), (0.32, bell_h + 0.36), (0.12, bell_h + 0.4), (0.0, bell_h + 0.37)], steps=22)
    build.lathe('lamp', srgb(0xBFFFF5), [(0.0, bell_h + 0.39), (0.08, bell_h + 0.4)], steps=16)
    rng = random.Random(5)
    for i in range(9):
        a = TAU * i / 9 + rng.uniform(-0.15, 0.15)
        r = 0.27 * rng.uniform(0.85, 1.05)
        base = Vector((math.cos(a) * r, math.sin(a) * r, bell_h - 0.01))
        length = rng.uniform(0.35, 0.68)
        mid = base + Vector((math.cos(a) * 0.05, math.sin(a) * 0.05, -length * 0.55))
        tip = base + Vector((0, 0, -length))
        tint = GLOW_MAGENTA if i % 3 == 0 else GLOW_TEAL
        build.tube('lamp', tint, [base, mid, tip], radius=lambda t: 0.02 * (1 - 0.75 * t), steps=5, caps=True)
    return build.finish()


# ================================================================= gallery --

def gallery_bench(name: str = 'gallery_bench') -> bpy.types.Object:
    build = Build(name)
    length, depth, thickness, z = 2.1, 0.5, 0.08, 0.46
    rings_out = wavy_rings(length, 0.09, 0.8, depth, thickness, z, steps=22)
    build.loft('paint', srgb(0xE7F4F3), rings_out, closed=True)
    for sign in (-1, 1):
        x = sign * (length / 2 - 0.1)
        build.box('steel', STEEL_DARK, (x, 0, z * 0.46), (0.07, depth - 0.08, z * 0.9), bevel=0.012)
    return build.finish()


def info_pillar(name: str = 'info_pillar') -> bpy.types.Object:
    build = Build(name)
    h = 1.7
    build.lathe('metal', STEEL_DARK, [(0.22, 0), (0.23, 0.04), (0.16, 0.07), (0.16, h - 0.08), (0.2, h - 0.02), (0.2, h)], steps=18)
    build.box('metal', STEEL_DARKER, (0, -0.175, 0.735), (0.33, 0.02, 0.5), bevel=0.01)
    build.box('neon', GLOW_TEAL, (0, -0.174, 0.5), (0.33, 0.006, 0.47), bevel=0.004)
    rect_panel(build, 'aquarium_signs', WHITE, Vector((-0.145, -0.165, 0.5)), Vector((1, 0, 0)), Vector((0, 0, 1)), 0.29, 0.44, uv_name='pillar_screen')
    rect_panel(build, 'aquarium_signs', WHITE, Vector((-0.095, -0.19, 1.08)), Vector((1, 0, 0)), Vector((0, 0, 1)), 0.19, 0.11, uv_name='floor_icons')
    build.lathe('lamp', GLOW_TEAL, [(0.205, h + 0.002), (0.205, h + 0.01)], steps=18)
    build.lathe('lamp', GLOW_TEAL, [(0.205, -0.01), (0.205, 0.0)], steps=18)
    return build.finish()


def touch_pool(name: str = 'touch_pool') -> bpy.types.Object:
    build = Build(name)
    r, h = 1.2, 0.52
    build.lathe('plaster', srgb(0xB9D4D6), [(r * 0.86, 0), (r, 0.06), (r, h - 0.08), (r * 0.94, h), (r * 0.78, h)], steps=28)
    disc(build, 'gloss', srgb(0x0C3A52), Vector((0, 0, h - 0.045)), r * 0.76, segments=28)
    rect_panel(build, 'aquarium_signs', WHITE, Vector((-0.4, -(r + 0.01), h - 0.3)), Vector((1, 0, 0)), Vector((0, 0, 1)), 0.8, 0.3, uv_name='touch_pool_sign')
    return build.finish()


def cylinder_tank(name: str = 'cylinder_tank') -> bpy.types.Object:
    """Floor-to-ceiling tank: brass head and feet, turquoise glow inside, a little coral at the base.
    Rising bubbles are animated in the shader (src/aquarium.ts), not modelled here."""
    build = Build(name)
    r, h = 0.85, 4.1
    brass = srgb(0xC9A227)
    build.lathe('metal', brass, [(r * 0.96, 0), (r + 0.05, 0.06), (r + 0.05, 0.16), (r * 0.96, 0.2)], steps=28)
    build.lathe('metal', brass, [(r * 0.96, h - 0.2), (r + 0.05, h - 0.16), (r + 0.05, h - 0.06), (r * 0.96, h)], steps=28)
    for i in range(4):
        a = TAU * i / 4 + math.pi / 4
        build.tube('metal', tint_var(brass, 0.03, i), [(math.cos(a) * r * 0.75, math.sin(a) * r * 0.75, 0), (math.cos(a) * r * 0.95, math.sin(a) * r * 0.95, -0.18)],
                   radius=0.03, steps=8, caps=True)
    build.lathe('lamp', srgb(0x8CF5EA), [(r * 0.2, 0.05), (r * 0.9, 0.08)], steps=20)
    rng = random.Random(9)
    corals: list = [('table', CORAL_TEAL), ('branch', CORAL_MAGENTA), ('fan', CORAL_YELLOW)]
    for i, (kind, tint) in enumerate(corals):
        a = TAU * i / len(corals) + 0.6
        pos = Vector((math.cos(a) * r * 0.45, math.sin(a) * r * 0.45, 0.1))
        prev = build.frame
        build.frame = prev @ Matrix.Translation(pos) @ Matrix.Scale(0.88, 4)
        if kind == 'table':
            _draw_coral_table(build, tint, 500 + i, r=0.26)
        elif kind == 'branch':
            _branch(build, 'paint', tint, Vector((0, 0, 0)), Vector((0, 0, 1)), 0.05, 0.3, 2, rng)
        else:
            _draw_coral_fan(build, tint, 500 + i, h=0.36)
        build.frame = prev
    return build.finish()


def penguin_window(name: str = 'penguin_window') -> bpy.types.Object:
    build = Build(name)
    w, h = 2.6, 1.9
    build.box('steel', STEEL_DARK, (0, 0.1, h / 2), (w + 0.3, 0.3, h + 0.3), bevel=0.02)
    build.box('gloss', srgb(0x0A2E46), (0, -0.02, h / 2), (w, 0.08, h), bevel=0.006)
    # An icy ledge in front, low and irregular.
    rng = random.Random(3)
    outline = [(-w / 2 - 0.1, 0)]
    for i in range(1, 9):
        outline.append((-w / 2 - 0.1 + i * (w + 0.2) / 8, rng.uniform(0.08, 0.3)))
    outline += [(w / 2 + 0.1, 0), (w / 2 + 0.1, -0.5), (-w / 2 - 0.1, -0.5)]
    build.slab('plaster', srgb(0xE4F3F4), outline, depth=0.8, center=(0, 0.55, 0), rotate=(math.pi / 2, 0, 0))
    rect_panel(build, 'aquarium_signs', WHITE, Vector((-0.4, 0.11, h + 0.18)), Vector((1, 0, 0)), Vector((0, 0, 1)), 0.8, 0.26, uv_name='penguin_sign')
    return build.finish()


def souvenir_cart(name: str = 'souvenir_cart') -> bpy.types.Object:
    build = Build(name)
    w, d, h = 1.5, 0.8, 1.05
    build.box('paint', srgb(0xEDE6D4), (0, 0, h * 0.42), (w, d, h * 0.8), bevel=0.02)
    build.box('timber', srgb(0xB98A5E), (0, 0, h * 0.84), (w + 0.1, d + 0.1, 0.06), bevel=0.012)
    for sign in (-1, 1):
        for along in (-0.35, 0.35):
            build.box('steel', STEEL_DARKER, (along, sign * (d / 2 - 0.03), h * 0.42), (0.04, 0.04, h * 0.78), bevel=0.006)
    rect_panel(build, 'aquarium_signs', WHITE, Vector((-w / 2 + 0.08, -d / 2 - 0.006, 0.22)), Vector((1, 0, 0)), Vector((0, 0, 1)), w - 0.16, h * 0.48, uv_name='cart_logo')
    canopy = [(-w / 2 - 0.2, 0), (w / 2 + 0.2, 0), (w / 2 + 0.05, 0.22), (-w / 2 - 0.05, 0.22)]
    build.slab('cloth', srgb(0x3FA7C9), canopy, depth=d + 0.3, center=(0, 0, h * 0.92), rotate=(math.pi / 2, 0, 0))
    for sign in (-1, 1):
        build.tube('steel', STEEL_DARK, [(sign * (w / 2 - 0.1), -d / 2 + 0.05, h * 0.86), (sign * (w / 2 - 0.1), -d / 2 + 0.05, h * 1.1)], radius=0.018, steps=6, caps=True)
    rng = random.Random(14)
    for i, color in enumerate(PLUSH_COLORS):
        cx = -w / 2 + 0.22 + i * (w - 0.44) / (len(PLUSH_COLORS) - 1)
        cy = rng.uniform(-0.1, 0.15)
        cz = h * 0.82 + 0.1
        s = rng.uniform(0.09, 0.12)
        build.lathe('cloth', color, [(0, 0), (s, s * 0.6), (s * 0.95, s * 1.5), (s * 0.4, s * 1.9), (0, s * 1.9)], center=(cx, cy, cz), steps=12)
        build.lathe('cloth', color, [(s * 0.55, 0), (s * 0.58, s * 0.3)], center=(cx, cy, cz + s * 2.0), steps=10)
    return build.finish()


def low_wall_rail(name: str = 'low_wall_rail') -> bpy.types.Object:
    """A low wall along the outer glass with a brass handrail, -Y faces the track."""
    build = Build(name)
    w, h, d = 2.0, 0.42, 0.16
    build.box('plaster', srgb(0x16222A), (0, 0, h / 2), (w, d, h), bevel=0.02)
    brass = srgb(0xC9A227)
    build.tube('metal', brass, [(-w / 2, 0, h + 0.03), (w / 2, 0, h + 0.03)], radius=0.022, steps=10, caps=True)
    for x in (-w / 2 + 0.06, w / 2 - 0.06):
        build.tube('metal', brass, [(x, 0, h * 0.25), (x, 0, h + 0.03)], radius=0.018, steps=8, caps=True)
    return build.finish()


def rope_post(name: str = 'rope_post') -> bpy.types.Object:
    """A brass post with a sagging rope reaching halfway to the next post, along the track edge."""
    build = Build(name)
    h = 0.78
    brass = srgb(0xC9A227)
    build.lathe('metal', brass, [(0.026, 0), (0.03, h * 0.88), (0.05, h * 0.9), (0.055, h * 0.98), (0.03, h)], steps=16)
    half = 2.0
    for sign in (-1, 1):
        pts = [Vector((sign * half * i / 8, 0, h * 0.9 - 0.16 * 4 * (i / 8) * (1 - i / 8))) for i in range(9)]
        build.tube('cloth', srgb(0xD8C9A3), pts, radius=0.013, steps=6, caps=True)
    return build.finish()


def planter_gallery(name: str = 'planter_gallery', seed: int = 410) -> bpy.types.Object:
    """A low planter box with tufts of sea grass, for the gallery floor."""
    build = Build(name)
    build.box('plaster', srgb(0x26343C), (0, 0, 0.17), (0.6, 0.38, 0.34), bevel=0.02)
    rng = random.Random(seed)
    for i in range(5):
        x, y = rng.uniform(-0.2, 0.2), rng.uniform(-0.11, 0.11)
        a = rng.uniform(0, TAU)
        uv_name = 'grass_a' if i % 2 == 0 else 'grass_b'
        bend = Vector((math.cos(a) * 0.14, math.sin(a) * 0.14, 0))
        leaf_blade(build, uv_name, tint_var(srgb(0x5FAE63), 0.06, seed + i), Vector((x, y, 0.34)), Vector((math.cos(a), math.sin(a), 0)) * 0.1,
                   Vector((0, 0, 1)), rng.uniform(0.28, 0.46), 0.1, bend, segments=3)
    return build.finish()


def banner_panel(name: str, uv_name: str) -> bpy.types.Object:
    """A cloth banner hanging from a brass rod, -Y faces the track."""
    build = Build(name)
    w, h = 0.9, 1.3
    rect_panel(build, 'aquarium_signs', WHITE, Vector((-w / 2, -0.015, -h)), Vector((1, 0, 0)), Vector((0, 0, 1)), w, h, uv_name=uv_name)
    build.tube('metal', srgb(0xC9A227), [(-w / 2 - 0.08, 0, 0), (w / 2 + 0.08, 0, 0)], radius=0.022, steps=8, caps=True)
    for x in (-w / 2 + 0.06, w / 2 - 0.06):
        build.tube('rubber', srgb(0x1C1A26), [(x, -0.015, 0), (x, -0.015, -0.05)], radius=0.01, steps=4, caps=True)
    return build.finish()


# ==================================================================== reef --

def _branch(build: Build, finish: str, tint, origin: Vector, dirv: Vector, radius: float, length: float, depth: int, rng: random.Random) -> None:
    tip = origin + dirv * length
    build.tube(finish, tint, [origin, origin + dirv * length * 0.5, tip], radius=lambda t: radius * (1 - 0.65 * t), steps=5, caps=(depth == 0))
    if depth <= 0:
        return
    for _ in range(rng.randint(2, 3)):
        spread = Vector((rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(0.3, 1))).normalized()
        child_dir = (dirv * 0.6 + spread * 0.8).normalized()
        _branch(build, finish, tint, origin + dirv * length * rng.uniform(0.45, 0.85), child_dir, radius * 0.68, length * rng.uniform(0.55, 0.75), depth - 1, rng)


def _draw_coral_table(build: Build, tint, seed: int, r: float = 0.32, h: float = 0.18) -> None:
    rng = random.Random(seed)
    build.lathe('paint', tint, [(0.015, 0), (0.03, h * 0.5), (r * 0.85, h * 0.9)], steps=10)
    segments = 22
    rim = []
    for i in range(segments):
        a = TAU * i / segments
        rr = r * (1 + 0.1 * math.sin(a * 5 + rng.uniform(0, 1)))
        rim.append(Vector((math.cos(a) * rr, math.sin(a) * rr, h * 0.9 + rng.uniform(-0.01, 0.02))))
    inner = [Vector((p.x * 0.82, p.y * 0.82, p.z - 0.015)) for p in rim]
    build.loft('paint', tint, [inner, rim], caps=False)
    disc(build, 'paint', tint_var(tint, 0.06, seed), Vector((0, 0, h * 0.85)), r * 0.8, segments=segments)


def _draw_coral_fan(build: Build, tint, seed: int, h: float = 0.42) -> None:
    rng = random.Random(seed)
    build.tube('skin', tint_var(tint, 0.03, seed), [(0, 0, 0), (0, 0.01, h * 0.15)], radius=0.02, steps=5, caps=True)
    n = 8
    for i in range(n):
        t = i / (n - 1)
        a = -1.1 + 2.2 * t
        length = h * (0.55 + 0.45 * math.sin(t * math.pi)) * rng.uniform(0.9, 1.05)
        tip = Vector((math.sin(a) * length, 0.015, h * 0.15 + math.cos(a) * length))
        mid = tip * 0.55 + Vector((0, 0.01, h * 0.1))
        build.tube('skin', tint_var(tint, 0.04, seed + i), [Vector((0, 0, h * 0.1)), mid, tip], radius=lambda t: 0.018 * (1 - 0.6 * t), steps=3, caps=True)


def rock_arch(name: str = 'rock_arch') -> bpy.types.Object:
    build = Build(name)
    rng = random.Random(12)
    span, rise, thickness = 2.6, 2.0, 0.5
    steps = 16
    path = []
    for i in range(steps + 1):
        t = i / steps
        x = -span / 2 + span * t
        z = rise * math.sin(math.pi * t) ** 0.7
        path.append(Vector((x, 0, z)))
    build.tube('sand', ROCK, path, radius=lambda t: thickness * (0.5 + 0.5 * math.sin(t * math.pi)) + 0.12, steps=9, caps=True)
    for _ in range(6):
        x = rng.uniform(-span / 2 - 0.3, span / 2 + 0.3)
        y = rng.uniform(-0.3, 0.3)
        s = rng.uniform(0.1, 0.24)
        build.box('sand', tint_var(ROCK_DARK, 0.05), (x, y, s * 0.4), (s * rng.uniform(0.8, 1.4), s, s * 0.8), bevel=0.02, rotate=(0, 0, rng.uniform(0, TAU)))
    return build.finish()


def starfish(name: str = 'starfish', tint=None, seed: int = 200) -> bpy.types.Object:
    build = Build(name)
    tint = tint or srgb(0xFF8A4D)
    arms = 5
    pts = []
    for i in range(arms * 2):
        a = TAU * i / (arms * 2)
        r = 0.15 if i % 2 == 0 else 0.055
        pts.append(Vector((math.cos(a) * r, math.sin(a) * r, 0.012)))
    build.quad('skin', tint, pts)
    build.lathe('skin', tint_var(tint, 0.05, seed), [(0.03, 0), (0.04, 0.02), (0.0, 0.032)], steps=10)
    return build.finish()


# Five reef gardens, shoulder to shoulder along the glass, each its own colour family: strong, clean
# hues (HSV saturation 0.75-0.95, value 0.8-1.0). A quarter of the corals glow after dark.


# =============================================================== set pieces --

def shipwreck(name: str = 'shipwreck') -> bpy.types.Object:
    build = Build(name)
    rng = random.Random(1)
    length, beam, depth = 7.5, 2.1, 1.6
    steps = 18
    rings_out = []
    for i in range(steps + 1):
        t = i / steps
        w = beam * math.sin(math.pi * min(1.0, 0.08 + 0.9 * t)) ** 0.6
        h = depth * (0.3 + 0.7 * math.sin(math.pi * t))
        x = -length / 2 + length * t
        rings_out.append([Vector((x, -w / 2, 0)), Vector((x, -w / 2, h)), Vector((x, w / 2, h)), Vector((x, w / 2, 0))])
    build.loft('bark', WRECK_WOOD_DARK, rings_out, closed=True, caps=True)
    for i in range(10):
        x = -length / 2 + 0.3 + i * (length - 0.6) / 9
        build.tube('bark', tint_var(WRECK_WOOD, 0.05, i), [Vector((x, -beam * 0.4, 0.3)), Vector((x, 0, depth * 0.95)), Vector((x, beam * 0.4, 0.3))],
                   radius=0.05, steps=6, caps=True)
    mast = Vector((length * 0.1, 0, depth * 0.9))
    build.tube('bark', WRECK_WOOD, [mast, mast + Vector((length * 0.35, 0.1, -depth * 0.3)), mast + Vector((length * 0.55, 0.15, -depth * 0.55))],
               radius=lambda t: 0.1 * (1 - 0.6 * t), steps=8, caps=True)
    for _ in range(14):
        x = rng.uniform(-length / 2, length / 2)
        y = rng.uniform(-beam * 0.45, beam * 0.45)
        s = rng.uniform(0.04, 0.09)
        build.lathe('rubber', srgb(0x8A6A4A), [(s * 0.3, 0), (s, s * 0.6), (s * 0.5, s)], center=(x, y, depth * 0.1), steps=8)
    return build.finish()


def ruin_gate(name: str = 'ruin_gate') -> bpy.types.Object:
    build = Build(name)
    rng = random.Random(2)
    width, height, post = 2.6, 3.4, 0.46
    for side in (-1, 1):
        x = side * (width / 2 - post / 2)
        build.box('sand', ROCK, (x, 0, height / 2), (post, post, height), bevel=0.02, rotate=(0, 0, rng.uniform(-0.03, 0.03)))
        for row in range(5):
            build.box('sand', tint_var(ROCK_DARK, 0.04, row + side), (x, post / 2 + 0.01, 0.3 + row * (height - 0.6) / 4),
                      (post * 0.9, 0.02, 0.1), bevel=0.004)
    build.box('sand', ROCK, (0, 0, height - post / 2), (width + post, post, post), bevel=0.02)
    for _ in range(5):
        x = rng.uniform(-width / 2 - 0.6, width / 2 + 0.6)
        y = rng.uniform(0.2, 0.7)
        s = rng.uniform(0.18, 0.32)
        build.box('sand', tint_var(ROCK_DARK, 0.05), (x, y, s * 0.4), (s * 1.3, s, s * 0.8), bevel=0.02, rotate=(0, 0, rng.uniform(0, TAU)))
    _branch(build, 'paint', CORAL_TEAL, Vector((width / 2, 0, height * 0.7)), Vector((0.3, 0.2, 1)).normalized(), 0.025, 0.14, 1, rng)
    return build.finish()


def sub_pod(name: str = 'sub_pod') -> bpy.types.Object:
    build = Build(name)
    length, radius = 3.2, 0.62
    profile = [(0.05, -length / 2), (radius * 0.8, -length / 2 + 0.4), (radius, -length * 0.1),
               (radius * 0.98, length * 0.2), (radius * 0.55, length / 2 - 0.3), (0.05, length / 2)]
    build.lathe('metal', RUST, [(r, z) for r, z in profile], steps=20, axis='Y')
    for i, z in enumerate((-0.6, 0.0, 0.6)):
        build.lathe('gloss', srgb(0x14406A), [(radius * 0.4, 0), (radius * 0.4, 0.02)], center=(0, z, radius * 0.75), steps=14, axis='Y')
        build.lathe('lamp', srgb(0xFFE3A0), [(radius * 0.42, -0.01), (radius * 0.42, 0.01)], center=(0, z, radius * 0.75), steps=14, axis='Y')
    build.box('steel', RUST_DARK, (0, length * 0.32, radius * 0.95), (0.28, 0.5, 0.22), bevel=0.02)
    for sign in (-1, 1):
        build.tube('metal', RUST_DARK, [(0, length / 2 - 0.1, 0), (0, length / 2 + 0.4, sign * radius * 0.6)], radius=0.05, steps=6, caps=True)
    for sign in (-1, 1):
        build.box('steel', STEEL_DARKER, (sign * radius * 0.5, -length / 2 - 0.1, -radius * 0.7), (0.1, 0.5, 0.35), bevel=0.02)
    return build.finish()


def clam_giant(name: str = 'clam_giant') -> bpy.types.Object:
    build = Build(name)
    w, depth, open_angle = 0.95, 0.65, 0.55

    def shell_half(sign: float) -> None:
        steps = 10
        rings_out = []
        for i in range(steps + 1):
            t = i / steps
            x = -w / 2 + w * t
            scale = math.sin(math.pi * min(1.0, 0.05 + 0.92 * t)) ** 0.5
            d = depth * scale
            z = 0.1 * math.sin(math.pi * t)
            fold = [Vector((x, d * math.cos(a), z + d * math.sin(a) * sign)) for a in (0, 0.5, 1.0, 1.5, 2.0, 2.5, math.pi)]
            rings_out.append(fold)
        tilt = Matrix.Rotation(sign * open_angle, 4, 'X')
        rings_out = [[tilt @ p for p in row] for row in rings_out]
        build.loft('skin', tint_var(srgb(0xCFE6D8), 0.03), rings_out, caps=True)

    shell_half(1)
    shell_half(-1)
    disc(build, 'skin', srgb(0x7A5FBE), Vector((0, depth * 0.3, 0)), depth * 0.3, segments=16)
    return build.finish()


# ======================================================================= facade --

def porthole(b: Build, x: float, z: float, radius: float, kind: int) -> None:
    """A round window with light behind it, and the shadow of a fish that swims past."""
    b.lathe('lamp', tuple(v * 0.16 for v in GLOW_TEAL), [(0, 0), (radius, 0)], center=(x, -0.02, z), steps=26, axis='Y')
    rim = [Vector((x + math.cos(TAU * i / 26) * radius * 1.06, -0.05, z + math.sin(TAU * i / 26) * radius * 1.06)) for i in range(27)]
    b.tube('metal', srgb(0xC9A227), rim, radius=0.10, steps=8, caps=False)
    way, size = (1 if kind % 2 else -1), radius * 0.55
    body = [(math.cos(TAU * i / 14) * size, math.sin(TAU * i / 14) * size * 0.46) for i in range(14)]
    tail = [(-size * 0.8, 0.0), (-size * 1.45, size * 0.42), (-size * 1.45, -size * 0.42)]
    for outline in (body, tail):
        placed = [(x + u * way, z + v + radius * 0.08) for u, v in outline]
        b.slab('paint', srgb(0x06222E), placed if way > 0 else placed[::-1], 0.03, center=(0, -0.07, 0))


def aquarium_facade(name: str = 'aquarium_facade') -> bpy.types.Object:
    """Front at y=0 (-Y faces the approaching skater), floor at z=0, foundation down to z=foundation."""
    build = Build(name)
    width, height, foundation, depth = 46.0, 16.0, -3.6, 2.6
    opening_w, opening_h = 8.4, 5.9
    tile_top = opening_h + (height - opening_h) * 0.56  # tiles fill the lower band, the title sits above
    tile_y, rim_y, eye_y = -0.05, -0.3, -0.2  # each layer a bit further in front so nothing hides behind the wall

    def tile_wall(cx: float, cz: float, w: float, h: float, rows: int, cols: int) -> None:
        """Flat tile quads (two triangles each), cheap enough for a wall covered edge to edge."""
        for r in range(rows):
            for c in range(cols):
                tw, th = w / cols, h / rows
                x0, x1 = cx - w / 2 + tw * c + 0.015, cx - w / 2 + tw * (c + 1) - 0.015
                z0, z1 = cz - h / 2 + th * r + 0.015, cz - h / 2 + th * (r + 1) - 0.015
                wave = math.sin(c * 0.9 + r * 0.4) > 0.3
                # The blue tiles are glass with light behind it, so the waves of the mosaic also show after dark.
                deep = 0.030 + 0.065 * (0.5 + 0.5 * math.sin(c * 1.7 + r * 2.3))
                tint = tuple(v * deep for v in GLOW_TEAL) if wave else (WHITE if (r + c) % 2 == 0 else srgb(0xE6F5F8))
                build.quad('lamp' if wave else 'plaster', tint, [Vector((x0, tile_y, z0)), Vector((x1, tile_y, z0)), Vector((x1, tile_y, z1)), Vector((x0, tile_y, z1))])

    # Side piers either side of the mouth, each a vertical slab reaching into the water, backing mass set
    # slightly behind y=0 so the tiles in front of it are never hidden.
    side_w = (width - opening_w) / 2
    for sign in (-1, 1):
        cx = sign * (opening_w / 2 + side_w / 2)
        build.box('plaster', WHITE, (cx, depth / 2 + 0.02, (height + foundation) / 2), (side_w, depth, height - foundation), bevel=0.04)
        tile_wall(cx, (opening_h + tile_top) / 2, side_w - 0.6, tile_top - opening_h, rows=7, cols=max(3, int(side_w * 1.1)))
        build.box('steel', STEEL_DARKER, (cx, depth * 1.02 / 2 + 0.02, foundation * 0.4), (side_w - 0.3, depth * 1.05, 0.5), bevel=0.02)
        for i in range(4):
            porthole(build, sign * (opening_w / 2 + 3.1 + i * 4.6), 2.9 + 0.5 * math.sin(i * 1.9), 1.35 - 0.2 * (i % 2), i)
    # Lintel above the opening.
    lintel_h = height - opening_h
    build.box('plaster', WHITE, (0, depth / 2 + 0.02, opening_h + lintel_h / 2), (width, depth, lintel_h), bevel=0.04)
    tile_wall(0, (opening_h + tile_top) / 2, width - 1.2, tile_top - opening_h, rows=5, cols=24)
    # Whale-mouth opening: a smooth rounded lip, swept like a real rim instead of stacked boxes.
    arch_steps = 24
    arch = [Vector((-opening_w / 2, 0.0, 0.0))]
    for i in range(1, arch_steps):
        t = i / arch_steps
        a = math.pi * (1 - t)  # sweeps left foot (x=-w/2) to right foot (x=+w/2), matching the fixed endpoints
        x = math.cos(a) * opening_w / 2
        z = max(opening_h - opening_w / 2 + math.sin(a) * opening_w / 2, 0.0)
        arch.append(Vector((x, 0.0, z)))
    arch.append(Vector((opening_w / 2, 0.0, 0.0)))
    build.tube('plaster', srgb(0xFFE6EC), [Vector((p.x, rim_y, p.z)) for p in arch], radius=0.42, steps=10, caps=True)
    build.tube('paint', srgb(0xC94C78), [Vector((p.x, rim_y - 0.02, p.z)) for p in arch], radius=0.46, steps=10, caps=False)
    build.tube('neon', tuple(v * 0.6 for v in GLOW_MAGENTA), [Vector((p.x * 1.13, rim_y - 0.30, p.z * 1.09)) for p in arch], radius=0.07, steps=6, caps=False)
    # A friendly pair of cartoon eyes above the shoulders of the mouth.
    for sign in (-1, 1):
        ex, ez = sign * (opening_w / 2 + 1.1), opening_h + 1.4
        build.lathe('gloss', WHITE, [(0.0, 0), (0.58, 0), (0.62, 0.1), (0.0, 0.18)], center=(ex, eye_y, ez), steps=22, axis='Y')
        build.lathe('paint', srgb(0x16202A), [(0.0, 0), (0.3, 0), (0.32, 0.03), (0.0, 0.05)], center=(ex - sign * 0.08, eye_y - 0.1, ez + 0.03), steps=16, axis='Y')
        build.lathe('gloss', WHITE, [(0.0, 0), (0.09, 0.03)], center=(ex - sign * 0.16, eye_y - 0.16, ez + 0.14), steps=10, axis='Y')
    # Wave-shaped roofline: a smooth ridge swept along the top edge, like the curve of a whale's back.
    roof_steps = 48
    roof = [Vector((-width / 2 + width * i / roof_steps, 0.0, height + 0.85 * math.sin(math.pi * i / roof_steps * 5))) for i in range(roof_steps + 1)]
    build.tube('metal', srgb(0x2C6E8C), [Vector((p.x, depth * 0.3, p.z)) for p in roof], radius=0.4, steps=8, caps=True)
    build.tube('lamp', GLOW_TEAL, [Vector((p.x, -0.06, p.z)) for p in roof], radius=0.08, steps=6, caps=True)
    # Title band and big lettering, mounted right on the front face, readable from a distance.
    rect_panel(build, 'aquarium_signs', WHITE, Vector((-width * 0.42, -0.07, tile_top + 0.3)), Vector((1, 0, 0)), Vector((0, 0, 1)),
               width * 0.84, height - tile_top - 0.6, uv_name='facade_title')
    # Submerged foundation, darker and rougher, reaching down to the waterline.
    for sign in (-1, 1):
        cx = sign * (opening_w / 2 + side_w / 2)
        build.box('sand', ROCK_DARK, (cx, depth / 2 + 0.02, foundation * 0.45), (side_w + 0.4, depth + 0.4, 0.1), bevel=0.0)
    return build.finish()


ASSETS_LIST = [
    lambda: [rib_arch()],
    lambda: [lamp_jelly()],
    lambda: [gallery_bench()],
    lambda: [info_pillar()],
    lambda: [touch_pool()],
    lambda: [cylinder_tank()],
    lambda: [penguin_window()],
    lambda: [souvenir_cart()],
    lambda: [low_wall_rail()],
    lambda: [rope_post()],
    lambda: [planter_gallery()],
    lambda: [banner_panel('banner_shark', 'banner_shark')],
    lambda: [banner_panel('banner_ray', 'banner_ray')],
    lambda: [banner_panel('banner_jelly', 'banner_jelly')],
    lambda: [banner_panel('banner_tank', 'banner_tank')],
    lambda: [rock_arch()],
    lambda: [starfish()],
    lambda: [shipwreck()],
    lambda: [ruin_gate()],
    lambda: [sub_pod()],
    lambda: [clam_giant()],
    lambda: [aquarium_facade()],
]


def _frame(objs: list[bpy.types.Object]) -> tuple[float, float, float, float]:
    xs = [v.co for o in objs for v in o.data.vertices] if objs[0].data else []
    if not xs:
        return 1.0, 1.0, 1.0, 0.0
    zmax = max(v.z for v in xs)
    xmax = max(abs(v.x) for v in xs)
    ymax = max(abs(v.y) for v in xs)
    zmin = min(v.z for v in xs)
    return max(zmax, 0.3), max(xmax, 0.3), max(ymax, 0.3), zmin


def main() -> None:
    PREVIEW.mkdir(parents=True, exist_ok=True)
    arg = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 1 else ''
    bpy.ops.wm.read_factory_settings(use_empty=True)

    def lights_before() -> set:
        return {o for o in bpy.data.objects if o.type == 'LIGHT'}

    before = lights_before()
    studio()
    day_sun = next(iter(lights_before() - before))
    day_world = bpy.context.scene.world
    before = lights_before()
    studio(dusk=True)
    dusk_sun = next(iter(lights_before() - before))
    dusk_world = bpy.context.scene.world

    def set_lighting(dusk: bool) -> None:
        bpy.context.scene.world = dusk_world if dusk else day_world
        day_sun.hide_render = dusk
        dusk_sun.hide_render = not dusk

    set_lighting(False)
    tri_report: dict[str, int] = {}
    all_tops: list[bpy.types.Object] = []
    col = 0
    for make in ASSETS_LIST:
        objs = make()
        top = objs[0]
        if arg and arg not in ('preview', 'full') and top.name != arg:
            for o in objs:
                bpy.data.objects.remove(o, do_unlink=True)
            continue
        h, xr, yr, zmin = _frame(objs)
        dist = max(h, xr, yr) * 2.3 + 1.5
        target = (0, 0, h * 0.5)
        floor_height = min(zmin - 0.1, 0.0)
        for o in objs:
            tri_report.update(triangles([o]))
        if arg not in ('preview',):
            bake_occlusion(objs)
        render(str(PREVIEW / f'{top.name}_wide.png'), target, dist, azimuth=25, elevation=14, lens=32, ground=(0.05, 0.12, 0.16), floor_height=floor_height)
        render(str(PREVIEW / f'{top.name}_close.png'), (0, 0, min(h * 0.5, 1.8)), max(2.6, h), azimuth=-25, elevation=10, lens=45, ground=(0.05, 0.12, 0.16), floor_height=floor_height)
        if arg not in ('preview',):
            set_lighting(True)
            render(str(PREVIEW / f'{top.name}_dusk_wide.png'), target, dist, azimuth=25, elevation=14, lens=32, ground=(0.02, 0.04, 0.07), floor_height=floor_height)
            set_lighting(False)
        col += 1
        top.location = Vector((col * 50.0, 0.0, 0.0))
        all_tops.append(top)
        if arg and arg not in ('preview', 'full'):
            break
    print('TRIANGLES', tri_report, file=sys.stderr)
    if arg not in ('preview',) and all_tops:
        for top in all_tops:
            top.location = Vector((0, 0, 0))
        export(OUT, all_tops)


if __name__ == '__main__':
    main()
