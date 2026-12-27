"""Roller Rush gameplay track pieces: barriers, gates, walls, rail post, pylon, deck lip, star, arch.

Run: /Applications/Blender.app/Contents/MacOS/Blender -b --python-exit-code 3 --python art/track.py -- [preview]
"""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from kit import ASSETS, Build, bake_occlusion, export, render, srgb, studio, triangles  # noqa: E402

import bpy  # noqa: E402
from mathutils import Euler, Matrix, Vector  # noqa: E402

class B(Build):
    """Build, but `box()` takes a half-extent like every other call in this file (radius-style, centered)."""

    def box(self, finish, tint, center, half, **kw):
        return super().box(finish, tint, center, tuple(2 * h for h in half), **kw)


MODE = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'build'
OUT = ASSETS / 'track.glb'
RENDER = Path('/tmp/rr-art/track')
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

# ------------------------------------------------------------------ 2D polygon stripe helpers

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


def checker_strip(build, w, h, depth, cell, center, colors, rotate=(0, 0, 0)):
    """A flat checkerboard strip (for trim), extruded along local Y."""
    nx = max(1, round(w / cell))
    cw = w / nx
    i = 0
    x = -w / 2
    while x < w / 2 - 1e-6:
        outline = [(x, -h / 2), (x + cw, -h / 2), (x + cw, h / 2), (x, h / 2)]
        build.slab('paint', colors[i % len(colors)], outline, depth, center=center, rotate=rotate, bevel=0.004)
        x += cw
        i += 1


def beacon(build, base, scale=1.0):
    """Amber safety beacon: short steel post + glowing barrel dome."""
    bx, by, bz = base
    build.box('steel', STEEL_D, (bx, by, bz + 0.05 * scale), (0.03 * scale, 0.03 * scale, 0.10 * scale), bevel=0.004)
    build.lathe('lamp', GOLD, [(0.0, 0.10 * scale), (0.07 * scale, 0.11 * scale), (0.075 * scale, 0.17 * scale),
                                (0.06 * scale, 0.22 * scale), (0.0, 0.25 * scale)], center=(bx, by, bz), steps=10)


def sandbag(build, center, length=0.42, width=0.22, height=0.17, tint=None, rot=0.0):
    tint = tint or srgb(0xC9B788)
    cx, cy, cz = center
    segs = 4
    for i in range(segs):
        t = (i + 0.5) / segs - 0.5
        bulge = math.cos(t * math.pi) ** 0.5
        seg_len = length / segs * 1.08
        ox = t * length * math.cos(rot)
        oy = t * length * math.sin(rot)
        build.box('cloth', tint, (cx + ox, cy + oy, cz + height * 0.5 * bulge),
                  (seg_len * 0.5, width * 0.5 * bulge, height * 0.5 * bulge),
                  rotate=(0, 0, rot), bevel=0.03, segments=3)


def a_frame(build, x, y_span, top_z, tint=STEEL_D, leg_w=0.045):
    """Steel A-frame trestle: two splayed legs + crossbar, centred at x, straddling y in [-y_span/2, y_span/2]."""
    spread = y_span * 0.5
    for s in (-1, 1):
        y0, y1 = s * spread, 0.0
        length = math.hypot(y1 - y0, top_z)
        angle = math.atan2(y1 - y0, top_z)
        build.box('steel', tint, (x, (y0 + y1) / 2, top_z / 2), (leg_w, leg_w, length / 2),
                  rotate=(angle, 0, 0), bevel=0.008)
    build.box('steel', tint, (x, 0.0, top_z * 0.55), (leg_w * 1.1, spread * 0.92, leg_w * 0.8), bevel=0.006)


# ------------------------------------------------------------------ assets

def build_barrier_a():
    """Street-works barricade: twin striped boards on steel A-frames with sandbags and beacons."""
    b = B('barrier_a')
    W, D, H = 2.13, 1.28, 0.915
    rail_w, rail_h, rail_depth = 1.92, 0.21, 0.045
    stripe = 0.17
    colors = [RED, CREAM]
    z_lo, z_hi = 0.24, 0.46
    for cx in (-0.78, 0.78):
        a_frame(b, cx, 0.9, z_hi + rail_h * 0.4)
    for z in (z_lo, z_hi):
        striped_board(b, rail_w, rail_h, rail_depth, (0.0, 0.0, z), stripe, colors)
        b.box('steel', STEEL_DK, (0.0, 0.0, z), (rail_w / 2 + 0.03, 0.012, rail_h / 2 + 0.01), bevel=0.004)
    # rear staggered brace + sandbag ballast filling the depth
    for s in (-1, 1):
        sandbag(b, (s * 0.78, 0.42, 0.0), rot=0.0, length=0.46, width=0.24, height=0.16)
        sandbag(b, (s * 0.78, -0.4, 0.0), rot=1.65, length=0.44, width=0.24, height=0.15, tint=srgb(0xBDAC7D))
    for cx in (-0.9, 0.9):
        beacon(b, (cx, 0.0, 0.60))
    obj = b.finish()
    return obj, (W, D, H)


