import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import parts
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.headwear import hibiscus, wide_brim
from outfits.shared.jewellery import bangles, waist_chain
from outfits.shared.suits import bikini, remove_skin_under_briefs, straps
from sew import join_thighs

# The sarong sits low on her hips. Angles go around her from her left (0) over the back (90) to the front (270).
SARONG_TOP, SARONG_HEM, KNOT = 0.944, 0.585, -28.0
# Where along the way around her the sarong is how long, as a share of its full length. It opens in front of her left thigh.
SARONG_WAY, SARONG_LENGTHS = [0.0, 0.12, 0.35, 0.62, 0.85, 1.0], [0.40, 0.72, 0.98, 1.00, 0.74, 0.34]
SARONG_TURN = 318.0

Bones = dict[str, tuple[str, Vector, Vector]]


def sarong(under: bpy.types.Object) -> tuple[list[bpy.types.Object], Bones]:
    """A cloth wrapped once around her hips, longest behind her right leg, and knotted at her left hip."""
    cone = tailor.cone_around([under], SARONG_HEM, 0.20)
    levels, heights = np.linspace(0, 1, len(cone.z)), 26
    way = np.linspace(0, 1, 110)
    turn = np.radians(KNOT + SARONG_TURN * way)
    start = (cone.z[0] - SARONG_TOP) / (cone.z[0] - cone.z[-1])
    length = np.interp(way, SARONG_WAY, SARONG_LENGTHS)
    for _ in range(30):
        length[1:-1] = length[1:-1] * 0.5 + 0.25 * (length[:-2] + length[2:])
    share = np.linspace(0, 1, heights)[:, None]
    down = start + (length[None, :] - start) * share
    around = cone.at(turn)
    rows = np.stack([np.stack([np.interp(down[:, j], levels, around[:, j, axis]) for axis in range(3)], 1) for j in range(len(turn))], 1)
    # Folds run out from the knot and get deeper toward the hem.
    fold = np.sin(way * 58 + 2.0 * np.sin(way * 9))[None, :] * share ** 1.3
    rows[..., :2] += (0.0040 + 0.0075 * fold)[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    cloth = parts.grid('sarong', 'skirt', rows)
    bones = tailor.swing(cloth, cone, np.tile(turn, heights), down.ravel())
    edge = np.vstack([rows[1:, 0], rows[-1, 1:-1], rows[::-1, -1][:-1]])
    hem = parts.tube('sarongHem', 'collar', edge, 0.0030, 0.0022, tailor.UP, 8)
    sewn_to(cloth, [hem], 0)
    out = [cloth, hem]

    at = np.radians(KNOT + 4)
    centre = rows[1, 2] + np.array([np.cos(at), np.sin(at), 0]) * 0.010
    face = np.array([np.cos(at), np.sin(at), 0.0])
    side = np.cross(tailor.UP, face)
    knot = [tailor.torus('bow', 'skirt', centre, side, 0.013, 0.011, 0.0, 20, 14)]
    for sign, long in ((1.0, 0.165), (-1.0, 0.125)):
        along = np.linspace(0, 1, 14)
        path = centre + np.outer(sign * 0.045 * np.sin(along * 1.7), side) + np.outer(0.014 + 0.018 * along, face) - np.outer(long * along ** 1.15, tailor.UP)
        half = 0.010 + 0.022 * np.sin(np.pi * (0.12 + 0.80 * along)) ** 0.8
        leaf = np.array([path + np.outer(v * half, side) + np.outer(0.004 * np.cos(v * 4 + along * 5), face) for v in np.linspace(-1, 1, 7)])
        knot.append(parts.grid('tie', 'skirt', leaf))
    for obj in knot:
        parts.rigid(obj, 'hips')
    return [*out, *knot], bones


def hat_band() -> bpy.types.Object:
    turn = np.linspace(0, 2 * np.pi, 72, endpoint=False)
    rows = [np.array([gear.helmet_point(np.array(a), np.array(t), inset) for a in turn]) for t, inset in ((0.905, 0.004), (0.900, -0.0040), (0.860, -0.0046), (0.800, -0.0042), (0.790, 0.004))]
    return parts.rigid(parts.grid('hatBand', 'collar', np.array(rows), wrap=True), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    join_thighs(bpy.data.objects['body'])
    pieces, edges = bikini()
    wrapped, bones = sarong(pieces[1])
    clothes = Clothes([*pieces, *edges, *straps(), *wrapped, waist_chain(), wide_brim(), hat_band(), *hibiscus()], bangles(), bones, swinging=wrapped)
    remove_skin_under_briefs()
    return clothes
