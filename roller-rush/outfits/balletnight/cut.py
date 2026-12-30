import bpy
import numpy as np

import gear
import garments as tailor
import parts
from dressing import Clothes, handwear, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock, bodice, close_waist, helmet_band
from outfits.shared.frills import tier
from outfits.shared.uniform import covered_briefs, feather, skirt_cone, smooth_skirt

TUTU_HEM, TUTU_FLARE = 0.840, 1.30
# Start, height, depth, waves, phase and room, exactly as the daytime tutu.
LAYERS = ((0.00, 0.30, 0.012, 24, 0.0, 0.000), (0.14, 0.32, 0.014, 22, 1.4, 0.012),
          (0.30, 0.34, 0.016, 20, 2.6, 0.026), (0.48, 0.38, 0.019, 18, 3.8, 0.042))
OUTER = (0.58, 0.44, 0.024, 16, 5.0)
OUTER_ROOM = 0.060
RIBBON_TOP = 0.760
# The tulle layers trail dramatically long over her left hip, folded back like a black swan's wing; they stay
# short over her right for a clean turn. The round base underneath keeps the same motion as the daytime dress.
SWEEP = np.radians(8)


def tutu_length(turn: np.ndarray) -> np.ndarray:
    return 0.80 + 0.34 * np.clip(np.cos(turn - SWEEP), 0, 1) ** 1.6


def feather_fan() -> list[bpy.types.Object]:
    """A dramatic, uneven spread of long black plumes from the helmet: short over her right, sweeping long over
    her left like a folded wing, mirrored by the engine so both sides read from behind."""
    plumes = []
    for k, deg in enumerate(np.linspace(50, 165, 10)):
        t = k / 9
        az = np.array(np.radians(deg))
        root = gear.helmet_point(az, np.array(0.54 + 0.24 * t))
        outward = root - gear.HELMET
        outward = outward / np.linalg.norm(outward)
        way = outward * 0.55 + np.array([0, 0, 0.85])
        way = way / np.linalg.norm(way)
        long_side = np.clip((deg - 90) / 75, 0, 1)
        plumes.append(feather(root, way, np.array([0, 0.3, 1.0]), (0.080 + 0.058 * t) * (1 + 0.45 * long_side), 0.018 + 0.013 * t))
    return [parts.rigid(parts.join('plume', plumes), 'head')]


def hip_plumes(sash: bpy.types.Object) -> list[bpy.types.Object]:
    """A short spray of feathers curling up from her left hip, at the root of the long trailing side."""
    point, out = tailor.front_of(sash, 0.118, tailor.WAIST + 0.010)
    plumes = []
    for k, deg in enumerate(np.linspace(-15, 50, 6)):
        t = k / 5
        way = out * 0.42 + np.array([np.sin(np.radians(deg)) * 0.55, np.cos(np.radians(deg)) * 0.18, 0.84])
        way /= np.linalg.norm(way)
        plumes.append(feather(point + out * 0.010, way, out, 0.068 + 0.048 * t, 0.015 + 0.009 * t))
    return [parts.rigid(parts.join('hipPlume', plumes), 'hips')]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice()
    turn = np.linspace(0, 2 * np.pi, 220, endpoint=False)
    length = tutu_length(turn)
    base, bones = smooth_skirt(top, TUTU_HEM, TUTU_FLARE, -0.006)
    tiers = []
    for start, height, depth, waves, shift, room in LAYERS:
        layer_cone = skirt_cone(top, TUTU_HEM, TUTU_FLARE, room)
        tiers += tier(layer_cone, length, turn, start, height, depth, waves, shift)
    outer_cone = skirt_cone(top, TUTU_HEM - 0.02, TUTU_FLARE + 0.25, OUTER_ROOM)
    outer = tier(outer_cone, length, turn, *OUTER)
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
    plumes = hip_plumes(sash)
    return Clothes([top, *edges, base, *tiers, *outer, sash, *necklace, *feather_fan(), *plumes, crown, *covered_briefs('trousers')],
                   [*socks, *handwear(guards=False)], bones, swinging=[base, *tiers, *outer])
