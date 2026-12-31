import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.frills import on_cone
from outfits.shared.headwear import hibiscus
from outfits.shared.rave import halter_edge, shades
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import drape, lined_top, mini, skirt_band


DIAMONDS = 30


def scallop(turn: np.ndarray) -> np.ndarray:
    return 0.945 + 0.05 * np.cos(15 * turn)


def crochet(cone: tailor.Cone) -> bpy.types.Object:
    # Interleave the two sets of yarns on the skirt's actual drape. The
    # openings stay transparent without needing alpha-sorted surfaces.
    height = np.linspace(0, 1, 41)[:, None]
    stride = 2 * np.pi / DIAMONDS
    yarns = []
    for direction in (-1, 1):
        for column in range(DIAMONDS):
            turn = (column + direction * 4 * height) * stride + np.array([-0.028, 0.0, 0.028])
            fall = 0.093 + height * (scallop(turn) - 0.12)
            rows = on_cone(cone, turn.ravel(), fall.reshape(1, -1)).reshape(*turn.shape, 3)
            relief = 0.0021 * direction * np.cos(8 * np.pi * height) + np.array([0, 0.0015, 0])
            rows[..., :2] += relief[..., None] * np.stack([np.cos(turn), np.sin(turn)], axis=2)
            yarns.append(parts.grid('yarn', 'skirt', rows, flip=True))
    lattice = parts.join('crochet', yarns)
    x, y, z = rig.positions(lattice.data).T
    tailor.swing(lattice, cone, np.arctan2(y - tailor.SKIRT_AXIS[1], x), (cone.z[0] - z) / (cone.z[0] - cone.z[-1]))
    return lattice


def strand(cone: tailor.Cone, band: bpy.types.Object) -> bpy.types.Object:
    count = 64
    turn = np.arange(count) * 2 * np.pi / count
    down = 0.066 + 0.029 * np.cos(4 * turn)
    path = on_cone(cone, turn, down[None, :])[0]
    outward = np.stack([np.cos(turn), np.sin(turn), np.zeros(count)], axis=1)
    path += 0.009 * outward
    pieces = [parts.tube('goldThread', 'clasp', np.vstack([path, path[0]]), 0.0018, 0.0018,
                         np.vstack([outward, outward[0]]), 6, caps=False)]
    for i, (point, normal) in enumerate(zip(path, outward)):
        radius = 0.0081 if i % 4 == 0 else 0.0058
        bead = tailor.aim(tailor.boss('bead', radius, radius, radius, steps=8), point, normal)
        if i % 4:
            parts.label(bead, 'stud' if i % 2 else 'bell')
        pieces.append(bead)
    return sewn_to(band, [parts.join('waistBeads', pieces)], 1)[0]


def build() -> Clothes:
    without_jacket_and_shorts()
    top = lined_top(halter_edge)
    cone = mini(0.703, 0.33, 0.955, 0.007)
    band = skirt_band(cone, 0.033)
    cord = strand(cone, band)
    lattice = crochet(cone)
    turn = np.linspace(0, 2 * np.pi, 210, endpoint=False)
    hem, bones = drape(cone, turn, scallop(turn) + np.linspace(-0.071, 0, 4)[:, None], 0.003, 'rib')
    glasses = [parts.rigid(item, 'head') for item in shades()]
    return Clothes([*top, *glasses, *hibiscus(), cord, band, lattice, hem, *covered_briefs('trousers')], [], bones,
                   swinging=[cord, band, lattice, hem])