def build_barrier_b():
    """DIY skate-spot blocker: stacked pallets with a striped plank and clipped beacons."""
    b = B('barrier_b')
    W, D, H = 2.13, 1.28, 0.915

    def pallet(cx, cy, cz, w=1.0, d=1.08, h=0.14, tint=TIMBER):
        slats = 5
        for i in range(slats):
            sx = cx - w / 2 + (i + 0.5) * w / slats
            t = tint if i % 2 == 0 else TIMBER2
            b.box('timber', t, (sx, cy, cz + h * 0.72), (w / slats * 0.42, d / 2, h * 0.18), bevel=0.006)
        for j in (-1, 0, 1):
            b.box('timber', TIMBER2, (cx + j * w * 0.38, cy, cz + h * 0.32), (0.05, d / 2 - 0.02, h * 0.32), bevel=0.006)
        for i in (0, slats - 1):
            sx = cx - w / 2 + (i + 0.5) * w / slats
            b.box('timber', WEATHERED, (sx, cy, cz + 0.015), (w / slats * 0.42, d / 2, 0.015), bevel=0.004)

    pallet(-0.52, 0.0, 0.0, w=1.0, d=1.1, h=0.14)
    pallet(0.52, 0.0, 0.0, w=1.0, d=1.1, h=0.14)
    pallet(0.5, 0.05, 0.145, w=0.9, d=0.95, h=0.14)

    plank_w, plank_h, plank_depth = 1.85, 0.30, 0.035
    striped_board(b, plank_w, plank_h, plank_depth, (0.02, -0.25, 0.60), 0.16, [RED, CREAM], rotate=(math.radians(-4), 0, math.radians(1.5)))
    b.box('timber', WEATHERED, (0.02, -0.25, 0.60), (plank_w / 2 + 0.03, 0.01, plank_h / 2 + 0.02), rotate=(math.radians(-4), 0, math.radians(1.5)), bevel=0.004)
    for cx in (-0.75, 0.7):
        beacon(b, (cx, -0.1, 0.30), scale=0.85)
    obj = b.finish()
    return obj, (W, D, H)


def build_barrier_wide():
    """Linked water-filled plastic barriers: moulding seams, lifting eyes, scuffs, amber beacons, a striped top
    rail and reflective hazard end caps wrapping the outer tips."""
    b = B('barrier_wide')
    W, D, H = 6.63, 1.28, 0.915
    seg_len, gap = 2.15, 0.09
    n = 3
    base_w, mid_w, top_w = 0.85, 0.6, 0.35
    base_h, mid_h, top_h = 0.28, 0.22, 0.13
    starts = [-W / 2 + i * (seg_len + gap) for i in range(n)]
    tints = [srgb(0xE2E7E9), srgb(0xD3E8EA), srgb(0xE6E2D8)]
    stack_h = base_h + mid_h + top_h
    for i, x0 in enumerate(starts):
        cx = x0 + seg_len / 2
        tint = tints[i % len(tints)]
        b.box('plaster', tint, (cx, 0.0, base_h / 2), (seg_len / 2, base_w / 2, base_h / 2), bevel=0.02, dense=0.6)
        b.box('plaster', tint, (cx, 0.0, base_h + mid_h / 2), (seg_len / 2 - 0.02, mid_w / 2, mid_h / 2), bevel=0.02)
        b.box('plaster', tint, (cx, 0.0, base_h + mid_h + top_h / 2), (seg_len / 2 - 0.04, top_w / 2, top_h / 2), bevel=0.015)
        seam_tint = tuple(max(0.0, v * 0.82) for v in tint)
        for seam_x in (x0 + 0.02, x0 + seg_len - 0.02):
            b.box('plaster', seam_tint, (seam_x, 0.0, base_h * 0.5), (0.006, base_w / 2 - 0.01, base_h * 0.48), bevel=0.002, segments=1)
            b.box('plaster', seam_tint, (seam_x, 0.0, base_h + mid_h * 0.5), (0.006, mid_w / 2 - 0.01, mid_h * 0.46), bevel=0.002, segments=1)
        scuff_tint = lighten(tint, 0.3)
        b.box('plaster', scuff_tint, (cx - seg_len * 0.22, base_w * 0.3, base_h * 0.78), (0.1, 0.006, 0.03), bevel=0.003, segments=1)
        b.box('plaster', scuff_tint, (cx + seg_len * 0.15, -base_w * 0.28, base_h * 0.3), (0.07, 0.006, 0.05), bevel=0.003, segments=1)
        for fx in (x0 + 0.08, x0 + seg_len - 0.08):
            b.box('steel', STEEL_D, (fx, 0.0, base_h * 0.5), (0.025, base_w * 0.42, base_h * 0.38), bevel=0.004, segments=1)
        eye_x = cx + (seg_len * 0.26 if i % 2 == 0 else -seg_len * 0.26)
        b.tube('chrome', STEEL, [(eye_x, -0.04, stack_h), (eye_x, 0.0, stack_h + 0.045), (eye_x, 0.04, stack_h)], 0.009, steps=8, caps=False)
        if i:
            lx = x0 - gap / 2
            b.box('chrome', STEEL, (lx, 0.0, base_h * 0.55), (gap * 0.9, 0.05, 0.035), bevel=0.006, segments=1)
            b.box('chrome', STEEL, (lx, 0.0, base_h * 0.78), (gap * 0.9, 0.04, 0.03), bevel=0.006, segments=1)
    rail_h, rail_depth = 0.14, 0.05
    rail_z = stack_h + rail_h / 2 + 0.005
    striped_board(b, W - 0.1, rail_h, rail_depth, (0.0, 0.0, rail_z), 0.22, [RED, CREAM])
    b.box('steel', STEEL_DK, (0.0, 0.0, rail_z), (W / 2 - 0.02, 0.014, rail_h / 2 + 0.01), bevel=0.004, segments=1)
    for x0 in starts:
        beacon(b, (x0 + seg_len * 0.5, 0.0, rail_z + rail_h / 2 + 0.015), scale=0.6)
    for end_x, flip in ((-W / 2, False), (W / 2, True)):
        striped_board(b, base_w - 0.04, stack_h - 0.02, 0.025, (end_x, 0.0, stack_h / 2), 0.1, [GOLD2, BLACKISH],
                      flip=flip, rotate=(0, 0, math.radians(90)))
    obj = b.finish()
    return obj, (W, D, H)


