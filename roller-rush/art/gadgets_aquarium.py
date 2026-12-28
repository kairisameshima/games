import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from kit import ASSETS, Build, bake_occlusion, export, render, srgb, studio, triangles  # noqa: E402

import bpy  # noqa: E402
from mathutils import Euler, Matrix, Vector  # noqa: E402

TAU = 2 * math.pi
FONT = Path('/tmp/rr-art/fonts/Bungee-Regular.ttf')


class B(Build):
    """Build, but box() takes a half-extent like every other call in this file (radius-style, centered)."""

    def box(self, finish, tint, center, half, **kw):
        return super().box(finish, tint, center, tuple(2 * h for h in half), **kw)


OUT = ASSETS / 'gadgets_aquarium.glb'
RENDER = Path('/tmp/rr-art/gadgets_aquarium')
RENDER.mkdir(parents=True, exist_ok=True)

# ------------------------------------------------------------------ palette
# Warm colours read against the tunnel's cold turquoise/violet water, per the house style.
GOLD = srgb(0xFFB32D)
GOLD2 = srgb(0xFFCE63)
BRASS = srgb(0xC99A42)
BRASS_DARK = srgb(0x8A6A2E)
COPPER = srgb(0xB5673A)
CREAM = srgb(0xFFF1D8)
CORAL_PINK = srgb(0xFF8C7A)
CORAL_ROSE = srgb(0xFF5C72)
CORAL_SALMON = srgb(0xFFA07A)
CORAL_ORANGE = srgb(0xFF8A3D)
RED = srgb(0xD8362E)
YELLOW = srgb(0xFFCC2E)
TIMBER = srgb(0xB98A5E)
TIMBER2 = srgb(0x9A6B47)
STEEL = srgb(0x8A9099)
STEEL_D = srgb(0x565B63)
STEEL_DK = srgb(0x3B3F45)
PENGUIN_WHITE = srgb(0xF4F1E8)
PENGUIN_BEAK = srgb(0xE8862C)
ROCK = srgb(0x8D8370)
ROCK_DARK = srgb(0x5C5648)
PALE_GLASS = srgb(0xD8F3EF)
JELLY_WHITE = srgb(0xFBFBF6)
JELLY_PINK = srgb(0xFF9FC2)
BONE = srgb(0xECE3CC)
WARN_AMBER = srgb(0xFFB32D)
TEAL = srgb(0x1C8C8C)
NAVY = srgb(0x152A44)
BLACKISH = srgb(0x1A1A1E)
WHITE_NEON = srgb(0xF2FBFA)
WEATHERED = srgb(0x4A3A2C)
BARNACLE = srgb(0xB7AE96)
NET_ROPE = srgb(0xCDBFA0)
ORANGE_FLOAT = srgb(0xFF7A1A)
SUB_ORANGE = srgb(0xFF6A2A)
SUB_ORANGE_DARK = srgb(0xC24E1C)
SUB_WHITE = srgb(0xF2F0E8)
CRATE_TEAL = srgb(0x1AA8A0)
CRATE_YELLOW = srgb(0xFFD23B)
STARFISH_ORANGE = srgb(0xFF7A33)
BUOY_RED = srgb(0xE8362E)


def lighten(color, amount):
    return tuple(min(1.0, v + (1.0 - v) * amount) for v in color)


def darken(color, amount):
    return tuple(max(0.0, v * (1 - amount)) for v in color)


