import numpy as np

import garments as tailor
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.headwear import visor
from outfits.shared.pockets import holster
from sew import settle_waist


def suit_opening(co: np.ndarray) -> np.ndarray:
    """The zip is open to below the collarbones."""
    neck = np.where((co[:, 1] < -0.02) & (np.abs(co[:, 0]) < 0.1), np.abs(co[:, 0]) - np.clip(0.42 * (co[:, 2] - 1.170), -0.05, 0.046), 1.0)
    return np.minimum(neck, tailor.sleeve_end(co, 0.985))


def build() -> Clothes:
    without_jacket_and_shorts()
    suit = tailor.fitted('catsuit', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP)], 0.0046, opening=suit_opening, hips=0.008, legs=0.007, slack=0.010, bending=9.0, frames=20)
    neck = sewn_to(suit, [tailor.tape('neckEdge', 'collar', tailor.neckline(suit), np.array([0, -0.35, 0.94]), 0.012)])
    belt = tailor.belt(suit, width=0.040, ease=0.0010)
    buckle = tailor.aim(tailor.boss('buckle', 0.026, 0.018, 0.007, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    for obj in (belt, buckle):
        sewn_to(suit, [obj], 3)
        settle_waist(obj)
    pull = tailor.aim(tailor.boss('zipPull', 0.0055, 0.0120, 0.004), *tailor.front_of(suit, 0.0, 1.150))
    sewn_to(suit, [pull], 0)
    return Clothes([suit, *neck, belt, buckle, pull, *holster(suit), visor()], [*legwear(suit, socks=False), *handwear()], sealed=(rig.BELLY, rig.THIGH, rig.UPPER_ARM))
