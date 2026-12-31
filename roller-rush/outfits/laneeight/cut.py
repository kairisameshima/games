import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.apres import bubble_ponytail
from outfits.shared.bodice import helmet_band
from outfits.shared.headwear import helmet_normal
from outfits.shared.suits import strap
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import FRONT
from sew import settle_waist


def tank(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    front = rig.smoothstep(0.005, -0.044, y)
    rise = rig.smoothstep(0.0, 0.085, np.abs(x))
    edge = 1.057 + 0.091 * rise + (0.159 - 0.048 * rise) * front
    return edge - z - 0.107 * rig.smoothstep(0.079, 0.130, np.abs(x)) * front


def straps(suit: bpy.types.Object) -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    tree = parts.surface_tree(suit, body)
    piping = [tailor.tape('binding', 'collar', loop, tailor.UP, 0.012, 0.003, 148)
              for loop in tailor.loops(suit) if loop[:, 2].mean() > 1.0]
    ties = []
    for sign in (1, -1):
        path = [(0.074, -0.123, 1.246), (0.084, -0.077, 1.311), (0.085, -0.013, 1.338),
                (0.060, 0.065, 1.303), (0.002, 0.092, 1.225), (-0.076, 0.072, 1.134)]
        ties.append(strap(tree, [(sign * x, y, z) for x, y, z in path], 0.0054))
    return [*sewn_to(suit, piping), *sewn_to(body, ties)]


def goggles() -> list[bpy.types.Object]:
    # The two angled oval lenses sit on the swim cap, above the visor line.
    t = np.linspace(0, 2 * np.pi, 46, endpoint=False)
    pieces = []
    for sign in (-1, 1):
        angle = -np.pi / 2 + 0.36 * sign
        point = gear.helmet_point(angle, 0.58, -0.018)
        out = helmet_normal(np.array(angle), np.array(0.58))
        side = np.cross(tailor.UP, out)
        side /= np.linalg.norm(side)
        up = np.cross(out, side)
        rim = 0.037 * np.outer(np.cos(t), side) + np.outer(0.025 * np.sin(t) + sign * 0.005 * np.cos(t), up)
        rows = [point + radius * rim + rise * out for radius, rise in [(0.7, -0.011), (0.99, -0.008), (1, 0), (0.81, 0.007), (0.2, 0.011)]]
        pieces.append(parts.grid('goggle', 'mask', np.array(rows), wrap=True, close_ends=True))
        ring = point + np.vstack([rim, rim[:1]])
        pieces.append(parts.tube('seal', 'bell', ring, 0.0045, 0.0045, out, 9, caps=False))
    bridge = gear.helmet_point(-np.pi / 2 + np.linspace(-0.147, 0.147, 18), 0.59, -0.021)
    pieces.append(parts.tube('bridge', 'bell', bridge, 0.005, 0.004, FRONT, 8))
    return [helmet_band(0.58, 0.022, 'belt'), *(parts.rigid(piece, 'head') for piece in pieces)]


def racing_bands() -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    bands = []
    for sign, half in ((-1, 0.011), (1, 0.0037)):
        ring = tailor.wrap('legTape', 'collar', body, np.array([0.082 * sign, -0.014, 0.670]), tailor.UP,
                           [(0.0007, -half), (0.0034, -half), (0.0034, half), (0.0007, half)], 60, 0.080, 0.132)
        bands.append(ring)
    return sewn_to(body, bands)


def build() -> Clothes:
    without_jacket_and_shorts()
    suit = tailor.fitted('racer', 'suit', tailor.TORSO, [tailor.above(0.964)], 0.0052, opening=tank, frames=0)
    settle_waist(suit)
    pieces = [suit, *straps(suit), *racing_bands(), *goggles()]
    hair, bones = bubble_ponytail()
    return Clothes([*pieces, *covered_briefs('trousers')], bones=bones, braids=hair)