def truss_beam(b, start, end, side, tint=STEEL, cross_steps=None, radius=0.028):
    """Box-truss segment: 4 corner chords + zigzag web bracing, `side` = half-size of square cross-section."""
    start, end = Vector(start), Vector(end)
    axis = end - start
    length = axis.length
    direction = axis.normalized()
    up = Vector((0, 0, 1)) if abs(direction.z) < 0.95 else Vector((1, 0, 0))
    right = direction.cross(up).normalized()
    up = right.cross(direction).normalized()
    offsets = [right * side + up * side, -right * side + up * side, -right * side - up * side, right * side - up * side]
    chords = [[start + o, end + o] for o in offsets]
    for chord in chords:
        b.tube('steel', tint, chord, radius, steps=6)
    steps = cross_steps or max(2, round(length / (side * 2.2)))
    for i in range(steps):
        t0, t1 = i / steps, (i + 1) / steps
        p0, p1 = start + axis * t0, start + axis * t1
        for j in range(4):
            k = (j + 1) % 4
            b.tube('steel', tint, [p0 + offsets[j], p1 + offsets[k]], radius * 0.75, steps=5)
        b.tube('steel', tint, [p0 + offsets[0], p0 + offsets[2]], radius * 0.7, steps=5)
        b.tube('steel', tint, [p0 + offsets[1], p0 + offsets[3]], radius * 0.7, steps=5)


def truss_path(b, points, side, tint=STEEL, radius=0.03):
    """Square-lattice truss following a polyline, cross-section fixed to world Y/Z (for a horizontal arcing span)."""
    points = [Vector(p) for p in points]
    offsets = [(side, side), (-side, side), (-side, -side), (side, -side)]
    for oy, oz in offsets:
        chord = [p + Vector((0, oy, oz)) for p in points]
        b.tube('steel', tint, chord, radius, steps=6)
    for i in range(len(points) - 1):
        p0, p1 = points[i], points[i + 1]
        for j in range(4):
            k = (j + 1) % 4
            oy0, oz0 = offsets[j]
            oy1, oz1 = offsets[k]
            b.tube('steel', tint, [p0 + Vector((0, oy0, oz0)), p1 + Vector((0, oy1, oz1))], radius * 0.75, steps=5)
        b.tube('steel', tint, [p0 + Vector((0, *offsets[0])), p0 + Vector((0, *offsets[2]))], radius * 0.7, steps=5)
        b.tube('steel', tint, [p0 + Vector((0, *offsets[1])), p0 + Vector((0, *offsets[3]))], radius * 0.7, steps=5)


def node_plate(b, pos, side, size=0.075, thickness=0.012, tint=STEEL):
    """Small flat gusset plate at a lattice corner, facing outward in X."""
    px, py, pz = pos
    for s in (-1, 1):
        for t in (-1, 1):
            b.box('chrome', tint, (px, py + s * side, pz + t * side), (thickness, size / 2, size / 2), bevel=0.006, segments=1)


def bulb_row(b, p0, p1, spacing, tint=GOLD2, scale=1.0):
    """A line of small 'lamp' bulbs between two points, roughly `spacing` apart."""
    p0, p1 = Vector(p0), Vector(p1)
    length = (p1 - p0).length
    n = max(2, round(length / spacing) + 1)
    for i in range(n):
        p = p0.lerp(p1, i / (n - 1))
        b.lathe('lamp', tint, [(0.0, 0.0), (0.016 * scale, 0.008 * scale), (0.018 * scale, 0.022 * scale), (0.0, 0.032 * scale)],
                center=tuple(p), steps=6)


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
              rotate=(0, theta, 0), bevel=0.01)


def build_gate(name, width):
    """Slide-under gantry: truss legs at outer edges, LED chevron panel, hazard stripe, padded lip, cables."""
    b = B(name)
    D, H = 2.38, 2.53
    leg_edge = 0.14
    leg_half = leg_edge / 2
    leg_x = width / 2 - leg_half
    header_side = 0.11
    header_z = H - 0.14
    for s in (-1, 1):
        x = s * leg_x
        truss_beam(b, (x, 0.0, 0.0), (x, 0.0, header_z), leg_half * 0.65, cross_steps=5)
        b.box('steel', STEEL_DK, (x, 0.0, 0.03), (leg_half, D * 0.46, 0.035), bevel=0.006)
    beam_y = 0.0
    truss_beam(b, (-width / 2 + leg_half, beam_y, header_z), (width / 2 - leg_half, beam_y, header_z), header_side, cross_steps=max(4, round(width / 0.9)))

    panel_top, panel_bot = H - 0.30, 1.32
    panel_h = panel_top - panel_bot
    panel_w = width - 2 * leg_edge - 0.10
    panel_cz = (panel_top + panel_bot) / 2
    panel_front = -0.09
    b.box('paint', NAVY, (0.0, panel_front + 0.04, panel_cz), (panel_w / 2, 0.04, panel_h / 2), bevel=0.012)
    n_chev = max(2, round(width / 2.4))
    gap = panel_w / (n_chev + 0.4)
    cw = gap * 0.92
    chev_margin = 0.165
    apex_z = panel_bot + chev_margin
    chev_height = panel_h - 2 * chev_margin
    for i in range(n_chev):
        cx = -panel_w / 2 + gap * (i + 0.7)
        chevron(b, (cx, panel_front - 0.025, apex_z), cw, 0.09, chev_height)
    hz = panel_bot + 0.105
    striped_board(b, panel_w + 0.06, 0.11, 0.03, (0.0, panel_front - 0.025, hz), 0.1, [YELLOW, BLACKISH])
    glow_z = panel_bot + 0.03
    b.box('neon', srgb(0xF4FF4D), (0.0, panel_front - 0.03, glow_z), (panel_w / 2 + 0.04, 0.015, 0.015), bevel=0.006, segments=1)
    b.box('rubber', RUBBER_BLACK, (0.0, panel_front - 0.045, panel_bot - 0.015), (panel_w / 2 + 0.03, 0.03, 0.025),
          bevel=0.012, segments=1)
    n_bolts = max(3, round(width / 1.0))
    for i in range(n_bolts):
        bx = -panel_w / 2 + panel_w * i / (n_bolts - 1) if n_bolts > 1 else 0.0
        b.box('chrome', STEEL, (bx, panel_front - 0.01, panel_top - 0.03), (0.02, 0.012, 0.02), bevel=0.004, segments=1)
    bulb_row(b, (-panel_w / 2 + 0.05, panel_front - 0.015, panel_top + 0.02), (panel_w / 2 - 0.05, panel_front - 0.015, panel_top + 0.02),
              0.2, tint=GOLD2, scale=0.75)
    for s in (-1, 1):
        cable_x = s * (panel_w / 2 - 0.08)
        b.tube('steel', STEEL_DK, [(cable_x, panel_front + 0.03, H - 0.18), (cable_x, panel_front + 0.06, panel_top + 0.02)], 0.008, steps=5)
    obj = b.finish()
    return obj, (width, D, H)


