import bpy
import numpy as np

import garments as tailor
import gear
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.arms import shoulder_plates
from outfits.shared.bodice import helmet_band
from outfits.shared.headwear import forehead_gem
from outfits.shared.jewellery import bangles
from outfits.shared.suits import bra_opening
from outfits.shared.uniform import bind_edges, covered_briefs, hanging_panel, skirt_cone
from sew import settle_waist

# The cuirass covers the torso down to the top of the hip; the belt and its tabs take over from there.
CUIRASS_HEM = 0.965
SASH_WIDTH = 0.040
# The tabs hang from the briefs' own cone, almost to the knee, each narrowing to a point.
TAB_HEM, TAB_FLARE, TAB_ROOM = 0.700, 0.34, 0.006
TABS = 12
TAB_HALF, TAB_POINT = np.radians(14.8), 0.16


def tabs_of(briefs: list[bpy.types.Object]) -> tuple[list[bpy.types.Object], tailor.Bones]:
    """A skirt of narrow, pointed armoured tabs all around the hip."""
    cone = skirt_cone(briefs[0], TAB_HEM, TAB_FLARE, TAB_ROOM)
    tabs, bones = [], {}
    for middle in np.linspace(0, 2 * np.pi, TABS, endpoint=False) - np.pi / 2:
        tab, bones = hanging_panel(cone, middle, TAB_HALF, 1.0, TAB_POINT, 9)
        tabs.append(tab)
    return tabs, bones


def snake_braid(sign: float) -> list[bpy.types.Object]:
    """A gold-tipped double plait sweeping back from each temple."""
    mirror = np.array([sign, 1, 1])
    root = gear.helmet_point(np.radians(31), np.array(0.83), -0.003)
    path = parts.spline([root, [0.110, 0.077, 1.468], [0.105, 0.113, 1.390], [0.143, 0.124, 1.343], [0.198, 0.131, 1.308]], 45)
    turn = np.linspace(0, np.pi * 13, len(path))
    twist = np.column_stack((np.cos(turn), np.sin(turn), 0.32 * np.cos(turn)))
    strands = [parts.tube('plait', 'braid', (path + s * 0.006 * twist) * mirror, 0.010, 0.011, np.array([0, 1, 0]), 8) for s in (-1, 1)]
    end = path[-1] * mirror
    tip = parts.tube('plaitTip', 'clasp', np.array([path[-3] * mirror, end, end + [0.017 * sign, 0.0, -0.011]]),
                     lambda t: 0.016 - t * 0.009, 0.012, np.array([0, 1, 0]), 10)
    return [parts.rigid(obj, 'head') for obj in [*strands, tip]]


def crown_snake(sign: float) -> list[bpy.types.Object]:
    """An S-shaped serpent rearing from the helmet, facing away from its twin."""
    mirror = np.array([sign, 1, 1])
    root = gear.helmet_point(np.radians(-23), np.array(0.66), -0.004)
    path = parts.spline([root, [0.119, -0.067, 1.607], [0.084, -0.059, 1.662], [0.043, -0.057, 1.707],
                         [0.057, -0.059, 1.748], [0.090, -0.066, 1.752], [0.105, -0.075, 1.739]], 48) * mirror
    neck = parts.tube('serpent', 'clasp', path, lambda t: 0.010 + 0.003 * np.sin(t * np.pi), 0.010, np.array([0, -1, 0]), 10)
    snout = parts.tube('cobra', 'clasp', np.array([path[-3], path[-1], path[-1] + [0.017 * sign, -0.004, -0.009]]),
                       lambda t: 0.011 + 0.005 * np.sin(t * np.pi), 0.015, np.array([0, -1, 0]), 12)
    eye = tailor.aim(tailor.boss('cobraEye', 0.004, 0.005, 0.002, steps=10), path[-1] + [0, -0.014, 0.004], np.array([0, -1, 0]))
    parts.label(eye, 'mask')
    return [parts.rigid(obj, 'head') for obj in (neck, snout, eye)]


def regalia() -> list[bpy.types.Object]:
    return [*snake_braid(1), *snake_braid(-1), *crown_snake(1), *crown_snake(-1),
            helmet_band(0.895, 0.019, 'clasp'), *forehead_gem()]


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('cuirass', 'suit', tailor.TORSO, [tailor.above(CUIRASS_HEM)], 0.0062, opening=bra_opening,
                        hips=0.010, slack=0.006, bending=13.0, frames=16)
    edges = bind_edges(top, 0.016)
    cape, cape_bones = tailor.cape(top)
    belt = tailor.belt(top, width=SASH_WIDTH, ease=0.0060)
    buckle = tailor.aim(tailor.boss('buckle', 0.021, 0.021, 0.010, 0.4), *tailor.front_of(belt, 0.0, tailor.WAIST))
    for obj in (belt, buckle):
        sewn_to(top, [obj], 3)
        settle_waist(obj)
    briefs = covered_briefs('trousers')
    tabs, tab_bones = tabs_of(briefs)
    return Clothes([top, *edges, cape, belt, buckle, *briefs, *tabs, *regalia()],
                   [*shoulder_plates(), *bangles(), *handwear(guards=False), *legwear(bpy.data.objects['body'], socks=False)],
                   {**cape_bones, **tab_bones}, swinging=[cape, *tabs])
