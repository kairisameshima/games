"""Roller Rush environment kit: boardwalk props, palms and street furniture.

Run headless:
  /Applications/Blender.app/Contents/MacOS/Blender -b --python-exit-code 3 --python art/props.py -- [mode]
Modes: (none) = full build + bake + export + contact sheets.
       preview = build + quick renders only, no bake/export (fast iteration).
       <asset name> = build and render only that one asset.
"""
import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

import bmesh
import bpy
from mathutils import Matrix, Vector

from kit import ASSETS, Build, bake_occlusion, export, render, srgb, studio, triangles
from leaf import uv_rect

PREVIEW = Path('/tmp/rr-art/props')
OUT = ASSETS / 'props.glb'

# ---------------------------------------------------------------- palette --
CREAM = srgb(0xFFF1D8)
CORAL = srgb(0xFA674E)
ROSE = srgb(0xFF436A)
GOLD = srgb(0xFFB32D)
TEAL = srgb(0x21CDD0)
DEEP_TEAL = srgb(0x14808C)
NAVY = srgb(0x293055)
PLUM = srgb(0x5A3566)
TIMBER = srgb(0xB98A5E)
TIMBER2 = srgb(0x9A6B47)
WEATHERED = srgb(0xA89880)
FOLIAGE = srgb(0x4F8F3A)
FOLIAGE2 = srgb(0x7FB04A)
BLEACHED = srgb(0x9DB56A)
TRUNK_TAN = srgb(0xC9AD86)
DEAD_TAN = srgb(0xBFA06C)
CONCRETE = srgb(0xC9C3B7)
IRON = srgb(0x2B2E33)
CANVAS = srgb(0xF4ECDD)

TAU = 2 * math.pi


def rng_for(seed: int) -> random.Random:
    return random.Random(seed)


