import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.frills import arm_ruffle
from outfits.shared.uniform import coins, covered_briefs, hanging_panel, skirt_cone, stockings
from sew import settle_waist

UNDERBUST, CORSET_HEM = 1.111, 0.981
SKIRT_HEM, SKIRT_FLARE, SKIRT_ROOM = 0.560, 0.30, 0.0022
# Ragged strips all the way around her hips: angle, half-width, how far down the cone they reach, and how pointed their tips are.
PANELS = (
    (10, 22, 0.91, 0.35), (55, 23, 0.62, 0.21), (99, 21, 0.80, 0.30), (145, 23, 0.50, 0.16),
    (195, 26, 0.86, 0.35), (245, 21, 0.55, 0.20), (295, 25, 0.96, 0.33), (336, 15, 0.55, 0.21),
)


def peasant_opening(co: np.ndarray) -> np.ndarray:
    """A gathered neckline with a shallow dip, tucked just under the corset."""
    x, y, z = co.T
    front = rig.smoothstep(0.03, -0.035, y)
    droop = 0.027 * np.exp(-(x / 0.041) ** 2)
    top = 1.207 + front * (0.032 - droop)
    return np.minimum(top - z, z - (UNDERBUST - 0.012))


def corset_belt() -> list[bpy.types.Object]:
    """A wide, boned, dark leather corset cinching her waist: a trimmed top edge and a fringe of coins along the bottom."""
    band = tailor.fitted('corset', 'belt', (rig.BELLY, rig.CHEST), [tailor.above(CORSET_HEM), tailor.below(UNDERBUST)], 0.0115, frames=0)
    settle_waist(band)
    top_loop = max(tailor.loops(band), key=lambda loop: loop[:, 2].mean())
    bottom_loop = min(tailor.loops(band), key=lambda loop: loop[:, 2].mean())
    trim = tailor.tape('corsetTrim', 'collar', top_loop, tailor.UP, 0.010, 0.0030)
    fringe = coins(band, bottom_loop, 30, 0.0090)
    return [band, *sewn_to(band, [trim]), fringe]


def torn_skirt(under: bpy.types.Object) -> tuple[list[bpy.types.Object], tailor.Bones]:
    """Ragged strips of different lengths all around her hips, instead of one even hem."""
    cone = skirt_cone(under, SKIRT_HEM, SKIRT_FLARE, SKIRT_ROOM)
    strips, bones = [], {}
    for middle, half, length, point in PANELS:
        panel, pbones = hanging_panel(cone, np.radians(middle), np.radians(half), length, point, 15)
        strips.append(panel)
        bones.update(pbones)
    return strips, bones


def tricorn() -> list[bpy.types.Object]:
    """Brim folded up on three sides with a ragged edge, pinned at the front with a gold coin; a short crown."""
    turn = np.linspace(0, 2 * np.pi, 108, endpoint=False)
    foot = gear.helmet_point(turn, 0.86, -0.003)
    out = np.stack([np.cos(turn), np.sin(turn), np.zeros(len(turn))], 1)
    corner = (0.5 + 0.5 * np.cos(3 * (turn + np.pi / 2))) ** 1.6
    wide, lift = 0.026 + 0.077 * corner, 0.100 - 0.066 * corner
    ragged = 0.0035 * np.sin(turn * 17) * (1 - corner)
    profile = [(0.0, 0.0026), (0.4, 0.0026), (0.75, 0.0022), (0.97, 0.0016), (1.0, 0.0), (0.97, -0.0016), (0.75, -0.0022), (0.4, -0.0026), (0.0, -0.0026)]
    rows = [foot + out * (wide * np.sin(share * np.pi / 2) - thick + ragged)[:, None] + np.outer(lift * share ** 1.5, tailor.UP) for share, thick in profile]
    brim = parts.grid('tricorn', 'cape', np.array(rows), wrap=True)
    crown = parts.grid('crown', 'cape', gear.helmet_point(turn[None, ::3], np.linspace(0.88, 0.05, 11)[:, None], -0.006), wrap=True, close_ends=True)
    rim = parts.tube('hatBraid', 'clasp', np.vstack([rows[4], rows[4][:2]]), 0.003, 0.003, tailor.UP, 8)
    pin = tailor.aim(tailor.boss('coinPin', 0.019, 0.019, 0.006, steps=24), rows[2][89], np.array([0.57, -0.73, 0.38]))
    return [parts.rigid(obj, 'head') for obj in (brim, crown, rim, pin)]


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('chemise', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0048, opening=peasant_opening,
                        hips=0.010, slack=0.005, bending=11.0, frames=14)
    hem = max(tailor.loops(top), key=lambda loop: loop[:, 2].mean())
    edges = sewn_to(top, [tailor.tape('neckline', 'collar', hem, tailor.UP, 0.009)])
    corset = corset_belt()
    briefs = covered_briefs('trousers')
    strips, bones = torn_skirt(briefs[0])
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    return Clothes([top, *edges, *corset, *strips, *briefs, *necklace, *tricorn()],
                   [*stockings('collar'), *arm_ruffle(0.22, 0.074, 0.031), *arm_ruffle(0.67, 0.028, 0.015), *handwear(guards=False)],
                   bones, swinging=strips)
