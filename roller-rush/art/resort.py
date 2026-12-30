"""Houses, shops and rides along the boardwalk.

Run: /Applications/Blender.app/Contents/MacOS/Blender -b -P art/resort.py -- [preview] [names]
Fronts face -Y with the origin on the ground in the middle of the front, unless a model says otherwise.
"""
import math
import random
import sys
from pathlib import Path

import bpy
from mathutils import Euler, Vector

sys.path.insert(0, str(Path(__file__).parent))
import kit  # noqa: E402
import resort_signs as signs  # noqa: E402
from facade import BULB, GOLD, IRON, PANE, STEEL, Atlas, awning, block, bulbs, cornice, door, party_walls, shade, water_tower  # noqa: E402
from kit import Build, srgb  # noqa: E402

PREVIEW = Path('/tmp/rr-art/resort')
ARGUMENTS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
ATLAS = Atlas('resort_signs', signs.uv)
picture, front = ATLAS.picture, ATLAS.front

WHITE = srgb(0xF8F2E6)
CREAM = srgb(0xFFEBCB)
BLUSH = srgb(0xF9C9BC)
CORAL = srgb(0xF0705C)
ROSE = srgb(0xF2618C)
MINT = srgb(0xA9DDD0)
TEAL = srgb(0x2FA9AC)
DEEP = srgb(0x1B6E80)
SUN = srgb(0xFFC24A)
SAND = srgb(0xE6C89A)
NAVY = srgb(0x2C3560)
RED = srgb(0xD63A34)
TIMBER = srgb(0xA87C58)
FOLIAGE = srgb(0x4F8A3E)
# The finish for windows draws the rooms behind them, but only behind flat panes. Round ones are dark instead.
DARK_GLASS = srgb(0x2C4058)
PINK_NEON = srgb(0xFF4A8C)
BLUE_NEON = srgb(0x46E6F0)
# The lots behind the shops are this wide.
LOT = 13.6


def pane(b: Build, x0: float, x1: float, z0: float, z1: float, y: float = -0.012) -> None:
    b.quad('window', PANE, [(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)])


def plain_window(b: Build, x: float, z: float, width: float, height: float, frame, y: float = 0.0, bars: int = 2) -> None:
    """A window with a thin frame and a ledge."""
    pane(b, x - width / 2, x + width / 2, z, z + height, y - 0.012)
    for i in range(bars + 1):
        b.box('paint', frame, (x - width / 2 + width * i / bars, y - 0.03, z + height / 2), (0.06, 0.07, height), bevel=0)
    for h in (0, height):
        b.box('paint', frame, (x, y - 0.03, z + h), (width + 0.06, 0.07, 0.06), bevel=0)
    b.box('plaster', frame, (x, y - 0.09, z - 0.08), (width + 0.2, 0.18, 0.09), bevel=0)


def corner(b: Build, finish: str, tint, x: float, y: float, r: float, z0: float, z1: float, side: int, steps: int = 7) -> None:
    """A rounded corner of a front: a quarter of a cylinder around (x, y), to the left (-1) or right (1)."""
    ring = [(x + side * r * math.sin(a), y - r * math.cos(a)) for a in (math.pi / 2 * i / steps for i in range(steps + 1))]
    if side < 0:
        ring.reverse()
    b.loft(finish, tint, [[(px, py, z) for px, py in ring] for z in (z0, z1)], caps=False, closed=False)


def torus(b: Build, finish: str, tint, center, ring: float, tube: float, steps: int = 24, around: int = 10, sector=(0.0, 1.0), axis: str = 'Y') -> None:
    """A ring whose hole looks along `axis`. `sector` is the part of the tube to skin, as shares of the way around it: 0 is outside, 0.25 the side toward -axis."""
    c, rings = Vector(center), []
    closed = sector == (0.0, 1.0)
    count = around if closed else around + 1
    for i in range(steps + 1):
        a = 2 * math.pi * i / steps
        row = []
        for k in range(count):
            t = 2 * math.pi * (sector[0] + (sector[1] - sector[0]) * k / around)
            r, off = ring + tube * math.cos(t), -tube * math.sin(t)
            row.append(c + (Vector((r * math.cos(a), off, r * math.sin(a))) if axis == 'Y' else Vector((r * math.cos(a), r * math.sin(a), -off))))
        rings.append(row[::-1])
    b.loft(finish, tint, rings, caps=False, closed=closed)


def balcony(b: Build, x0: float, x1: float, z: float, deep: float, slab, panel, rail=WHITE, solid: bool = True) -> None:
    b.box('plaster', slab, ((x0 + x1) / 2, -deep / 2, z), (x1 - x0, deep, 0.16), bevel=0.02, segments=1)
    if solid:
        b.box('plaster', panel, ((x0 + x1) / 2, -deep + 0.05, z + 0.48), (x1 - x0, 0.09, 0.8), bevel=0.02, segments=1)
    else:
        for i in range(round((x1 - x0) / 0.24) + 1):
            b.box('metal', rail, (x0 + 0.02 + (x1 - x0 - 0.04) * i / round((x1 - x0) / 0.24), -deep + 0.05, z + 0.5), (0.03, 0.03, 0.9), bevel=0)
    b.box('metal', rail, ((x0 + x1) / 2, -deep + 0.05, z + 0.98), (x1 - x0, 0.07, 0.06), bevel=0)
    for x in (x0 + 0.04, x1 - 0.04):
        b.box('plaster' if solid else 'metal', panel if solid else rail, (x, -deep / 2, z + 0.52), (0.07, deep, 0.88 if solid else 0.05), bevel=0)


def parasol(b: Build, x: float, y: float, z: float, tints, size: float = 1.0) -> None:
    b.tube('metal', WHITE, [(x, y, z), (x, y, z + 2.2 * size)], 0.03, steps=5)
    top = Vector((x, y, z + 2.45 * size))
    for i in range(10):
        a, c = 2 * math.pi * i / 10, 2 * math.pi * (i + 1) / 10
        p, q = (Vector((x + math.cos(t) * 1.25 * size, y + math.sin(t) * 1.25 * size, z + 2.0 * size)) for t in (a, c))
        for corners in ([p, q, top], [top, q, p]):
            b.quad('cloth', tints[i % len(tints)], corners)


def pennant(b: Build, x: float, y: float, z: float, tint, high: float = 1.6) -> None:
    b.tube('metal', GOLD, [(x, y, z), (x, y, z + high)], 0.03, steps=5)
    for corners in ([(x, y, z + high), (x, y, z + high - 0.55), (x + 0.95, y, z + high - 0.28)], [(x + 0.95, y, z + high - 0.28), (x, y, z + high - 0.55), (x, y, z + high)]):
        b.quad('cloth', tint, corners)


def palm_pot(b: Build, x: float, y: float, z: float, rng: random.Random, size: float = 1.0) -> None:
    b.lathe('plaster', SAND, [(0.16 * size, 0), (0.22 * size, 0.34 * size), (0.18 * size, 0.36 * size)], center=(x, y, z), steps=8)
    for i in range(7):
        a, reach = 2 * math.pi * i / 7 + rng.random(), rng.uniform(0.35, 0.55) * size
        tip = Vector((x + math.cos(a) * reach, y + math.sin(a) * reach, z + rng.uniform(0.5, 0.85) * size))
        root, wide = Vector((x, y, z + 0.34 * size)), Vector((-math.sin(a), math.cos(a), 0)) * 0.06 * size
        mid = root.lerp(tip, 0.55) + Vector((0, 0, 0.2 * size))
        for corners in ([root - wide, root + wide, mid + wide, mid - wide], [mid - wide, mid + wide, tip]):
            b.quad('cloth', FOLIAGE, corners)
            b.quad('cloth', FOLIAGE, corners[::-1])


# --------------------------------------------------------------------- behind the shops