def container_hardware(b, width, height, cy):
    """Locking bars and hinges for the shipping-container wall front."""
    bar_z0, bar_z1 = height * 0.08, height * 0.92
    for s in (-1, 1):
        bx = s * width * 0.14
        b.box('steel', STEEL_D, (bx, cy, (bar_z0 + bar_z1) / 2), (0.022, 0.012, (bar_z1 - bar_z0) / 2), bevel=0.006, segments=1)
        for hz in (bar_z0, (bar_z0 + bar_z1) / 2, bar_z1):
            b.box('steel', STEEL_DK, (bx, cy, hz), (0.045, 0.018, 0.05), bevel=0.006, segments=1)
    for hz in (height * 0.1, height * 0.5, height * 0.9):
        for s in (-1, 1):
            b.box('steel', STEEL_DK, (s * width * 0.46, cy, hz), (0.05, 0.02, 0.07), bevel=0.006, segments=1)


def neon_x(b, center, size, depth=0.05, tint=ROSE, thickness=0.14):
    """Two beveled neon bars crossing in the front (XZ) face, forming a big X."""
    cx, cy, cz = center
    bar_len = size * 1.08
    for s in (-1, 1):
        b.box('neon', tint, (cx, cy, cz), (bar_len / 2, depth / 2, thickness / 2), rotate=(0, s * math.radians(45), 0), bevel=0.012)
    b.box('steel', STEEL_DK, (cx, cy, cz), (thickness * 0.55, depth * 0.62, thickness * 0.55), bevel=0.01)


def lighten(color, amount):
    return tuple(min(1.0, v + (1.0 - v) * amount) for v in color)


def hazard_border(b, w, h, cy, stripe_w=0.14, colors=(YELLOW, BLACKISH), depth=0.02, z0=0.0, band=0.3):
    """A diagonal-striped hazard frame around a wall's front face, for a long-range silhouette read."""
    striped_board(b, w, stripe_w, depth, (0.0, cy, z0 + h - stripe_w / 2), band, colors, bevel=0.003)
    striped_board(b, w, stripe_w, depth, (0.0, cy, z0 + stripe_w / 2), band, colors, bevel=0.003)
    striped_board(b, stripe_w, h - 2 * stripe_w, depth, (-w / 2 + stripe_w / 2, cy, z0 + h / 2), band, colors, bevel=0.003)
    striped_board(b, stripe_w, h - 2 * stripe_w, depth, (w / 2 - stripe_w / 2, cy, z0 + h / 2), band, colors, bevel=0.003)


WALL_RED = srgb(0xC8402E)
WALL_TEAL = srgb(0x1E8E86)
WALL_GOLD = srgb(0xD79A2C)
WALL_PLUM = srgb(0x8D4C9B)
WALL_ORANGE = srgb(0xE07A2E)


def build_wall_a():
    """Go-around wall: strapped stack of road cases and crates with a lit rose-red X and a hazard border."""
    b = B('wall_a')
    W, D, H = 2.13, 1.28, 3.8
    h_acc = 0.0
    heights = [0.78, 0.74, 0.8, 0.76, 0.72]
    tints_cycle = [WALL_RED, WALL_TEAL, WALL_GOLD, WALL_PLUM, WALL_ORANGE]
    sticker_colors = [CREAM, GOLD2, TEAL, CORAL]
    case_front = -D / 2 + 0.02
    for i, h in enumerate(heights):
        cz = h_acc + h / 2
        split = 2 if i % 2 == 0 else 1
        case_w = W / split
        for j in range(split):
            cx = -W / 2 + case_w * (j + 0.5)
            depth = D - 0.04 if j == split - 1 or split == 1 else D * 0.6
            cy = 0.0 if split == 1 else (0.0 if j == split - 1 else D * 0.18)
            tint = tints_cycle[(i + j) % len(tints_cycle)]
            b.box('metal', tint, (cx, cy, cz), (case_w / 2 - 0.02, depth / 2, h / 2), bevel=0.02)
            front_y = cy - depth / 2 + 0.05
            wear = lighten(tint, 0.4)
            b.box('metal', wear, (cx, front_y - 0.002, cz + h / 2 - 0.015), (case_w / 2 - 0.05, 0.006, 0.012), bevel=0.003, segments=1)
            for sx in (-1, 1):
                b.box('chrome', STEEL, (cx + sx * (case_w / 2 - 0.05), front_y, cz),
                      (0.035, 0.035, h / 2 - 0.03), bevel=0.006, segments=1)
            if (i + j) % 2 == 0:
                b.box('paint', CREAM, (cx - case_w * 0.14, front_y - 0.005, cz - h * 0.12), (case_w * 0.13, 0.004, 0.05), bevel=0.004, segments=1)
            sc = sticker_colors[(i * 2 + j) % len(sticker_colors)]
            b.box('paint', sc, (cx + case_w * 0.22, front_y - 0.006, cz + h * 0.2), (0.06, 0.004, 0.045),
                  rotate=(0, math.radians(8 if j % 2 == 0 else -8), 0), bevel=0.004, segments=1)
        h_acc += h + 0.004
    total_h = h_acc
    strap_colors = [WALL_GOLD, BLACKISH, WALL_GOLD]
    for k, sz in enumerate((total_h * 0.28, total_h * 0.62, total_h * 0.9)):
        b.box('cloth', strap_colors[k % len(strap_colors)], (0.0, D * 0.05, sz), (W / 2 - 0.01, 0.025, 0.02), bevel=0.003)
        b.box('chrome', STEEL, (W * 0.3, D * 0.05, sz), (0.045, 0.032, 0.028), bevel=0.004)
    hazard_border(b, W, total_h, case_front - 0.012, stripe_w=0.12)
    neon_x(b, (0.0, case_front - 0.012, total_h * 0.52), total_h * 0.8, depth=0.05, thickness=0.17)
    obj = b.finish()
    return obj, (W, D, H)


