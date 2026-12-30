import math
import random
import sys
from pathlib import Path

import bpy
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent))
import gadgets_brooklyn_signs as signs  # noqa: E402
import kit  # noqa: E402
from kit import Build, srgb  # noqa: E402

OUT = kit.ASSETS / 'gadgets_brooklyn.glb'
PREVIEW = Path('/tmp/rr-art/gadgets_brooklyn')
SIGNS = 'gadgets_brooklyn_signs'
ARGUMENTS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []

WHITE = srgb(0xF6F2E8)
ORANGE = srgb(0xF26A1E)
AMBER = srgb(0xFFB238)
GREEN = srgb(0x1E6A4A)
GREEN_DARK = srgb(0x144A36)
STEEL = srgb(0x9298A2)
STEEL_DARK = srgb(0x4A4E58)
IRON = srgb(0x26242C)
PLY = srgb(0xC99C62)
PLY_DARK = srgb(0xA67C4A)
BRICK = srgb(0x96422F)
RED = srgb(0xC8242C)
CREAM = srgb(0xEFE2C4)
BAG = srgb(0x23222C)
CARD = srgb(0xC39A62)
PIGEON = srgb(0x7E90B4)
PIGEON_DARK = srgb(0x4C5878)
PIGEON_LIGHT = srgb(0xB4C0D8)


def picture(b: Build, name: str, corner, right, up, width: float, height: float, tint=(1, 1, 1)) -> None:
    """A flat picture from its lower left corner. It is seen from the side that `right` x `up` points to."""
    u0, v0, u1, v1 = signs.uv(name)
    a, r, u = Vector(corner), Vector(right), Vector(up)
    b.quad(SIGNS, tint, [a, a + r * width, a + r * width + u * height, a + u * height], [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])


def stripes(b: Build, x0: float, x1: float, z: float, height: float, y: float, depth: float, pitch: float = 0.3) -> None:
    """A white board with slanted orange stripes on both faces, like on every building site in the city."""
    b.box('paint', WHITE, ((x0 + x1) / 2, y, z), (x1 - x0, depth, height), bevel=0.012)
    slant, half = height * 0.6, height / 2 - 0.012
    x = x0 - slant
    while x < x1:
        lower, upper = (x, x + pitch / 2), (x + slant, x + slant + pitch / 2)
        left, right = max(x0 + 0.01, lower[0]), min(x1 - 0.01, lower[1])
        top_left, top_right = max(x0 + 0.01, upper[0]), min(x1 - 0.01, upper[1])
        if top_right > top_left and right > left:
            for side in (-1, 1):
                at = y + side * (depth / 2 + 0.002)
                corners = [(left, at, z - half), (right, at, z - half), (top_right, at, z + half), (top_left, at, z + half)]
                b.quad('paint', ORANGE, corners if side < 0 else corners[::-1])
        x += pitch


def beacon(b: Build, x: float, y: float, z: float) -> None:
    b.box('paint', AMBER, (x, y, z + 0.035), (0.11, 0.09, 0.07), bevel=0.015)
    b.lathe('lamp', srgb(0xFF9A2A), [(0.05, 0), (0.062, 0.03), (0.05, 0.075), (0, 0.095)], center=(x, y, z + 0.07), steps=12)


def bulbs(b: Build, points, tint=srgb(0xFFD890), radius: float = 0.035) -> None:
    for x, y, z in points:
        b.lathe('lamp', tint, [(0, -radius), (radius, 0), (0, radius)], center=(x, y, z), steps=6)


def barricade(b: Build, x0: float, x1: float, top: float) -> None:
    """Two striped boards on steel trestles."""
    stripes(b, x0, x1, top - 0.13, 0.26, -0.03, 0.05)
    stripes(b, x0, x1, top - 0.50, 0.22, -0.03, 0.05)
    for x in (x0 + 0.16, x1 - 0.16):
        for side in (-1, 1):
            b.tube('steel', STEEL, [(x, side * 0.36, 0.02), (x, side * 0.03, top - 0.02)], 0.026, steps=6)
        b.tube('steel', STEEL, [(x, -0.27, 0.22), (x, 0.27, 0.22)], 0.018, steps=6)


