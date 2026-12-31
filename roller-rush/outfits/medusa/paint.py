import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import edge, flat
from outfits.shared.uniform_paint import filigree, plain
from recipes import MakeUp, SkatePaint, fill_shell, paint_caps, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

EMERALD, EMERALD_DEEP, EMERALD_LIGHT = rgb(0x0B6E4F), rgb(0x052F21), rgb(0x2FAE82)
GOLD, GOLD_DEEP = rgb(0xF7C776), rgb(0x8A6324)
INK = rgb(0x0B0F0C)
LIP = rgb(0xA23B4A)


def scales(along: np.ndarray, across: np.ndarray, length: float) -> np.ndarray:
    """0 in the middle of each overlapping scale and 1 on its rim."""
    row = np.floor(across / (length * 0.5))
    best = np.full(len(along), 9.0)
    for k in (row, row - 1):
        u = (along + (k % 2) * length / 2) % length - length / 2
        best = np.minimum(best, np.where(across - k * length * 0.5 >= 0, np.hypot(u, across - k * length * 0.5) / (length * 0.60), 9.0))
    return step(0.62, 0.95, np.minimum(best, 1.0))


def scale_color(p: np.ndarray, n: np.ndarray, length: float = 0.024) -> tuple[np.ndarray, np.ndarray]:
    """Emerald scales that catch a brighter green where the light grazes them, with a thin gold rim on every scale."""
    x, y, z = p.T
    along, across = np.arctan2(x, -y) * 0.11, z
    rim = scales(along, across, length)
    shift = np.clip(0.5 - n[:, 1] * 0.7, 0, 1)
    base = blend(flat(EMERALD, p, 0.05, 90), EMERALD_LIGHT, 0.30 * shift)
    color = blend(base, EMERALD_DEEP, 0.5 * rim)
    color = blend(color, GOLD, 0.22 * edge(0.018 - rim))
    return color, 0.0007 * rim


def snake_coil(x: np.ndarray, z: np.ndarray, size: float) -> np.ndarray:
    """Metres inside a snake coiled twice around a point, with a small round head at its centre."""
    r = np.hypot(x, z) / size
    theta = np.arctan2(x, z)
    pitch = 0.30
    k = np.round((r - pitch * theta / (2 * np.pi)) / pitch)
    target = pitch * (theta / (2 * np.pi) + k)
    body = (0.075 - np.abs(r - np.clip(target, 0.04, 1.05))) * size
    head = (0.145 - r) * size
    return np.maximum(body, head)


def paint_cuirass(wear: Atlas) -> None:
    """Emerald scale armour with fine gold serpent filigree and a coiled snake crest over the heart."""
    at, p, n, _ = wear.select('suit')
    color, height = scale_color(p, n)
    fine = filigree(p * [1, 1, 1.6])
    color = blend(color, GOLD, 0.30 * fine)
    crest = edge(snake_coil(p[:, 0], p[:, 2] - 1.20, 0.030)) * (p[:, 1] < -0.02)
    color = blend(color, GOLD, 0.85 * crest)
    wear.fill(at, color, height + 0.0012 * crest + 0.0003 * fine, 0.32, metal=np.maximum(0.6 * crest, 0.4 * fine), extra=0.4)


def paint_cape(wear: Atlas) -> None:
    """The cape matches the cuirass, with a larger coiled snake between the shoulder blades and a dark lining."""
    at, p, n, c = wear.select('cape')
    inside = c[:, 2] < 0
    color, height = scale_color(p, n, 0.030)
    fine = filigree(p * [1, 1, 1.4])
    color = blend(color, GOLD, 0.26 * fine)
    crest = snake_coil(p[:, 0], p[:, 2] - 1.22, 0.115)
    color = blend(color, GOLD, 0.85 * edge(crest))
    lining = np.broadcast_to(INK, p.shape) * (0.85 + 0.3 * fractal(p, 90, 2))[:, None]
    color = np.where(inside[:, None], lining, color)
    height = np.where(inside, 0.0, height + 0.0008 * fine)
    wear.fill(at, color, height, np.where(inside, 0.55, 0.32), metal=np.where(inside, 0.0, 0.5 * edge(crest)), extra=0.4)


