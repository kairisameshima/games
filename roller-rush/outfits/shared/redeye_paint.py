import numpy as np

from atlas import Atlas, blend, step
from designs import flat, line


def kick_pleats(wear: Atlas, cloth: np.ndarray, shadow: np.ndarray, piping: np.ndarray, lining: np.ndarray) -> None:
    """The cream flashes sit in the recesses, not on the side of the legs."""
    at, p, _, _ = wear.select('skirt')
    front = np.abs(np.arctan2(p[:, 0], -p[:, 1] - 0.015))
    down = (0.990 - p[:, 2]) / (0.990 - p[:, 2].min())
    width = np.clip((down - 0.37) / 0.63, 0, 1) * 0.20
    fold = np.abs(front - 0.77) - width
    edge = line(fold, 0.014, 0.008) * step(0.32, 0.43, down)
    color = blend(flat(cloth, p, 0.09, 90), shadow, 0.22 + 0.25 * line(fold - 0.04, 0.03))
    color = blend(color, lining, step(0.00, -0.02, fold))
    wear.fill(at, blend(color, piping, edge), 0.0007 * edge, 0.66, metal=0.46 * edge, extra=0.65)
