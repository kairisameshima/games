"""The hall of the aquarium with its shops and shows, and what stands on the sea bed around it.

Run: /Applications/Blender.app/Contents/MacOS/Blender -b -P art/oceanarium.py -- [preview] [names]
Fronts face -Y with the origin on the ground in the middle of the front, unless a model says otherwise.
"""
import math
import random
import sys
from pathlib import Path

import bpy
from mathutils import Vector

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


OCEANARIUM = {
    'vault_rib': lambda: build_rib('vault_rib', TEAL), 'vault_rib_accent': lambda: build_rib('vault_rib_accent', PINK),
}
# These hang, float or reach below the ground.
AFLOAT = {'vault_rib', 'vault_rib_accent'}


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
