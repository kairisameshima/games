import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import trims
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.rave_hair import braids
from outfits.shared.frills import on_cone, tier
from outfits.shared.solarflare import plumed_helmet, sun_medallion
from outfits.shared.uniform import covered_briefs, remove_skin_under_sleeves, skirt_cone

# Cropped right at the waist, full-length sleeves with a ribbed cuff.
JACKET_HEM, SLEEVE_SHARE = 0.975, 0.95
SKIRT_HEM, SKIRT_FLARE = 0.738, 0.45
# Three teal ruffle tiers over the hip, shortest at the waist.
TIERS = ((0.025, 0.425), (0.355, 0.365), (0.641, 0.265))


def back_of(surface: bpy.types.Object, x: float, z: float) -> tuple[np.ndarray, np.ndarray]:
    hit, normal, _, _ = parts.surface_tree(surface).ray_cast(Vector((x, 0.5, z)), Vector((0, -1, 0)))
    return np.array(hit), np.array(normal)


def jacket_trims(jacket: bpy.types.Object) -> list[bpy.types.Object]:
    """A ribbed stand collar, and ribbed bands at the cuffs and the cropped hem."""
    collar = trims.stand_collar(tailor.neckline(jacket), 'rib', [(x, z * 0.62) for x, z in trims.COLLAR])
    bands = [collar]
    for loop in tailor.loops(jacket):
        middle = loop.mean(0)
        if abs(middle[0]) > 0.15:
            bands.append(tailor.tape('cuff', 'rib', loop, tailor.arm_axis(loop), 0.020, 0.0044, 60))
        elif middle[2] < JACKET_HEM + 0.02:
            bands.append(tailor.tape('hem', 'rib', loop, -tailor.UP, 0.022, 0.0046, 140))
    return sewn_to(jacket, bands, 2)


def flounce_skirt(under: bpy.types.Object) -> tuple[bpy.types.Object, list[bpy.types.Object], dict]:
    """A short teal ruffle skirt, with a coral underlayer peeking out beneath the last tier."""
    cone = skirt_cone(under, SKIRT_HEM, SKIRT_FLARE, 0.005)
    turn = np.linspace(0, 2 * np.pi, 220, endpoint=False)
    full = np.ones(len(turn))
    down = np.linspace(0, 1, 16)[:, None] * full[None, :]
    base = parts.grid('skirt', 'skirt', on_cone(cone, turn, down), wrap=True, flip=True)
    bones = tailor.swing(base, cone, np.tile(turn, len(down)), down.ravel())
    teal_tiers = [obj for i, (start, height) in enumerate(TIERS) for obj in tier(cone, full, turn, start, height, 0.035 + 0.008 * i, 16, i * 1.8)]
    coral_tier = tier(cone, full, turn, 0.829, 0.171, 0.038, 18, 0.0)
    for obj in coral_tier:
        parts.label(obj, 'towel')
    return base, [*teal_tiers, *coral_tier], bones


def build() -> Clothes:
    """Carnaval: a sequinned bomber jacket over a gold sunburst, and a teal samba flounce skirt."""
    without_jacket_and_shorts()
    jacket = tailor.fitted('carnivalJacket', 'jacket', (*tailor.TORSO, *tailor.ARMS), [tailor.above(JACKET_HEM)], 0.014,
                          opening=lambda co: tailor.sleeve_end(co, SLEEVE_SHARE), hips=0.014, slack=0.035, bending=7.0, frames=15)
    bands = jacket_trims(jacket)
    pull_point, pull_out = tailor.front_of(jacket, 0.0, JACKET_HEM + 0.145)
    pull = tailor.aim(tailor.boss('zipPull', 0.0055, 0.013, 0.0032), pull_point + pull_out * 0.004, pull_out)
    sewn_to(jacket, [pull], 1)
    back_point, back_out = back_of(jacket, 0.0, 1.178)
    medallion = tailor.aim(sun_medallion('backSun', 0.093, 0.012, 13), back_point + back_out * 0.010, back_out)
    sewn_to(jacket, [medallion], 2)
    skirt, skirt_bits, bones = flounce_skirt(jacket)
    locks, hair_bones = braids(False)
    kneepads = legwear(bpy.data.objects['body'], socks=False)
    clothes = Clothes([jacket, *bands, pull, medallion, skirt, *skirt_bits, *plumed_helmet(), *covered_briefs('trousers')],
                      [*kneepads, *handwear(guards=False)], {**bones, **hair_bones}, swinging=[skirt, *skirt_bits], braids=locks)
    remove_skin_under_sleeves()
    return clothes
