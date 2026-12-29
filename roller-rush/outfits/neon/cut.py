import garments as tailor
import parts
import trims
from dressing import SUITED, Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts


def build() -> Clothes:
    """Night suit with lines of light and a headset."""
    without_jacket_and_shorts()
    suit = tailor.fitted('nightsuit', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP)], 0.005,
                         opening=lambda co: tailor.sleeve_end(co, 0.985), hips=0.009, legs=0.009, slack=0.02, bending=8.0, frames=24)
    collar = trims.stand_collar(tailor.neckline(suit), 'collar', [(a * 0.7, b * 0.72) for a, b in trims.COLLAR])
    band, cup = tailor.headset()
    for obj in (*band, *cup):
        parts.rigid(obj, 'head')
    return Clothes([suit, *sewn_to(suit, [collar]), *band], [*legwear(suit, socks=False), *handwear(), *cup], sealed=SUITED)