def drum(b: Build, x: float, y: float, height: float = 0.84) -> None:
    """An orange traffic barrel with white bands."""
    r = 0.25
    b.lathe('rubber', IRON, [(r + 0.09, 0), (r + 0.09, 0.05), (r, 0.07)], center=(x, y, 0), steps=20)
    levels = [0.05, 0.2, 0.32, 0.46, 0.58, height - 0.06]
    for i, (low, high) in enumerate(zip(levels, levels[1:])):
        wide, narrow = r - 0.012 * i, r - 0.012 * (i + 1)
        b.lathe('paint', WHITE if i % 2 else ORANGE, [(wide, low), (narrow, high)], center=(x, y, 0), steps=20, caps=i == 4)
    b.lathe('rubber', IRON, [(0.1, height - 0.06), (0.1, height), (0.05, height + 0.01)], center=(x, y, 0), steps=12)


def build_barrier_a() -> bpy.types.Object:
    b = Build('brooklyn_barrier_a')
    barricade(b, -1.0, 1.0, 0.84)
    beacon(b, -0.8, -0.03, 0.84)
    beacon(b, 0.8, -0.03, 0.84)
    return b.finish()


def trash_bag(b: Build, x: float, y: float, size: float, seed: int, tint=BAG) -> None:
    rng = random.Random(seed)
    lumps = [rng.uniform(0.9, 1.1) for _ in range(12)]
    rings = []
    for r, h in ((0.62, 0), (0.98, 0.14), (1.0, 0.38), (0.8, 0.66), (0.42, 0.86), (0.13, 0.95), (0.24, 1.12)):
        rings.append([(x + math.cos(2 * math.pi * i / 12) * r * size * 0.52 * lumps[i], y + math.sin(2 * math.pi * i / 12) * r * size * 0.46 * lumps[(i + 5) % 12], h * size * 0.72) for i in range(12)])
    b.loft('gloss', tint, rings)
    b.lathe('paint', RED, [(0.055 * size, 0), (0.055 * size, 0.03)], center=(x, y, 0.668 * size), steps=8)


def build_barrier_b() -> bpy.types.Object:
    """What waits at the kerb on collection day."""
    b = Build('brooklyn_barrier_b')
    for i, (x, y, size) in enumerate([(-0.78, 0.02, 0.98), (-0.27, -0.12, 1.08), (0.28, 0.08, 1.02), (0.02, 0.26, 0.9)]):
        trash_bag(b, x, y, size, i + 3, BAG if i % 3 else srgb(0x2E2C44))
    for i in range(5):
        b.box('corrugated', CARD if i % 2 else srgb(0xAE8550), (0.78, 0.0, 0.05 + i * 0.09), (0.54 - i * 0.01, 0.62, 0.08), rotate=(0, 0, 0.05 * (i % 3 - 1)), bevel=0.01)
    b.box('cloth', srgb(0xE8DCC0), (0.78, 0, 0.26), (0.03, 0.66, 0.5), bevel=0.004)
    b.box('metal', srgb(0x7E8A94), (0.78, -0.02, 0.62), (0.44, 0.34, 0.24), bevel=0.03)
    b.box('gloss', srgb(0x12161E), (0.75, -0.195, 0.62), (0.28, 0.012, 0.17), bevel=0.01)
    b.tube('steel', STEEL, [(0.78, 0, 0.74), (0.66, 0.02, 0.98)], 0.007, steps=5)
    b.tube('steel', STEEL, [(0.80, 0, 0.74), (0.93, 0.02, 0.95)], 0.007, steps=5)
    return b.finish()


def build_barrier_wide() -> bpy.types.Object:
    b = Build('brooklyn_barrier_wide')
    for x0, x1 in ((-2.42, -0.06), (0.06, 2.42)):
        barricade(b, x0, x1, 0.85)
        for x in (x0 + 0.2, (x0 + x1) / 2, x1 - 0.2):
            beacon(b, x, -0.03, 0.85)
    for x in (-3.02, 3.02):
        drum(b, x, 0)
    return b.finish()