def build_hotel() -> bpy.types.Object:
    """An art deco hotel: rounded corners, ledges like eyebrows over the windows, and a fin with its name in neon."""
    b = Build('hotel_ocean')
    half, r, top, deep = LOT / 2, 1.7, 17.2, 10.0
    b.box('plaster', BLUSH, (0, deep / 2 + 0.001, top / 2), (LOT - 2 * r, deep, top), bevel=0, dense=2.4)
    for side in (-1, 1):
        corner(b, 'plaster', BLUSH, side * (half - r), r, r, 0, top, side)
        b.box('plaster', BLUSH, (side * (half - r / 2), (deep + r) / 2, top / 2), (r, deep - r, top), bevel=0, dense=2.4)
    party_walls(b, half, deep - r, top, WHITE, None, r)
    storey = 3.1
    for floor in range(5):
        z = 1.5 + floor * storey
        for x in (-3.9, -2.4, 2.4, 3.9):
            plain_window(b, x, z, 1.25, 1.75, WHITE)
        for side in (-1, 1):
            corner(b, 'gloss', DARK_GLASS, side * (half - r), r, r + 0.02, z, z + 1.75, side)
            for h in (0, 1.75):
                corner(b, 'paint', WHITE, side * (half - r), r, r + 0.05, z + h - 0.04, z + h + 0.04, side)
            corner(b, 'plaster', CORAL if floor % 2 else TEAL, side * (half - r), r, r + 0.5, z + 1.96, z + 2.1, side)
        # A ledge that runs along the front and around the corners, with a tube of light under it.
        tint = CORAL if floor % 2 else TEAL
        b.box('plaster', tint, (0, -0.2, z + 2.03), (LOT - 2 * r, 0.6, 0.14), bevel=0.02, segments=1)
        b.box('neon', PINK_NEON if floor % 2 else BLUE_NEON, (0, -0.47, z + 1.92), (LOT - 2 * r, 0.05, 0.05), bevel=0)
    # The middle rises above the roof in three steps.
    for i, (wide, high, out) in enumerate(((3.0, top + 1.6, 0.35), (2.1, top + 2.9, 0.6), (1.2, top + 4.0, 0.85))):
        b.box('plaster', (WHITE, MINT, WHITE)[i], (0, 1.0 - out / 2, high / 2), (wide, 2.0 + out, high), bevel=0.06, dense=2.8)
    for x in (-1.24, 1.24):
        b.box('neon', BLUE_NEON, (x, -0.42, 10.2), (0.06, 0.06, 13.6), bevel=0)
    for side in (-1, 1):
        x = side * 0.42
        b.box('paint', DEEP, (side * 0.2, -1.85, 11.8), (0.36, 1.9, 9.8), bevel=0.05)
        picture(b, 'blade', (x * 0.93, -1.85 - side * 0.93, 7.0), (0, side, 0), (0, 0, 1), 1.86, 9.6)
    b.box('neon', PINK_NEON, (0, -2.83, 11.8), (0.1, 0.06, 9.8), bevel=0)
    b.lathe('neon', PINK_NEON, [(0, 0), (0.34, 0.34), (0, 0.68)], center=(0, 0.4, top + 4.1), steps=10)
    # The roof with its terrace and the name again.
    for z, out, tint in ((top + 0.12, 0.35, WHITE), (top + 0.4, 0.1, CORAL)):
        b.box('plaster', tint, (0, deep / 2 - 0.1, z), (LOT + out, deep + out, 0.28), bevel=0.04, segments=1)
    for side in (-1, 1):
        parasol(b, side * 4.4, 3.4, top + 0.5, (CORAL, WHITE) if side < 0 else (TEAL, WHITE), 1.1)
    for x in (-3.6, 3.6):
        b.tube('steel', IRON, [(x, 5.4, top + 0.5), (x, 5.4, top + 4.2)], 0.06, steps=5)
        b.tube('steel', IRON, [(x, 7.0, top + 0.5), (x, 5.4, top + 3.4)], 0.05, steps=5)
    b.box('paint', DEEP, (0, 5.3, top + 3.4), (9.3, 0.14, 1.78), bevel=0.03)
    front(b, 'roof_hotel', 0, 5.21, top + 2.56, 9.1, 1.7)
    return b.finish()


def build_flats() -> bpy.types.Object:
    """Holiday flats with a balcony for everybody."""
    b = Build('flats_beach')
    half, deep, top = LOT / 2, 9.0, 15.2
    rng = random.Random(21)
    block(b, 'plaster', WHITE, -half, half, 0, deep, 0, top, dense=2.4)
    party_walls(b, half, deep, top, SAND, None, 0.0)
    panels = (SUN, TEAL, CORAL, MINT)
    for floor in range(4):
        z = 2.7 + floor * 3.05
        for i, (x0, x1) in enumerate(((-half + 0.3, -1.5), (1.5, half - 0.3))):
            tint = panels[(floor + i * 2) % 4]
            balcony(b, x0, x1, z, 1.35, WHITE, tint)
            pane(b, x0 + 0.7, x0 + 3.1, z + 0.12, z + 2.35)
            for x in (x0 + 0.7, x0 + 1.9, x0 + 3.1):
                b.box('paint', DEEP, (x, -0.04, z + 1.2), (0.08, 0.08, 2.35), bevel=0)
            b.box('paint', DEEP, (x0 + 1.9, -0.04, z + 2.38), (2.5, 0.09, 0.09), bevel=0)
            plain_window(b, x1 - 0.95, z + 1.0, 0.95, 1.3, DEEP)
            if (floor + i) % 2 == 0:
                awning(b, (tint, WHITE), x0 + 0.45, x0 + 3.4, z + 2.75, 1.25, 0.5)
            # Towels to dry, plants, and somebody's surfboard.
            for k in range(rng.randint(1, 3)):
                x = x0 + 0.6 + k * 1.5 + rng.random() * 0.4
                towel = rng.choice([ROSE, SUN, srgb(0x5A7AD8), WHITE])
                b.quad('cloth', towel, [(x, -1.36, z + 0.38), (x + 0.7, -1.36, z + 0.38), (x + 0.7, -1.36, z + 1.03), (x, -1.36, z + 1.03)])
                b.quad('cloth', shade(CORAL, 0.8), [(x, -1.365, z + 0.56), (x + 0.7, -1.365, z + 0.56), (x + 0.7, -1.365, z + 0.66), (x, -1.365, z + 0.66)])
            palm_pot(b, x1 - 0.4, -0.85, z + 0.08, rng, 1.25)
    # Stairs behind portholes in the middle.
    b.box('plaster', TEAL, (0, 0.05, top / 2 + 0.7), (2.7, 0.6, top + 1.4), bevel=0.05, dense=2.6)
    for floor in range(5):
        z = 2.5 + floor * 2.75
        b.lathe('paint', WHITE, [(0.56, -0.12), (0.72, -0.1), (0.72, 0)], center=(0, -0.26, z), steps=18, axis='Y', caps=False)
        ring = [(math.cos(a) * 0.58, -0.29, z + math.sin(a) * 0.58) for a in (2 * math.pi * k / 18 for k in range(18))]
        b.quad('window', PANE, ring)
    b.box('plaster', SAND, (0, deep / 2, top + 0.12), (LOT + 0.3, deep + 0.3, 0.26), bevel=0.04, segments=1)
    for x, tints in ((-4.6, (SUN, WHITE)), (4.2, (ROSE, WHITE))):
        parasol(b, x, 2.4, top + 0.24, tints, 1.15)
    water_tower(b, -3.0, 6.0, top + 0.2, 1.0)
    return b.finish()


