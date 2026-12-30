"""The hall of the aquarium with its shops and shows, and what stands on the sea bed around it.

Run: /Applications/Blender.app/Contents/MacOS/Blender -b -P art/oceanarium.py -- [preview] [names]
Fronts face -Y with the origin on the ground in the middle of the front, unless a model says otherwise.
"""
import math
import random
import sys
from pathlib import Path

import bpy
from mathutils import Euler, Matrix, Vector

sys.path.insert(0, str(Path(__file__).parent))
import kit  # noqa: E402
import oceanarium_signs as signs  # noqa: E402
from facade import GOLD, IRON, PANE, STEEL, Atlas, block, shade  # noqa: E402
from kit import Build, srgb  # noqa: E402

PREVIEW = Path('/tmp/rr-art/oceanarium')
ARGUMENTS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
ATLAS = Atlas('oceanarium_signs', signs.uv)
picture, front = ATLAS.picture, ATLAS.front

WHITE = srgb(0xF2F6F4)
TEAL = srgb(0x6BFBEF)
PINK = srgb(0xFF6AC0)
WARM = srgb(0xFFC98A)
CORAL = srgb(0xFF7A74)
SEA = srgb(0x1E96AC)
DEEP = srgb(0x0C3A5C)
SUN = srgb(0xFFCE3C)
ICE = srgb(0xCFECF6)
INK = srgb(0x141A36)
TIMBER = srgb(0x9A6B47)
DARK_WOOD = srgb(0x4E3628)
WRECK = srgb(0x5C4634)
STONE = srgb(0xB9B49A)
COPPER = srgb(0xB87A4A)

# The cross-section of the hall. `src/headroom.ts` has the same numbers, and stretches the ribs where the track rises.
LEFT, RIGHT, APEX, POWER = -4.6, 10.8, 10.4, 2.8
FLOOR = -0.48


def arch(steps: int) -> list[tuple[float, float]]:
    """The way along a rib, from below the sand on the left over the roof to the floor of the gallery."""
    middle, half = (LEFT + RIGHT) / 2, (RIGHT - LEFT) / 2
    points = []
    for i in range(steps + 1):
        a = math.pi * i / steps
        c, s = math.cos(a), math.sin(a)
        points.append((middle - math.copysign(abs(c) ** (2 / POWER), c) * half, APEX * max(0.0, s) ** (2 / POWER)))
    return [(LEFT, -4.4), (LEFT, -2.0), *points, (RIGHT, FLOOR - 0.1)]


def build_rib(name: str, light) -> bpy.types.Object:
    """One rib of the hall: a slim white bow outside of the glass, with a line of light along its inner edge."""
    b = Build(name)
    path = [Vector((x, 0, z)) for x, z in arch(46)]
    # Close to both feet the bow is steep, so points lie closer together there than they need to.
    path = [p for i, p in enumerate(path) if i in (0, len(path) - 1) or (p - path[i - 1]).length > 0.05]
    rows, line = [], []
    for i, p in enumerate(path):
        way = (path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]).normalized()
        out = Vector((-way.z, 0, way.x))
        rows.append([p + out * depth + Vector((0, y, 0)) for depth, y in ((-0.02, -0.08), (-0.02, 0.08), (0.08, 0.15), (0.24, 0.13), (0.24, -0.13), (0.08, -0.15))])
        line.append(p - out * 0.045)
    b.loft('gloss', WHITE, rows)
    b.tube('lamp', light, line, 0.03, steps=5)
    # Clamps that hold the panes.
    for i in range(5, len(path) - 4, 5):
        way = (path[i + 1] - path[i - 1]).normalized()
        out = Vector((-way.z, 0, way.x))
        b.box('steel', STEEL, path[i] + out * 0.09, (0.34, 0.4, 0.07), bevel=0, rotate=(0, -math.atan2(way.z, way.x) + math.pi, 0))
    b.box('gloss', WHITE, (RIGHT + 0.02, 0, FLOOR + 0.16), (0.62, 0.62, 0.36), bevel=0.05)
    b.box('lamp', light, (RIGHT - 0.3, 0, FLOOR + 0.05), (0.03, 0.62, 0.05), bevel=0)
    return b.finish()


class placed:
    """Everything that is added inside of it stands at a place, turned and sized."""

    def __init__(self, b: Build, at, yaw: float = 0.0, size: float = 1.0, tilt=(0.0, 0.0)) -> None:
        self.b = b
        self.frame = Matrix.Translation(Vector(at)) @ Euler((tilt[0], tilt[1], yaw)).to_matrix().to_4x4() @ Matrix.Scale(size, 4)

    def __enter__(self) -> None:
        self.before = self.b.frame.copy()
        self.b.frame = self.before @ self.frame

    def __exit__(self, *_) -> None:
        self.b.frame = self.before


def disc(b: Build, finish: str, tint, center, r: float, steps: int = 18, uv=None) -> None:
    """A round plate that faces -Y, with a picture if `uv` is a region of the atlas."""
    ring = [(math.cos(2 * math.pi * i / steps), math.sin(2 * math.pi * i / steps)) for i in range(steps)]
    x, y, z = center
    corners = [(x + p * r, y, z + q * r) for p, q in ring]
    if uv is None:
        b.quad(finish, tint, corners)
        return
    u0, v0, u1, v1 = signs.uv(uv)
    b.quad(ATLAS.file, (1, 1, 1), corners, [((u0 + u1) / 2 + p * (u1 - u0) * 0.49, (v0 + v1) / 2 + q * (v1 - v0) * 0.49) for p, q in ring])


def ball(b: Build, finish: str, tint, center, r: float, steps: int = 10, squash: float = 1.0) -> None:
    b.lathe(finish, tint, [(r * math.sin(math.pi * i / 6), -r * squash * math.cos(math.pi * i / 6)) for i in range(7)], center=center, steps=steps)


def shades(b: Build, center, gap: float, wide: float, high: float) -> None:
    """Sunglasses that look toward -Y."""
    x, y, z = center
    for side in (-1, 1):
        b.box('gloss', SUN, (x + side * gap, y, z), (wide * 1.16, 0.04 + wide * 0.08, high * 1.24), bevel=high * 0.22, segments=1)
        b.box('gloss', INK, (x + side * gap, y - 0.02 - wide * 0.05, z), (wide, 0.04 + wide * 0.08, high), bevel=high * 0.2, segments=1)
    b.box('gloss', SUN, (x, y, z + high * 0.2), (gap * 2 - wide, 0.05, high * 0.2), bevel=0)


def skate(b: Build, at, yaw: float, size: float, tint, tilt=(0.0, 0.0)) -> None:
    """A roller skate whose toe points to -Y. Its ankle is at the origin."""
    with placed(b, at, yaw, size, tilt):
        b.box('gloss', tint, (0, 0.02, -0.1), (0.24, 0.3, 0.34), bevel=0.05, segments=1)
        b.box('gloss', tint, (0, -0.16, -0.24), (0.24, 0.46, 0.16), bevel=0.05, segments=1)
        b.box('metal', STEEL, (0, -0.1, -0.35), (0.14, 0.54, 0.06), bevel=0)
        for y in (-0.28, 0.1):
            b.lathe('gloss', srgb(0x28D6C4), [(0.05, -0.16), (0.1, -0.15), (0.1, 0.15), (0.05, 0.16)], center=(0, y, -0.45), steps=8, axis='X')


# -------------------------------------------------------------------- the gallery


