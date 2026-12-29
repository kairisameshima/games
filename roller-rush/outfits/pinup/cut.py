import bpy
import numpy as np

import garments as tailor
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.headwear import white_hat
from outfits.shared.jewellery import neckerchief
from outfits.shared.uniform import bind_edges, remove_skin_under_shorts, stockings, tight_shorts

HALTER_HEM = 1.088
SHORTS_TOP, SHORTS_HEM = 1.018, 0.782


def halter_opening(co: np.ndarray) -> np.ndarray:
    neck = np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - np.clip(0.55 * (co[:, 2] - 1.180), -0.05, 0.046), 1.0)
    return np.minimum(neck, tailor.armhole(co, 0.104, 0.080))


def buttons(shorts: bpy.types.Object) -> list[bpy.types.Object]:
    """Two rows of gold buttons on the front flap, as on the trousers of the navy."""
    rows = [tailor.aim(tailor.boss('button', 0.0066, 0.0066, 0.0036, steps=20), *tailor.front_of(shorts, sign * (0.050 - 0.006 * k), 0.975 - 0.026 * k)) for sign in (1.0, -1.0) for k in range(3)]
    return sewn_to(shorts, rows, 0)


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('halter', 'suit', tailor.TORSO, [tailor.above(HALTER_HEM)], 0.0046, opening=halter_opening, hips=0.007, slack=0.004, bending=12.0, frames=14)
    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM)
    clothes = Clothes([top, *bind_edges(top, 0.014), *shorts, *buttons(shorts[0]), *neckerchief(), white_hat()], [*stockings('collar'), *handwear(guards=False)])
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return clothes