def build_wall_b():
    """Go-around wall: stickered, stencilled steel container end with locking bars, a strap, a lit rose-red X and a
    hazard border. Front (door) faces -Y."""
    b = B('wall_b')
    W, D, H = 2.13, 1.28, 3.8
    front = -D / 2 + 0.02
    frame = 0.09
    body_tint = srgb(0xE0472E)
    b.box('corrugated', body_tint, (0.0, 0.0, H / 2), (W / 2 - 0.01, D / 2 - 0.02, H / 2), bevel=0.012)
    for ex in (-W / 2 + 0.18, W / 2 - 0.18):
        b.box('corrugated', lighten(body_tint, 0.3), (ex, front - 0.001, H * 0.32), (0.05, 0.004, H * 0.2), bevel=0.006)
    for s in (-1, 1):
        b.box('steel', STEEL_D, (s * (W / 2 - frame * 0.5), front - 0.01, H / 2), (frame * 0.5, 0.012, H / 2), bevel=0.006, segments=1)
    b.box('steel', STEEL_D, (0.0, front - 0.01, H - frame * 0.5), (W / 2, 0.012, frame * 0.5), bevel=0.006, segments=1)
    b.box('steel', STEEL_D, (0.0, front - 0.01, frame * 0.5), (W / 2, 0.012, frame * 0.5), bevel=0.006, segments=1)
    container_hardware(b, W, H, front - 0.005)
    tag_specs = [((-0.55, 1.4), 0.5, 0.18, TEAL, -18), ((0.3, 2.3), 0.62, 0.22, YELLOW, 10),
                 ((-0.2, 0.7), 0.45, 0.16, CORAL, -6), ((0.6, 3.1), 0.4, 0.15, GOLD2, 20),
                 ((0.55, 0.5), 0.3, 0.12, CREAM, 0), ((-0.6, 2.9), 0.35, 0.13, WALL_PLUM, -12)]
    for (tx, tz), tw, th, tint, rot in tag_specs:
        b.box('paint', tint, (tx, front - 0.012, tz), (tw / 2, 0.003, th / 2), rotate=(0, math.radians(rot), 0), bevel=0.004, segments=1)
    b.box('paint', CREAM, (0.75, front - 0.012, 2.0), (0.22, 0.003, 0.03), bevel=0.003, segments=1)
    b.box('cloth', WALL_GOLD, (0.0, D * 0.1, H * 0.55), (W / 2 - 0.03, 0.02, 0.018), bevel=0.003, segments=1)
    hazard_border(b, W, H, front - 0.016, stripe_w=0.12)
    neon_x(b, (0.0, front - 0.015, H * 0.52), H * 0.8, depth=0.04, thickness=0.17)
    obj = b.finish()
    return obj, (W, D, H)


def build_rail_post():
    """Steel post holding a grind rail: saddle clamp at z=0, gusset, base collar at z=-3.8."""
    b = B('rail_post')
    top_z, bot_z = 0.0, -3.8
    radius = 0.045
    b.tube('steel', STEEL_D, [(0, 0, top_z - 0.02), (0, 0, bot_z + 0.12)], radius, steps=8)
    b.lathe('steel', STEEL_D, [(radius * 0.9, 0.12), (radius * 1.5, 0.08), (radius * 1.7, 0.0), (radius * 1.5, -0.05)],
            center=(0, 0, bot_z + 0.03), steps=8)
    saddle_r = radius * 2.0
    b.lathe('steel', STEEL, [(0.0, -0.05), (saddle_r, -0.05), (saddle_r, 0.04), (radius * 1.1, 0.06)],
            center=(0, 0, top_z - 0.02), steps=8)
    for s in (-1, 1):
        b.slab('steel', STEEL, [(0.0, 0.0), (0.0, -0.22), (0.16, 0.0)], 0.018,
               center=(0.0, s * (radius + 0.01), top_z - 0.16), bevel=0.003)
    obj = b.finish()
    return obj, (radius * 4, radius * 4, top_z - bot_z)


def build_pylon():
    """Bent: cap beam at z=-0.32, two raked piles to z=-4.6 with cross bracing and bolted shoes."""
    b = B('pylon')
    width = 7.0
    cap_z = -0.32
    pile_bot_z = -4.6
    rake = 1.05
    radius = 0.145
    rings_tints = []

    def pile(x_top, x_bot):
        steps = 7
        sides = 8
        p0 = Vector((x_top, 0, cap_z - 0.05))
        p1 = Vector((x_bot, 0, pile_bot_z))
        rings = []
        tints = []
        for i in range(steps + 1):
            t = i / steps
            p = p0.lerp(p1, t)
            z = p.z
            stain_t = max(0.0, 1 - abs((z - (-3.0)) / 0.8))
            tint = tuple(STEEL[c] * (1 - stain_t * 0.55) + STAIN[c] * (stain_t * 0.55) for c in range(3))
            tints.append(tint)
            ring = [p + Vector((math.cos(a) * radius * (1 - 0.12 * t), math.sin(a) * radius * (1 - 0.12 * t), 0))
                    for a in (2 * math.pi * k / sides for k in range(sides))]
            rings.append(ring)
        b.loft('steel', STEEL, rings, caps=True, tints=tints)
        return p0, p1

    tops_bots = [(-width / 2 + radius, -width / 2 + radius + rake), (width / 2 - radius, width / 2 - radius - rake)]
    ends = [pile(*tb) for tb in tops_bots]
    b.box('steel', STEEL_D, (0.0, 0.0, cap_z - 0.095), (width / 2 - 0.02, 0.34, 0.085), bevel=0.012)
    for (p0, p1), s in zip(ends, (-1, 1)):
        b.box('steel', STEEL_DK, (p0.x, 0.0, cap_z - 0.16), (radius + 0.002, radius + 0.002, 0.03), bevel=0.006)
        for a in range(4):
            ang = a / 4 * 2 * math.pi
            b.box('chrome', STEEL, (p0.x + math.cos(ang) * radius * 0.85, math.sin(ang) * radius * 0.85, cap_z - 0.16),
                  (0.018, 0.018, 0.025), bevel=0.004, segments=1)
    b.tube('steel', STEEL_D, [(tops_bots[0][0], 0, -1.6), (tops_bots[1][0], 0, -2.3)], 0.045, steps=6)
    b.tube('steel', STEEL_D, [(tops_bots[0][0], 0, -2.3), (tops_bots[1][0], 0, -1.6)], 0.045, steps=6)
    b.tube('steel', STEEL_D, [(tops_bots[0][0] * 0.3, 0, -0.9), (tops_bots[1][0] * 0.3, 0, -0.9)], 0.04, steps=6)
    for (p0, p1) in ends:
        mid = p0.lerp(p1, 0.55)
        for i in range(3):
            ang = i / 3 * 2 * math.pi + 0.3
            r = radius * 1.3
            b.lathe('sand', BARNACLE, [(0.0, 0.0), (0.02, 0.008), (0.015, 0.02), (0.0, 0.025)],
                    center=(mid.x + math.cos(ang) * r, math.sin(ang) * r, mid.z + (i - 1) * 0.16), steps=5)
    obj = b.finish()
    return obj, (width, 0.7, cap_z - pile_bot_z)


