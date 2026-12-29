import numpy as np

import garments as tailor
import gear
from dressing import SUITED, Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist


def build() -> Clothes:
    """Bell-bottomed jumpsuit with a collar you could land a plane on."""
    without_jacket_and_shorts()

    def low_neck(co: np.ndarray) -> np.ndarray:
        return np.where((co[:, 1] < 0) & (np.abs(co[:, 0]) < 0.1), np.abs(co[:, 0]) - (co[:, 2] - 1.236) * 0.62, 0.02)

    suit = tailor.fitted('jumpsuit', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [], 0.006,
                         opening=lambda co: np.minimum(low_neck(co), tailor.sleeve_end(co, 0.95)),
                         reshape=lambda co: tailor.bell_sleeves(tailor.bell_bottoms(co)), hips=0.010, legs=0.008, hem=0.3, slack=0.02, bending=8.0, frames=22)
    boots = tailor.under_flares(gear.skate(), 0.100)
    tailor.drape_over_boots(suit, boots)
    sash = tailor.belt(suit, width=0.044)
    buckle = tailor.aim(tailor.boss('buckle', 0.030, 0.027, 0.0085), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(suit, [obj], 3)
        settle_waist(obj)
    lapel = tailor.lapel(suit)
    sewn_to(suit, [lapel], 4)
    return Clothes([suit, sash, buckle], [lapel, *handwear(guards=False)], boots=boots, sealed=SUITED)