def frame(b: Build, half: float, top: float) -> None:
    """The posts of a gate: green steel with a collar and a foot."""
    for x in (-half, half):
        b.tube('paint', GREEN, [(x, 0, 0), (x, 0, top)], 0.055, steps=10)
        b.lathe('paint', GREEN_DARK, [(0.13, 0), (0.13, 0.04), (0.075, 0.12)], center=(x, 0, 0), steps=12)
        b.lathe('paint', GREEN_DARK, [(0.08, 0), (0.08, 0.05), (0, 0.11)], center=(x, 0, top), steps=12)


def build_gate_a() -> bpy.types.Object:
    b = Build('brooklyn_gate_a')
    frame(b, 1.02, 2.56)
    b.box('metal', STEEL_DARK, (0, 0, 1.95), (1.96, 0.09, 1.12), bevel=0.02)
    picture(b, 'gate_a', (-0.94, -0.052, 1.50), (1, 0, 0), (0, 0, 1), 1.88, 0.98)
    stripes(b, -0.98, 0.98, 1.43, 0.12, -0.03, 0.1, 0.24)
    beacon(b, -0.8, 0, 2.51)
    beacon(b, 0.8, 0, 2.51)
    return b.finish()


def build_gate_wide() -> bpy.types.Object:
    """The sign of a subway platform, hung low over all three lanes."""
    b = Build('brooklyn_gate_wide')
    frame(b, 3.4, 2.6)
    b.box('paint', GREEN, (0, 0, 2.48), (6.8, 0.16, 0.12), bevel=0.02)
    for x in (-2.3, 0, 2.3):
        b.box('steel', STEEL_DARK, (x, 0, 2.4), (0.05, 0.05, 0.14), bevel=0.005)
    b.box('metal', IRON, (0, 0, 1.92), (6.5, 0.14, 0.9), bevel=0.02)
    picture(b, 'gate_wide', (-1.7, -0.073, 1.5), (1, 0, 0), (0, 0, 1), 3.4, 0.85)
    for side in (-1, 1):
        stripes(b, *sorted((side * 1.78, side * 3.18)), 1.92, 0.8, -0.075, 0.02, 0.5)
    bulbs(b, [(-3.1 + i * 0.62, -0.09, 1.44) for i in range(11)])
    return b.finish()


def build_wall_a() -> bpy.types.Object:
    """The back of a delivery truck with its roll-up door."""
    b = Build('brooklyn_wall_a')
    b.box('paint', srgb(0xE6E0D2), (0, 0.05, 2.22), (2.2, 1.1, 3.0), bevel=0.05, dense=0.9)
    b.box('paint', srgb(0x2B66B0), (0, 0.05, 3.66), (2.22, 1.12, 0.16), bevel=0.03)
    picture(b, 'truck', (-0.96, -0.506, 0.82), (1, 0, 0), (0, 0, 1), 1.92, 2.7)
    for x in (-1.02, 1.02):
        b.box('metal', srgb(0xB8BCC4), (x, -0.5, 2.18), (0.09, 0.05, 2.8), bevel=0.01)
        b.box('gloss', srgb(0xD8262C), (x, -0.53, 0.98), (0.12, 0.05, 0.3), bevel=0.02)
        b.lathe('lamp', srgb(0xFF5A3A), [(0.05, -0.03), (0.05, 0.03)], center=(x, -0.52, 3.5), steps=10, axis='Y')
    b.box('steel', STEEL_DARK, (0, -0.44, 0.62), (2.2, 0.3, 0.12), bevel=0.02)
    stripes(b, -1.05, 1.05, 0.46, 0.18, -0.52, 0.05)
    for x in (-0.72, 0.72):
        b.lathe('rubber', IRON, [(0.2, -0.2), (0.38, -0.17), (0.38, 0.17), (0.2, 0.2)], center=(x, 0.1, 0.38), steps=22, axis='X')
        b.lathe('steel', STEEL, [(0.0, -0.206), (0.19, -0.205)], center=(x, 0.1, 0.38), steps=14, axis='X', caps=False)
    b.box('rubber', IRON, (0, 0.2, 0.62), (1.9, 0.7, 0.18), bevel=0.02)
    return b.finish()


