"""Shared geometry for Low Battery and its After Dark pair: the drawstring cord with its aglet,
tied at the hoodie's collar by day and at the shorts' waistband by night."""
import numpy as np

import garments as tailor
import parts


def drawstring(root: np.ndarray, out: np.ndarray, length: float = 0.085, spread: float = 0.018) -> list:
    """Two cord ends hanging side by side, each finished with a small moulded tip."""
    out = out / np.linalg.norm(out)
    cords = []
    for side in (-1, 1):
        path = parts.spline([root, root + out * 0.010 + [side * spread * 0.3, 0, -length * 0.4],
                             root + out * 0.015 + [side * spread, 0, -length]], 12)
        cords.append(parts.tube('cord', 'rope', path, 0.0020, 0.0020, out, 8))
        tip = tailor.aim(tailor.boss('aglet', 0.0028, 0.0028, 0.006, 0.5, 10), path[-1], out)
        parts.label(tip, 'stud')
        cords.append(tip)
    return cords
