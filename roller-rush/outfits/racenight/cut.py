import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import knot
from outfits.shared.chains import chain_bones, chain_weights
from outfits.shared.rave import shades
from outfits.shared.suits import straps, top_edges
from outfits.shared.uniform import bind_edges, covered_briefs, smooth_skirt, stockings
from sew import settle_waist

SKIRT_HEM, SKIRT_FLARE, SKIRT_ROOM = 0.776, 0.27, 0.005


def sleeve_tail(side: str, root: np.ndarray, sign: float, drop: float) -> tuple[bpy.types.Object, tailor.Bones]:
    """Only the flattened sleeve beyond the knot is free to move."""
    t = np.linspace(0, 1, 42)
    path = root + np.c_[sign * (0.078 * t + 0.012 * np.sin(t * np.pi)),
                        -0.03 * np.sin(t * np.pi) - 0.050 * t + sign * 0.035 * t, -drop * t]
    sleeve = parts.tube('tiedSleeve', 'coat', path, lambda t: 0.014 + 0.021 * np.sin(t * np.pi * 0.81) ** 0.75,
                        lambda t: 0.005 + 0.008 * (1 - t) ** 2, np.array([0.54, -0.84, 0.0]), 12, power=0.57)
    names = [f'flapHips_sleeve{side}_{i + 1}' for i in range(3)]
    chain_weights(sleeve, path, names)
    return sleeve, chain_bones(names, 'hips', path)


def unzipped_jacket() -> tuple[list[bpy.types.Object], tailor.Bones]:
    """A jacket cinched round the waist, with both striped cuffs tied at the left hip."""
    body = bpy.data.objects['body']
    wrap = tailor.belt(body, width=0.046, ease=0.0105)
    parts.label(wrap, 'coat')
    point, out = tailor.front_of(wrap, 0.087, tailor.WAIST - 0.005)
    root = point + out * 0.016
    centre = knot('coat', point + 0.004 * out, out, 0.035, 0.030)
    sewn_to(body, [wrap, centre], 2)
    for fixed in (wrap, centre):
        settle_waist(fixed)
    left, lb = sleeve_tail('L', root, 1.0, 0.203)
    right, rb = sleeve_tail('R', root, -1.0, 0.158)
    return [wrap, centre, left, right], {**lb, **rb}


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('bralette', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0036, opening=top_edges, frames=0)
    edges = bind_edges(top, 0.007)
    necktie = straps()
    briefs = covered_briefs('trousers')
    skirt, skirt_bones = smooth_skirt(briefs[0], SKIRT_HEM, SKIRT_FLARE, SKIRT_ROOM)
    tie, tie_bones = unzipped_jacket()
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    glasses = [parts.rigid(obj, 'head') for obj in shades()]
    return Clothes([top, *edges, *necktie, skirt, *briefs, *tie, *necklace, *glasses],
                   [*stockings('collar'), *handwear(guards=False)],
                   {**skirt_bones, **tie_bones}, swinging=[skirt, *tie[2:]])