def build_shop() -> bpy.types.Object:
    """The gift shop. An octopus has made itself comfortable on its roof, with a skate on every arm."""
    b = Build('octo_shop')
    half, deep, top = 3.2, 2.0, 2.45
    b.box('gloss', WHITE, (0, 0.35, 0.5), (2 * half, 0.7, 1.0), bevel=0.05)
    b.box('gloss', CORAL, (0, -0.005, 0.56), (2 * half - 0.2, 0.05, 0.34), bevel=0)
    b.box('lamp', PINK, (0, -0.01, 0.07), (2 * half - 0.2, 0.03, 0.05), bevel=0)
    b.box('timber', TIMBER, (0, 0.33, 1.03), (2 * half + 0.16, 0.84, 0.07), bevel=0.02, segments=1)
    b.box('plaster', srgb(0xFFE9CC), (0, deep, top / 2), (2 * half, 0.12, top), bevel=0)
    for side in (-1, 1):
        b.box('gloss', WHITE, (side * (half - 0.06), deep / 2, top / 2), (0.14, deep, top), bevel=0)
    for z in (1.12, 1.78):
        front(b, 'plush', 0, deep - 0.07, z, 6.0, 0.6)
    b.box('lamp', WARM, (0, deep - 0.35, top - 0.08), (5.6, 0.2, 0.05), bevel=0)
    # Two jars full of fish that are made of sugar, and a basket of soft whales.
    for x in (-2.75, 2.75):
        b.lathe('gloss', WHITE, [(0.24, 0), (0.24, 0.05)], center=(x, 0.3, 1.07), steps=10)
        front(b, 'jar', x, 0.08, 1.12, 0.46, 0.46)
        b.lathe('gloss', CORAL, [(0.26, 0), (0.26, 0.07), (0.05, 0.12)], center=(x, 0.3, 1.58), steps=10)
    for i in range(9):
        ball(b, 'cloth', (CORAL, SEA, SUN, srgb(0xA078E6), WHITE)[i % 5], (-1.7 + i * 0.42, 0.3 + 0.1 * (i % 2), 1.2), 0.15, 7)
    # The roof with the name.
    b.box('gloss', WHITE, (0, deep / 2 - 0.2, top + 0.52), (2 * half + 0.4, deep + 0.7, 1.05), bevel=0.12, segments=2)
    front(b, 'shop', 0, -0.57, top + 0.03, 6.2, 0.97)
    for i in range(13):
        ball(b, 'lamp', TEAL if i % 2 else PINK, (-half + 0.1 + i * (2 * half - 0.2) / 12, -0.6, top - 0.05), 0.06, 6)
    # The octopus.
    skin, dark = srgb(0xFF6E78), srgb(0xE2506A)
    x, y, z = 0.0, 0.75, top + 1.0
    b.lathe('gloss', skin, [(0.0, -0.1), (0.9, 0.0), (0.98, 0.35), (1.16, 0.95), (1.05, 1.5), (0.66, 1.92), (0.0, 2.1)], center=(x, y, z), steps=20)
    shades(b, (x, y - 1.12, z + 1.02), 0.37, 0.56, 0.36)
    b.tube('gloss', INK, [(x + 0.36 * math.sin(a), y - 1.03 - 0.03 * math.cos(a), z + 0.62 - 0.16 * math.cos(a)) for a in (-1.1 + 0.275 * i for i in range(9))], 0.03, steps=5)
    boots = (SUN, srgb(0x5AC8FA), WHITE, srgb(0x966EF0))
    for k, (ex, reach, down) in enumerate(((-3.05, -0.72, 0.62), (-2.35, -0.74, 0.86), (2.35, -0.74, 0.86), (3.05, -0.72, 0.62))):
        way = 1 if ex > 0 else -1
        path = [(x + way * 0.5, y - 0.4, z + 0.18), (x + ex * 0.5, y - 0.8, z + 0.42), (ex, -0.45, z + 0.24), (ex + way * 0.06, reach, z - 0.25), (ex, reach - 0.06, z - down - 0.55)]
        b.tube('gloss', skin if k % 2 else dark, smooth_path(path, 5), lambda t: 0.25 - 0.13 * t, steps=9)
        skate(b, (ex, reach - 0.06, z - down - 0.6), 0.5 * way, 1.05, boots[k])
    for k, (ex, ey, high) in enumerate(((-1.55, -0.25, 1.15), (1.55, -0.25, 0.8), (-2.2, 1.5, 0.7), (2.2, 1.5, 1.25))):
        way = 1 if ex > 0 else -1
        path = [(x + way * 0.5, y, z + 0.16), (x + ex * 0.7, (y + ey) / 2, z + 0.18), (ex, ey, z + 0.3), (ex + way * 0.35, ey, z + high * 0.75), (ex + way * 0.2, ey, z + high)]
        b.tube('gloss', dark if k % 2 else skin, smooth_path(path, 5), lambda t: 0.24 - 0.13 * t, steps=9)
        skate(b, (ex + way * 0.18, ey, z + high + 0.05), 0.9 * way, 1.0, boots[(k + 2) % 4], (0, 2.7 * way))
    return b.finish()


def smooth_path(points, cuts: int) -> list[Vector]:
    """A soft curve through some points."""
    p = [Vector(v) for v in points]
    p = [p[0] * 2 - p[1], *p, p[-1] * 2 - p[-2]]
    out = []
    for i in range(1, len(p) - 2):
        for k in range(cuts):
            t = k / cuts
            a, c, d, e = p[i - 1], p[i], p[i + 1], p[i + 2]
            out.append(c + 0.5 * t * (d - a + t * (2 * a - 5 * c + 4 * d - e + t * (3 * (c - d) + e - a))))
    return [*out, p[-2]]


def build_sushi() -> bpy.types.Object:
    """A sushi bar was perhaps not the best idea here. It has closed."""
    b = Build('sushi_bar')
    half, deep, top = 2.3, 1.7, 2.35
    b.box('timber', TIMBER, (0, 0.3, 0.52), (2 * half, 0.6, 1.04), bevel=0.02, segments=1)
    for i in range(12):
        b.box('timber', shade(TIMBER, 0.72), (-half + 0.2 + i * (2 * half - 0.4) / 11, -0.015, 0.5), (0.05, 0.04, 0.9), bevel=0)
    b.box('timber', DARK_WOOD, (0, 0.28, 1.07), (2 * half + 0.2, 0.78, 0.07), bevel=0.02, segments=1)
    b.box('timber', shade(TIMBER, 0.6), (0, deep, top / 2), (2 * half, 0.1, top), bevel=0)
    for x in (-half + 0.08, half - 0.08):
        b.box('timber', DARK_WOOD, (x, 0.05, top / 2), (0.14, 0.14, top), bevel=0)
        b.box('timber', DARK_WOOD, (x, deep - 0.05, top / 2), (0.14, 0.14, top), bevel=0)
        b.lathe('lamp', srgb(0xF2503A), [(0.12, -0.24), (0.2, -0.1), (0.2, 0.1), (0.12, 0.24)], center=(x, -0.5, top - 0.35), steps=10)
    front(b, 'sushi', 0, -0.36, top + 0.02, 4.4, 0.69)
    b.box('timber', DARK_WOOD, (0, -0.3, top + 0.36), (4.6, 0.09, 0.78), bevel=0)
    for y0, z0, y1, z1 in ((-0.75, top + 0.62, 0.7, top + 1.1), (0.7, top + 1.1, 2.1, top + 0.62)):
        corners = [(-half - 0.4, y0, z0), (half + 0.4, y0, z0), (half + 0.4, y1, z1), (-half - 0.4, y1, z1)]
        b.quad('corrugated', srgb(0x35608A), corners)
        b.quad('timber', DARK_WOOD, [(x, y, z - 0.05) for x, y, z in corners][::-1])
    # The curtain, the note, and stools that are up already.
    for i in range(6):
        x0 = -2.0 + i * 0.68
        b.quad('cloth', srgb(0x2A4A9A) if i % 2 else srgb(0x3458B0), [(x0, -0.3, top - 0.5), (x0 + 0.62, -0.3, top - 0.5), (x0 + 0.62, -0.3, top), (x0, -0.3, top)])
    front(b, 'closed', 0.1, -0.42, 1.12, 1.5, 0.94)
    for x in (-1.75, -1.15, 1.35, 1.9):
        b.lathe('cloth', srgb(0xC23A3A), [(0.2, 0), (0.2, 0.08)], center=(x, 0.3, 1.11), steps=10)
        b.tube('metal', STEEL, [(x, 0.3, 1.19), (x, 0.3, 1.72)], 0.03, steps=5)
        b.lathe('metal', STEEL, [(0.16, 0), (0.16, 0.03)], center=(x, 0.3, 1.72), steps=8)
    return b.finish()


def penguin(b: Build, at, yaw: float = 0.0, size: float = 1.0, cool: bool = False, tilt=(0.0, 0.0)) -> None:
    """One penguin that looks toward -Y, 0.76 m tall."""
    black, orange = srgb(0x1E2638), srgb(0xFFA032)
    with placed(b, at, yaw, size, tilt):
        b.lathe('hide', black, [(0.0, 0.03), (0.15, 0.06), (0.2, 0.24), (0.165, 0.44), (0.112, 0.54), (0.125, 0.64), (0.085, 0.73), (0.0, 0.76)], steps=9)
        b.lathe('hide', WHITE, [(0.0, 0.05), (0.12, 0.08), (0.165, 0.24), (0.125, 0.42), (0.0, 0.52)], center=(0, -0.05, 0), steps=9)
        b.lathe('hide', orange, [(0.0, -0.11), (0.032, 0)], center=(0, -0.1, 0.625), steps=5, axis='Y')
        for side in (-1, 1):
            b.box('hide', black, (side * 0.205, 0.0, 0.32), (0.035, 0.11, 0.3), bevel=0.012, segments=1, rotate=(0, side * -0.28, 0))
            if cool:
                skate(b, (side * 0.085, -0.02, 0.1), 0, 0.42, CORAL)
            else:
                b.box('hide', orange, (side * 0.075, -0.07, 0.02), (0.09, 0.16, 0.035), bevel=0.01, segments=1)
                ball(b, 'gloss', WHITE, (side * 0.052, -0.098, 0.66), 0.022, 6)
                ball(b, 'gloss', INK, (side * 0.053, -0.116, 0.66), 0.012, 5)
        if cool:
            shades(b, (0, -0.112, 0.66), 0.052, 0.085, 0.05)


