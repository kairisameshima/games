import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet import devil_cut
from closet.bodice import bodice, close_waist
from closet.uniform import covered_briefs, hanging_panel, skirt_cone, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts

SKIRT_HEM, SKIRT_FLARE = 0.795, 0.40
ICICLE_HEM, ICICLE_FLARE = 0.640, 0.46
ICICLES = 12


def sheer(cloth: bpy.types.Object) -> bpy.types.Object:
    cloth.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(cloth.data.vertices), dtype=np.float32))
    return cloth


def crown() -> bpy.types.Object:
    """Shards of ice along the front of the helmet, tallest in the middle."""
    shards = []
    for k, degrees in enumerate(np.linspace(-165, -15, 11)):
        middle = np.sin(np.radians(-degrees))
        root = gear.helmet_point(np.array(np.radians(degrees)), np.array(0.66), 0.004)
        way = root - gear.HELMET
        way = way / np.linalg.norm(way) * 0.55 + [0, 0.05, 0.85]
        shards.append(tailor.spike(root, way / np.linalg.norm(way), 0.0125, (0.034 + 0.092 * middle ** 2) * (0.55 if k % 2 else 1.0)))
    return parts.rigid(parts.join('iceCrown', shards), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE, -0.005)
    cone = skirt_cone(top, ICICLE_HEM, ICICLE_FLARE, 0.006)
    icicles = [sheer(hanging_panel(cone, 2 * np.pi * k / ICICLES, np.pi / ICICLES * 1.5, 1.0 if k % 2 else 0.80, 0.62, 13)[0]) for k in range(ICICLES)]
    for obj in icicles:
        parts.label(obj, 'frill')
    cape, cape_bones = tailor.cape(top)
    sheer(cape)
    sash = tailor.belt(top, width=0.032, ease=0.0120)
    buckle = tailor.aim(tailor.boss('buckle', 0.018, 0.018, 0.008, steps=6), *tailor.front_of(sash, 0.0, tailor.WAIST))
    close_waist(top, [sash, buckle], edges)
    gloves, bands = devil_cut.long_gloves()
    sewn_to(gloves, bands)
    band, pendant = tailor.choker()
    parts.label(band, 'collar')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    return Clothes([top, *edges, skirt, *icicles, cape, sash, buckle, *necklace, crown(), *covered_briefs('trousers')],
                   [*stockings('collar'), gloves, *bands, *handwear(guards=False)], {**bones, **cape_bones}, swinging=[skirt, *icicles, cape])