def build_motel() -> bpy.types.Object:
    """A motel with galleries in front of its doors, and a sign with an arrow that can be seen from the sea."""
    b = Build('motel_surf')
    half, deep, top = LOT / 2, 8.5, 11.9
    block(b, 'plaster', MINT, -half, half, 0, deep, 0, top, dense=2.4)
    party_walls(b, half, deep, top, WHITE, None, 0.0)
    tints = (ROSE, SUN, TEAL, CORAL)
    for floor in range(4):
        z = 0.15 + floor * 2.9
        if floor:
            balcony(b, -half, half, z - 0.1, 1.5, WHITE, WHITE, ROSE, solid=False)
        for i in range(4):
            x = -half + 1.7 + i * 3.4
            door(b, x - 0.75, z, 0.95, 2.15, tints[(i + floor) % 4])
            plain_window(b, x + 0.7, z + 0.75, 1.3, 1.25, WHITE)
            b.lathe('lamp', BULB, [(0, 0), (0.1, 0.06), (0.1, 0.2), (0, 0.26)], center=(x, -0.14, z + 2.1), steps=8)
    for i in range(5):
        b.box('plaster', WHITE, (-half + 0.12 + i * (LOT - 0.24) / 4, -1.42, top / 2), (0.16, 0.16, top), bevel=0)
    b.box('plaster', WHITE, (0, deep / 2 - 0.8, top + 0.12), (LOT + 0.6, deep + 2.0, 0.26), bevel=0.05, segments=1)
    b.box('neon', PINK_NEON, (0, -1.84, top + 0.12), (LOT + 0.5, 0.05, 0.07), bevel=0)
    # The sign on two leaning posts, with an arrow of bulbs that swings down to the door.
    for x, lean in ((-3.2, 0.5), (3.4, -0.4)):
        b.tube('metal', WHITE, [(x + lean, 1.0, top), (x, 1.0, top + 6.3)], 0.13, steps=8)
    b.box('paint', NAVY, (0, 0.86, top + 3.2), (9.6, 0.24, 1.84), bevel=0.05)
    front(b, 'sign_motel', 0, 0.72, top + 2.33, 9.4, 1.76)
    path = [(-5.0, top + 4.6), (-2.0, top + 6.0), (2.4, top + 6.2), (5.6, top + 4.8), (6.3, top + 2.4)]
    curve = []
    for i in range(33):
        # A Bezier curve through de Casteljau's steps.
        t, points = i / 32, [Vector((x, 0.8, z)) for x, z in path]
        while len(points) > 1:
            points = [p.lerp(q, t) for p, q in zip(points, points[1:])]
        curve.append(points[0])
    b.tube('paint', SUN, curve, lambda t: 0.16 + 0.2 * t, steps=8)
    tip, before = curve[-1], curve[-3]
    along = (tip - before).normalized()
    side = Vector((along.z, 0, -along.x))
    b.slab('paint', SUN, [((tip + along * 1.5).x, (tip + along * 1.5).z), ((tip - side * 0.95).x, (tip - side * 0.95).z), ((tip + side * 0.95).x, (tip + side * 0.95).z)], 0.4, center=(0, 0.8, 0), bevel=0.03)
    bulbs(b, [(p.x, 0.62 - 0.16 * i / 32, p.z) for i, p in enumerate(curve) if i % 2], radius=0.1)
    # A board as tall as a house.
    board = [(math.sin(math.pi * t) ** 0.62 * 0.72 * s, 5.4 * (t - 0.5)) for s, ts in ((1, range(0, 15)), (-1, range(14, 0, -1))) for t in (k / 14 for k in ts)]
    b.slab('gloss', ROSE, board, 0.16, center=(-5.4, 0.2, top + 3.0), rotate=(0, math.radians(-9), 0), bevel=0.04)
    b.slab('gloss', WHITE, [(x * 0.26, z * 0.98) for x, z in board], 0.2, center=(-5.4, 0.2, top + 3.0), rotate=(0, math.radians(-9), 0), bevel=0)
    return b.finish()


