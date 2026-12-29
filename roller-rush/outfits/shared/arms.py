import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import sewn_to
from sew import borrow_weights, stiffen

# Share of the upper arm that stays bare above the bracers.
BRACER_TOP = 0.86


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


def bracers() -> list[bpy.types.Object]:
    covers = tailor.fitted('bracers', 'coat', tailor.ARMS, [], 0.0036, opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.95), -tailor.short_sleeves(co, BRACER_TOP)), frames=0)
    return [covers, *sewn_to(covers, [tailor.tape('bracerEdge', 'collar', loop, tailor.arm_axis(loop), 0.010, 0.0034) for loop in tailor.loops(covers)])]


# Share of the upper arm above the long gloves.
GLOVE_TOP = 0.38


def long_gloves() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    sleeves = tailor.fitted('gloves', 'tights', tailor.ARMS, [], 0.0024, opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.99), -tailor.short_sleeves(co, GLOVE_TOP)), frames=0)
    bands = [tailor.tape('gloveBand', 'collar', loop, tailor.arm_axis(loop), 0.012, 0.0030) for loop in tailor.loops(sleeves)]
    return sleeves, bands


def wrist_sweatband() -> bpy.types.Object:
    """A thick towelling band above the left wrist."""
    band = tailor.fitted('sweatband', 'lining', (rig.FOREARM,), [], 0.0058, opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.90), -tailor.sleeve_end(co, 0.66)), frames=0)
    return band
