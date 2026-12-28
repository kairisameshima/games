import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet.uniform import bind_edges, remove_skin_under_shorts, tight_shorts
from outfits import Clothes, handwear, legwear, without_jacket_and_shorts

BRA_HEM = 1.090
SHORTS_TOP, SHORTS_HEM = 0.985, 0.752


def bra_opening(co: np.ndarray) -> np.ndarray:
    """A round neckline in front, and narrow between the shoulder blades."""
    x, y, z = np.abs(co[:, 0]), co[:, 1], co[:, 2]
    scoop = np.where(y < -0.02, np.maximum(1.198 + 3.2 * np.clip(x, 0, 1) ** 1.7 - z, x - 0.066), 1.0)
    racer = np.where(y > 0.03, 0.050 + 0.75 * np.clip(1.175 - z, 0, 1) + 1.1 * np.clip(z - 1.250, 0, 1) - x, 1.0)
    return np.minimum(np.minimum(scoop, racer), tailor.armhole(co, 0.106, 0.092))


def sweatband() -> bpy.types.Object:
    """A towelling band around the helmet."""
    turn = np.linspace(0, 2 * np.pi, 80, endpoint=False)
    rows = [np.array([gear.helmet_point(np.array(a), np.array(t), inset) for a in turn]) for t, inset in ((0.80, 0.003), (0.79, -0.0050), (0.72, -0.0068), (0.64, -0.0050), (0.63, 0.003))]
    return parts.rigid(parts.grid('sweatband', 'towel', np.array(rows), wrap=True), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    bra = tailor.fitted('cropTop', 'suit', tailor.TORSO, [tailor.above(BRA_HEM)], 0.0044, opening=bra_opening, hips=0.007, slack=0.004, bending=12.0, frames=14)
    clothes = Clothes([bra, *bind_edges(bra, 0.022), *tight_shorts(SHORTS_TOP, SHORTS_HEM), sweatband()], [*legwear(bpy.data.objects['body']), *handwear()])
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return clothes
