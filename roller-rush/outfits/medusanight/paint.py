import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import edge, flat
from outfits.shared.uniform_paint import filigree, plain
from recipes import MakeUp, SkatePaint, fill_shell, paint_caps, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

JADE, JADE_DEEP, JADE_LIGHT = rgb(0x0B6E4F), rgb(0x052F21), rgb(0x2FAE82)
SATIN, SATIN_DEEP, SATIN_LIGHT = rgb(0x07463A), rgb(0x031914), rgb(0x0C6B52)
SNAKE, SNAKE_DEEP = rgb(0xF4B25A), rgb(0x7A4E18)
GOLD, GOLD_DEEP = rgb(0xF7C776), rgb(0x8A6324)
INK = rgb(0x0B0F0C)
SNAKE_EYES = rgb(0x30AE82)
MOUTH = rgb(0x2A0A10)
LIP = rgb(0xA23B4A)


def scales(along: np.ndarray, across: np.ndarray, length: float) -> np.ndarray:
    """0 in the middle of each overlapping scale and 1 on its rim."""
    row = np.floor(across / (length * 0.5))
    best = np.full(len(along), 9.0)
    for k in (row, row - 1):
        u = (along + (k % 2) * length / 2) % length - length / 2
        best = np.minimum(best, np.where(across - k * length * 0.5 >= 0, np.hypot(u, across - k * length * 0.5) / (length * 0.60), 9.0))
    return step(0.62, 0.95, np.minimum(best, 1.0))