def dome(b: Build, x: float, y: float, z: float, r: float, tints, high: float = 1.0, onion: bool = False, steps: int = 20) -> None:
    """A dome in gores of two colours. An onion bulges out before it closes."""
    profile = [(math.cos(a), math.sin(a) * high) for a in (math.pi / 2 * i / 8 for i in range(9))]
    if onion:
        profile = [(0.78, 0), (0.98, 0.22), (1.06, 0.5), (0.98, 0.82), (0.74, 1.12), (0.42, 1.38), (0.17, 1.62), (0.05, 1.95)]
    for i in range(steps):
        a, c = 2 * math.pi * i / steps, 2 * math.pi * (i + 1) / steps
        rows = [[(x + math.cos(t) * r * p, y + math.sin(t) * r * p, z + r * h) for t in (a, c)] for p, h in profile]
        b.loft('paint', tints[i // 2 % len(tints)], rows, caps=False, closed=False)


def build_palace() -> bpy.types.Object:
    """The old ballroom: arches full of bulbs, a striped dome, and four small ones with flags."""
    b = Build('palace')
    half, deep, top = LOT / 2, 11.0, 11.0
    block(b, 'plaster', CREAM, -half, half, 0, deep, 0, top, dense=2.4)
    party_walls(b, half, deep, top, WHITE, None, 0.0)
    for i in range(4):
        # Tall arched windows between flat columns.
        x, r, foot = -half + LOT * (i + 0.5) / 4, 1.05, 7.4
        arch = [(x + math.cos(math.pi * k / 12) * r, foot + math.sin(math.pi * k / 12) * r) for k in range(13)]
        b.quad('window', PANE, [(x - r, -0.02, 2.4), (x + r, -0.02, 2.4), *[(px, -0.02, pz) for px, pz in arch]])
        b.tube('plaster', GOLD, [(x - r, -0.08, 2.4), *[(px, -0.08, pz) for px, pz in reversed(arch)], (x + r, -0.08, 2.4)], 0.13, steps=6)
        for k in (-1, 0, 1):
            b.box('paint', WHITE, (x + k * r * 0.5, -0.05, 5.1), (0.06, 0.06, 5.4), bevel=0)
        for z in (4.2, 6.0, 7.4):
            b.box('paint', WHITE, (x, -0.05, z), (2 * r, 0.06, 0.06), bevel=0)
        bulbs(b, [(x + math.cos(math.pi * k / 10) * (r + 0.36), -0.12, foot + math.sin(math.pi * k / 10) * (r + 0.36)) for k in range(11)], radius=0.08)
    for i in range(5):
        x = -half + 0.3 + (LOT - 0.6) * i / 4
        b.box('plaster', CORAL, (x, -0.12, 4.9), (0.5, 0.28, 9.8), bevel=0.05)
        b.box('plaster', GOLD, (x, -0.16, 9.9), (0.72, 0.4, 0.34), bevel=0.05)
    cornice(b, CORAL, -half, half, top - 0.6, 0.8, 0.6, 16)
    bulbs(b, [(-half + 0.3 + i * 0.52, -0.62, top + 0.02) for i in range(26)], radius=0.08)
    # The name stands in front of the big dome.
    b.box('paint', srgb(0x7A1E40), (0, 0.3, top + 1.55), (8.4, 0.3, 2.1), bevel=0.05)
    front(b, 'palace', 0, 0.14, top + 0.6, 8.0, 1.9)
    bulbs(b, [(x, 0.1, top + 0.5 + z) for x, z in [(-4.2 + i * 0.6, t) for t in (0.0, 2.1) for i in range(15)] + [(s * 4.2, 0.4 + k * 0.45) for s in (-1, 1) for k in range(4)]], radius=0.075)
    b.lathe('plaster', CREAM, [(4.2, 0), (4.2, 1.9), (4.5, 1.95), (4.5, 2.25), (4.1, 2.3)], center=(0, 5.6, top), steps=28)
    b.lathe('gloss', DARK_GLASS, [(4.23, 0.5), (4.23, 1.6)], center=(0, 5.6, top), steps=28, caps=False)
    for i in range(14):
        a = 2 * math.pi * i / 14
        b.box('plaster', WHITE, (math.cos(a) * 4.28, 5.6 + math.sin(a) * 4.28, top + 1.05), (0.24, 0.24, 1.9), bevel=0, rotate=(0, 0, a))
    dome(b, 0, 5.6, top + 2.25, 4.1, (CORAL, CREAM), 0.92, steps=28)
    bulbs(b, [(math.cos(a) * 4.52, 5.6 + math.sin(a) * 4.52, top + 2.12) for a in (2 * math.pi * i / 30 for i in range(30))], radius=0.09)
    b.lathe('plaster', GOLD, [(0.7, 0), (0.62, 0.2), (0.3, 0.3), (0.3, 1.0), (0.5, 1.1), (0.12, 1.7), (0, 2.3)], center=(0, 5.6, top + 5.95), steps=12)
    pennant(b, 0, 5.6, top + 8.0, ROSE, 1.7)
    for side in (-1, 1):
        x = side * (half - 1.2)
        b.lathe('plaster', CREAM, [(1.15, 0), (1.15, 2.6), (1.35, 2.7), (1.35, 2.95), (1.0, 3.0)], center=(x, 1.3, top), steps=14)
        b.lathe('gloss', DARK_GLASS, [(1.17, 0.9), (1.17, 2.1)], center=(x, 1.3, top), steps=14, caps=False)
        dome(b, x, 1.3, top + 2.95, 1.12, (TEAL, WHITE), onion=True, steps=16)
        pennant(b, x, 1.3, top + 4.9, SUN if side < 0 else TEAL)
    return b.finish()


def build_pelican_house() -> bpy.types.Object:
    """A house with a blind front, and a painting on it."""
    b = Build('pelican_house')
    half, deep, top = LOT / 2, 10.0, 15.4
    block(b, 'plaster', srgb(0xE88A6C), -half, half, 0, deep, 0, top, dense=2.4)
    party_walls(b, half, deep, top, WHITE, None, 0.0)
    front(b, 'mural', 0, -0.02, 6.9, 12.5, 7.8)
    for x in (-4.6, -1.5, 1.6, 4.7):
        plain_window(b, x, 3.4, 1.4, 1.9, WHITE)
    b.box('plaster', WHITE, (0, -0.06, 6.7), (LOT, 0.2, 0.22), bevel=0.02, segments=1)
    b.box('plaster', WHITE, (0, deep / 2, top + 0.1), (LOT + 0.3, deep + 0.3, 0.28), bevel=0.04, segments=1)
    for i in range(5):
        x = -5.2 + i * 2.6
        b.tube('metal', IRON, [(x, 0, top + 0.2), (x, -0.8, top + 0.8), (x, -1.15, top + 0.62)], 0.035, steps=6)
        b.lathe('lamp', BULB, [(0.05, 0.1), (0.18, 0)], center=(x, -1.18, top + 0.5), steps=10)
    water_tower(b, 3.6, 5.0, top + 0.2, 1.25)
    # A dish, a chimney and the washing.
    b.box('plaster', shade(CORAL, 0.8), (-4.2, 6.0, top + 0.9), (1.0, 1.0, 1.6), bevel=0.04)
    for x in (-3.2, 0.8):
        b.tube('metal', IRON, [(x, 3.0, top + 0.2), (x, 3.0, top + 2.1)], 0.04, steps=5)
    b.tube('metal', IRON, [(-3.2, 3.0, top + 2.0), (-1.2, 3.0, top + 1.86), (0.8, 3.0, top + 2.0)], 0.015, steps=4)
    for i, tint in enumerate((WHITE, ROSE, SUN, TEAL, WHITE)):
        x = -2.8 + i * 0.72
        for corners in ([(x, 3.0, top + 1.05), (x + 0.55, 3.0, top + 1.05), (x + 0.55, 3.0, top + 1.9), (x, 3.0, top + 1.9)], [(x, 3.02, top + 1.9), (x + 0.55, 3.02, top + 1.9), (x + 0.55, 3.02, top + 1.05), (x, 3.02, top + 1.05)]):
            b.quad('cloth', tint, corners)
    return b.finish()


# --------------------------------------------------------------------------- the shops


def shop(b: Build, wide: float, deep: float, high: float, wall, trim, sign: str, pane_name: str, stripes) -> None:
    """A stand with a window, a door, an awning and its name above them."""
    half = wide / 2
    block(b, 'plaster', wall, -half, half, 0, deep, 0, high, dense=1.8)
    for side in (-1, 1):
        b.box('plaster', trim, (side * (half - 0.16), -0.05, high / 2), (0.36, 0.24, high), bevel=0.03)
        x = side * (half + 0.012)
        for y in (1.4, 3.4):
            b.quad('window', PANE, [(x, y - side * 0.45, 1.5), (x, y + side * 0.45, 1.5), (x, y + side * 0.45, 2.6), (x, y - side * 0.45, 2.6)])
            b.box('paint', trim, (side * (half + 0.03), y, 1.44), (0.1, 1.1, 0.09), bevel=0)
            b.box('paint', trim, (side * (half + 0.03), y, 2.66), (0.1, 1.1, 0.09), bevel=0)
    b.box('plaster', trim, (0, -0.06, 0.25), (wide - 0.5, 0.18, 0.5), bevel=0.02, segments=1)
    front(b, pane_name, -0.8, -0.03, 0.52, 3.0 if wide < 7 else 3.6, 2.25)
    door(b, half - 1.15, 0.05, 1.0, 2.35, stripes[0], y=-0.02)
    b.box('plaster', trim, (0, deep / 2, high + 0.1), (wide + 0.3, deep + 0.3, 0.24), bevel=0.04, segments=1)
    b.box('paint', trim, (0, -0.12, high - 0.62), (wide - 0.4, 0.2, 1.16), bevel=0.04)
    front(b, sign, 0, -0.235, high - 1.14, wide - 0.9, (wide - 0.9) * 0.1875)
    bulbs(b, [(-half + 0.4 + i * 0.5, -0.32, high + 0.1) for i in range(int((wide - 0.6) / 0.5))], radius=0.05)
    awning(b, stripes, -half + 0.3, half - 0.3, high - 1.22, 1.3, 0.55)


def build_donut() -> bpy.types.Object:
    b = Build('shop_donut')
    shop(b, 7.0, 5.0, 4.4, srgb(0xF6A9C2), WHITE, 'sign_donut', 'window_donut', (ROSE, WHITE))
    z, y = 4.6 + 1.95, 1.7
    b.box('plaster', WHITE, (0, y, 4.75), (2.2, 1.6, 0.34), bevel=0.05)
    torus(b, 'paint', srgb(0xD9994F), (0, y, z), 1.24, 0.66, steps=30, around=12)
    # The icing drips over the side that faces the street, and the other one.
    for k, sector in enumerate(((0.06, 0.44), (0.56, 0.94))):
        torus(b, 'gloss', ROSE, (0, y, z), 1.24, 0.70, steps=30, around=8, sector=sector)
    rng = random.Random(5)
    for i in range(64):
        a, t = rng.random() * 2 * math.pi, rng.uniform(0.10, 0.40) + (0.5 if i % 3 == 0 else 0)
        r, off = 1.24 + 0.72 * math.cos(2 * math.pi * t), -0.72 * math.sin(2 * math.pi * t)
        b.box('gloss', rng.choice([SUN, WHITE, BLUE_NEON, srgb(0x9A6AE0), srgb(0x8AE06A)]), (r * math.cos(a), y + off, z + r * math.sin(a)), (0.2, 0.07, 0.07), bevel=0.02, segments=1, rotate=(rng.random() * 3, rng.random() * 3, rng.random() * 3))
    return b.finish()


def build_skates() -> bpy.types.Object:
    """Skates for rent, under one that would fit a giant."""
    b = Build('shop_skates')
    shop(b, 7.6, 5.0, 4.5, TEAL, CREAM, 'sign_skates', 'window_skates', (SUN, CREAM, CORAL, CREAM))
    base, y = 4.75, 1.8
    b.box('plaster', CREAM, (0.2, y, base + 0.05), (4.4, 1.7, 0.3), bevel=0.05)
    z = base + 0.86
    boot = [(-1.45, 0.24), (1.72, 0.24), (1.95, 0.5), (1.88, 0.92), (1.42, 1.2), (0.72, 1.36), (0.34, 1.72), (0.26, 2.75), (-1.36, 2.75), (-1.5, 1.6), (-1.62, 0.8)]
    b.slab('gloss', WHITE, boot, 0.94, center=(0, y, z), bevel=0.16)
    b.slab('gloss', ROSE, [(-1.42, 2.3), (0.32, 2.3), (0.3, 2.86), (-1.42, 2.86)], 1.04, center=(0, y, z), bevel=0.1)
    b.box('gloss', CORAL, (0.12, y, z + 0.16), (3.6, 1.0, 0.24), bevel=0.06)
    for x in (-1.05, 1.25):
        b.box('metal', STEEL, (x, y, z - 0.12), (0.42, 0.9, 0.36), bevel=0.05)
        for side in (-1, 1):
            b.lathe('gloss', CORAL, [(0.3, -0.19), (0.44, -0.14), (0.44, 0.14), (0.3, 0.19)], center=(x, y + side * 0.62, z - 0.36), steps=18, axis='Y')
            b.lathe('gloss', SUN, [(0.29, side * 0.16), (0.16, side * 0.21), (0, side * 0.21)][::side], center=(x, y + side * 0.62, z - 0.36), steps=12, axis='Y')
    b.lathe('rubber', ROSE, [(0.24, -0.2), (0.3, 0.0), (0.24, 0.2)], center=(1.98, y, z + 0.02), steps=12, axis='X')
    # Laces up the front, a star on either side, and a bow.
    for i in range(5):
        a = Vector((0.98 - i * 0.16 if i < 3 else 0.42, 0, z + 1.32 + i * 0.24))
        b.box('cloth', SUN, (a.x, y, a.z), (0.12, 0.78, 0.09), bevel=0.02, segments=1)
    star = [(math.cos(math.pi / 2 + math.pi * i / 5) * (0.42 if i % 2 == 0 else 0.18), math.sin(math.pi / 2 + math.pi * i / 5) * (0.42 if i % 2 == 0 else 0.18)) for i in range(10)]
    b.slab('gloss', SUN, star, 1.02, center=(-0.72, y, z + 1.42), bevel=0)
    bulbs(b, [(-1.9 + i * 0.35, y - 0.88, base + 0.12) for i in range(13)], radius=0.06)
    return b.finish()


def build_crab() -> bpy.types.Object:
    """A shack for seafood. Its owner sits on the roof."""
    b = Build('shop_crab')
    shop(b, 7.4, 5.0, 4.3, srgb(0x5F93A6), WHITE, 'sign_crab', 'window_crab', (RED, WHITE))
    for i in range(10):
        # Boards that were never quite straight.
        b.box('timber', shade(srgb(0x7FB0C0), 0.9 + 0.2 * ((i * 7) % 5) / 5), (-3.45 + i * 0.77, -0.02, 1.6), (0.7, 0.04, 3.1), bevel=0.01, segments=1, rotate=(0, 0.006 * ((i * 3) % 5 - 2), 0))
    front(b, 'window_crab', -0.8, -0.055, 0.52, 3.6, 2.25)
    z, y = 4.9, 1.8
    b.lathe('gloss', RED, [(0, 0), (1.0, 0.12), (1.62, 0.5), (1.5, 0.86), (0.9, 1.14), (0, 1.24)], center=(0, y, z), steps=22)
    b.lathe('gloss', srgb(0xF7B08A), [(0, -0.02), (0.96, 0.1), (1.5, 0.42)], center=(0, y, z), steps=22, caps=False)
    for side in (-1, 1):
        for i in range(4):
            yy = y - 0.5 + i * 0.42
            b.tube('gloss', RED, [(side * 1.3, yy, z + 0.45), (side * 2.1, yy - 0.1 + i * 0.05, z + 0.85), (side * 2.6, yy, z - 0.2)], lambda t: 0.13 * (1 - 0.65 * t), steps=6)
        # Claws up, as if to wave.
        b.tube('gloss', RED, [(side * 1.25, y - 0.7, z + 0.6), (side * 2.1, y - 1.0, z + 1.2), (side * 2.0, y - 1.0, z + 2.0)], 0.2, steps=8)
        for turn, long in ((0.5, 1.0), (-0.45, 0.8)):
            tip = Vector((side * 2.0 + math.sin(turn) * long, y - 1.0, z + 2.0 + math.cos(turn) * long))
            b.tube('gloss', RED, [(side * 2.0, y - 1.0, z + 1.85), (side * 2.0 + math.sin(turn) * 0.62, y - 1.0, z + 2.45), tip], lambda t: 0.36 * (1 - t) ** 0.7 + 0.03, steps=8)
        b.tube('gloss', RED, [(side * 0.42, y - 0.9, z + 0.95), (side * 0.48, y - 1.05, z + 1.55)], 0.08, steps=6)
        b.lathe('gloss', WHITE, [(0, -0.26), (0.2, -0.18), (0.27, 0), (0.2, 0.18), (0, 0.26)], center=(side * 0.48, y - 1.08, z + 1.72), steps=12)
        b.lathe('gloss', IRON, [(0, -0.07), (0.1, -0.05), (0.13, 0)], center=(side * 0.46, y - 1.31, z + 1.72), steps=10, axis='Y')
    b.tube('gloss', IRON, [(-0.42, y - 1.36, z + 0.62), (-0.2, y - 1.5, z + 0.48), (0.2, y - 1.5, z + 0.48), (0.42, y - 1.36, z + 0.62)], 0.035, steps=5)
    # What a shack by the sea needs in front of it.
    for x, tint in ((3.0, TIMBER), (-3.1, shade(TIMBER, 0.85))):
        b.lathe('timber', tint, [(0.28, 0), (0.34, 0.4), (0.28, 0.82)], center=(x, -0.6, 0), steps=12)
        for h in (0.2, 0.62):
            b.lathe('steel', IRON, [(0.335, h), (0.335, h + 0.05)], center=(x, -0.6, 0), steps=12, caps=False)
    front(b, 'menu', -3.1, -0.98, 0.95, 0.9, 0.45)
    return b.finish()


def build_candy() -> bpy.types.Object:
    b = Build('shop_candy')
    shop(b, 6.8, 5.0, 4.3, srgb(0xFBDCEB), ROSE, 'sign_candy', 'window_candy', (ROSE, WHITE, TEAL, WHITE))
    for i in range(8):
        if i % 2:
            b.box('plaster', ROSE, (-2.95 + i * 0.84, -0.015, 1.55), (0.42, 0.04, 3.1), bevel=0)
    front(b, 'window_candy', -0.8, -0.05, 0.52, 3.0, 2.25)
    for side, r, tints in ((-1, 1.15, (ROSE, WHITE)), (1, 0.92, (TEAL, SUN))):
        x, y, z = side * 1.75, 1.5, 4.4 + 1.6 + r
        b.tube('paint', WHITE, [(x, y, 4.4), (x, y, z)], 0.09, steps=8)
        # A spiral of two colours on either side of a disc.
        for face in (-1, 1):
            for k in range(12):
                rows = []
                for j in range(7):
                    t = j / 6
                    a = 2 * math.pi * k / 12 + t * 2.2
                    row = [(x + math.cos(a + d) * r * t, y + face * (0.2 - 0.06 * t), z + math.sin(a + d) * r * t) for d in (0, 2 * math.pi / 12)]
                    rows.append(row if face > 0 else row[::-1])
                b.loft('gloss', tints[k % 2], rows[1:], caps=False, closed=False)
                hub, rim = (x, y + face * 0.2, z), rows[1]
                b.quad('gloss', tints[k % 2], [hub, *rim] if face < 0 else [hub, *rim])
        b.lathe('gloss', tints[0], [(r, -0.14), (r * 1.05, 0), (r, 0.14)], center=(x, y, z), steps=28, axis='Y', caps=False)
    for x in (-3.2, 3.2):
        # Canes at both corners.
        cane = [(x, -0.5, 0), (x, -0.5, 2.6)] + [(x + (0.36 - 0.36 * math.cos(a)) * (1 if x < 0 else -1), -0.5, 2.6 + 0.36 * math.sin(a)) for a in (math.pi * i / 6 for i in range(1, 7))]
        for i, (p, q) in enumerate(zip([cane[0], *[(x, -0.5, 0.33 * k) for k in range(1, 8)], *cane[1:]], [*[(x, -0.5, 0.33 * k) for k in range(1, 8)], *cane[1:]])):
            b.tube('gloss', RED if i % 2 else WHITE, [p, q], 0.12, steps=8)
    return b.finish()


# --------------------------------------------------------------- what moves, and landmarks


def build_ride_tower() -> bpy.types.Object:
    """A mast of the sky ride. Its cables run along Y at a height of 10.2 m, 1.1 m to either side."""
    b = Build('ride_tower')
    b.box('plaster', srgb(0xB4A898), (0, 0, 0.2), (1.4, 1.4, 0.4), bevel=0.04)
    b.tube('metal', TEAL, [(0, 0, 0.3), (0, 0, 10.7)], lambda t: 0.26 - 0.1 * t, steps=10)
    for k in range(5):
        b.lathe('paint', WHITE, [(0.262 - 0.018 * k, 0), (0.25 - 0.018 * k, 0.7)], center=(0, 0, 1.4 + k * 1.9), steps=10, caps=False)
    b.box('metal', WHITE, (0, 0, 10.35), (3.0, 0.24, 0.24), bevel=0.04)
    for side in (-1, 1):
        for y in (-0.45, 0, 0.45):
            b.lathe('metal', CORAL, [(0.2, -0.05), (0.15, 0), (0.2, 0.05)], center=(side * 1.1, y, 10.02), steps=10, axis='X')
        b.box('metal', IRON, (side * 1.24, 0, 10.05), (0.06, 1.2, 0.12), bevel=0)
        b.tube('metal', TEAL, [(side * 1.45, 0, 10.3), (0, 0, 9.2)], 0.06, steps=6)
    pennant(b, 0, 0, 10.6, SUN, 1.5)
    return b.finish()


def build_ride_chair() -> bpy.types.Object:
    """A seat for two that hangs from a cable. The cable is at its origin, and it moves toward -Y."""
    b = Build('ride_chair')
    b.tube('metal', IRON, [(0, 0, 0), (0.0, 0.34, -0.5), (0, 0.42, -1.2), (0, 0.36, -1.62)], 0.045, steps=6)
    b.box('metal', IRON, (0, 0, 0), (0.1, 0.5, 0.12), bevel=0.02)
    b.box('gloss', WHITE, (0, -0.02, -2.4), (1.5, 0.55, 0.12), bevel=0.05)
    b.box('gloss', WHITE, (0, 0.27, -2.05), (1.5, 0.1, 0.7), bevel=0.04, rotate=(-0.12, 0, 0))
    for x in (-0.72, 0.72):
        b.tube('metal', IRON, [(x, 0.3, -1.68), (x, -0.32, -2.02), (x, -0.28, -2.42)], 0.03, steps=5)
        b.tube('metal', IRON, [(x, -0.28, -2.42), (x * 0.9, -0.42, -2.85)], 0.025, steps=5)
    b.tube('metal', IRON, [(-0.72, -0.42, -2.0), (0.72, -0.42, -2.0)], 0.03, steps=5)
    b.box('metal', IRON, (0, 0.34, -1.66), (1.5, 0.08, 0.08), bevel=0)
    # A little roof in stripes. The game tints it.
    for i in range(6):
        x0, x1 = -0.95 + i * 1.9 / 6, -0.95 + (i + 1) * 1.9 / 6
        tint = WHITE if i % 2 else srgb(0xF25A6A)
        front_edge, ridge, back_edge = -0.72, 0.1, 0.75
        for y0, z0, y1, z1 in ((front_edge, -1.02, ridge, -0.72), (ridge, -0.72, back_edge, -0.98)):
            corners = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z1), (x0, y1, z1)]
            b.quad('cloth', tint, corners)
            b.quad('cloth', tint, corners[::-1])
        b.quad('cloth', tint, [(x0, front_edge, -1.22), (x1, front_edge, -1.22), (x1, front_edge, -1.02), (x0, front_edge, -1.02)])
        b.quad('cloth', tint, [(x0, front_edge, -1.02), (x1, front_edge, -1.02), (x1, front_edge, -1.22), (x0, front_edge, -1.22)])
    return b.finish()


