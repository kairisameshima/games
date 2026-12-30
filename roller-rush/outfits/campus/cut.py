import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock, close_waist
from outfits.shared.bow import knot, puffed, ribbon_outline
from outfits.shared.suits import strap
from outfits.shared.uniform import covered_briefs
from sew import stiffen


def collar_and_bow(top: bpy.types.Object) -> list[bpy.types.Object]:
    """Press the two collar points, ribbon ends and loops over the shirt, in that order."""
    stand = trims.stand_collar(tailor.neckline(top), 'collar', [(x, z * 0.65) for x, z in trims.COLLAR])
    tree = parts.surface_tree(top, stand, bpy.data.objects['body'])
    front = np.array([0.0, -1.0, 0.0])
    centre = np.array([0.0, 0.0, 1.282])
    pieces = []
    for s in (-1, 1):
        point = puffed('collarPoint', 'collar', centre + [s * 0.029, -0.005, 0.039], np.array([s * 0.39, 0, -1.0]),
                       np.array([s, 0, 0.0]), 0.086, 0.029, 0.003, lambda t: np.minimum(0.89 + t, 1.65 * (1 - t) + 0.015))
        tail = puffed('tieEnd', 'lining', centre + [0, -0.012, 0], np.array([s * 0.42, 0, -1.0]),
                      np.array([s, 0, 0.0]), 0.095, 0.019, 0.005, lambda t: 0.55 + t * 0.45)
        loop = puffed('bow', 'ribbon', centre + [0, -0.024, 0], np.array([s, 0, 0.16]), tailor.UP,
                      0.071, 0.033, 0.013, ribbon_outline)
        pieces.extend((point, tail, loop))
    pieces.append(knot('ribbon', centre + front * 0.029, front, 0.016, 0.011))
    for obj in pieces:
        co = rig.positions(obj.data)
        co[:, 1] += [tree.ray_cast(Vector((x, -0.5, z)), -front)[0].y for x, _, z in co]
        rig.place(obj.data, co)
    return [stand, *pieces]


def satchel(top: bpy.types.Object) -> list[bpy.types.Object]:
    """A shallow leather book bag with a curved flap, carry handle and two brass catches."""
    tree = parts.surface_tree(top)
    straps = []
    for s in (-1, 1):
        sling = strap(tree, [(s * 0.065, 0.06, 1.20), (s * 0.084, 0.08, 1.30), (s * 0.092, 0.012, 1.36),
                             (s * 0.091, -0.052, 1.30), (s * 0.087, -0.11, 1.218), (s * 0.107, -0.070, 1.148),
                             (s * 0.106, -0.02, 1.106), (s * 0.072, 0.035, 1.07)], 0.011)
        parts.label(sling, 'rope')
        straps.append(sling)
    sewn_to(top, straps)

    turn = np.linspace(0, 2 * np.pi, 40, endpoint=False)
    ring = np.stack([np.cos(turn), np.sin(turn)], 1)
    ring = np.sign(ring) * np.abs(ring) ** 0.30
    out = np.array([0.0, 1.0, 0.0])
    depth = max(tree.ray_cast(Vector((x, 0.5, 1.203)), -out)[0].y for x in (-0.05, 0, 0.05))
    case = np.array([np.column_stack([ring * [0.102 * scale, 0.034 * scale], np.full(len(turn), z)])
                     for z, scale in ((1.033, 0.86), (1.036, 0.96), (1.048, 1), (1.201, 1), (1.210, 0.97), (1.214, 0.89))])
    case[:, :, 1] += depth + 0.006
    bag = parts.grid('satchel', 'sheath', case, wrap=True, close_ends=True)
    handle = parts.spline([(-0.041, depth, 1.205), (-0.035, depth, 1.232), (0, depth, 1.239), (0.035, depth, 1.232), (0.041, depth, 1.205)], 20)
    pieces = [bag, parts.tube('handle', 'rope', handle, 0.006, 0.008, out, 8)]
    # The flap rolls over the top edge and comes to a shallow point between the buckles.
    x = np.linspace(-1, 1, 21)
    rows = [np.stack([0.099 * x, np.full_like(x, depth + y), z + lift * x ** 4], 1)
            for y, z, lift in ((0.001, 1.212, 0), (0.023, 1.218, 0), (0.037, 1.214, 0), (0.045, 1.204, 0),
                               (0.046, 1.148, 0.011), (0.046, 1.122, 0.017), (0.044, 1.120, 0.017), (0.036, 1.121, 0.017))]
    pieces.append(parts.grid('flap', 'coat', np.array(rows)))
    for s in (-1, 1):
        path = np.array([[s * 0.063, depth + y, z] for y, z in ((0.043, 1.159), (0.050, 1.156), (0.050, 1.130), (0.045, 1.103), (0.044, 1.068))])
        pieces.append(parts.tube('tab', 'rope', path, 0.012, 0.003, out, 8, power=0.45))
        pieces.append(tailor.aim(tailor.boss('catch', 0.016, 0.011, 0.005, 0.4, 16), path[3] + out * 0.003, out))
    return [*straps, *(parts.rigid(obj, 'chest') for obj in pieces)]


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('cardigan', 'suit', (*tailor.TORSO, *tailor.ARMS), [tailor.above(0.967)], 0.010,
                        opening=lambda co: tailor.sleeve_end(co, 0.94), hips=0.013, slack=0.032, bending=7.0, frames=22)
    pleats, bones = tailor.skirt(top, hem=0.625, flare=0.31)
    welt = tailor.belt(top, width=0.044, ease=0.003)
    trims_on_top = collar_and_bow(top)
    for loop in tailor.loops(top):
        if abs(loop[:, 0].mean()) > 0.2:
            trims_on_top.append(tailor.tape('cuff', 'collar', loop, tailor.arm_axis(loop), 0.019))
    close_waist(top, [welt], trims_on_top)
    for z in (1.141, 1.096, 1.051):
        button = tailor.aim(tailor.boss('button', 0.010, 0.010, 0.005, steps=16), *tailor.front_of(top, 0, z))
        sewn_to(top, [button], 1)
        stiffen(button)
        trims_on_top.append(button)
    return Clothes([top, *trims_on_top, welt, pleats, *satchel(top), *covered_briefs('trousers')],
                   [*ankle_sock(0.468, False), *handwear(guards=False)], bones, swinging=[pleats], sealed=(rig.UPPER_ARM,))