def build_penguin() -> bpy.types.Object:
    b = Build('penguin')
    penguin(b, (0, 0, 0))
    return b.finish()


def build_penguin_house() -> bpy.types.Object:
    """An island of ice behind a low wall, with a slide. The boss sits on top."""
    b = Build('penguin_house')
    rng = random.Random(4)

    def floe(x: float, y: float, r: float, z0: float, z1: float, steps: int = 7, tint=ICE) -> None:
        rows = []
        for share, z in ((1.0, z0), (1.02, z0 + (z1 - z0) * 0.7), (0.78, z1)):
            rows.append([(x + math.cos(2 * math.pi * k / steps + r) * r * share * rng.uniform(0.86, 1.1), y + math.sin(2 * math.pi * k / steps + r) * r * share * 0.72 * rng.uniform(0.9, 1.08), z + rng.uniform(-0.03, 0.03)) for k in range(steps)])
        b.loft('gloss', shade(tint, rng.uniform(0.9, 1.05)), rows, smooth=False)

    half, deep = 3.6, 2.2
    for x0, x1, y0, y1 in ((-half, half, 0, 0.16), (-half, -half + 0.16, 0, deep), (half - 0.16, half, 0, deep)):
        block(b, 'gloss', WHITE, x0, x1, y0, y1, 0, 0.52)
    b.box('lamp', TEAL, (0, -0.012, 0.44), (2 * half - 0.1, 0.03, 0.05), bevel=0)
    b.tube('chrome', STEEL, [(-half + 0.08, deep, 0.78), (-half + 0.08, 0.08, 0.78), (half - 0.08, 0.08, 0.78), (half - 0.08, deep, 0.78)], 0.03, steps=6)
    for x in (-half + 0.08, -1.2, 1.2, half - 0.08):
        b.tube('chrome', STEEL, [(x, 0.08, 0.5), (x, 0.08, 0.78)], 0.022, steps=5)
    b.quad('gloss', srgb(0x2FB8D6), [(-half + 0.1, 0.12, 0.4), (half - 0.1, 0.12, 0.4), (half - 0.1, deep, 0.4), (-half + 0.1, deep, 0.4)])
    for x, y, r, high in ((1.9, 1.45, 1.45, 0.8), (2.35, 1.6, 0.95, 1.35), (2.5, 1.7, 0.6, 1.85), (-0.4, 1.7, 0.95, 0.66), (-2.4, 1.5, 1.0, 0.72), (0.35, 0.72, 0.42, 0.52), (-1.35, 0.75, 0.36, 0.5)):
        floe(x, y, r, 0.2, high)
    # The slide from the top into the water.
    rows = []
    for i in range(11):
        t = i / 10
        c = Vector((2.35 - 2.6 * t, 1.55 - 0.75 * math.sin(math.pi * t * 0.9), 1.9 - 1.42 * (1 - (1 - t) ** 1.6)))
        rows.append([c + Vector((0, dy, dz)) for dy, dz in ((-0.3, 0.2), (-0.26, -0.02), (0, -0.08), (0.26, -0.02), (0.3, 0.2), (0.34, 0.16), (0.28, -0.1), (0, -0.16), (-0.28, -0.1), (-0.34, 0.16))])
    b.loft('gloss', srgb(0x8AD8F0), rows)
    # An igloo.
    b.lathe('plaster', WHITE, [(0.78, 0), (0.72, 0.34), (0.5, 0.62), (0.0, 0.78)], center=(-2.4, 1.6, 0.68), steps=12)
    disc(b, 'paint', INK, (-2.4, 0.84, 0.88), 0.26, 12)
    for x, y, z, yaw, size, cool in ((2.52, 1.62, 1.84, 0.25, 1.15, True), (1.2, 1.1, 0.8, -0.4, 1.0, False), (1.62, 0.95, 0.8, 0.5, 0.9, False), (-0.6, 1.45, 0.66, 0.1, 1.05, False), (-0.15, 1.7, 0.66, 0.9, 0.95, False), (-1.75, 1.2, 0.72, -0.6, 1.0, False), (0.35, 0.72, 0.52, 0.0, 0.9, False)):
        penguin(b, (x, y, z), yaw, size, cool)
    # One is on its way down.
    penguin(b, (0.95, 0.9, 1.02), 1.5, 0.9, False, (0.0, -1.1))
    for x in (-1.35, 1.35):
        b.tube('metal', STEEL, [(x, deep - 0.05, 0.4), (x, deep - 0.05, 3.1)], 0.05, steps=6)
    b.box('gloss', WHITE, (0, deep - 0.12, 2.68), (2.96, 0.1, 0.98), bevel=0.03)
    front(b, 'penguins', 0, deep - 0.18, 2.24, 2.82, 0.88)
    return b.finish()


def build_bones() -> bpy.types.Object:
    """A whale without its flesh, hung from the roof. It swims toward +X. The middle of its spine is the origin."""
    b = Build('whale_bones')
    bone = srgb(0xEFE6D0)

    def spine(x: float) -> float:
        return 0.32 * math.cos(x * 0.3) - 0.3

    for i in range(27):
        x = -6.4 + i * 0.36
        size = 0.55 + 0.45 * min(1.0, (x + 6.8) / 4.5)
        b.box('plaster', bone, (x, 0, spine(x)), (0.24, 0.3 * size, 0.28 * size), bevel=0)
        b.box('plaster', bone, (x - 0.05, 0, spine(x) + 0.3 * size), (0.12, 0.05, 0.4 * size), bevel=0)
        if x < 1:
            b.box('plaster', bone, (x, 0, spine(x)), (0.1, 0.95 * size, 0.06), bevel=0)
    for i in range(11):
        x = -0.6 + i * 0.36
        wide, deep = 1.05 * math.sin(math.pi * (i + 2.2) / 14.5), 1.75 * math.sin(math.pi * (i + 2.4) / 15)
        for side in (-1, 1):
            b.tube('plaster', bone, [(x, side * 0.12, spine(x)), (x - 0.06, side * wide * 0.86, spine(x) - deep * 0.2), (x - 0.16, side * wide, spine(x) - deep * 0.56), (x - 0.3, side * wide * 0.62, spine(x) - deep * 0.94)], lambda t: 0.055 - 0.025 * t, steps=5)
    # The skull with both jaws.
    b.loft('plaster', bone, [[(x, -w, z - h), (x, w, z - h), (x, w * 0.8, z + h), (x, -w * 0.8, z + h)] for x, w, z, h in ((3.2, 0.34, 0.02, 0.3), (3.7, 0.72, 0.0, 0.42), (4.2, 0.62, -0.06, 0.32), (5.4, 0.3, -0.2, 0.16), (6.9, 0.07, -0.5, 0.05))])
    for side in (-1, 1):
        b.tube('plaster', bone, smooth_path([(3.6, side * 0.72, -0.35), (4.4, side * 0.98, -0.72), (5.6, side * 0.76, -0.98), (6.75, side * 0.1, -0.86)], 4), 0.09, steps=6)
        # The hand inside of the flipper.
        for k in range(4):
            b.tube('plaster', bone, [(2.9, side * 0.75, -0.75), (2.5 - 0.1 * k, side * 1.25, -1.2 - 0.05 * k), (1.7 - 0.24 * k, side * (1.75 - 0.05 * k), -1.62 + 0.13 * k)], lambda t: 0.055 - 0.03 * t, steps=4)
    for k in (-1, 1):
        b.box('plaster', bone, (-6.75, k * 0.4, spine(-6.5)), (0.3, 0.8, 0.05), bevel=0, rotate=(0, 0, k * 0.45))
    for x in (-4.6, -0.6, 3.6):
        for side in (-1, 1):
            b.tube('rubber', IRON, [(x, side * 0.08, spine(x) + 0.2), (x, side * 0.9, 3.3)], 0.014, steps=3)
    # What it says about itself hangs below its chin.
    for y in (-0.9, 0.9):
        b.tube('rubber', IRON, [(5.6, y * 0.8, -0.98), (5.6, y, -1.5)], 0.012, steps=3)
    b.box('gloss', DEEP, (5.6, 0, -1.8), (0.06, 2.2, 0.7), bevel=0)
    picture(b, 'bones', (5.64, -1.05, -2.12), (0, 1, 0), (0, 0, 1), 2.1, 0.656)
    picture(b, 'bones', (5.56, 1.05, -2.12), (0, -1, 0), (0, 0, 1), 2.1, 0.656)
    return b.finish()