def build_ride_station() -> bpy.types.Object:
    """Where people get on. It stands between the shops."""
    b = Build('ride_booth')
    b.box('timber', TIMBER, (0, 1.2, 0.15), (3.0, 2.6, 0.3), bevel=0.02)
    for x in (-1.35, 1.35):
        for y in (0.1, 2.3):
            b.box('timber', WHITE, (x, y, 1.6), (0.14, 0.14, 2.7), bevel=0.01, segments=1)
    b.box('gloss', TEAL, (0, 1.6, 0.85), (1.8, 0.8, 1.1), bevel=0.05)
    b.box('paint', CORAL, (0, 1.2, 3.02), (3.3, 2.8, 0.16), bevel=0.03)
    front(b, 'sky_ride', 0, -0.26, 3.12, 3.1, 1.16)
    b.box('paint', ROSE, (0, -0.17, 3.7), (3.24, 0.14, 1.28), bevel=0.03)
    bulbs(b, [(-1.6 + i * 0.4, -0.28, z) for z in (3.06, 4.36) for i in range(9)], radius=0.05)
    return b.finish()


def build_plane() -> bpy.types.Object:
    """An old biplane that tows a banner. It flies toward -Y."""
    b = Build('plane')
    rings = []
    for y, wide, high, lift in ((-2.1, 0.32, 0.34, 0), (-1.95, 0.46, 0.48, 0), (-1.1, 0.5, 0.56, 0), (0.3, 0.44, 0.56, 0.04), (1.8, 0.26, 0.36, 0.12), (3.2, 0.08, 0.16, 0.24)):
        rings.append([(math.cos(a) * wide, y, lift + math.sin(a) * high) for a in (2 * math.pi * k / 12 for k in range(12))])
    b.loft('gloss', SUN, rings[::-1])
    b.loft('gloss', RED, [[(math.cos(a) * 0.5 * s, y, math.sin(a) * 0.52 * s) for a in (2 * math.pi * k / 12 for k in range(12))] for y, s in ((-1.3, 1.03), (-1.72, 1.06))])
    for z, y, tint in ((0.92, -0.75, RED), (-0.26, -0.5, RED)):
        b.box('gloss', tint, (0, y, z), (7.4, 1.05, 0.09), bevel=0.04)
        for side in (-1, 1):
            b.box('gloss', WHITE, (side * 3.0, y, z), (0.5, 1.07, 0.1), bevel=0.03)
    for side in (-1, 1):
        for y in (-0.95, -0.35):
            b.tube('metal', IRON, [(side * 2.3, y, -0.24), (side * 2.4, y - 0.1, 0.9)], 0.03, steps=5)
            b.tube('metal', IRON, [(side * 0.35, y, 0.35), (side * 0.5, y - 0.1, 0.9)], 0.03, steps=5)
        b.tube('metal', IRON, [(side * 0.3, -1.1, -0.35), (side * 0.75, -1.2, -0.95)], 0.045, steps=6)
        b.lathe('rubber', IRON, [(0.2, -0.07), (0.3, 0), (0.2, 0.07)], center=(side * 0.78, -1.2, -0.98), steps=12, axis='X')
    b.box('gloss', RED, (0, 2.95, 0.3), (2.6, 0.75, 0.07), bevel=0.03)
    b.slab('gloss', RED, [(-0.42, 0), (0.42, 0), (0.36, 0.95), (-0.02, 1.05)], 0.07, center=(0, 3.0, 0.3), rotate=(0, 0, math.pi / 2), bevel=0.02)
    # A pilot with a scarf in the wind, and the disc of the turning propeller.
    b.lathe('cloth', srgb(0x7A4A30), [(0, -0.2), (0.18, -0.1), (0.2, 0.06), (0, 0.22)], center=(0, 0.45, 0.8), steps=10)
    b.quad('cloth', WHITE, [(0, 0.55, 0.66), (0, 1.6, 0.86), (0, 1.62, 0.68), (0, 0.58, 0.5)])
    b.quad('cloth', WHITE, [(0, 0.58, 0.5), (0, 1.62, 0.68), (0, 1.6, 0.86), (0, 0.55, 0.66)])
    b.lathe('chrome', STEEL, [(0, -0.3), (0.12, -0.2), (0.16, 0)], center=(0, -2.1, 0), steps=10, axis='Y')
    for i in range(3):
        a = 2 * math.pi * i / 3
        b.box('timber', TIMBER, (math.cos(a) * 0.55, -2.22, math.sin(a) * 0.55), (1.1, 0.04, 0.16), bevel=0.01, segments=1, rotate=(0, -a, 0))
    return b.finish()


