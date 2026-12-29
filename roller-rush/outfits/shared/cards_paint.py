import numpy as np

from atlas import GOLD, blend, heart, rgb
from designs import edge, line

RED_SATIN, RED_DEEP = rgb(0xB5173A), rgb(0x7C0F26)
CARD_BG = rgb(0xF4EFE0)

# Metres. Shared with cards.py: keep both files matching.
CARD_W, CARD_H = 0.050, 0.075


def seg_dist(u: np.ndarray, v: np.ndarray, a: tuple[float, float], b: tuple[float, float]) -> np.ndarray:
    du, dv = b[0] - a[0], b[1] - a[1]
    t = np.clip(((u - a[0]) * du + (v - a[1]) * dv) / (du * du + dv * dv), 0, 1)
    return np.hypot(u - a[0] - t * du, v - a[1] - t * dv)


def letter_stroke(index: int, u: np.ndarray, v: np.ndarray, size: float) -> np.ndarray:
    """Distance in metres to the stroke of A (0), K (1) or Q (2), each about `size` tall."""
    u, v = u / size, v / size
    if index == 0:
        segs = (((-0.46, -0.5), (0.0, 0.55)), ((0.46, -0.5), (0.0, 0.55)), ((-0.20, -0.05), (0.20, -0.05)))
    elif index == 1:
        segs = (((-0.38, -0.55), (-0.38, 0.55)), ((-0.38, 0.0), (0.40, 0.55)), ((-0.38, 0.05), (0.40, -0.55)))
    else:
        ring = np.abs(np.hypot(u, v * 1.08) - 0.40) * size
        tail = seg_dist(u, v, (0.05, -0.32), (0.42, -0.62)) * size
        return np.minimum(ring, tail)
    return np.min([seg_dist(u, v, a, b) for a, b in segs], axis=0) * size


# --- Collar, bow tie, back lacing, puff tail, ears, cuffs and the garter's cards: all the 'collar' bucket. ---


def card_face(u: np.ndarray, v: np.ndarray, card_id: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    mu, mv = u * (CARD_W / 2), v * CARD_H
    color = np.broadcast_to(CARD_BG, (len(u), 3)).copy()
    edge_dist = np.minimum(np.minimum(CARD_W / 2 - np.abs(mu), mv), CARD_H - mv)
    border = line(edge_dist - 0.0030, 0.0022)
    color = blend(color, GOLD, border)

    cx, cy = CARD_W / 2 - 0.0105, CARD_H - 0.0135
    lu, lv = (mu - cx), (mv - cy)
    size = 0.0115
    for index in range(3):
        stroke = letter_stroke(index, lu, lv, size)
        color = blend(color, RED_SATIN, line(stroke, 0.0018) * (card_id == index))
    pip = heart(lu / 0.0078, (mv - (cy - 0.0145)) / 0.0078) * 0.0078
    color = blend(color, RED_SATIN, edge(pip, 0.0006))

    big = heart(mu / 0.0290, (mv - CARD_H * 0.42) / 0.0290) * 0.0290
    color = blend(color, RED_SATIN, edge(big, 0.0012))
    height = 0.0004 * border + 0.0006 * edge(big, 0.0012)
    return color, height
