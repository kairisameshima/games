import math
import random
import sys
from pathlib import Path

import bpy
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent))
import brooklyn_signs as signs  # noqa: E402
import kit  # noqa: E402
from kit import Build, srgb  # noqa: E402

PREVIEW = Path('/tmp/rr-art/brooklyn')
SIGNS = 'brooklyn_signs'
ARGUMENTS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []

# All fronts are as wide as a lot or two lots, so that a row of them has no gaps.
LOT = 7.0

CREAM = srgb(0xEFDFC0)
LIME = srgb(0xD8C8A8)
BROWN = srgb(0x8A5240)
BRICK = srgb(0xA4513C)
BRICK_DARK = srgb(0x7E3C32)
BRICK_PALE = srgb(0xC98A62)
GREEN = srgb(0x1E6A4A)
GREEN_DARK = srgb(0x144A36)
IRON = srgb(0x26242C)
STEEL = srgb(0x9298A2)
RED = srgb(0xC8242C)
GOLD = srgb(0xE8B040)
WHITE = srgb(0xF4F0E6)
PLY = srgb(0xC99C62)
ASPHALT = srgb(0x3C3A44)
PANE = srgb(0x9FC0D6)
BULB = srgb(0xFFD890)
GLOBE = srgb(0xFFE2A0)
STONE = srgb(0xB4A088)


def shade(color, factor: float):
    return tuple(c * factor for c in color)


def picture(b: Build, name: str, corner, right, up, width: float, height: float) -> None:
    """A flat picture from its lower left corner. It is seen from the side that `right` x `up` points to."""
    u0, v0, u1, v1 = signs.uv(name)
    a, r, u = Vector(corner), Vector(right), Vector(up)
    b.quad(SIGNS, (1, 1, 1), [a, a + r * width, a + r * width + u * height, a + u * height], [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])


def front(b: Build, name: str, x: float, y: float, z: float, width: float, height: float) -> None:
    """A picture that faces the street, by the middle of its lower edge."""
    picture(b, name, (x - width / 2, y, z), (1, 0, 0), (0, 0, 1), width, height)


def bulbs(b: Build, points, tint=BULB, radius: float = 0.05) -> None:
    for x, y, z in points:
        b.lathe('lamp', tint, [(0, -radius), (radius, 0), (0, radius)], center=(x, y, z), steps=6)


def block(b: Build, finish: str, tint, x0: float, x1: float, y0: float, y1: float, z0: float, z1: float, dense: float = 0.0) -> None:
    b.box(finish, tint, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), bevel=0, dense=dense)


def window(b: Build, x: float, z: float, width: float, height: float, frame, y: float = 0.0, sill=None, lintel=None, bars: int = 1) -> None:
    """A sash window on a front. `z` is its lower edge."""
    b.quad('window', PANE, [(x - width / 2, y - 0.012, z), (x + width / 2, y - 0.012, z), (x + width / 2, y - 0.012, z + height), (x - width / 2, y - 0.012, z + height)])
    for side in (-1, 1):
        b.box('paint', frame, (x + side * width / 2, y - 0.03, z + height / 2), (0.08, 0.09, height), bevel=0)
    b.box('paint', frame, (x, y - 0.035, z + height / 2), (width, 0.08, 0.06), bevel=0)
    for i in range(1, bars):
        b.box('paint', frame, (x - width / 2 + width * i / bars, y - 0.03, z + height / 2), (0.05, 0.07, height), bevel=0)
    b.box('plaster', sill or frame, (x, y - 0.08, z - 0.05), (width + 0.28, 0.2, 0.11), bevel=0.015, segments=1)
    b.box('plaster', lintel or sill or frame, (x, y - 0.06, z + height + 0.1), (width + 0.24, 0.15, 0.22), bevel=0.015, segments=1)


def party_walls(b: Build, half: float, deep: float, height: float, frame, painted: str | None, y0: float = 0.12) -> None:
    """The sides of a house. They show where a street crosses, or where the neighbour is lower: an old advert, small windows and a rain pipe."""
    for side in (-1, 1):
        x = side * (half + 0.012)

        def pane(y: float, z: float, wide: float, tall: float) -> None:
            corners = [(x, y - side * wide / 2, z), (x, y + side * wide / 2, z), (x, y + side * wide / 2, z + tall), (x, y - side * wide / 2, z + tall)]
            b.quad('window', PANE, corners)
            b.box('plaster', frame, (x, y, z - 0.07), (0.16, wide + 0.24, 0.13), bevel=0)
            b.box('plaster', frame, (x, y, z + tall + 0.08), (0.12, wide + 0.2, 0.18), bevel=0)
            b.box('paint', frame, (x, y, z + tall / 2), (0.05, wide, 0.05), bevel=0)

        size = min(height * 0.5, deep * 0.62)
        if painted:
            u0, v0, u1, v1 = signs.uv(painted)
            wide = size * (u1 - u0) / (v1 - v0)
            picture(b, painted, (x, y0 + 0.6 if side > 0 else y0 + 0.6 + wide, height - size - 1.3), (0, side, 0), (0, 0, 1), wide, size)
            for z in (height - size - 3.0,):
                for y in (y0 + 1.7, y0 + 4.2):
                    pane(y, z, 0.75, 1.1)
        rows = max(1, int((height - 4.4) / 3.05))
        for row in range(rows):
            pane(y0 + deep - 1.3, 4.6 + row * 3.05, 0.8, 1.3)
            if not painted:
                pane(y0 + deep - 3.9, 4.6 + row * 3.05, 0.8, 1.3)
                pane(y0 + 1.6, 4.6 + row * 3.05, 0.8, 1.3)
        b.box('metal', IRON, (side * (half + 0.05), y0 + 0.25, height / 2), (0.1, 0.1, height), bevel=0)
        b.box('plaster', frame, (side * half, y0 + deep / 2, height + 0.08), (0.34, deep, 0.2), bevel=0)


def cornice(b: Build, tint, x0: float, x1: float, z: float, height: float = 0.55, out: float = 0.42, brackets: int = 7) -> None:
    middle, width = (x0 + x1) / 2, x1 - x0
    b.box('plaster', tint, (middle, -out * 0.35, z + height * 0.2), (width, out * 0.7, height * 0.4), bevel=0.02, segments=1)
    b.box('plaster', tint, (middle, -out * 0.5, z + height * 0.82), (width, out, height * 0.36), bevel=0.04)
    for i in range(brackets):
        b.box('plaster', shade(tint, 0.86), (x0 + width * (i + 0.5) / brackets, -out * 0.38, z + height * 0.45), (0.13, out * 0.72, height * 0.62), bevel=0.02, segments=1)


def fire_escape(b: Build, x: float, width: float, floors) -> None:
    """Black iron balconies with ladders between them."""
    deep = 0.95
    for i, z in enumerate(floors):
        for k in range(5):
            b.box('metal', IRON, (x, -0.06 - deep * (k + 0.5) / 5, z), (width, 0.07, 0.03), bevel=0)
        for rail in (0.45, 0.9):
            b.tube('metal', IRON, [(x - width / 2, -0.02, z + rail), (x - width / 2, -deep, z + rail), (x + width / 2, -deep, z + rail), (x + width / 2, -0.02, z + rail)], 0.018, steps=4)
        for k in range(8):
            at = x - width / 2 + width * k / 7
            b.box('metal', IRON, (at, -deep, z + 0.45), (0.024, 0.024, 0.9), bevel=0)
        for side in (-1, 1):
            b.tube('metal', IRON, [(x + side * width * 0.42, 0, z - 0.6), (x + side * width * 0.42, -deep * 0.9, z)], 0.022, steps=4)
        if i + 1 < len(floors):
            rise, way = floors[i + 1] - z, 1 if i % 2 else -1
            low, high = Vector((x - way * width * 0.36, -0.55, z)), Vector((x + way * width * 0.3, -0.55, z + rise))
            for dy in (-0.2, 0.2):
                b.tube('metal', IRON, [low + Vector((0, dy, 0)), high + Vector((0, dy, 0))], 0.024, steps=4)
            for k in range(1, 9):
                b.box('metal', IRON, low.lerp(high, k / 9), (0.18, 0.4, 0.02), bevel=0)


def water_tower(b: Build, x: float, y: float, z: float, size: float = 1.0) -> None:
    for dx in (-1, 1):
        for dy in (-1, 1):
            b.tube('steel', IRON, [(x + dx * 0.95 * size, y + dy * 0.95 * size, z), (x + dx * 0.8 * size, y + dy * 0.8 * size, z + 1.9 * size)], 0.07 * size, steps=5)
        b.tube('steel', IRON, [(x + dx * 0.95 * size, y - 0.95 * size, z + 0.2), (x - dx * 0.82 * size, y - 0.82 * size, z + 1.8 * size)], 0.03 * size, steps=4)
    b.lathe('timber', srgb(0x8A5C40), [(1.15 * size, 0), (1.2 * size, 1.2 * size), (1.12 * size, 2.3 * size)], center=(x, y, z + 1.9 * size), steps=18)
    for h in (0.25, 0.8, 1.4, 2.0):
        b.lathe('steel', IRON, [(1.225 * size, h * size), (1.225 * size, (h + 0.05) * size)], center=(x, y, z + 1.9 * size), steps=18, caps=False)
    b.lathe('metal', srgb(0x6A5C58), [(1.32 * size, 0), (0.06, 0.95 * size), (0, 1.0 * size)], center=(x, y, z + 4.2 * size), steps=18)


