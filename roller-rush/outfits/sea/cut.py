import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.uniform import remove_skin_under_shorts
from sew import blend

HEM = 0.742


def build() -> Clothes:
    """Bathing suit from another century, arm floats and a duck."""
    without_jacket_and_shorts()

    def cut_out(co: np.ndarray) -> np.ndarray:
        # A scoop that is deeper in front, leaving a strap over each shoulder.
        front = rig.smoothstep(0.02, -0.04, co[:, 1])
        depth = 1.262 - 0.052 * front
        scoop = np.maximum(depth + 0.55 * np.clip(np.abs(co[:, 0]) - 0.03, 0, 1) ** 1.2 - co[:, 2], np.abs(co[:, 0]) - 0.060)
        return np.minimum(scoop, tailor.armhole(co, 0.110, 0.094))

    suit = tailor.fitted('swimsuit', 'suit', (*tailor.TORSO, rig.THIGH), [tailor.above(HEM)], 0.0045, opening=cut_out, hips=0.007, legs=0.008, slack=0.015, frames=18)
    edges = []
    for loop in tailor.loops(suit):
        middle = loop.mean(0)
        if middle[2] < 0.85:
            edges.append(tailor.tape('hem', 'collar', loop, tailor.UP, 0.012))
        elif abs(middle[0]) > 0.05:
            edges.append(tailor.tape('armhole', 'collar', loop, np.array([np.sign(middle[0]) * 0.93, 0, 0.36])))
        else:
            edges.append(tailor.tape('neck', 'collar', loop, np.array([0, -0.35, 0.94])))
    floats = tailor.arm_floats()
    for obj in floats:
        blend(obj, {'armL': 0.55, 'armTwistL': 0.45})
    duck = [parts.rigid(o, 'head') for o in tailor.duck()]
    clothes = Clothes([suit, *sewn_to(suit, edges), *duck], [*legwear(bpy.data.objects['body']), *handwear(), *floats])
    remove_skin_under_shorts(1.010, HEM)
    return clothes