def build_wall_b() -> bpy.types.Object:
    """Plywood around a building site, with a painted pigeon on it."""
    b = Build('brooklyn_wall_b')
    b.box('timber', PLY, (0, 0.0, 1.88), (2.16, 0.1, 3.68), bevel=0.01)
    picture(b, 'hoarding', (-1.04, -0.053, 0.16), (1, 0, 0), (0, 0, 1), 2.08, 3.47)
    for z in (0.05, 3.72):
        b.box('paint', GREEN, (0, -0.02, z), (2.2, 0.2, 0.12), bevel=0.015)
    for x in (-1.06, 1.06):
        b.box('paint', GREEN, (x, -0.02, 1.88), (0.09, 0.18, 3.7), bevel=0.012)
    for x in (-0.8, 0.8):
        b.tube('steel', STEEL, [(x, 0.08, 3.3), (x, 0.56, 0.03)], 0.03, steps=6)
        b.box('plaster', srgb(0xA8A298), (x, 0.42, 0.12), (0.4, 0.3, 0.24), bevel=0.03)
        beacon(b, x, 0, 3.76)
    return b.finish()


def pizza_box(b: Build, center, size: float, turn: float, height: float = 0.115) -> None:
    b.box('corrugated', srgb(0xE2D3B2), center, (size, size, height), rotate=(0, 0, turn), bevel=0.008, segments=1)
    c, s, half = math.cos(turn), math.sin(turn), size / 2 + 0.002
    right, back = Vector((c, s, 0)), Vector((-s, c, 0))
    at = Vector(center)
    for out, across in ((-back, right), (right, back), (back, -right), (-right, -back)):
        picture(b, 'pizza_side', at + out * half - across * size / 2 - Vector((0, 0, height / 2)), across, (0, 0, 1), size, height)
    picture(b, 'pizza_top', at - right * size / 2 - back * size / 2 + Vector((0, 0, height / 2 + 0.002)), right, back, size, size)


def build_stack() -> bpy.types.Object:
    """A delivery of pizza, as high as she can break through."""
    b = Build('brooklyn_stack')
    rng = random.Random(5)
    for column, (x, count) in enumerate([(-0.67, 8), (0.0, 10), (0.67, 7)]):
        for i in range(count):
            pizza_box(b, (x + rng.uniform(-0.03, 0.03), rng.uniform(-0.05, 0.05), 0.058 + i * 0.117), 0.62, rng.uniform(-0.1, 0.1))
    return b.finish()


def build_piece(name: str, size: float, height: float, turn: float) -> bpy.types.Object:
    b = Build(name)
    pizza_box(b, (0, 0, 0), size, turn, height)
    return b.finish()


def build_crawl() -> bpy.types.Object:
    """One module of a sidewalk shed that is too low: green boards on scaffold tubes, with lamps below."""
    b = Build('brooklyn_crawl')
    length = 1.5
    # The roof is open in the middle, so that she stays in sight below it.
    for side in (-1, 1):
        b.box('timber', PLY_DARK, (side * 2.42, 0, 1.62), (2.0, length - 0.03, 0.05), bevel=0.006)
        b.box('paint', GREEN, (side * 3.4, 0, 1.93), (0.06, length - 0.02, 0.62), bevel=0.01)
        for y in (-0.5, 0.5):
            b.tube('steel', STEEL, [(side * 3.32, y, 0), (side * 3.32, y, 1.6)], 0.035, steps=8)
            b.lathe('steel', STEEL_DARK, [(0.1, 0), (0.1, 0.015), (0.045, 0.03)], center=(side * 3.32, y, 0), steps=8)
        b.tube('steel', STEEL, [(side * 3.32, -0.5, 0.3), (side * 3.32, 0.5, 1.45)], 0.02, steps=6)
        b.tube('steel', STEEL, [(side * 3.32, 0.5, 0.3), (side * 3.32, -0.5, 1.45)], 0.02, steps=6)
        b.tube('neon', srgb(0xC9A468), [(side * 1.45, -length / 2, 1.56), (side * 1.45, length / 2, 1.56)], 0.026, steps=6, caps=False)
    for y in (-0.5, 0.5):
        b.tube('steel', STEEL, [(-3.32, y, 1.56), (3.32, y, 1.56)], 0.035, steps=8)
        bulbs(b, [(x, y, 1.49) for x in (-2.6, -0.9, 0.9, 2.6)], radius=0.045)
    return b.finish()


