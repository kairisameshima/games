import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.frills import arm_ruffle, helmet_rose, on_cone, rose, tier
from outfits.shared.jewellery import bangles
from outfits.shared.suits import straps
from outfits.shared.uniform import covered_briefs, skirt_cone, stockings
from sew import settle_waist

# A slit at the left thigh, sweeping down to a high-low hem behind her calves.
SKIRT_HEM, SKIRT_FLARE = 0.38, 0.30
SLIT = np.radians(296)
LENGTH_LOW, LENGTH_HIGH = 0.30, 0.96
# Each overlapping ruffle follows the same arch as the slit.
CASCADE = ((0.56, 0.19, 0.027, 18, 0.0), (0.68, 0.21, 0.034, 20, 1.2), (0.81, 0.19, 0.042, 22, 2.3))


def hem_length(turn: np.ndarray) -> np.ndarray:
    """Nearly full length all around; a narrow notch bares her left thigh through the slit."""
    notch = np.clip(np.cos(turn - SLIT), 0, 1) ** 6
    return LENGTH_HIGH - (LENGTH_HIGH - LENGTH_LOW) * notch


def skirt(under: bpy.types.Object) -> tuple[list[bpy.types.Object], tailor.Bones]:
    cone = skirt_cone(under, SKIRT_HEM, SKIRT_FLARE, 0.003)
    turn = np.linspace(0, 2 * np.pi, 240, endpoint=False)
    length = hem_length(turn)
    down = np.linspace(0, 1, 22)[:, None] * length[None, :] * 0.97
    base = parts.grid('skirt', 'skirt', on_cone(cone, turn, down), wrap=True, flip=True)
    bones = tailor.swing(base, cone, np.tile(turn, len(down)), down.ravel())
    cascade = []
    for layer in CASCADE:
        cascade += tier(cone, length, turn, *layer)
    return [base, *cascade], bones


def comb() -> bpy.types.Object:
    """A tall, wide comb standing up behind the top of the helmet."""
    root = gear.helmet_point(np.array(np.pi / 2), np.array(0.34), 0.006)
    turn = np.radians(np.linspace(-74, 74, 55))
    reach = 0.138 + 0.012 * np.abs(np.cos(turn * 6.0))
    outline = [np.stack([np.sin(turn) * reach * v, np.full(55, 0.021 * v ** 2), np.cos(turn) * reach * v], 1) for v in (0.20, 0.40, 0.60, 0.80, 0.94, 1.0)]
    front, back = [root + row - [0, 0.0024, 0] for row in outline], [root + row + [0, 0.0024, 0] for row in outline]
    return parts.rigid(parts.grid('comb', 'clasp', np.array([*front, *back[::-1]])), 'head')


def open_back(co: np.ndarray) -> np.ndarray:
    """A sweetheart front, fitted close over her ribs, and bare down the whole back for the crossed straps to carry."""
    x, y, z = co.T
    front = rig.smoothstep(0.03, -0.04, y)
    lobe = np.exp(-((np.abs(x) - 0.062) / 0.036) ** 2)
    return front * (1.214 + 0.030 * lobe) + (1 - front) * 1.019 - z


def bound_edges(top: bpy.types.Object, width: float = 0.008) -> list[bpy.types.Object]:
    """Binds the raw edge the open back leaves: the sweetheart neckline, around the open back and down to the hem, in one loop."""
    edges = []
    for loop in tailor.loops(top):
        axis = tailor.UP if np.ptp(loop[:, 2]) < 0.05 else np.array([0, -0.3, 0.95])
        edges.append(tailor.tape('edge', 'collar', loop, axis, width, 0.0032, 128))
    return edges


def hip_roses(sash: bpy.types.Object) -> list[bpy.types.Object]:
    """A spray of roses pinned where the cascade spills out of the slit."""
    point, out = tailor.front_of(sash, 0.112, tailor.WAIST - 0.004)
    big = rose(point + out * 0.007, out, 0.038)
    point2, out2 = tailor.front_of(sash, 0.086, tailor.WAIST - 0.016)
    small = rose(point2 + out2 * 0.006, out2, 0.024)
    return [big, small]


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('dressTop', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [tailor.above(0.962)], 0.0054, opening=open_back, hips=0.010, slack=0.004, bending=11.0, frames=16)
    edges = bound_edges(top)
    cloth, bones = skirt(top)
    sash = tailor.belt(top, width=0.044, ease=0.0035)
    sewn_to(top, [sash], 3)
    for obj in (sash, top):
        settle_waist(obj)
    sewn_to(top, edges)
    roses = hip_roses(sash)
    sewn_to(sash, roses, 1)
    sleeve = arm_ruffle(0.34, 0.060, 0.024)
    lace = sleeve[1].data
    lace.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(lace.vertices), dtype=np.float32))
    band, pendant = tailor.choker()
    parts.label(band, 'collar')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    return Clothes([top, *edges, *straps(), *cloth, sash, *necklace, *roses, helmet_rose(-28, 0.56, 0.058), comb(), *bangles(), *covered_briefs('trousers')],
                   [*stockings('collar'), *sleeve, *handwear(guards=False)], bones, swinging=cloth)
