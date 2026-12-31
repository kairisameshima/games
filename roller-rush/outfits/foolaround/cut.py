import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import knot, loop_outline, puffed
from outfits.shared.cards import playing_card
from outfits.shared.frills import tier
from outfits.shared.sugarcircuit import twintails
from outfits.shared.suits import strap, straps, sweetheart
from outfits.shared.suspenders import suspender
from outfits.shared.uniform import covered_briefs, skirt_cone, smooth_skirt, stockings
from outfits.shared.velvet import FRONT, transparent
from sew import settle_waist


HEM, FLARE = 0.715, 0.49


def fan() -> list[bpy.types.Object]:
    root = gear.helmet_point(np.array(-1.57), np.array(0.31), -0.005)
    side = np.array([1.0, 0, 0])
    base = root + [0.060, 0.012, -0.006]
    cards = [playing_card('card', base + i * 0.003 * FRONT, side, tailor.UP, FRONT, turn, i)
             for i, turn in enumerate((-56, -27, 2))]
    loops = [puffed('loop', 'ribbon', root, side * sign + 0.36 * tailor.UP, tailor.UP, 0.090, 0.038, 0.017, loop_outline)
             for sign in (-1, 1)]
    button = knot('ribbon', root + 0.008 * FRONT, FRONT, 0.017, 0.014)
    return [parts.rigid(piece, 'head') for piece in [*cards, *loops, button]]


def pom_collar() -> list[bpy.types.Object]:
    band, pendant = tailor.choker()
    root = rig.positions(pendant.data).mean(0)
    bpy.data.objects.remove(pendant)
    pieces = [band]
    for sign in (1, -1):
        tip = root + [0.029 * sign, -0.022, -0.039]
        path = parts.spline([root + [0, 0, 0.017], root + [sign * 0.016, -0.016, -0.009], tip], 13)
        pieces.append(parts.tube('cord', 'belt', path, 0.0055, 0.002, FRONT, 8))
        puff = gear.revolve('pom', 'fur', [(0.019 * np.cos(t), 0.019 * np.sin(t)) for t in np.linspace(-1.5, 1.5, 12)], tuple(tip), 'Z', 22)
        parts.shell_mesh(puff, np.random.default_rng(31).uniform(-0.0013, 0.0034, len(puff.data.vertices)))
        pieces.append(puff)
    return [parts.rigid(obj, 'neck') for obj in pieces]


def arches(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    middle = np.abs(x) - 0.019 - 0.23 * (z - 1.026)
    window = np.maximum.reduce([middle, z - 1.139, 1.018 - z, y + 0.034])
    return np.minimum(sweetheart(co) + 0.012, window)


def harlequin() -> list[bpy.types.Object]:
    top = tailor.fitted('bodice', 'suit', tailor.TORSO, [tailor.above(0.961)], 0.005, opening=arches, frames=0)
    settle_waist(top)
    ties = straps()
    for piece in ties:
        parts.label(piece, 'ribbon')
    skin = parts.surface_tree(top, bpy.data.objects['body'])
    crossed = [strap(skin, [(sign * 0.046, -0.15, 1.144), (0, -0.16, 1.027), (-sign * 0.027, -0.15, 0.986)], 0.0065)
               for sign in (-1, 1)]
    sash = tailor.belt(top, width=0.030, ease=0.0038)
    trims = [tailor.tape('piping', 'rope', loop, tailor.UP, 0.008, 0.003, 111)
             for loop in tailor.loops(top) if loop[:, 2].mean() > 1.15]
    sewn_to(top, [sash, *trims])
    settle_waist(sash)
    return [top, sash, *trims, *ties, *sewn_to(bpy.data.objects['body'], crossed)]


def petticoat(top: bpy.types.Object) -> tuple[list[bpy.types.Object], tailor.Bones]:
    skirt, bones = smooth_skirt(top, HEM, FLARE, 0.006)
    turn = np.linspace(0, 2 * np.pi, 192, endpoint=False)
    layers = [skirt]
    # Cut the opaque lining shorter, leaving a deep, uneven black tulle edge.
    co = rig.positions(skirt.data)
    co[:, 2] += 0.061 * rig.smoothstep(0.959, HEM, co[:, 2])
    rig.place(skirt.data, co)
    cone = skirt_cone(top, HEM, FLARE, 0.008)
    for start, drop, folds, depth in ((0.16, 0.84, 30, 0.024), (0.042, 0.91, 24, 0.040), (0.0, 0.88, 36, 0.053)):
        length = 0.968 + 0.032 * np.cos(10 * turn + 5 * start)
        net, edge = tier(cone, length, turn, start, drop, depth, folds, start * 7)
        layers.extend([transparent(net), transparent(edge)])
    return layers, bones


def build() -> Clothes:
    without_jacket_and_shorts()
    costume = harlequin()
    skirt, bones = petticoat(costume[0])
    hair, curls = twintails()
    leg, band = stockings('rib')
    return Clothes([*costume, *skirt, *fan(), *pom_collar(), *covered_briefs('trousers')],
                   [leg, band, *suspender(leg, 0.0058)], {**bones, **curls}, swinging=skirt, braids=hair)