def build_deck_lip():
    """Track deck end beam: coping pipe at the y=0 top edge, bolted plates, LED recess, rubber bumpers."""
    b = B('deck_lip')
    W, depth_y, drop = 7.26, 0.5, 0.62
    body_top, body_bot = -0.06, -drop
    b.box('metal', STEEL_D, (0.0, depth_y / 2 - 0.02, (body_top + body_bot) / 2),
          (W / 2, depth_y / 2 - 0.02, (body_top - body_bot) / 2), bevel=0.02)
    pipe_r = 0.05
    b.tube('chrome', STEEL, [(-W / 2 + pipe_r, 0.0, -pipe_r), (W / 2 - pipe_r, 0.0, -pipe_r)], pipe_r, steps=10)
    led_z = body_top - 0.1
    b.box('steel', STEEL_DK, (0.0, 0.015, led_z), (W / 2 - 0.05, 0.018, 0.035), bevel=0.004)
    b.box('neon', WHITE_NEON, (0.0, 0.03, led_z), (W / 2 - 0.08, 0.01, 0.018), bevel=0.003)
    n_plate = 5
    for i in range(n_plate):
        bx = -W / 2 + W * (i + 0.5) / n_plate
        b.box('steel', STEEL, (bx, 0.06, body_bot + 0.1), (0.1, 0.02, 0.09), bevel=0.006, segments=1)
        for s in (-1, 1):
            b.box('chrome', STEEL, (bx + s * 0.07, 0.065, body_bot + 0.1), (0.015, 0.012, 0.015), bevel=0.003, segments=1)
    n_bump = 7
    for i in range(n_bump):
        bx = -W / 2 + W * (i + 0.5) / n_bump
        b.box('rubber', RUBBER_BLACK, (bx, 0.09, (body_top + body_bot) / 2), (0.14, 0.02, (body_top - body_bot) / 2 - 0.05),
              bevel=0.015, segments=1)
    obj = b.finish()
    return obj, (W, depth_y, drop)


def star_outline(outer, inner, points=5, rot=math.pi / 2):
    verts = []
    for i in range(points * 2):
        r = outer if i % 2 == 0 else inner
        a = rot + i * math.pi / points
        verts.append((math.cos(a) * r, math.sin(a) * r))
    return verts


def build_star():
    """Pickup: chunky faceted saturated-gold star with a thin bright neon rim line on both faces."""
    b = B('star')
    outer, inner = 0.29, 0.145
    depth = 0.18
    outline = star_outline(outer, inner)
    gold = srgb(0xFFA726)
    b.slab('gloss', gold, outline, depth, bevel=0.035)
    rim_tint = TEAL
    for side in (-1, 1):
        y = side * (depth / 2 + 0.006)
        path = [(x, y, z) for x, z in outline] + [(outline[0][0], y, outline[0][1])]
        b.tube('neon', rim_tint, path, 0.012, steps=6, caps=False)
    obj = b.finish()
    return obj, (outer * 2, depth, outer * 2)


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


def _text_matrix(text_obj, translate, rotate, scale, shear):
    world = text_obj.matrix_world.copy()
    shear_m = Matrix.Identity(4)
    shear_m[0][1] = shear
    return Matrix.Translation(Vector(translate)) @ Euler(rotate).to_matrix().to_4x4() @ Matrix.Scale(scale, 4) @ shear_m @ world


def merge_text_into(build, text_obj, finish, tint, translate=(0, 0, 0), rotate=(0, 0, 0), scale=1.0, shear=0.0):
    mesh = text_obj.data
    mat = _text_matrix(text_obj, translate, rotate, scale, shear)
    slot = build._slot(finish)
    bm = build.bm
    vmap = {}
    for poly in mesh.polygons:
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
        face.material_index = slot
        face.smooth = True
        for loop in face.loops:
            loop[build.tint] = (*tint, 1)
    bpy.data.objects.remove(text_obj, do_unlink=True)


def merge_channel_text(build, text_obj, finishes, translate=(0, 0, 0), rotate=(0, 0, 0), scale=1.0, shear=0.0):
    """Merges a converted text mesh with per-face finishes: 'cap' (front/back), 'return' (side wall), 'bevel' (rim)."""
    mesh = text_obj.data
    mat = _text_matrix(text_obj, translate, rotate, scale, shear)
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
    xs, ys, zs = [v.x for v in world_bbox], [v.y for v in world_bbox], [v.z for v in world_bbox]
    return {'x0': min(xs), 'x1': max(xs), 'z0': min(zs), 'z1': max(zs), 'front_y': min(ys)}


