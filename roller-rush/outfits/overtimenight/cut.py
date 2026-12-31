import bpy
import numpy as np

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock
from outfits.shared.jewellery import waist_chain
from outfits.shared.overtime import back_bow, glasses, necktie
from outfits.shared.uniform import covered_briefs, remove_skin_under_sleeves, slim_under_sleeves, smooth_skirt
from sew import stiffen

# The blouse is gathered and knotted at this height, just above the skirt.
CROP_HEM = 1.030
MINI_HEM = 0.743


def blouse_opening(co: np.ndarray) -> np.ndarray:
    """Open collar, loosened tie room, and short rolled sleeves."""
    v = np.where(co[:, 1] < -0.015, np.abs(co[:, 0]) - np.maximum(0.66 * (co[:, 2] - 1.165), 0.0), 1.0)
    return np.minimum(v, tailor.short_sleeves(co, 0.30))


def build() -> Clothes:
    """Overtime After Dark: the blouse knotted at the waist over a pencil mini, a gold chain belt, a bow
    and key at the small of her back, and the glasses turned teal."""
    without_jacket_and_shorts()

    blouse = tailor.fitted('blouse', 'suit', (*tailor.TORSO, *tailor.ARMS), [tailor.above(CROP_HEM)], 0.0046,
                           opening=blouse_opening, hips=0.009, slack=0.012, bending=8.0, frames=18)
    collar = trims.stand_collar(tailor.neckline(blouse), 'collar', [(x, z * 0.60) for x, z in trims.COLLAR])
    knot = tailor.aim(tailor.boss('shirtKnot', 0.026, 0.032, 0.013, 0.55, 28), *tailor.front_of(blouse, 0.0, CROP_HEM + 0.004))
    parts.label(knot, 'suit')
    sewn_to(blouse, [knot], 0)
    stiffen(knot)
    trims_on_blouse = [collar, knot, *necktie(blouse)]
    sewn_to(blouse, trims_on_blouse)

    briefs = covered_briefs('trousers')
    belt = parts.rigid(tailor.belt(bpy.data.objects['body'], width=0.045, ease=0.005), 'hips')
    skirt, bones = smooth_skirt(belt, MINI_HEM, 0.065, 0.002)
    chain = waist_chain()
    co = rig.positions(chain.data)
    co[:, :2] *= 1.10
    co[:, 2] += 0.012
    rig.place(chain.data, co)
    bow = back_bow(belt)
    slim_under_sleeves(0.30)

    clothes = Clothes([blouse, *trims_on_blouse, skirt, belt, chain, *bow, *glasses(), *briefs],
                      [*ankle_sock(0.80, False), *legwear(bpy.data.objects['body'], socks=False), *handwear(guards=False)],
                      bones, swinging=[skirt])
    remove_skin_under_sleeves(blouse_opening)
    return clothes