def paint_tabs(wear: Atlas) -> None:
    """The hanging tabs: the same scales, with a gold point at the tip of each."""
    at, p, n, _ = wear.select('skirt')
    color, height = scale_color(p, n, 0.020)
    side = np.abs((np.arctan2(p[:, 1], p[:, 0]) * 6 / np.pi + 0.5) % 1 - 0.5) * 2
    hem = p[:, 2] - 0.700 - 0.0464 * side
    tip = np.maximum(step(0.021, 0.014, hem), step(0.87, 0.95, side))
    color = blend(color * 0.62, GOLD, 0.92 * tip)
    wear.fill(at, color, height + 0.0008 * tip, 0.34, metal=0.68 * tip, extra=0.4)


def paint_belt(wear: Atlas) -> None:
    at, p, _, _ = wear.select('belt')
    wear.fill(at, flat(GOLD, p, 0.08, 70), 0.0004 * fractal(p, 220, 2), 0.24, metal=0.85, extra=0.3)


def paint_braid(gear: Atlas) -> None:
    """Near-black plaited hair with a gold snake head at its tip."""
    at, p, n, c = gear.select('braid')
    twist = 0.5 + 0.5 * np.sin(c[:, 0] * 420)
    color = np.broadcast_to(INK, p.shape) * (0.75 + 0.3 * twist)[:, None]
    gear.fill(at, color, 0.0006 * twist, 0.55, extra=0.4)


def paint_face(wear: Atlas) -> None:
    """A smoky emerald eye to match the scales."""
    at, p, _, _ = wear.select('skin')
    lids = (np.abs(p[:, 2] - 1.509) < 0.012) & (p[:, 1] < -0.09)
    wear.color[at] = blend(wear.color[at], EMERALD_DEEP, 0.55 * lids)


def paint_helmet(gear: Atlas) -> None:
    """Emerald lacquer with a gold rim and a small coiled snake over the brow."""
    _, p, _, _ = gear.select('shell')
    crest = snake_coil(p[:, 0], p[:, 2] - 1.63, 0.052)
    color = blend(flat(EMERALD, p, 0.04, 80), GOLD, 0.8 * edge(crest))
    fill_shell(gear, color, 0.0010 * edge(crest), 0.18, metal=0.5 * edge(crest))
    paint_helmet_lining(gear, INK)


def paint_kit(wear: Atlas, gear: Atlas) -> None:
    plain(wear, 'collar', GOLD, 0.26, metal=0.85, extra=0.3)
    plain(wear, 'strap', INK, 0.65)
    plain(gear, 'clasp', GOLD, 0.22, metal=0.92, extra=0.0)
    plain(gear, 'mask', EMERALD_LIGHT, 0.10, metal=0.35, extra=0.0)
    paint_knee_sleeves(wear, EMERALD_DEEP, GOLD_DEEP)
    paint_caps(gear, GOLD_DEEP, EMERALD_DEEP, GOLD)
    paint_braid(gear)
    paint_helmet(gear)
    paint_gloves(wear, EMERALD_DEEP, rgb(0x8C6A55))
    paint_scrunchie(wear, EMERALD_DEEP, EMERALD)
    paint_skin(wear, look=MakeUp(lips=LIP, lids=EMERALD_LIGHT, ink=INK, polish=GOLD))
    paint_face(wear)
    paint_skate(gear, SkatePaint(leather=EMERALD, crease=EMERALD_DEEP, counter=INK, stay=GOLD, thread=GOLD_DEEP, badge=GOLD, badge_rim=INK,
                                 scuff=EMERALD_DEEP, tongue=EMERALD, label=GOLD, sole=INK, welt=EMERALD_DEEP, heel=INK, lace=GOLD_DEEP,
                                 lace_shade=GOLD_DEEP, metal=GOLD, wheel=EMERALD_LIGHT, tread=INK, ring=GOLD, hub=GOLD, stopper=INK, gloss=0.22, shine=0.2))


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_cuirass(wear)
    paint_cape(wear)
    paint_tabs(wear)
    paint_belt(wear)
    plain(wear, 'trousers', EMERALD_DEEP, 0.45, extra=0.4)
    paint_kit(wear, gear)
