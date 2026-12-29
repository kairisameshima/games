import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
from closet import darkelf_cut
from closet.uniform import bind_edges, covered_briefs, feather, fluff, hanging_panel, skirt_cone, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist

PLATE_HEM = 1.075
STRAP_HEM, STRAP_FLARE, STRAP_ROOM = 0.728, 0.30, 0.002
STRAPS = 9


def plate_opening(co: np.ndarray) -> np.ndarray:
    neck = np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - np.clip(0.60 * (co[:, 2] - 1.200), -0.05, 0.052), 1.0)
    return np.minimum(neck, tailor.armhole(co, 0.108, 0.090))


def helmet_wing() -> tuple[bpy.types.Object, bpy.types.Object]:
    """Five feathers that sweep up and back from the left side of the helmet, behind a round boss."""
    root = gear.helmet_point(np.array(np.radians(-4)), np.array(0.66), -0.002)
    out = np.array([0.94, -0.10, 0.22])
    blades = [feather(root + out * 0.0035 * i + [0, 0.004 * i, 0.004 * i], np.array([0.16 + 0.03 * i, 0.30 + 0.26 * i, 1.0 - 0.17 * i]), out, 0.175 - 0.021 * i, 0.021, 0.10) for i in range(5)]
    boss = tailor.aim(tailor.boss('wingBoss', 0.021, 0.021, 0.013), root + out * 0.012, out)
    parts.label(boss, 'collar')
    return parts.rigid(parts.join('helmetWing', blades), 'head'), parts.rigid(boss, 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    plate = tailor.fitted('cropTop', 'suit', tailor.TORSO, [tailor.above(PLATE_HEM)], 0.0068, opening=plate_opening, hips=0.010, slack=0.002, bending=16.0, frames=12)
    fur_collar = sewn_to(plate, [fluff('collarFur', tailor.neckline(plate), np.array([0, -0.35, 0.94]), 0.0150)])
    cape, cape_bones = tailor.cape(plate)
    briefs = covered_briefs('trousers')
    cone = skirt_cone(briefs[0], STRAP_HEM, STRAP_FLARE, STRAP_ROOM)
    straps, bones = [], {}
    for middle in np.linspace(0, 2 * np.pi, STRAPS, endpoint=False) - np.pi / 2:
        strap, bones = hanging_panel(cone, middle, np.radians(18.5), 1.0, 0.14, 9)
        straps.append(strap)
    belt = tailor.belt(body, width=0.050, ease=0.0070)
    buckle = tailor.aim(tailor.boss('buckle', 0.028, 0.028, 0.010), *tailor.front_of(belt, 0.0, tailor.WAIST))
    for obj in (belt, buckle):
        sewn_to(body, [obj], 3)
        settle_waist(obj)
    return Clothes([plate, *bind_edges(plate, 0.016), *fur_collar, cape, *briefs, *straps, belt, buckle],
                   [*darkelf_cut.shoulder_plates(), *darkelf_cut.bracers(), *stockings('collar'), *handwear(guards=False), *helmet_wing()], {**bones, **cape_bones}, swinging=[cape, *straps])