def lerp3(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


def scale3(c, k):
    return tuple(min(1.0, x * k) for x in c)


# --------------------------------------------------------------- geometry --

def frame_from_dir(origin: Vector, dirv: Vector, twist_deg: float = 0.0) -> Matrix:
    """A 4x4 placing local +Y along `dirv`, origin at `origin`, twisted about Y."""
    dirv = dirv.normalized()
    ref = Vector((0.0, 0.0, 1.0)) if abs(dirv.z) < 0.9 else Vector((1.0, 0.0, 0.0))
    x_axis = dirv.cross(ref).normalized()
    z_axis = x_axis.cross(dirv).normalized()
    basis = Matrix((x_axis, dirv, z_axis)).transposed().to_4x4()
    twist = Matrix.Rotation(math.radians(twist_deg), 4, 'Y')
    return Matrix.Translation(origin) @ basis @ twist


def leaf_card(build: Build, shape: str, tint, transform: Matrix, w: float, h: float,
              droop: float = 0.0, fold: float = 0.12, tint_tip=None, cols: int = 3, rows: int = 4) -> None:
    """A double-sided, gently folded & drooping card textured with atlas `shape`.
    Local space before `transform`: x in [-w/2, w/2] (across), y in [0, h] (0 = attach point, h = tip)."""
    slot = build._slot('leaf')
    u0, v0, u1, v1 = uv_rect(shape)
    bm, uv_layer, tint_layer = build.bm, build.uv, build.tint
    tint_tip = tint_tip or tint
    normal = (transform.to_3x3() @ Vector((0, 0, 1))).normalized()
    eps = normal * 0.0012
    pos = {}
    for j in range(rows + 1):
        vy = j / rows
        y = vy * h
        bend = max(0.0, (vy - 0.3) / 0.7) ** 1.3
        for i in range(cols + 1):
            vx = i / cols - 0.5
            x = vx * w
            z = math.sin(vx * math.pi) * fold * w * (0.25 + 0.75 * vy)
            yy = y - bend * droop * h * 0.55
            zz = z - bend * droop * h * 0.3
            pos[i, j] = transform @ Vector((x, yy, zz))
    vcache = {}

    def vert(i, j, side):
        key = (i, j, side)
        if key not in vcache:
            p = pos[i, j] + (eps if side else -eps)
            vcache[key] = bm.verts.new(p)
        return vcache[key]

    def uv_of(i, j):
        return u0 + (i / cols) * (u1 - u0), v0 + (j / rows) * (v1 - v0)

    def col_of(j):
        return lerp3(tint, tint_tip, j / rows)

    for j in range(rows):
        for i in range(cols):
            corners = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            for side, winding in ((1, corners), (0, list(reversed(corners)))):
                f = bm.faces.new([vert(ci, cj, side) for ci, cj in winding])
                f.material_index = slot
                f.smooth = True
                for loop, (ci, cj) in zip(f.loops, winding):
                    loop[uv_layer].uv = uv_of(ci, cj)
                    loop[tint_layer] = (*col_of(cj), 1)
    bm.normal_update()


def blade3d(build: Build, finish: str, tint, base: Vector, dirv: Vector, up: Vector, length: float,
            width0: float, thickness0: float, tip_width: float = 0.004, tip_thickness: float = 0.003,
            curve: float = 0.15, twist_deg: float = 0.0, steps: int = 6, tint_tip=None) -> None:
    """A tapering lens-profile blade (agave spike, grass, succulent leaf, petiole stub)."""
    dirv = dirv.normalized()
    up = up.normalized()
    if dirv.cross(up).length < 0.05:
        up = Vector((1.0, 0.0, 0.0)) if abs(dirv.x) < 0.9 else Vector((0.0, 1.0, 0.0))
    side = dirv.cross(up).normalized()
    up = side.cross(dirv).normalized()
    tint_tip = tint_tip or tint
    rings, tints = [], []
    for i in range(steps + 1):
        t = i / steps
        w = width0 * (1 - t ** 1.3) + tip_width * t ** 1.3
        th = thickness0 * (1 - t ** 1.3) + tip_thickness * t ** 1.3
        bend = curve * t ** 1.6
        center = base + dirv * length * t + up * bend * length
        twist = math.radians(twist_deg * t)
        s = side * math.cos(twist) + up * math.sin(twist)
        u = -side * math.sin(twist) + up * math.cos(twist)
        rings.append([center + s * (w / 2), center + u * (th / 2), center - s * (w / 2), center - u * (th / 2)])
        tints.append(lerp3(tint, tint_tip, t))
    build.loft(finish, tints[0], rings, caps=True, tints=tints)


def bent_column(build: Build, finish: str, tint, profile, lean: float = 0.0, lean_dir: float = 0.0,
                 flutes: int = 0, flute_amp: float = 0.0, flute_phase: float = 0.0, steps: int = 16,
                 wobble: float = 0.0, caps: bool = True, bend_fn=None) -> None:
    """A lofted column from a (radius, height) profile, with optional lean and angular flutes.
    `bend_fn(t)` overrides the default monotonic lean curve (e.g. for an S-curve trunk)."""
    ld = Vector((math.sin(lean_dir), math.cos(lean_dir), 0))
    top_h = profile[-1][1]
    rings = []
    for idx, (radius, height) in enumerate(profile):
        t = height / top_h if top_h else 0
        bend = bend_fn(t) if bend_fn else lean * t ** 1.7
        wob = wobble * math.sin(idx * 2.1 + lean_dir * 3)
        center = ld * bend + Vector((0, 0, height))
        ring = []
        for i in range(steps):
            a = TAU * i / steps
            r = radius + wob
            if flutes:
                r += flute_amp * math.cos(a * flutes + flute_phase)
            ring.append(center + Vector((math.cos(a), math.sin(a), 0)) * r)
        rings.append(ring)
    build.loft(finish, tint, rings, caps=caps)


def bolt(build: Build, tint, center: Vector, radius: float = 0.012, depth: float = 0.012, axis: str = 'Z') -> None:
    build.lathe('steel', tint, [(radius, 0), (radius, depth * 0.3), (radius * 0.55, depth)], center=center, steps=8, axis=axis)


def wheel(build: Build, tint, center: Vector, radius: float, width: float, spokes: int = 0,
          hub_r: float = 0.045, hub_tint=None, tire_tint=None) -> None:
    """A rolling wheel about the local Y axis: tube tire + lathe hub + optional spoke tubes."""
    tire_tint = tire_tint or tint
    hub_tint = hub_tint or scale3(tint, 0.6)
    steps = 22
    path = [center + Vector((math.cos(TAU * i / steps) * radius, 0, math.sin(TAU * i / steps) * radius))
            for i in range(steps + 1)]
    build.tube('rubber', tire_tint, path, radius=width * 0.42, steps=8, caps=False)
    build.lathe('steel', hub_tint, [(hub_r, -width / 2.4), (hub_r, width / 2.4)], center=center, steps=10, axis='Y')
    for i in range(spokes):
        a = TAU * i / spokes
        rim = center + Vector((math.cos(a) * radius * 0.9, 0, math.sin(a) * radius * 0.9))
        build.tube('steel', hub_tint, [center, rim], radius=0.0055, steps=5, caps=True)


def surfboard_outline(length: float, width: float, steps: int = 16) -> list[tuple[float, float]]:
    outline = []
    for i in range(steps):
        t = i / steps * TAU
        x = math.cos(t) * length / 2
        z = math.sin(t) * width / 2
        z *= (1 - 0.5 * (x / (length / 2)) ** 2) if x > 0 else (1 - 0.1 * (x / (length / 2)) ** 2)
        outline.append((x, z))
    return outline


# -------------------------------------------------------------- fan palms --

FAN_SHAPES = ['fan_a', 'fan_b', 'fan_c']


def fan_crown(build: Build, apex: Vector, seed: int, n_live: int, n_skirt: int, size_scale: float,
              wind_dir: float | None, wind_strength: float, upright_bias: float,
              skirt_len_range: tuple[float, float], skirt_droop: tuple[float, float] = (0.82, 0.98)) -> None:
    rng = random.Random(seed)
    fresh, old, dead = FOLIAGE2, BLEACHED, DEAD_TAN
    golden = math.pi * (3 - math.sqrt(5))
    YELLOW_TIP = srgb(0xDCCF7E)

    def fan_unit(origin: Vector, dirv: Vector, petiole_len: float, card_len: float, card_w: float,
                 droop: float, fold: float, tint: tuple, tint_tip: tuple, shape: str, n_cards: int) -> None:
        attach = origin + dirv * petiole_len
        blade3d(build, 'bark', scale3(tint, 0.5), origin, dirv, Vector((0, 0, 1)), petiole_len,
                0.03, 0.019, tip_width=0.015, tip_thickness=0.011, curve=0.12, steps=3)
        spread = rng.uniform(16, 30)
        for k in range(n_cards):
            twist = ((k - (n_cards - 1) / 2) * (spread / max(1, n_cards - 1) if n_cards > 1 else 0)
                     + rng.uniform(-6, 6))
            tf = frame_from_dir(attach, dirv, twist)
            w = card_w * rng.uniform(0.9, 1.1)
            leaf_card(build, shape, tint, tf, w, card_len, droop=droop, fold=fold,
                      tint_tip=tint_tip, cols=2, rows=4)

    # Three loose elevation bands (not perfect rings): top upright, middle
    # roughly horizontal, lower hanging -- each with its own azimuth/elevation
    # jitter so the crown reads as spiky and irregular, never a flat disc.
    bands = [
        (0.27, (55, 84), (0.85, 1.0), (0.06, 0.22)),
        (0.45, (14, 50), (1.0, 1.2), (0.22, 0.42)),
        (1.0, (-30, 10), (1.0, 1.25), (0.4, 0.6)),
    ]
    counts, used = [], 0
    for i, (frac, *_rest) in enumerate(bands):
        c = n_live - used if i == len(bands) - 1 else max(3, round(n_live * frac))
        counts.append(c)
        used += c
    idx = 0
    for count, (_frac, (e0, e1), (s0, s1), (d0, d1)) in zip(counts, bands):
        for _ in range(count):
            az = idx * golden + rng.uniform(-0.45, 0.45)
            idx += 1
            wind_align = math.cos(az - wind_dir) if wind_dir is not None else 0.0
            elev_deg = rng.uniform(e0, e1) + upright_bias - max(0.0, -wind_align) * wind_strength * 14
            elev = math.radians(elev_deg)
            len_scale = rng.uniform(s0, s1) * (1 + max(0.0, wind_align) * wind_strength * 0.4)
            droop = rng.uniform(d0, d1) * (1 + max(0.0, wind_align) * wind_strength * 0.3)
            dirv = Vector((math.cos(az) * math.cos(elev), math.sin(az) * math.cos(elev), math.sin(elev)))
            petiole_len = rng.uniform(0.7, 1.1) * size_scale
            card_len = rng.uniform(0.55, 0.92) * size_scale * len_scale
            card_w = rng.uniform(0.95, 1.3) * size_scale
            age = rng.uniform(0.0, 0.5)
            base_tint = lerp3(fresh, old, age)
            base_tint = scale3(base_tint, rng.uniform(0.85, 1.2))
            tint_tip = lerp3(base_tint, YELLOW_TIP, rng.uniform(0.35, 0.65))
            shape = FAN_SHAPES[rng.randrange(len(FAN_SHAPES))]
            fan_unit(apex, dirv, petiole_len, card_len, card_w, min(droop, 0.92),
                     rng.uniform(0.12, 0.22), base_tint, tint_tip, shape, rng.choice((2, 3)))
    # short shaggy skirt of dead fans hanging under the crown
    for k in range(n_skirt):
        az = idx * golden + rng.uniform(-0.5, 0.5)
        if wind_dir is not None:
            az = wind_dir + rng.uniform(-1.6, 1.6) if rng.random() < 0.65 else az
        idx += 1
        elev = math.radians(rng.uniform(-55, -18))
        dirv = Vector((math.cos(az) * math.cos(elev), math.sin(az) * math.cos(elev), math.sin(elev)))
        origin = apex + dirv * 0.05
        petiole_len = rng.uniform(0.12, 0.3) * size_scale
        attach = origin + dirv * petiole_len
        length = rng.uniform(*skirt_len_range) * size_scale
        tint = scale3(dead, rng.uniform(0.75, 1.08))
        blade3d(build, 'bark', scale3(tint, 0.6), origin, dirv, Vector((0, 0, 1)), petiole_len,
                0.035, 0.02, tip_width=0.013, tip_thickness=0.009, curve=0.08, steps=2)
        tf = frame_from_dir(attach, dirv, rng.uniform(-18, 18))
        shape = 'dead_a' if k % 2 == 0 else 'dead_b'
        w = rng.uniform(0.55, 0.85) * size_scale
        leaf_card(build, shape, tint, tf, w, length, droop=rng.uniform(*skirt_droop), fold=0.08,
                  tint_tip=scale3(tint, 1.15), cols=2, rows=3)


def palm_fan(name: str, height: float, seed: int, style: str) -> bpy.types.Object:
    rng = random.Random(seed)
    build = Build(name)
    base_r = height * 0.019 + 0.055
    mid_r = height * 0.0105 + 0.03
    top_r = mid_r * 1.08
    profile = [(base_r * 1.55, 0.0), (base_r * 1.1, 0.22), (base_r, 0.4)]
    steps_h = max(10, int(height * 1.5))
    for i in range(1, steps_h + 1):
        h = 0.4 + (height * 0.92 - 0.4) * (i / steps_h)
        t = i / steps_h
        r = mid_r + (top_r - mid_r) * t + 0.01 * math.sin(t * math.pi)
        profile.append((r, h))

    lean_dir = rng.uniform(0, TAU)
    if style == 'compact':
        lean, bend_fn = height * 0.035, None
        n_live, size_scale, upright_bias = rng.randint(26, 29), 0.94, 7.0
        wind_dir, wind_strength = None, 0.0
        n_skirt, skirt_len_range = rng.randint(8, 10), (0.8, 1.25)
    elif style == 'windswept':
        lean, bend_fn = height * 0.095, None
        n_live, size_scale, upright_bias = rng.randint(28, 31), 0.98, -4.0
        wind_dir, wind_strength = lean_dir, 0.6
        n_skirt, skirt_len_range = rng.randint(11, 15), (1.0, 1.6)
    else:  # 'sparse_s'
        lean = height * 0.03
        bend_fn = lambda t: lean * math.sin(t * math.pi * 1.18) * 2.2  # noqa: E731
        n_live, size_scale, upright_bias = rng.randint(24, 27), 0.95, 10.0
        wind_dir, wind_strength = None, 0.0
        n_skirt, skirt_len_range = rng.randint(6, 9), (0.9, 1.6)

    bent_column(build, 'bark', TRUNK_TAN, profile, lean=lean, lean_dir=lean_dir, wobble=0.012,
                steps=10, caps=False, bend_fn=bend_fn)
    apex = Vector((0, 0, height * 0.92))
    apex += Vector((math.sin(lean_dir), math.cos(lean_dir), 0)) * (lean if bend_fn is None else bend_fn(1.0))
    fan_crown(build, apex, seed, n_live=n_live, n_skirt=n_skirt, size_scale=size_scale,
              wind_dir=wind_dir, wind_strength=wind_strength, upright_bias=upright_bias,
              skirt_len_range=skirt_len_range)
    max_z = max((v.co.z for v in build.bm.verts), default=height)
    if max_z > 0:
        s = height / max_z
        bmesh.ops.scale(build.bm, vec=(s, s, s), verts=list(build.bm.verts))
    obj = build.finish()
    return obj


def palm_date(name: str = 'palm_date', height: float = 6.0, seed: int = 101) -> bpy.types.Object:
    rng = random.Random(seed)
    build = Build(name)
    base_r = 0.3
    top_r = 0.26
    profile = [(base_r * 1.3, 0.0), (base_r, 0.15)]
    steps_h = 16
    for i in range(1, steps_h + 1):
        t = i / steps_h
        h = 0.15 + (height * 0.78 - 0.15) * t
        r = top_r + (base_r - top_r) * (1 - t) * 0.7 + 0.018 * math.sin(t * math.pi * 10)
        profile.append((r, h))
    bent_column(build, 'bark', TRUNK_TAN, profile, lean=0.12, lean_dir=rng.uniform(0, TAU), wobble=0.02,
                flutes=0, steps=14, caps=False)
    apex = Vector((0, 0, height * 0.78))
    n = 22
    golden = math.pi * (3 - math.sqrt(5))
    for i in range(n):
        az = i * golden
        t = i / n
        elev = math.radians(68 - 95 * t + rng.uniform(-6, 6))
        dirv = Vector((math.cos(az) * math.cos(elev), math.sin(az) * math.cos(elev), math.sin(elev)))
        radius = 0.22
        start = apex + dirv * radius * 0.3
        attach = apex + dirv * radius
        length = (1.65 + 0.5 * math.sin(t * math.pi)) * rng.uniform(0.92, 1.08)
        tint = lerp3(srgb(0x4F8F3A), srgb(0x8FAE55), min(1.0, t * 1.3))
        blade3d(build, 'bark', scale3(tint, 0.7), start, dirv, Vector((0, 0, 1)), (attach - start).length,
                0.055, 0.032, tip_width=0.022, tip_thickness=0.014, curve=0.04, steps=4)
        tf = frame_from_dir(attach, dirv, rng.uniform(-10, 10))
        droop = 0.3 + 0.35 * t
        leaf_card(build, 'date', tint, tf, 0.92 * rng.uniform(0.9, 1.1), length, droop=droop,
                  fold=0.05, tint_tip=scale3(tint, 1.08), cols=2, rows=6)
    max_z = max((v.co.z for v in build.bm.verts), default=height)
    if max_z > 0:
        s = height / max_z
        bmesh.ops.scale(build.bm, vec=(s, s, s), verts=list(build.bm.verts))
    obj = build.finish()
    return obj


# ----------------------------------------------------------------- planter --

def planter(name: str = 'planter') -> bpy.types.Object:
    rng = random.Random(42)
    build = Build(name)
    rim_r, foot_r, body_h, rim_h = 0.42, 0.46, 1.6, 0.1
    profile = [(foot_r, 0.0), (foot_r * 0.96, 0.05), (rim_r * 0.82, 0.14), (rim_r * 0.9, body_h - rim_h),
               (rim_r * 0.98, body_h - rim_h * 0.5), (rim_r * 0.88, body_h)]
    build.lathe('plaster', CONCRETE, profile, steps=28)
    soil_r = rim_r * 0.82
    build.lathe('paint', srgb(0x3B2A1E), [(soil_r, body_h - rim_h * 0.9), (soil_r * 0.98, body_h - rim_h * 0.6)], steps=20)
    center = Vector((0, 0, body_h - rim_h * 0.7))
    agave_tint, agave_tip = srgb(0x8FAE86), srgb(0x9C5A3E)
    for i in range(11):
        az = i / 11 * TAU + rng.uniform(-0.08, 0.08)
        elev = math.radians(rng.uniform(42, 66))
        dirv = Vector((math.cos(az) * math.cos(elev), math.sin(az) * math.cos(elev), math.sin(elev)))
        length = rng.uniform(0.46, 0.64)
        blade3d(build, 'paint', agave_tint, center + dirv * 0.03, dirv, Vector((0, 0, 1)), length,
                0.085, 0.034, tip_width=0.006, tip_thickness=0.006, curve=0.22, twist_deg=rng.uniform(-6, 6),
                steps=5, tint_tip=agave_tip)
    bop_tint, bop_leaf = srgb(0x2E6B33), srgb(0x3B7A3E)
    for i in range(4):
        az = i / 4 * TAU + rng.uniform(-0.2, 0.2) + 0.6
        lean = math.radians(rng.uniform(26, 42))
        dirv = Vector((math.sin(lean) * math.cos(az), math.sin(lean) * math.sin(az), math.cos(lean)))
        stem_len = rng.uniform(0.58, 0.72)
        stem_base = center + Vector((math.cos(az), math.sin(az), 0)) * 0.15
        side_ref = Vector((math.cos(az + math.pi / 2), math.sin(az + math.pi / 2), 0.0))
        blade3d(build, 'paint', bop_tint, stem_base, dirv, side_ref, stem_len, 0.022, 0.017,
                tip_width=0.016, tip_thickness=0.012, curve=0.08, steps=4)
        leaf_base = stem_base + dirv * stem_len
        up_ref = side_ref.cross(dirv).normalized()
        leaf_len = rng.uniform(0.5, 0.6)
        leaf_steps, leaf_rings, leaf_tints = 7, [], []
        for k in range(leaf_steps + 1):
            t = k / leaf_steps
            bulge = math.sin(min(t, 1.0) * math.pi) ** 1.3
            wd = 0.012 + 0.15 * bulge
            th = 0.01 + 0.015 * bulge
            bend = 0.16 * t ** 1.6
            c = leaf_base + dirv * (leaf_len * t) + up_ref * (bend * leaf_len)
            leaf_rings.append([c + side_ref * (wd / 2), c + up_ref * (th / 2), c - side_ref * (wd / 2), c - up_ref * (th / 2)])
            leaf_tints.append(lerp3(bop_leaf, scale3(bop_leaf, 1.15), t))
        build.loft('paint', leaf_tints[0], leaf_rings, caps=True, tints=leaf_tints)
    succ_tint = srgb(0x7E9E6A)
    for i in range(4):
        az = rng.uniform(0, TAU)
        rim_pt = center + Vector((math.cos(az), math.sin(az), 0)) * rim_r * 0.92
        n = 7
        drop = 0.12 + 0.42 * rng.uniform(0.8, 1.1)
        path = []
        for k in range(n + 1):
            t = k / n
            path.append(rim_pt + Vector((math.cos(az), math.sin(az), 0)) * (0.05 + 0.1 * t)
                        - Vector((0, 0, drop * t ** 1.3)))
        build.tube('paint', succ_tint, path, radius=lambda t: 0.017 + 0.012 * abs(math.sin(t * 9)), steps=8, caps=True)
    return build.finish()


# -------------------------------------------------------------------- hedge --

def hedge(name: str = 'hedge') -> bpy.types.Object:
    rng = random.Random(7)
    build = Build(name)
    length, depth, wall_h = 3.0, 0.5, 0.22
    for sign in (-1, 1):
        build.box('timber', TIMBER2, (0, sign * depth / 2, wall_h / 2), (length, 0.06, wall_h), bevel=0.01)
    for sign in (-1, 1):
        build.box('timber', TIMBER2, (sign * length / 2, 0, wall_h / 2), (0.06, depth, wall_h), bevel=0.01)
    build.box('paint', srgb(0x3B2A1E), (0, 0, wall_h * 0.42), (length - 0.1, depth - 0.1, wall_h * 0.6), bevel=0.005)
    soil_z = wall_h * 0.72
    for i in range(34):
        x = rng.uniform(-length / 2 + 0.08, length / 2 - 0.08)
        y = rng.uniform(-depth / 2 + 0.08, depth / 2 - 0.08)
        base = Vector((x, y, soil_z))
        elev = math.radians(rng.uniform(55, 85))
        az = rng.uniform(0, TAU)
        dirv = Vector((math.cos(az) * math.cos(elev), math.sin(az) * math.cos(elev), math.sin(elev)))
        tint = lerp3(FOLIAGE, BLEACHED, rng.uniform(0, 0.4))
        blade3d(build, 'paint', tint, base, dirv, Vector((0, 0, 1)), rng.uniform(0.14, 0.26), 0.012, 0.004,
                tip_width=0.0015, tip_thickness=0.0015, curve=0.1, steps=3, tint_tip=scale3(tint, 1.2))
    for i in range(19):
        x = rng.uniform(-length / 2 + 0.12, length / 2 - 0.12)
        y = rng.uniform(-depth / 2 + 0.1, depth / 2 - 0.05)
        base = Vector((x, y, soil_z + rng.uniform(-0.01, 0.03)))
        az = rng.uniform(0, TAU)
        elev = math.radians(rng.uniform(35, 70))
        dirv = Vector((math.cos(az) * math.cos(elev), math.sin(az) * math.cos(elev), math.sin(elev)))
        tf = frame_from_dir(base, dirv, rng.uniform(0, 360))
        shape = 'bougain_a' if i % 2 == 0 else 'bougain_b'
        is_bract = rng.random() < 0.4
        tint = ROSE if is_bract else lerp3(FOLIAGE, FOLIAGE2, rng.uniform(0, 1))
        w = rng.uniform(0.22, 0.34)
        leaf_card(build, shape, tint, tf, w, w * rng.uniform(0.9, 1.1), droop=rng.uniform(0.1, 0.3),
                  fold=0.12, cols=2, rows=2, tint_tip=scale3(tint, 1.1))
    return build.finish()


# ---------------------------------------------------------------- lamp_post --

def lamp_post(name: str = 'lamp_post') -> bpy.types.Object:
    build = Build(name)
    h = 4.6
    base_profile = [(0.1, 0.0), (0.145, 0.04), (0.125, 0.22), (0.09, 0.32), (0.07, 0.34)]
    bent_column(build, 'metal', IRON, base_profile, flutes=12, flute_amp=0.012, steps=20, caps=True)
    shaft_profile = [(0.07, 0.34)]
    for i in range(1, 18):
        t = i / 18
        hh = 0.34 + (h * 0.84 - 0.34) * t
        shaft_profile.append((0.052 - 0.008 * t, hh))
    bent_column(build, 'metal', IRON, shaft_profile, steps=14, caps=False)
    cap_h = h * 0.84
    build.lathe('metal', IRON, [(0.052, cap_h), (0.11, cap_h + 0.05), (0.1, cap_h + 0.1), (0.06, cap_h + 0.16),
                                 (0.03, cap_h + 0.2)], steps=16)
    for side in (-1, 1):
        start = Vector((0, 0, cap_h + 0.18))
        p1 = start + Vector((side * 0.16, 0, 0.08))
        p2 = start + Vector((side * 0.36, 0, 0.14))
        p3 = start + Vector((side * 0.46, 0, 0.05))
        path = [start, p1, p2, p3]
        steps = 10
        curved = []
        for i in range(steps + 1):
            t = i / steps
            a = (1 - t) ** 3 * path[0] + 3 * (1 - t) ** 2 * t * path[1] + 3 * (1 - t) * t ** 2 * path[2] + t ** 3 * path[3]
            curved.append(a)
        build.tube('metal', IRON, curved, radius=lambda t: 0.024 - 0.008 * t, steps=8, caps=True)
        globe_c = p3 + Vector((side * 0.02, 0, -0.1))
        build.lathe('metal', IRON, [(0.03, 0), (0.05, 0.02)], center=globe_c, steps=10)
        build.lathe('lamp', CREAM, [(0.0, -0.1), (0.1, -0.08), (0.13, -0.02), (0.1, 0.06), (0.0, 0.1)],
                    center=globe_c + Vector((0, 0, -0.12)), steps=16)
    max_z = max((v.co.z for v in build.bm.verts), default=h)
    if max_z > 0:
        s = h / max_z
        bmesh.ops.scale(build.bm, vec=(s, s, s), verts=list(build.bm.verts))
    return build.finish()


# -------------------------------------------------------------------- bench --

def bench(name: str = 'bench') -> bpy.types.Object:
    build = Build(name)
    length, seat_h, depth = 1.9, 0.46, 0.46
    for sign in (-1, 1):
        x = sign * (length / 2 - 0.09)
        build.box('metal', DEEP_TEAL, (x, 0, seat_h * 0.38), (0.05, depth - 0.04, seat_h * 0.74), bevel=0.012)
        build.box('metal', DEEP_TEAL, (x, 0, seat_h - 0.03), (0.09, depth - 0.02, 0.05), bevel=0.01)
        for dy in (-1, 1):
            foot = Vector((x, dy * (depth / 2 - 0.05), 0))
            build.box('metal', DEEP_TEAL, foot, (0.07, 0.07, 0.03), bevel=0.01)
        back_top = seat_h + 0.42
        build.tube('metal', DEEP_TEAL, [(x, -depth / 2 + 0.05, seat_h), (x, -depth / 2 + 0.05, back_top)],
                   radius=0.028, steps=8, caps=True)
    for i in range(4):
        y = -depth / 2 + 0.05 + i * (depth - 0.1) / 3
        build.box('timber', lerp3(TIMBER, TIMBER2, i / 3), (0, y, seat_h), (length - 0.1, 0.09, 0.04), bevel=0.014)
    back_top = seat_h + 0.42
    for i in range(3):
        z = seat_h + 0.12 + i * 0.14
        build.box('timber', lerp3(TIMBER, TIMBER2, i / 2), (0, -depth / 2 + 0.05, z), (length - 0.14, 0.035, 0.1),
                   bevel=0.012, rotate=(math.radians(8), 0, 0))
    return build.finish()


# ----------------------------------------------------------------------- bin --

def bin_(name: str = 'bin') -> bpy.types.Object:
    build = Build(name)
    r, h = 0.26, 0.72
    build.lathe('metal', DEEP_TEAL, [(r * 0.9, 0), (r, 0.03), (r, h * 0.92), (r * 1.07, h * 0.96), (r * 1.02, h)], steps=24)
    for i in range(10):
        a = TAU * i / 10
        c = Vector((math.cos(a) * r, math.sin(a) * r, h * 0.55))
        build.box('steel', scale3(DEEP_TEAL, 0.7), c, (0.03, 0.012, 0.3), rotate=(0, 0, a), bevel=0.004)
    lid_r = r * 1.06
    build.lathe('metal', CREAM, [(lid_r * 0.3, h + 0.01), (lid_r, h + 0.02), (lid_r * 0.92, h + 0.06)], steps=20)
    build.box('steel', IRON, (0, lid_r * 0.6, h + 0.07), (0.1, 0.03, 0.03), bevel=0.006)
    return build.finish()


# ------------------------------------------------------------------- bollard --

def bollard(name: str = 'bollard') -> bpy.types.Object:
    build = Build(name)
    h = 0.9
    profile = [(0.1, 0.0), (0.1, h * 0.06), (0.085, h * 0.08), (0.085, h * 0.8), (0.1, h * 0.82),
               (0.1, h * 0.9), (0.06, h * 0.9), (0.03, h)]
    build.lathe('metal', IRON, profile, steps=20)
    build.lathe('paint', GOLD, [(0.087, h * 0.3), (0.087, h * 0.42)], steps=20)
    return build.finish()


# --------------------------------------------------------------------- bike --

def bike(name: str = 'bike') -> bpy.types.Object:
    build = Build(name)
    frame_tint = CORAL
    wr, ww = 0.335, 0.05
    front_hub = Vector((0.5, 0, wr))
    rear_hub = Vector((-0.55, 0, wr))
    wheel(build, srgb(0x1A1A1A), front_hub, wr, ww, spokes=10, tire_tint=srgb(0x1A1A1A))
    wheel(build, srgb(0x1A1A1A), rear_hub, wr, ww, spokes=10, tire_tint=srgb(0x1A1A1A))
    bb = Vector((-0.18, 0, 0.3))
    seat_top = Vector((-0.3, 0, 0.92))
    head = Vector((0.42, 0, 0.82))
    build.tube('paint', frame_tint, [bb, seat_top], radius=0.022, steps=8, caps=True)
    build.tube('paint', frame_tint, [seat_top, head], radius=0.02, steps=8, caps=True)
    build.tube('paint', frame_tint, [bb, rear_hub], radius=0.018, steps=8, caps=True)
    build.tube('paint', frame_tint, [seat_top + Vector((0, 0, -0.08)), rear_hub], radius=0.016, steps=8, caps=True)
    build.tube('paint', frame_tint, [head, front_hub], radius=0.022, steps=8, caps=True)
    build.tube('chrome', CREAM, [head + Vector((0, 0, 0.02)), head + Vector((-0.04, 0, 0.22))], radius=0.016, steps=8, caps=True)
    bar_c = head + Vector((-0.04, 0, 0.22))
    for side in (-1, 1):
        p1 = bar_c + Vector((-0.02, side * 0.05, 0.01))
        p2 = bar_c + Vector((-0.1, side * 0.21, -0.03))
        build.tube('chrome', CREAM, [bar_c, p1, p2], radius=0.014, steps=6, caps=True)
    build.lathe('rubber', srgb(0x202020), [(0.03, 0), (0.032, 0.1), (0.015, 0.12)], center=seat_top + Vector((-0.02, 0, -0.02)),
                steps=10, axis='Y')
    build.box('rubber', srgb(0x1A1A1A), seat_top + Vector((-0.07, 0, 0.0)), (0.22, 0.14, 0.05), bevel=0.012,
              rotate=(0, math.radians(8), 0))
    for sign in (-1, 1):
        build.tube('steel', scale3(CREAM, 0.9), [bb + Vector((0.02, sign * 0.17, 0.0)), bb + Vector((0.16, sign * 0.17, -0.02))],
                   radius=0.008, steps=6, caps=True)
    build.lathe('steel', srgb(0x303030), [(0.04, 0), (0.045, 0.02)], center=bb, steps=10, axis='Y')
    for sign in (-1, 1):
        build.box('rubber', srgb(0x202020), bb + Vector((0.11, sign * 0.17, -0.02)), (0.14, 0.03, 0.03), bevel=0.006)
    for wc in (front_hub, rear_hub):
        arc = []
        for i in range(9):
            a = math.radians(-70 + 140 * i / 8)
            arc.append(wc + Vector((math.sin(a) * (wr + 0.05), 0, math.cos(a) * (wr + 0.05))))
        build.tube('metal', scale3(CREAM, 0.95), arc, radius=0.012, steps=6, caps=False)
    basket_c = front_hub + Vector((0.14, 0, wr + 0.08))
    for dz, s in ((0, 1.0), (0.12, 0.85)):
        ring = [basket_c + Vector((0, 0, dz)) + Vector((math.cos(TAU * i / 10) * 0.12 * s, math.sin(TAU * i / 10) * 0.1 * s, 0))
                for i in range(11)]
        build.tube('steel', CREAM, ring, radius=0.006, steps=6, caps=False)
    for i in range(6):
        a = TAU * i / 6
        p0 = basket_c + Vector((math.cos(a) * 0.12, math.sin(a) * 0.1, 0))
        p1 = basket_c + Vector((math.cos(a) * 0.1, math.sin(a) * 0.085, 0.12))
        build.tube('steel', CREAM, [p0, p1], radius=0.005, steps=5, caps=True)
    build.tube('steel', scale3(CREAM, 0.9), [basket_c + Vector((0, 0, -0.02)), front_hub + Vector((0.02, 0, wr + 0.02))],
               radius=0.01, steps=6, caps=True)
    return build.finish()


# --------------------------------------------------------------- boardrack --

def boardrack(name: str = 'boardrack') -> bpy.types.Object:
    build = Build(name)
    width, h, lean = 2.0, 2.05, math.radians(14)
    for sign in (-1, 1):
        x = sign * width / 2
        top = Vector((x, -0.3, h))
        build.tube('timber', TIMBER2, [(x, 0.05, 0), top], radius=0.03, steps=8, caps=True)
        build.tube('timber', TIMBER2, [(x, -0.42, 0), top], radius=0.026, steps=8, caps=True)
    build.box('timber', TIMBER, (0, -0.14, h * 0.78), (width + 0.1, 0.05, 0.05), bevel=0.012)
    build.box('timber', TIMBER, (0, -0.14, h * 0.4), (width + 0.1, 0.05, 0.05), bevel=0.012)
    colors = [CORAL, TEAL, GOLD, srgb(0xF4ECDD)]
    accents = [CREAM, CREAM, NAVY, CORAL]
    board_len, board_w = 1.85, 0.4
    outline = surfboard_outline(board_len, board_w)
    ry = lean - math.radians(90)
    nose_dir = Vector((math.cos(ry), 0, -math.sin(ry)))
    for i in range(4):
        x = -width / 2 + 0.3 + i * (width - 0.6) / 3
        tail = Vector((x, -0.2 - i * 0.015, 0.08))
        center = tail + nose_dir * (board_len / 2)
        build.slab('gloss', colors[i], outline, depth=0.04, center=tuple(center), rotate=(0, ry, 0))
        stripe_outline = [(p[0] * 0.12, p[1] * 0.98) for p in outline]
        build.slab('gloss', accents[i], stripe_outline, depth=0.045, center=tuple(center), rotate=(0, ry, 0))
        fin_c = tail - nose_dir * 0.02 + Vector((0, 0, 0.03))
        build.slab('gloss', accents[i], [(0, 0), (0.07, 0), (0.025, 0.09)], depth=0.012,
                   center=tuple(fin_c), rotate=(0, 0, 0))
    return build.finish()


# ---------------------------------------------------------------- parasol --

def _valance(build: Build, center: Vector, radius: float, drop: float, n: int, tints) -> None:
    for i in range(n):
        a0 = TAU * i / n
        a1 = TAU * (i + 1) / n
        p0 = center + Vector((math.cos(a0) * radius, math.sin(a0) * radius, 0))
        p1 = center + Vector((math.cos(a1) * radius, math.sin(a1) * radius, 0))
        mid = center + Vector((math.cos((a0 + a1) / 2) * radius * 1.02, math.sin((a0 + a1) / 2) * radius * 1.02, -drop))
        build.quad('weave', tints[i % len(tints)], [p0, p1, mid])
        build.quad('weave', tints[i % len(tints)], [mid, p1, p0])


def parasol(name: str = 'parasol') -> bpy.types.Object:
    build = Build(name)
    pole_h, canopy_r = 2.6, 0.95
    build.lathe('metal', IRON, [(0.16, 0), (0.17, 0.02), (0.02, 0.03)], steps=20)
    build.tube('metal', IRON, [(0, 0, 0.03), (0, 0, pole_h - 0.3)], radius=0.022, steps=10, caps=True)
    apex = Vector((0, 0, pole_h))
    ribs = 8
    ring = [Vector((math.cos(TAU * i / ribs), math.sin(TAU * i / ribs), 0)) * canopy_r + Vector((0, 0, pole_h - 0.3))
            for i in range(ribs + 1)]
    build.loft('weave', CORAL, [[apex] * (ribs + 1), ring], caps=False, closed=False)
    _valance(build, Vector((0, 0, pole_h - 0.3)), canopy_r, 0.14, ribs, [CORAL, CREAM])
    build.lathe('metal', IRON, [(0.025, pole_h - 0.02), (0.03, pole_h)], steps=10)
    table_top_h = 0.72
    build.lathe('metal', IRON, [(0.18, 0), (0.2, 0.02), (0.02, 0.03), (0.02, table_top_h - 0.03), (0.05, table_top_h - 0.02)], steps=24)
    build.lathe('paint', CREAM, [(0.33, table_top_h - 0.02), (0.35, table_top_h), (0.33, table_top_h + 0.015)], steps=28)
    for sign, dx in ((-1, -1.05), (1, 1.05)):
        sx = sign * 1.05
        seat_h = 0.46
        build.lathe('metal', IRON, [(0.14, 0), (0.15, 0.02), (0.018, 0.03), (0.018, seat_h - 0.03), (0.04, seat_h - 0.015)],
                    center=(sx, 0, 0), steps=20)
        build.lathe('paint', CREAM, [(0.2, seat_h - 0.015), (0.21, seat_h), (0.2, seat_h + 0.012)], center=(sx, 0, 0), steps=24)
    return build.finish()


# ---------------------------------------------------------------- cooler --

def cooler(name: str = 'cooler') -> bpy.types.Object:
    build = Build(name)
    w, d, h = 0.56, 0.34, 0.38
    build.box('paint', srgb(0xE8E0CE), (0, 0, h * 0.42), (w, d, h * 0.84), bevel=0.016, dense=0.2)
    build.box('paint', TEAL, (0, 0, h * 0.86), (w + 0.015, d + 0.015, h * 0.14), bevel=0.012)
    for sign in (-1, 1):
        build.box('steel', IRON, (sign * w * 0.3, d / 2, h * 0.8), (0.07, 0.02, 0.03), bevel=0.006)
        build.box('steel', IRON, (sign * w * 0.3, d / 2, h * 0.5), (0.05, 0.03, 0.05), bevel=0.006)
    for sign in (-1, 1):
        build.tube('steel', IRON, [(sign * w * 0.42, -d / 2 + 0.03, h * 0.9), (sign * w * 0.42, -d / 2 - 0.05, h * 0.9)],
                   radius=0.012, steps=6, caps=True)
    box_c = Vector((0, 0.04, h + 0.1))
    bw, bd, bh = 0.4, 0.14, 0.17
    build.box('paint', NAVY, box_c, (bw, bd, bh), bevel=0.012, dense=0.15)
    for sign in (-1, 1):
        build.lathe('steel', srgb(0xC0C0C0), [(0.05, 0), (0.052, 0.01), (0.03, 0.025)],
                    center=box_c + Vector((sign * bw * 0.28, -bd / 2 - 0.001, 0)), steps=16, axis='X')
        build.lathe('steel', srgb(0x303030), [(0.035, 0), (0.037, 0.005)],
                    center=box_c + Vector((sign * bw * 0.28, -bd / 2 - 0.006, 0)), steps=12, axis='X')
    arc = []
    for i in range(9):
        a = math.radians(180 - 180 * i / 8)
        arc.append(box_c + Vector((0, 0, bh / 2)) + Vector((0, math.sin(a) * 0.08, math.cos(a) * 0.19 + 0.08)))
    build.tube('steel', IRON, arc, radius=0.012, steps=6, caps=True)
    return build.finish()


# ------------------------------------------------------------------- cart --

def cart(name: str = 'cart') -> bpy.types.Object:
    build = Build(name)
    w, d, h = 0.9, 0.55, 0.95
    build.box('paint', CREAM, (0, 0, h * 0.5), (w, d, h * 0.86), bevel=0.014, dense=0.22)
    for i in range(3):
        t = (i + 0.5) / 3
        build.box('paint', CORAL, (-w / 2 + t * w, d / 2 + 0.002, h * 0.5), (w / 3 - 0.03, 0.01, h * 0.7), bevel=0.006)
    build.box('timber', TIMBER, (0, 0, h * 0.86 + 0.015), (w + 0.06, d + 0.06, 0.03), bevel=0.01)
    wheel(build, IRON, Vector((0, d * 0.15, 0.17)), 0.17, 0.045, spokes=8, tire_tint=srgb(0x1A1A1A))
    wheel(build, IRON, Vector((0, -d * 0.15, 0.17)), 0.17, 0.045, spokes=8, tire_tint=srgb(0x1A1A1A))
    for sign in (-1, 1):
        build.box('steel', IRON, (sign * (w / 2 - 0.05), 0, 0.05), (0.03, d - 0.05, 0.1), bevel=0.006)
    pole_h = h + 0.9
    for sign in (-1, 1):
        build.tube('metal', IRON, [(sign * (w / 2 - 0.05), -d / 2 + 0.05, h * 0.86), (sign * (w / 2 - 0.05), -d / 2 + 0.05, pole_h)],
                   radius=0.02, steps=8, caps=True)
        build.tube('metal', IRON, [(sign * (w / 2 - 0.05), d / 2 - 0.05, h * 0.86), (sign * (w / 2 - 0.05), d / 2 - 0.05, pole_h)],
                   radius=0.02, steps=8, caps=True)
    canopy_c = Vector((0, 0, pole_h))
    cw, cd, ch = w + 0.3, d + 0.3, 0.26
    build.box('weave', CORAL, canopy_c + Vector((0, 0, ch * 0.3)), (cw, cd, ch * 0.6), bevel=0.01, rotate=(0, 0, math.radians(3)))
    n = 10
    for i in range(n):
        t0, t1 = i / n, (i + 1) / n
        x0, x1 = -cw / 2 + t0 * cw, -cw / 2 + t1 * cw
        for y in (-cd / 2, cd / 2):
            tint = CORAL if i % 2 == 0 else CREAM
            p0 = canopy_c + Vector((x0, y, 0))
            p1 = canopy_c + Vector((x1, y, 0))
            mid = canopy_c + Vector(((x0 + x1) / 2, y + (0.05 if y < 0 else -0.05), -0.1))
            build.quad('weave', tint, [p0, p1, mid])
            build.quad('weave', tint, [mid, p1, p0])
    return build.finish()


# --------------------------------------------------------------- railing --

def railing(name: str = 'railing') -> bpy.types.Object:
    build = Build(name)
    length, h = 4.0, 0.95
    post_size = 0.14
    build.box('timber', TIMBER2, (0, 0, h / 2), (post_size, post_size, h), bevel=0.016, dense=0.3)
    build.box('timber', TIMBER, (0, 0, h + 0.03), (post_size + 0.04, post_size + 0.04, 0.06), bevel=0.014)
    build.box('timber', TIMBER, (length / 2, 0, h), (length, post_size * 0.9, 0.09), bevel=0.016, dense=0.4)
    for i, frac in enumerate((0.3, 0.52, 0.74)):
        z = h * frac
        build.tube('steel', scale3(CREAM, 0.85), [(post_size / 2, 0, z), (length, 0, z)], radius=0.009, steps=8, caps=True)
    return build.finish()


# ----------------------------------------------------------------- string_pole --

def string_pole(name: str = 'string_pole') -> bpy.types.Object:
    build = Build(name)
    h = 4.4
    profile = [(0.07, 0.0), (0.075, 0.04), (0.055, 0.12)]
    for i in range(1, 9):
        t = i / 9
        profile.append((0.05 - 0.022 * t, 0.12 + (h * 0.97 - 0.12) * t))
    bent_column(build, 'metal', IRON, profile, lean=0.04, lean_dir=1.1, steps=9, caps=False)
    build.lathe('metal', IRON, [(0.03, h * 0.97), (0.035, h)], steps=9)
    hook_c = Vector((0, 0, h - 0.02))
    arc = []
    for i in range(8):
        a = math.radians(200 - 260 * i / 7)
        arc.append(hook_c + Vector((math.cos(a) * 0.06, 0, math.sin(a) * 0.06 + 0.06)))
    build.tube('metal', IRON, arc, radius=0.009, steps=5, caps=True)
    max_z = max((v.co.z for v in build.bm.verts), default=h)
    if max_z > 0:
        s = h / max_z
        bmesh.ops.scale(build.bm, vec=(s, s, s), verts=list(build.bm.verts))
    return build.finish()


# ------------------------------------------------------------------- tower --

def tower(name: str = 'tower') -> bpy.types.Object:
    build = Build(name)
    deck_h = 2.3
    plat_w, plat_d = 2.4, 2.0
    leg_inset = 0.22
    legs = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            x = sx * (plat_w / 2 - leg_inset)
            y = sy * (plat_d / 2 - leg_inset)
            top = Vector((x * 0.94, y * 0.94, deck_h))
            bottom = Vector((x, y, 0))
            build.tube('timber', TIMBER2, [bottom, top], radius=0.075, steps=8, caps=True)
            legs.append((bottom, top))
    for (b0, t0), (b1, t1) in ((legs[0], legs[1]), (legs[2], legs[3]), (legs[0], legs[2]), (legs[1], legs[3])):
        build.tube('timber', TIMBER, [b0.lerp(t0, 0.28), b1.lerp(t1, 0.72)], radius=0.035, steps=6, caps=True)
        build.tube('timber', TIMBER, [b0.lerp(t0, 0.72), b1.lerp(t1, 0.28)], radius=0.035, steps=6, caps=True)
    build.box('planks', TIMBER, (0, 0, deck_h + 0.03), (plat_w, plat_d, 0.06), bevel=0.012, dense=0.3)
    rail_h = 0.5
    for sx in (-1, 1):
        x = sx * (plat_w / 2 - 0.05)
        build.box('timber', TIMBER2, (x, 0, deck_h + 0.06 + rail_h / 2), (0.05, plat_d - 0.1, rail_h), bevel=0.01)
    hut_w, hut_d, hut_h = plat_w * 0.86, plat_d * 0.7, 1.55
    hut_c = Vector((0, -0.05, deck_h + 0.06 + hut_h / 2))
    build.box('siding', CREAM, hut_c, (hut_w, hut_d, hut_h), bevel=0.016, dense=0.3)
    win_w, win_h = hut_w * 0.42, hut_h * 0.32
    build.box('window', scale3(CREAM, 0.3), hut_c + Vector((0, hut_d / 2 - 0.01, hut_h * 0.1)), (win_w, 0.02, win_h), bevel=0.004)
    build.box('timber', TIMBER2, hut_c + Vector((0, hut_d / 2, hut_h * 0.1)), (win_w + 0.05, 0.03, win_h + 0.05), bevel=0.006)
    door_w, door_h = hut_w * 0.3, hut_h * 0.72
    build.box('paint', DEEP_TEAL, hut_c + Vector((hut_w * 0.26, -hut_d / 2 - 0.005, -hut_h / 2 + door_h / 2)),
              (door_w, 0.02, door_h), bevel=0.006)
    roof_c = hut_c + Vector((0, 0, hut_h / 2 + 0.02))
    roof_overhang = 0.18
    for sign in (-1, 1):
        build.box('corrugated', CORAL, roof_c + Vector((0, sign * hut_d * 0.27, 0.1)),
                   (hut_w + roof_overhang * 2, hut_d * 0.58, 0.04), bevel=0.01,
                   rotate=(sign * math.radians(22), 0, 0))
    build.box('timber', TIMBER, roof_c + Vector((0, 0, 0.02)), (hut_w * 0.3, hut_d + roof_overhang * 2, 0.1), bevel=0.01)
    ramp_len, ramp_w = 3.4, 0.9
    ramp_run = math.sqrt(ramp_len ** 2 - deck_h ** 2) if ramp_len > deck_h else ramp_len
    ramp_angle = math.atan2(deck_h, ramp_run)
    ramp_c = Vector((0, plat_d / 2 + ramp_run / 2 + 0.05, deck_h / 2))
    build.box('planks', TIMBER, ramp_c, (ramp_w, ramp_len, 0.05), bevel=0.01, rotate=(-ramp_angle, 0, 0), dense=0.25)
    for sign in (-1, 1):
        build.box('timber', TIMBER2, ramp_c + Vector((sign * ramp_w / 2, 0, 0.18)), (0.04, ramp_len, 0.3),
                   bevel=0.01, rotate=(-ramp_angle, 0, 0))
    target_h = 5.0
    max_z = max((v.co.z for v in build.bm.verts), default=target_h)
    if max_z > 0:
        s = target_h / max_z
        bmesh.ops.scale(build.bm, vec=(s, s, s), verts=list(build.bm.verts))
    return build.finish()


# -------------------------------------------------------------------- gull --

def gull(name: str = 'gull') -> list[bpy.types.Object]:
    # Body runs along Y with the head/beak at -Y (front); wings (below) extend along +-X.
    body_build = Build(name)
    body_build.lathe('paint', CREAM, [(0.0, -0.24), (0.05, -0.2), (0.085, -0.08), (0.08, 0.05), (0.06, 0.14),
                                       (0.045, 0.2), (0.0, 0.26)], axis='Y', steps=14)
    body_build.lathe('paint', srgb(0xD9D9D9), [(0.0, -0.1), (0.055, -0.06), (0.06, 0.02), (0.0, 0.07)],
                      center=(0, 0, -0.01), axis='Y', steps=12)
    body_build.lathe('paint', IRON, [(0.016, 0), (0.016, -0.09), (0.0, -0.13)], center=(0, -0.24, 0.0),
                      axis='Y', steps=8)
    for sign in (-1, 1):
        body_build.box('paint', GOLD, (sign * 0.012, -0.08, 0.0), (0.012, 0.1, 0.012), bevel=0.003,
                        rotate=(math.radians(14 * sign), 0, 0))
    body = body_build.finish()

    def wing(wing_name: str, sign: int) -> bpy.types.Object:
        wb = Build(wing_name)
        span = 0.58
        rings, tints = [], []
        steps = 7
        for i in range(steps + 1):
            t = i / steps
            chord = 0.22 * (1 - 0.65 * t ** 1.2)
            sweep = 0.1 * t ** 1.6
            droop = -0.05 * t ** 2.2
            x = sign * (span * t - sweep * 0.3)
            y_le = -chord * 0.35 - sweep
            y_te = chord * 0.65 - sweep
            z = droop
            th = 0.012 * (1 - t) + 0.003
            rings.append([Vector((x, y_le, z)), Vector((x, (y_le + y_te) / 2, z + th)),
                          Vector((x, y_te, z)), Vector((x, (y_le + y_te) / 2, z - th))])
            tints.append(lerp3(CREAM, srgb(0x6B6B6B), t ** 1.4))
        wb.loft('paint', tints[0], rings, caps=True, closed=True, tints=tints)
        obj = wb.finish(parent=body)
        obj.location = Vector((sign * 0.06, 0.02, 0.06))
        return obj

    wing_l = wing('gull_wing_l', -1)
    wing_r = wing('gull_wing_r', 1)
    return [body, wing_l, wing_r]


# ------------------------------------------------------------------- main --

def clamp_leaf_alpha(objs: list, min_alpha: float = 0.35) -> None:
    """After AO baking, keep Col alpha (occlusion) from crushing foliage too dark."""
    for obj in objs:
        if obj.type != 'MESH':
            continue
        mesh = obj.data
        if 'leaf' not in mesh.materials or 'Col' not in mesh.color_attributes:
            continue
        leaf_idx = mesh.materials.find('leaf')
        col = mesh.color_attributes['Col']
        for poly in mesh.polygons:
            if poly.material_index != leaf_idx:
                continue
            for li in poly.loop_indices:
                r, g, b, a = col.data[li].color
                col.data[li].color = (r, g, b, max(a, min_alpha))


ASSETS_LIST = [
    lambda: [palm_fan('palm_fan_a', 9.5, 1, 'compact')],
    lambda: [palm_fan('palm_fan_b', 12.0, 2, 'windswept')],
    lambda: [palm_fan('palm_fan_c', 14.5, 3, 'sparse_s')],
    lambda: [palm_date()],
    lambda: [planter()],
    lambda: [hedge()],
    lambda: [lamp_post()],
    lambda: [bench()],
    lambda: [bin_()],
    lambda: [bollard()],
    lambda: [bike()],
    lambda: [boardrack()],
    lambda: [parasol()],
    lambda: [cooler()],
    lambda: [cart()],
    lambda: [railing()],
    lambda: [string_pole()],
    lambda: [tower()],
    lambda: gull(),
]


def _frame(objs: list[bpy.types.Object]) -> tuple[float, float, float]:
    xs = [v.co for o in objs for v in o.data.vertices] if objs[0].data else []
    if not xs:
        return 1.0, 1.0, 1.0
    zmax = max(v.z for v in xs)
    xmax = max(abs(v.x) for v in xs)
    ymax = max(abs(v.y) for v in xs)
    return max(zmax, 0.3), max(xmax, 0.3), max(ymax, 0.3)


def main() -> None:
    PREVIEW.mkdir(parents=True, exist_ok=True)
    arg = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 1 else ''
    bpy.ops.wm.read_factory_settings(use_empty=True)

    if arg == 'judge':
        studio()
        variants = [('palm_fan_a', 9.5, 1, 'compact'), ('palm_fan_b', 12.0, 2, 'windswept'),
                    ('palm_fan_c', 14.5, 3, 'sparse_s')]
        for nm, ht, sd, style in variants:
            obj = palm_fan(nm, ht, sd, style)
            print('triangles', nm, triangles([obj]), file=sys.stderr)
            bake_occlusion([obj])
            clamp_leaf_alpha([obj])
            target_z = ht * 0.6
            for dist in (8, 25, 70):
                ratio = max(-0.98, min(0.98, (2.4 - target_z) / dist))
                elev = math.degrees(math.asin(ratio))
                render(str(PREVIEW / f'judge_{nm}_{dist}m.jpg'), (0, 0, target_z), dist, azimuth=20,
                       elevation=elev, lens=50, ground=None, size=(640, 480))
            render(str(PREVIEW / f'judge_{nm}_crown.png'), (0, 0, ht * 0.84), 3.2, azimuth=15, elevation=8, lens=45)
            render(str(PREVIEW / f'judge_{nm}_under.png'), (0, 0, ht * 0.82), ht * 0.3, azimuth=0, elevation=55, lens=40)
            obj.location = Vector((999, 0, 0))
        return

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
        h, xr, yr = _frame(objs)
        dist = max(h, xr, yr) * 2.2 + 1.5
        target = (0, 0, h * 0.5)
        for o in objs:
            tri_report.update(triangles([o]))
        if arg not in ('preview',):
            bake_occlusion(objs)
            clamp_leaf_alpha(objs)
        render(str(PREVIEW / f'{top.name}_wide.png'), target, dist, azimuth=25, elevation=12, lens=32)
        render(str(PREVIEW / f'{top.name}_close.png'), (0, 0, min(h * 0.5, 1.8)), 2.6, azimuth=-25, elevation=8, lens=45)
        if arg not in ('preview',):
            set_lighting(True)
            render(str(PREVIEW / f'{top.name}_dusk_wide.png'), target, dist, azimuth=25, elevation=12, lens=32)
            render(str(PREVIEW / f'{top.name}_dusk_close.png'), (0, 0, min(h * 0.5, 1.8)), 2.6, azimuth=-25, elevation=8, lens=45)
            set_lighting(False)
        col += 1
        top.location = Vector((col * 40.0, 0.0, 0.0))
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
