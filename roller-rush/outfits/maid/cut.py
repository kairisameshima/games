import bpy
import numpy as np

import garments as tailor
import gear
import parts
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import back_bow
from outfits.shared.dresses import PUFFED_SHARE, apron, puffed_dress
from outfits.shared.frills import shoulder_ruffle
from outfits.shared.uniform import covered_briefs, skirt_cone, slim_under_sleeves, stockings
from sew import settle_waist, slim_under_skirt

WAISTBAND = 0.050


def headpiece() -> list[bpy.types.Object]:
    """A frilled band that stands up on the helmet from ear to ear, with a black ribbon at its foot."""
    left = [gear.helmet_point(np.array(0.0), np.array(t)) for t in np.linspace(0.62, 0.0, 14)]
    path = parts.spline([*left, *(p * [-1, 1, 1] for p in left[-2::-1])], 110)
    out = path - gear.HELMET
    out /= np.linalg.norm(out, axis=1, keepdims=True)
    share = np.linspace(0, 1, len(path))
    height = 0.046 * np.sin(np.pi * share) ** 0.45
    rows = []
    for v in np.linspace(0, 1, 8):
        wave = np.stack([np.zeros(len(path)), -0.010 - 0.016 * v + 0.0075 * v * np.cos(share * 128), np.zeros(len(path))], 1)
        rows.append(path + out * (height * v - 0.002)[:, None] + wave)
    ribbon = parts.tube('headRibbon', 'ribbon', path + [0, -0.004, 0], 0.0085, 0.0034, out, 12, power=0.6)
    return [parts.rigid(parts.grid('headFrill', 'frill', np.array(rows)), 'head'), parts.rigid(ribbon, 'head')]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = puffed_dress()
    skirt, bones = tailor.skirt(top)
    panel = apron(skirt_cone(top))
    ruffle = shoulder_ruffle(top)
    sash = tailor.belt(top, width=WAISTBAND, ease=0.0045)
    sewn_to(top, [sash], 3)
    for obj in (sash, top):
        settle_waist(obj)
    sewn_to(top, edges)
    bow, bow_bones = back_bow(sash)
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([top, *edges, skirt, panel, sash, *bow, *covered_briefs('tights'), *necklace, *headpiece()],
                      [ruffle, *stockings('collar'), *handwear(guards=False)], {**bones, **bow_bones}, swinging=[skirt, panel, *bow])
    slim_under_sleeves(PUFFED_SHARE)
    slim_under_skirt(tailor.SKIRT_HEM)
    return clothes
