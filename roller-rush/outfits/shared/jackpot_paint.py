"""Paint recipes shared by Jackpot and Jackpot After Dark: the four card suits stitched in gold thread,
the brocade of the felt-dark cloth, and the bow tie at the collar."""
import numpy as np

from atlas import heart as heart_sdf, rgb
from designs import capsule
from outfits.shared.uniform_paint import filigree

INK = rgb(0x14101A)
GOLD = rgb(0xD9A53A)
GOLD_BRIGHT = rgb(0xF3CE70)
CREAM = rgb(0xF4EADA)


def spade(u: np.ndarray, v: np.ndarray, size: float) -> np.ndarray:
    body = heart_sdf(u / size, -v / size + 0.60) * size
    stem = capsule(u, v, np.array([0.0, -0.05 * size]), np.array([0.0, -0.58 * size]), 0.10 * size, 0.012 * size)
    return np.maximum(body, stem)


def heart(u: np.ndarray, v: np.ndarray, size: float) -> np.ndarray:
    return heart_sdf(u / size, v / size + 0.12) * size


def diamond(u: np.ndarray, v: np.ndarray, size: float) -> np.ndarray:
    return size * 0.62 - (np.abs(u) + 0.82 * np.abs(v))


def club(u: np.ndarray, v: np.ndarray, size: float) -> np.ndarray:
    lobes = [(0.0, 0.34 * size, 0.30 * size), (-0.30 * size, -0.05 * size, 0.28 * size), (0.30 * size, -0.05 * size, 0.28 * size)]
    circles = [r - np.hypot(u - cx, v - cy) for cx, cy, r in lobes]
    stem = capsule(u, v, np.array([0.0, -0.05 * size]), np.array([0.0, -0.58 * size]), 0.09 * size, 0.012 * size)
    return np.maximum.reduce([*circles, stem])


SUITS = (spade, heart, diamond, club)


def suit_at(index: np.ndarray, u: np.ndarray, v: np.ndarray, size: float) -> np.ndarray:
    """Positive inside whichever of the four suits `index % 4` selects, local to its own (`u`, `v`)."""
    cell = np.floor(index).astype(int) % 4
    field = np.full(len(u), -1.0)
    for k, suit in enumerate(SUITS):
        field = np.where(cell == k, suit(u, v, size), field)
    return field


def suit_strip(along: np.ndarray, across: np.ndarray, pitch: float, size: float, phase: float = 0.0) -> np.ndarray:
    """Positive inside a repeating row of the four suits, one every `pitch` along `along`, centred on `across` == 0."""
    u = ((along / pitch + phase) % 1 - 0.5) * pitch
    return suit_at(along / pitch + phase, u, across, size)


def brocade(base: np.ndarray, p: np.ndarray, grain: float = 0.5) -> np.ndarray:
    """A subtle woven damask under the gold thread."""
    weave = filigree(p * 60)
    return base * (1 - grain * 0.16) + base * grain * 0.16 * (1 - weave[:, None])