def awning(b: Build, tints, x0: float, x1: float, z: float, out: float = 1.25, drop: float = 0.62) -> None:
    count = max(4, round((x1 - x0) / 0.42))
    for i in range(count):
        a, c = x0 + (x1 - x0) * i / count, x0 + (x1 - x0) * (i + 1) / count
        tint = tints[i % len(tints)]
        b.quad('cloth', tint, [(a, -out, z - drop), (c, -out, z - drop), (c, -0.03, z), (a, -0.03, z)])
        b.quad('cloth', tint, [(a, -0.03, z - 0.02), (c, -0.03, z - 0.02), (c, -out, z - drop - 0.02), (a, -out, z - drop - 0.02)])
        b.quad('cloth', tint, [(a, -out - 0.005, z - drop - 0.22), (c, -out - 0.005, z - drop - 0.22), (c, -out, z - drop), (a, -out, z - drop)])
    for x, order in ((x0, 1), (x1, -1)):
        side = [(x, -0.03, z), (x, -out, z - drop), (x, -out, z - drop - 0.22), (x, -0.03, z - drop - 0.22)]
        b.quad('cloth', tints[0], side[::order])


def door(b: Build, x: float, z: float, width: float, height: float, tint, y: float = 0.0) -> None:
    b.box('paint', tint, (x, y - 0.02, z + height / 2), (width, 0.07, height), bevel=0.01, segments=1)
    b.quad('window', PANE, [(x - width * 0.32, y - 0.06, z + height * 0.42), (x + width * 0.32, y - 0.06, z + height * 0.42), (x + width * 0.32, y - 0.06, z + height * 0.9), (x - width * 0.32, y - 0.06, z + height * 0.9)])
    b.lathe('chrome', GOLD, [(0.035, -0.03), (0.035, 0.03)], center=(x + width * 0.36, y - 0.09, z + height * 0.42), steps=6, axis='Y')


def build_brownstone(name: str, wall, trim, bay: bool) -> bpy.types.Object:
    """A row house with its stoop."""
    b = Build(name)
    half, height, floor = LOT / 2, 12.2, 2.0
    block(b, 'plaster', wall, -half, half, 0, 9, 0, height, dense=2.0)
    b.box('plaster', shade(wall, 0.82), (0, -0.04, 0.95), (LOT, 0.1, 1.9), bevel=0.01, segments=1)
    b.box('plaster', trim, (0, -0.07, floor), (LOT, 0.16, 0.14), bevel=0.02, segments=1)
    at = -1.75
    # Ten steps up to the parlour floor, between low walls with iron on top.
    for i in range(10):
        block(b, 'plaster', shade(trim, 0.94), at - 0.72, at + 0.72, -0.05 - (10 - i) * 0.27, -0.05 - (9 - i) * 0.27, 0, floor * (i + 1) / 10)
    for side in (-1, 1):
        x = at + side * 0.84
        b.quad('plaster', trim, [(x, -2.8, 0), (x, 0, 0), (x, 0, floor + 0.12), (x, -2.8, 0.32)][:: -side])
        b.quad('plaster', trim, [(x - side * 0.2, -2.8, 0), (x - side * 0.2, 0, 0), (x - side * 0.2, 0, floor + 0.12), (x - side * 0.2, -2.8, 0.32)][::side])
        b.quad('plaster', trim, [(x, -2.8, 0.32), (x, 0, floor + 0.12), (x - side * 0.2, 0, floor + 0.12), (x - side * 0.2, -2.8, 0.32)][:: -side])
        middle = x - side * 0.1
        b.box('plaster', trim, (middle, -2.9, 0.55), (0.32, 0.32, 1.1), bevel=0.03)
        b.lathe('plaster', trim, [(0.1, 0), (0.16, 0.12), (0.1, 0.26), (0, 0.3)], center=(middle, -2.9, 1.1), steps=10)
        b.tube('metal', IRON, [(middle, -2.75, 1.05), (middle, -0.05, floor + 0.98)], 0.03, steps=6)
        for i in range(8):
            t = (i + 0.5) / 8
            low = 0.32 + (floor - 0.2) * t
            b.box('metal', IRON, (middle, -2.8 + 2.8 * t, low + 0.4), (0.028, 0.028, 0.84), bevel=0)
    door(b, at, floor, 1.15, 2.5, RED if bay else srgb(0x1F4F6E))
    for side in (-1, 1):
        b.box('plaster', trim, (at + side * 0.75, -0.12, floor + 1.35), (0.26, 0.24, 2.7), bevel=0.02)
    b.box('plaster', trim, (at, -0.2, floor + 2.86), (2.1, 0.42, 0.32), bevel=0.04)
    bulbs(b, [(at - 0.75, -0.32, floor + 1.9), (at + 0.75, -0.32, floor + 1.9)], radius=0.09)
    window(b, 0.9, 0.5, 1.0, 1.05, trim)
    window(b, 2.5, 0.5, 1.0, 1.05, trim)
    if bay:
        # A bay over all floors, with slanted sides.
        x0, x1, out = 0.15, 3.25, 0.75
        ring = [(x0, 0), (x0 + 0.6, -out), (x1 - 0.6, -out), (x1, 0)]
        b.loft('plaster', wall, [[(x, y, z) for x, y in ring] for z in (floor, height - 0.3)], caps=False, smooth=False, closed=False)
        for z in (floor, 5.2, 8.1, height - 0.45):
            b.loft('plaster', trim, [[(x + (0.09 if x > 1.7 else -0.09), y - 0.09, z + dz) for x, y in ring] for dz in (0, 0.2)], caps=False, smooth=False, closed=False)
        for z, tall in ((floor + 0.6, 2.1), (5.75, 1.95), (8.65, 1.95)):
            window(b, (x0 + x1) / 2, z, 1.15, tall, trim, y=-out)
            for (ax, ay), (cx, cy) in ((ring[0], ring[1]), (ring[2], ring[3])):
                a, c = Vector((ax, ay, 0)), Vector((cx, cy, 0))
                normal = Vector((c.y - a.y, a.x - c.x, 0)).normalized() * 0.015
                left, right = a.lerp(c, 0.2) + normal, a.lerp(c, 0.8) + normal
                b.quad('window', PANE, [left + Vector((0, 0, z)), right + Vector((0, 0, z)), right + Vector((0, 0, z + tall)), left + Vector((0, 0, z + tall))])
    else:
        for x in (0.9, 2.5):
            window(b, x, floor + 0.6, 1.05, 2.2, trim)
    for z in (5.75, 8.65):
        for x in ((-1.75,) if bay else (-2.35, -0.75, 0.9, 2.5)):
            window(b, x, z, 1.0, 1.95, trim)
    cornice(b, shade(trim, 0.72) if bay else GREEN_DARK, -half, half, height - 0.1)
    # Flower boxes, because somebody lives here.
    for i, x in enumerate((-2.2, -1.3) if bay else (0.9, 2.5)):
        z = 5.68 if bay else floor + 0.52
        b.box('timber', srgb(0x6A4634), (x if not bay else -1.75, -0.26, z), (1.0, 0.24, 0.2), bevel=0.02)
        for k in range(5):
            tint = [srgb(0xE84A6A), srgb(0xFFC040), srgb(0x4E8E3A)][(k + i) % 3]
            b.lathe('cloth', tint, [(0, 0), (0.13, 0.08), (0.1, 0.2), (0, 0.24)], center=((x if not bay else -1.75) - 0.4 + k * 0.2, -0.26, z + 0.08), steps=6)
    return b.finish()


