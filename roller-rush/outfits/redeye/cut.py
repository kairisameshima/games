import bpy

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock
from outfits.shared.bob import bob
from outfits.shared.headwear import vent_covers
from outfits.shared.jewellery import neckerchief
from outfits.shared.redeye import back_wing, belt_tag, chest_wing, helmet_wings, lapels, pencil_skirt
from outfits.shared.uniform import covered_briefs, remove_skin_under_sleeves
from sew import stiffen

JACKET_HEM = 0.965
SKIRT_HEM = 0.650
# Each row of the double-breasted front, either side of the centre.
BUTTONS = ((0.030, 1.145), (0.030, 1.098), (0.030, 1.051))


def build() -> Clothes:
    """Redeye: a double-breasted flight blazer with gold wings, a side-pleated long skirt over sheer
    tights, a silk scarf, and the airline's travel tag on her belt."""
    without_jacket_and_shorts()

    blazer = tailor.fitted('blazer', 'suit', (*tailor.TORSO, *tailor.ARMS), [tailor.above(JACKET_HEM)], 0.0105,
                           opening=lambda co: tailor.sleeve_end(co, 0.88), hips=0.013, slack=0.028, bending=9.0, frames=20)
    trims_on_blazer = lapels(blazer)
    sewn_to(blazer, trims_on_blazer)
    buttons = []
    for side in (-1, 1):
        for x, z in BUTTONS:
            button = tailor.aim(tailor.boss('button', 0.010, 0.010, 0.005, steps=16), *tailor.front_of(blazer, side * x, z))
            sewn_to(blazer, [button], 1)
            stiffen(button)
            buttons.append(button)

    belt = tailor.belt(blazer, width=0.036, ease=0.0012)
    buckle = tailor.aim(tailor.boss('buckle', 0.020, 0.014, 0.006, 0.4), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(blazer, [belt], 3)
    sewn_to(belt, [buckle], 0)
    tag = belt_tag(belt)

    scarf = neckerchief()
    wings = [chest_wing(blazer), back_wing(blazer), *helmet_wings(), *(parts.rigid(obj, 'head') for obj in vent_covers())]

    briefs = covered_briefs('trousers')
    skirt, bones = pencil_skirt(blazer, SKIRT_HEM)

    clothes = Clothes([blazer, *trims_on_blazer, *buttons, belt, buckle, *tag, *scarf, *wings, skirt, *briefs],
                      [*ankle_sock(0.80, False), *legwear(bpy.data.objects['body'], socks=False), *handwear(guards=False)],
                      bones, swinging=[skirt], sealed=(rig.UPPER_ARM,), braids=bob(-0.015))
    remove_skin_under_sleeves()
    return clothes
