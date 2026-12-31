import bpy
import numpy as np

import garments as tailor
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.kitsune.cut import loose_sleeves
from outfits.ninetails.cut import fox_ear, fox_mask, nine_tails
from outfits.shared.bow import back_bow
from outfits.shared.frills import on_cone
from outfits.shared.jewellery import collar_with_bell
from outfits.shared.suits import crossed_front
from outfits.shared.uniform import covered_briefs, skirt_cone
from sew import settle_waist

# The wrap top crops short, baring the midriff above the obi.
CROP_HEM = 1.078
SASH = 0.074


def asym_skirt(under: bpy.types.Object) -> tuple[bpy.types.Object, tailor.Bones]:
    """A pleated wrap with a rising diagonal at the front and a point over the left thigh."""
    cone = skirt_cone(under, 0.605, 0.37)
    turn = np.linspace(0, 2 * np.pi, 192, endpoint=False)
    lobe = np.maximum(0, np.cos(turn + 0.28))**7
    down = np.outer(np.linspace(0, 1, 25), 0.635 + 0.365 * lobe)
    rows = on_cone(cone, turn, down)
    fold = 0.013 * down * np.cos(24 * turn + down * 0.34)
    rows[..., :2] += fold[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    skirt = parts.grid('wrap', 'skirt', rows, wrap=True, flip=True)
    return skirt, tailor.swing(skirt, cone, np.tile(turn, len(down)), down.ravel())


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('wrapTop', 'coat', tailor.TORSO, [tailor.above(CROP_HEM)], 0.0058, opening=crossed_front,
                        hips=0.010, slack=0.004, bending=12.0, frames=16)
    edges = [tailor.tape('edge', 'lining', loop, np.array([np.sign(loop.mean(0)[0]) * 0.93, 0, 0.36]) if abs(loop.mean(0)[0]) > 0.05
                         else np.array([0, -0.35, 0.94]), 0.010) for loop in tailor.loops(top)]
    sewn_to(top, edges)
    body = bpy.data.objects['body']
    sash = tailor.belt(body, width=SASH, ease=0.008)
    sewn_to(body, [sash], 3)
    settle_waist(sash)
    bow, bow_bones = back_bow(sash)
    briefs = covered_briefs('trousers')
    skirt, skirt_bones = asym_skirt(sash)
    sleeves, bands = loose_sleeves()
    sewn_to(sleeves, bands)
    tails, tail_bones = nine_tails()
    return Clothes([top, *edges, sash, *briefs, skirt, *collar_with_bell(), parts.rigid(fox_mask(), 'head'), *tails, *bow],
                   [sleeves, *bands, parts.rigid(fox_ear(), 'head'), *legwear(body, socks=False), *handwear(guards=False)],
                   {**skirt_bones, **bow_bones, **tail_bones}, swinging=[skirt, *tails, *bow])
