import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.arms import bracers, shoulder_plates
from outfits.shared.chains import PathShape
from outfits.shared.headwear import forehead_gem
from outfits.shared.suits import straps, top_edges
from outfits.shared.uniform import covered_briefs, hanging_panel, skirt_cone, stockings
from sew import settle_waist

PANEL_HEM, PANEL_FLARE, PANEL_ROOM = 0.560, 0.14, 0.002
FRONT, BACK = -np.pi / 2, np.pi / 2


def breastplate() -> list[bpy.types.Object]:
    top = tailor.fitted('top', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0042, opening=top_edges, frames=0)
    return [top, *sewn_to(top, [tailor.tape('edge', 'collar', loop, tailor.UP, 0.0075, 0.0034, 96) for loop in tailor.loops(top)])]


def elf_ear() -> bpy.types.Object:
    """The left ear: a long leaf that points outward, back and a little up from below the rim of the helmet."""
    path = parts.spline([(0.082, -0.032, 1.468), (0.108, -0.024, 1.474), (0.150, 0.000, 1.492), (0.196, 0.032, 1.516), (0.228, 0.056, 1.536)], 30)
    share = np.linspace(0, 1, 30)
    wide = PathShape(share, 0.0205 * np.sin(np.pi * (0.22 + 0.78 * share)) ** 0.8 + 0.0008)
    thick = PathShape(share, 0.0052 * (1 - share) + 0.0010)
    return parts.rigid(parts.tube('elfEar', 'fur', path, wide, thick, np.array([0.25, -0.95, 0.1]), 14), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    briefs = covered_briefs('trousers')
    cone = skirt_cone(briefs[0], PANEL_HEM, PANEL_FLARE, PANEL_ROOM)
    front, bones = hanging_panel(cone, FRONT, np.radians(23), 0.96)
    back, _ = hanging_panel(cone, BACK, np.radians(36), 1.0)
    belt = tailor.belt(body, width=0.044, ease=0.0070)
    buckle = tailor.aim(tailor.boss('buckle', 0.024, 0.030, 0.009), *tailor.front_of(belt, 0.0, tailor.WAIST))
    for obj in (belt, buckle):
        sewn_to(body, [obj], 3)
        settle_waist(obj)
    band, pendant = tailor.choker()
    parts.label(band, 'collar')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    return Clothes([*breastplate(), *straps(), *briefs, front, back, belt, buckle, *necklace, *forehead_gem()],
                   [*shoulder_plates(), *bracers(), *stockings('collar'), *handwear(guards=False), elf_ear()], bones, swinging=[front, back])