def build_photo() -> bpy.types.Object:
    """A shark to have one's picture taken with. Its mouth is the way in."""
    b = Build('photo_shark')
    grey, pale = srgb(0x5C7C9C), srgb(0xE6EEF0)
    head = [(-1.6, 0.0), (1.6, 0.0), (1.75, 0.8), (1.6, 1.7), (1.1, 2.5), (0.45, 3.0), (0.0, 3.15), (-0.45, 3.0), (-1.1, 2.5), (-1.6, 1.7), (-1.75, 0.8)]
    b.slab('paint', grey, head, 0.24, center=(0, 0.4, 0.12), bevel=0.02)
    b.slab('paint', pale, [(x * 0.84, z * 0.72) for x, z in head], 0.06, center=(0, 0.26, 0.12), bevel=0)
    mouth = [(math.cos(a) * 1.12, 1.02 + math.sin(a) * (0.98 if math.sin(a) > 0 else 0.86)) for a in (2 * math.pi * i / 22 for i in range(22))]
    b.slab('paint', srgb(0x8A1E34), mouth, 0.05, center=(0, 0.2, 0.12), bevel=0)
    b.tube('gloss', srgb(0xF28AA0), [(x * 1.03, 0.16, z + 0.12) for x, z in [*mouth, mouth[0]]], 0.09, steps=6, caps=False)
    for x, z in mouth:
        inward = Vector((-x, 0, 1.02 - z)).normalized()
        side = Vector((-inward.z, 0, inward.x)) * 0.11
        root = Vector((x, 0.1, z + 0.12))
        b.quad('gloss', WHITE, [root - side, root + side, root + inward * 0.32][::-1])
    for side in (-1, 1):
        ball(b, 'gloss', WHITE, (side * 0.95, 0.26, 2.4), 0.17, 10)
        ball(b, 'gloss', INK, (side * 0.93, 0.13, 2.4), 0.09, 8)
        b.slab('paint', grey, [(0, 0), (0.95, -0.35), (0.2, 0.75)][::side] if side > 0 else [(0, 0), (-0.2, 0.75), (-0.95, -0.35)], 0.12, center=(side * 1.6, 0.42, 0.75), bevel=0)
    b.box('gloss', WHITE, (0, -0.35, 0.08), (2.6, 1.1, 0.16), bevel=0.04)
    b.box('lamp', PINK, (0, -0.91, 0.07), (2.5, 0.03, 0.05), bevel=0)
    b.box('gloss', WHITE, (2.25, 0.3, 1.95), (1.56, 0.08, 0.86), bevel=0.02, segments=1)
    front(b, 'photo', 2.25, 0.25, 1.57, 1.48, 0.74)
    b.tube('metal', STEEL, [(2.25, 0.34, 0), (2.25, 0.34, 1.55)], 0.05, steps=6)
    return b.finish()


def build_wall() -> bpy.types.Object:
    """A wall of light with the star of the house on it."""
    b = Build('octo_wall')
    b.box('gloss', WHITE, (0, 0.16, 1.86), (4.5, 0.26, 2.92), bevel=0.06)
    front(b, 'mural', 0, 0.02, 0.52, 4.26, 2.66)
    for z in (0.42, 3.28):
        b.box('lamp', PINK if z > 1 else TEAL, (0, 0.03, z), (4.3, 0.05, 0.05), bevel=0)
    for x in (-1.7, 1.7):
        b.box('metal', IRON, (x, 0.3, 0.2), (0.3, 0.9, 0.4), bevel=0.02, segments=1)
        b.box('metal', IRON, (x * 1.56, 0.1, 0.62), (0.5, 0.44, 1.24), bevel=0.03, segments=1)
        for z, r in ((0.36, 0.17), (0.86, 0.13)):
            b.lathe('rubber', srgb(0x2C3444), [(r, -0.03), (r * 0.4, 0.02), (0, 0.0)], center=(x * 1.56, -0.13, z), steps=12, axis='Y')
    return b.finish()


def build_screen() -> bpy.types.Object:
    """A pillar with a screen on both sides, which face along the gallery."""
    b = Build('screen_pillar')
    b.box('gloss', WHITE, (0, 0, 1.22), (1.2, 0.24, 2.2), bevel=0.08)
    b.lathe('metal', STEEL, [(0.62, 0), (0.58, 0.07), (0.2, 0.12)], steps=16)
    front(b, 'screen_a', 0, -0.125, 1.02, 1.08, 1.08)
    picture(b, 'screen_b', (0.54, 0.125, 1.02), (-1, 0, 0), (0, 0, 1), 1.08, 1.08)
    front(b, 'route', 0, -0.125, 0.36, 0.56, 0.56)
    picture(b, 'route', (0.28, 0.125, 0.36), (-1, 0, 0), (0, 0, 1), 0.56, 0.56)
    b.box('lamp', TEAL, (0, 0, 2.33), (1.0, 0.1, 0.05), bevel=0)
    return b.finish()


def build_bench() -> bpy.types.Object:
    """A bench like a wave, with light under it."""
    b = Build('wave_bench')
    rows = []
    for i in range(19):
        t = i / 18
        x, y = -1.45 + 2.9 * t, 0.16 * math.sin(2 * math.pi * t)
        rows.append([(x, y - 0.27, 0.38), (x, y + 0.27, 0.38), (x, y + 0.3, 0.44), (x, y + 0.27, 0.48), (x, y - 0.27, 0.48), (x, y - 0.3, 0.44)])
    b.loft('gloss', WHITE, rows)
    for x in (-1.0, 0.0, 1.0):
        b.box('gloss', SEA, (x, 0.16 * math.sin(math.pi * (x + 1.45) / 1.45), 0.19), (0.16, 0.4, 0.38), bevel=0.02, segments=1)
    b.tube('lamp', TEAL, [(x, y - 0.24, 0.36) for x, y in ((-1.4 + 2.8 * i / 12, 0.16 * math.sin(2 * math.pi * i / 12)) for i in range(13))], 0.02, steps=4)
    return b.finish()


def jelly_shade(b: Build, x: float, y: float, z: float, r: float, tint) -> None:
    """A parasol in the shape of a jellyfish."""
    b.lathe('cloth', tint, [(r, 0.0), (r * 0.96, r * 0.18), (r * 0.7, r * 0.46), (r * 0.3, r * 0.6), (0.0, r * 0.63)], center=(x, y, z), steps=14)
    b.lathe('cloth', shade(tint, 0.7), [(0.0, r * 0.5), (r * 0.66, r * 0.38), (r * 0.97, 0.0)], center=(x, y, z), steps=14)
    for i in range(14):
        a = 2 * math.pi * i / 14
        px, py = x + math.cos(a) * r * 0.97, y + math.sin(a) * r * 0.97
        b.tube('lamp', TEAL if i % 2 else PINK, [(px, py, z + 0.02), (px * 0.99 + x * 0.01, py * 0.99 + y * 0.01, z - 0.2 - 0.12 * (i % 3))], 0.014, steps=3)


def build_table() -> bpy.types.Object:
    b = Build('blub_table')
    b.lathe('gloss', WHITE, [(0.3, 0), (0.28, 0.04), (0.05, 0.08), (0.05, 0.7), (0.46, 0.72), (0.46, 0.76)], steps=14)
    b.tube('metal', STEEL, [(0, 0, 0.7), (0, 0, 2.6)], 0.025, steps=5)
    jelly_shade(b, 0, 0, 2.05, 1.05, srgb(0xFF9AD8))
    for x, y in ((-0.85, 0.1), (0.8, -0.2)):
        b.lathe('gloss', CORAL, [(0.2, 0), (0.18, 0.03), (0.04, 0.06), (0.04, 0.42), (0.2, 0.44), (0.2, 0.5)], center=(x, y, 0), steps=10)
    for x, y in ((0.18, 0.12), (-0.2, -0.1)):
        b.lathe('gloss', srgb(0x5AC8FA), [(0.05, 0), (0.07, 0.16)], center=(x, y, 0.76), steps=8)
    return b.finish()


def build_cafe() -> bpy.types.Object:
    """Coffee, and a menu that has got shorter."""
    b = Build('blub_bar')
    half, top = 2.2, 2.3
    b.box('gloss', SEA, (0, 0.35, 0.52), (2 * half, 0.7, 1.04), bevel=0.05)
    for i in range(9):
        disc(b, 'lamp', shade(TEAL, 0.5) if i % 2 else shade(PINK, 0.5), (-1.9 + i * 0.475, -0.012, 0.32 + 0.3 * abs(math.sin(i * 1.7))), 0.08 + 0.05 * (i % 3), 10)
    b.box('gloss', WHITE, (0, 0.33, 1.07), (2 * half + 0.14, 0.84, 0.07), bevel=0.02, segments=1)
    b.box('plaster', DEEP, (0, 1.6, top / 2), (2 * half, 0.1, top), bevel=0)
    for x in (-half + 0.08, half - 0.08):
        b.tube('chrome', STEEL, [(x, 0.1, 1.05), (x, 0.1, top)], 0.05, steps=8)
    b.box('gloss', WHITE, (0, 0.55, top + 0.4), (2 * half + 0.3, 2.3, 0.8), bevel=0.1)
    front(b, 'cafe', 0, -0.615, top + 0.07, 4.2, 0.656)
    front(b, 'menu', -1.05, 1.54, 0.95, 1.4, 1.14)
    b.box('lamp', WARM, (0, 0.3, top - 0.03), (3.8, 0.12, 0.04), bevel=0)
    b.box('chrome', STEEL, (1.2, 0.5, 1.36), (0.8, 0.46, 0.5), bevel=0.04)
    b.box('gloss', CORAL, (1.2, 0.26, 1.46), (0.7, 0.04, 0.2), bevel=0)
    for i in range(4):
        b.lathe('gloss', WHITE, [(0.05, 0), (0.07, 0.1)], center=(-1.7 + i * 0.24, 0.3, 1.1), steps=8)
    return b.finish()


