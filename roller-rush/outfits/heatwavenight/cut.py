import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.gal.cut import hoop_earring
from outfits.shared.headwear import FLOWER, hibiscus, perched_shades
from outfits.shared.jewellery import waist_chain
from outfits.shared.suits import straps, top_edges
from outfits.shared.uniform import covered_briefs, skirt_cone

# The sarong sits low on her hips, down to a long point and up short on the other side.
SARONG_TOP, LONG_HEM = 0.967, 0.285
# The hem drops from a flower at her left hip, then rises across the front.
SARONG_OPEN, SARONG_SPAN = -34.0, 338.0
SARONG_WAY = [0.0, 0.095, 0.26, 0.50, 0.68, 0.85, 1.0]
SARONG_LENGTHS = [0.12, 1.0, 0.82, 0.57, 0.46, 0.31, 0.13]


def sheer_sarong(under: bpy.types.Object) -> tuple[list[bpy.types.Object], tailor.Bones]:
    """A flowing, sheer wrap over the swappable briefs: short at her right hip, around to a long, trailing point over her left thigh."""
    cone = skirt_cone(under, LONG_HEM, 0.195, 0.006)
    levels = np.linspace(0, 1, len(cone.z))
    way = np.linspace(0, 1, 120)
    turn = np.radians(SARONG_OPEN + SARONG_SPAN * way)
    top_share = (cone.z[0] - SARONG_TOP) / (cone.z[0] - cone.z[-1])
    length = np.interp(way, SARONG_WAY, SARONG_LENGTHS)
    for _ in range(20):
        length[1:-1] = length[1:-1] * 0.5 + 0.25 * (length[:-2] + length[2:])
    share = np.linspace(0, 1, 30)[:, None]
    down = top_share + (length[None, :] - top_share) * share
    around = cone.at(turn)
    rows = np.stack([np.stack([np.interp(down[:, j], levels, around[:, j, axis]) for axis in range(3)], 1) for j in range(len(turn))], 1)
    # Soft folds run out from the hip and get deeper toward the trailing hem.
    fold = np.sin(way * 46 + 2.0 * np.sin(way * 7))[None, :] * share ** 1.3
    rows[..., :2] += (0.0035 + 0.0065 * fold)[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    cloth = parts.grid('sarong', 'skirt', rows)
    cloth.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(cloth.data.vertices), dtype=np.float32))
    bones = tailor.swing(cloth, cone, np.tile(turn, 30), down.ravel())
    edge_line = np.vstack([rows[1:, 0], rows[-1, 1:-1], rows[::-1, -1][:-1]])
    hem = parts.tube('sarongHem', 'collar', edge_line, 0.0028, 0.0020, tailor.UP, 8)
    sewn_to(cloth, [hem], 0)
    flower = hibiscus()
    root = gear.helmet_point(np.array(np.radians(FLOWER)), np.array(0.80), -0.007)
    for petal in flower:
        rig.place(petal.data, (rig.positions(petal.data) - root) * 1.10 + rows[0, 0] + [0.009, -0.010, 0.0])
        parts.rigid(petal, 'hips')
    return [cloth, hem, *flower], bones


def bikini_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """Just the halter cups. The bottom is the swappable briefs, not a fixed bikini bottom."""
    top = tailor.fitted('top', 'suit', tailor.TORSO, [], 0.0036, opening=top_edges, frames=0)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        axis = tailor.UP if abs(middle[0]) < 0.03 else np.array([np.sign(middle[0]) * 0.75, 0.0, 0.66])
        edges += sewn_to(top, [tailor.tape('edge', 'collar', loop, axis, 0.0055, 0.0024, 96)])
    return top, edges


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bikini_top()
    ties = straps()
    briefs = covered_briefs('trousers')
    wrap, bones = sheer_sarong(briefs[0])
    chain = waist_chain()
    return Clothes([top, *edges, *ties, *wrap, chain, *perched_shades(), *briefs],
                   [hoop_earring(), *handwear(guards=False), *legwear(bpy.data.objects['body'], socks=False)], bones, swinging=wrap)