def build_plane_banner() -> bpy.types.Object:
    """What the plane tows, in strips that the game bends. It hangs from its origin along +Y, 14 m long, and can be read from both sides."""
    b = Build('plane_banner')
    u0, v0, u1, v1 = signs.uv('plane_banner')
    long, high, strips = 14.0, 0.73, 18
    for i in range(strips):
        y0, y1 = long * i / strips, long * (i + 1) / strips
        a, c = u0 + (u1 - u0) * i / strips, u0 + (u1 - u0) * (i + 1) / strips
        # Seen from +X it reads from front to back, and from -X the other way.
        b.quad(ATLAS.file, (1, 1, 1), [(0.01, y0, -high), (0.01, y1, -high), (0.01, y1, high), (0.01, y0, high)], [(a, v0), (c, v0), (c, v1), (a, v1)])
        d, e = u1 - (a - u0), u1 - (c - u0)
        b.quad(ATLAS.file, (1, 1, 1), [(-0.01, y1, -high), (-0.01, y0, -high), (-0.01, y0, high), (-0.01, y1, high)], [(e, v0), (d, v0), (d, v1), (e, v1)])
    return b.finish()


def build_dolphin() -> bpy.types.Object:
    """It swims toward -Y, and its middle is the origin."""
    b = Build('dolphin')
    back, belly = srgb(0x5A7E9C), srgb(0xDCE6EA)
    stations = [(-1.42, 0.03, 0.04, -0.07), (-1.3, 0.07, 0.07, -0.05), (-1.12, 0.1, 0.1, -0.03), (-1.0, 0.19, 0.2, 0.03), (-0.72, 0.27, 0.29, 0.03), (-0.3, 0.32, 0.36, 0.0), (0.15, 0.3, 0.34, 0.0), (0.6, 0.2, 0.24, 0.02), (1.0, 0.1, 0.13, 0.03), (1.3, 0.05, 0.07, 0.03)]
    count = 14
    rings = [[(math.cos(2 * math.pi * k / count) * wide, y, lift + math.sin(2 * math.pi * k / count) * high) for k in range(count)] for y, wide, high, lift in stations]
    b.loft('gloss', back, rings[::-1])
    under = [[(math.cos(a) * wide * 1.02, y, lift + math.sin(a) * high * 1.02) for a in (math.pi * (1.14 + 0.72 * k / 6) for k in range(7))] for y, wide, high, lift in stations[1:8]]
    b.loft('gloss', belly, under[::-1], caps=False, closed=False)
    b.slab('gloss', back, [(-0.26, 0), (0.3, 0), (0.42, 0.42), (0.22, 0.36)], 0.06, center=(0, 0.08, 0.3), rotate=(0, 0, math.pi / 2), bevel=0.02)
    for side in (-1, 1):
        b.box('gloss', back, (side * 0.42, -0.42, -0.2), (0.5, 0.2, 0.05), bevel=0.02, rotate=(0, side * 0.5, side * 0.5))
        b.box('gloss', back, (side * 0.24, 1.42, 0.04), (0.5, 0.2, 0.05), bevel=0.02, rotate=(0, 0, side * 0.45))
        b.lathe('gloss', IRON, [(0.03, 0), (0, 0.02 * side)][::side], center=(side * 0.2, -1.0, 0.08), steps=6, axis='X')
    return b.finish()