def build_arch():
    """Festival start gantry: square lattice truss towers on ballasted base plates, a deep curved truss overhead
    carrying free-standing channel-letter marquee lettering, a big neon star, bunting and two PA speaker boxes."""
    b = B('arch')
    width, depth = 9.6, 1.2
    opening_w, opening_h = 8.0, 5.2
    tower_w = (width - opening_w) / 2
    tower_cx = (opening_w + tower_w) / 2
    tower_side = tower_w * 0.3
    tower_top = opening_h + 0.05
    sagitta = 1.15
    crown_z = tower_top + sagitta

    # --- towers: square lattice, node plates, base plate + ballast, low colour panels, speaker boxes ---
    cross_steps = 9
    panel_colors = [CORAL, TEAL, GOLD]
    for s in (-1, 1):
        cx = s * tower_cx
        truss_beam(b, (cx, 0.0, 0.0), (cx, 0.0, tower_top), tower_side, cross_steps=cross_steps)
        for i in range(1, cross_steps):
            node_plate(b, (cx, 0.0, tower_top * i / cross_steps), tower_side)
        b.box('steel', STEEL_D, (cx, 0.0, 0.02), (tower_w * 0.62, depth * 0.42, 0.02), bevel=0.012)
        ballast_tint = srgb(0x5d6066)
        for k, bx in enumerate((cx - tower_side * 0.95, cx + tower_side * 0.95)):
            b.box('plaster', ballast_tint, (bx, 0.0, 0.17), (0.17, 0.17, 0.15), bevel=0.015, dense=0.3)
            b.box('plaster', ballast_tint, (bx, 0.0, 0.36), (0.14, 0.14, 0.13), bevel=0.012)
        for j, pc in enumerate(panel_colors):
            pz = 0.55 + j * 0.42
            b.box('paint', pc, (cx, -depth / 2 + 0.1, pz), (tower_side * 0.8, 0.02, 0.17), bevel=0.01)
        spk_z = tower_top * 0.58
        b.box('metal', STEEL_DK, (cx, depth / 2 - 0.14, spk_z), (0.19, 0.16, 0.24), bevel=0.015)
        b.box('steel', BLACKISH, (cx, depth / 2 - 0.26, spk_z), (0.15, 0.015, 0.2), bevel=0.008)
        for gz in (spk_z - 0.08, spk_z + 0.08):
            b.box('chrome', STEEL, (cx, depth / 2 - 0.28, gz), (0.1, 0.008, 0.012), bevel=0.003, segments=1)

    # --- deep curved truss spanning tower to tower ---
    n_arc = 10
    arc_pts = []
    for i in range(n_arc + 1):
        t = i / n_arc
        x = -tower_cx + t * (2 * tower_cx)
        z = tower_top + sagitta * (1 - (x / tower_cx) ** 2)
        arc_pts.append((x, 0.0, z))
    truss_path(b, arc_pts, tower_side * 0.85, radius=0.032)

    def truss_z(x):
        return tower_top + sagitta * (1 - (x / tower_cx) ** 2)

    # --- slim lattice sign frame: posts up from the curved truss, diagonal back-stays, checker trim ---
    frame_side = 0.125
    sign_gap = 0.35
    frame_bottom = crown_z + sign_gap
    frame_z = frame_bottom + frame_side
    frame_w = opening_w * 0.86
    truss_beam(b, (-frame_w / 2, 0.0, frame_z), (frame_w / 2, 0.0, frame_z), frame_side,
               cross_steps=max(5, round(frame_w / 1.15)))
    for sx in (-1, 1):
        px = sx * frame_w / 2.1
        post_z = truss_z(px)
        for sy in (-1, 1):
            py = sy * frame_side * 0.8
            b.tube('steel', STEEL_D, [(px, py, post_z), (px, py, frame_z - frame_side)], 0.028, steps=6)
        stay_x = px * 0.55
        stay_z = truss_z(stay_x)
        b.tube('steel', STEEL_DK, [(stay_x, 0.0, stay_z), (px, 0.0, frame_z + frame_side * 0.7)], 0.018, steps=6)
    checker_strip(b, frame_w - 0.06, 0.08, 0.02, 0.32, (0.0, -frame_side - 0.06, frame_z - frame_side - 0.05), [CREAM, PLUM])

    # --- marquee channel letters: self-lit warm faces, painted coral/teal returns, neon rim, bulbs, standoffs ---
    letters_h = 1.1
    ratio = cap_height_ratio()
    text_size = letters_h / ratio
    shear = 0.22
    roller_obj = text_mesh('ROLLER', text_size, 0.1, bevel=0.02, bevel_res=2)
    rush_obj = text_mesh('RUSH', text_size, 0.1, bevel=0.02, bevel_res=2)

    def extent_x(obj):
        bbox = [v for v in obj.bound_box]
        return max(v[0] for v in bbox) - min(v[0] for v in bbox)

    roller_w, rush_w = extent_x(roller_obj), extent_x(rush_obj)
    gap_word = 0.4
    text_rotate = (math.radians(90), 0, 0)
    sign_y = -frame_side - 0.14
    sign_z = frame_bottom
    finishes_roller = {'cap': ('neon', srgb(0xFFE9C0)), 'return': ('paint', CORAL), 'bevel': ('neon', CORAL)}
    finishes_rush = {'cap': ('neon', srgb(0xFFB02E)), 'return': ('paint', TEAL), 'bevel': ('neon', TEAL)}
    roller_box = merge_channel_text(b, roller_obj, finishes_roller,
                                     translate=(-(gap_word / 2 + rush_w / 2), sign_y, sign_z),
                                     rotate=text_rotate, scale=1.0, shear=shear)
    rush_box = merge_channel_text(b, rush_obj, finishes_rush,
                                   translate=((gap_word / 2 + roller_w / 2), sign_y, sign_z),
                                   rotate=text_rotate, scale=1.0, shear=shear)
    letters_top = max(roller_box['z1'], rush_box['z1'])
    letters_bot = min(roller_box['z0'], rush_box['z0'])
    bulb_y = min(roller_box['front_y'], rush_box['front_y']) - 0.02
    for box in (roller_box, rush_box):
        bulb_row(b, (box['x0'], bulb_y, letters_top + 0.05), (box['x1'], bulb_y, letters_top + 0.05), 0.22, tint=GOLD2)
        bulb_row(b, (box['x0'], bulb_y, letters_bot - 0.05), (box['x1'], bulb_y, letters_bot - 0.05), 0.22, tint=CREAM)
    bracket_y = (-frame_side + sign_y) / 2
    bracket_half_y = abs(-frame_side - sign_y) / 2
    for box in (roller_box, rush_box):
        for bx in (box['x0'] + 0.08, (box['x0'] + box['x1']) / 2, box['x1'] - 0.08):
            b.box('steel', STEEL_D, (bx, bracket_y, letters_bot + 0.18), (0.022, bracket_half_y, 0.022), bevel=0.005, segments=1)

    # --- big neon star above centre, on its own mast rising from the truss crown ---
    star_r = 0.65
    star_outer = star_outline(star_r, star_r * 0.42)
    star_z = letters_top + 0.55
    star_y = 0.0
    b.slab('neon', GOLD, star_outer, 0.1, center=(0.0, star_y, star_z), bevel=0.02)
    b.slab('gloss', GOLD2, star_outline(star_r * 0.55, star_r * 0.24), 0.12, center=(0.0, star_y, star_z), bevel=0.015)
    b.tube('steel', STEEL_DK, [(0.0, star_y, crown_z), (0.0, star_y, star_z - star_r * 0.42)], 0.022, steps=6)
    b.box('steel', STEEL_D, (0.0, star_y, crown_z + 0.03), (0.06, 0.06, 0.03), bevel=0.008, segments=1)

    # --- bunting draped along the curved truss ---
    flag_colors = [CORAL, TEAL, GOLD, ROSE, CREAM]
    n_flags = max(10, round(width / 0.45))
    bunt_y = -0.2
    for i in range(n_flags):
        t = i / (n_flags - 1)
        x = -width / 2 + 0.15 + t * (width - 0.3)
        xc = max(-tower_cx, min(tower_cx, x))
        sag = math.sin(t * math.pi) * 0.22
        z = truss_z(xc) + 0.05 - sag
        tint = flag_colors[i % len(flag_colors)]
        b.quad('cloth', tint, [(x - 0.1, bunt_y, z), (x + 0.1, bunt_y, z), (x, bunt_y, z - 0.18)])
        b.quad('cloth', tint, [(x, bunt_y, z - 0.18), (x + 0.1, bunt_y, z), (x - 0.1, bunt_y, z)])
    b.tube('steel', STEEL_DK, [(-width / 2 + 0.15, bunt_y, truss_z(-tower_cx) + 0.05),
                                (0.0, bunt_y, truss_z(0.0) + 0.05 - 0.22),
                                (width / 2 - 0.15, bunt_y, truss_z(tower_cx) + 0.05)], 0.006, steps=6)

    total_h = star_z + star_r * 0.58
    obj = b.finish()
    return obj, (width, depth, total_h)