def build_plinth(name: str, sheet: str) -> bpy.types.Object:
    """Four metres of the foot of the glass, with panels that introduce whoever swims behind it."""
    b = Build(name)
    b.box('gloss', WHITE, (0, 0.14, 0.24), (4.0, 0.28, 0.48), bevel=0)
    b.box('lamp', TEAL, (0, -0.012, 0.05), (4.0, 0.03, 0.04), bevel=0)
    low, high = Vector((0, -0.12, 0.5)), Vector((0, 0.2, 0.88))
    up = (high - low).normalized()
    b.quad('gloss', WHITE, [(-1.96, high.y + 0.02, high.z + 0.01), (1.96, high.y + 0.02, high.z + 0.01), (1.96, low.y + 0.02, low.z - 0.03), (-1.96, low.y + 0.02, low.z - 0.03)])
    b.quad('gloss', DEEP, [(-1.96, low.y, low.z), (1.96, low.y, low.z), (1.96, high.y, high.z), (-1.96, high.y, high.z)])
    out = Vector((0, -up.z, up.y)) * 0.01
    corner = low + out + up * 0.02
    picture(b, sheet, (-1.86, corner.y, corner.z), (1, 0, 0), up, 3.72, 0.46)
    for x in (-1.9, 1.9):
        b.box('gloss', WHITE, (x, 0.08, 0.6), (0.06, 0.2, 0.34), bevel=0)
    return b.finish()


def build_posters() -> bpy.types.Object:
    b = Build('poster_stand')
    b.box('gloss', WHITE, (0, 0.06, 1.32), (2.9, 0.08, 1.06), bevel=0.02, segments=1)
    for i, name in enumerate(('poster_a', 'poster_b', 'poster_c')):
        front(b, name, -0.94 + i * 0.94, 0.015, 0.89, 0.86, 0.86)
    for x in (-1.3, 1.3):
        b.box('metal', STEEL, (x, 0.12, 0.6), (0.06, 0.06, 1.2), bevel=0)
        b.box('metal', STEEL, (x, 0.12, 0.03), (0.08, 0.7, 0.05), bevel=0)
    return b.finish()


# ------------------------------------------------------------------- at the gaps


def build_pool_wall(name: str, marks: bool) -> bpy.types.Object:
    """3.5 m of the wall between the pool and the gallery. The floor of the gallery is its origin, and it reaches below the water."""
    b = Build(name)
    half, low = 1.75, -3.5
    b.box('gloss', WHITE, (0, 0.2, -0.05), (2 * half, 0.5, 0.12), bevel=0)
    b.box('lamp', TEAL, (0, 0.02, -0.16), (2 * half, 0.04, 0.05), bevel=0)
    b.quad('gloss', srgb(0x0F6C86), [(-half, 0.05, low), (half, 0.05, low), (half, 0.05, -0.1), (-half, 0.05, -0.1)])
    # Tiles in waves.
    for i in range(7):
        for k in range(6):
            x0, z0 = -half + i * 0.5, -0.72 - k * 0.5
            wave = math.sin((x0 + 0.25) / half * math.pi + k * 0.9)
            tint = WHITE if wave > 0.62 else srgb(0x2FB4C0) if wave > -0.1 else srgb(0x14809A)
            b.quad('gloss', tint, [(x0 + 0.012, 0.035, z0 + 0.012), (x0 + 0.488, 0.035, z0 + 0.012), (x0 + 0.488, 0.035, z0 + 0.488), (x0 + 0.012, 0.035, z0 + 0.488)])
    if marks:
        front(b, 'depth', 0, 0.02, -3.06, 0.86, 2.75)
    else:
        disc(b, '', None, (0, 0.012, -1.45), 0.62, 20, 'jar')
        b.tube('chrome', STEEL, [(math.cos(a) * 0.66, 0.0, -1.45 + math.sin(a) * 0.66) for a in (2 * math.pi * i / 20 for i in range(21))], 0.07, steps=6, caps=False)
    return b.finish()


def build_rail() -> bpy.types.Object:
    """Two metres of railing. Its middle is the origin, and the game stretches it to fit."""
    b = Build('hall_rail')
    b.box('gloss', WHITE, (0, 0, 0.05), (2.0, 0.2, 0.1), bevel=0)
    b.box('lamp', TEAL, (0, -0.1, 0.09), (2.0, 0.02, 0.03), bevel=0)
    b.tube('chrome', STEEL, [(-1.0, 0, 1.0), (1.0, 0, 1.0)], 0.035, steps=6, caps=False)
    for z in (0.3, 0.5, 0.7):
        b.tube('chrome', STEEL, [(-1.0, 0, z), (1.0, 0, z)], 0.012, steps=4, caps=False)
    for x in (-0.5, 0.5):
        b.box('chrome', STEEL, (x, 0, 0.55), (0.05, 0.05, 0.92), bevel=0)
    return b.finish()


def build_post() -> bpy.types.Object:
    """Bubbles of light on a post, at the end of that railing."""
    b = Build('hall_post')
    b.lathe('gloss', WHITE, [(0.13, 0), (0.12, 0.08), (0.05, 0.14), (0.05, 1.12), (0.1, 1.16)], steps=10)
    for z, r, x in ((1.32, 0.17, 0.0), (1.58, 0.12, 0.05), (1.75, 0.08, -0.03), (1.88, 0.05, 0.02)):
        ball(b, 'lamp', TEAL if r != 0.12 else PINK, (x, 0, z), r, 9)
    return b.finish()


def build_name() -> bpy.types.Object:
    """Hangs below the edge where the track goes on. Its upper edge is the origin."""
    b = Build('hall_name')
    b.box('gloss', DEEP, (0, 0, -0.28), (6.6, 0.1, 0.56), bevel=0.012)
    front(b, 'edge', 0, -0.056, -0.52, 6.4, 0.49)
    b.box('lamp', TEAL, (0, -0.02, -0.58), (6.4, 0.06, 0.04), bevel=0)
    return b.finish()


def build_fin() -> bpy.types.Object:
    """What one sees of a shark in the pool. It swims toward -Y, and the water is at its origin."""
    b = Build('shark_fin')
    grey = srgb(0x5A7088)
    rows = []
    for z, y0, y1, w in ((-0.35, -0.5, 0.62, 0.09), (0.0, -0.32, 0.5, 0.07), (0.34, -0.02, 0.44, 0.04), (0.62, 0.3, 0.52, 0.012)):
        middle = (y0 + y1) / 2
        rows.append([(0, y0, z), (w, middle, z), (0, y1, z), (-w, middle, z)])
    b.loft('hide', grey, rows)
    for y, z, h in ((1.35, -0.1, 0.3),):
        b.loft('hide', grey, [[(0, y - 0.16, z), (0.03, y, z), (0, y + 0.16, z), (-0.03, y, z)], [(0, y + 0.1, z + h), (0.008, y + 0.14, z + h), (0, y + 0.18, z + h), (-0.008, y + 0.14, z + h)]])
    for side in (-1, 1):
        b.quad('gloss', srgb(0xD6F2F6), [(side * 0.05, -0.36, 0.012), (side * 0.5, 0.95, 0.012), (side * 0.36, 0.98, 0.012), (side * 0.07, 0.1, 0.012)][::side])
    return b.finish()


def build_duck() -> bpy.types.Object:
    """Somebody has lost a duck. It has seen worse."""
    b = Build('rubber_duck')
    yellow = srgb(0xFFD02E)
    b.loft('gloss', yellow, [[(math.cos(a) * w, y + 0.0, z + math.sin(a) * h) for a in (2 * math.pi * k / 10 for k in range(10))] for y, w, z, h in ((0.36, 0.03, 0.24, 0.03), (0.26, 0.15, 0.12, 0.1), (0.05, 0.24, 0.08, 0.15), (-0.18, 0.2, 0.08, 0.14), (-0.3, 0.05, 0.1, 0.05))])
    ball(b, 'gloss', yellow, (0, -0.14, 0.38), 0.16, 10)
    b.lathe('gloss', srgb(0xFF8A2A), [(0.0, -0.13), (0.07, 0.0)], center=(0, -0.28, 0.35), steps=7, axis='Y')
    shades(b, (0, -0.29, 0.42), 0.07, 0.11, 0.065)
    return b.finish()