def build_splash() -> bpy.types.Object:
    """A crown of drops, for the game to grow and shrink."""
    b = Build('splash')
    rng = random.Random(17)
    for i in range(34):
        a, r, z = rng.random() * 6.28, rng.uniform(0.25, 1.0), rng.uniform(0.0, 1.0)
        size = rng.uniform(0.05, 0.12) * (1.25 - z * 0.6)
        b.lathe('gloss', srgb(0xEAF8FA), [(0, -size), (size, 0), (0, size * 1.7)], center=(math.cos(a) * r * (0.4 + 0.6 * z), math.sin(a) * r * (0.4 + 0.6 * z), z), steps=5)
    b.lathe('gloss', srgb(0xEAF8FA), [(1.15, 0.0), (0.9, 0.05), (0.5, 0.0)], steps=18, caps=False)
    return b.finish()


def build_lighthouse() -> bpy.types.Object:
    """A lighthouse on its rock, for the middle distance. The water is at its origin."""
    b = Build('lighthouse')
    rng = random.Random(8)
    rock = srgb(0x8A6E62)
    for x, y, r, h in ((0, 0, 9.5, 3.4), (7.5, 3.5, 5.5, 2.0), (-7.0, -2.5, 6.0, 2.3), (3.5, -6.5, 4.6, 1.6), (-3.0, 6.5, 5.0, 1.9)):
        ring = [rng.uniform(0.8, 1.15) for _ in range(12)]
        rows = [[(x + math.cos(2 * math.pi * k / 12) * r * s * ring[k], y + math.sin(2 * math.pi * k / 12) * r * s * ring[(k + 5) % 12], z) for k in range(12)] for s, z in ((1.15, -1.5), (1.05, 0.3), (0.8, h * 0.6), (0.52, h))]
        b.loft('plaster', shade(rock, rng.uniform(0.88, 1.08)), rows, smooth=False)
    base, high = 3.0, 25.0
    for i in range(6):
        t0, t1 = i / 6, (i + 1) / 6
        b.lathe('plaster', RED if i % 2 == 0 else WHITE, [(3.1 - 1.2 * t0, base + high * t0), (3.1 - 1.2 * t1, base + high * t1)], steps=22, caps=False)
    for i in range(5):
        a, z = -1.2 + i * 0.7, base + 3 + i * 4.4
        r = 3.1 - 1.2 * (z - base) / high
        b.box('window', PANE, (math.cos(a) * r, math.sin(a) * r, z), (0.5, 0.9, 1.4), bevel=0, rotate=(0, 0, a))
    top = base + high
    b.lathe('plaster', WHITE, [(1.9, 0), (2.7, 0.5), (2.7, 0.8), (0, 0.8)], center=(0, 0, top), steps=22)
    for i in range(16):
        a = 2 * math.pi * i / 16
        b.box('metal', IRON, (math.cos(a) * 2.55, math.sin(a) * 2.55, top + 1.35), (0.08, 0.08, 1.1), bevel=0)
    b.lathe('metal', IRON, [(2.6, 0), (2.6, 0.1), (2.5, 0.1), (2.5, 0)], center=(0, 0, top + 1.85), steps=22)
    b.lathe('lamp', BULB, [(1.35, 0), (1.35, 2.3)], center=(0, 0, top + 0.8), steps=16)
    for i in range(8):
        a = 2 * math.pi * i / 8
        b.box('metal', IRON, (math.cos(a) * 1.42, math.sin(a) * 1.42, top + 1.95), (0.1, 0.1, 2.3), bevel=0)
    b.lathe('paint', RED, [(1.75, 0), (1.1, 0.9), (0.2, 1.5), (0.2, 1.9), (0, 2.2)], center=(0, 0, top + 3.1), steps=16)
    b.box('plaster', WHITE, (6.2, 2.4, 3.4), (5.0, 3.6, 2.8), bevel=0.05, dense=2.0)
    b.slab('paint', RED, [(-2.1, 0), (2.1, 0), (0, 1.6)], 5.4, center=(6.2, 2.4, 4.8), rotate=(0, 0, math.pi / 2), bevel=0.03)
    for x in (4.9, 7.2):
        b.quad('window', PANE, [(x - 0.4, 0.58, 3.2), (x + 0.4, 0.58, 3.2), (x + 0.4, 0.58, 4.2), (x - 0.4, 0.58, 4.2)])
    return b.finish()


def build_flamingo() -> bpy.types.Object:
    """A float, blown up a little too much. The water is at its origin and it looks toward -Y."""
    b = Build('flamingo')
    pink, pale = srgb(0xFF7AA8), srgb(0xFFC2D6)
    torus(b, 'gloss', pink, (0, 0, 0.12), 0.82, 0.34, steps=22, around=10, axis='Z')
    neck = [(0, -0.95, 0.3), (0, -1.32, 0.85), (0, -1.12, 1.4), (0, -0.88, 1.75), (0, -1.0, 2.1), (0, -1.32, 2.14)]
    b.tube('gloss', pink, neck, lambda t: 0.25 - 0.07 * t, steps=10)
    b.lathe('gloss', pink, [(0, -0.26), (0.2, -0.18), (0.27, 0), (0.2, 0.18), (0, 0.26)], center=(0, -1.3, 2.12), steps=12)
    b.tube('gloss', WHITE, [(0, -1.48, 2.1), (0, -1.72, 2.02)], 0.12, steps=8)
    b.tube('gloss', IRON, [(0, -1.7, 2.03), (0, -1.88, 1.82)], lambda t: 0.12 - 0.09 * t, steps=8)
    for side in (-1, 1):
        b.lathe('gloss', IRON, [(0.05, 0), (0, 0.03 * side)][::side], center=(side * 0.235, -1.4, 2.2), steps=8, axis='X')
        b.slab('gloss', pale, [(-0.62, 0.0), (0.5, 0.0), (0.86, 0.34), (0.2, 0.5), (-0.5, 0.36)], 0.16, center=(side * 0.98, 0.1, 0.32), rotate=(0, 0, math.pi / 2), bevel=0.05)
    b.slab('gloss', pale, [(-0.3, 0), (0.3, 0), (0.4, 0.4), (0, 0.55), (-0.4, 0.4)], 0.14, center=(0, 1.12, 0.35), bevel=0.05)
    return b.finish()