def build_shop(name: str, sign: str, pane: str, wall, trim, stripes, floors: int, escape: bool, painted: str | None = None) -> bpy.types.Object:
    """Flats over a shop. `painted` is the picture on its sides."""
    b = Build(name)
    half, ground, storey = LOT / 2, 3.9, 3.05
    height = ground + storey * floors + 0.6
    block(b, 'plaster', wall, -half, half, 0.12, 9, 0, height, dense=2.0)
    party_walls(b, half, 8.88, height, trim, painted)
    for side in (-1, 1):
        b.box('plaster', trim, (side * (half - 0.22), 0.0, ground / 2), (0.44, 0.34, ground), bevel=0.03)
    b.box('plaster', shade(trim, 0.7), (0, 0.02, 0.25), (LOT - 0.8, 0.22, 0.5), bevel=0.02)
    front(b, pane, -0.75, 0.0, 0.5, 3.6, 2.35)
    for x in (-2.6, -0.75, 1.1):
        b.box('metal', IRON, (x, -0.02, 1.68), (0.09, 0.1, 2.4), bevel=0)
    door(b, 2.05, 0.05, 1.1, 2.6, stripes[0], y=0.02)
    front(b, 'hours', 0.45, -0.03, 2.05, 0.62, 0.62)
    b.box('plaster', IRON, (0, -0.02, 3.42), (LOT - 0.5, 0.22, 1.02), bevel=0.02)
    front(b, sign, 0, -0.14, 2.95, 5.9, 1.05 * 0.92)
    bulbs(b, [(-2.7 + i * 0.6, -0.3, 4.05) for i in range(10)], radius=0.045)
    b.tube('metal', IRON, [(-2.8, -0.3, 4.1), (2.8, -0.3, 4.1)], 0.02, steps=5)
    awning(b, stripes, -2.75, 2.75, 2.92)
    for i in range(floors):
        z = ground + 0.75 + storey * i
        for x in (-2.2, 0.0, 2.2):
            window(b, x, z, 1.1, 1.75, trim, y=0.12, bars=2)
    cornice(b, trim, -half, half, height - 0.5)
    if escape:
        fire_escape(b, 0.9, 3.6, [ground + 0.55 + storey * i for i in range(floors)])
    # What stands on the sidewalk in front of the window.
    if pane in ('window_deli', 'window_pizza'):
        for step in range(3):
            y, z = -0.95 + step * 0.27, 0.42 + step * 0.22
            b.box('timber', srgb(0x7A5236), (-1.1, y, z - 0.09), (2.9, 0.27, 0.14), bevel=0.01, segments=1)
            for k in range(9):
                tint = [srgb(0xE0402E), srgb(0xF29A2E), srgb(0xF2D23C), srgb(0x5C9A3C), srgb(0xE86A9A)][(k // 2 + step * 2) % 5]
                b.lathe('cloth' if pane == 'window_deli' else 'paint', tint, [(0, 0), (0.15, 0.06), (0.13, 0.18), (0, 0.23)], center=(-2.4 + k * 0.32, y, z - 0.03), steps=7)
        b.box('timber', srgb(0x5E3E2C), (-1.1, -0.68, 0.16), (2.8, 0.7, 0.32), bevel=0.01, segments=1)
    else:
        b.box('timber', srgb(0x5E3E2C), (-1.6, -0.55, 0.45), (1.7, 0.42, 0.07), bevel=0.015)
        for x in (-2.25, -0.95):
            b.box('metal', IRON, (x, -0.55, 0.22), (0.07, 0.36, 0.42), bevel=0)
    return b.finish()


def build_theatre() -> bpy.types.Object:
    """The old picture palace: a stone front with a tall arched window, a marquee full of bulbs, and a blade sign."""
    b = Build('theatre')
    half, height = LOT, 14.6
    block(b, 'plaster', CREAM, -half, half, 0, 11, 0, height, dense=2.2)
    party_walls(b, half, 11, height, LIME, 'ghost_ad', 0.0)
    for side in (-1, 1):
        for x in (3.5, 6.5):
            b.box('plaster', LIME, (side * x, -0.12, 9.0), (0.62, 0.26, 9.4), bevel=0.04)
            b.box('plaster', GOLD, (side * x, -0.16, 13.4), (0.8, 0.34, 0.4), bevel=0.05)
    # The arched window, leaf by leaf.
    steps, r, foot = 14, 2.3, 9.0
    arch = [(math.cos(math.pi * i / steps) * r, foot + math.sin(math.pi * i / steps) * r) for i in range(steps + 1)]
    b.quad('window', PANE, [(-r, -0.02, 5.9), (r, -0.02, 5.9), *[(x, -0.02, z) for x, z in arch]])
    b.tube('plaster', GOLD, [(-r, -0.1, 5.9), *[(x, -0.1, z) for x, z in reversed(arch)], (r, -0.1, 5.9)], 0.17, steps=8)
    b.tube('plaster', LIME, [(math.cos(math.pi * i / steps) * (r + 0.45), -0.08, foot + math.sin(math.pi * i / steps) * (r + 0.45)) for i in range(steps + 1)], 0.13, steps=6)
    for i in range(1, 6):
        x = -r + 2 * r * i / 6
        top = foot + math.sqrt(max(0, r * r - x * x))
        b.box('metal', GOLD, (x, -0.06, (5.9 + top) / 2), (0.06, 0.06, top - 5.9), bevel=0)
    for z in (7.0, 8.1, 9.2, 10.2):
        wide = 2 * (r if z < foot else math.sqrt(r * r - (z - foot) ** 2))
        b.box('metal', GOLD, (0, -0.06, z), (wide, 0.06, 0.06), bevel=0)
    for side in (-1, 1):
        for z in (6.4, 9.6):
            window(b, side * 5.0, z, 1.1, 2.0, GOLD, sill=LIME)
    cornice(b, LIME, -half, half, height - 0.6, 0.95, 0.75, 14)
    b.slab('plaster', LIME, [(-3.2, 0), (3.2, 0), (2.4, 0.9), (1.0, 1.7), (-1.0, 1.7), (-2.4, 0.9)], 0.4, center=(0, 0.1, height + 0.3), bevel=0.03)
    b.lathe('lamp', BULB, [(0.36, -0.03), (0.36, 0.03)], center=(0, -0.14, height + 1.2), steps=18, axis='Y')
    # The entrance.
    b.box('plaster', RED, (0, -0.03, 1.7), (12.6, 0.1, 3.4), bevel=0.01)
    for x in (-2.4, -0.8, 0.8, 2.4):
        door(b, x, 0.05, 1.35, 2.6, GOLD, y=-0.08)
    for side in (-1, 1):
        b.box('metal', GOLD, (side * 5.0, -0.1, 1.9), (2.1, 0.1, 2.3), bevel=0.03)
        u0, v0, u1, v1 = signs.uv('posters')
        third = (u1 - u0) / 4 * (0 if side < 0 else 2)
        b.quad(SIGNS, (1, 1, 1), [(side * 5.0 - 0.95, -0.16, 0.9), (side * 5.0 + 0.95, -0.16, 0.9), (side * 5.0 + 0.95, -0.16, 2.9), (side * 5.0 - 0.95, -0.16, 2.9)],
               [(u0 + third, v0), (u0 + third + (u1 - u0) / 4, v0), (u0 + third + (u1 - u0) / 4, v1), (u0 + third, v1)])
    # The marquee.
    wide, deep, low, top = 9.6, 2.9, 3.5, 5.1
    b.box('paint', RED, (0, -deep / 2, (low + top) / 2), (wide, deep, top - low + 0.24), bevel=0.05)
    front(b, 'marquee', 0, -deep - 0.02, low + 0.05, wide - 0.4, top - low - 0.1)
    picture(b, 'marquee_side', (wide / 2 + 0.02, -deep + 0.1, low + 0.05), (0, 1, 0), (0, 0, 1), deep - 0.2, top - low - 0.1)
    picture(b, 'marquee_side', (-wide / 2 - 0.02, -0.1, low + 0.05), (0, -1, 0), (0, 0, 1), deep - 0.2, top - low - 0.1)
    rim = []
    for z in (low - 0.08, top + 0.08):
        rim += [(-wide / 2 + wide * i / 20, -deep - 0.06, z) for i in range(21)]
        rim += [(side * (wide / 2 + 0.06), -deep * i / 6, z) for side in (-1, 1) for i in range(1, 6)]
    rim += [(-wide / 2 + 0.8 + i * 1.0, -0.6 - k * 0.75, low - 0.13) for i in range(9) for k in range(3)]
    bulbs(b, rim, radius=0.07)
    for x in (-3.4, 3.4):
        b.tube('steel', IRON, [(x, -deep + 0.4, top), (x, 0, top + 2.4)], 0.035, steps=5)
    # The blade, to be read from up and down the street.
    out, z0, z1, thick, at = 1.9, 5.6, 15.4, 0.5, -5.9
    b.box('paint', RED, (at, -0.35 - out / 2, (z0 + z1) / 2), (thick, out, z1 - z0), bevel=0.05)
    for side in (-1, 1):
        x = at + side * (thick / 2 + 0.012)
        picture(b, 'blade', (x, -0.35 - (out - 0.08 if side > 0 else 0.08), z0 + 0.08), (0, side, 0), (0, 0, 1), out - 0.16, z1 - z0 - 0.16)
        bulbs(b, [(x + side * 0.02, -0.35 - out * t, z0 + (z1 - z0) * i / 22) for t in (0.0, 1.0) for i in range(23)], radius=0.065)
    b.lathe('paint', GOLD, [(0.7, 0), (0.55, 0.2), (0.25, 0.45), (0.1, 1.0), (0, 1.25)], center=(at, -0.35 - out / 2, z1), steps=12)
    return b.finish()


def build_loft() -> bpy.types.Object:
    """A brick warehouse with iron window grids, an old painted advert and a water tower."""
    b = Build('loft')
    half, height = LOT, 16.4
    block(b, 'plaster', BRICK, -half, half, 0, 12, 0, height, dense=2.2)
    party_walls(b, half, 12, height, LIME, None, 0.0)
    b.box('plaster', shade(LIME, 0.9), (0, -0.05, 0.5), (2 * half, 0.16, 1.0), bevel=0.02)
    for i in range(6):
        b.box('plaster', BRICK_DARK, (-half + 0.3 + i * (2 * half - 0.6) / 5, -0.11, height / 2), (0.55, 0.24, height), bevel=0.02, segments=1)
    for row in range(4):
        z = 1.2 + row * 3.75
        for column in range(5):
            x = -half + 0.3 + (column + 0.5) * (2 * half - 0.6) / 5
            if row == 0 and column in (1, 3):
                b.box('corrugated', GREEN if column == 1 else srgb(0x2E5A86), (x, -0.06, 1.55), (2.0, 0.08, 3.0), bevel=0.01, segments=1)
                b.box('metal', IRON, (x, -0.1, 3.12), (2.1, 0.3, 0.26), bevel=0.02)
                continue
            if row in (1, 2) and column in (3, 4):
                continue
            window(b, x, z, 1.9, 2.45, IRON, sill=LIME, bars=4)
            for k in (0.27, 0.75):
                b.box('paint', IRON, (x, -0.03, z + 2.45 * k), (1.9, 0.06, 0.04), bevel=0)
    front(b, 'ghost_ad', 4.05, -0.245, 4.9, 5.1, 7.0)
    fire_escape(b, -2.75, 4.6, [4.7, 8.45, 12.2])
    cornice(b, BRICK_DARK, -half, half, height - 0.3, 0.8, 0.5, 16)
    water_tower(b, 3.0, 4.2, height, 1.25)
    b.box('plaster', srgb(0x9A8478), (-3.4, 4.5, height + 1.1), (3.0, 3.2, 2.2), bevel=0.04)
    return b.finish()


def build_works() -> bpy.types.Object:
    """A house behind scaffolding, with a sidewalk shed in front of it."""
    b = Build('works')
    half, height = LOT, 13.4
    block(b, 'plaster', BRICK_PALE, -half, half, 0, 10, 0, height, dense=2.2)
    for row in range(3):
        for column in range(6):
            window(b, -half + (column + 0.5) * 2 * half / 6, 4.6 + row * 2.95, 1.15, 1.75, LIME, bars=2)
    cornice(b, LIME, -half, half, height - 0.4, 0.7, 0.45, 14)
    b.box('plaster', srgb(0x6E5A50), (0, -0.04, 1.7), (2 * half, 0.1, 3.4), bevel=0)
    for x, name in ((-4.4, 'window_coffee'), (-0.2, 'window_records'), (4.2, 'window_pizza')):
        front(b, name, x, -0.1, 0.6, 3.4, 2.3)
    # The shed: green boards on steel legs.
    deep, z = 2.7, 3.3
    b.box('timber', shade(PLY, 0.7), (0, -deep / 2, z), (2 * half, deep, 0.12), bevel=0)
    b.box('paint', GREEN, (0, -deep, z + 0.72), (2 * half, 0.08, 1.4), bevel=0.01, segments=1)
    for i in range(8):
        b.box('paint', GREEN_DARK, (-half + i * 2 * half / 7, -deep - 0.05, z + 0.72), (0.09, 0.05, 1.4), bevel=0)
    front(b, 'shed_sign', 3.0, -deep - 0.06, z + 0.22, 2.0, 1.0)
    for i in range(8):
        x = -half + 0.2 + i * (2 * half - 0.4) / 7
        for y in (-0.35, -deep + 0.15):
            b.tube('steel', STEEL, [(x, y, 0), (x, y, z)], 0.045, steps=6)
        if i < 7:
            step = (2 * half - 0.4) / 7
            b.tube('steel', STEEL, [(x, -deep + 0.15, z - 0.9), (x + step, -deep + 0.15, z - 0.1)], 0.026, steps=4)
            b.tube('steel', STEEL, [(x, -deep + 0.15, z - 0.1), (x + step, -deep + 0.15, z - 0.9)], 0.026, steps=4)
            bulbs(b, [(x + step / 2, -deep / 2, z - 0.16)], radius=0.09)
    # Scaffolding above it, with planks and a net.
    for i in range(6):
        x = -half + 0.3 + i * (2 * half - 0.6) / 5
        for y in (-0.35, -1.35):
            b.tube('steel', STEEL, [(x, y, z), (x, y, height + 0.7)], 0.04, steps=5)
    for level in (5.9, 8.7, 11.5):
        b.box('timber', PLY, (0, -0.85, level), (2 * half - 0.4, 1.0, 0.06), bevel=0)
        for dz in (0.55, 1.05):
            b.tube('steel', STEEL, [(-half + 0.3, -1.35, level + dz), (half - 0.3, -1.35, level + dz)], 0.026, steps=4)
    for x in (-4.0, 0.0, 4.0):
        front(b, 'banner', x, -1.42, 6.6, 1.9, 3.8)
    return b.finish()


def build_mural() -> bpy.types.Object:
    """A blind wall with a painting, beside a small garden behind a fence."""
    b = Build('mural_house')
    half, height = LOT, 9.8
    block(b, 'plaster', srgb(0xC8785A), -half, half, 1.4, 11, 0, height, dense=2.2)
    front(b, 'mural', 0, 1.385, 1.0, 12.6, 8.2)
    b.box('plaster', LIME, (0, 1.3, height + 0.1), (2 * half + 0.1, 0.5, 0.28), bevel=0.03)
    b.box('plaster', LIME, (0, 1.32, 0.45), (2 * half, 0.24, 0.9), bevel=0.02)
    for i in range(5):
        x = -5.2 + i * 2.6
        b.tube('metal', IRON, [(x, 1.4, height + 0.1), (x, 0.7, height + 0.75), (x, 0.35, height + 0.6)], 0.035, steps=6)
        b.lathe('lamp', BULB, [(0.05, 0.1), (0.17, 0)], center=(x, 0.32, height + 0.45), steps=10)
    water_tower(b, -4.2, 5.0, height, 1.0)
    for i in range(29):
        b.box('metal', IRON, (-half + 0.1 + i * 0.4925, 0, 0.6), (0.03, 0.03, 1.2), bevel=0)
    for z in (0.2, 1.05):
        b.box('metal', IRON, (0, 0, z), (2 * half - 0.1, 0.04, 0.05), bevel=0)
    rng = random.Random(3)
    for i in range(18):
        x, size = -half + 0.5 + i * 0.77, rng.uniform(0.3, 0.55)
        tint = rng.choice([srgb(0x4E8038), srgb(0x6E9A3E), srgb(0x3E6E3A)])
        b.lathe('cloth', tint, [(0, 0), (size, size * 0.4), (size * 0.8, size * 1.1), (0, size * 1.5)], center=(x, 0.7, 0), steps=8)
        if i % 2:
            b.lathe('cloth', rng.choice([srgb(0xF05A7A), srgb(0xFFC23C), srgb(0xF2F0E6)]), [(0, 0), (0.12, 0.06), (0, 0.14)], center=(x, 0.4, size * 1.2), steps=6)
    return b.finish()


def grid_tower(b: Build, wall, x0: float, x1: float, y0: float, y1: float, z0: float, z1: float, columns: int, rows: int, share: float = 0.62) -> None:
    """A tall house with a window in every cell, on the three sides that can be seen."""
    block(b, 'plaster', wall, x0, x1, y0, y1, z0, z1)
    tall = (z1 - z0) / rows
    faces = [((x0, y0 - 0.03), (1, 0), x1 - x0, columns), ((x1 + 0.03, y0), (0, 1), y1 - y0, max(2, columns // 2)), ((x0 - 0.03, y1), (0, -1), y1 - y0, max(2, columns // 2))]
    for (ax, ay), (dx, dy), length, count in faces:
        cell = length / count
        for i in range(count):
            a, c = (i + (1 - share) / 2) * cell, (i + (1 + share) / 2) * cell
            for row in range(rows):
                low, high = z0 + (row + 0.2) * tall, z0 + (row + 0.82) * tall
                b.quad('window', PANE, [(ax + dx * a, ay + dy * a, low), (ax + dx * c, ay + dy * c, low), (ax + dx * c, ay + dy * c, high), (ax + dx * a, ay + dy * a, high)])


def build_office_a() -> bpy.types.Object:
    b = Build('office_a')
    grid_tower(b, srgb(0xC8B49A), -8, 8, 0, 14, 0, 24, 8, 8)
    grid_tower(b, srgb(0xC8B49A), -5.5, 5.5, 1.5, 12, 24, 33, 6, 3)
    for z, half in ((24, 8.2), (33, 5.7)):
        b.box('plaster', LIME, (0, 7 if half > 6 else 6.7, z + 0.2), (half * 2, 14.6 if half > 6 else 11, 0.6), bevel=0.05, segments=1)
    for i in range(9):
        b.box('plaster', LIME, (-8 + i * 2, -0.12, 12), (0.3, 0.26, 24), bevel=0)
    water_tower(b, 0, 6, 33.4, 1.5)
    return b.finish()


def build_office_b() -> bpy.types.Object:
    b = Build('office_b')
    grid_tower(b, srgb(0x6E86A4), -7, 7, 0, 13, 0, 29, 7, 9, 0.86)
    for i in range(8):
        b.box('metal', srgb(0xB4C0CC), (-7 + i * 2, -0.1, 14.5), (0.12, 0.2, 29), bevel=0)
    b.box('metal', srgb(0x4A5668), (0, 6.5, 29.3), (14.3, 13.3, 0.6), bevel=0.04, segments=1)
    b.box('metal', srgb(0x8A94A2), (2, 6, 30.7), (5, 5, 2.2), bevel=0.05, segments=1)
    return b.finish()


def build_office_c() -> bpy.types.Object:
    b = Build('office_c')
    grid_tower(b, BRICK, -7, 7, 0, 12, 0, 21, 6, 7)
    b.box('plaster', LIME, (0, 6, 21.2), (14.4, 12.4, 0.5), bevel=0.05, segments=1)
    for z in (6.0, 15.0):
        b.box('plaster', LIME, (0, -0.06, z), (14.1, 0.2, 0.24), bevel=0)
    water_tower(b, -3.4, 5, 21.4, 1.35)
    water_tower(b, 3.6, 7, 21.4, 1.1)
    return b.finish()


def build_lamp() -> bpy.types.Object:
    """A street lamp of the old kind, with a banner. The game lights the ground from where its lamps hang."""
    b = Build('bk_lamp')
    b.lathe('paint', IRON, [(0.2, 0), (0.2, 0.1), (0.13, 0.22), (0.1, 0.6), (0.075, 0.7), (0.06, 3.75)], steps=12)
    for side in (-1, 1):
        b.tube('paint', IRON, [(0, 0, 3.7), (side * 0.2, 0, 3.86), (side * 0.42, 0, 3.84), (side * 0.46, 0, 3.72)], 0.03, steps=6)
        b.lathe('paint', IRON, [(0.17, 0), (0.1, 0.1), (0.03, 0.16)], center=(side * 0.46, 0, 3.6), steps=12)
        b.lathe('lamp', GLOBE, [(0, 0), (0.11, 0.05), (0.15, 0.2), (0.15, 0.3)], center=(side * 0.46, 0, 3.32), steps=12)
    b.lathe('paint', IRON, [(0.06, 0), (0.09, 0.05), (0, 0.24)], center=(0, 0, 3.75), steps=10)
    for z in (3.1, 1.76):
        b.tube('paint', IRON, [(0, 0, z), (0, 0.78, z)], 0.018, steps=5)
    # Across the street, so that it is read by whoever comes along it.
    picture(b, 'banner', (0.012, 0.1, 1.78), (0, 1, 0), (0, 0, 1), 0.64, 1.3)
    picture(b, 'banner', (-0.012, 0.74, 1.78), (0, -1, 0), (0, 0, 1), 0.64, 1.3)
    return b.finish()


def fence_post(b: Build, x: float, height: float = 1.12) -> None:
    b.box('paint', GREEN, (x, 0, height / 2), (0.13, 0.13, height), bevel=0.015, segments=1)
    b.lathe('paint', GREEN_DARK, [(0.1, 0), (0.05, 0.07), (0, 0.11)], center=(x, 0, height), steps=8)


def build_subway_rail() -> bpy.types.Object:
    """Two metres of the railing around a subway entrance. Its middle is the origin, and the game stretches it to fit."""
    b = Build('subway_rail')
    b.box('plaster', srgb(0xA8A094), (0, 0, 0.06), (2.0, 0.26, 0.22), bevel=0.01, segments=1)
    fence_post(b, -0.97)
    for z in (0.24, 0.98):
        b.box('paint', GREEN, (0, 0, z), (2.0, 0.07, 0.07), bevel=0.01, segments=1)
    for i in range(9):
        b.box('paint', GREEN, (-0.8 + i * 0.2, 0, 0.6), (0.034, 0.034, 0.7), bevel=0)
    return b.finish()


def build_subway_globe() -> bpy.types.Object:
    """The post at the corner of a subway entrance, with its green and white globe."""
    b = Build('subway_globe')
    b.box('paint', GREEN, (0, 0, 0.62), (0.3, 0.3, 1.24), bevel=0.03)
    for z in (0.08, 1.2):
        b.box('paint', GREEN_DARK, (0, 0, z), (0.38, 0.38, 0.14), bevel=0.03)
    b.lathe('paint', GREEN, [(0.09, 0), (0.06, 0.1), (0.05, 0.6), (0.1, 0.68)], center=(0, 0, 1.26), steps=12)
    ball = [(math.cos(a) * 0.23, 0.23 + math.sin(a) * 0.23) for a in (math.pi * (i / 10 - 0.5) for i in range(11))]
    b.lathe('lamp', srgb(0xFFF0C8), [(max(0.0, r), h) for r, h in ball[:6]], center=(0, 0, 1.93), steps=18, caps=False)
    b.lathe('lamp', srgb(0x2FA86A), [(max(0.0, r), h) for r, h in ball[5:]], center=(0, 0, 1.93), steps=18, caps=False)
    return b.finish()


def build_station_sign() -> bpy.types.Object:
    """Hangs below the edge where the street goes on. Its upper edge is the origin."""
    b = Build('station_sign')
    b.box('metal', IRON, (0, 0, -0.32), (5.3, 0.1, 0.64), bevel=0.012)
    front(b, 'station_sign', 0, -0.056, -0.63, 5.0, 0.62)
    for x in (-2.2, 2.2):
        b.box('neon', srgb(0xB8D8E0), (x * 0.5, -0.02, -0.7), (1.9, 0.07, 0.04), bevel=0.01)
    return b.finish()


def build_ticket_machine() -> bpy.types.Object:
    b = Build('ticket_machine')
    b.box('metal', srgb(0xC4C8D0), (0, 0.28, 0.95), (0.92, 0.55, 1.9), bevel=0.04)
    front(b, 'ticket_machine', 0, -0.005, 0.12, 0.84, 1.7)
    b.box('neon', srgb(0x3A8AD0), (0, 0.0, 1.86), (0.8, 0.05, 0.05), bevel=0.01)
    return b.finish()


def build_station_wall() -> bpy.types.Object:
    """The name of the station in tiles, and a lamp above it."""
    b = Build('station_plate')
    b.box('gloss', srgb(0x74303C), (0, 0.02, 0), (2.5, 0.05, 0.72), bevel=0.01)
    front(b, 'name_plate', 0, -0.008, -0.29, 2.32, 0.58)
    b.box('neon', srgb(0xE8C890), (0, -0.05, 0.62), (2.0, 0.1, 0.07), bevel=0.015)
    return b.finish()


def wheel(b: Build, x: float, y: float, r: float, width: float = 0.2) -> None:
    b.lathe('rubber', srgb(0x1C1A20), [(r * 0.7, -width / 2), (r, -width * 0.36), (r, width * 0.36), (r * 0.7, width / 2)], center=(x, y, r), steps=16, axis='X')
    side = 1 if x > 0 else -1
    b.lathe('chrome', STEEL, [(r * 0.68, side * width * 0.46), (r * 0.3, side * width * 0.56), (0, side * width * 0.5)], center=(x, y, r), steps=12, axis='X')


def rounded(half: float, low: float, high: float, corner: float) -> list[tuple[float, float]]:
    """A box with cut corners: x and z, counterclockwise."""
    return [(-half + corner, low), (half - corner, low), (half, low + corner), (half, high - corner), (half - corner, high), (-half + corner, high), (-half, high - corner), (-half, low + corner)]


def hull(b: Build, finish: str, tint, stations) -> None:
    """A car body from its nose (-Y) to its tail: (y, half width, low, high, corner)."""
    b.loft(finish, tint, [[(x, y, z) for x, z in rounded(half, low, high, corner)] for y, half, low, high, corner in stations][::-1])


def build_car(name: str, tint, taxi: bool) -> bpy.types.Object:
    b = Build(name)
    hull(b, 'gloss', tint, [(-2.28, 0.72, 0.38, 0.68, 0.1), (-2.2, 0.84, 0.3, 0.78, 0.1), (-1.3, 0.92, 0.26, 0.92, 0.12), (0.1, 0.94, 0.26, 0.98, 0.1), (1.6, 0.92, 0.28, 0.99, 0.12), (2.15, 0.86, 0.34, 0.94, 0.12), (2.26, 0.74, 0.42, 0.84, 0.1)])
    hull(b, 'gloss', srgb(0x1A2230), [(-1.12, 0.78, 0.9, 0.96, 0.02), (-0.42, 0.72, 0.9, 1.40, 0.1), (0.75, 0.72, 0.9, 1.42, 0.1), (1.62, 0.76, 0.9, 1.0, 0.02)])
    hull(b, 'gloss', tint, [(-0.46, 0.66, 1.37, 1.41, 0.015), (-0.3, 0.70, 1.37, 1.46, 0.03), (0.68, 0.70, 1.37, 1.46, 0.03), (0.88, 0.64, 1.33, 1.38, 0.015)])
    for side in (-1, 1):
        b.box('gloss', tint, (side * 0.735, 0.12, 1.16), (0.05, 0.09, 0.5), bevel=0.01, segments=1)
        for y in (-1.42, 1.38):
            wheel(b, side * 0.84, y, 0.33)
        b.box('lamp', srgb(0xFFE8B8), (side * 0.62, -2.24, 0.66), (0.3, 0.07, 0.13), bevel=0.02)
        b.box('lamp', srgb(0xFF3A2A), (side * 0.66, 2.22, 0.78), (0.26, 0.07, 0.13), bevel=0.02)
        b.box('gloss', tint, (side * 0.98, -0.62, 0.98), (0.14, 0.1, 0.12), bevel=0.02)
    for y in (-2.27, 2.25):
        b.box('chrome', STEEL, (0, y, 0.46), (1.5, 0.1, 0.12), bevel=0.02)
    if taxi:
        b.box('paint', IRON, (0, 0.15, 1.49), (0.62, 0.26, 0.05), bevel=0.01)
        b.box('lamp', srgb(0xFFE7A0), (0, 0.15, 1.6), (0.56, 0.16, 0.18), bevel=0.03)
        front(b, 'taxi', 0, 0.066, 1.52, 0.5, 0.15)
        for side in (-1, 1):
            for i in range(14):
                if i % 2:
                    b.box('paint', IRON, (side * 0.936, -1.0 + i * 0.16, 0.80), (0.02, 0.16, 0.08), bevel=0)
                else:
                    b.box('paint', IRON, (side * 0.936, -1.0 + i * 0.16, 0.72), (0.02, 0.16, 0.08), bevel=0)
    return b.finish()


def build_bus() -> bpy.types.Object:
    b = Build('bus')
    long, half, top = 11.0, 1.26, 3.0
    hull(b, 'gloss', srgb(0xEDEFF4), [(-long / 2, half - 0.08, 0.42, top - 0.12, 0.14), (-long / 2 + 0.2, half, 0.36, top, 0.16), (long / 2 - 0.2, half, 0.36, top, 0.16), (long / 2, half - 0.06, 0.44, top - 0.1, 0.14)])
    for side in (-1, 1):
        b.box('paint', srgb(0x1E54B0), (side * (half + 0.005), 0, 1.14), (0.02, long - 0.5, 0.3), bevel=0)
        for i in range(8):
            y = -long / 2 + 1.25 + i * 1.18
            corners = [(side * (half + 0.012), y - 0.52 * side, 1.5), (side * (half + 0.012), y + 0.52 * side, 1.5), (side * (half + 0.012), y + 0.52 * side, 2.55), (side * (half + 0.012), y - 0.52 * side, 2.55)]
            b.quad('window', PANE, corners)
        for y in (-3.4, 3.1):
            wheel(b, side * 1.12, y, 0.46, 0.28)
        b.box('lamp', srgb(0xFFE8B8), (side * 0.92, -long / 2 - 0.0, 0.86), (0.36, 0.06, 0.18), bevel=0.02)
        b.box('lamp', srgb(0xFF3A2A), (side * 0.98, long / 2 - 0.0, 1.0), (0.24, 0.06, 0.34), bevel=0.02)
    b.box('gloss', srgb(0x18202C), (0, -long / 2 - 0.01, 1.76), (2.1, 0.05, 1.24), bevel=0.02)
    front(b, 'bus_sign', 0, -long / 2 - 0.045, 2.5, 1.9, 0.28)
    b.box('gloss', srgb(0x18202C), (0, long / 2 + 0.01, 2.0), (1.9, 0.05, 0.8), bevel=0.02)
    b.box('metal', srgb(0xC8CCD4), (0, 1.5, top + 0.1), (1.7, 3.0, 0.24), bevel=0.05)
    return b.finish()


def build_hydrant() -> bpy.types.Object:
    b = Build('hydrant')
    b.lathe('paint', RED, [(0.17, 0), (0.17, 0.05), (0.115, 0.08), (0.115, 0.5), (0.15, 0.52), (0.15, 0.57), (0.12, 0.62), (0.05, 0.73), (0.03, 0.78), (0, 0.79)], steps=14)
    for side in (-1, 1):
        b.lathe('chrome', STEEL, [(0.055, 0), (0.055, 0.09 * side), (0, 0.11 * side)], center=(side * 0.1, 0, 0.4), steps=8, axis='X')
    b.lathe('chrome', STEEL, [(0.075, 0), (0.075, -0.1), (0, -0.12)], center=(0, -0.09, 0.38), steps=10, axis='Y')
    return b.finish()


def build_mailbox() -> bpy.types.Object:
    b = Build('mailbox')
    blue = srgb(0x1E4E9A)
    outline = [(-0.3, 0.22), (0.3, 0.22), (0.3, 1.0), *[(math.cos(math.pi * i / 8) * 0.3, 1.0 + math.sin(math.pi * i / 8) * 0.28) for i in range(1, 8)], (-0.3, 1.0)]
    b.slab('paint', blue, outline, 0.52, bevel=0.02)
    for x in (-0.24, 0.24):
        for y in (-0.2, 0.2):
            b.box('paint', blue, (x, y, 0.12), (0.06, 0.06, 0.24), bevel=0)
    b.box('chrome', STEEL, (0, -0.27, 0.98), (0.4, 0.04, 0.05), bevel=0.01)
    b.box('paint', WHITE, (0, -0.264, 0.68), (0.34, 0.01, 0.2), bevel=0)
    return b.finish()


def build_news_boxes() -> bpy.types.Object:
    b = Build('news_boxes')
    for i, tint in enumerate((RED, srgb(0xF2B02E), srgb(0x2A6AB4))):
        x = -0.56 + i * 0.56
        b.box('paint', tint, (x, 0, 0.72), (0.48, 0.42, 0.8), bevel=0.03)
        front(b, 'news', x, -0.216, 0.66, 0.38, 0.38)
        b.box('metal', IRON, (x, 0, 0.17), (0.2, 0.2, 0.34), bevel=0)
    return b.finish()


def build_hotdog_cart() -> bpy.types.Object:
    b = Build('hotdog_cart')
    b.box('metal', srgb(0xC8CCD2), (0, 0, 0.74), (1.8, 0.85, 0.72), bevel=0.03)
    front(b, 'cart_sign', 0, -0.432, 0.44, 1.62, 0.6)
    for x in (-0.62, 0.62):
        wheel(b, x, 0.3, 0.26, 0.09)
        wheel(b, x, -0.3, 0.26, 0.09)
    b.box('metal', srgb(0xA8ACB4), (0.35, 0, 1.18), (0.9, 0.6, 0.16), bevel=0.03)
    for i, tint in enumerate((RED, srgb(0xF2C22E), srgb(0x6A9A3A))):
        b.lathe('paint', tint, [(0.045, 0), (0.045, 0.16), (0.012, 0.24)], center=(-0.75 + i * 0.13, -0.2, 1.1), steps=8)
    b.tube('chrome', STEEL, [(-0.2, 0, 1.1), (-0.2, 0, 2.5)], 0.03, steps=6)
    tints = (srgb(0xF2C22E), srgb(0x2A6AB4))
    for i in range(10):
        a, c = 2 * math.pi * i / 10, 2 * math.pi * (i + 1) / 10
        p, q = Vector((-0.2 + math.cos(a) * 1.25, math.sin(a) * 1.25, 2.12)), Vector((-0.2 + math.cos(c) * 1.25, math.sin(c) * 1.25, 2.12))
        top, drop = Vector((-0.2, 0, 2.58)), Vector((0, 0, 0.2))
        for corners in ([p, q, top], [top, q, p]):
            b.quad('cloth', tints[i % 2], corners)
        b.quad('cloth', tints[i % 2], [p - drop, q - drop, q, p])
    return b.finish()


def build_entrance() -> bpy.types.Object:
    """A subway entrance in the sidewalk. The way down is dark, and light comes up from below."""
    b = Build('subway_entrance')
    long, wide = 4.6, 1.5
    b.quad('plaster', srgb(0x1A181E), [(-long / 2, -wide / 2, 0.012), (long / 2, -wide / 2, 0.012), (long / 2, wide / 2, 0.012), (-long / 2, wide / 2, 0.012)])
    for i in range(7):
        b.box('plaster', shade(srgb(0xB8AE9C), 1 - i * 0.13), (-long / 2 + 0.35 + i * 0.4, 0, 0.02), (0.3, wide - 0.1, 0.014), bevel=0)
    b.box('neon', srgb(0xC8A060), (long / 2 - 0.7, 0, 0.03), (0.12, wide - 0.3, 0.02), bevel=0)
    for y in (-wide / 2, wide / 2):
        for i in range(4):
            b.box('paint', GREEN, (-long / 2 + long * i / 3, y, 0.56), (0.12, 0.12, 1.12), bevel=0.015, segments=1)
        for z in (0.2, 1.05):
            b.box('paint', GREEN, (0, y, z), (long, 0.07, 0.07), bevel=0.01, segments=1)
        for i in range(21):
            b.box('paint', GREEN, (-long / 2 + 0.2 + i * 0.21, y, 0.62), (0.03, 0.03, 0.82), bevel=0)
        b.lathe('paint', GREEN, [(0.06, 0), (0.045, 0.5), (0.09, 0.56)], center=(-long / 2, y, 1.12), steps=10)
        b.lathe('lamp', srgb(0x2FA86A), [(0.08, 0), (0.19, 0.1), (0.2, 0.22), (0.13, 0.36), (0, 0.4)], center=(-long / 2, y, 1.66), steps=16)
    b.box('metal', IRON, (long / 2, 0, 1.3), (0.08, wide + 0.1, 0.5), bevel=0.01)
    for side in (-1, 1):
        picture(b, 'station_sign', (long / 2 + side * 0.05, -side * wide / 2, 1.12), (0, side, 0), (0, 0, 1), wide, 0.24)
    return b.finish()


def build_signal() -> bpy.types.Object:
    """A traffic light on an arm over the road, with the name of the street."""
    b = Build('signal')
    b.tube('paint', GREEN_DARK, [(0, 0, 0), (0, 0, 4.9)], 0.085, steps=10)
    b.lathe('paint', GREEN_DARK, [(0.22, 0), (0.2, 0.35), (0.09, 0.45)], steps=12)
    b.tube('paint', GREEN_DARK, [(0, 0, 4.7), (-1.2, 0, 5.1), (-3.6, 0, 5.2)], 0.055, steps=8)
    for x in (-3.4, -1.9):
        b.box('paint', srgb(0xF2B428), (x, 0, 4.72), (0.34, 0.26, 0.92), bevel=0.04)
        for z, tint in ((5.0, srgb(0x6A1A16)), (4.72, srgb(0x6A4A12)), (4.44, srgb(0x2EDC7A))):
            b.lathe('lamp' if z < 4.5 else 'gloss', tint, [(0.1, 0), (0.09, -0.03), (0, -0.04)], center=(x, -0.13, z), steps=12, axis='Y')
    front(b, 'street_a', -0.85, -0.05, 3.62, 1.5, 0.19)
    picture(b, 'street_b', (0.05, -0.75, 3.4), (0, 1, 0), (0, 0, 1), 1.5, 0.19)
    picture(b, 'street_b', (0.04, 0.75, 3.4), (0, -1, 0), (0, 0, 1), 1.5, 0.19)
    return b.finish()


def build_bags() -> bpy.types.Object:
    b = Build('trash_bags')
    rng = random.Random(9)
    for x, y, size in ((-0.5, 0, 0.9), (0.25, -0.15, 1.05), (0.1, 0.4, 0.8), (0.85, 0.1, 0.8)):
        ring = [rng.uniform(0.9, 1.1) for _ in range(10)]
        b.loft('gloss', srgb(0x26242E), [[(x + math.cos(2 * math.pi * i / 10) * r * size * 0.42 * ring[i], y + math.sin(2 * math.pi * i / 10) * r * size * 0.4 * ring[-i], h * size * 0.6) for i in range(10)]
                                         for r, h in ((0.65, 0), (1.0, 0.25), (0.92, 0.6), (0.4, 0.9), (0.14, 0.98), (0.22, 1.15))])
    return b.finish()


def build_drum() -> bpy.types.Object:
    b = Build('traffic_drum')
    levels = [0.05, 0.22, 0.36, 0.52, 0.66, 0.9]
    b.lathe('rubber', srgb(0x1E1C22), [(0.34, 0), (0.34, 0.05), (0.26, 0.07)], steps=16)
    for i, (low, high) in enumerate(zip(levels, levels[1:])):
        b.lathe('paint', WHITE if i % 2 else srgb(0xF26A1E), [(0.26 - 0.012 * i, low), (0.248 - 0.012 * i, high)], steps=16, caps=i == 4)
    b.lathe('lamp', srgb(0xFF9A2A), [(0.07, 0), (0.08, 0.05), (0, 0.12)], center=(0, 0, 0.92), steps=10)
    return b.finish()


def build_facade() -> bpy.types.Object:
    """The way in: a tower of the big bridge, with the tunnel through its pointed arch and its cables to both sides."""
    b = Build('brooklyn_facade')
    opening, spring, top, outer = 4.2, 1.7, 15.5, 11.6
    round_arch = [(-opening * math.cos(math.pi * i / 20), spring + opening * math.sin(math.pi * i / 20)) for i in range(21)]
    stone, light = srgb(0xB49A7C), srgb(0xD0B898)
    b.slab('plaster', stone, [(-opening, spring), *round_arch, (opening, spring), (opening, top), (-opening, top)], 1.5, center=(0, 0.75, 0), bevel=0)
    for side in (-1, 1):
        x0, x1 = side * opening, side * outer
        b.box('plaster', stone, ((x0 + x1) / 2, 0.95, top / 2 - 0.6), (outer - opening, 1.9, top + 1.2), bevel=0, dense=1.8)
        for x, wide in ((4.95, 1.1), (outer - 0.6, 1.3)):
            b.box('plaster', light, (side * x, -0.1, top / 2 - 0.4), (wide, 0.6, top + 0.8), bevel=0.05, dense=2.4)
        # A blind pointed arch on each side, as on the real one, with light in it.
        middle, half, low, rise = side * 8.0, 1.75, 0.4, 7.4
        lancet = [(middle - half, rise)] + [(middle - half + 2 * half * (1 - math.cos(a)) / 1, rise + 2 * half * math.sin(a) * 0.98) for a in (math.pi / 3 * i / 6 for i in range(1, 7))]
        mirrored = [(2 * middle - x, z) for x, z in reversed(lancet[:-1])]
        path = [(middle - half, low), *lancet, *mirrored, (middle + half, low)]
        b.quad('plaster', srgb(0x4A3A44), [(x, -0.012, z) for x, z in reversed(path)])
        b.tube('plaster', light, [(x, -0.06, z) for x, z in path], 0.2, steps=6)
        bulbs(b, [(x, -0.3, z) for x, z in path[1:-1]], radius=0.09)
        u0, v0, u1, v1 = signs.uv('banner')
        b.quad(SIGNS, (1, 1, 1), [(middle - 1.1, -0.1, 2.6), (middle + 1.1, -0.1, 2.6), (middle + 1.1, -0.1, 7.0), (middle - 1.1, -0.1, 7.0)], [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
        # Lower walls out to where the houses end, and the cables that come down on them.
        b.box('plaster', shade(stone, 0.92), (side * (outer + 23.4) / 2, 0.7, 0.7), (23.4 - outer, 1.2, 8.6), bevel=0.03, dense=2.4)
        b.box('plaster', light, (side * (outer + 23.4) / 2, 0.62, 5.1), (23.4 - outer, 1.6, 0.35), bevel=0.04)
        for lift, tint in ((0, srgb(0x6A5A5E)), (0.9, srgb(0x6A5A5E))):
            cable = [(side * (outer - 0.4 + 12.2 * t), 0.5 + lift * 0.5, top - 0.2 + lift - (top - 5.6) * (1 - (1 - t) ** 2)) for t in (i / 12 for i in range(13))]
            b.tube('steel', tint, cable, 0.11, steps=6)
            if not lift:
                bulbs(b, [(x, y - 0.15, z) for x, y, z in cable[1:]], radius=0.1)
                for x, y, z in cable[1:-1]:
                    b.tube('steel', tint, [(x, y, 5.2), (x, y, z)], 0.03, steps=4)
        for i in range(5):
            x = side * (outer + 1.4 + i * 2.35)
            b.box('plaster', srgb(0x4A3A44), (x, 0.08, 1.9), (1.3, 0.04, 3.4), bevel=0)
            b.lathe('lamp', GLOBE, [(0, -0.16), (0.16, 0), (0, 0.16)], center=(x, -0.12, 4.2), steps=10)
    for z, out, high in ((top + 0.3, 0.5, 0.6), (top + 0.95, 0.75, 0.7), (top + 1.6, 0.4, 0.6)):
        b.box('plaster', light, (0, 0.8, z), (2 * outer + out, 2.4 + out, high), bevel=0.05)
    b.tube('plaster', light, [(x * 1.05, -0.06, spring + (z - spring) * 1.05) for x, z in round_arch], 0.2, steps=8)
    bulbs(b, [(x * 1.12, -0.12, spring + (z - spring) * 1.12) for x, z in round_arch], radius=0.09)
    # The name, in lights.
    b.box('paint', RED, (0, -0.32, 10.2), (8.3, 0.34, 2.9), bevel=0.05)
    u0, v0, u1, v1 = signs.uv('blade')
    step = (v1 - v0) / 8
    for i in range(8):
        # The atlas has the letters one below the other.
        cell = v1 - step * i - step * 0.12
        x = -3.94 + i * 0.985
        b.quad(SIGNS, (1, 1, 1), [(x, -0.5, 9.45), (x + 0.985, -0.5, 9.45), (x + 0.985, -0.5, 10.95), (x, -0.5, 10.95)],
               [(u0 + 0.15 * (u1 - u0), cell - step * 0.86), (u0 + 0.85 * (u1 - u0), cell - step * 0.86), (u0 + 0.85 * (u1 - u0), cell), (u0 + 0.15 * (u1 - u0), cell)])
    bulbs(b, [(-4.0 + i * 0.4, -0.52, z) for z in (8.95, 11.45) for i in range(21)] + [(x, -0.52, 9.35 + i * 0.42) for x in (-4.0, 4.0) for i in range(5)], radius=0.075)
    for x in (-1.4, 0, 1.4):
        b.tube('metal', IRON, [(x, 1, top + 1.8), (x, 1, top + 5.2)], 0.05, steps=6)
        b.quad('cloth', [RED, srgb(0xF2B02E), srgb(0x2A6AB4)][round(x / 1.4) + 1], [(x, 0.98, top + 3.9), (x + 1.2, 0.98, top + 4.0), (x + 1.2, 0.98, top + 4.9), (x, 0.98, top + 5.0)])
    return b.finish()


def build_bridge() -> bpy.types.Object:
    """The bridge to the other side of the river. It leads along -X from the near bank, and its origin is on the water there."""
    b = Build('big_bridge')
    stone, light, steel = srgb(0xB8966E), srgb(0xD2B48C), srgb(0x6E5A66)
    deck, height, near, far, end = 13.0, 46.0, -52.0, -182.0, -250.0
    for x in (near, far):
        b.box('plaster', stone, (x, 0, 1.5), (13, 26, 9), bevel=0.3, segments=1)
        # Three piers with two pointed gates between them.
        for y, wide in ((-9.2, 4.0), (0, 4.4), (9.2, 4.0)):
            b.box('plaster', stone, (x, y, 22), (7.4, wide, 36), bevel=0.2, segments=1)
            for side in (-1, 1):
                b.box('plaster', light, (x + side * 3.9, y, 22), (0.6, wide * 0.5, 36), bevel=0, segments=1)
        for y in (-4.7, 4.7):
            half = 2.55
            points = [(y - half, 40.5), (y - half, 31)] + [(y - half + 2 * half * (1 - math.cos(a)), 31 + 2 * half * math.sin(a)) for a in (math.pi / 3 * i / 6 for i in range(1, 7))]
            points += [(2 * y - p, z) for p, z in reversed(points[2:-1])] + [(y + half, 31), (y + half, 40.5)]
            for side in (-1, 1):
                b.quad('plaster', light, [(x + side * 3.4, p, z) for p, z in points][::side])
            for (p, z), (q, w) in zip(points[1:-1], points[2:-1]):
                b.quad('plaster', shade(stone, 0.7), [(x - 3.4, p, z), (x + 3.4, p, z), (x + 3.4, q, w), (x - 3.4, q, w)])
        b.box('plaster', stone, (x, 0, 41.4), (8.4, 24, 3.4), bevel=0.1, segments=1)
        b.box('plaster', light, (x, 0, 43.6), (9.6, 25.4, 1.2), bevel=0.15, segments=1)
        b.box('plaster', stone, (x, 0, 45.0), (7.6, 22, 1.8), bevel=0.15, segments=1)
    b.box('metal', srgb(0x7E6A62), ((end - 6) / 2, 0, deck), (-end + 6, 17, 1.0), bevel=0)
    for y in (-8.6, 8.6):
        for z in (deck + 0.4, deck + 3.0):
            b.box('steel', steel, ((end - 6) / 2, y, z), (-end + 6, 0.35, 0.35), bevel=0)
        for i in range(43):
            x = end + (i + 0.5) * (-end + 6) / 43
            b.tube('steel', steel, [(x - 3, y, deck + 0.4), (x, y, deck + 3.0), (x + 3, y, deck + 0.4)], 0.12, steps=3)
    top = height - 1.0
    for y in (-8.6, 0, 8.6):
        def sag(x: float) -> float:
            if x > near:
                return top + (deck + 1 - top) * ((x - near) / (0 - near)) ** 0.82
            if x < far:
                return top + (deck + 1 - top) * ((far - x) / (far - end)) ** 0.82
            t = (x - near) / (far - near)
            return deck + 4 + (top - deck - 4) * (2 * t - 1) ** 2
        line = [(x, y, sag(x)) for x in (end + (0 - end) * i / 60 for i in range(61))]
        b.tube('steel', steel, line, 0.3, steps=5)
        for x, _, z in line[1:-1]:
            if z > deck + 4 and min(abs(x - near), abs(x - far)) > 4.5:
                b.tube('steel', steel, [(x, y, deck + 1), (x, y, z)], 0.07, steps=3)
            b.lathe('lamp', BULB, [(0, 0), (0.42, 0.42), (0, 0.84)], center=(x, y, z + 0.3), steps=5)
        for x in (near, far):
            for side in (-1, 1):
                for k in range(1, 7):
                    b.tube('steel', steel, [(x + side * 3, y, top - 1), (x + side * (3 + k * 6), y, deck + 1)], 0.07, steps=3)
    b.box('plaster', stone, (3, 0, 6), (12, 22, 14), bevel=0.3, segments=1)
    b.box('plaster', light, (3, 0, 13.4), (13, 23, 1.0), bevel=0.2, segments=1)
    return b.finish()


def build_spire() -> bpy.types.Object:
    """The dark tower that stands over everything, in steps up to its crown."""
    b = Build('spire')
    dark, bronze = srgb(0x3A3240), srgb(0xB07A48)
    levels = [(9.5, 0, 34), (8.0, 34, 58), (6.4, 58, 78), (4.8, 78, 94), (3.2, 94, 104)]
    for half, low, high in levels:
        block(b, 'metal', dark, -half, half, -half, half, low, high)
        count = max(3, round(half))
        for i in range(count):
            t = -half + (i + 0.5) * 2 * half / count
            wide = half / count * 0.62
            tip = high + half * 0.22 * (1 - abs(2 * (i + 0.5) / count - 1))
            for axis in range(2):
                for side in (-1, 1):
                    size = (wide, 0.7, tip - low) if axis == 0 else (0.7, wide, tip - low)
                    center = (t, side * half, (low + tip) / 2) if axis == 0 else (side * half, t, (low + tip) / 2)
                    b.box('metal', bronze if i % 2 else dark, center, size, bevel=0)
            if i + 1 < count:
                a, c = t + wide * 0.55, t + 2 * half / count - wide * 0.55
                for side in (-1, 1):
                    b.quad('window', PANE, [(a, side * half * 1.004, low + 1), (c, side * half * 1.004, low + 1), (c, side * half * 1.004, high - 1), (a, side * half * 1.004, high - 1)][:: -side])
                    b.quad('window', PANE, [(side * half * 1.004, a, low + 1), (side * half * 1.004, c, low + 1), (side * half * 1.004, c, high - 1), (side * half * 1.004, a, high - 1)][::side])
    b.tube('steel', bronze, [(0, 0, 104), (0, 0, 118)], lambda t: 0.5 * (1 - t) + 0.08, steps=6)
    b.lathe('lamp', srgb(0xFF5A4A), [(0, 0), (0.5, 0.5), (0, 1.0)], center=(0, 0, 118), steps=8)
    return b.finish()


STREET = {
    'brownstone_a': lambda: build_brownstone('brownstone_a', BROWN, srgb(0xA8705A), True),
    'brownstone_b': lambda: build_brownstone('brownstone_b', BRICK, LIME, False),
    'shop_deli': lambda: build_shop('shop_deli', 'sign_deli', 'window_deli', BRICK, LIME, (srgb(0xC8242C), srgb(0xF2C230)), 2, True),
    'shop_pizza': lambda: build_shop('shop_pizza', 'sign_pizza', 'window_pizza', BRICK_PALE, CREAM, (srgb(0x2E7A46), WHITE, srgb(0xC8242C), WHITE), 3, False, 'ghost_ad'),
    'shop_records': lambda: build_shop('shop_records', 'sign_records', 'window_records', srgb(0x6E7E98), srgb(0xE8D0B0), (srgb(0x5A2A94), srgb(0xF06AA0)), 2, False, 'mural'),
    'shop_coffee': lambda: build_shop('shop_coffee', 'sign_coffee', 'window_coffee', srgb(0xD8A878), WHITE, (srgb(0x1C6464), CREAM), 3, True),
    'theatre': build_theatre, 'loft': build_loft, 'works': build_works, 'mural_house': build_mural,
    'office_a': build_office_a, 'office_b': build_office_b, 'office_c': build_office_c,
    'bk_lamp': build_lamp, 'subway_rail': build_subway_rail, 'subway_globe': build_subway_globe, 'station_sign': build_station_sign,
    'ticket_machine': build_ticket_machine, 'station_plate': build_station_wall, 'subway_entrance': build_entrance,
    'taxi': lambda: build_car('taxi', srgb(0xF6B41E), True), 'car': lambda: build_car('car', srgb(0xD8DCE4), False), 'bus': build_bus,
    'hydrant': build_hydrant, 'mailbox': build_mailbox, 'news_boxes': build_news_boxes, 'hotdog_cart': build_hotdog_cart,
    'signal': build_signal, 'trash_bags': build_bags, 'traffic_drum': build_drum, 'brooklyn_facade': build_facade,
}
# A file of its own, because the light copies for phones are as exact as the largest thing in a file allows.
SKYLINE = {'big_bridge': build_bridge, 'spire': build_spire}


def alone(shown, objects) -> None:
    for other in objects:
        other.hide_render = other is not shown


def main() -> None:
    both = {**STREET, **SKYLINE}
    wanted = [name for name in ARGUMENTS if name in both]
    if 'preview' in ARGUMENTS:
        kit.reset()
        objects = [both[name]() for name in wanted or both]
        print('TRIS', kit.triangles(objects), file=sys.stderr)
        PREVIEW.mkdir(parents=True, exist_ok=True)
        kit.studio()
        for shown in objects:
            alone(shown, objects)
            size = shown.dimensions
            box = [Vector(c) for c in shown.bound_box]
            middle = sum(box, Vector()) / 8
            kit.render(str(PREVIEW / f'{shown.name}.png'), tuple(middle), 1.5 + max(size) * 1.35, azimuth=32, elevation=9, lens=38, size=(620, 500), samples=16)
        return
    for file, builders, distance in (('brooklyn', STREET, 1.6), ('skyline', SKYLINE, 12)):
        kit.reset()
        objects = [build() for build in builders.values()]
        for shown in objects:
            alone(shown, objects)
            kit.bake_occlusion([shown], distance=distance, samples=32, floor=shown.name not in ('station_sign', 'station_plate', 'brooklyn_facade', 'big_bridge'))
        kit.export(kit.ASSETS / f'{file}.glb', objects)


main()
