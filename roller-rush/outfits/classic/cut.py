import bpy

import trims
from dressing import Clothes, handwear, jacket_and_shorts, jacket_details, legwear, sewn_to


def build() -> Clothes:
    jacket, shorts = jacket_and_shorts()
    return Clothes([jacket, shorts, *jacket_details(jacket, shorts), *sewn_to(shorts, trims.shorts_trims(shorts), 1)],
                   [*legwear(bpy.data.objects['body']), *handwear()])
