"""Parts of houses that more than one place builds with. Fronts face -Y, and `b` is always the model that they are added to."""
from collections.abc import Callable, Sequence

from mathutils import Vector

from kit import Build, Color, Point, srgb

IRON = srgb(0x26242C)
STEEL = srgb(0x9298A2)
GOLD = srgb(0xE8B040)
PANE = srgb(0x9FC0D6)
BULB = srgb(0xFFD890)


class Atlas:
    """Pictures of a place. `file` is the name of the texture and `uv` finds a region on it."""

    def __init__(self, file: str, uv: Callable[[str], tuple[float, float, float, float]]) -> None:
        self.file, self.uv = file, uv

    def picture(self, b: Build, name: str, corner: Point, right: Point, up: Point, width: float, height: float) -> None:
        """A flat picture from its lower left corner. It is seen from the side that `right` x `up` points to."""
        u0, v0, u1, v1 = self.uv(name)
        a, r, u = Vector(corner), Vector(right), Vector(up)
        b.quad(self.file, (1, 1, 1), [a, a + r * width, a + r * width + u * height, a + u * height], [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])

    def front(self, b: Build, name: str, x: float, y: float, z: float, width: float, height: float) -> None:
        """A picture that faces the street, by the middle of its lower edge."""
        self.picture(b, name, (x - width / 2, y, z), (1, 0, 0), (0, 0, 1), width, height)


def shade(color, factor: float):
    return tuple(c * factor for c in color)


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


def party_walls(b: Build, half: float, deep: float, height: float, frame, painted: tuple[Atlas, str] | None, y0: float = 0.12) -> None:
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
            atlas, name = painted
            u0, v0, u1, v1 = atlas.uv(name)
            wide = size * (u1 - u0) / (v1 - v0)
            atlas.picture(b, name, (x, y0 + 0.6 if side > 0 else y0 + 0.6 + wide, height - size - 1.3), (0, side, 0), (0, 0, 1), wide, size)
            for y in (y0 + 1.7, y0 + 4.2):
                pane(y, height - size - 3.0, 0.75, 1.1)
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


def wheel(b: Build, x: float, y: float, r: float, width: float = 0.2) -> None:
    b.lathe('rubber', srgb(0x1C1A20), [(r * 0.7, -width / 2), (r, -width * 0.36), (r, width * 0.36), (r * 0.7, width / 2)], center=(x, y, r), steps=16, axis='X')
    side = 1 if x > 0 else -1
    b.lathe('chrome', STEEL, [(r * 0.68, side * width * 0.46), (r * 0.3, side * width * 0.56), (0, side * width * 0.5)][::side], center=(x, y, r), steps=12, axis='X')