# ------------------------------------------------------------------- small things


def build_life_post() -> bpy.types.Object:
    """Stands where the deck ends. It has a lifebuoy, a lamp and a flag."""
    b = Build('life_post')
    b.box('timber', WHITE, (0, 0, 0.85), (0.16, 0.16, 1.7), bevel=0.015, segments=1)
    for z in (0.35, 1.45):
        b.box('timber', CORAL, (0, 0, z), (0.18, 0.18, 0.22), bevel=0.01, segments=1)
    for i in range(8):
        # Red and white by turns, all the way around.
        a0, a1 = 2 * math.pi * i / 8, 2 * math.pi * (i + 1) / 8
        rings = []
        for k in range(4):
            a = a0 + (a1 - a0) * k / 3
            rings.append([(math.cos(a) * (0.29 + 0.085 * math.cos(t)), -0.13 - 0.07 * math.sin(t), 0.92 + math.sin(a) * (0.29 + 0.085 * math.cos(t))) for t in (-2 * math.pi * j / 8 for j in range(8))])
        b.loft('gloss', RED if i % 2 else WHITE, rings, caps=False)
    b.lathe('lamp', BULB, [(0.06, 0), (0.13, 0.08), (0.13, 0.22), (0.05, 0.3)], center=(0, 0, 1.72), steps=10)
    b.lathe('metal', IRON, [(0.17, 0), (0.1, 0.08), (0, 0.13)], center=(0, 0, 2.0), steps=10)
    return b.finish()


def build_rope_rail() -> bpy.types.Object:
    """Two metres of a railing with ropes along the edge of the boardwalk. Its middle is the origin, and the game stretches it to fit."""
    b = Build('rope_rail')
    b.box('timber', WHITE, (-0.95, 0, 0.5), (0.13, 0.13, 1.0), bevel=0.015, segments=1)
    b.lathe('paint', CORAL, [(0.09, 0), (0.06, 0.08), (0, 0.12)], center=(-0.95, 0, 1.0), steps=8)
    for z in (0.42, 0.86):
        b.tube('cloth', SAND, [(-1.0 + 2.0 * i / 8, 0, z - 0.09 * math.sin(math.pi * i / 8)) for i in range(9)], 0.026, steps=5)
    return b.finish()


def build_pier_name() -> bpy.types.Object:
    """Hangs below the edge where the deck goes on. Its upper edge is the origin."""
    b = Build('pier_name')
    b.box('timber', shade(TIMBER, 0.8), (0, 0, -0.26), (6.6, 0.1, 0.52), bevel=0.012)
    front(b, 'pier_name', 0, -0.056, -0.47, 6.4, 0.42)
    bulbs(b, [(-3.2 + i * 0.4, -0.08, -0.53) for i in range(17)], radius=0.045)
    return b.finish()


def build_no_diving() -> bpy.types.Object:
    b = Build('no_diving')
    b.box('timber', WHITE, (0, 0.04, 0.9), (0.09, 0.09, 1.8), bevel=0.01, segments=1)
    b.box('paint', WHITE, (0, 0, 1.5), (0.8, 0.04, 0.8), bevel=0.01, segments=1)
    front(b, 'no_diving', 0, -0.025, 1.12, 0.76, 0.76)
    return b.finish()


def build_tide_board() -> bpy.types.Object:
    b = Build('tide_board')
    for x in (-0.62, 0.62):
        b.box('timber', TIMBER, (x, 0.04, 1.15), (0.11, 0.11, 2.3), bevel=0.01, segments=1)
    b.box('timber', shade(TIMBER, 0.7), (0, 0, 1.4), (1.36, 0.06, 1.72), bevel=0.01, segments=1)
    front(b, 'tide_board', 0, -0.035, 0.58, 1.24, 1.65)
    b.slab('timber', CORAL, [(-0.86, 0), (0.86, 0), (0, 0.36)], 0.34, center=(0, 0, 2.28), bevel=0.02)
    return b.finish()


def build_photo_wall() -> bpy.types.Object:
    """Put your head through here."""
    b = Build('photo_wall')
    b.box('timber', TIMBER, (0, 0.05, 1.05), (2.2, 0.06, 2.1), bevel=0.01, segments=1)
    front(b, 'photo', 0, 0.01, 0.05, 2.1, 2.0)
    for x in (-0.8, 0.8):
        b.tube('timber', shade(TIMBER, 0.7), [(x, 0.08, 1.4), (x, 0.8, 0)], 0.05, steps=5)
    return b.finish()


def build_telescope() -> bpy.types.Object:
    """For a coin it looks out to sea, toward -Y."""
    b = Build('telescope')
    b.lathe('gloss', TEAL, [(0.24, 0), (0.2, 0.08), (0.07, 0.16), (0.055, 0.9), (0.11, 1.0), (0.11, 1.12)], steps=12)
    for side in (-1, 1):
        b.lathe('gloss', TEAL, [(0.1, -0.3), (0.13, -0.28), (0.12, 0.1), (0.1, 0.3)], center=(side * 0.12, 0, 1.28), steps=12, axis='Y')
        b.lathe('glass', PANE, [(0, -0.302), (0.1, -0.301)], center=(side * 0.12, 0, 1.28), steps=12, axis='Y')
    b.box('gloss', SUN, (0, 0.08, 1.14), (0.2, 0.16, 0.14), bevel=0.02)
    return b.finish()


def build_flag() -> bpy.types.Object:
    """A banner for the lamp posts, to be read by whoever comes along."""
    b = Build('pier_flag')
    for z in (3.1, 1.76):
        b.tube('paint', IRON, [(0, 0, z), (0, 0.78, z)], 0.018, steps=5)
    picture(b, 'flag', (0.012, 0.1, 1.78), (0, 1, 0), (0, 0, 1), 0.65, 1.3)
    picture(b, 'flag', (-0.012, 0.75, 1.78), (0, -1, 0), (0, 0, 1), 0.65, 1.3)
    return b.finish()


RESORT = {
    'hotel_ocean': build_hotel, 'flats_beach': build_flats, 'motel_surf': build_motel, 'palace': build_palace, 'pelican_house': build_pelican_house,
    'shop_donut': build_donut, 'shop_skates': build_skates, 'shop_crab': build_crab, 'shop_candy': build_candy,
    'ride_tower': build_ride_tower, 'ride_chair': build_ride_chair, 'ride_booth': build_ride_station, 'plane': build_plane, 'plane_banner': build_plane_banner, 'dolphin': build_dolphin, 'splash': build_splash, 'flamingo': build_flamingo,
    'life_post': build_life_post, 'rope_rail': build_rope_rail, 'pier_name': build_pier_name, 'no_diving': build_no_diving, 'tide_board': build_tide_board, 'photo_wall': build_photo_wall, 'telescope': build_telescope, 'pier_flag': build_flag,
    'lighthouse': build_lighthouse,
}
# These hang, float or fly.
AFLOAT = {'ride_chair', 'plane', 'plane_banner', 'dolphin', 'splash', 'flamingo', 'pier_name', 'lighthouse'}


def main() -> None:
    wanted = [name for name in ARGUMENTS if name in RESORT]
    if 'preview' in ARGUMENTS:
        kit.preview([RESORT[name] for name in wanted or RESORT], PREVIEW)
        return
    kit.reset()
    objects = [build() for build in RESORT.values()]
    for shown in objects:
        for other in objects:
            other.hide_render = other is not shown
        kit.bake_occlusion([shown], distance=1.6, samples=32, floor=shown.name not in AFLOAT)
    kit.export(kit.ASSETS / 'resort.glb', objects)


main()