# --------------------------------------------------------------- on the sea bed


def build_castle() -> bpy.types.Object:
    """Every fish tank has a plastic castle. This is a large tank."""
    b = Build('tank_castle')
    pink, lilac, mint, blue = srgb(0xF29AB4), srgb(0xB49AE4), srgb(0x96DCC0), srgb(0x5C80D0)

    def tower(x: float, y: float, r: float, high: float, tint, cone: float) -> None:
        b.lathe('plaster', tint, [(r * 1.12, -1.2), (r, 0.5), (r * 0.94, high)], center=(x, y, 0), steps=12)
        b.lathe('plaster', shade(tint, 1.1), [(r * 1.12, high), (r * 1.18, high + 0.35)], center=(x, y, 0), steps=12)
        for i in range(8):
            a = 2 * math.pi * i / 8
            b.box('plaster', shade(tint, 1.1), (x + math.cos(a) * r * 1.05, y + math.sin(a) * r * 1.05, high + 0.52), (0.36, 0.36, 0.4), bevel=0, rotate=(0, 0, a))
        if cone:
            b.lathe('gloss', blue, [(r * 1.0, high + 0.35), (r * 0.5, high + 0.35 + cone * 0.52), (0.0, high + 0.35 + cone)], center=(x, y, 0), steps=12)
            ball(b, 'lamp', shade(SUN, 0.6), (x, y, high + 0.45 + cone), 0.13, 7)
        for k in range(int(high / 1.7)):
            for a in (-math.pi / 2 - 0.35, -math.pi / 2 + 1.1):
                px, py, pz = x + math.cos(a) * r * 0.99, y + math.sin(a) * r * 0.99, 1.4 + k * 1.6
                b.box('lamp', shade(WARM, 0.5), (px, py, pz), (0.32, 0.12, 0.55), bevel=0, rotate=(0, 0, a + math.pi / 2))

    b.box('plaster', shade(mint, 0.8), (0, 0.4, -0.6), (9.4, 4.4, 1.3), bevel=0.3, segments=1)
    gate = [(math.cos(math.pi * i / 10) * 1.15, 1.5 + math.sin(math.pi * i / 10) * 1.15) for i in range(11)]
    b.slab('plaster', pink, [(-3.3, 0), (-1.15, 0), *[(x, z) for x, z in reversed(gate)], (1.15, 0), (3.3, 0), (3.3, 3.7), (-3.3, 3.7)], 1.0, center=(0, 0.1, 0), bevel=0)
    for i in range(7):
        b.box('plaster', shade(pink, 1.1), (-3.0 + i, 0.1, 3.95), (0.55, 1.0, 0.5), bevel=0)
    b.tube('plaster', shade(pink, 1.14), [(x * 1.1, -0.42, z * 1.02) for x, z in gate], 0.17, steps=6)
    tower(-3.6, 0.3, 1.05, 4.9, lilac, 2.2)
    tower(3.6, 0.3, 1.15, 4.2, mint, 0.0)
    tower(1.1, 1.9, 1.25, 6.6, pink, 2.7)
    tower(-1.5, 2.1, 0.85, 5.4, mint, 1.9)
    b.box('timber', TIMBER, (2.15, -0.5, 1.8), (1.7, 0.1, 0.9), bevel=0.01, segments=1)
    front(b, 'castle', 2.15, -0.56, 1.39, 1.6, 0.8)
    for x, z, r in ((-4.6, 0.1, 0.5), (4.9, 0.1, 0.6), (-2.4, 0.05, 0.35)):
        ball(b, 'plaster', shade(mint, 0.9), (x, -0.9, z), r, 9, 0.7)
    return b.finish()


def build_chest() -> bpy.types.Object:
    """A chest full of gold, without its lid. The game opens and closes that."""
    b = Build('treasure_chest')
    b.box('timber', WRECK, (0, 0, 0.6), (2.6, 1.7, 1.2), bevel=0.03, segments=1)
    b.box('paint', srgb(0x1A1420), (0, 0, 1.205), (2.36, 1.46, 0.02), bevel=0)
    for x in (-1.0, 0.0, 1.0):
        b.box('chrome', GOLD, (x, 0, 0.6), (0.2, 1.76, 1.24), bevel=0)
    for z in (0.14, 1.12):
        b.box('chrome', GOLD, (0, 0, z), (2.68, 1.78, 0.14), bevel=0)
    rng = random.Random(7)
    b.lathe('chrome', GOLD, [(1.0, 0), (0.72, 0.22), (0.3, 0.36), (0.0, 0.4)], center=(0, 0, 1.12), steps=11)
    for _ in range(34):
        x, y = rng.uniform(-1.0, 1.0), rng.uniform(-0.6, 0.6)
        b.lathe('chrome', shade(GOLD, rng.uniform(0.85, 1.2)), [(0.13, 0), (0.13, 0.04)], center=(x, y, 1.2 + 0.32 * max(0, 1 - math.hypot(x / 1.1, y / 0.75))), steps=7)
    for x, y, tint in ((-0.5, -0.3, PINK), (0.45, -0.2, TEAL), (0.05, 0.25, srgb(0xB45AFF)), (0.7, 0.3, srgb(0xFF5A50))):
        ball(b, 'lamp', shade(tint, 0.55), (x, y, 1.55), 0.14, 6)
    b.box('chrome', GOLD, (0, -0.9, 0.92), (0.44, 0.1, 0.5), bevel=0.02, segments=1)
    for x, y in ((-1.9, -0.7), (1.7, -1.1), (-1.5, -1.3), (2.2, -0.3)):
        b.lathe('chrome', GOLD, [(0.2, 0), (0.2, 0.06)], center=(x, y, 0.06), steps=9)
    return b.finish()


def build_lid() -> bpy.types.Object:
    """The lid of that chest. Its hinge is the origin, and it runs along X."""
    b = Build('treasure_lid')
    arc = [(math.cos(math.pi * i / 10), math.sin(math.pi * i / 10)) for i in range(11)]
    rows = [[(x, -0.85 + c * 0.86, s * 0.62) for c, s in arc] for x in (-1.32, 1.32)]
    b.loft('timber', WRECK, rows, caps=False, closed=False)
    b.loft('timber', shade(WRECK, 0.6), [[(x, y, z * 0.88 - 0.01) for x, y, z in row] for row in rows[::-1]], caps=False, closed=False)
    for x in (-1.32, 1.32):
        cap = [(x, -0.85 + c * 0.86, s * 0.62) for c, s in arc]
        b.quad('timber', WRECK, cap if x > 0 else cap[::-1])
        b.quad('timber', shade(WRECK, 0.6), cap[::-1] if x > 0 else cap)
    for x in (-1.0, 0.0, 1.0):
        b.loft('chrome', GOLD, [[(x + dx, -0.85 + c * 0.885, s * 0.645) for c, s in arc] for dx in (-0.1, 0.1)], caps=False, closed=False)
    return b.finish()


def build_old_diver() -> bpy.types.Object:
    """A diver from the days of copper helmets. He means what his sign says."""
    b = Build('old_diver')
    canvas, lead = srgb(0xC9A878), srgb(0x5A5E68)
    for side in (-1, 1):
        b.tube('cloth', canvas, [(side * 0.34, 0, 1.75), (side * 0.42, -0.05, 1.0), (side * 0.44, 0, 0.3)], lambda t: 0.3 - 0.05 * t, steps=9)
        b.box('metal', lead, (side * 0.45, -0.12, 0.16), (0.42, 0.86, 0.32), bevel=0.06, segments=1)
    b.lathe('cloth', canvas, [(0.52, 1.5), (0.66, 1.9), (0.62, 2.5), (0.42, 2.8)], steps=12)
    b.box('metal', lead, (0, -0.58, 2.2), (0.6, 0.16, 0.5), bevel=0.03, segments=1)
    b.lathe('timber', DARK_WOOD, [(0.68, 1.66), (0.7, 1.8)], steps=12)
    b.lathe('metal', COPPER, [(0.6, 2.62), (0.64, 2.78), (0.46, 2.9)], steps=14)
    b.lathe('metal', COPPER, [(0.42, 2.86), (0.6, 3.1), (0.62, 3.4), (0.42, 3.74), (0.0, 3.86)], steps=16)
    for a, r in ((-math.pi / 2, 0.27), (0.0, 0.2), (math.pi, 0.2)):
        x, y = math.cos(a) * 0.6, math.sin(a) * 0.6
        with placed(b, (x, y, 3.28), a + math.pi / 2):
            b.lathe('chrome', GOLD, [(r * 1.25, -0.07), (r * 1.25, 0.04), (r, 0.07)], steps=12, axis='Y')
            disc(b, 'lamp', shade(WARM, 0.45), (0, -0.08, 0), r, 12)
    # One arm rests, and the other one holds the sign.
    b.tube('cloth', canvas, smooth_path([(-0.55, 0, 2.55), (-0.95, -0.1, 2.0), (-0.75, -0.42, 1.6)], 4), lambda t: 0.22 - 0.05 * t, steps=8)
    b.tube('cloth', canvas, smooth_path([(0.55, 0, 2.55), (1.05, -0.2, 2.25), (1.2, -0.55, 2.5)], 4), lambda t: 0.22 - 0.05 * t, steps=8)
    ball(b, 'cloth', DARK_WOOD, (1.22, -0.6, 2.56), 0.18, 8)
    b.tube('timber', TIMBER, [(1.24, -0.62, 0), (1.24, -0.62, 3.1)], 0.06, steps=6)
    b.box('timber', TIMBER, (1.24, -0.66, 3.75), (1.66, 0.08, 1.66), bevel=0.02, segments=1)
    front(b, 'no_fishing', 1.24, -0.71, 2.98, 1.54, 1.54)
    b.tube('rubber', srgb(0x8A3A30), smooth_path([(0, 0.4, 3.6), (-0.4, 1.0, 4.6), (0.3, 1.2, 6.2), (-0.2, 1.0, 8.6)], 5), 0.06, steps=6)
    return b.finish()


