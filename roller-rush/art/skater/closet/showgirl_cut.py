import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
from closet import devil_cut
from closet.uniform import feather, high_cut_suit, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts

FAN_LINKS = 3
# Rows of the tail from the longest to the shortest: how many feathers, how long, and how wide.
FAN_ROWS = ((17, 0.500, 0.036), (14, 0.360, 0.034), (11, 0.220, 0.030))


def feather_tail(suit: bpy.types.Object) -> tuple[bpy.types.Object, tailor.Bones]:
    """A half circle of feathers that stands up from the small of her back."""
    root = np.array(parts.surface_tree(suit).ray_cast(Vector((0, 0.5, 0.945)), Vector((0, -1, 0)))[0])
    pieces = []
    for row, (count, length, half) in enumerate(FAN_ROWS):
        for i, degrees in enumerate(np.linspace(-104, 104, count)):
            angle = np.radians(degrees)
            way = np.array([np.sin(angle), 0.42, 0.90 * np.cos(angle)])
            foot = root + [0.022 * np.sin(angle), 0.004 + 0.007 * row + 0.002 * (i % 2), 0.010 * np.cos(angle)]
            pieces.append(feather(foot, way, np.array([0, 1.0, -0.42 * np.cos(angle)]), length * (0.92 + 0.08 * np.cos(angle)), half, 0.22))
    pieces.append(tailor.aim(tailor.boss('fanFoot', 0.034, 0.026, 0.026), root - [0, 0.003, 0], np.array([0, 1.0, 0])))
    parts.label(pieces[-1], 'fur')
    tail = parts.join('featherTail', pieces)
    path = root + np.outer(np.linspace(0, 1, 24), [0, 0.20, 0.36])
    names = [f'tailHips_fan_{i + 1}' for i in range(FAN_LINKS)]
    devil_cut.chain_weights(tail, path, names)
    return tail, devil_cut.chain_bones(names, 'hips', path)


def headdress() -> list[bpy.types.Object]:
    """Tall feathers behind a jewelled crest at the front of the helmet."""
    root = gear.helmet_point(np.array(-np.pi / 2), np.array(0.50))
    plumes = [feather(root + [0.017 * k, 0.006 * abs(k), -0.006], np.array([0.20 * k, 0.16, 1.0]), np.array([0, 1.0, -0.1]), 0.205 - 0.022 * abs(k), 0.028, 0.32) for k in (-2, -1, 0, 1, 2)]
    out = root - gear.HELMET
    crest = tailor.aim(tailor.boss('crest', 0.034, 0.024, 0.012), root, out / np.linalg.norm(out))
    return [parts.rigid(obj, 'head') for obj in (parts.join('plumes', plumes), crest)]


def build() -> Clothes:
    without_jacket_and_shorts()
    suit, edges = high_cut_suit(devil_cut.sweetheart)
    tail, bones = feather_tail(suit)
    belt = tailor.belt(suit, width=0.030, ease=0.0008)
    sewn_to(suit, [belt], 3)
    gloves, bands = devil_cut.long_gloves()
    sewn_to(gloves, bands)
    necklace = [parts.rigid(obj, 'neck') for obj in tailor.choker()]
    return Clothes([suit, *edges, belt, tail, *necklace, *headdress()], [*stockings('collar'), gloves, *bands, *handwear(guards=False)], bones, swinging=[tail])