def scale_color(p: np.ndarray, n: np.ndarray, length: float = 0.022) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Emerald scales that catch a brighter green where the light grazes them, with a thin gold rim on every scale."""
    x, y, z = p.T
    along, across = np.arctan2(x, -y) * 0.12, z
    rim = scales(along, across, length)
    shift = np.clip(0.5 - n[:, 1] * 0.7, 0, 1)
    base = blend(flat(JADE, p, 0.05, 90), JADE_LIGHT, 0.30 * shift)
    color = blend(base, JADE_DEEP, 0.5 * rim)
    color = blend(color, GOLD, 0.20 * edge(0.018 - rim))
    fine = filigree(p * [1, 1, 1.6])
    color = blend(color, GOLD, 0.24 * fine)
    return color, 0.0007 * rim + 0.0003 * fine, rim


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


def paint_top(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    color, height, rim = scale_color(p, n)
    wear.fill(at, color, height, 0.30, metal=0.3 * rim, extra=0.4)


def paint_briefs(wear: Atlas) -> None:
    """The brief matches the top, with a small coiled snake low on its front."""
    at, p, n, _ = wear.select('trousers')
    color, height, rim = scale_color(p, n)
    crest = snake_coil(p[:, 0], p[:, 2] - 0.90, 0.044) * (p[:, 1] < -0.02)
    color = blend(color, GOLD, 0.85 * edge(crest))
    wear.fill(at, color, height + 0.0010 * edge(crest), 0.30, metal=np.maximum(0.3 * rim, 0.5 * edge(crest)), extra=0.4)


def paint_panels(wear: Atlas) -> None:
    """Heavy satin: smooth, with a sheen that runs along the thread, and a brighter lining that flashes when a panel opens."""
    at, p, _, c = wear.select('skirt')
    thread = fractal(p * [1, 1, 0.15], 300, 2)
    color = blend(flat(SATIN, p, 0.05, 30), SATIN_DEEP, 0.20 * step(0.95, 0.72, p[:, 2]) * step(0.4, 0.7, fractal(p, 16, 2, 3)))
    # The folds are painted a little as well, so that they still read where she stands in the shade.
    fold = np.where(c[:, 2] < 0, (c[:, 2] + 10) * 2, 0)
    front = step(0.02, -0.06, p[:, 1])
    color = blend(blend(color, SATIN_DEEP, (0.45 + 0.35 * front) * step(0.1, -0.6, fold)), SATIN_LIGHT, (0.25 + 0.65 * front) * step(0.15, 1.1, fold))
    wear.fill(at, color, 0.00010 * thread, 0.52 + 0.05 * thread, extra=0.0)
    at, p, _, _ = wear.select('lining')
    wear.fill(at, flat(JADE, p, 0.05, 60), 0.00010 * fractal(p * [1, 1, 0.15], 300, 2), 0.44, extra=0.0)


def paint_serpent(gear: Atlas) -> None:
    """Polished gold. The coils and the heads on her knees are cut with scales, whose grooves are dark enough to read from afar."""
    plain(gear, 'clasp', GOLD, 0.22, metal=0.92)
    at, p, _, c = gear.select('clasp')
    coil = (p[:, 2] > 0.80) & (p[:, 2] < 1.06) & (np.abs(p[:, 0]) < 0.26)
    rim = scales(c[coil, 0], c[coil, 1], 0.0190)
    # Dark flanks, so that two coils that touch read as two.
    flank = step(0.62, 0.95, np.abs(np.cos(2 * np.pi * c[coil, 0] / c[coil, 2])))
    where = tuple(axis[coil] for axis in at)
    gear.color[where] = blend(flat(SNAKE, p[coil], 0.05, 80), SNAKE_DEEP, np.maximum(0.62 * rim, 0.85 * flank))
    gear.height[where] = -0.0009 * rim
    gear.rough[where] = 0.20 + 0.22 * rim
    # The heads are smooth plates that only begin to break into scales toward the neck.
    at, p, _, c = gear.select('brass')
    face = c[:, 2] < 0
    rim = scales(c[:, 0], c[:, 1], 0.026) * step(0.50, 0.15, c[:, 1] / max(c[~face, 1].max(), 1e-6)) * ~face
    a, v = np.abs(c[:, 0]), c[:, 1]
    mouth = np.minimum(0.43 - a + 0.25 * (v + 0.5), np.minimum(-0.25 - v, v + 0.79))
    socket = 1 - np.hypot((a - 0.44) / 0.25, (v - 0.25 - 0.45 * (a - 0.44)) / 0.17)
    dark = np.maximum(0.55 * rim, 0.85 * step(-0.15, 0.15, socket) * face)
    color = blend(blend(flat(SNAKE, p, 0.05, 80), SNAKE_DEEP, dark), MOUTH, step(0.0, 0.05, mouth) * face)
    gear.fill(at, color, -0.0008 * rim, 0.22 + 0.2 * rim, 0.92 * (1 - step(0.0, 0.05, mouth) * face))
    plain(gear, 'teeth', rgb(0xFFF3D6), 0.25)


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
    wear.color[at] = blend(wear.color[at], JADE_DEEP, 0.6 * lids)


def paint_helmet(gear: Atlas) -> None:
    """Emerald lacquer with a gold rim and a small coiled snake over the brow."""
    _, p, _, _ = gear.select('shell')
    crest = snake_coil(p[:, 0], p[:, 2] - 1.63, 0.052)
    color = blend(flat(JADE, p, 0.04, 80), GOLD, 0.8 * edge(crest))
    fill_shell(gear, color, 0.0010 * edge(crest), 0.16, metal=0.5 * edge(crest))
    paint_helmet_lining(gear, INK)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_briefs(wear)
    paint_panels(wear)
    plain(wear, 'collar', GOLD, 0.24, metal=0.88, extra=0.3)
    plain(wear, 'belt', GOLD, 0.26, metal=0.82, extra=0.3)
    plain(wear, 'strap', INK, 0.65)
    paint_serpent(gear)
    plain(gear, 'mask', JADE_LIGHT, 0.10, metal=0.35)
    # The eyes of the snakes on her hips and knees, apart from the stones of the crown.
    at, p, _, _ = gear.select('mask')
    low = p[:, 2] < 1.06
    gear.color[tuple(axis[low] for axis in at)] = SNAKE_EYES
    paint_knee_sleeves(wear, JADE_DEEP, GOLD_DEEP)
    paint_caps(gear, INK, JADE_DEEP, INK)
    paint_braid(gear)
    paint_helmet(gear)
    paint_gloves(wear, JADE_DEEP, rgb(0x8C6A55))
    paint_scrunchie(wear, JADE_DEEP, JADE)
    paint_skin(wear, look=MakeUp(lips=LIP, lids=JADE_LIGHT, ink=INK, polish=GOLD))
    paint_face(wear)
    paint_skate(gear, SkatePaint(leather=JADE, crease=JADE_DEEP, counter=INK, stay=GOLD, thread=GOLD_DEEP, badge=GOLD, badge_rim=INK,
                                 scuff=JADE_DEEP, tongue=JADE, label=GOLD, sole=INK, welt=JADE_DEEP, heel=INK, lace=GOLD_DEEP,
                                 lace_shade=GOLD_DEEP, metal=GOLD, wheel=JADE_LIGHT, tread=INK, ring=GOLD, hub=GOLD, stopper=INK, gloss=0.26, shine=0.24))
