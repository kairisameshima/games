"""Shared paint for Bass Bloom and Bass Bloom After Dark: the macrame mesh, the six-petal
daisies (`ribbon`), and the silver hardware (`clasp`, `chain`)."""
import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import flat

BLACK, SILVER = rgb(0x21192F), rgb(0xE9E7FF)


def macrame(wear: Atlas, thread: np.ndarray) -> None:
    at, p, _, _ = wear.select('tights')
    wear.fill(at, flat(thread, p, 0.08, 150), 0, 0.46, extra=0.48, light=0.36)


def flowers(atlas: Atlas, orange: np.ndarray, pink: np.ndarray | None = None) -> None:
    """Alternate the two petal colours on the larger badge; solid orange on the charms."""
    at, p, _, c = atlas.select('ribbon')
    color = flat(orange, p, 0.06, 90)
    if pink is not None:
        color = blend(color, pink * 0.76, c[:, 0] * (p[:, 2] > 1.0))
    atlas.fill(at, color, 0.0005, 0.30, extra=0.55)


def hardware(gear: Atlas, silver: np.ndarray = SILVER) -> None:
    """Chrome rivets, buckle, charm chain and star charms: everything in `clasp` and `chain`."""
    for coat in ('clasp', 'chain'):
        at, p, _, _ = gear.select(coat)
        gear.fill(at, flat(silver, p, 0.05, 140), 0.0002 * fractal(p, 320, 2), 0.20, metal=1.0)


def eyelets(c: np.ndarray, spacing: float, radius: float) -> np.ndarray:
    """Silver grommets, centred across the width of the band."""
    x = (c[:, 0] + spacing / 2) % spacing - spacing / 2
    distance = np.hypot(x, c[:, 1] - c[:, 1].max() * 0.5)
    return step(radius * 0.36 + 0.0008, radius * 0.36 - 0.0008, np.abs(distance - radius))
