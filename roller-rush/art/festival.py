"""The school behind the festival, what floats above it, and the town across the river.

Run: /Applications/Blender.app/Contents/MacOS/Blender -b -P art/festival.py -- [preview] [names]
Fronts face -Y with the origin on the ground in the middle of the front, unless a model says otherwise.
"""
import math
import random
import sys
from pathlib import Path

import bpy
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent))
import festival_signs as signs  # noqa: E402
import kit  # noqa: E402
from facade import GOLD, IRON, PANE, STEEL, Atlas, block, bulbs, shade  # noqa: E402
from kit import Build, srgb  # noqa: E402

PREVIEW = Path('/tmp/rr-art/festival')
ARGUMENTS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
ATLAS = Atlas('festival_signs', signs.uv)
picture, front = ATLAS.picture, ATLAS.front

WALL = srgb(0xE9DCC2)
TRIM = srgb(0xF8F3E6)
OCHRE = srgb(0xC98A5A)
BRICK = srgb(0xA85C48)
SLATE = srgb(0x3E4A5C)
COPPER = srgb(0x5E9A88)
RED = srgb(0xD03A34)
VERMILION = srgb(0xD8482C)
PAPER = srgb(0xFBF4E4)
GREEN = srgb(0x2F7A5C)
TIMBER = srgb(0x8A5F42)
DARK_WOOD = srgb(0x54392C)
STONE = srgb(0xA69B88)
TILES = srgb(0x46505E)
GLOW = srgb(0xFFC98A)
LEAF = srgb(0x5E8A3C)
DARK_GLASS = srgb(0x2C4058)

# Every part of the school is as wide as this, so that a row of them has no gaps.
WIDE = 15.0
HALF = WIDE / 2
STOREY = 3.5
FLOORS = 3
TOP = STOREY * FLOORS + 0.5
# The wall stands behind the balconies.
BACK = 1.5
DEEP = 10.0
CLOTHS = ('cloth_a', 'cloth_b', 'cloth_c', 'cloth_d', 'cloth_e', 'cloth_f')
CUTTINGS = ('art_a', 'art_b', 'art_c', 'art_d')


def lantern(b: Build, x: float, y: float, z: float, r: float = 0.16, tint=GLOW, high: float = 1.25) -> None:
    """A paper lantern by its middle."""
    h = r * high
    b.lathe('lamp', tint, [(r * 0.55, -h), (r, -h * 0.45), (r, h * 0.45), (r * 0.55, h)], center=(x, y, z), steps=8)
    for side in (-1, 1):
        b.lathe('paint', IRON, [(r * 0.58, -0.03), (r * 0.58, 0.03)], center=(x, y, z + side * h), steps=8)


def lantern_string(b: Build, start, end, count: int, sag: float = 0.5, r: float = 0.15) -> None:
    a, c = Vector(start), Vector(end)
    points = [a.lerp(c, i / 12) - Vector((0, 0, sag * 4 * (i / 12) * (1 - i / 12))) for i in range(13)]
    b.tube('rubber', IRON, points, 0.012, steps=4)
    for i in range(count):
        t = (i + 0.5) / count
        p = a.lerp(c, t) - Vector((0, 0, sag * 4 * t * (1 - t)))
        lantern(b, p.x, p.y, p.z - r * 1.5, r, GLOW if i % 2 else srgb(0xF2705A))


def striped_curtain(b: Build, x0: float, x1: float, y: float, z0: float, z1: float, stripe: float = 0.45) -> None:
    """The red and white curtain of every celebration."""
    count = round((x1 - x0) / stripe)
    for i in range(count):
        a, c = x0 + (x1 - x0) * i / count, x0 + (x1 - x0) * (i + 1) / count
        off = 0.03 * (i % 2)
        b.quad('cloth', RED if i % 2 else PAPER, [(a, y - off, z0), (c, y - off, z0), (c, y - off, z1), (a, y - off, z1)])


# ------------------------------------------------------------------------- the school


def class_windows(b: Build, x0: float, x1: float, z: float, high: float, rng: random.Random, y: float = BACK, panes: int = 4) -> None:
    """A band of sliding windows with curtains here and there, and paper cuttings on some panes."""
    wide = (x1 - x0) / panes
    b.quad('window', PANE, [(x0, y - 0.02, z), (x1, y - 0.02, z), (x1, y - 0.02, z + high), (x0, y - 0.02, z + high)])
    for i in range(panes + 1):
        b.box('metal', TRIM, (x0 + wide * i, y - 0.05, z + high / 2), (0.07, 0.09, high), bevel=0)
    for h in (0, high * 0.72, high):
        b.box('metal', TRIM, ((x0 + x1) / 2, y - 0.05, z + h), (x1 - x0 + 0.07, 0.09, 0.07), bevel=0)
    for i in range(panes):
        roll, middle = rng.random(), x0 + wide * (i + 0.5)
        if roll < 0.3:
            front(b, rng.choice(CUTTINGS), middle, y - 0.04, z + high * 0.12, high * 0.32, high * 0.52)
        elif roll < 0.55:
            tint, side = rng.choice((srgb(0xF4E8CC), srgb(0xCFE0DA), srgb(0xF0CFC4))), rng.choice((-1, 1))
            for k in range(3):
                b.box('cloth', shade(tint, 1 - 0.06 * k), (middle + side * (wide / 2 - 0.12 - k * 0.12), y - 0.045, z + high * 0.36), (0.1, 0.03, high * 0.7), bevel=0)


def railing(b: Build, x0: float, x1: float, y: float, z: float, tint=TRIM) -> None:
    """The front of a balcony: a low wall with bars above it."""
    b.box('plaster', tint, ((x0 + x1) / 2, y, z + 0.16), (x1 - x0, 0.1, 0.32), bevel=0)
    count = round((x1 - x0) / 0.36)
    for i in range(count + 1):
        b.box('metal', tint, (x0 + (x1 - x0) * i / count, y, z + 0.7), (0.035, 0.035, 0.8), bevel=0)
    b.box('metal', tint, ((x0 + x1) / 2, y, z + 1.1), (x1 - x0, 0.08, 0.07), bevel=0)


def roof(b: Build, rng: random.Random, tank: bool = True) -> None:
    """A flat roof with the green fence that keeps the balls in, a tank, horns, and the way up."""
    b.box('plaster', TRIM, (0, DEEP / 2, TOP + 0.2), (WIDE, DEEP + 0.3, 0.42), bevel=0.03, segments=1)
    y, z = 0.6, TOP + 0.4
    for i in range(9):
        b.box('metal', GREEN, (-HALF + 0.2 + i * (WIDE - 0.4) / 8, y, z + 0.9), (0.07, 0.07, 1.8), bevel=0)
    for h in (0.12, 0.7, 1.28, 1.8):
        b.box('metal', GREEN, (0, y, z + h), (WIDE - 0.3, 0.04, 0.05), bevel=0)
    for i in range(24):
        a = -HALF + 0.2 + i * (WIDE - 0.4) / 24
        c = a + (WIDE - 0.4) / 24
        for lean in ((a, c), (c, a)):
            b.box('metal', GREEN, ((a + c) / 2, y, z + 0.96), (0.02, 0.02, math.hypot(c - a, 1.7)), bevel=0, rotate=(0, math.atan2(lean[1] - lean[0], 1.7), 0))
    if tank:
        x = rng.uniform(-4.5, 4.5)
        for dx in (-0.9, 0.9):
            for dy in (-0.9, 0.9):
                b.box('metal', STEEL, (x + dx, 5.0 + dy, z + 0.5), (0.12, 0.12, 1.0), bevel=0)
        b.box('gloss', srgb(0xE8ECE8), (x, 5.0, z + 1.95), (2.3, 2.3, 1.9), bevel=0.08)
        b.box('gloss', srgb(0x6FAFC6), (x, 3.84, z + 1.95), (2.32, 0.04, 0.3), bevel=0)
    for side in (-1, 1):
        x = side * (HALF - 1.0)
        b.tube('metal', IRON, [(x, y, z), (x, y, z + 2.5)], 0.045, steps=5)
        b.lathe('paint', srgb(0xD8D4C8), [(0.3, -0.5), (0.12, -0.1), (0.08, 0.14)], center=(x, y - 0.05, z + 2.4), steps=10, axis='Y')


def clock(b: Build, x: float, y: float, z: float, r: float, side: int = 0) -> None:
    """A clock in a ring of bulbs. It faces the yard, or with `side` the way along it."""
    u0, v0, u1, v1 = signs.uv('clock')
    ring = [(math.cos(a), math.sin(a)) for a in (2 * math.pi * i / 28 for i in range(28))]

    def at(across: float, up: float, out: float) -> tuple[float, float, float]:
        return (x + side * out, y + side * across, z + up) if side else (x + across, y - out, z + up)

    b.quad(ATLAS.file, (1, 1, 1), [at(p * r, q * r, 0) for p, q in ring], [((u0 + u1) / 2 + p * (u1 - u0) * 0.49, (v0 + v1) / 2 + q * (v1 - v0) * 0.49) for p, q in ring])
    b.tube('metal', GOLD, [at(p * r * 1.07, q * r * 1.07, 0.02) for p, q in [*ring, ring[0]]], r * 0.075, steps=6, caps=False)
    bulbs(b, [at(p * r * 1.07, q * r * 1.07, r * 0.09) for p, q in ring[::2]], GLOW, r * 0.055)