def build_crawl_front() -> bpy.types.Object:
    b = Build('brooklyn_crawl_front')
    b.box('paint', GREEN, (0, 0, 2.0), (6.9, 0.12, 1.1), bevel=0.02)
    for z in (1.47, 2.53):
        b.box('paint', GREEN_DARK, (0, -0.03, z), (6.9, 0.16, 0.08), bevel=0.012)
    for x in (-2.4, 2.4):
        b.box('paint', GREEN_DARK, (x, -0.07, 2.0), (0.06, 0.03, 0.98), bevel=0.008)
    picture(b, 'crawl', (-0.86, -0.075, 1.51), (1, 0, 0), (0, 0, 1), 1.72, 0.98)
    for x in (-3.32, 3.32):
        b.tube('steel', STEEL, [(x, 0, 0), (x, 0, 1.5)], 0.045, steps=8)
    stripes(b, -3.4, 3.4, 1.42, 0.12, -0.02, 0.12, 0.3)
    for x in (-1.6, 1.6, -3.1, 3.1):
        beacon(b, x, 0, 2.57)
    return b.finish()


def build_pad_rim() -> bpy.types.Object:
    """A manhole that somebody fitted with springs."""
    b = Build('brooklyn_pad_rim')
    b.lathe('metal', STEEL_DARK, [(0.98, 0), (0.98, 0.05), (0.92, 0.11), (0.82, 0.12), (0.79, 0.05)], steps=40, caps=False)
    for i in range(20):
        a = 2 * math.pi * i / 20
        if i % 2:
            b.box('paint', ORANGE, (math.cos(a) * 0.9, math.sin(a) * 0.9, 0.114), (0.15, 0.2, 0.02), rotate=(0, 0, a), bevel=0.004, segments=1)
        else:
            b.lathe('chrome', STEEL, [(0.03, 0), (0.03, 0.012), (0, 0.02)], center=(math.cos(a) * 0.9, math.sin(a) * 0.9, 0.12), steps=6)
    return b.finish()


def build_pad_skin() -> bpy.types.Object:
    b = Build('brooklyn_pad_skin')
    u0, v0, u1, v1 = signs.uv('pad')
    ring = [(math.cos(2 * math.pi * i / 36), math.sin(2 * math.pi * i / 36)) for i in range(36)]
    b.quad(SIGNS, (1, 1, 1), [(x * 0.79, y * 0.79, 0.1) for x, y in ring], [(u0 + (0.5 + x * 0.49) * (u1 - u0), v0 + (0.5 + y * 0.49) * (v1 - v0)) for x, y in ring])
    return b.finish()


BOARD = {'length': 3.5, 'lean': 0.75, 'height': 3.3}