def lerp3(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


def recolor_facing(b, before, tint, direction=(0, -1, 0), threshold=0.3):
    """Repaints faces created since `before`, whose normal leans toward `direction`. For belly patches
    and front plates that a single uniformly-tinted lathe/loft call cannot separate out."""
    direction = Vector(direction).normalized()
    for f in b.bm.faces:
        if f in before:
            continue
        if f.normal.dot(direction) > threshold:
            for loop in f.loops:
                loop[b.tint] = (*tint, 1)


# ------------------------------------------------------------------ small reusable parts

def bolt(b, tint, center, radius=0.016, depth=0.014, axis='Z'):
    b.lathe('chrome', tint, [(radius, 0), (radius, depth * 0.35), (radius * 0.55, depth)], center=center, steps=8, axis=axis)


def bolt_ring(b, center, radius, n, tint, bolt_r=0.018, axis='Z'):
    cx, cy, cz = center
    for i in range(n):
        a = TAU * i / n
        if axis == 'Z':
            p = (cx + math.cos(a) * radius, cy + math.sin(a) * radius, cz)
        elif axis == 'Y':
            p = (cx + math.cos(a) * radius, cy, cz + math.sin(a) * radius)
        else:
            p = (cx, cy + math.cos(a) * radius, cz + math.sin(a) * radius)
        bolt(b, tint, p, radius=bolt_r, axis=axis)


def valve_wheel(b, center, radius, tint, spokes=5, rim_r=0.02, hub_r=0.05, hub_len=0.06):
    """A ship-style handwheel standing in the XZ plane, its axle along Y."""
    cx, cy, cz = center
    steps = 20
    path = [(cx + math.cos(TAU * i / steps) * radius, cy, cz + math.sin(TAU * i / steps) * radius) for i in range(steps + 1)]
    b.tube('chrome', tint, path, rim_r, steps=8, caps=False)
    for i in range(spokes):
        a = TAU * i / spokes
        rim_pt = (cx + math.cos(a) * radius, cy, cz + math.sin(a) * radius)
        b.tube('chrome', tint, [center, rim_pt], rim_r * 0.7, steps=6)
    b.lathe('chrome', darken(tint, 0.25), [(hub_r, -hub_len / 2), (hub_r, hub_len / 2)], center=center, axis='Y', steps=10)


def bulb_row(b, p0, p1, spacing, tint=GOLD2, size=0.022, axis='Z'):
    p0, p1 = Vector(p0), Vector(p1)
    length = (p1 - p0).length
    n = max(2, round(length / spacing) + 1)
    for i in range(n):
        p = p0.lerp(p1, i / (n - 1))
        b.lathe('lamp', tint, [(0, 0), (size, size * 0.4), (size * 1.1, size * 1.3), (0, size * 1.8)],
                center=tuple(p), steps=6, axis=axis)


def gem(b, center, radius, tint):
    b.box('gloss', tint, center, (radius, radius, radius * 1.3), rotate=(math.radians(45), math.radians(45), 0),
          bevel=radius * 0.15, segments=1)


def soft_coral(b, base, height, tint, n=5, spread=0.1, seed=0):
    """A clump of stubby, tapering coral fingers rising and leaning out from `base`, each tipped with a
    small rounded polyp bulb so it reads as coral rather than a bare twig."""
    rng = random.Random(seed)
    bx, by, bz = base
    for i in range(n):
        a = TAU * i / n + rng.uniform(-0.25, 0.25)
        lean = spread * rng.uniform(0.6, 1.3)
        h = height * rng.uniform(0.75, 1.1)
        base_pt = (bx, by, bz)
        mid = (bx + math.cos(a) * lean * 0.6, by + math.sin(a) * lean * 0.35, bz + h * 0.55)
        tip = (bx + math.cos(a) * lean, by + math.sin(a) * lean * 0.6, bz + h)
        r0 = 0.045 * rng.uniform(0.85, 1.2)
        b.tube('gloss', tint, [base_pt, mid, tip], radius=lambda t, r0=r0: r0 * (1 - 0.6 * t) + 0.014, steps=7)
        bulb(b, tip, r0 * 0.62, lighten(tint, 0.2))


def bulb(b, center, radius, tint):
    b.lathe('gloss', tint, [(0, 0), (radius * 0.75, radius * 0.3), (radius, radius * 0.85), (radius * 0.5, radius * 1.3), (0, radius * 1.4)],
            center=center, steps=8)


def brain_coral(b, center, radius, tint, seed=0):
    cx, cy, cz = center
    rng = random.Random(seed)
    lobes = rng.choice([5, 6, 7])
    phase = rng.uniform(0, TAU)
    steps_r = 5
    rings, tints = [], []
    for i in range(steps_r + 1):
        t = i / steps_r
        h = radius * math.sin(t * math.pi / 2) * 0.7
        base_r = radius * math.cos(t * math.pi / 2 * 0.9)
        ring = []
        for k in range(18):
            a = TAU * k / 18
            ripple = 1 + 0.08 * math.sin(a * lobes + phase)
            r = max(0.0, base_r * ripple)
            ring.append((cx + math.cos(a) * r, cy + math.sin(a) * r, cz + h))
        rings.append(ring)
        tints.append(lerp3(darken(tint, 0.15), lighten(tint, 0.2), t))
    b.loft('gloss', tint, rings, caps=True, tints=tints)


def bubble(b, center, radius, tint=srgb(0xDFF6F2)):
    b.lathe('gloss', tint, [(0, -radius), (radius * 0.86, -radius * 0.5), (radius, 0), (radius * 0.86, radius * 0.5), (0, radius)],
            center=center, steps=8)


def small_fish(b, center, length, tint, accent=None, facing=(0, -1, 0)):
    accent = accent or lighten(tint, 0.4)
    fwd = Vector(facing).normalized()
    up = Vector((0, 0, 1))
    side = fwd.cross(up).normalized()

    def pt(along, out, height):
        return Vector(center) + fwd * along + side * out + up * height

    profile = [(-0.5, 0.0), (-0.3, 0.42), (0.05, 0.5), (0.35, 0.3), (0.5, 0.05)]
    rings, tints = [], []
    for along_t, r in profile:
        along = along_t * length
        rad = r * length * 0.5
        rings.append([pt(along, math.cos(a) * rad * 0.55, math.sin(a) * rad) for a in (0, math.pi / 2, math.pi, 3 * math.pi / 2)])
        tints.append(tint)
    b.loft('gloss', tint, rings, caps=True, tints=tints)
    tail = [pt(0.55 * length, 0, 0.18 * length), pt(0.78 * length, 0, 0), pt(0.55 * length, 0, -0.18 * length)]
    b.quad('gloss', accent, tail)
    b.quad('gloss', accent, list(reversed(tail)))


def simple_text(b, text, size, extrude, bevel, finish, tint, matrix, align_x='CENTER', align_y='CENTER', bevel_res=1):
    """Converts a plain Blender text object to geometry and welds it into `b`'s bmesh."""
    font = bpy.data.fonts.load(str(FONT), check_existing=True)
    data = bpy.data.curves.new('sign_text', 'FONT')
    data.body = text
    data.font = font
    data.size = size
    data.extrude = extrude / 2
    data.bevel_depth = bevel
    data.bevel_resolution = bevel_res
    data.resolution_u = 1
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


def _clip_half(poly, point, normal):
    """Sutherland-Hodgman clip, keeping points with normal.(p-point) <= 0."""
    if not poly:
        return poly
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
    """(polygon, parity) pairs of 45-degree diagonal bands covering rect [0,w]x[0,h]."""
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
    """A board extruded along local Y, painted with diagonal stripe bands, centered at `center`."""
    for poly, k in diagonal_bands(w, h, stripe_width, flip):
        outline = [(x - w / 2, z - h / 2) for x, z in poly]
        build.slab('paint', colors[k % len(colors)], outline, depth, center=center, rotate=rotate, bevel=bevel)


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


def blocked_x(b, center, disc_radius, tint=srgb(0xFF2A3A), depth=0.04):
    """The game's universal 'blocked' mark: a thick glowing X filling a disc of `disc_radius`, lying in
    the local XZ plane (the face a flat sign shows toward -Y)."""
    cx, cy, cz = center
    bar_len, thick = disc_radius * 3.1, max(0.12, disc_radius * 0.3)
    for s in (-1, 1):
        b.box('neon', tint, (cx, cy, cz), (bar_len / 2, depth / 2, thick / 2), rotate=(0, s * math.radians(45), 0),
              bevel=thick * 0.3, segments=1)


def moray_eel(b, base, length, tint, seed=0):
    """A long sinuous eel poking out from the rocks, head at the end of the path."""
    bx, by, bz = base
    steps = 9
    path = []
    for i in range(steps + 1):
        t = i / steps
        x = bx + math.sin(t * math.pi * 1.4 + 0.3) * length * 0.22
        y = by - math.cos(t * math.pi * 1.1) * length * 0.07 - length * 0.04
        z = bz + t * length
        path.append((x, y, z))
    b.tube('skin', tint, path, radius=lambda t: 0.07 * (1 - 0.35 * t) * max(0.15, 1 - max(0.0, t - 0.82) * 5), steps=8)
    hx, hy, hz = path[-1]
    b.lathe('skin', tint, [(0.0, -0.1), (0.055, -0.04), (0.065, 0.02), (0.0, 0.08)], center=(hx, hy, hz), axis='Y', steps=10)
    for sx in (-1, 1):
        b.box('paint', srgb(0xFFCC33), (hx + sx * 0.026, hy - 0.045, hz + 0.05), (0.011, 0.011, 0.011), bevel=0.003, segments=1)


def tooth(b, base, length, up, tint=BONE, base_r=0.055):
    bx, by, bz = base
    sign = 1 if up else -1
    tip = (bx, by, bz + sign * length)
    mid = (bx, by, bz + sign * length * 0.5)
    b.tube('skin', tint, [base, mid, tip], radius=lambda t: base_r * (1 - t) + 0.008, steps=7)


def striped_post(b, base, height, radius=0.22, colors=(RED, CREAM), band=0.3):
    bx, by, bz = base
    n = max(3, round(height / band))
    for i in range(n):
        z0, z1 = i * height / n, (i + 1) * height / n
        b.lathe('paint', colors[i % 2], [(radius, z0), (radius, z1)], center=(bx, by, bz), steps=12)
    b.box('steel', STEEL_DK, (bx, by, bz + 0.02), (radius + 0.03, radius + 0.03, 0.02), bevel=0.01, segments=1)


GUM = srgb(0xD8322F)
MOUTH = srgb(0x7E1520)
TONGUE = srgb(0xFF7C8A)
SHARK = srgb(0x35506E)
SHARK_DARK = srgb(0x22364E)
SHARK_WHITE = srgb(0xF4F6F2)
# The face in slices from the gums to the top: height, half its width, and how far it reaches toward the player. Colours
# meet in a shared slice, so that the simplified model for phones keeps the edge between them.
SHARK_FACE = [
    (GUM, [(1.60, 3.22, 0.36), (1.63, 3.28, 0.47), (1.76, 3.36, 0.60)]),
    (SHARK_WHITE, [(1.76, 3.36, 0.60), (1.88, 3.42, 0.82), (1.99, 3.44, 0.93)]),
    (SHARK, [(1.99, 3.44, 0.93), (2.12, 3.38, 0.98), (2.26, 3.20, 0.90), (2.40, 2.86, 0.70), (2.53, 2.36, 0.42), (2.64, 1.70, 0.12), (2.70, 0.95, -0.14)]),
]
SHARK_BACK = 0.42
# From the middle of the track to the corners of the mouth. She never gets that far out.
MOUTH_CORNER = 3.12


def shark_front(x, half, reach):
    """How far the face comes toward the player at `x`: round, with a snout in the middle."""
    snout = 1 + 0.75 * math.exp(-(x / 1.05) ** 2)
    return SHARK_BACK - (SHARK_BACK + reach * snout) * max(0.0, 1 - abs(x / half) ** 2.6) ** (1 / 2.1)


def shark_rise(x, z):
    """The gums run level. Above them the snout lifts the face in the middle, and the cheeks hang."""
    share = min(1.0, max(0.0, (z - 1.76) / 0.5))
    return z + share * (0.24 * math.exp(-(x / 1.25) ** 2) - 0.10 * abs(x / 3.4) ** 3)


def shark_slice(z, half, reach):
    """The outline of the head at one height."""
    steps = 40
    across = [half * math.sin(math.pi / 2 * (2 * i / steps - 1)) for i in range(steps + 1)]
    points = [(x, shark_front(x, half, reach)) for x in across] + [(x, SHARK_BACK) for x in (half * 0.6, 0.0, -half * 0.6)]
    return [(x, y, shark_rise(x, z)) for x, y in points]


def shark_skin(x, z):
    """The point of the face at a height given before it is lifted."""
    levels = [level for _, slices in SHARK_FACE for level in slices]
    for (z0, half0, reach0), (z1, half1, reach1) in zip(levels, levels[1:]):
        if z0 <= z <= z1 and z1 > z0:
            t = (z - z0) / (z1 - z0)
            return x, shark_front(x, half0 + (half1 - half0) * t, reach0 + (reach1 - reach0) * t), shark_rise(x, z)
    raise ValueError(f'No face at a height of {z}')


def shark_teeth(b, low):
    """Teeth in front of the gums read as arrows that point down. The long ones are in the middle, small ones fill the gaps."""
    count = 11
    for i in range(2 * count - 1):
        big = i % 2 == 0
        x = 5.6 * (i / (2 * count - 2) - 0.5)
        tip = low + 0.02 + 0.07 * abs(x / 2.8) ** 2 + (0 if big else 0.17)
        top, width = 1.80, 0.225 if big else 0.10
        front = shark_front(x, 3.30, 0.52)
        slope = math.atan2(shark_front(x + 0.05, 3.30, 0.52) - shark_front(x - 0.05, 3.30, 0.52), 0.1)
        # Bulging sides, as on the tooth of a white shark.
        length = top - tip
        outline = [(0.0, 0.0), (width * 0.62, length * 0.45), (width, length), (-width, length), (-width * 0.62, length * 0.45)]
        b.slab('gloss', SHARK_WHITE, outline, 0.13 if big else 0.08, center=(x, front - (0.09 if big else 0.03), tip), rotate=(0, 0, slope), bevel=0.025)


def shark_head(b, low):
    """The head of a shark that fills the way above `low`, seen from the front. Nothing below the tips of his teeth is
    solid: the lower jaw lies flat on the ground, and what stands up of it stands beside the lanes."""
    for tint, slices in SHARK_FACE:
        b.loft('skin', tint, [shark_slice(*level) for level in slices], caps=False)
    b.quad('skin', MOUTH, shark_slice(*SHARK_FACE[0][1][0])[::-1])
    b.quad('skin', SHARK, shark_slice(*SHARK_FACE[-1][1][-1]))
    shark_teeth(b, low)

    for side in (-1, 1):
        # A small eye deep under a heavy ridge looks grim, a large round one looks surprised.
        x, y, z = shark_skin(side * 1.72, 2.22)
        b.lathe('gloss', BLACKISH, [(0.0, -0.10), (0.13, -0.085), (0.195, -0.02), (0.2, 0.12)], center=(x, y, z), axis='Y', steps=18)
        b.lathe('lamp', srgb(0xFFB020), [(0.0, -0.125), (0.09, -0.118), (0.135, -0.08)], center=(x, y, z), axis='Y', steps=16)
        b.box('gloss', BLACKISH, (x, y - 0.125, z), (0.022, 0.015, 0.085), bevel=0.012, segments=1)
        ridge = []
        for k in range(7):
            across = side * (1.36 + 0.78 * k / 6)
            rx, ry, rz = shark_skin(across, 2.30 + 0.09 * k / 6)
            ridge.append((rx, ry - 0.075 * math.sin(math.pi * k / 6) + 0.02, rz + 0.02))
        b.tube('skin', SHARK_DARK, ridge, radius=lambda t: 0.012 + 0.085 * math.sin(math.pi * t) ** 0.8, steps=10)

        nx, ny, nz = shark_skin(side * 0.36, 2.06)
        b.box('paint', SHARK_DARK, (nx, ny, nz), (0.085, 0.03, 0.028), rotate=(0, side * math.radians(28), side * math.radians(18)), bevel=0.02, segments=1)
        for k in range(4):
            slit = [shark_skin(side * (2.46 + 0.17 * k + 0.05 * math.sin(math.pi * s / 5)), 1.98 + 0.28 * s / 5) for s in range(6)]
            b.tube('paint', SHARK_DARK, [(gx, gy - 0.004, gz) for gx, gy, gz in slit], radius=lambda t: 0.006 + 0.024 * math.sin(math.pi * t), steps=6)

        # The cheek swings out from the ground and up to the head, gums along its inner edge.
        cheek = [(0.0, 3.40, 0.27, 0.50), (0.18, 3.40, 0.25, 0.46), (0.50, 3.45, 0.20, 0.38), (0.90, 3.48, 0.19, 0.34), (1.30, 3.45, 0.21, 0.36), (1.62, 3.36, 0.23, 0.40), (1.84, 3.20, 0.24, 0.42)]
        b.loft('skin', SHARK, [[(side * middle + wide * math.cos(a), 0.0 + deep * math.sin(a), z) for a in (TAU * k / 16 for k in range(16))] for z, middle, wide, deep in cheek])
        b.tube('paint', GUM, [(side * inner, front, z) for inner, front, z in ((3.02, -0.10, 1.68), (3.10, -0.22, 1.52), (3.20, -0.26, 1.2), (3.23, -0.26, 0.8), (3.19, -0.30, 0.4), (3.13, -0.36, 0.08), (3.12, -0.38, 0.0))],
               radius=0.075, steps=8)
        for y, tall in ((-0.52, 0.24), (-0.24, 0.32), (0.04, 0.22)):
            b.slab('gloss', SHARK_WHITE, [(-0.10, 0.0), (0.10, 0.0), (0.062, tall * 0.55), (0.0, tall), (-0.062, tall * 0.55)], 0.1, center=(side * (MOUTH_CORNER + 0.02), y, 0.0),
                   rotate=(0, 0, math.radians(90)), bevel=0.02)
        # A fin to each side, beyond the edge of the track.
        fin = [(3.35, 1.74, 0.46, 0.09), (3.70, 1.66, 0.40, 0.07), (4.05, 1.50, 0.28, 0.05), (4.30, 1.32, 0.12, 0.025)]
        stations = [[(side * out, 0.10 + 0.35 * (out - 3.35) + deep * math.cos(a), z + thick * math.sin(a)) for a in (TAU * k / 12 for k in range(12))] for out, z, deep, thick in fin]
        b.loft('skin', SHARK, stations if side > 0 else [ring[::-1] for ring in stations])

    # Flat enough to skate over. The tongue comes out to meet her, so that the way leads into the mouth.
    floor = [(MOUTH_CORNER * math.cos(a), -0.42 + 0.34 * math.sin(a), 0.012) for a in (math.pi + math.pi * k / 24 for k in range(25))]
    b.quad('paint', MOUTH, [*floor, (MOUTH_CORNER, SHARK_BACK, 0.012), (-MOUTH_CORNER, SHARK_BACK, 0.012)])
    for wide, long, tint, z in ((1.75, 1.35, darken(TONGUE, 0.3), 0.016), (1.62, 1.22, TONGUE, 0.020)):
        tongue = [(wide * math.copysign(abs(math.cos(a)) ** 0.8, math.cos(a)), -0.45 + long * math.sin(a), z) for a in (math.pi + math.pi * k / 28 for k in range(29))]
        b.quad('paint', tint, [*tongue, (wide * 0.8, SHARK_BACK - 0.05, z), (-wide * 0.8, SHARK_BACK - 0.05, z)])
    b.quad('paint', darken(TONGUE, 0.3), [(0.0, -1.40, 0.024), (0.05, -0.8, 0.024), (0.06, 0.3, 0.024), (-0.06, 0.3, 0.024), (-0.05, -0.8, 0.024)])

    # The fin on his back leans away from her. Thick at its foot, because she sees it from the front.
    fin = [(2.78, 0.24, -0.34, 0.44), (2.98, 0.17, -0.20, 0.46), (3.20, 0.11, 0.02, 0.50), (3.38, 0.065, 0.24, 0.56), (3.50, 0.025, 0.42, 0.62)]
    b.loft('skin', SHARK, [[(wide * math.cos(a), (near + far) / 2 + (far - near) / 2 * math.sin(a), z) for a in (TAU * k / 14 for k in range(14))] for z, wide, near, far in fin])


# ------------------------------------------------------------------ jump barriers

def build_barrier_a():
    """Jump: an open treasure chest, brass-strapped timber with a hoard of coins and gems cresting at
    jump height, soft coral growing from the hinge shoulders."""
    name = 'aquarium_barrier_a'
    b = B(name)
    W, D, H = 2.0, 1.05, 0.86
    body_w, body_d, body_h = 1.9, 0.82, 0.62
    b.box('timber', TIMBER, (0, 0, body_h / 2), (body_w / 2, body_d / 2, body_h / 2), bevel=0.02, dense=0.3)
    for i in range(1, 6):
        x = -body_w / 2 + body_w * i / 6
        b.box('timber', TIMBER2, (x, 0, body_h / 2), (0.006, body_d / 2 - 0.01, body_h / 2 - 0.01), bevel=0.003, segments=1)
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.box('chrome', BRASS, (sx * (body_w / 2 - 0.025), sy * (body_d / 2 - 0.025), body_h / 2),
                  (0.03, 0.03, body_h / 2 + 0.01), bevel=0.006)
    for z in (0.03, body_h - 0.05):
        b.box('chrome', BRASS, (0, 0, z), (body_w / 2 - 0.01, body_d / 2 - 0.01, 0.025), bevel=0.006, segments=1)
    lock_y = -body_d / 2 - 0.012
    b.box('chrome', BRASS, (0, lock_y, body_h * 0.55), (0.1, 0.012, 0.13), bevel=0.01, segments=1)
    b.box('steel', darken(BRASS, 0.5), (0, lock_y - 0.008, body_h * 0.52), (0.018, 0.006, 0.03), bevel=0.003, segments=1)
    b.tube('chrome', STEEL, [(0.05, lock_y - 0.02, body_h * 0.72), (0.09, lock_y - 0.05, body_h * 0.85),
                               (0.05, lock_y - 0.02, body_h * 0.97)], radius=0.014, steps=8, caps=False)
    for i in range(7):
        bx = -body_w / 2 + body_w * (i + 0.5) / 7
        bolt(b, STEEL, (bx, -body_d / 2 - 0.002, body_h - 0.04), radius=0.012, axis='Y')
    # open lid, tilted back past vertical, hinged at the back-top edge
    hinge = Vector((0, body_d / 2 - 0.02, body_h))
    L, thick, lw = 0.82, 0.07, 1.84
    phi = math.radians(100)
    direction = Vector((0, -math.cos(phi), math.sin(phi)))
    rx = math.radians(90) - phi
    center = hinge + direction * (L / 2)
    b.box('timber', TIMBER2, tuple(center), (lw / 2, thick / 2, L / 2), rotate=(rx, 0, 0), bevel=0.02)
    b.box('chrome', BRASS, tuple(hinge.lerp(hinge + direction * L, 0.04)), (lw / 2 + 0.01, thick / 2 + 0.008, 0.03),
          rotate=(rx, 0, 0), bevel=0.006, segments=1)
    for hx in (-lw * 0.32, 0.0, lw * 0.32):
        b.lathe('chrome', STEEL, [(0.022, -0.02), (0.022, 0.02)], center=(hx, hinge.y, hinge.z), axis='X', steps=8)
    # hoard: coin stacks cresting around jump height, plus a few gems
    for cx, cy, cs in [(-0.55, -0.1, 1.0), (-0.3, -0.18, 1.15), (-0.05, -0.08, 0.95),
                       (0.22, -0.2, 1.1), (0.48, -0.1, 0.9), (0.0, 0.05, 1.3), (-0.6, 0.08, 0.8), (0.6, 0.05, 0.85)]:
        stacks = max(2, round(3 * cs))
        for s in range(stacks):
            b.lathe('gloss', GOLD if s % 2 == 0 else GOLD2, [(0.075, 0), (0.08, 0.018), (0.075, 0.036)],
                    center=(cx + 0.01 * s, cy, body_h + s * 0.034), steps=10)
    for gx, gy, gr, gt in [(-0.15, -0.12, 0.12, CORAL_ROSE), (0.12, -0.14, 0.1, srgb(0x3FB9D6)), (0.0, -0.02, 0.15, GOLD2)]:
        gem(b, (gx, gy, body_h + 0.17), gr, gt)
    brain_coral(b, (-body_w / 2 + 0.16, -body_d / 2 + 0.12, body_h), 0.15, CORAL_PINK, seed=3)
    brain_coral(b, (body_w / 2 - 0.16, -body_d / 2 + 0.12, body_h), 0.13, CORAL_SALMON, seed=7)
    soft_coral(b, (-body_w / 2 + 0.16, -body_d / 2 + 0.1, body_h + 0.12), 0.16, CORAL_ROSE, n=4, spread=0.1, seed=9)
    soft_coral(b, (body_w / 2 - 0.16, -body_d / 2 + 0.1, body_h + 0.1), 0.13, CORAL_ORANGE, n=3, spread=0.08, seed=11)
    obj = b.finish()
    return obj, (W, D, H)


def build_barrier_b():
    """Jump: a fat corrugated pipe between short steel legs, studded with bright valve wheels, a leak
    of bubbles rising from one rusty seam."""
    name = 'aquarium_barrier_b'
    b = B(name)
    W, D, H = 2.0, 1.0, 0.86
    radius = 0.4
    cz = H - radius
    path = [(-W / 2 + 0.05, 0, cz), (0, 0, cz), (W / 2 - 0.05, 0, cz)]
    b.tube('corrugated', COPPER, path, radius=radius, steps=16)
    for fx in (-W / 2 + 0.05, 0.0, W / 2 - 0.05):
        b.lathe('steel', STEEL_D, [(radius + 0.015, -0.03), (radius + 0.02, 0), (radius + 0.015, 0.03)],
                center=(fx, 0, cz), axis='Y', steps=16)
        bolt_ring(b, (fx, 0, cz), radius + 0.02, 10, STEEL, bolt_r=0.012, axis='Y')
    for vx, vt in ((-0.62, RED), (0.0, GOLD), (0.62, RED)):
        stub_len = 0.14
        b.tube('steel', STEEL_D, [(vx, -radius, cz), (vx, -radius - stub_len, cz)], radius=0.05, steps=8)
        valve_wheel(b, (vx, -radius - stub_len - 0.02, cz), 0.16, vt, spokes=5)
    leg_y = 0.28
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.tube('steel', STEEL_DK, [(sx * (W / 2 - 0.18), sy * leg_y, 0.0), (sx * (W / 2 - 0.3), sy * leg_y * 0.6, cz - radius * 0.3)],
                   radius=0.035, steps=8)
    b.box('steel', STEEL_DK, (0, 0, 0.015), (W / 2 - 0.1, leg_y + 0.05, 0.015), bevel=0.01, segments=1)
    for sx in (-0.3, 0.45):
        b.box('corrugated', darken(COPPER, 0.35), (sx, -radius * 0.2, cz + radius * 0.4), (0.05, 0.01, 0.12), bevel=0.01, segments=1)
    for i in range(4):
        bubble(b, (-0.2 + i * 0.03, -radius - 0.05 - i * 0.07, cz + radius * 0.3 + i * 0.12), 0.03 + i * 0.006)
    obj = b.finish()
    return obj, (W, D, H)


def build_barrier_wide():
    """Jump, full width: three solid blocks of bright turquoise water with a lighter band near the
    surface, corals inside and two big orange fish breaking out at the top, each block framed in a
    thick glowing orange edge."""
    name = 'aquarium_barrier_wide'
    b = B(name)
    W, D, H = 6.7, 1.0, 0.86
    seg_w, gap, n = 2.1, 0.1, 3
    starts = [-W / 2 + i * (seg_w + gap) for i in range(n)]
    frame_t = 0.1
    WATER = srgb(0x1FC9C2)
    WATER_LIGHT = srgb(0x8CEEDD)
    FRAME = srgb(0xFF7A1F)
    GLOW = srgb(0xFFA23D)
    for i, x0 in enumerate(starts):
        cx = x0 + seg_w / 2
        hw, hd = seg_w / 2 - frame_t, D / 2 - frame_t
        rings, tints = [], []
        for z, tint in [(0.0, darken(WATER, 0.3)), (H * 0.5, WATER), (H * 0.74, WATER), (H, WATER_LIGHT)]:
            rings.append([(cx - hw, -hd, z), (cx + hw, -hd, z), (cx + hw, hd, z), (cx - hw, hd, z)])
            tints.append(tint)
        b.loft('gloss', WATER, rings, caps=True, tints=tints)
        for ez in (0.0, H):
            b.box('paint', FRAME, (cx, 0, ez), (seg_w / 2, D / 2, frame_t / 2), bevel=0.012, segments=1)
        for ex in (-1, 1):
            b.box('paint', FRAME, (cx + ex * (seg_w / 2 - frame_t / 2), 0, H / 2), (frame_t / 2, D / 2, H / 2 - frame_t), bevel=0.012, segments=1)
        for ey in (-1, 1):
            b.box('paint', FRAME, (cx, ey * (D / 2 - frame_t / 2), H / 2), (seg_w / 2 - frame_t, frame_t / 2, H / 2 - frame_t), bevel=0.012, segments=1)
        for ex in (-1, 1):
            b.box('neon', GLOW, (cx + ex * (seg_w / 2 - frame_t * 0.5), 0, H + 0.02), (0.022, D / 2 - 0.02, 0.012), bevel=0.004, segments=1)
        for ey in (-1, 1):
            b.box('neon', GLOW, (cx, ey * (D / 2 - frame_t * 0.5), H + 0.02), (seg_w / 2 - frame_t, 0.022, 0.012), bevel=0.004, segments=1)
        brain_coral(b, (cx - seg_w * 0.26, -0.1, H * 0.1), 0.17, lighten(CORAL_ROSE, 0.1 + 0.05 * i), seed=i)
        soft_coral(b, (cx + seg_w * 0.06, 0.0, H * 0.04), H * 0.55, [CORAL_ORANGE, CORAL_PINK, CORAL_SALMON][i % 3],
                   n=5, spread=0.16, seed=i + 10)
        for fx, fdir in ((-seg_w * 0.18, 0.55), (seg_w * 0.3, -0.45)):
            small_fish(b, (cx + fx, 0.0, H - 0.04), 0.62, srgb(0xFF7A1F), accent=srgb(0xFFD27A), facing=(fdir, -0.7, 0.55))
    obj = b.finish()
    return obj, (W, D, H)


# ------------------------------------------------------------------ slide gates

SUB_YELLOW = srgb(0xFFC72C)
SUB_YELLOW_DARK = srgb(0xC99618)


def build_gate_a():
    """Slide: a chunk of a bright yellow submarine hull fills the lane, hanging from a steel gantry, a
    big glowing porthole at its centre, rivets along the plates, a black-and-yellow striped lower edge
    lit with lamps."""
    name = 'aquarium_gate_a'
    b = B(name)
    W, D, LOW, TOP = 2.2, 0.9, 1.37, 2.53
    post_x = W / 2 - 0.1
    for sx in (-1, 1):
        striped_post(b, (sx * post_x, 0.05, 0), TOP + 0.1, radius=0.12, band=0.26)
    b.tube('steel', STEEL_DK, [(-post_x, 0.05, TOP - 0.02), (post_x, 0.05, TOP - 0.02)], radius=0.07, steps=10)
    for sx in (-1, 1):
        b.tube('steel', STEEL_DK, [(sx * post_x, 0.05, TOP - 0.1), (sx * (W / 2 - 0.3), -0.05, TOP - 0.3)], radius=0.05, steps=8)
    # hull: a rounded, chunky yellow drum spanning the full lane and the full slide gap
    hull_w, hull_cy = W - 0.32, -0.08
    rings, tints = [], []
    for z_frac, r_frac in [(0.0, 0.0), (0.06, 0.78), (0.12, 1.0), (0.88, 1.0), (0.94, 0.78), (1.0, 0.0)]:
        z = LOW + (TOP - LOW) * z_frac
        r = (TOP - LOW) * 0.62 * r_frac
        ring = [(math.cos(a) * hull_w / 2 * (r_frac if r_frac else 0.02), hull_cy + math.sin(a) * r, z) for a in (TAU * k / 24 for k in range(24))]
        rings.append(ring)
        tints.append(SUB_YELLOW if 0.1 < z_frac < 0.9 else SUB_YELLOW_DARK)
    b.loft('gloss', SUB_YELLOW, rings, caps=True, tints=tints)
    # plate seams + rivets
    for fx in (-hull_w * 0.3, 0.0, hull_w * 0.3):
        bolt_ring(b, (fx, hull_cy, (LOW + TOP) / 2), (TOP - LOW) * 0.58, 10, SUB_YELLOW_DARK, bolt_r=0.018, axis='X')
    # big glowing porthole, dead centre
    port_r = (TOP - LOW) * 0.3
    port_cz = (LOW + TOP) / 2 + 0.05
    b.lathe('chrome', STEEL, [(port_r * 0.86, 0), (port_r, 0.02), (port_r * 1.08, 0.05), (port_r * 0.94, 0.08)],
            center=(0, hull_cy - (TOP - LOW) * 0.6, port_cz), axis='Y', steps=20)
    b.lathe('lamp', srgb(0xFFE9B0), [(0, 0), (port_r * 0.75, 0.02)], center=(0, hull_cy - (TOP - LOW) * 0.6 - 0.04, port_cz), axis='Y', steps=16)
    bolt_ring(b, (0, hull_cy - (TOP - LOW) * 0.62, port_cz), port_r * 0.96, 12, STEEL, bolt_r=0.016, axis='Y')
    # black-and-yellow hazard stripe along the bottom edge, with lamps
    stripe_n = max(6, round(hull_w / 0.22))
    for i in range(stripe_n):
        sx = -hull_w / 2 + hull_w * (i + 0.5) / stripe_n
        tint = YELLOW if i % 2 == 0 else srgb(0x1C1C1E)
        b.box('paint', tint, (sx, hull_cy - (TOP - LOW) * 0.58, LOW + 0.05), (hull_w / stripe_n * 0.48, 0.03, 0.05),
              rotate=(0, 0, math.radians(20)), bevel=0.006, segments=1)
    bulb_row(b, (-hull_w * 0.42, hull_cy - (TOP - LOW) * 0.64, LOW - 0.01), (hull_w * 0.42, hull_cy - (TOP - LOW) * 0.64, LOW - 0.01),
             0.3, tint=WARN_AMBER, size=0.03)
    obj = b.finish()
    return obj, (W, D, TOP)


def build_gate_wide():
    """Slide, full width: under the teeth of a giant shark."""
    b = B('aquarium_gate_wide')
    W, D, LOW, TOP = 6.9, 0.9, 1.37, 2.53
    shark_head(b, LOW)
    return b.finish(), (W, D, TOP)


# ------------------------------------------------------------------ go-around walls

def build_wall_a():
    """Go-around: a glowing holding tank between thick brass-and-orange collars, a tall red coral, a
    moray eel and five bright fish mounted in front of a turquoise glow, glass hinted by curved
    highlights, and the game's round red 'blocked' sign at its centre."""
    name = 'aquarium_wall_a'
    b = B(name)
    W, D, H = 2.0, 1.9, 3.8
    rx, ry = W / 2 - 0.04, D / 2 - 0.04
    collar = 0.45
    steps = 22
    ORANGE = srgb(0xFF7A1F)
    # thick brass-and-orange foot
    b.lathe('chrome', BRASS, [(rx * 1.1, 0.0), (rx * 1.03, collar * 0.14), (rx, collar * 0.32), (rx * 0.97, collar)],
            center=(0, 0, 0), steps=steps)
    b.box('paint', ORANGE, (0, 0, collar * 0.55), (rx * 1.02, ry * 1.02, collar * 0.1), bevel=0.02)
    bolt_ring(b, (0, 0, collar * 0.18), rx * 1.03, 16, darken(BRASS, 0.2), bolt_r=0.022)
    # thick brass-and-orange head
    head_z = H - collar
    b.lathe('chrome', BRASS, [(rx * 0.97, 0.0), (rx, collar * 0.68), (rx * 1.03, collar * 0.86), (rx * 1.1, collar)],
            center=(0, 0, head_z), steps=steps)
    b.box('paint', ORANGE, (0, 0, head_z + collar * 0.45), (rx * 1.02, ry * 1.02, collar * 0.1), bevel=0.02)
    bolt_ring(b, (0, 0, head_z + collar * 0.82), rx * 1.03, 16, darken(BRASS, 0.2), bolt_r=0.022)
    # body: pale glass in front, glowing turquoise at the back
    rings = []
    for z, rf in [(collar - 0.02, 0.0), (collar + 0.05, 1.0), (head_z - 0.05, 1.0), (head_z + 0.02, 0.0)]:
        rings.append([(math.cos(a) * rx * rf, math.sin(a) * ry * rf, z) for a in (TAU * k / steps for k in range(steps))])
    before = set(b.bm.faces)
    b.loft('lamp', darken(PALE_GLASS, 0.6), rings, caps=True)
    recolor_facing(b, before, srgb(0x16D9CE), direction=(0, 1, 0), threshold=0.1)
    # glass highlights: three long curved streaks and two slim bars
    for ox, curve in ((-rx * 0.5, 0.08), (0.0, -0.05), (rx * 0.55, 0.1)):
        path = [(ox + curve * math.sin(t * math.pi), -ry * 0.98, collar + 0.15 + t * (H - 2 * collar - 0.3)) for t in (0, 0.5, 1.0)]
        b.tube('gloss', srgb(0xFBFFFE), path, radius=0.014, steps=6, caps=False)
    for z in (H * 0.38, H * 0.62):
        b.box('gloss', srgb(0xFBFFFE), (0, -ry * 0.98, z), (rx * 0.5, 0.012, 0.012), bevel=0.004, segments=1)
    # tall red coral, moray eel, bright fish, bubbles, mounted proud of the glass
    soft_coral(b, (-rx * 0.4, -ry * 0.7, collar), H * 0.52, srgb(0xE23B3B), n=6, spread=0.2, seed=1)
    soft_coral(b, (-rx * 0.4, -ry * 0.7, collar), H * 0.32, srgb(0xFF6B4A), n=4, spread=0.14, seed=5)
    moray_eel(b, (rx * 0.42, -ry * 0.5, collar + 0.1), 1.6, srgb(0x9A7A2E), seed=3)
    fish_colors = [GOLD, CORAL_ORANGE, GOLD2, srgb(0xFF5C72), srgb(0x4FD6C8)]
    for i in range(5):
        fx = -rx * 0.6 + i * (rx * 1.2 / 4)
        fz = collar + 0.5 + (i % 3) * (H - 2 * collar - 1.0) / 2.5
        small_fish(b, (fx, -ry * 0.78 + 0.05 * (i % 2), fz), 0.26 + 0.04 * (i % 2), fish_colors[i],
                   facing=(0.4 * (1 if i % 2 else -1), -1, 0.1))
    for i in range(6):
        bubble(b, (rx * 0.3 + 0.03 * i, -ry * 0.8 + 0.02 * i, collar + 0.3 + i * 0.4), 0.022 + i * 0.004)
    # the game's round red 'blocked' sign, dead centre
    sign_r, sign_z = 0.65, H * 0.52
    b.lathe('paint', CREAM, [(0.0, -0.02), (sign_r * 0.96, -0.015), (sign_r, 0.0), (sign_r * 0.96, 0.015)],
            center=(0, -ry * 0.9, sign_z), axis='Y', steps=24)
    blocked_x(b, (0, -ry * 0.92, sign_z), sign_r * 0.92)
    obj = b.finish()
    return obj, (W, D, H)


def round_window(b, finish, tint, center, radius, bulge, steps=20, bands=8):
    """A domed glass cap bulging along local -Y from `center`, radially symmetric in the XZ plane."""
    cx, cy, cz = center
    rings = []
    for i in range(bands + 1):
        t = i / bands
        theta = t * math.pi / 2
        y = cy - bulge * math.sin(theta)
        r = radius * math.cos(theta)
        rings.append([(cx + r * math.cos(a), y, cz + r * math.sin(a)) for a in (TAU * k / steps for k in range(steps))])
    b.loft(finish, tint, rings, caps=True)


def build_wall_b():
    """Go-around: a round research submarine, bright orange and white, standing on a short coral
    rock, one huge domed window glowing warm with a diver's silhouette waving inside, two stabilizer
    fins, two lamps, and the round white 'blocked' board with a red cross in front."""
    name = 'aquarium_wall_b'
    b = B(name)
    W, D, H = 2.3, 2.3, 3.5
    R = W / 2
    rock_h = 0.45
    rx, ry = R - 0.05, R - 0.1
    steps = 16
    rings, tints = [], []
    for z, rf in [(0.0, 1.0), (rock_h * 0.5, 1.1), (rock_h, 0.62)]:
        ring = [(math.cos(a) * rx * rf, math.sin(a) * ry * rf, z) for a in (TAU * k / steps for k in range(steps))]
        rings.append(ring)
        tints.append(lerp3(ROCK_DARK, ROCK, 0.5))
    b.loft('sand', ROCK, rings, caps=True, tints=tints)
    for i in range(4):
        seed = i * 3 + 1
        rng = random.Random(seed)
        a = rng.uniform(0, TAU)
        rr = (rx + ry) / 2 * rng.uniform(0.9, 1.1)
        pos = (math.cos(a) * rr, math.sin(a) * rr * (ry / rx), rng.uniform(0.05, rock_h - 0.1))
        tint = rng.choice([CORAL_PINK, CORAL_ORANGE, CORAL_SALMON])
        soft_coral(b, pos, rng.uniform(0.14, 0.22), tint, n=3, spread=0.1, seed=seed)

    bz = rock_h + 0.05
    body_h = H - rock_h - 0.1
    profile = [(0.0, 0.0), (R * 0.75, 0.04), (R * 0.97, 0.18), (R, 0.4), (R, body_h - 0.4), (R * 0.97, body_h - 0.18),
               (R * 0.75, body_h - 0.04), (0.0, body_h)]
    b.lathe('gloss', SUB_ORANGE, profile, center=(0, 0, bz), steps=24)
    band_z = bz + body_h * 0.5
    b.lathe('paint', SUB_WHITE, [(R * 1.01, -0.12), (R * 1.03, 0.12)], center=(0, 0, band_z), steps=24)
    for z_frac in (0.16, 0.5, 0.84):
        bolt_ring(b, (0, 0, bz + body_h * z_frac), R * 0.99, 14, SUB_ORANGE_DARK, bolt_r=0.018)

    # one huge domed window, glowing warm, with a diver's silhouette waving inside
    win_r = R * 0.8
    win_y = -R * 0.92
    win_z = bz + body_h * 0.55
    b.lathe('chrome', srgb(0xF2F0E8), [(win_r * 1.08, 0.03), (win_r * 1.22, 0.0), (win_r * 1.08, -0.03)],
            center=(0, win_y, win_z), axis='Y', steps=24)
    round_window(b, 'window', srgb(0xFFD88C), (0, win_y, win_z), win_r * 0.96, win_r * 0.7, steps=24, bands=10)
    diver_y = win_y - win_r * 0.3
    b.quad('paint', srgb(0x16233A), [(-0.05, diver_y, win_z - 0.12), (0.05, diver_y, win_z - 0.12),
                                      (0.05, diver_y, win_z + 0.16), (-0.05, diver_y, win_z + 0.16)])
    b.quad('paint', srgb(0x16233A), [(-0.16, diver_y, win_z + 0.08), (-0.05, diver_y, win_z + 0.02), (-0.05, diver_y, win_z + 0.1)])
    b.quad('paint', srgb(0x16233A), [(0.05, diver_y, win_z + 0.02), (0.18, diver_y, win_z + 0.18), (0.05, diver_y, win_z + 0.1)])
    b.lathe('paint', srgb(0x16233A), [(0.0, 0.0), (0.045, -0.02), (0.0, -0.06)], center=(0, diver_y, win_z + 0.2), axis='Y', steps=8)

    # two stabilizer fins at the base
    for sx in (-1, 1):
        fin = [(0.0, bz + 0.0), (sx * 0.75, bz + 0.2), (sx * 0.82, bz + 0.55), (sx * 0.15, bz + 0.62)]
        b.slab('gloss', SUB_ORANGE_DARK, [(x, z - bz) for x, z in fin], 0.08, center=(0, 0, bz), rotate=(math.radians(90), 0, 0))

    # two lamps, one each side of the window
    for sx in (-1, 1):
        b.lathe('lamp', srgb(0xFFE3A0), [(0.0, 0.0), (0.06, -0.016), (0.065, -0.04), (0.0, -0.06)],
                center=(sx * R * 0.78, -R * 0.7, bz + body_h * 0.78), axis='Y', steps=10)
    b.lathe('chrome', STEEL, [(0.0, 0), (0.05, 0.06), (0.0, 0.1)], center=(0, 0, bz + body_h + 0.02), steps=10)

    # the round white 'blocked' board with a red cross, in front, low and clear of the window
    board_r, board_y, board_z = 0.45, -R * 1.1, bz + 0.38
    b.lathe('paint', srgb(0xFAFAF8), [(0.0, -0.02), (board_r * 0.96, -0.015), (board_r, 0.0), (board_r * 0.96, 0.015)],
            center=(0, board_y, board_z), axis='Y', steps=24)
    blocked_x(b, (0, board_y - 0.02, board_z), board_r * 0.9)
    b.tube('steel', STEEL_D, [(0, -R * 0.8, board_z), (0, board_y, board_z)], radius=0.04, steps=8)
    obj = b.finish()
    return obj, (W, D, H)


# ------------------------------------------------------------------ smashable stack

def crate(b, center, half, tint, rot=0.0):
    """A loose plastic fish crate: body, a darker top lip, and a stripe band on the rotated front face."""
    cx, cy, cz = center
    hx, hy, hz = half
    b.box('plaster', tint, center, half, bevel=0.016, rotate=(0, 0, math.radians(rot)), segments=1)
    dark = darken(tint, 0.32)
    b.box('plaster', dark, (cx, cy, cz + hz - 0.013), (hx + 0.009, hy + 0.009, 0.013),
          bevel=0.006, rotate=(0, 0, math.radians(rot)), segments=1)
    a = math.radians(rot)
    nx, ny = -math.sin(a), math.cos(a)
    band = lighten(tint, 0.28)
    b.box('plaster', band, (cx + nx * (hy + 0.004), cy + ny * (hy + 0.004), cz - hz * 0.1),
          (hx * 0.86, 0.006, hz * 0.16), bevel=0.004, rotate=(0, 0, a), segments=1)


def starfish(b, center, r, tint, seed=0):
    """A flat 5-armed starfish, slightly domed in the middle, with small bump dots along each arm."""
    cx, cy, cz = center
    arms = 5
    outer, inner = [], []
    for i in range(arms):
        a = TAU * i / arms - math.pi / 2
        outer.append((math.cos(a) * r, math.sin(a) * r * 0.9))
        a2 = a + TAU / (arms * 2)
        inner.append((math.cos(a2) * r * 0.38, math.sin(a2) * r * 0.9 * 0.38))
    bottom = []
    for o, i_ in zip(outer, inner):
        bottom.append(o)
        bottom.append(i_)
    bottom_ring = [(cx + x, cy + y, cz) for x, y in bottom]
    top_ring = [(cx + x * 0.14, cy + y * 0.14, cz + r * 0.3) for x, y in bottom]
    b.loft('rubber', tint, [bottom_ring, top_ring], caps=True)
    for x, y in outer:
        bx, by = cx + x * 0.62, cy + y * 0.62
        b.lathe('rubber', darken(tint, 0.18), [(0.0, 0.0), (r * 0.07, r * 0.05)], center=(bx, by, cz + r * 0.12), steps=6)


def buoy(b, center, r, tint=BUOY_RED):
    """A round nautical buoy with a white band and a small loop on top."""
    cx, cy, cz = center
    b.lathe('gloss', tint, [(0.0, -r), (r * 0.85, -r * 0.5), (r, 0.0), (r * 0.85, r * 0.5), (0.0, r)], center=center, steps=14)
    b.lathe('paint', srgb(0xF2F0E8), [(r * 1.0, -0.02), (r * 1.02, 0.02)], center=center, steps=14)
    b.tube('chrome', STEEL, [(cx, cy, cz + r), (cx, cy, cz + r * 1.3)], radius=r * 0.08, steps=6)


def build_stack():
    """Smashable: a stack of turquoise and yellow fish crates with an orange starfish and a red buoy
    on top, bold enough it invites a smash."""
    name = 'aquarium_stack'
    b = B(name)
    W, H, D = 2.0, 1.15, 0.9
    crate(b, (-0.5, 0.05, 0.17), (0.27, 0.22, 0.17), CRATE_TEAL, rot=-7)
    crate(b, (-0.46, -0.02, 0.48), (0.22, 0.19, 0.145), CRATE_YELLOW, rot=10)
    crate(b, (0.55, -0.08, 0.17), (0.28, 0.23, 0.17), CRATE_YELLOW, rot=6)
    crate(b, (0.58, 0.18, 0.12), (0.18, 0.16, 0.12), CRATE_TEAL, rot=-11)
    crate(b, (0.02, 0.1, 0.58), (0.24, 0.2, 0.16), CRATE_TEAL, rot=-3)
    starfish(b, (-0.12, 0.14, 0.75), 0.22, STARFISH_ORANGE, seed=2)
    buoy(b, (0.22, 0.08, 0.91), 0.17)
    for sx in (-1, 1):
        soft_coral(b, (sx * W * 0.4, -0.3, 0.0), 0.2, CORAL_PINK, n=3, spread=0.1, seed=int(sx) + 9)
    obj = b.finish()
    return obj, (W, D, H)


def build_stack_piece(suffix, kind):
    name = f'aquarium_stack_piece_{suffix}'
    b = B(name)
    if kind == 'crate':
        crate(b, (0, 0, 0), (0.2, 0.17, 0.165), CRATE_TEAL, rot=8)
        size = (0.4, 0.34, 0.33)
    elif kind == 'ice':
        starfish(b, (0, 0, 0), 0.22, STARFISH_ORANGE, seed=4)
        size = (0.44, 0.44, 0.14)
    else:
        buoy(b, (0, 0, 0), 0.15)
        size = (0.3, 0.3, 0.4)
    obj = b.finish()
    return obj, size


# ------------------------------------------------------------------ crawl tunnel

CRAWL_W, CRAWL_LEN = 6.9, 1.5
CRAWL_RISER_X = CRAWL_W / 2 - 0.1
CRAWL_SPINE_Z = 2.0


def crawl_rib_profile(steps=9):
    """One flank of a bent ship's rib: x holds at the riser (outside the clear zone) until height
    1.55, then eases in to the keel at the spine, so the clear zone over the lanes is never pinched."""
    lo, hi = 1.55, CRAWL_SPINE_Z - 0.08
    pts = []
    for i in range(steps + 1):
        z = CRAWL_SPINE_Z * i / steps
        if z <= lo:
            frac = 0.0
        elif z >= hi:
            frac = 1.0
        else:
            u = (z - lo) / (hi - lo)
            frac = 3 * u ** 2 - 2 * u ** 3
        pts.append((CRAWL_RISER_X * (1 - frac), z))
    return pts


def net_patch(b, x, y0, y1, z_top, sag, tint=NET_ROPE):
    """A loose draped net corner between two rib positions, double-sided so it reads from both flanks."""
    top_a, top_b = Vector((x, y0, z_top)), Vector((x, y1, z_top))
    low = Vector((x - sag * 0.4, (y0 + y1) / 2, z_top - sag))
    b.quad('weave', tint, [top_a, top_b, low])
    b.quad('weave', tint, [low, top_b, top_a])


def float_ball(b, center, radius=0.06, tint=ORANGE_FLOAT):
    b.lathe('gloss', tint, [(0.0, -radius), (radius, -radius * 0.2), (radius * 0.75, radius * 0.55), (0.0, radius)],
            center=center, steps=8)


def hull_planks(b, y0, y1, profile, side, tint1, tint2, thickness=0.02, outset=0.03, gap=0.012):
    """Short overlapping strakes laid lengthwise between two ribs, following the rib's curve, with a
    narrow gap between each board."""
    cy = (y0 + y1) / 2
    hy = (y1 - y0) / 2 - gap
    for i in range(len(profile) - 1):
        x0, z0 = profile[i]
        x1, z1 = profile[i + 1]
        dx, dz = side * (x1 - x0), z1 - z0
        length = math.hypot(dx, dz)
        if length < 1e-6:
            continue
        theta = math.atan2(-dz, dx)
        mx = side * ((x0 + x1) / 2 + outset)
        mz = (z0 + z1) / 2
        tint = tint1 if i % 2 == 0 else tint2
        b.box('timber', tint, (mx, cy, mz), (length / 2 + gap * 0.3, hy, thickness / 2),
              rotate=(0, theta, 0), bevel=0.004, segments=1)


def build_crawl():
    """One 1.5m module of a sunken wooden ship's hull: bent dark ribs every metre, planked strakes
    with gaps and a crust of barnacles draped between them, a hanging net with orange floats, and
    small lamps, left open between the ribs so she stays in view."""
    name = 'aquarium_crawl'
    b = B(name)
    rib_ys = (0.3, 1.1)
    half_profile = crawl_rib_profile()

    def rib_path(y):
        left = [(-x, z) for x, z in half_profile]
        right = list(reversed(half_profile))[1:]
        return [(x, y, z) for x, z in left] + [(x, y, z) for x, z in right]

    coarse_profile = crawl_rib_profile(steps=4)
    for y in rib_ys:
        b.tube('timber', WEATHERED, rib_path(y), radius=0.08, steps=10, caps=False)
        for sx in (-1, 1):
            for frac in (0.6,):
                idx = round(frac * (len(half_profile) - 1))
                x, z = half_profile[idx]
                b.lathe('sand', BARNACLE, [(0.0, 0.0), (0.03, 0.014), (0.02, 0.03), (0.0, 0.038)],
                        center=(sx * (x + 0.05), y, z + 0.02), steps=7)
        b.lathe('steel', STEEL_D, [(0.08, 0), (0.09, 0.03), (0.07, 0.08)], center=(CRAWL_RISER_X, y, 0.0), steps=8)
        b.lathe('steel', STEEL_D, [(0.08, 0), (0.09, 0.03), (0.07, 0.08)], center=(-CRAWL_RISER_X, y, 0.0), steps=8)
    plank_colors = (TIMBER, TIMBER2)
    for sx in (-1, 1):
        hull_planks(b, -0.25, rib_ys[0], coarse_profile, sx, *plank_colors)
        hull_planks(b, rib_ys[0], rib_ys[1], coarse_profile, sx, *plank_colors)
        hull_planks(b, rib_ys[1], CRAWL_LEN + 0.25, coarse_profile, sx, *plank_colors)
    mid_y = (rib_ys[0] + rib_ys[1]) / 2
    bulb_row(b, (-CRAWL_RISER_X * 0.7, mid_y, CRAWL_SPINE_Z - 0.15), (CRAWL_RISER_X * 0.7, mid_y, CRAWL_SPINE_Z - 0.15),
              0.55, tint=srgb(0xFFCE63), size=0.028)
    # Strips of light under the hull. Without them it is a black lid over her at night.
    for sx in (-1, 1):
        b.tube('neon', srgb(0x2C9C96), [(sx * 1.25, 0.0, CRAWL_SPINE_Z - 0.17), (sx * 1.25, CRAWL_LEN, CRAWL_SPINE_Z - 0.17)], 0.03, steps=6, caps=False)
    for sx in (-1, 1):
        net_patch(b, sx * CRAWL_RISER_X * 0.72, rib_ys[0], rib_ys[1], CRAWL_SPINE_Z - 0.3, 0.22)
        float_ball(b, (sx * CRAWL_RISER_X * 0.6, mid_y, CRAWL_SPINE_Z - 0.55))
    for sx in (-1, 1):
        soft_coral(b, (sx * CRAWL_RISER_X * 0.94, 0.1, 0.0), 0.26, CORAL_PINK if sx < 0 else CORAL_ORANGE, n=2, spread=0.1, seed=int(sx) + 3)
    obj = b.finish()
    return obj, (CRAWL_W, CRAWL_LEN, CRAWL_SPINE_Z)


def build_crawl_front():
    """Entrance frame for the sunken ship's crawl tunnel: a stout timber arch holding a hazard-striped
    black panel full width, glowing white chevrons pointing down, and a LOW sign, matching the
    'duck here' language of every other place."""
    name = 'aquarium_crawl_front'
    b = B(name)
    W, _D, LOW, TOP = 6.6, 0.4, 1.42, 2.15
    depth = 0.35
    radius = 0.11
    profile = crawl_rib_profile()
    left = [(-x, z) for x, z in profile]
    right = list(reversed(profile))[1:]
    path = [(x, 0.0, z) for x, z in left] + [(x, 0.0, z) for x, z in right]
    b.tube('timber', WEATHERED, path, radius, steps=12, caps=True)
    for sx in (-1, 1):
        b.lathe('sand', BARNACLE, [(0.0, 0.0), (0.045, 0.02), (0.03, 0.045), (0.0, 0.055)],
                center=(sx * CRAWL_RISER_X, 0.0, 0.06), steps=8)
    panel_w, panel_bot, panel_top = W - 0.5, LOW - 0.35, TOP - 0.1
    panel_cz = (panel_bot + panel_top) / 2
    panel_h = panel_top - panel_bot
    panel_y = -depth / 2 - 0.04
    b.box('paint', NAVY, (0.0, panel_y + 0.04, panel_cz), (panel_w / 2, 0.04, panel_h / 2), bevel=0.012)
    n_chev = 5
    gap = panel_w / (n_chev + 0.4)
    for i in range(n_chev):
        cx = -panel_w / 2 + gap * (i + 0.7)
        chevron(b, (cx, panel_y - 0.025, panel_bot + 0.18), gap * 0.92, 0.09, panel_h - 0.36, tint=WHITE_NEON)
    striped_board(b, panel_w + 0.1, 0.1, 0.03, (0.0, panel_y - 0.02, panel_top + 0.05), 0.24, [YELLOW, BLACKISH])
    striped_board(b, panel_w + 0.1, 0.1, 0.03, (0.0, panel_y - 0.02, panel_bot - 0.05), 0.24, [YELLOW, BLACKISH])
    bulb_row(b, (-panel_w / 2 - 0.05, panel_y - 0.03, panel_top + 0.05), (panel_w / 2 + 0.05, panel_y - 0.03, panel_top + 0.05), 0.62, size=0.03)
    sign_w, sign_h = 1.3, 0.46
    sign_z = TOP + 0.26
    sign_y = -depth / 2 - 0.05
    striped_board(b, sign_w, sign_h, 0.03, (0.0, sign_y, sign_z), 0.13, [YELLOW, BLACKISH])
    b.box('steel', STEEL_DK, (0.0, sign_y, sign_z), (sign_w / 2 + 0.03, 0.014, sign_h / 2 + 0.03), bevel=0.006, segments=1)
    simple_text(b, 'LOW', 0.26, 0.05, 0.01, 'paint', BLACKISH,
                Matrix.Translation((0.0, sign_y - 0.03, sign_z - 0.1)) @ Euler((math.radians(90), 0, 0)).to_matrix().to_4x4())
    bulb_row(b, (-sign_w / 2, sign_y - 0.02, sign_z + sign_h / 2 + 0.03), (sign_w / 2, sign_y - 0.02, sign_z + sign_h / 2 + 0.03), 0.18, size=0.018)
    obj = b.finish()
    return obj, (W, depth, TOP + 1.0)


# ------------------------------------------------------------------ boost pad

def build_pad_rim():
    """Boost pad rim: a brass ring with bolts, flush with the deck, framing the opening for the
    jellyfish bell to bulge through."""
    name = 'aquarium_pad_rim'
    b = B(name)
    R_out, R_in, h = 0.95, 0.8, 0.045
    profile = [(R_in, 0.0), (R_in, h * 0.7), (R_out * 0.97, h), (R_out, h * 0.55), (R_out, 0.015), (R_in * 1.02, 0.0)]
    b.lathe('chrome', BRASS, profile, steps=36, caps=False)
    bolt_ring(b, (0, 0, h * 0.55), (R_out + R_in) / 2, 20, darken(BRASS, 0.2), bolt_r=0.016, axis='Z')
    obj = b.finish()
    return obj, (R_out * 2, R_out * 2, h)


JELLY_AQUA = srgb(0x7FE8E0)


def build_pad_skin():
    """The bell itself: a smooth, round, glowing moon-jelly dome that bulges up through the rim and
    throws her skyward, aqua fading to pink, 24 small scallops at the rim, four rings on top."""
    name = 'aquarium_pad_skin'
    b = B(name)
    R = 0.78
    levels = [(-0.16, 0.06), (-0.08, 0.3), (-0.02, 0.62), (0.0, 1.0), (0.015, 0.78), (0.035, 0.32), (0.045, 0.04)]
    steps = 30
    rings, tints = [], []
    for z, rfrac in levels:
        radius = R * rfrac
        ring = [(math.cos(a) * radius, math.sin(a) * radius, z) for a in (TAU * k / steps for k in range(steps))]
        rings.append(ring)
        tints.append(lerp3(JELLY_PINK, JELLY_AQUA, max(0.0, 1 - abs(z) * 3)))
    b.loft('lamp', JELLY_AQUA, rings, caps=True, tints=tints)
    lobes = 24
    for i in range(lobes):
        a = TAU * i / lobes
        bx, by = math.cos(a) * R * 0.99, math.sin(a) * R * 0.99
        b.lathe('lamp', JELLY_PINK, [(0.0, 0.0), (0.028, -0.012), (0.032, -0.032), (0.0, -0.046)],
                center=(bx, by, 0.0), axis='Y', steps=6)
    for rfrac in (0.22, 0.42, 0.6, 0.78):
        rr = R * rfrac
        path = [(math.cos(a) * rr, math.sin(a) * rr, 0.01 - rfrac * 0.01) for a in (TAU * k / 20 for k in range(21))]
        b.tube('lamp', JELLY_WHITE, path, radius=0.012, steps=6, caps=False)
    obj = b.finish()
    obj.location = Vector((0, 0, 0.10))
    return obj, (R * 2, R * 2, 0.045 + 0.35)


# ------------------------------------------------------------------ skate-along wall

def board_point(z, lean, height):
    t = max(0.0, min(1.0, z / height))
    return lean * t ** 1.5


def board_profile(lean, height, steps=14):
    return [(board_point(height * i / steps, lean, height), height * i / steps) for i in range(steps + 1)]


def board_outline(lean, height, thick, steps=14):
    front = board_profile(lean, height, steps)
    back = [(x + thick, z) for x, z in front]
    return front + list(reversed(back))


def textured_board_mural(b, lean, height, length, steps=14):
    """The painted gadgets_aquarium_signs atlas, UV-mapped across the curved riding face so it reads
    as one ocean mural, continuing seamlessly into the next module."""
    half = length / 2
    white = (1.0, 1.0, 1.0)
    for i in range(steps):
        z0 = height * i / steps
        z1 = height * (i + 1) / steps
        x0, x1 = board_point(z0, lean, height) - 0.004, board_point(z1, lean, height) - 0.004
        v0, v1 = z0 / height, z1 / height
        b.quad('gadgets_aquarium_signs', white, [(x0, half, z0), (x0, -half, z0), (x1, -half, z1), (x1, half, z1)],
               uv=[(0.0, v0), (1.0, v0), (1.0, v1), (0.0, v1)])


def build_board():
    """One 3.5m module of a skate-along wall: one smooth curved surface carrying the painted
    gadgets_aquarium_signs ocean mural, a thick glowing white rim top and bottom, backed by a steel
    frame anchored below the deck."""
    name = 'aquarium_board'
    b = B(name)
    LEN, HEIGHT, LEAN, THICK = 3.5, 3.3, 0.75, 0.06
    b.slab('paint', srgb(0xF2F2F0), board_outline(LEAN, HEIGHT, THICK), LEN, center=(0, 0, 0), bevel=0.014)
    textured_board_mural(b, LEAN, HEIGHT, LEN)
    curve = board_profile(LEAN, HEIGHT, steps=7)
    bottom_xz, top_xz, mid_xz = curve[0], curve[-1], curve[3]
    for (x, z), glow_dz in ((bottom_xz, 0.08), (top_xz, -0.08)):
        b.tube('paint', srgb(0xFAFAF8), [(x, 0.02, z), (x, LEN - 0.02, z)], radius=0.05, steps=10, caps=False)
        b.tube('neon', srgb(0xFAFAF8), [(x, 0.02, z + glow_dz), (x, LEN - 0.02, z + glow_dz)], radius=0.018, steps=8, caps=False)
    frame_x = 1.5
    top_x, top_z = top_xz[0], top_xz[1] - 0.1
    mid_x, mid_z = mid_xz
    for oy in (0.3, LEN / 2, LEN - 0.3):
        b.tube('steel', STEEL_D, [(top_x, oy, top_z), (frame_x, oy, top_z - 0.3)], radius=0.035, steps=8)
        b.tube('steel', STEEL_D, [(frame_x, oy, top_z - 0.3), (frame_x, oy, -3.4)], radius=0.045, steps=8)
        b.tube('steel', STEEL_DK, [(mid_x, oy, mid_z), (frame_x, oy, mid_z)], radius=0.03, steps=8)
    obj = b.finish()
    return obj, (frame_x * 2, LEN, HEIGHT)


def build_board_end():
    """End post for the skate-along wall, matching the panel's leaning profile, with a warm lamp strip
    down its length and a white cap."""
    name = 'aquarium_board_end'
    b = B(name)
    HEIGHT, LEAN = 3.3, 0.75
    curve = board_profile(LEAN, HEIGHT, steps=7)
    b.tube('steel', STEEL_D, [(x, -0.03, z) for x, z in curve], radius=0.05, steps=10)
    b.tube('steel', STEEL_D, [(x, 0.03, z) for x, z in curve], radius=0.05, steps=10)
    for x, z in curve[::2]:
        b.tube('steel', STEEL_DK, [(x, -0.03, z), (x, 0.03, z)], radius=0.03, steps=6)
    b.tube('lamp', srgb(0xFFE3A0), [(x, 0.0, z) for x, z in curve], radius=0.02, steps=8, caps=False)
    b.lathe('paint', srgb(0xFAFAF8), [(0.0, 0), (0.07, 0.01), (0.08, 0.04), (0.06, 0.06)], center=(curve[-1][0], 0, curve[-1][1]), steps=10)
    b.box('steel', STEEL_DK, (curve[0][0], 0, 0.01), (0.1, 0.1, 0.01), bevel=0.01, segments=1)
    obj = b.finish()
    return obj, (1.5 * 2, 0.4, HEIGHT)


# ------------------------------------------------------------------ walking mover

def penguin_body(b, origin, scale, back_tint, hat_tint):
    """A chubby penguin, white all around but for his back. A lifebuoy in the colours of an obstacle, which glows after dark,
    and a beanie keep him visible from every side."""
    ox, oy, oz = origin
    s = scale
    before = set(b.bm.faces)
    b.lathe('paint', PENGUIN_WHITE, [(0.0, 0.03 * s), (0.17 * s, 0.035 * s), (0.25 * s, 0.12 * s), (0.275 * s, 0.27 * s), (0.255 * s, 0.42 * s), (0.205 * s, 0.54 * s),
                                     (0.188 * s, 0.62 * s), (0.195 * s, 0.71 * s), (0.165 * s, 0.81 * s), (0.09 * s, 0.88 * s), (0.0, 0.9 * s)], center=origin, steps=20)
    recolor_facing(b, before, back_tint, direction=(0, 1, 0.1), threshold=0.12)
    b.lathe('paint', PENGUIN_BEAK, [(0.0, 0.04 * s), (0.085 * s, 0.0), (0.065 * s, -0.09 * s), (0.0, -0.23 * s)], center=(ox, oy - 0.17 * s, oz + 0.66 * s), axis='Y', steps=10)
    for side in (-1, 1):
        # Far enough around the head to be seen from the side.
        turn = side * math.radians(58)
        ex, ey = ox + 0.185 * s * math.sin(turn), oy - 0.185 * s * math.cos(turn)
        b.lathe('gloss', BLACKISH, [(0.0, -0.045 * s), (0.04 * s, -0.025 * s), (0.048 * s, 0.0), (0.0, 0.045 * s)], center=(ex, ey, oz + 0.72 * s), axis='Y', steps=10)

    # Eight pieces of a ring, red and white in turn.
    ring, tube = 0.29 * s, 0.066 * s
    for k in range(8):
        arc = [TAU * (k + t / 3) / 8 for t in range(4)]
        finish, tint = ('neon', darken(hat_tint, 0.35)) if k % 2 == 0 else ('lamp', darken(PENGUIN_WHITE, 0.55))
        b.tube(finish, tint, [(ox + ring * math.cos(a), oy + ring * math.sin(a), oz + 0.33 * s) for a in arc], radius=tube, steps=7, caps=False)

    b.lathe('cloth', hat_tint, [(0.19 * s, 0.0), (0.185 * s, 0.05 * s), (0.13 * s, 0.13 * s), (0.0, 0.17 * s)], center=(ox, oy, oz + 0.78 * s), steps=16)
    b.lathe('cloth', PENGUIN_WHITE, [(0.185 * s, 0.0), (0.212 * s, 0.01 * s), (0.212 * s, 0.055 * s), (0.185 * s, 0.065 * s)], center=(ox, oy, oz + 0.76 * s), steps=16, caps=False)
    b.lathe('lamp', PENGUIN_WHITE, [(0.0, -0.06 * s), (0.045 * s, -0.04 * s), (0.062 * s, 0.0), (0.045 * s, 0.04 * s), (0.0, 0.06 * s)], center=(ox, oy, oz + 0.97 * s), steps=8)


def penguin_limbs(b, origin, scale, back_tint, hip_z, side):
    """One side's foot + flipper for a single penguin, built relative to the shared hip pivot at `hip_z`."""
    ox, oy, oz = origin
    s = scale
    b.box('paint', PENGUIN_BEAK, (ox + side * 0.11 * s, oy - 0.09 * s, 0.025 * s - hip_z), (0.075 * s, 0.14 * s, 0.022 * s),
          rotate=(0, 0, side * math.radians(16)), bevel=0.01 * s, segments=1)
    shoulder = 0.54 * s - hip_z
    rings = []
    for i in range(5):
        t = i / 4
        chord, thick = 0.15 * s * (1 - 0.45 * t), 0.02 * s * (1 - t) + 0.008 * s
        x, z = ox + side * (0.2 * s + 0.2 * s * t), shoulder - 0.27 * s * t
        rings.append([(x, oy - chord * 0.4, z), (x, oy, z + thick), (x, oy + chord * 0.6, z), (x, oy, z - thick)])
    b.loft('paint', back_tint, rings)


# From the head of the line to its end: place along the way they walk, size, back and beanie. The chick at the end is grey.
PENGUIN_LINE = [
    (-0.76, 0.98, NAVY, RED), (-0.14, 0.94, NAVY, RED), (0.47, 0.98, NAVY, RED), (0.96, 0.6, srgb(0x6E7A86), YELLOW),
]


def build_mover():
    """Walks sideways into a lane: three chubby penguins on their way to the pool with lifebuoys and beanies, and a chick that
    hurries after them. Feet and flippers split into two children that swing against each other."""
    name = 'aquarium_mover'
    b = B(name)
    hip_z = 0.3
    for y, scale, back, hat in PENGUIN_LINE:
        penguin_body(b, (0.0, y, 0.0), scale, back, hat)
    obj = b.finish()

    for suffix, side in (('left', -1), ('right', 1)):
        limbs = B(f'{name}_{suffix}')
        for y, scale, back, _ in PENGUIN_LINE:
            penguin_limbs(limbs, (0.0, y, 0.0), scale, back, hip_z, side)
        limb_obj = limbs.finish(parent=obj)
        limb_obj.location = Vector((0, 0, hip_z))
    return obj, (0.9, 2.2, 0.95)


# ------------------------------------------------------------------ starting arch

def text_mesh(text, size, extrude, bevel=0.012, bevel_res=1):
    bpy.ops.object.text_add()
    obj = bpy.context.object
    obj.data.body = text
    obj.data.font = bpy.data.fonts.load(str(FONT))
    obj.data.size = size
    obj.data.extrude = extrude
    obj.data.bevel_depth = bevel
    obj.data.resolution_u = 3
    obj.data.bevel_resolution = bevel_res
    obj.data.align_x = 'CENTER'
    obj.data.align_y = 'BOTTOM'
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.convert(target='MESH')
    return obj


def cap_height_ratio():
    """Measured cap height of the font at text.size == 1.0, so callers can hit an exact metre height."""
    obj = text_mesh('H', 1.0, 0.02, bevel=0.0, bevel_res=0)
    height = max(v[1] for v in obj.bound_box) - min(v[1] for v in obj.bound_box)
    bpy.data.objects.remove(obj, do_unlink=True)
    return height


def _text_matrix(text_obj, translate, rotate, scale):
    world = text_obj.matrix_world.copy()
    return Matrix.Translation(Vector(translate)) @ Euler(rotate).to_matrix().to_4x4() @ Matrix.Scale(scale, 4) @ world


def merge_channel_text(build, text_obj, finishes, translate=(0, 0, 0), rotate=(0, 0, 0), scale=1.0):
    """Merges a converted text mesh with per-face finishes: 'cap' (front/back), 'return' (side wall), 'bevel' (rim)."""
    mesh = text_obj.data
    mat = _text_matrix(text_obj, translate, rotate, scale)
    slots = {key: build._slot(finish) for key, (finish, _) in finishes.items()}
    bm = build.bm
    vmap = {}
    for poly in mesh.polygons:
        nz = abs(poly.normal.z)
        key = 'cap' if nz > 0.88 else ('return' if nz < 0.2 else 'bevel')
        finish, tint = finishes[key]
        face_verts = []
        for li in poly.loop_indices:
            vi = mesh.loops[li].vertex_index
            if vi not in vmap:
                co = mat @ mesh.vertices[vi].co
                vmap[vi] = bm.verts.new(co)
            face_verts.append(vmap[vi])
        try:
            face = bm.faces.new(face_verts)
        except ValueError:
            continue
        face.material_index = slots[key]
        face.smooth = key == 'bevel'
        for loop in face.loops:
            loop[build.tint] = (*tint, 1)
    world_bbox = [mat @ Vector(c) for c in text_obj.bound_box]
    bpy.data.objects.remove(text_obj, do_unlink=True)
    xs = [v.x for v in world_bbox]
    return {'x0': min(xs), 'x1': max(xs)}


def sailor_cap(b, center, r=0.4, h=0.26, tint=srgb(0xF2F0E8), band_tint=NAVY):
    """A small round sailor cap resting on the octopus's head."""
    b.lathe('paint', tint, [(r * 0.8, 0.0), (r, 0.04), (r * 0.94, h * 0.7), (r * 0.76, h)], center=center, steps=18)
    cx, cy, cz = center
    b.lathe('paint', band_tint, [(r * 0.96, h * 0.1), (r * 1.03, h * 0.16)], center=(cx, cy, cz), steps=18)


def octo_tentacle(b, side, pillar_x, base, tip_y, tip_z, tint_base, tint_tip, sucker_tint, phase,
                   s_amp=0.4, s_waves=1.2, r0=0.21, r1=0.035, steps=24, csteps=12, safe_z=6.3):
    """One smooth round tentacle flowing in an S-curve from `base` (at the head, above `safe_z`) down
    to height `tip_z` near its pillar's foot. x holds at `side * pillar_x` (outside the clear zone)
    for every height below `safe_z`, and only eases toward the head's base above that height, so the
    clear zone over the lanes is never pinched; the body tapers from r0 to r1, graded coral-red to
    pink, with pale suckers along its inside face. Returns the tip point."""
    bx, by, bz = base
    tx = side * pillar_x
    pts, radii = [], []
    for i in range(steps + 1):
        t = i / steps
        z = bz + (tip_z - bz) * t
        if z >= safe_z and bz > safe_z:
            u = (z - safe_z) / (bz - safe_z)
            frac = 3 * u ** 2 - 2 * u ** 3
        else:
            frac = 0.0
        x = tx + (bx - tx) * frac
        wave = s_amp * math.sin(t * math.pi * s_waves + phase) * math.sin(t * math.pi)
        y = by + (tip_y - by) * t + wave
        pts.append((x, y, z))
        radii.append(r0 + (r1 - r0) * t)
    rings, tints = [], []
    for (x, y, z), r, t in zip(pts, radii, (i / steps for i in range(steps + 1))):
        rings.append([(x + math.cos(a) * r, y + math.sin(a) * r, z) for a in (TAU * k / csteps for k in range(csteps))])
        tints.append(lerp3(tint_base, tint_tip, t))
    b.loft('gloss', tint_base, rings, caps=True, tints=tints)
    for i in range(4, steps - 1, 5):
        x, y, z = pts[i]
        r = radii[i]
        b.lathe('gloss', sucker_tint, [(0, 0), (r * 0.58, r * 0.2), (r * 0.65, r * 0.05), (r * 0.26, -r * 0.1)],
                center=(x, y - r * 0.88, z), axis='Y', steps=6)
    return pts[-1]


def build_arch():
    """Starting gate: a giant friendly octopus sits on the beam between two white-and-teal striped
    pillars, its eight round, smooth, coral-to-pink tentacles flowing in S-curves alongside them (not
    hiding them), pale suckers showing on the inside face; two tentacles hold a glowing 'START' sign.
    Clear of x +-4.3 below z=6.2, pillars outside x +-4.9, bases down to z=-3.6."""
    name = 'aquarium_arch'
    b = B(name)
    TENT_BASE = srgb(0xE8503C)
    TENT_TIP = srgb(0xFFAFC9)
    TENT_DARK = srgb(0x8A3A58)
    SUCKER = srgb(0xFFE3D0)
    pillar_x = 5.3
    pillar_bot, pillar_top = -3.5, 6.6
    head_r = 1.4
    head_z = pillar_top + head_r
    beam_z = 5.3

    for side in (-1, 1):
        striped_post(b, (side * pillar_x, 0.3, pillar_bot), pillar_top - pillar_bot, radius=0.34,
                     colors=(srgb(0xF2F0E8), TEAL), band=0.55)
        b.lathe('sand', ROCK, [(0.0, -0.3), (0.95, -0.1), (1.0, 0.5), (0.7, 0.85)], center=(side * pillar_x, 0.3, pillar_bot), steps=14)
        rng = random.Random(side + 11)
        for i in range(2):
            a = rng.uniform(0, TAU)
            rr = rng.uniform(0.5, 0.85)
            pos = (side * pillar_x + math.cos(a) * rr, 0.3 + math.sin(a) * rr * 0.6, pillar_bot + 0.55)
            tint = rng.choice([CORAL_PINK, CORAL_ORANGE, CORAL_SALMON])
            if rng.random() < 0.4:
                brain_coral(b, pos, rng.uniform(0.14, 0.22), tint, seed=side * 7 + i)
            else:
                soft_coral(b, pos, rng.uniform(0.2, 0.34), tint, n=4, spread=0.14, seed=side * 7 + i)

    # eight tentacles, four flowing alongside each pillar; the frontmost pair reach in to hold the sign
    sign_ends = {}
    for side in (-1, 1):
        for k in range(4):
            phase = k * 1.3 + (0.4 if side < 0 else -0.4)
            base = (side * head_r * 0.6, 0.1 - head_r * 0.6, head_z - head_r * 0.7 - k * 0.1)
            tip_z = pillar_bot + 1.0 + k * 0.5
            tip = octo_tentacle(b, side, pillar_x, base, 0.3, tip_z, TENT_BASE, TENT_TIP, SUCKER, phase,
                                 s_amp=0.3 + k * 0.08, s_waves=1.0 + k * 0.1)
            if k == 0:
                sign_ends[side] = tip

    # the sign, held by the two nearest tentacle tips
    beam_half = 2.5
    b.tube('steel', STEEL_D, [(-beam_half, 0.1, beam_z - 0.2), (beam_half, 0.1, beam_z - 0.2)], radius=0.05, steps=10)
    for side in (-1, 1):
        b.tube('gloss', TENT_TIP, [sign_ends[side], (side * beam_half * 1.05, 0.2, beam_z)], radius=0.1, steps=8)
    letters_h = 1.1
    ratio = cap_height_ratio()
    text_size = letters_h / ratio
    word = text_mesh('START', text_size, 0.1, bevel=0.018, bevel_res=1)
    finishes = {'cap': ('neon', srgb(0xFFE9C0)), 'return': ('paint', TENT_DARK), 'bevel': ('neon', GOLD)}
    box_info = merge_channel_text(b, word, finishes, translate=(0, -0.1, beam_z), rotate=(math.radians(90), 0, 0), scale=1.0)
    bulb_row(b, (box_info['x0'] - 0.1, -0.12, beam_z + letters_h + 0.08), (box_info['x1'] + 0.1, -0.12, beam_z + letters_h + 0.08),
             0.26, tint=GOLD2, axis='Y')

    # the head: a big smooth friendly mantle sitting on top of the beam, with big eyes, a smile and a cap
    rings, tints = [], []
    bands_z = 20
    for i in range(bands_z + 1):
        zf = i / bands_z
        theta = zf * math.pi / 2
        z = head_z - head_r + head_r * (1 - math.cos(theta))
        rf = math.sin(theta) if zf < 0.72 else math.sin(0.72 * math.pi / 2) * (1 - (zf - 0.72) / 0.28 * 0.65)
        r = head_r * max(0.06, rf)
        rings.append([(math.cos(a) * r, 0.1 + math.sin(a) * r * 0.85, z) for a in (TAU * k / 28 for k in range(28))])
        tints.append(lerp3(TENT_DARK, TENT_BASE, min(1.0, zf * 1.6)))
    b.loft('gloss', TENT_BASE, rings, caps=True, tints=tints)
    sailor_cap(b, (0.0, 0.1 - head_r * 0.15, head_z + head_r * 0.62))
    for sx in (-1, 1):
        ex, ey, ez = sx * head_r * 0.42, 0.1 - head_r * 0.78, head_z + head_r * 0.05
        b.lathe('gloss', srgb(0xFFFFFF), [(0.0, 0.0), (0.24, 0.1), (0.27, 0.0), (0.0, -0.2)], center=(ex, ey, ez), axis='Y', steps=18)
        b.lathe('paint', srgb(0x1A1A1E), [(0.0, 0.0), (0.14, 0.065)], center=(ex, ey - 0.08, ez + 0.01), axis='Y', steps=14)
        b.box('gloss', srgb(0xFFFFFF), (ex - 0.04, ey - 0.15, ez + 0.065), (0.038, 0.02, 0.038), bevel=0.01, segments=1)
    smile = [(math.sin(t) * 0.32, 0.1 - head_r * 0.95, head_z - head_r * 0.3 - math.cos(t) * 0.08)
             for t in (i / 8 * math.pi - math.pi / 2 for i in range(9))]
    b.tube('paint', TENT_DARK, smile, radius=0.025, steps=8, caps=False)

    rng = random.Random(42)
    for side in (-1, 1):
        for i in range(4):
            t = i / 3
            x = side * pillar_x * (1 - t * 0.4)
            z = pillar_bot + (head_z - pillar_bot) * (0.2 + t * 0.7) + rng.uniform(-0.3, 0.3)
            y = 0.7 + rng.uniform(-0.2, 0.5)
            bubble(b, (x, y, z), rng.uniform(0.06, 0.17), tint=srgb(0xEAFBFA))
    obj = b.finish()
    return obj, (pillar_x * 2, 2.0, head_z + head_r - pillar_bot)


# ------------------------------------------------------------------ pipeline

BUILDERS = [
    ('aquarium_barrier_a', build_barrier_a),
    ('aquarium_barrier_b', build_barrier_b),
    ('aquarium_barrier_wide', build_barrier_wide),
    ('aquarium_gate_a', build_gate_a),
    ('aquarium_gate_wide', build_gate_wide),
    ('aquarium_wall_a', build_wall_a),
    ('aquarium_wall_b', build_wall_b),
    ('aquarium_stack', build_stack),
    ('aquarium_stack_piece_a', lambda: build_stack_piece('a', 'crate')),
    ('aquarium_stack_piece_b', lambda: build_stack_piece('b', 'ice')),
    ('aquarium_stack_piece_c', lambda: build_stack_piece('c', 'float')),
    ('aquarium_crawl', build_crawl),
    ('aquarium_crawl_front', build_crawl_front),
    ('aquarium_pad_rim', build_pad_rim),
    ('aquarium_pad_skin', build_pad_skin),
    ('aquarium_board', build_board),
    ('aquarium_board_end', build_board_end),
    ('aquarium_mover', build_mover),
    ('aquarium_arch', build_arch),
]

ONLY = None
MODE = 'build'
if '--' in sys.argv:
    args = sys.argv[sys.argv.index('--') + 1:]
    MODE = args[0] if args else 'build'
    if len(args) > 1:
        ONLY = set(args[1:])


# Points inside these models are black. Simplified for phones, that would spread over beaks and lips.
SOFT_SHADE = {'aquarium_gate_wide', 'aquarium_mover'}
DARKEST = 0.5


def soften_shade(obj):
    for loop in obj.data.color_attributes['Col'].data:
        r, g, b, shade = loop.color
        loop.color = (r, g, b, max(shade, DARKEST))


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    objects = []
    sizes = {}
    for name, fn in BUILDERS:
        if ONLY and name not in ONLY:
            continue
        obj, size = fn()
        objects.append(obj)
        sizes[name] = size
        print(f'BUILT {name} size={tuple(round(s, 3) for s in size)}', file=sys.stderr)

    tris = triangles([o for obj in objects for o in (obj, *obj.children_recursive)])
    for obj in objects:
        total = tris.get(obj.name, 0) + sum(tris.get(c.name, 0) for c in obj.children_recursive)
        print(f'TRIS {obj.name} {total}', file=sys.stderr)

    def target_z(size):
        return size[2] * 0.4

    if MODE == 'preview':
        cursor = 0.0
        slots = {}
        for obj in objects:
            size = sizes[obj.name]
            cursor += max(size) * 0.6 + 4.0
            obj.location.x = cursor
            slots[obj.name] = cursor
            cursor += max(size) * 0.6 + 4.0
        studio()
        for obj in objects:
            size = sizes[obj.name]
            dist = max(4.0, max(size) * 2.1)
            render(str(RENDER / f'{obj.name}_prev.png'), (slots[obj.name], 0, target_z(size)), dist,
                   azimuth=-30, elevation=14, ground=(0.1, 0.2, 0.26))
        return

    everyone = [o for obj in objects for o in (obj, *obj.children_recursive)]
    for obj in objects:
        mine = [obj, *obj.children_recursive]
        for o in everyone:
            o.hide_render = o not in mine
        bake_occlusion(mine, floor=True)
        if obj.name in SOFT_SHADE:
            for o in mine:
                soften_shade(o)
    for o in everyone:
        o.hide_render = False
    export(OUT, objects)


main()