def shell(b: Build, wall=WALL) -> None:
    block(b, 'plaster', wall, -HALF, HALF, BACK, DEEP, 0, TOP, dense=2.6)
    for side in (-1, 1):
        for floor in range(FLOORS):
            x, z = side * (HALF + 0.012), floor * STOREY + 1.2
            for y in (3.4, 6.4):
                b.quad('window', PANE, [(x, y - side * 0.6, z), (x, y + side * 0.6, z), (x, y + side * 0.6, z + 1.3), (x, y - side * 0.6, z + 1.3)])


def build_wing(name: str, seed: int, drops: tuple[str, ...], letters: bool) -> bpy.types.Object:
    """Three floors of classrooms behind balconies, on which every class has hung what it painted."""
    b = Build(name)
    rng = random.Random(seed)
    shell(b)
    bay = WIDE / 4
    cloths = rng.sample(CLOTHS, 5)
    for floor in range(FLOORS):
        z = floor * STOREY
        if floor:
            b.box('plaster', TRIM, (0, BACK / 2 - 0.02, z - 0.02), (WIDE, BACK + 0.06, 0.24), bevel=0)
            railing(b, -HALF, HALF, 0.04, z + 0.1)
        for i in range(4):
            x0, x1 = -HALF + bay * i + 0.3, -HALF + bay * (i + 1) - 0.3
            class_windows(b, x0, x1, z + 0.98, 1.95, rng)
            b.box('plaster', OCHRE if (i + floor) % 2 else srgb(0xD8A470), ((x0 + x1) / 2, BACK - 0.03, z + 0.52), (x1 - x0, 0.07, 0.8), bevel=0)
            if floor and (i + floor) % 2 == 0 and cloths:
                front(b, cloths.pop(), (x0 + x1) / 2, -0.03, z + 0.2, 3.2, 1.0)
    # Pillars through all floors, and long sheets that hang down in front of some.
    for i in range(5):
        x = -HALF + bay * i
        b.box('plaster', TRIM, (min(max(x, -HALF + 0.15), HALF - 0.15), 0.1, TOP / 2), (0.3, 0.42, TOP), bevel=0)
    for i, name_ in enumerate(drops):
        x = (-bay, bay)[i % 2] if len(drops) > 1 else 0
        front(b, name_, x, -0.2, 3.5, 1.12, 7.17)
        b.box('timber', TIMBER, (x, -0.2, 10.7), (1.3, 0.07, 0.07), bevel=0)
        b.box('timber', TIMBER, (x, -0.2, 3.47), (1.3, 0.07, 0.07), bevel=0)
    # The passage on the ground floor, with posters beside its doors.
    for i in range(4):
        x = -HALF + bay * (i + 0.5)
        front(b, ('poster_a', 'poster_b', 'poster_c')[(i + seed) % 3], x + 1.05, BACK - 0.06, 1.0, 0.85, 0.85)
        lantern(b, x, 0.5, 2.95, 0.17, GLOW if i % 2 else srgb(0xF2705A))
    roof(b, rng, tank=not letters)
    if letters:
        for x in (-3.4, 0, 3.4):
            b.tube('metal', IRON, [(x, 1.6, TOP + 0.4), (x, 0.9, TOP + 3.2)], 0.06, steps=5)
        b.box('paint', srgb(0x8A3028), (0, 0.42, TOP + 2.35), (8.1, 0.12, 2.5), bevel=0.03)
        front(b, 'letters', 0, 0.35, TOP + 1.2, 7.9, 2.3)
        for i in range(17):
            for h in (1.08, 3.62):
                b.lathe('lamp', GLOW, [(0, -0.08), (0.08, 0), (0, 0.08)], center=(-4.0 + i * 0.5, 0.3, TOP + h), steps=6)
    return b.finish()


def build_hall() -> bpy.types.Object:
    """The way in: glass over two floors, a gable with the clock, and the name of the school."""
    b = Build('school_hall')
    rng = random.Random(9)
    shell(b)
    for side in (-1, 1):
        for floor in range(FLOORS):
            z, x0, x1 = floor * STOREY, *sorted((side * 4.3, side * (HALF - 0.3)))
            if floor:
                b.box('plaster', TRIM, (side * (HALF + 4.0) / 2, BACK / 2 - 0.02, z - 0.02), (HALF - 4.0, BACK + 0.06, 0.24), bevel=0)
                railing(b, *sorted((side * 4.0, side * HALF)), 0.04, z + 0.1)
            class_windows(b, x0, x1, z + 0.98, 1.95, rng, panes=3)
        b.box('plaster', TRIM, (side * (HALF - 0.15), 0.1, TOP / 2), (0.3, 0.42, TOP), bevel=0)
        front(b, 'drop_a' if side < 0 else 'drop_c', side * 5.7, -0.2, 3.5, 1.12, 7.17)
    # The middle stands forward.
    gable = 14.6
    b.box('plaster', BRICK, (0, 0.8, TOP / 2 + 0.4), (8.0, 2.4, TOP + 0.8), bevel=0, dense=2.4)
    b.slab('plaster', BRICK, [(-4.0, TOP + 0.8), (4.0, TOP + 0.8), (0, gable)], 2.4, center=(0, 0.8, 0), bevel=0)
    for side in (-1, 1):
        a, c = Vector((side * 4.35, 0.75, TOP + 0.55)), Vector((0, 0.75, gable + 0.3))
        b.box('plaster', TRIM, a.lerp(c, 0.5), ((c - a).length, 2.8, 0.3), bevel=0.02, segments=1, rotate=(0, side * math.atan2(c.z - a.z, abs(a.x)), 0))
        b.box('plaster', TRIM, (side * 3.85, -0.45, TOP / 2), (0.5, 0.3, TOP + 0.6), bevel=0.02, segments=1)
    y = -0.42
    b.lathe('plaster', TRIM, [(1.32, -0.12), (1.32, 0.06)], center=(0, y, 11.6), steps=28, axis='Y')
    clock(b, 0, y - 0.13, 11.6, 1.14)
    front(b, 'plate', 0, y - 0.05, 8.75, 7.0, 1.1)
    # Glass over two floors, with the light of the hall behind it.
    b.quad('window', PANE, [(-3.1, y - 0.01, 0.5), (3.1, y - 0.01, 0.5), (3.1, y - 0.01, 8.2), (-3.1, y - 0.01, 8.2)])
    for i in range(6):
        b.box('metal', TRIM, (-3.1 + i * 1.24, y - 0.05, 4.35), (0.1, 0.1, 7.7), bevel=0)
    for h in (0.5, 3.1, 5.6, 8.2):
        b.box('metal', TRIM, (0, y - 0.05, h), (6.3, 0.1, 0.12), bevel=0)
    # Steps, a canopy with the curtain of the day, and the crest.
    for i in range(3):
        b.box('plaster', STONE, (0, -1.0 - i * 0.4, 0.42 - i * 0.14), (7.4 + i * 0.5, 1.2, 0.14), bevel=0.01, segments=1)
    b.box('plaster', TRIM, (0, -1.4, 3.5), (7.2, 2.2, 0.28), bevel=0.03)
    for x in (-3.3, 3.3):
        b.lathe('plaster', TRIM, [(0.2, 0), (0.17, 3.4)], center=(x, -2.2, 0), steps=10)
    striped_curtain(b, -3.5, 3.5, -2.45, 2.55, 3.4, 0.5)
    front(b, 'crest', 0, -2.53, 3.1, 1.15, 1.15)
    for x in (-2.4, -1.2, 1.2, 2.4):
        lantern(b, x, -2.5, 2.2, 0.2, GLOW if abs(x) > 2 else srgb(0xF2705A))
    roof(b, rng, tank=False)
    return b.finish()