def build_board() -> bpy.types.Object:
    """One module of the brick wall that she rides: it leans away from the track and carries a mural."""
    b = Build('brooklyn_board')
    half, lean, height = BOARD['length'] / 2, BOARD['lean'], BOARD['height']
    slant = math.hypot(lean, height)
    u0, v0, u1, v1 = signs.uv('wall_graffiti')
    # Seen from the track, which is on its left, the module further ahead is on the left side of the picture.
    b.quad(SIGNS, (1, 1, 1), [(0, half, 0), (0, -half, 0), (lean, -half, height), (lean, half, height)], [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
    angle = math.atan2(lean, height)
    middle = Vector((lean / 2 + 0.17 * math.cos(angle), 0, height / 2 - 0.17 * math.sin(angle)))
    b.box('plaster', BRICK, middle, (0.32, BOARD['length'], slant), rotate=(0, angle, 0), bevel=0)
    b.box('plaster', CREAM, (lean + 0.13, 0, height + 0.05), (0.46, BOARD['length'], 0.13), bevel=0.02)
    b.box('plaster', srgb(0x7A7268), (0.14, 0, -0.18), (0.4, BOARD['length'], 0.36), bevel=0)
    b.tube('neon', srgb(0x20B8C8), [(lean - 0.09, -half, height - 0.05), (lean - 0.09, half, height - 0.05)], 0.02, steps=6, caps=False)
    for y in (-half * 0.62, half * 0.62):
        b.box('paint', GREEN, (1.36, y, 0.9), (0.1, 0.14, 2.9), rotate=(0, -0.42, 0), bevel=0.015)
        b.box('paint', GREEN_DARK, (1.94, y, -0.42), (0.3, 0.24, 0.1), bevel=0.02)
    return b.finish()


def build_board_end() -> bpy.types.Object:
    b = Build('brooklyn_board_end')
    lean, height = BOARD['lean'], BOARD['height']
    angle = math.atan2(lean, height)
    b.box('plaster', CREAM, (lean / 2 + 0.16, 0, height / 2), (0.46, 0.34, math.hypot(lean, height) + 0.1), rotate=(0, angle, 0), bevel=0.03)
    b.lathe('paint', GREEN, [(0.12, 0), (0.12, 0.05), (0.06, 0.1), (0.06, 0.16)], center=(lean + 0.16, 0, height + 0.1), steps=14)
    b.lathe('lamp', srgb(0xFFE2A0), [(0.06, 0), (0.17, 0.08), (0.2, 0.2), (0.17, 0.32), (0.07, 0.39), (0, 0.4)], center=(lean + 0.16, 0, height + 0.25), steps=16)
    return b.finish()


def build_mover() -> bpy.types.Object:
    """A pigeon the size of a dog. It walks where it likes."""
    b = Build('brooklyn_mover')

    def egg(finish, tint, stations, steps=18):
        """Rings across the body, from tail to beak: (y, z of the middle, half width, half height)."""
        rings = [[(math.cos(2 * math.pi * i / steps) * w, y, z + math.sin(2 * math.pi * i / steps) * h) for i in range(steps)] for y, z, w, h in stations]
        b.loft(finish, tint, rings)

    egg('hide', PIGEON, [(0.36, 0.52, 0.05, 0.04), (0.28, 0.50, 0.24, 0.14), (0.10, 0.47, 0.38, 0.23), (-0.12, 0.46, 0.43, 0.27), (-0.32, 0.49, 0.38, 0.27), (-0.46, 0.55, 0.26, 0.22), (-0.55, 0.61, 0.08, 0.08)])
    # The neck glows in two colours.
    for tint, low, high in ((srgb(0x9A4AA8), 0, 1), (srgb(0x27A890), 1, 2)):
        rows = [(-0.40, 0.62, 0.235), (-0.47, 0.76, 0.205), (-0.52, 0.88, 0.175)]
        b.loft('scales', tint, [[(math.cos(2 * math.pi * i / 16) * r, y + math.sin(2 * math.pi * i / 16) * r * 0.9, z + math.sin(2 * math.pi * i / 16) * 0.05) for i in range(16)] for y, z, r in rows[low:high + 1]], caps=False)
    b.lathe('hide', PIGEON_DARK, [(0.0, -0.19), (0.12, -0.14), (0.185, -0.03), (0.18, 0.07), (0.11, 0.16), (0, 0.185)], center=(0, -0.55, 0.96), steps=18)
    b.loft('paint', srgb(0x3A3540), [[(math.cos(a) * r, y, z + math.sin(a) * r * 0.7) for a in (2 * math.pi * i / 8 for i in range(8))] for y, z, r in ((-0.70, 0.95, 0.055), (-0.82, 0.925, 0.035), (-0.88, 0.89, 0.008))])
    b.lathe('paint', WHITE, [(0, -0.03), (0.045, -0.01), (0.045, 0.02), (0, 0.035)], center=(0, -0.71, 1.0), steps=10)
    for side in (-1, 1):
        b.lathe('gloss', srgb(0xFF7A1E), [(0.058, 0), (0.05, 0.03 * side), (0, 0.045 * side)][::side], center=(side * 0.158, -0.61, 1.0), steps=14, axis='X')
        b.lathe('gloss', srgb(0x120E16), [(0.028, 0), (0.022, 0.014 * side), (0, 0.02 * side)][::side], center=(side * 0.196, -0.615, 1.0), steps=10, axis='X')
        for shift, tint, scale in ((0, PIGEON_LIGHT, 1.0), (0.05, PIGEON_DARK, 0.78)):
            outline = [(-0.34, 0.60), (-0.12, 0.70), (0.16, 0.66), (0.44, 0.56), (0.62, 0.47), (0.30, 0.40), (0.0, 0.32), (-0.22, 0.36), (-0.36, 0.46)]
            points = [(side * (0.405 + shift * 0.3 - 0.10 * abs(y) ** 1.5 + (0.008 if shift else 0)), y * scale + (0.12 if shift else 0), 0.52 + (z - 0.52) * scale) for y, z in outline]
            back = [(x - side * 0.05, y, z) for x, y, z in points]
            order = points if side < 0 else points[::-1]
            b.quad('hide', tint, order)
            for i in range(len(points)):
                k = (i + 1) % len(points)
                quad = [points[i], points[k], back[k], back[i]]
                b.quad('hide', tint, quad if side > 0 else quad[::-1])
        for k in range(2):
            b.box('hide', srgb(0x343C58), (side * 0.402, 0.20 + k * 0.15, 0.52), (0.03, 0.06, 0.25 - k * 0.05), rotate=(0.35, 0, 0), bevel=0.01)
    for i in range(5):
        a = (i - 2) * 0.13
        b.box('hide', PIGEON_DARK if i % 2 else PIGEON, (math.sin(a) * 0.3, 0.32 + math.cos(a) * 0.28, 0.505 + (i % 2) * 0.012), (0.12, 0.52, 0.024), rotate=(0.12, 0, -a), bevel=0.01)
    # A slice to go.
    b.quad('paint', srgb(0xF6C44A), [(-0.13, -0.86, 0.86), (0.13, -0.86, 0.86), (0.0, -0.90, 0.60)][::-1])
    b.quad('paint', srgb(0xF6C44A), [(-0.13, -0.84, 0.86), (0.13, -0.84, 0.86), (0.0, -0.88, 0.60)])
    b.box('paint', srgb(0xB4702C), (0, -0.85, 0.875), (0.3, 0.06, 0.05), bevel=0.02)
    for x, z in ((-0.05, 0.80), (0.05, 0.77), (0.0, 0.70)):
        b.lathe('paint', RED, [(0, -0.012), (0.026, -0.008)], center=(x, -0.872 - (0.86 - z) * 0.15, z), steps=8, axis='Y')
    body = b.finish(sharp=60)
    for side, x in (('left', -0.17), ('right', 0.17)):
        leg = Build(f'brooklyn_mover_{side}')
        leg.tube('paint', srgb(0xE8564A), [(0, 0, 0.02), (0, 0.02, -0.14), (0, 0, -0.245)], 0.03, steps=8)
        for toe in (-0.5, 0, 0.5, math.pi):
            leg.tube('paint', srgb(0xE8564A), [(0, 0, -0.245), (math.sin(toe) * 0.16, -math.cos(toe) * 0.16, -0.258)], 0.022, steps=6)
        limb = leg.finish(parent=body)
        limb.location = (x, -0.04, 0.28)
    return body


def build_arch() -> bpy.types.Object:
    """The start: an elevated railway station across the track, with the name of the place."""
    b = Build('brooklyn_arch')
    for side in (-1, 1):
        x = side * 5.35
        b.box('plaster', srgb(0x8E887E), (x, 0, -0.32), (0.9, 0.9, 0.5), bevel=0.04)
        for dx in (-0.2, 0.2):
            b.box('paint', GREEN, (x + dx, 0, 3.1), (0.09, 0.5, 6.4), bevel=0.012)
        b.box('paint', GREEN_DARK, (x, 0, 3.1), (0.36, 0.08, 6.4), bevel=0.01)
        for i in range(9):
            for dx in (-0.26, 0.26):
                b.lathe('paint', GREEN, [(0.03, 0), (0.024, 0.016 * (1 if dx > 0 else -1)), (0, 0.024 * (1 if dx > 0 else -1))][::1 if dx > 0 else -1], center=(x + dx * 0.95, -0.17, 0.4 + i * 0.68), steps=6, axis='X')
        # A curved bracket from the column to the girder.
        b.tube('paint', GREEN, [(x - side * (0.25 + 1.5 * math.sin(a)), 0, 4.65 + 1.55 * (1 - math.cos(a))) for a in (math.pi / 2 * i / 7 for i in range(8))], 0.07, steps=8)
        b.lathe('lamp', srgb(0xFFE2A0), [(0.05, 0), (0.17, 0.08), (0.2, 0.2), (0.17, 0.32), (0, 0.4)], center=(x, -0.55, 3.3), steps=16)
        b.tube('paint', GREEN_DARK, [(x, -0.24, 3.0), (x, -0.55, 3.0), (x, -0.55, 3.3)], 0.03, steps=6)
    for z in (6.32, 7.3):
        b.box('paint', GREEN, (0, 0, z), (11.6, 0.6, 0.12), bevel=0.012)
    b.box('paint', GREEN_DARK, (0, 0.0, 6.8), (11.5, 0.08, 0.9), bevel=0.01)
    for i in range(13):
        b.box('paint', GREEN, (-5.4 + i * 0.9, 0, 6.8), (0.06, 0.4, 0.9), bevel=0.008, segments=1)
    for i in range(24):
        b.box('timber', srgb(0x5E4634), (-5.6 + i * 0.487, 0.62, 7.42), (0.22, 1.7, 0.13), bevel=0.01, segments=1)
    for y in (0.05, 1.2):
        b.box('steel', STEEL, (0, y, 7.54), (11.6, 0.07, 0.12), bevel=0.01)
    picture(b, 'start', (-2.75, -0.42, 6.34), (1, 0, 0), (0, 0, 1), 5.5, 1.72)
    b.box('paint', RED, (0, -0.33, 7.2), (5.6, 0.14, 1.82), bevel=0.03)
    rim = [(-2.8 + i * 0.35, -0.44, z) for z in (6.3, 8.1) for i in range(17)] + [(x, -0.44, 6.3 + i * 0.36) for x in (-2.8, 2.8) for i in range(1, 5)]
    bulbs(b, rim, radius=0.055)
    return b.finish()


BUILDERS = {
    'barrier_a': build_barrier_a, 'barrier_b': build_barrier_b, 'barrier_wide': build_barrier_wide,
    'gate_a': build_gate_a, 'gate_wide': build_gate_wide, 'wall_a': build_wall_a, 'wall_b': build_wall_b, 'stack': build_stack,
    'piece_a': lambda: build_piece('brooklyn_stack_piece_a', 0.46, 0.09, 0), 'piece_b': lambda: build_piece('brooklyn_stack_piece_b', 0.38, 0.08, 0.3),
    'piece_c': lambda: build_piece('brooklyn_stack_piece_c', 0.3, 0.07, -0.2),
    'crawl': build_crawl, 'crawl_front': build_crawl_front, 'pad_rim': build_pad_rim, 'pad_skin': build_pad_skin,
    'board': build_board, 'board_end': build_board_end, 'mover': build_mover, 'arch': build_arch,
}


def preview(objects) -> None:
    PREVIEW.mkdir(parents=True, exist_ok=True)
    kit.studio()
    for shown in objects:
        for other in objects:
            for item in (other, *other.children_recursive):
                item.hide_render = other is not shown
        size = max(shown.dimensions)
        side = shown.name.startswith('brooklyn_board')
        kit.render(str(PREVIEW / f'{shown.name}.png'), (0, 0, shown.dimensions.z * (0.5 if side else 0.45)), 2.0 + size * 1.45, azimuth=-62 if side else -28, elevation=12, lens=40, size=(560, 420), samples=16)


def main() -> None:
    kit.reset()
    wanted = [name for name in ARGUMENTS if name in BUILDERS] or list(BUILDERS)
    objects = [BUILDERS[name]() for name in wanted]
    print('TRIS', kit.triangles(objects), file=sys.stderr)
    if 'preview' in ARGUMENTS:
        preview(objects)
        return
    for shown in objects:
        for other in objects:
            for item in (other, *other.children_recursive):
                item.hide_render = other is not shown
        kit.bake_occlusion([shown, *shown.children_recursive])
    kit.export(OUT, objects)


main()
