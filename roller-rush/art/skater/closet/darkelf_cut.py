import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet import devil_cut, tide_cut
from closet.uniform import covered_briefs, hanging_panel, skirt_cone, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import borrow_weights, settle_waist, stiffen

PANEL_HEM, PANEL_FLARE, PANEL_ROOM = 0.560, 0.14, 0.002
FRONT, BACK = -np.pi / 2, np.pi / 2
# Share of the upper arm that stays bare above the bracers.
BRACER_TOP = 0.86


def breastplate() -> list[bpy.types.Object]:
    top = tailor.fitted('top', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0042, opening=tide_cut.top_edges, frames=0)
    return [top, *sewn_to(top, [tailor.tape('edge', 'collar', loop, tailor.UP, 0.0075, 0.0034, 96) for loop in tailor.loops(top)])]


def shoulder_plates() -> list[bpy.types.Object]:
    """Three domed plates over the left shoulder, each a little below the one before."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body)
    joint = np.array(rig.joints()['armL'][1])
    plates = []
    for degrees, half_width, half_height, rise in ((62, 0.036, 0.046, 0.0100), (36, 0.034, 0.044, 0.0065), (10, 0.030, 0.040, 0.0035)):
        way = np.array([np.cos(np.radians(degrees)), 0.0, np.sin(np.radians(degrees))])
        hit = np.array(tree.ray_cast(Vector(joint + way * 0.2), Vector(-way))[0])
        plate = tailor.boss('shoulderPlate', half_height, half_width, 0.016, 0.8)
        # Built with its width along x, it has to lie across the shoulder from front to back.
        across, along = np.array([0, 1.0, 0]), np.cross(way, [0, 1.0, 0])
        rig.place(plate.data, rig.positions(plate.data) @ np.stack([across, along, way]) + hit + way * rise)
        borrow_weights(plate, [body])
        stiffen(plate)
        plates.append(plate)
    return plates


def elf_ear() -> bpy.types.Object:
    """The left ear: a long leaf that points outward, back and a little up from below the rim of the helmet."""
    path = parts.spline([(0.082, -0.032, 1.468), (0.108, -0.024, 1.474), (0.150, 0.000, 1.492), (0.196, 0.032, 1.516), (0.228, 0.056, 1.536)], 30)
    share = np.linspace(0, 1, 30)
    wide = devil_cut.PathShape(share, 0.0205 * np.sin(np.pi * (0.22 + 0.78 * share)) ** 0.8 + 0.0008)
    thick = devil_cut.PathShape(share, 0.0052 * (1 - share) + 0.0010)
    return parts.rigid(parts.tube('elfEar', 'fur', path, wide, thick, np.array([0.25, -0.95, 0.1]), 14), 'head')


def forehead_gem() -> list[bpy.types.Object]:
    point = gear.helmet_point(np.array(-np.pi / 2), np.array(0.84), -0.001)
    out = np.array([0, -0.96, 0.28])
    setting = tailor.aim(tailor.boss('gemSetting', 0.016, 0.023, 0.005), point, out)
    gem = tailor.aim(tailor.boss('gem', 0.0105, 0.0165, 0.011), point, out)
    parts.label(gem, 'mask')
    return [parts.rigid(obj, 'head') for obj in (setting, gem)]


def bracers() -> list[bpy.types.Object]:
    covers = tailor.fitted('bracers', 'coat', tailor.ARMS, [], 0.0036, opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.95), -tailor.short_sleeves(co, BRACER_TOP)), frames=0)
    return [covers, *sewn_to(covers, [tailor.tape('bracerEdge', 'collar', loop, tailor.arm_axis(loop), 0.010, 0.0034) for loop in tailor.loops(covers)])]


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
    return Clothes([*breastplate(), *tide_cut.straps(), *briefs, front, back, belt, buckle, *necklace, *forehead_gem()],
                   [*shoulder_plates(), *bracers(), *stockings('collar'), *handwear(guards=False), elf_ear()], bones, swinging=[front, back])