def build_clock_tower() -> bpy.types.Object:
    """A wing with the old clock tower on it, the oldest part of the school."""
    b = Build('school_tower')
    rng = random.Random(17)
    shell(b, BRICK)
    for floor in range(FLOORS):
        z = floor * STOREY
        for x0, x1 in ((-HALF + 0.6, -5.0), (-4.4, -2.7), (2.7, 4.4), (5.0, HALF - 0.6)):
            middle, half = (x0 + x1) / 2, (x1 - x0) / 2
            if floor == FLOORS - 1:
                arch = [(middle + math.cos(math.pi * k / 10) * half, z + 2.3 + math.sin(math.pi * k / 10) * half * 0.8) for k in range(11)]
                b.quad('window', PANE, [(x0, BACK - 0.02, z + 0.9), (x1, BACK - 0.02, z + 0.9), *[(px, BACK - 0.02, pz) for px, pz in arch]])
                b.tube('plaster', TRIM, [(px, BACK - 0.06, pz) for px, pz in arch], 0.11, steps=5)
            else:
                class_windows(b, x0, x1, z + 0.95, 1.95, rng, panes=2)
                b.box('plaster', TRIM, (middle, BACK - 0.06, z + 3.0), (x1 - x0 + 0.4, 0.16, 0.2), bevel=0)
            b.box('plaster', TRIM, (middle, BACK - 0.1, z + 0.85), (x1 - x0 + 0.4, 0.24, 0.14), bevel=0)
        b.box('plaster', TRIM, (0, BACK - 0.04, z + STOREY - 0.05), (WIDE, 0.14, 0.18), bevel=0)
    # A hipped roof of slate to both sides of the tower.
    for side in (-1, 1):
        x0, x1 = side * 2.4, side * (HALF + 0.3)
        corners = [(x0, BACK - 0.5, TOP), (x1, BACK - 0.5, TOP), (x1, DEEP, TOP), (x0, DEEP, TOP)]
        ridge = [(x0, 5.4, TOP + 3.0), (side * (HALF - 2.4), 5.4, TOP + 3.0)]
        for face in ([corners[0], corners[1], ridge[1], ridge[0]], [corners[1], corners[2], ridge[1]], [corners[2], corners[3], ridge[0], ridge[1]]):
            b.quad('corrugated', SLATE, face if side > 0 else face[::-1])
    # The tower itself.
    high, half = 18.2, 2.5
    b.box('plaster', BRICK, (0, 2.6, high / 2), (2 * half, 5.0, high), bevel=0, dense=2.6)
    for sx in (-1, 1):
        b.box('plaster', TRIM, (sx * (half - 0.05), 0.12, high / 2), (0.5, 0.36, high), bevel=0.02, segments=1)
    for z in (TOP + 0.6, high - 0.2):
        b.box('plaster', TRIM, (0, 2.6, z), (2 * half + 0.6, 5.6, 0.34), bevel=0.04, segments=1)
    b.quad('window', PANE, [(-1.0, 0.08, 1.0), (1.0, 0.08, 1.0), (1.0, 0.08, 9.4), (-1.0, 0.08, 9.4)])
    for x in (-1.0, 0, 1.0):
        b.box('metal', TRIM, (x, 0.04, 5.2), (0.1, 0.1, 8.4), bevel=0)
    for k in range(6):
        b.box('metal', TRIM, (0, 0.04, 1.0 + k * 1.68), (2.1, 0.1, 0.1), bevel=0)
    clock(b, 0, 0.0, 15.0, 1.65)
    for side in (-1, 1):
        clock(b, side * (half + 0.02), 2.6, 15.0, 1.65, side)
    peak = [(half + 0.5) * s for s in (1.0, 0.62, 0.3, 0.05)]
    for r0, r1, z0, z1 in zip(peak, peak[1:], (high, high + 1.5, high + 3.4), (high + 1.5, high + 3.4, high + 6.2)):
        b.loft('metal', COPPER, [[(sx * r, 2.6 + sy * r, z) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for r, z in ((r0, z0), (r1, z1))], caps=False, smooth=False)
    b.tube('metal', GOLD, [(0, 2.6, high + 6.0), (0, 2.6, high + 8.0)], 0.05, steps=5)
    for corners in ([(0, 2.6, high + 7.9), (0, 2.6, high + 7.1), (1.3, 2.6, high + 7.5)], [(1.3, 2.6, high + 7.5), (0, 2.6, high + 7.1), (0, 2.6, high + 7.9)]):
        b.quad('cloth', RED, corners)
    return b.finish()


def build_gym() -> bpy.types.Object:
    """The gym with its round roof. The art club was allowed to paint the front."""
    b = Build('school_gym')
    eaves, rise, deep = 7.6, 4.4, 15.0
    steps = 20
    arch = [(HALF * math.cos(math.pi * i / steps), eaves + rise * math.sin(math.pi * i / steps)) for i in range(steps + 1)]
    wall = [(-HALF, 0), (HALF, 0), *arch]
    b.slab('plaster', srgb(0xEBD9BC), wall, 0.4, center=(0, 0.2, 0), bevel=0)
    for side in (-1, 1):
        b.box('plaster', WALL, (side * (HALF - 0.1), deep / 2, eaves / 2), (0.2, deep, eaves), bevel=0, dense=2.6)
    b.loft('corrugated', BRICK, [[(x * 1.03, y, eaves + (z - eaves) * 1.05 + 0.05) for x, z in arch] for y in (deep, -0.5)], caps=False, closed=False)
    b.tube('plaster', TRIM, [(x * 1.035, -0.45, eaves + (z - eaves) * 1.055 + 0.05) for x, z in arch], 0.2, steps=6)
    front(b, 'mural', 0, -0.02, 3.95, 11.0, 6.87)
    b.box('plaster', TRIM, (0, -0.04, 3.86), (11.4, 0.12, 0.18), bevel=0)
    # Doors under a sign, wide open, and tall windows with bars.
    front(b, 'gym', 0, -0.1, 2.72, 4.0, 1.0)
    b.quad('window', PANE, [(-1.9, -0.02, 0.05), (1.9, -0.02, 0.05), (1.9, -0.02, 2.6), (-1.9, -0.02, 2.6)])
    for x in (-1.9, -0.95, 0, 0.95, 1.9):
        b.box('paint', GREEN, (x, -0.06, 1.32), (0.12, 0.1, 2.6), bevel=0)
    for side in (-1, 1):
        x0, x1 = sorted((side * 2.8, side * 6.6))
        b.quad('window', PANE, [(x0, -0.02, 1.1), (x1, -0.02, 1.1), (x1, -0.02, 3.3), (x0, -0.02, 3.3)])
        for i in range(8):
            b.box('metal', TRIM, (x0 + (x1 - x0) * i / 7, -0.06, 2.2), (0.06, 0.08, 2.2), bevel=0)
        for i in range(4):
            y = 2.4 + i * 3.4
            x = side * (HALF + 0.012)
            b.quad('window', PANE, [(x, y - side * 1.1, 4.6), (x, y + side * 1.1, 4.6), (x, y + side * 1.1, 6.6), (x, y - side * 1.1, 6.6)])
    for x in (-5.2, 5.2):
        b.lathe('metal', STEEL, [(0.5, 0), (0.42, 0.5), (0.7, 0.62), (0, 0.9)], center=(x * 0.6, 8.0, eaves + rise * 0.96), steps=12)
    return b.finish()


def build_drum_tower() -> bpy.types.Object:
    """The tower in the middle of the dance: a drum on a stage, a roof, and lanterns all around."""
    b = Build('drum_tower')
    half, stage, top = 1.6, 2.7, 6.0
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.box('timber', TIMBER, (sx * half, sy * half, top / 2), (0.2, 0.2, top), bevel=0.01, segments=1)
    b.box('timber', TIMBER, (0, 0, stage), (2 * half + 0.6, 2 * half + 0.6, 0.18), bevel=0.01, segments=1)
    for turn in range(4):
        a = turn * math.pi / 2
        c, s = math.cos(a), math.sin(a)

        def at(x: float, y: float, z: float) -> tuple[float, float, float]:
            return x * c - y * s, x * s + y * c, z

        # The curtain below the stage and the rail above it.
        for i in range(8):
            x0, x1 = -half - 0.3 + (2 * half + 0.6) * i / 8, -half - 0.3 + (2 * half + 0.6) * (i + 1) / 8
            b.quad('cloth', RED if i % 2 else PAPER, [at(x0, -half - 0.32, 1.15), at(x1, -half - 0.32, 1.15), at(x1, -half - 0.32, stage + 0.08), at(x0, -half - 0.32, stage + 0.08)])
        for h in (0.45, 0.85):
            p, q = at(-half - 0.25, -half - 0.25, stage + h), at(half + 0.25, -half - 0.25, stage + h)
            b.tube('paint', VERMILION, [p, q], 0.05, steps=6)
        for i in range(6):
            x, y, z = at(-half - 0.05 + i * (2 * half + 0.1) / 5, -half - 0.42, top - 0.28)
            lantern(b, x, y, z, 0.2, GLOW if i % 2 else srgb(0xF2705A))
        u0, v0, u1, v1 = signs.uv('matsuri')
        for x in (-0.9, 0.9):
            corners = [at(x - 0.42, -half - 0.5, stage - 0.98), at(x + 0.42, -half - 0.5, stage - 0.98), at(x + 0.42, -half - 0.5, stage - 0.14), at(x - 0.42, -half - 0.5, stage - 0.14)]
            b.quad(ATLAS.file, (1, 1, 1), corners, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
    hip_roof(b, 0, 0, top, half + 0.75, half + 0.75, 1.5, 0.18, SLATE, ridge=0.55)
    # The drum on its stand, and two sticks that somebody has left there.
    b.lathe('gloss', srgb(0x8A3A2C), [(0.52, -0.62), (0.64, -0.3), (0.66, 0), (0.64, 0.3), (0.52, 0.62)], center=(0, 0, stage + 1.08), steps=18, axis='Y')
    u0, v0, u1, v1 = signs.uv('drum')
    ring = [(math.cos(t), math.sin(t)) for t in (2 * math.pi * i / 18 for i in range(18))]
    for way in (-1, 1):
        b.quad(ATLAS.file, (1, 1, 1), [(-way * x * 0.52, way * 0.625, stage + 1.08 + z * 0.52) for x, z in ring], [((u0 + u1) / 2 + x * (u1 - u0) * 0.49, (v0 + v1) / 2 + z * (v1 - v0) * 0.49) for x, z in ring])
    for x in (-0.5, 0.5):
        b.box('timber', DARK_WOOD, (x, 0, stage + 0.35), (0.14, 1.1, 0.6), bevel=0.01, segments=1)
    for x, y in ((-6.2, 1.4), (6.2, 1.4), (-6.2, -1.7), (6.2, -1.7)):
        lantern_string(b, (math.copysign(half, x), math.copysign(half, y), top + 0.1), (x, y, 3.7), 6, 0.45, 0.17)
        b.tube('timber', TIMBER, [(x, y, 0), (x, y, 3.8)], 0.06, steps=6)
    return b.finish()


def hip_roof(b: Build, x: float, y: float, z: float, hx: float, hy: float, rise: float, lift: float, tint, ridge: float = 0.0, thick: float = 0.16) -> None:
    """A roof whose eaves swing up at the corners. `ridge` is the half length of its ridge, along X."""
    def edge(sx: float, sy: float, share: float) -> list[tuple[float, float, float]]:
        points = []
        for ax, ay, bx, by in ((-1, -1, 1, -1), (1, -1, 1, 1), (1, 1, -1, 1), (-1, 1, -1, -1)):
            for k in range(4):
                t = k / 4
                corner = abs(2 * t - 1) ** 2.5
                points.append((x + (ax + (bx - ax) * t) * sx, y + (ay + (by - ay) * t) * sy, z + lift * corner * share))
        return points
    outer = edge(hx, hy, 1)
    rows = [[(px, py, pz - thick) for px, py, pz in outer], outer]
    for t in (0.35, 0.7, 1.0):
        # Steeper toward the ridge.
        high = rise * (0.45 * t + 0.55 * t * t)
        rows.append([(px, py, pz + high) for px, py, pz in edge(hx + (ridge - hx) * t, hy + (0.02 - hy) * t, 1 - t)])
    b.loft('corrugated', tint, rows, caps=False, smooth=False)
    b.quad('plaster', shade(TRIM, 0.8), [(px, py, pz - thick) for px, py, pz in outer][::-1])
    b.box('plaster', shade(tint, 0.8), (x, y, z + rise + 0.05), (2 * ridge + 0.5, 0.34, 0.26), bevel=0.04, segments=1)


# ------------------------------------------------------------------------ what floats


def build_ad_balloon() -> bpy.types.Object:
    """A balloon that says when the festival is. Its rope ends at the origin, 24 m below it."""
    b = Build('ad_balloon')
    r, z = 2.5, 26.0
    rows = [(math.sin(math.pi * i / 12) * r, z - math.cos(math.pi * i / 12) * r) for i in range(13)]
    for k in range(12):
        a, c = 2 * math.pi * k / 12, 2 * math.pi * (k + 1) / 12
        b.loft('gloss', RED if k % 2 else PAPER, [[(math.cos(t) * p, math.sin(t) * p, h) for t in (a, (a + c) / 2, c)] for p, h in rows], caps=False, closed=False)
    for t in (2 * math.pi * k / 6 for k in range(6)):
        b.tube('cloth', IRON, [(math.cos(t) * r * 0.86, math.sin(t) * r * 0.86, z - r * 0.55), (math.cos(t) * 0.5, math.sin(t) * 0.5, z - r - 0.9)], 0.02, steps=4)
    b.box('timber', TIMBER, (0, 0, z - r - 1.0), (2.1, 0.1, 0.1), bevel=0)
    long, wide = 12.0, 1.88
    top = z - r - 1.1
    front(b, 'balloon', 0, -0.03, top - long, wide, long)
    u0, v0, u1, v1 = signs.uv('balloon')
    b.quad(ATLAS.file, (1, 1, 1), [(wide / 2, 0.03, top - long), (-wide / 2, 0.03, top - long), (-wide / 2, 0.03, top), (wide / 2, 0.03, top)], [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
    b.box('timber', TIMBER, (0, 0, top - long), (2.1, 0.1, 0.1), bevel=0)
    b.tube('cloth', IRON, [(0, 0, 0), (0, 0, top - long)], 0.03, steps=4)
    return b.finish()


def build_swan_boat() -> bpy.types.Object:
    """A pedal boat in the shape of a swan. The water is at its origin and it swims toward -Y."""
    b = Build('swan_boat')
    white = srgb(0xFBFAF6)
    hull = [(-1.75, 0.12, 0.42, 0.2), (-1.4, 0.55, 0.5, 0.05), (-0.6, 0.86, 0.6, -0.1), (0.5, 0.9, 0.62, -0.1), (1.4, 0.62, 0.72, 0.0), (1.95, 0.2, 0.95, 0.35)]
    rings = [[(-wide, y, (low + high) / 2), (-wide * 0.6, y, low), (wide * 0.6, y, low), (wide, y, (low + high) / 2), (wide * 0.82, y, high), (-wide * 0.82, y, high)] for y, wide, high, low in hull]
    b.loft('gloss', white, rings[::-1])
    neck = [(0, -1.35, 0.45), (0, -1.85, 1.0), (0, -1.72, 1.65), (0, -1.35, 2.15), (0, -1.45, 2.6), (0, -1.85, 2.72)]
    b.tube('gloss', white, neck, lambda t: 0.27 - 0.09 * t, steps=10)
    b.lathe('gloss', white, [(0, -0.3), (0.22, -0.2), (0.27, 0), (0.2, 0.2), (0, 0.28)], center=(0, -1.86, 2.72), steps=12)
    b.tube('gloss', srgb(0xF2902E), [(0, -2.04, 2.7), (0, -2.42, 2.56)], lambda t: 0.13 - 0.09 * t, steps=8)
    b.lathe('gloss', GOLD, [(0.16, 0), (0.2, 0.2), (0.0, 0.1)], center=(0, -1.8, 2.94), steps=8)
    for side in (-1, 1):
        b.lathe('gloss', IRON, [(0.05, 0), (0, 0.03 * side)][::side], center=(side * 0.23, -1.95, 2.8), steps=8, axis='X')
        outline = [(-0.7, 0.55), (0.6, 0.5), (1.5, 1.25), (0.9, 1.2), (0.2, 1.1), (-0.5, 0.95)]
        b.slab('gloss', white, outline, 0.14, center=(side * 0.86, 0, 0), rotate=(0, 0, math.pi / 2), bevel=0.04)
        for y in (-0.55, 0.85):
            b.box('metal', srgb(0xE86A8A), (side * 0.7, y, 1.35), (0.06, 0.06, 1.3), bevel=0)
    b.box('gloss', srgb(0xF27A9A), (0, 0.15, 2.05), (1.75, 1.9, 0.1), bevel=0.04)
    b.box('gloss', srgb(0x6AB6D8), (0, 0.45, 0.85), (1.3, 0.5, 0.14), bevel=0.04)
    b.box('gloss', srgb(0x6AB6D8), (0, 0.72, 1.12), (1.3, 0.12, 0.5), bevel=0.04)
    return b.finish()


# ----------------------------------------------------------------- across the river

SPAN = 9.0


def build_viaduct() -> bpy.types.Object:
    """One arch of the railway. The top of its deck is the origin, and it runs along X. The water lies 5.65 m below."""
    b = Build('viaduct')
    half, low, wide = SPAN / 2, -7.4, 4.6
    r, spring = 3.5, -4.9
    arch = [(-r * math.cos(math.pi * i / 14), spring + r * math.sin(math.pi * i / 14)) for i in range(15)]
    b.slab('plaster', STONE, [(-half, low), (-r, low), *arch, (r, low), (half, low), (half, -0.3), (-half, -0.3)], wide, bevel=0)
    for side in (-1, 1):
        y = side * (wide / 2 + 0.05)
        b.tube('plaster', shade(STONE, 1.18), [(x * 1.06, y, spring + (z - spring) * 1.06) for x, z in arch], 0.22, steps=5)
        b.box('plaster', shade(STONE, 1.14), (0, side * (wide / 2 + 0.1), -0.22), (SPAN, 0.5, 0.36), bevel=0)
        b.box('plaster', STONE, (0, side * (wide / 2 + 0.05), 0.32), (SPAN, 0.24, 0.74), bevel=0)
        b.box('plaster', shade(STONE, 1.18), (0, side * (wide / 2 + 0.05), 0.72), (SPAN, 0.36, 0.12), bevel=0)
        # Piers with a point against the stream.
        b.loft('plaster', shade(STONE, 0.92), [[(-half, side * wide / 2, z), (-half + 1.0, side * wide / 2, z), (-half, side * (wide / 2 + 1.1), z)][::side] for z in (low, spring + 0.6)], smooth=False)
        b.loft('plaster', shade(STONE, 0.92), [[(half - 1.0, side * wide / 2, z), (half, side * wide / 2, z), (half, side * (wide / 2 + 1.1), z)][::side] for z in (low, spring + 0.6)], smooth=False)
    b.box('plaster', srgb(0x6E625A), (0, 0, -0.16), (SPAN, wide - 0.2, 0.3), bevel=0)
    for y in (-0.72, 0.72):
        b.box('steel', STEEL, (0, y, 0.06), (SPAN, 0.08, 0.12), bevel=0)
    # Every second arch would do, but one mast for each is simpler to lay.
    b.tube('metal', GREEN, [(half, wide / 2 - 0.1, 0), (half, wide / 2 - 0.1, 5.4)], 0.09, steps=6)
    b.tube('metal', GREEN, [(half, wide / 2 - 0.1, 4.9), (half, -0.3, 5.0)], 0.05, steps=5)
    b.tube('rubber', IRON, [(half - SPAN * i / 6, 0, 4.7 - 0.12 * math.sin(math.pi * i / 6)) for i in range(7)], 0.02, steps=4)
    return b.finish()


def build_train(name: str, head: bool) -> bpy.types.Object:
    """A local train in green and cream. Its cars are 12 m long, and the rails are at the origin. The head looks toward +X."""
    b = Build(name)
    green, cream = srgb(0x2A6E54), srgb(0xF4E6BE)
    long, half, low, belt, top = 12.0, 1.3, 0.75, 1.75, 3.45
    nose = long / 2
    # From the back to the front, which is round on a head.
    stations = [(-nose, 1.0), (nose - 1.6, 1.0), (nose - 0.8, 0.94), (nose - 0.3, 0.8), (nose, 0.55)] if head else [(-nose, 1.0), (nose, 1.0)]
    for z0, z1, tint in ((low, belt, green), (belt, 2.85, cream), (2.85, top, green)):
        rows = []
        for x, s in stations:
            taper = 1.0 if z1 < top else 0.8
            rows.append([(x, -half * s, z0), (x, half * s, z0), (x, half * s * taper, z1), (x, -half * s * taper, z1)])
        b.loft('gloss', tint, rows, smooth=False)
    b.box('paint', srgb(0x8A9290), (-0.4 if head else 0, 0, top + 0.06), (long - (2.4 if head else 0.3), 1.9, 0.16), bevel=0.03, segments=1)
    for side in (-1, 1):
        y = side * (half + 0.012)
        for i in range(6):
            x = -4.7 + i * 1.75
            if head and i == 5:
                continue
            corners = [(x - side * 0.62, y, 1.85), (x + side * 0.62, y, 1.85), (x + side * 0.62, y, 2.72), (x - side * 0.62, y, 2.72)]
            b.quad('window', PANE, corners[::-1])
        for x in (-5.55, 0.0) if head else (-5.55, 5.55):
            b.box('gloss', shade(cream, 0.9), (x, side * (half + 0.01), 1.85), (0.75, 0.03, 2.0), bevel=0)
        b.box('gloss', RED, (0 if not head else -0.7, side * (half + 0.008), belt), (long - (1.6 if head else 0.1), 0.02, 0.08), bevel=0)
        for x in (-4.2, -2.9, 2.6, 3.9):
            b.lathe('rubber', IRON, [(0.38, -0.08), (0.42, 0), (0.38, 0.08)], center=(x, side * 0.78, 0.44), steps=12, axis='Y')
    for x in (-3.55, 3.25):
        b.box('metal', IRON, (x, 0, 0.62), (2.5, 1.9, 0.4), bevel=0.04, segments=1)
    if head:
        x = nose + 0.012
        for y in (-0.44, 0.0, 0.44):
            b.quad('gloss', DARK_GLASS, [(x, y - 0.19, 1.92), (x, y + 0.19, 1.92), (x, y + 0.19, 2.7), (x, y - 0.19, 2.7)])
        picture(b, 'train', (x, -0.46, 2.92), (0, 1, 0), (0, 0, 1), 0.92, 0.27)
        b.lathe('lamp', GLOW, [(0.24, 0), (0.2, 0.12), (0, 0.16)], center=(nose - 0.12, 0, 3.52), steps=12, axis='X')
        for y in (-0.5, 0.5):
            b.lathe('lamp', srgb(0xFF5A40), [(0.1, 0), (0, 0.05)], center=(nose + 0.01, y, 1.25), steps=8, axis='X')
    else:
        # The arm that takes the power from the wire.
        b.tube('metal', IRON, [(0.8, 0, top + 0.1), (0, 0, top + 0.75), (0.7, 0, top + 1.2)], 0.05, steps=5)
        b.box('metal', IRON, (0.7, 0, top + 1.22), (0.12, 1.5, 0.06), bevel=0)
    return b.finish()


def tiers(b: Build, count: int, half: float, shrink: float, storey: float, wall, trim, tint, z: float, rise: float) -> float:
    """Storeys with a roof each, every one smaller than the one below. Returns where the top one ends."""
    for i in range(count):
        h = half * shrink ** i
        b.box('plaster', wall, (0, 0, z + storey / 2), (2 * h, 2 * h, storey), bevel=0)
        for side in (-1, 1):
            for k in range(3):
                x = (k - 1) * h * 0.62
                b.quad('window', PANE, [(x - side * h * 0.16, side * (h + 0.02), z + storey * 0.32), (x + side * h * 0.16, side * (h + 0.02), z + storey * 0.32), (x + side * h * 0.16, side * (h + 0.02), z + storey * 0.7), (x - side * h * 0.16, side * (h + 0.02), z + storey * 0.7)][::-1])
                b.quad('window', PANE, [(side * (h + 0.02), x - side * h * 0.16, z + storey * 0.32), (side * (h + 0.02), x + side * h * 0.16, z + storey * 0.32), (side * (h + 0.02), x + side * h * 0.16, z + storey * 0.7), (side * (h + 0.02), x - side * h * 0.16, z + storey * 0.7)])
            for y in (-1, 1):
                b.box('timber', trim, (side * h, y * h, z + storey / 2), (0.3, 0.3, storey), bevel=0)
        b.box('timber', trim, (0, 0, z + storey * 0.94), (2 * h + 0.3, 2 * h + 0.3, 0.26), bevel=0)
        z += storey
        last = i == count - 1
        hip_roof(b, 0, 0, z, h * 1.0 + 1.5, h * 1.0 + 1.5, rise * (1.9 if last else 1.0), 0.55, tint, ridge=0.02 if last and count > 4 else h * (0.5 if last else shrink * 0.9), thick=0.3)
        z += rise * (1.9 if last else 0.6)
    return z


def build_pagoda() -> bpy.types.Object:
    """Five roofs, one above the other."""
    b = Build('pagoda')
    b.box('plaster', STONE, (0, 0, 0.6), (11, 11, 1.2), bevel=0.1, segments=1)
    top = tiers(b, 5, 3.3, 0.9, 2.5, srgb(0xEFE2C8), VERMILION, TILES, 1.2, 1.9)
    b.tube('metal', GOLD, [(0, 0, top - 0.3), (0, 0, top + 6.0)], 0.1, steps=6)
    for i in range(8):
        b.lathe('metal', GOLD, [(0.55 - 0.04 * i, 0), (0.62 - 0.04 * i, 0.08), (0.55 - 0.04 * i, 0.16)], center=(0, 0, top + 0.8 + i * 0.5), steps=12)
    for sx in (-1, 1):
        for sy in (-1, 1):
            lantern(b, sx * 4.4, sy * 4.4, 2.9, 0.3)
    return b.finish()


def build_castle() -> bpy.types.Object:
    """A white castle on its stone foot."""
    b = Build('castle')
    foot = [(12.5, 0), (11.2, 2.0), (10.2, 4.2), (9.7, 6.6)]
    b.loft('plaster', STONE, [[(sx * r, sy * r, z) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for r, z in foot], smooth=False)
    white, wood = srgb(0xF7F3EA), srgb(0x4A4440)
    z = 6.6
    for i, (half, storey, rise) in enumerate(((8.4, 4.0, 2.4), (6.6, 3.4, 2.1), (4.9, 3.0, 1.9), (3.4, 2.8, 2.6))):
        b.box('plaster', white, (0, 0, z + storey / 2), (2 * half, 2 * half * 0.9, storey), bevel=0)
        b.box('timber', wood, (0, 0, z + storey * 0.16), (2 * half + 0.1, 2 * half * 0.9 + 0.1, storey * 0.3), bevel=0)
        count = 6 - i
        for k in range(count):
            x = (k - (count - 1) / 2) * 2 * half * 0.8 / count
            for side in (-1, 1):
                y = side * (half * 0.9 + 0.02)
                b.quad('window', PANE, [(x + side * 0.42, y, z + storey * 0.42), (x - side * 0.42, y, z + storey * 0.42), (x - side * 0.42, y, z + storey * 0.74), (x + side * 0.42, y, z + storey * 0.74)])
                b.quad('window', PANE, [(side * (half + 0.02), x * 0.9 - side * 0.42, z + storey * 0.42), (side * (half + 0.02), x * 0.9 + side * 0.42, z + storey * 0.42), (side * (half + 0.02), x * 0.9 + side * 0.42, z + storey * 0.74), (side * (half + 0.02), x * 0.9 - side * 0.42, z + storey * 0.74)])
        z += storey
        last = i == 3
        hip_roof(b, 0, 0, z, half + 1.5, half * 0.9 + 1.5, rise, 0.75, COPPER, ridge=half * (0.62 if last else 0.72), thick=0.34)
        if i < 3:
            # A gable in the roof, to the front and to the back.
            for side in (-1, 1):
                y = side * (half * 0.9 + 0.9)
                wide, high = half * 0.52, rise * 1.05
                b.slab('plaster', white, [(-wide, 0), (wide, 0), (0, high)], 0.3, center=(0, y - side * 0.4, z + 0.25), bevel=0)
                for way in (-1, 1):
                    a, c = Vector((way * (wide + 0.5), y - side * 0.7, z + 0.0)), Vector((0, y - side * 0.7, z + high + 0.42))
                    b.box('corrugated', COPPER, a.lerp(c, 0.5), ((c - a).length, 1.6, 0.2), bevel=0, rotate=(0, way * math.atan2(c.z - a.z, abs(a.x)), 0))
        z += rise * (1 if last else 0.55)
    for side in (-1, 1):
        # The two golden fish that keep fire away.
        b.tube('metal', GOLD, [(side * 2.3, 0, z + 0.1), (side * 2.5, 0, z + 0.8), (side * 2.1, 0, z + 1.5)], lambda t: 0.26 * (1 - 0.7 * t), steps=6)
    return b.finish()


def build_house(name: str, curtain: str, wood, wide: float) -> bpy.types.Object:
    """An old town house: a shop with a curtain below, lattices above, and a tiled roof."""
    b = Build(name)
    half, deep, eaves = wide / 2, 8.0, 5.6
    block(b, 'plaster', srgb(0xEADBBE), -half, half, 0, deep, 0, eaves)
    b.box('timber', wood, (0, -0.03, 1.5), (wide, 0.1, 3.0), bevel=0)
    b.quad('window', PANE, [(-half + 0.5, -0.09, 0.4), (half - 0.5, -0.09, 0.4), (half - 0.5, -0.09, 2.5), (-half + 0.5, -0.09, 2.5)])
    for i in range(9):
        b.box('timber', wood, (-half + 0.5 + i * (wide - 1.0) / 8, -0.13, 1.45), (0.09, 0.08, 2.1), bevel=0)
    front(b, curtain, 0, -0.75, 1.75, min(4.0, wide - 1.6), min(4.0, wide - 1.6) / 4)
    b.quad('window', PANE, [(-half + 0.6, -0.02, 3.6), (half - 0.6, -0.02, 3.6), (half - 0.6, -0.02, 4.9), (-half + 0.6, -0.02, 4.9)])
    for i in range(15):
        b.box('timber', wood, (-half + 0.6 + i * (wide - 1.2) / 14, -0.06, 4.25), (0.07, 0.07, 1.3), bevel=0)
    for x in (-half + 0.1, half - 0.1):
        b.box('timber', wood, (x, -0.06, eaves / 2), (0.2, 0.16, eaves), bevel=0)
    b.quad('corrugated', TILES, [(-half - 0.4, -1.3, 2.75), (half + 0.4, -1.3, 2.75), (half + 0.4, 0, 3.35), (-half - 0.4, 0, 3.35)])
    b.quad('corrugated', TILES, [(-half - 0.4, 0, 3.27), (half + 0.4, 0, 3.27), (half + 0.4, -1.3, 2.67), (-half - 0.4, -1.3, 2.67)])
    for x in (-half + 0.3, half - 0.3):
        lantern(b, x, -1.1, 2.2, 0.24, srgb(0xF2705A))
    # A roof with its gables to both sides.
    ridge, over = eaves + 2.5, 0.7
    for y0, y1, order in ((-over, deep / 2, 1), (deep / 2, deep + over, 1)):
        z0, z1 = (eaves - 0.3, ridge) if y0 < 0 else (ridge, eaves - 0.3)
        corners = [(-half - over, y0, z0), (half + over, y0, z0), (half + over, y1, z1), (-half - over, y1, z1)]
        b.quad('corrugated', TILES, corners)
        b.quad('timber', wood, [(x, y, z - 0.16) for x, y, z in corners][::-1])
    b.box('plaster', shade(TILES, 0.8), (0, deep / 2, ridge + 0.06), (wide + 2 * over, 0.4, 0.3), bevel=0.03, segments=1)
    for side in (-1, 1):
        b.quad('plaster', srgb(0xEADBBE), [(side * half, 0, eaves), (side * half, deep, eaves), (side * half, deep / 2, ridge - 0.25)][::side])
    return b.finish()


def build_bath() -> bpy.types.Object:
    """The bathhouse with its chimney."""
    b = Build('bathhouse')
    half, deep, eaves = 6.0, 9.0, 4.6
    block(b, 'plaster', srgb(0xF0E4CC), -half, half, 0, deep, 0, eaves)
    b.box('timber', DARK_WOOD, (0, -0.04, 0.6), (2 * half, 0.1, 1.2), bevel=0)
    for x in (-4.2, 4.2):
        b.quad('window', PANE, [(x - 1.1, -0.02, 1.7), (x + 1.1, -0.02, 1.7), (x + 1.1, -0.02, 3.5), (x - 1.1, -0.02, 3.5)])
        for i in range(7):
            b.box('timber', DARK_WOOD, (x - 1.1 + i * 0.367, -0.06, 2.6), (0.07, 0.07, 1.8), bevel=0)
    hip_roof(b, 0, deep / 2, eaves, half + 1.0, deep / 2 + 1.0, 2.7, 0.35, TILES, ridge=3.2, thick=0.3)
    # A curved gable over the way in.
    b.box('plaster', srgb(0xF0E4CC), (0, -0.6, 2.2), (4.4, 1.6, 4.4), bevel=0)
    curve = [(x, 4.4 + 1.3 * math.exp(-((x / 1.5) ** 2)) + 0.12 * (abs(x) / 2.9) ** 3) for x in (-2.9 + 5.8 * i / 14 for i in range(15))]
    b.slab('corrugated', TILES, [*curve, *[(x, z + 0.34) for x, z in reversed(curve)]][::1], 2.6, center=(0, -0.7, 0), bevel=0)
    b.slab('plaster', srgb(0xF0E4CC), [(-2.2, 4.3), (2.2, 4.3), (1.2, 5.0), (0, 5.6), (-1.2, 5.0)], 1.4, center=(0, -0.6, 0), bevel=0)
    front(b, 'bath', 0, -1.44, 1.5, 1.7, 1.7)
    b.quad('window', PANE, [(-1.5, -1.42, 0.2), (1.5, -1.42, 0.2), (1.5, -1.42, 3.4), (-1.5, -1.42, 3.4)])
    for x in (-1.85, 1.85):
        lantern(b, x, -1.7, 2.7, 0.3)
    b.lathe('plaster', BRICK, [(0.95, 0), (0.7, 15.0), (0.85, 15.1), (0.85, 15.6)], center=(4.2, 7.2, 0), steps=14)
    for z in (9.0, 12.0):
        b.lathe('paint', PAPER, [(0.83 - z * 0.004, z), (0.8 - z * 0.004, z + 1.2)], center=(4.2, 7.2, 0), steps=14, caps=False)
    return b.finish()


# Metres of the far bank in one piece. They are short, so that together they follow the bends.
REACH = 30.0


def build_street() -> bpy.types.Object:
    """Ground for the town across the river: a bank of stone, a street above it, and lamps along the water. The street is its origin, and the water lies toward +X."""
    b = Build('far_bank')
    long = REACH + 1.2
    b.box('plaster', STONE, (-20, 0, -2.1), (46, long, 4.2), bevel=0)
    b.box('sand', srgb(0x86A050), (-24, 0, 0.02), (36, long, 0.1), bevel=0)
    b.box('plaster', shade(STONE, 1.2), (2.9, 0, 0.1), (0.7, long, 0.3), bevel=0)
    for i in range(4):
        y = (i - 1.5) * REACH / 4
        b.box('plaster', shade(STONE, 1.12), (2.9, y, 0.6), (0.3, 0.3, 0.9), bevel=0)
        b.tube('paint', VERMILION, [(2.9, y, 0.9), (2.9, y + REACH / 4, 0.9)], 0.07, steps=5)
        if i % 2:
            b.tube('timber', DARK_WOOD, [(1.6, y, 0), (1.6, y, 3.2)], 0.08, steps=5)
            lantern(b, 1.6, y, 3.4, 0.4)
    return b.finish()


def build_town_tree() -> bpy.types.Object:
    """A tree for the other side of the river, where nobody can tell leaves apart. The game gives every copy a colour of its own."""
    b = Build('town_tree')
    rng = random.Random(6)
    b.tube('bark', DARK_WOOD, [(0, 0, 0), (0.1, 0, 1.6), (0, 0, 3.0)], lambda t: 0.24 - 0.1 * t, steps=5)
    for x, y, z, r in ((0, 0, 3.6, 1.9), (1.2, 0.4, 3.0, 1.35), (-1.2, -0.4, 3.1, 1.4), (0.2, -1.0, 2.9, 1.3), (-0.2, 0.6, 4.7, 1.25)):
        rows = [(r * s * rng.uniform(0.92, 1.06), r * c) for s, c in ((0.0, -0.78), (0.72, -0.6), (1.0, -0.05), (0.8, 0.52), (0.0, 0.92))]
        b.lathe('cloth', shade(srgb(0xE0A040), rng.uniform(0.82, 1.12)), rows, center=(x, y, z), steps=9)
    return b.finish()


def build_landing() -> bpy.types.Object:
    """Where the swans are for rent. Its planks lie at the origin, the water 0.95 m below. It runs along X, whoever comes along the track sees it from +X, and the river lies toward -Y."""
    b = Build('swan_landing')
    half, deep = 6.0, 3.4
    for i in range(int(2 * half / 0.3)):
        b.box('planks', shade(srgb(0xB4875E), 0.86 + 0.24 * ((i * 7) % 5) / 5), (-half + 0.15 + i * 0.3, -deep / 2, -0.04), (0.27, deep, 0.08), bevel=0)
    for x in (-half + 0.3, -2.0, 2.0, half - 0.3):
        for y in (-0.2, -deep + 0.2):
            b.lathe('timber', DARK_WOOD, [(0.13, -2.4), (0.13, 0.75 if y < -1 else -0.05)], center=(x, y, 0), steps=8)
        b.box('timber', DARK_WOOD, (x, -deep / 2, -0.18), (0.16, deep, 0.2), bevel=0)
    for x0, x1 in ((-half + 0.3, -2.0), (2.0, half - 0.3)):
        b.tube('cloth', PAPER, [(x0 + (x1 - x0) * i / 8, -deep + 0.2, 0.62 - 0.18 * math.sin(math.pi * i / 8)) for i in range(9)], 0.03, steps=5)
    # The hut of whoever takes the money.
    x, y = -3.9, -1.2
    b.box('siding', srgb(0x7FC4C8), (x, y, 1.05), (2.4, 1.7, 2.1), bevel=0.02, segments=1)
    b.quad('window', PANE, [(x - 0.8, y - 0.862, 0.95), (x + 0.8, y - 0.862, 0.95), (x + 0.8, y - 0.862, 1.75), (x - 0.8, y - 0.862, 1.75)])
    b.quad('window', PANE, [(x + 1.212, y - 0.55, 0.95), (x + 1.212, y + 0.55, 0.95), (x + 1.212, y + 0.55, 1.75), (x + 1.212, y - 0.55, 1.75)])
    b.box('timber', TIMBER, (x + 1.3, y, 0.9), (0.3, 1.4, 0.07), bevel=0)
    hip_roof(b, x, y, 2.2, 1.6, 1.25, 0.8, 0.08, srgb(0xE86A8A), ridge=0.5, thick=0.1)
    # The board stands high enough to be read from the track.
    x = half - 0.35
    for y in (-0.15, -deep + 0.15):
        b.box('timber', TIMBER, (x, y, 1.9), (0.13, 0.13, 3.8), bevel=0)
    b.box('timber', shade(TIMBER, 0.8), (x, -deep / 2, 3.3), (0.08, deep + 0.3, 0.66), bevel=0)
    picture(b, 'swans', (x + 0.05, -deep / 2 - 1.68, 3.04), (0, 1, 0), (0, 0, 1), 3.36, 0.525)
    lantern_string(b, (x, -deep + 0.15, 3.7), (-2.6, -2.2, 2.7), 9, 0.5, 0.17)
    return b.finish()


def build_torii() -> bpy.types.Object:
    """A gate of a shrine that stands in the river. The water is at its origin."""
    b = Build('torii')
    half, high = 3.6, 9.6
    for side in (-1, 1):
        # The posts lean in a little, on dark feet, and smaller ones prop them up from both sides.
        b.tube('gloss', VERMILION, [(side * (half + 0.35), 0, -2.0), (side * half, 0, high)], lambda t: 0.5 - 0.08 * t, steps=14)
        b.lathe('plaster', IRON, [(0.72, -2.0), (0.68, 0.55), (0.52, 0.7)], center=(side * (half + 0.27), 0, 0), steps=14)
        for y in (-2.1, 2.1):
            b.tube('gloss', VERMILION, [(side * (half + 0.4), y, -2.0), (side * (half + 0.3), y * 0.94, 4.4)], 0.28, steps=10)
            b.box('gloss', IRON, (side * (half + 0.3), y * 0.94, 4.5), (0.72, 0.72, 0.2), bevel=0)
        for z in (2.2, 3.7):
            b.box('gloss', VERMILION, (side * (half + 0.28), 0, z), (0.2, 5.2, 0.34), bevel=0)
    b.box('gloss', VERMILION, (0, 0, high * 0.76), (2 * half + 2.6, 0.42, 0.62), bevel=0.02, segments=1)
    # Two beams on top, both bent up at their ends, with a dark cap.
    for tint, z, tall, reach, deep in ((VERMILION, high, 0.6, 5.6, 0.9), (VERMILION, high + 0.55, 0.42, 6.0, 1.05), (IRON, high + 0.93, 0.26, 6.3, 1.5)):
        rows = []
        for i in range(13):
            t = i / 6 - 1
            lift = 0.75 * abs(t) ** 2.4
            rows.append([(t * reach, -deep / 2, z + lift), (t * reach, deep / 2, z + lift), (t * reach, deep / 2 * 0.9, z + lift + tall), (t * reach, -deep / 2 * 0.9, z + lift + tall)])
        b.loft('gloss', tint, rows, smooth=False)
    for y in (-0.5, 0.5):
        b.box('timber', DARK_WOOD, (0, y, high * 0.88), (1.5, 0.12, 1.3), bevel=0.02, segments=1)
    front(b, 'crest', 0, -0.57, high * 0.88 - 0.52, 1.04, 1.04)
    # The rope with its folded paper.
    b.tube('cloth', srgb(0xD8B870), [(half * 0.94 * (i / 6 - 1), -0.62, high * 0.69 - 0.5 * math.cos(math.pi / 2 * (i / 6 - 1))) for i in range(13)], lambda t: 0.1 + 0.14 * math.sin(math.pi * t), steps=8)
    for i in range(5):
        x = (i - 2) * 1.15
        z = high * 0.69 - 0.62 - 0.44 * math.cos(math.pi / 2 * x / half)
        for k in range(3):
            b.box('cloth', PAPER, (x + 0.09 * (k % 2), -0.66, z - 0.17 - k * 0.24), (0.24, 0.02, 0.25), bevel=0)
    for side in (-1, 1):
        lantern(b, side * (half + 0.95), 0, high * 0.76 - 0.85, 0.42)
    return b.finish()


def build_float_lantern() -> bpy.types.Object:
    """A paper lantern that somebody has set afloat. The water is at its origin."""
    b = Build('float_lantern')
    b.box('timber', TIMBER, (0, 0, 0.03), (0.46, 0.46, 0.07), bevel=0)
    b.loft('lamp', GLOW, [[(sx * r, sy * r, z) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for r, z in ((0.15, 0.07), (0.17, 0.42))], smooth=False)
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.box('timber', DARK_WOOD, (sx * 0.165, sy * 0.165, 0.25), (0.025, 0.025, 0.4), bevel=0)
    return b.finish()


def build_lilies() -> bpy.types.Object:
    """Red spider lilies, which bloom on every bank in autumn before they have a single leaf."""
    b = Build('spider_lily')
    rng = random.Random(4)
    red = srgb(0xE02A34)
    for k in range(7):
        a, r = 2.4 * k, 0.13 * math.sqrt(k)
        x, y, high = math.cos(a) * r * 1.5, math.sin(a) * r, rng.uniform(0.34, 0.52)
        lean = rng.uniform(-0.05, 0.05)
        b.tube('cloth', srgb(0x6A9A48), [(x, y, 0), (x + lean, y, high)], 0.008, steps=3, caps=False)
        spin = rng.uniform(0, 1)

        def ring(out: float, notch: float, z: float) -> list[tuple[float, float, float]]:
            return [(x + lean + math.cos(spin + math.pi * i / 6) * out * (notch if i % 2 else 1), y + math.sin(spin + math.pi * i / 6) * out * (notch if i % 2 else 1), high + z) for i in range(12)]

        # Petals that curl back, closed underneath so that they show from everywhere.
        b.loft('cloth', red, [ring(0.012, 1, -0.012), ring(0.075, 0.42, 0.012), ring(0.105, 0.22, 0.052), ring(0.07, 0.3, 0.05), ring(0.01, 1, 0.012)], caps=False, smooth=False)
        for i in range(6):
            t = spin + math.pi * (i + 0.5) / 3
            c, s = math.cos(t), math.sin(t)
            base, tip = Vector((x + lean, y, high + 0.01)), Vector((x + lean + c * 0.13, y + s * 0.13, high + 0.11))
            b.quad('cloth', srgb(0xFF6A5A), [base + Vector((-s, c, 0)) * 0.005, tip, base - Vector((-s, c, 0)) * 0.005])
            b.quad('cloth', srgb(0xFF6A5A), [base - Vector((-s, c, 0)) * 0.005, tip, base + Vector((-s, c, 0)) * 0.005])
    return b.finish()


def build_pampas() -> bpy.types.Object:
    """A tuft of pampas grass with its silver plumes."""
    b = Build('pampas')
    rng = random.Random(12)
    for k in range(9):
        a, long = 2.4 * k, rng.uniform(0.7, 1.05)
        c, s = math.cos(a), math.sin(a)
        points = [Vector((c * (0.05 + 0.5 * t * t * long), s * (0.05 + 0.5 * t * t * long), long * (1.25 * t - 0.55 * t * t))) for t in (0, 0.35, 0.7, 1.0)]
        side = Vector((-s, c, 0))
        for p, q, w0, w1 in zip(points, points[1:], (0.016, 0.02, 0.013), (0.02, 0.013, 0.001)):
            corners = [p - side * w0, p + side * w0, q + side * w1, q - side * w1]
            tint = srgb(0x9AA452) if k % 3 else srgb(0xC2A860)
            b.quad('cloth', tint, corners)
            b.quad('cloth', tint, corners[::-1])
    for k in range(6):
        a, high = 1.05 * k + 0.4, rng.uniform(1.15, 1.55)
        c, s = math.cos(a), math.sin(a)
        bend = [Vector((c * 0.28 * t ** 2.2, s * 0.28 * t ** 2.2, high * t)) for t in (0, 0.5, 0.78, 0.9, 1.0)]
        b.tube('cloth', srgb(0xB8A468), bend[:3], 0.007, steps=3, caps=False)
        b.tube('cloth', srgb(0xF2E8D6), bend[2:], lambda t: 0.012 + 0.036 * math.sin(math.pi * min(1, t * 0.9 + 0.12)), steps=5)
    return b.finish()


# ------------------------------------------------------------------- small things


def build_bridge_rail() -> bpy.types.Object:
    """Two metres of a red railing, as on an old bridge. Its middle is the origin, and the game stretches it to fit."""
    b = Build('bridge_rail')
    for z, size in ((0.98, 0.12), (0.62, 0.08), (0.3, 0.08)):
        b.box('gloss', VERMILION, (0, 0, z), (2.0, size, size), bevel=0)
    for x in (-0.5, 0.5):
        b.box('gloss', VERMILION, (x, 0, 0.5), (0.09, 0.09, 1.0), bevel=0)
    b.box('plaster', STONE, (0, 0, 0.06), (2.0, 0.26, 0.14), bevel=0)
    return b.finish()


def build_bridge_post() -> bpy.types.Object:
    """The post at the end of that railing, with its bronze bud and a lantern."""
    b = Build('bridge_post')
    b.box('gloss', VERMILION, (0, 0, 0.7), (0.26, 0.26, 1.4), bevel=0.02, segments=1)
    b.lathe('metal', COPPER, [(0.17, 0), (0.17, 0.1), (0.1, 0.14), (0.16, 0.26), (0.13, 0.38), (0, 0.52)], center=(0, 0, 1.4), steps=12)
    b.tube('metal', IRON, [(0, 0, 1.3), (0, -0.4, 1.36)], 0.025, steps=5)
    lantern(b, 0, -0.4, 1.02, 0.18)
    return b.finish()


def build_bridge_name() -> bpy.types.Object:
    """Hangs below the edge where the track goes on. Its upper edge is the origin."""
    b = Build('bridge_name')
    b.box('timber', DARK_WOOD, (0, 0, -0.28), (6.6, 0.1, 0.56), bevel=0.012)
    front(b, 'edge', 0, -0.056, -0.52, 6.4, 0.49)
    for i in range(7):
        lantern(b, -2.7 + i * 0.9, -0.06, -0.78, 0.12, GLOW if i % 2 else srgb(0xF2705A))
    return b.finish()


def build_flag(name: str, sheet: str) -> bpy.types.Object:
    """A tall flag beside the way, held open by an arm."""
    b = Build(name)
    b.tube('metal', PAPER, [(0, 0, 0), (0, 0, 3.6)], 0.025, steps=5)
    b.tube('metal', PAPER, [(0, 0, 3.5), (0, 0.52, 3.5)], 0.016, steps=4)
    b.lathe('plaster', STONE, [(0.2, 0), (0.2, 0.12), (0.05, 0.14)], steps=8)
    picture(b, sheet, (0.012, 0.03, 0.42), (0, 1, 0), (0, 0, 1), 0.48, 3.05)
    picture(b, sheet, (-0.012, 0.51, 0.42), (0, -1, 0), (0, 0, 1), 0.48, 3.05)
    return b.finish()


def build_board(name: str, sheet: str) -> bpy.types.Object:
    b = Build(name)
    for x in (-0.85, 0.85):
        b.box('timber', TIMBER, (x, 0.05, 1.1), (0.1, 0.1, 2.2), bevel=0.01, segments=1)
    b.box('timber', shade(TIMBER, 0.8), (0, 0.01, 1.4), (1.76, 0.06, 1.36), bevel=0.01, segments=1)
    front(b, sheet, 0, -0.03, 0.76, 1.68, 1.26)
    b.quad('corrugated', TILES, [(-1.05, -0.35, 2.2), (1.05, -0.35, 2.2), (1.05, 0.05, 2.45), (-1.05, 0.05, 2.45)])
    b.quad('corrugated', TILES, [(-1.05, 0.05, 2.45), (1.05, 0.05, 2.45), (1.05, 0.45, 2.2), (-1.05, 0.45, 2.2)])
    return b.finish()


FESTIVAL = {
    'school_wing_a': lambda: build_wing('school_wing_a', 3, ('drop_b',), False), 'school_wing_b': lambda: build_wing('school_wing_b', 8, ('drop_d', 'drop_a'), True),
    'school_wing_c': lambda: build_wing('school_wing_c', 14, (), False),
    'school_hall': build_hall, 'school_tower': build_clock_tower, 'school_gym': build_gym, 'drum_tower': build_drum_tower,
    'ad_balloon': build_ad_balloon, 'swan_boat': build_swan_boat,
    'viaduct': build_viaduct, 'train_head': lambda: build_train('train_head', True), 'train_car': lambda: build_train('train_car', False),
    'pagoda': build_pagoda, 'castle': build_castle, 'town_house_a': lambda: build_house('town_house_a', 'curtain_a', DARK_WOOD, 7.0),
    'town_house_b': lambda: build_house('town_house_b', 'curtain_b', TIMBER, 8.5), 'bathhouse': build_bath, 'far_bank': build_street,
    'swan_landing': build_landing, 'town_tree': build_town_tree, 'torii': build_torii, 'float_lantern': build_float_lantern, 'spider_lily': build_lilies, 'pampas': build_pampas,
    'bridge_rail': build_bridge_rail, 'bridge_post': build_bridge_post, 'bridge_name': build_bridge_name,
    'tall_flag_a': lambda: build_flag('tall_flag_a', 'drop_b'), 'tall_flag_b': lambda: build_flag('tall_flag_b', 'drop_c'), 'tall_flag_c': lambda: build_flag('tall_flag_c', 'drop_d'),
    'festival_map': lambda: build_board('festival_map', 'map'), 'festival_program': lambda: build_board('festival_program', 'program'),
}
# These hang, float or reach below the ground.
AFLOAT = {'ad_balloon', 'swan_boat', 'swan_landing', 'torii', 'float_lantern', 'viaduct', 'far_bank', 'bridge_name', 'train_head', 'train_car'}


def main() -> None:
    wanted = [name for name in ARGUMENTS if name in FESTIVAL]
    if 'preview' in ARGUMENTS:
        kit.preview([FESTIVAL[name] for name in wanted or FESTIVAL], PREVIEW)
        return
    kit.reset()
    objects = [build() for build in FESTIVAL.values()]
    for shown in objects:
        for other in objects:
            other.hide_render = other is not shown
        kit.bake_occlusion([shown], distance=1.6, samples=32, floor=shown.name not in AFLOAT)
    kit.export(kit.ASSETS / 'festival.glb', objects)


main()
