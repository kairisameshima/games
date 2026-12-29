import bpy

import garments as tailor
from dressing import Clothes, handwear, legwear, without_jacket_and_shorts
from outfits.shared.headwear import helmet_sweatband
from outfits.shared.suits import bra_opening
from outfits.shared.uniform import bind_edges, remove_skin_under_shorts, tight_shorts

BRA_HEM = 1.090
SHORTS_TOP, SHORTS_HEM = 0.985, 0.752


def build() -> Clothes:
    without_jacket_and_shorts()
    bra = tailor.fitted('cropTop', 'suit', tailor.TORSO, [tailor.above(BRA_HEM)], 0.0044, opening=bra_opening, hips=0.007, slack=0.004, bending=12.0, frames=14)
    clothes = Clothes([bra, *bind_edges(bra, 0.022), *tight_shorts(SHORTS_TOP, SHORTS_HEM), helmet_sweatband()], [*legwear(bpy.data.objects['body']), *handwear()])
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return clothes