# ------------------------------------------------------------------ pipeline

BUILDERS = [
    ('barrier_a', build_barrier_a), ('barrier_b', build_barrier_b), ('barrier_wide', build_barrier_wide),
    ('gate_a', lambda: build_gate('gate_a', 2.13)), ('gate_wide', lambda: build_gate('gate_wide', 6.63)),
    ('wall_a', build_wall_a), ('wall_b', build_wall_b),
    ('rail_post', build_rail_post), ('pylon', build_pylon), ('deck_lip', build_deck_lip),
    ('star', build_star), ('arch', build_arch),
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
    sizes = {}
    for name, fn in BUILDERS:
        if ONLY and name not in ONLY:
            continue
        obj, size = fn()
        objects.append(obj)
        sizes[name] = size
        print(f'BUILT {name} size={tuple(round(s, 3) for s in size)}', file=sys.stderr)

    tris = triangles(objects)
    for name in sizes:
        print(f'TRIS {name} {tris.get(name, 0)}', file=sys.stderr)

    below_ground = {'rail_post': -3.8 / 2, 'pylon': -(0.32 + 4.6) / 2}

    def target_ground(obj):
        return None if obj.name in below_ground else (0.32, 0.26, 0.22)

    def target_z(obj, size):
        return below_ground.get(obj.name, size[2] * 0.35)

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
            render(str(RENDER / f'{obj.name}_prev.png'), (slots[obj.name], 0, target_z(obj, size)), dist,
                   azimuth=-30, elevation=14, ground=target_ground(obj))
        return

    if MODE == 'contact':
        groups = {'jump': ['barrier_a', 'barrier_b', 'barrier_wide'], 'slide': ['gate_a', 'gate_wide'],
                  'goaround': ['wall_a', 'wall_b']}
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
                tz = target_z(obj, size)
                ground = target_ground(obj)
                game_dist = max(7.0, max(size) * 1.5)
                render(str(out / f'{obj.name}_game.png'), (slots[obj.name], 0, tz), game_dist,
                       azimuth=-35, elevation=10, lens=35, size=(640, 480), ground=ground)
                close_dist = max(1.6, min(size[0], size[2]) * 2.2)
                render(str(out / f'{obj.name}_close.png'), (slots[obj.name], 0, tz), close_dist,
                       azimuth=-25, elevation=16, lens=55, size=(640, 480), ground=ground)
            for group, names in groups.items():
                for name in names:
                    if name not in slots:
                        continue
                    obj = next(o for o in objects if o.name == name)
                    size = sizes[name]
                    render(str(out / f'thumb_{name}.png'), (slots[name], 0, target_z(obj, size)), 13.0,
                           azimuth=-20, elevation=9, lens=35, size=(400, 300), ground=target_ground(obj))
        return

    # Everything sits at the origin for export, so each asset is baked with the others hidden.
    for obj in objects:
        for other in objects:
            other.hide_render = other is not obj
        bake_occlusion([obj], floor=obj.name not in ('star', 'rail_post', 'pylon', 'deck_lip'))
    for obj in objects:
        obj.hide_render = False
    export(OUT, objects)


main()
