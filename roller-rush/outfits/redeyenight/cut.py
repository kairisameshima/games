import bpy
import numpy as np

import garments as tailor
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bob import bob
from outfits.shared.headwear import vent_covers
from outfits.shared.jewellery import neckerchief
from outfits.shared.redeye import airplane_buckle, back_wing, belt_tag, chest_wing, helmet_wings, lapels, pencil_skirt
from outfits.shared.uniform import covered_briefs, remove_skin_under_sleeves, slim_under_sleeves, stockings
from sew import stiffen

JACKET_HEM = 1.085
SKIRT_HEM = 0.744


def night_opening(co: np.ndarray) -> np.ndarray:
    """A sweetheart front under open lapels, and short cropped sleeves."""
    neck = np.where(co[:, 1] < -0.024, np.abs(co[:, 0]) - 0.50 * (co[:, 2] - 1.177), 1.0)
    return np.minimum(neck, tailor.short_sleeves(co, 0.46))


def build() -> Clothes:
    """Redeye After Dark: a cropped red flight jacket with one button and open lapels, the gold wings
    kept, a pleated mini and true thigh-high stockings, and a small gold aeroplane on her belt."""
    without_jacket_and_shorts()

    jacket = tailor.fitted('flightJacket', 'suit', (*tailor.TORSO, *tailor.ARMS), [tailor.above(JACKET_HEM)], 0.0068,
                           opening=night_opening, hips=0.011, slack=0.012, bending=9.0, frames=18)
    trims_on_jacket = lapels(jacket)
    sewn_to(jacket, trims_on_jacket)
    button = tailor.aim(tailor.boss('button', 0.011, 0.011, 0.005, steps=16), *tailor.front_of(jacket, 0.0, 1.145))
    sewn_to(jacket, [button], 1)
    stiffen(button)

    belt = tailor.belt(bpy.data.objects['body'], width=0.038, ease=0.006)
    buckle = tailor.aim(airplane_buckle(), *tailor.front_of(belt, 0.0, tailor.WAIST))
    parts.rigid(belt, 'hips')
    sewn_to(belt, [buckle], 0)
    tag = belt_tag(belt)

    scarf = neckerchief()
    wings = [chest_wing(jacket), back_wing(jacket), *helmet_wings(), *(parts.rigid(obj, 'head') for obj in vent_covers())]
    slim_under_sleeves(0.46)

    briefs = covered_briefs('trousers')
    skirt, bones = pencil_skirt(belt, SKIRT_HEM)

    hose = stockings('belt')
    mesh = hose[0].data
    mesh.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(mesh.vertices), dtype=np.float32))

    legs = [*hose, *(parts.mirrored(obj, obj.name + 'R') for obj in hose)]
    clothes = Clothes([jacket, *trims_on_jacket, button, belt, buckle, *tag, *scarf, *wings, skirt, *briefs, *legs],
                      [*legwear(bpy.data.objects['body'], socks=False), *handwear(guards=False)],
                      bones, swinging=[skirt, *legs], braids=bob(-0.015))
    remove_skin_under_sleeves(night_opening)
    return clothes
