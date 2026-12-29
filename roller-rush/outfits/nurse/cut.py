import garments as tailor
import parts
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.dresses import BUTTONED_SHARE, BUTTON_HEIGHTS, buttoned_dress
from outfits.shared.headwear import folded_cap
from outfits.shared.uniform import covered_briefs, slim_under_sleeves, smooth_skirt, stockings
from sew import settle_waist, slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.745, 0.30


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = buttoned_dress()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    buttons = [tailor.aim(tailor.boss('button', 0.0070, 0.0070, 0.0036, steps=22), *tailor.front_of(top, 0.0, height)) for height in BUTTON_HEIGHTS]
    sash = tailor.belt(top, width=0.040, ease=0.0030)
    buckle = tailor.aim(tailor.heart('buckle', 0.0215, 0.0080), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(top, [obj], 3)
        settle_waist(obj)
    settle_waist(top)
    sewn_to(top, edges)
    sewn_to(top, buttons, 0)
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([top, *edges, skirt, sash, buckle, *buttons, *covered_briefs('tights'), *necklace, folded_cap()],
                      [*stockings('collar'), *handwear(guards=False)], bones, swinging=[skirt])
    slim_under_sleeves(BUTTONED_SHARE)
    slim_under_skirt(SKIRT_HEM)
    return clothes
