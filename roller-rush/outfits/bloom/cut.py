import bpy
import numpy as np

import garments as tailor
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.bloom import back_of, dangle, flower, mesh_shrug, ruffled_skirt
from outfits.shared.jewellery import bell_charm, star_charm
from outfits.shared.rave import finish
from outfits.shared.uniform import bind_edges, covered_briefs
from sew import borrow_weights, settle_waist

# Crop top ends well above the belt, baring the midriff; the belt rides at the usual waist.
TOP_HEM = 1.102
# Back flower badge, on the shoulder blades.
BADGE_Z = 1.194
# The keychain hangs from her left hip.
HIP_X, HIP_Z = 0.082, 0.992


def halter_opening(co: np.ndarray) -> np.ndarray:
    """Round scoop in front, a high back beneath the flower badge."""
    x, y, z = co.T
    scoop = np.where(y < -0.02, 1.235 + 14.0 * x ** 2 - z, 1.0)
    return np.minimum(scoop, tailor.armhole(co, 0.114, 0.075))


def halter_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('top', 'suit', tailor.TORSO, [tailor.above(TOP_HEM)], 0.0046, opening=halter_opening,
                        hips=0.007, slack=0.004, bending=12.0, frames=14)
    return top, bind_edges(top, 0.016)


def back_badge(top: bpy.types.Object) -> list[bpy.types.Object]:
    point, normal = back_of(top, 0.0, BADGE_Z)
    petals, bud = flower('badge', 0.071, 0.018)
    return sewn_to(top, [tailor.aim(petals, point + normal * 0.005, normal), tailor.aim(bud, point + normal * 0.005, normal)], 2)


def hip_keychain(sash: bpy.types.Object, skirt: list[bpy.types.Object]) -> list[bpy.types.Object]:
    point, normal = tailor.front_of(sash, HIP_X, HIP_Z)
    point += normal * 0.007
    anchor = point + [0.023, -0.072, -0.045]
    chain = dangle(point, anchor, normal)
    # The top links stay at the belt. The pendant lies on the flounce and lifts with it.
    borrow_weights(chain, [sash, skirt[0]], 2)
    face = normal + [0, 0, 0.48]
    petals, bud = [tailor.aim(obj, anchor, face) for obj in flower('charm', 0.034, 0.010)]
    star = tailor.aim(star_charm(0.0155, 0.004), anchor + [0.013, -0.024, -0.030], face)
    bell = bell_charm(anchor + [-0.011, -0.026, -0.034], 0.0125)
    return [chain, *sewn_to(skirt[0], [petals, bud, star, bell])]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = halter_top()
    briefs = covered_briefs('trousers')
    skirt, bones = ruffled_skirt(night=False)
    body = bpy.data.objects['body']
    sash = tailor.belt(body, width=0.050, ease=0.012)
    buckle = tailor.aim(tailor.boss('buckle', 0.0215, 0.0185, 0.0072, power=0.78), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(body, [obj], 3)
        settle_waist(obj)
    charm = hip_keychain(sash, skirt)
    sleeves, cuffs = mesh_shrug()
    clothes = Clothes([top, *edges, *briefs, *skirt, sash, buckle, *charm, *back_badge(top)],
                      [sleeves, *cuffs], bones, swinging=[*skirt, *charm])
    return finish(clothes, bloom=True)
