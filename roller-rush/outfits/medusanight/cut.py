import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.medusa.cut import regalia
from outfits.shared.jewellery import bangles
from outfits.shared.suits import strap, top_edges
from outfits.shared.uniform import covered_briefs, hanging_panel, skirt_cone
from sew import settle_waist


def scale_top() -> list[bpy.types.Object]:
    """Hammered-gold edges continue from the scales into crossed bands behind her shoulders."""
    top = tailor.fitted('top', 'suit', tailor.TORSO, [], 0.0036, opening=top_edges, frames=0)
    edges = [tailor.tape('edge', 'collar', loop, tailor.UP, 0.007, 0.0024, 96) for loop in tailor.loops(top)]
    tree = parts.surface_tree(bpy.data.objects['body'])
    straps = [strap(tree, [(0.067 * s, -0.126, 1.233), (0.078 * s, -0.090, 1.289), (0.079 * s, -0.010, 1.318),
                           (0.055 * s, 0.066, 1.297), (0, 0.086, 1.232), (-0.084 * s, 0.071, 1.125)], 0.0056)
              for s in (-1, 1)]
    return [top, *sewn_to(top, edges), *sewn_to(bpy.data.objects['body'], straps)]


def split_drapes(under: bpy.types.Object) -> tuple[list[bpy.types.Object], tailor.Bones]:
    """Only the sides carry cloth. The trailing point fans out from each hip."""
    cone = skirt_cone(under, 0.322, 0.145, 0.006)
    drapes = []
    for angle in (0, np.pi):
        cloth, bones = hanging_panel(cone, angle, np.radians(56), 1.0, 0.81, 49)
        co = rig.positions(cloth.data)
        span = np.linspace(-1, 1, 49)
        down = np.linspace(0, 1, len(co) // len(span))[:, None]
        ripple = 0.014 * down**1.5 * np.sin(18 * span + 4 * down)
        rows = co.reshape(-1, len(span), 3)
        rows[:, :, 0] += ripple * np.cos(angle + span)
        rows[:, :, 1] += ripple * np.sin(angle + span)
        rig.place(cloth.data, co)
        cloth.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(co), dtype=np.float32))
        cord = parts.tube('veilEdge', 'collar', rows[-1], 0.0025, 0.0018, np.array([1, 0, 0.2]), 8)
        drapes.extend([cloth, *sewn_to(cloth, [cord], 0)])
    return drapes, bones


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    top = scale_top()
    briefs = covered_briefs('trousers')
    drapes, bones = split_drapes(briefs[0])
    belt = tailor.belt(body, width=0.028, ease=0.008)
    sewn_to(body, [belt], 2)
    settle_waist(belt)
    jewel = tailor.aim(tailor.boss('brooch', 0.015, 0.020, 0.010), *tailor.front_of(belt, 0, tailor.WAIST))
    parts.label(jewel, 'mask')
    sewn_to(belt, [jewel], 0)
    return Clothes([*top, belt, jewel, *briefs, *drapes, *regalia()],
                   [*bangles(), *handwear(guards=False), *legwear(body, socks=False)], bones, swinging=drapes)