def build_galleon() -> bpy.types.Object:
    """A ship that did not live up to its name. It lies on its side a little, with its bow toward -X."""
    b = Build('galleon')
    with placed(b, (0, 0, -0.5), 0.0, 1.0, (0.2, 0.03)):
        stations = [(-7.6, 0.12, 3.6, 0.9), (-6.4, 1.1, 3.1, 0.3), (-4.4, 1.9, 2.7, 0.0), (-1.0, 2.25, 2.5, 0.0), (3.0, 2.15, 2.7, 0.0), (5.6, 1.8, 3.4, 0.4), (7.0, 1.5, 4.6, 1.2)]
        rows = [[(x, 0, low), (x, wide * 0.62, low + (high - low) * 0.18), (x, wide, low + (high - low) * 0.62), (x, wide * 0.9, high), (x, wide * 0.78, high), (x, -wide * 0.78, high), (x, -wide * 0.9, high), (x, -wide, low + (high - low) * 0.62), (x, -wide * 0.62, low + (high - low) * 0.18)] for x, wide, high, low in stations]
        b.loft('timber', WRECK, rows, smooth=False)
        for z, tint in ((0.62, GOLD), (0.86, shade(WRECK, 1.4))):
            for side in (-1, 1):
                b.tube('timber', tint, [(x, side * wide * (1.02 if z < 0.7 else 0.95), low + (high - low) * z) for x, wide, high, low in stations], 0.09, steps=5)
        # Lids of the guns, with a light that nobody has put there.
        for side in (-1, 1):
            for i in range(6):
                x = -4.0 + i * 1.6
                b.box('lamp', shade(srgb(0x5AFFB0), 0.42), (x, side * 2.2, 1.35), (0.52, 0.22, 0.46), bevel=0)
                b.box('timber', shade(WRECK, 0.7), (x, side * 2.42, 1.72), (0.6, 0.44, 0.07), bevel=0, rotate=(side * -0.5, 0, 0))
        # The high stern with its windows and the name.
        b.box('timber', shade(WRECK, 0.86), (6.2, 0, 4.7), (2.4, 2.9, 1.5), bevel=0)
        b.box('timber', GOLD, (6.2, 0, 5.5), (2.6, 3.1, 0.14), bevel=0)
        for y in (-0.9, 0.0, 0.9):
            b.box('lamp', shade(srgb(0x5AFFB0), 0.5), (7.42, y, 4.75), (0.06, 0.6, 0.8), bevel=0)
        for side, right in ((-1, (1, 0, 0)), (1, (-1, 0, 0))):
            picture(b, 'ship', (6.2 - right[0] * 1.1, side * 1.47, 4.32), right, (0, 0, 1), 2.2, 0.55)
        for x, z, high, lean in ((-3.6, 2.6, 3.4, 0.25), (1.2, 2.5, 6.6, -0.12)):
            top = (x + lean * high, 0.1, z + high)
            b.tube('timber', WRECK, [(x, 0, z - 0.4), top], lambda t: 0.22 - 0.08 * t, steps=7)
            b.tube('timber', WRECK, [(x + lean * high * 0.7 - 0.1, -2.1, z + high * 0.62), (x + lean * high * 0.7 + 0.1, 2.1, z + high * 0.76)], 0.1, steps=5)
        b.lathe('timber', WRECK, [(0.34, 0), (0.52, 0.5)], center=(0.55, 0.05, 7.6), steps=9)
        for corners in ([(0.5, -1.9, 6.6), (0.5, 0.6, 7.0), (0.3, 0.9, 5.0), (0.25, -0.4, 4.4), (0.35, -1.2, 5.2)], [(-2.9, -1.7, 4.7), (-2.9, 1.2, 5.0), (-3.0, 0.7, 3.7), (-3.05, -0.9, 3.4)]):
            b.quad('cloth', srgb(0xD8CDB4), corners)
            b.quad('cloth', srgb(0xD8CDB4), corners[::-1])
        b.tube('timber', WRECK, [(-7.3, 0, 3.4), (-10.2, 0, 4.7)], lambda t: 0.16 - 0.08 * t, steps=6)
        # Planks have come off here.
        for side in (-1, 1):
            b.slab('paint', srgb(0x140F16), [(-0.9, 0.1), (0.6, -0.1), (1.1, 0.5), (0.4, 1.0), (-0.7, 0.85)], 0.12, center=(4.4, side * 1.96, 0.9), bevel=0)
    return b.finish()


def build_temple() -> bpy.types.Object:
    """A temple that sank a long time ago. Its lights are still on."""
    b = Build('temple')
    marble = srgb(0xD8D6C4)
    for i in range(3):
        b.box('plaster', shade(marble, 0.94), (0, 2.0 + 0.0, -0.6 + i * 0.36), (10.4 - i * 0.7, 6.4 - i * 0.7, 0.9 if i == 0 else 0.36), bevel=0)
    base = 0.34

    def column(x: float, y: float, high: float) -> None:
        b.lathe('plaster', marble, [(0.52, base), (0.52, base + 0.18), (0.4, base + 0.24), (0.33, base + high)], center=(x, y, 0), steps=10)
        if high > 4:
            b.box('plaster', marble, (x, y, base + high + 0.12), (1.0, 1.0, 0.24), bevel=0)
        b.lathe('lamp', shade(TEAL, 0.42), [(0.44, base + 0.34), (0.44, base + 0.42)], center=(x, y, 0), steps=10, caps=False)

    for i in range(6):
        column(-4.2 + i * 1.68, -0.4, 1.9 if i == 4 else 4.5)
        if i in (0, 1, 5):
            column(-4.2 + i * 1.68, 4.4, 4.5 if i < 2 else 2.6)
    b.box('plaster', marble, (-1.7, -0.4, base + 5.0), (6.4, 1.1, 0.62), bevel=0)
    b.box('plaster', marble, (4.1, -0.4, base + 5.0), (1.5, 1.1, 0.62), bevel=0)
    # The gable, of which a corner is missing.
    b.slab('plaster', marble, [(-5.0, 0), (1.5, 0), (1.9, 0.6), (1.2, 1.15), (0.0, 1.9)], 1.0, center=(0, -0.4, base + 5.32), bevel=0)
    for i in range(9):
        b.box('lamp', shade(TEAL, 0.6), (-4.6 + i * 0.72, -0.97, base + 5.0), (0.3 if i % 2 else 0.14, 0.04, 0.24 if i % 3 else 0.12), bevel=0)
    for k in (-0.34, 0.0, 0.34):
        b.tube('lamp', shade(TEAL, 0.6), [(-0.4 + k, -0.93, base + 5.7), (-0.4 + k, -0.93, base + 6.35 + (0.2 if k == 0 else 0))], 0.05, steps=5)
    b.tube('lamp', shade(TEAL, 0.6), [(-0.74, -0.93, base + 5.7), (-0.06, -0.93, base + 5.7)], 0.05, steps=5)
    b.tube('lamp', shade(TEAL, 0.6), [(-0.4, -0.93, base + 5.42), (-0.4, -0.93, base + 5.7)], 0.05, steps=5)
    # What fell down.
    b.tube('plaster', marble, [(2.0, -2.4, 0.1), (4.7, -3.2, 0.2)], 0.36, steps=10)
    b.box('plaster', marble, (2.9, -1.6, 0.4), (1.5, 0.9, 0.6), bevel=0, rotate=(0.2, 0.3, 0.6))
    return b.finish()


