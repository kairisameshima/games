"""Paint recipes shared by Blackout and Blackout After Dark: the LED equaliser on her back, the red
visor tint, and the chrome hardware clasps."""
import numpy as np

from atlas import Atlas, blend, rgb
from designs import flat, line

INK = rgb(0x15131C)
RED = rgb(0xE31C3B)
RED_DEEP = rgb(0x7A0E1F)
CHROME = rgb(0xDCDFE6)
LENS = rgb(0xB23048)

# `garments.skirt` always cuts 26 knife pleats, whatever the hem or flare.
PLEATS = 26

EQ_HEIGHTS = np.array([0.043, 0.073, 0.109, 0.084, 0.121, 0.075, 0.050])


def eq_bars(x: np.ndarray, z: np.ndarray, cx: float = 0.0, cz: float = 1.131, pitch: float = 0.026, base: float = 0.0) -> np.ndarray:
    """An equaliser of seven bars, rising and falling across the back."""
    n = len(EQ_HEIGHTS)
    index = np.round((x - cx) / pitch).astype(int) + n // 2
    local = x - cx - (index - n // 2) * pitch
    height = EQ_HEIGHTS[np.clip(index, 0, n - 1)]
    inside = (index >= 0) & (index < n) & (np.abs(local) < pitch * 0.34) & (z - cz > base) & (z - cz < base + height)
    return inside.astype(float)


def lit_edge(distance: np.ndarray, width: float = 0.0045) -> np.ndarray:
    """A thin line that lights up, for red piping along a seam or hem."""
    return line(distance, width, width * 0.4)


def chrome_hardware(gear: Atlas, coat: str, chrome: np.ndarray = CHROME) -> None:
    at, p, _, _ = gear.select(coat)
    gear.fill(at, flat(chrome, p, 0.06, 180), 0.0, 0.16, 1.0)


def visor_tint(gear: Atlas, lens: np.ndarray = LENS) -> None:
    at, p, _, _ = gear.select('lens')
    rise = np.clip((p[:, 2] - p[:, 2].min()) / np.ptp(p[:, 2]), 0, 1)
    gear.fill(at, blend(np.broadcast_to(lens * 0.55, p.shape), lens, rise), 0.0, 0.05)
