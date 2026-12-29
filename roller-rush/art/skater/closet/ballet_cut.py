import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
from closet.bodice import ankle_sock, bodice, close_waist, helmet_band
from closet.frills import tier
from closet.uniform import covered_briefs, feather, skirt_cone, smooth_skirt
from outfits import Clothes, handwear, without_jacket_and_shorts
from sew import slim_under_skirt

# Slopes down about 15 cm to the hem and stays narrower than her reach, or it would hide the track from the camera behind her.
TUTU_HEM, TUTU_FLARE = 0.840, 1.30
# The tutu stands out too far to hide her thighs down to its hem, but it comes this low when she skates.
THIGHS_SHADED = 0.770
# Start, height, depth, waves, phase and room. Every tier sits a step further out than the one above, or they would look like one sheet.
LAYERS = ((0.00, 0.30, 0.012, 24, 0.0, 0.000), (0.14, 0.32, 0.014, 22, 1.4, 0.012),
          (0.30, 0.34, 0.016, 20, 2.6, 0.026), (0.48, 0.38, 0.019, 18, 3.8, 0.042))
# The outermost net, which is see-through.
OUTER = (0.58, 0.44, 0.024, 16, 5.0)
OUTER_ROOM = 0.060
RIBBON_TOP = 0.760


def feather_fan() -> list[bpy.types.Object]:
    """A swept fan of feathers like a swan's wing, growing outward from the side of the helmet, well down
    from the crown so the spread of azimuths actually fans out instead of bunching at the top; the engine
    mirrors it to the other side, so both wings read from behind."""
    plumes = []
    for k, deg in enumerate(np.linspace(60, 145, 7)):
        t = k / 6
        az = np.array(np.radians(deg))
        root = gear.helmet_point(az, np.array(0.58 + 0.18 * t))
        outward = root - gear.HELMET
        outward = outward / np.linalg.norm(outward)
        way = outward * 0.55 + np.array([0, 0, 0.85])
        way = way / np.linalg.norm(way)
        plumes.append(feather(root, way, np.array([0, 0.3, 1.0]), 0.085 + 0.060 * t, 0.020 + 0.012 * t))
    return [parts.rigid(parts.join('plume', plumes), 'head')]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice()
    base, bones = smooth_skirt(top, TUTU_HEM, TUTU_FLARE, -0.006)
    turn = np.linspace(0, 2 * np.pi, 220, endpoint=False)
    tiers = []
    for start, height, depth, waves, shift, room in LAYERS:
        layer_cone = skirt_cone(top, TUTU_HEM, TUTU_FLARE, room)
        tiers += tier(layer_cone, np.ones(len(turn)), turn, start, height, depth, waves, shift)
    outer_cone = skirt_cone(top, TUTU_HEM - 0.02, TUTU_FLARE + 0.25, OUTER_ROOM)
    outer = tier(outer_cone, np.ones(len(turn)), turn, *OUTER)
    for obj in outer:
        parts.label(obj, 'cape')
    for obj in outer:
        obj.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(obj.data.vertices), dtype=np.float32))
    sash = tailor.belt(top, width=0.030, ease=0.007)
    close_waist(top, [sash], edges)
    band, pendant = tailor.choker()
    parts.label(band, 'collar')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    socks = ankle_sock(RIBBON_TOP, False)
    crown = helmet_band(0.14, 0.018, 'clasp')
    clothes = Clothes([top, *edges, base, *tiers, *outer, sash, *necklace, *feather_fan(), crown, *covered_briefs('trousers')],
                      [*socks, *handwear(guards=False)], bones, swinging=[base, *tiers, *outer])
    slim_under_skirt(THIGHS_SHADED)
    return clothes