def build_submarine() -> bpy.types.Object:
    """A small submarine that looks toward -Y. Its middle is the origin."""
    b = Build('submarine')
    yellow = srgb(0xFFC628)
    b.lathe('gloss', yellow, [(0.0, -2.7), (0.5, -2.55), (0.88, -2.0), (1.0, -1.0), (1.0, 0.6), (0.82, 1.7), (0.4, 2.6), (0.0, 2.75)], steps=18, axis='Y')
    b.lathe('gloss', CORAL, [(1.02, -0.62), (1.02, -0.5)], steps=18, axis='Y', caps=False)
    b.lathe('gloss', CORAL, [(1.02, 0.5), (1.02, 0.62)], steps=18, axis='Y', caps=False)
    # The nose is a window.
    b.lathe('chrome', STEEL, [(0.62, -2.58), (0.66, -2.44)], steps=16, axis='Y', caps=False)
    b.lathe('gloss', srgb(0x1E5A78), [(0.0, -2.86), (0.4, -2.74), (0.6, -2.5)], steps=16, axis='Y')
    for side in (-1, 1):
        for y in (-1.45, 1.05):
            with placed(b, (side * 0.93, y, 0.22), side * math.pi / 2):
                b.lathe('chrome', STEEL, [(0.3, -0.08), (0.3, 0.05)], steps=12, axis='Y')
                disc(b, 'lamp', shade(WARM, 0.4), (0, -0.09, 0), 0.24, 12)
        picture(b, 'sub', (side * 1.06, -side * 0.98, -0.3), (0, side, 0), (0, 0, 1), 1.96, 0.61)
        b.box('gloss', CORAL, (side * 0.75, 2.2, 0), (0.9, 0.55, 0.08), bevel=0.02, segments=1)
        b.lathe('lamp', srgb(0xFFF2C8), [(0.0, -0.05), (0.16, 0.0)], center=(side * 0.62, -2.35, -0.62), steps=10, axis='Y')
        b.lathe('gloss', yellow, [(0.2, 0.0), (0.12, 0.4)], center=(side * 0.62, -2.35, -0.62), steps=10, axis='Y')
    for z in (-1, 1):
        b.box('gloss', CORAL, (0, 2.25, z * 0.75), (0.08, 0.55, 0.8), bevel=0.02, segments=1)
    b.lathe('gloss', yellow, [(0.52, 0.85), (0.44, 1.5), (0.36, 1.56)], center=(0, 0.1, 0), steps=14)
    b.lathe('gloss', CORAL, [(0.4, 1.56), (0.4, 1.66)], center=(0, 0.1, 0), steps=14)
    b.tube('chrome', STEEL, [(0.12, 0.3, 1.6), (0.12, 0.3, 2.35), (0.12, 0.0, 2.42)], 0.05, steps=7)
    return b.finish()


def build_screw() -> bpy.types.Object:
    b = Build('sub_screw')
    b.lathe('chrome', GOLD, [(0.1, -0.1), (0.1, 0.12), (0.0, 0.2)], steps=8, axis='Y')
    for i in range(3):
        with placed(b, (0, 0, 0), 0.0, 1.0, (0.0, 2 * math.pi * i / 3)):
            b.box('chrome', GOLD, (0, 0, 0.36), (0.24, 0.03, 0.56), bevel=0, rotate=(0, 0, 0.5))
    return b.finish()


def build_diver() -> bpy.types.Object:
    """A diver who stands in the water with a board, and looks toward -Y. The arm that waves is a model of its own. Her middle is the origin."""
    b = Build('diver')
    suit, stripe, skin = srgb(0x20283C), CORAL, srgb(0xE0A880)
    b.lathe('rubber', suit, [(0.13, -0.12), (0.18, 0.05), (0.2, 0.32), (0.14, 0.48), (0.07, 0.54)], steps=10)
    b.lathe('rubber', stripe, [(0.186, 0.05), (0.206, 0.3)], steps=10, caps=False)
    ball(b, 'skin', skin, (0, 0, 0.66), 0.125, 10)
    b.lathe('rubber', suit, [(0.135, 0.62), (0.132, 0.74), (0.0, 0.81)], center=(0, 0.015, 0), steps=10)
    b.box('gloss', srgb(0x8AE0FF), (0, -0.115, 0.69), (0.19, 0.06, 0.09), bevel=0.02, segments=1)
    b.box('rubber', stripe, (0, -0.095, 0.69), (0.22, 0.05, 0.12), bevel=0.02, segments=1)
    b.lathe('rubber', IRON, [(0.035, -0.05), (0.035, 0.02)], center=(0, -0.11, 0.6), steps=7, axis='Y')
    b.lathe('gloss', SUN, [(0.0, -0.1), (0.1, -0.02), (0.1, 0.44), (0.04, 0.52)], center=(0, 0.24, 0.02), steps=10)
    b.tube('rubber', IRON, smooth_path([(0.04, 0.22, 0.5), (0.18, 0.08, 0.6), (0.03, -0.14, 0.6)], 4), 0.018, steps=5)
    for side in (-1, 1):
        b.tube('rubber', suit, smooth_path([(side * 0.09, 0, -0.08), (side * 0.13, -0.08, -0.48), (side * 0.12, 0.14, -0.86)], 4), lambda t: 0.095 - 0.035 * t, steps=7)
        b.box('rubber', stripe, (side * 0.12, 0.02, -1.06), (0.2, 0.09, 0.44), bevel=0.02, segments=1, rotate=(0.35, 0, 0))
    # The other arm holds what it has to say.
    b.tube('rubber', suit, smooth_path([(-0.17, 0, 0.42), (-0.36, -0.12, 0.2), (-0.26, -0.34, 0.16)], 4), lambda t: 0.062 - 0.02 * t, steps=6)
    b.box('timber', TIMBER, (-0.3, -0.38, 0.16), (0.98, 0.03, 0.5), bevel=0)
    front(b, 'not_food', -0.3, -0.4, -0.07, 0.92, 0.46)
    return b.finish()


def build_arm() -> bpy.types.Object:
    """The arm that waves, from its shoulder at the origin upward."""
    b = Build('diver_arm')
    b.tube('rubber', srgb(0x20283C), [(0, 0, 0), (0.1, -0.02, 0.24), (0.06, -0.04, 0.5)], lambda t: 0.062 - 0.02 * t, steps=6)
    ball(b, 'skin', srgb(0xE0A880), (0.06, -0.04, 0.56), 0.055, 8)
    return b.finish()


OCEANARIUM = {
    'vault_rib': lambda: build_rib('vault_rib', TEAL), 'vault_rib_accent': lambda: build_rib('vault_rib_accent', PINK),
    'octo_shop': build_shop, 'sushi_bar': build_sushi, 'penguin_house': build_penguin_house, 'penguin': build_penguin, 'whale_bones': build_bones, 'photo_shark': build_photo,
    'octo_wall': build_wall, 'screen_pillar': build_screen, 'wave_bench': build_bench, 'blub_bar': build_cafe, 'blub_table': build_table, 'poster_stand': build_posters,
    'sea_plinth_a': lambda: build_plinth('sea_plinth_a', 'species_a'), 'sea_plinth_b': lambda: build_plinth('sea_plinth_b', 'species_b'),
    'pool_wall': lambda: build_pool_wall('pool_wall', False), 'pool_wall_marks': lambda: build_pool_wall('pool_wall_marks', True),
    'hall_rail': build_rail, 'hall_post': build_post, 'hall_name': build_name, 'shark_fin': build_fin, 'rubber_duck': build_duck,
    'tank_castle': build_castle, 'treasure_chest': build_chest, 'treasure_lid': build_lid, 'old_diver': build_old_diver, 'galleon': build_galleon, 'temple': build_temple,
    'submarine': build_submarine, 'sub_screw': build_screw, 'diver': build_diver, 'diver_arm': build_arm,
}
# These hang, float or reach below the ground.
AFLOAT = {'vault_rib', 'vault_rib_accent', 'whale_bones', 'pool_wall', 'pool_wall_marks', 'hall_name', 'shark_fin', 'rubber_duck', 'tank_castle', 'treasure_lid', 'galleon', 'temple', 'submarine', 'sub_screw', 'diver', 'diver_arm'}


def main() -> None:
    wanted = [name for name in ARGUMENTS if name in OCEANARIUM]
    if 'preview' in ARGUMENTS:
        kit.preview([OCEANARIUM[name] for name in wanted or OCEANARIUM], PREVIEW)
        return
    kit.reset()
    objects = [build() for build in OCEANARIUM.values()]
    for shown in objects:
        for other in objects:
            other.hide_render = other is not shown
        kit.bake_occlusion([shown], distance=1.6, samples=32, floor=shown.name not in AFLOAT)
    kit.export(kit.ASSETS / 'oceanarium.glb', objects)


main()
