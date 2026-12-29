import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain
from designs import HELMET, Figure, creases, edge, flat, line, rim_line
from recipes import MakeUp, SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

BERRY, BERRY_DEEP, SEED = rgb(0xE6283E), rgb(0xA8142C), rgb(0xFFE08A)
CREAM, CREAM_SHADE, PINK = rgb(0xFFF4E4), rgb(0xE6D2C0), rgb(0xFF9CB4)
LEAF, LEAF_DEEP, GOLD = rgb(0x4FA83E), rgb(0x2C6E2A), rgb(0xF0C45A)


def seeds(u: np.ndarray, v: np.ndarray, pitch: float) -> np.ndarray:
    """Rows of drops, every other one shifted by half a step."""
    row = np.floor(v / pitch)
    a, b = ((u / pitch + 0.5 * (row % 2)) % 1 - 0.5) * pitch, (v / pitch - row - 0.5) * pitch
    return step(1.12, 0.88, np.hypot(a / 0.0026, b / 0.0046))


def leaf(p: np.ndarray, across: np.ndarray) -> np.ndarray:
    color = blend(flat(LEAF, p, 0.12, 60), LEAF_DEEP, 0.55 * fractal(p, 45, 3))
    return blend(color, np.clip(LEAF * 1.35, 0, 1), 0.8 * line(across, 0.0012))


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    dots = seeds(np.arctan2(p[:, 0], -p[:, 1]) * 0.12 + 0.0125, f.z, 0.025)
    wear.fill(at, blend(flat(BERRY, p, 0.05, 60), SEED, dots), creases(p, f, 0.0007) - 0.0005 * dots, 0.40, extra=0.4)
    at, p, _, c = wear.select('skirt')
    rise = c[:, 1].max() - c[:, 1]
    ripe = blend(flat(BERRY, p, 0.05, 40), BERRY_DEEP, 0.6 * step(0.12, 0.0, rise))
    dots = seeds(c[:, 0], c[:, 1], 0.036)
    wear.fill(at, blend(ripe, SEED, dots), -0.0006 * dots, 0.36, extra=0.5)
    at, p, _, _ = wear.select('frill')
    fold = fractal(p * [1, 1, 0.3], 50, 3)
    wear.fill(at, blend(flat(CREAM, p, 0.03, 60), CREAM_SHADE, 0.5 * fold), 0.0004 * fold, 0.66, extra=0.7)
    at, p, _, c = wear.select('cape')
    wear.fill(at, leaf(p, c[:, 0] - c[:, 2] / 2), 0.0, 0.55, extra=0.6)
    at, p, _, _ = wear.select('lining')
    fold = fractal(p * [1, 1, 0.4], 60, 3)
    wear.fill(at, flat(PINK, p, 0.03, 60) * (0.90 + 0.16 * fold)[:, None], 0.0005 * fold, 0.42, extra=0.5)
    plain(wear, 'collar', CREAM, 0.55)
    plain(wear, 'belt', LEAF, 0.45)
    plain(wear, 'sock', CREAM, 0.80)
    plain(wear, 'trousers', CREAM, 0.60)
    plain(wear, 'strap', LEAF_DEEP, 0.80)
    plain(gear, 'clasp', GOLD, 0.18, 1.0)
    at, p, _, _ = gear.select('crest')
    turn = (np.arctan2(p[:, 1] - HELMET[1], p[:, 0]) / (2 * np.pi) * 8) % 1 - 0.5
    gear.fill(at, leaf(p, turn * np.hypot(p[:, 0], p[:, 1] - HELMET[1]) * 0.7), 0.0, 0.42)
    _, p, _, _ = gear.select('shell')
    dots = seeds(np.arctan2(p[:, 1] - HELMET[1], p[:, 0]) * 0.115, p[:, 2], 0.0285)
    rim = edge(0.011 - (p[:, 2] - rim_line(p)))
    fill_shell(gear, blend(blend(flat(BERRY, p, 0.03), SEED, dots), CREAM, rim), -0.0006 * dots, 0.14)
    paint_helmet_lining(gear, LEAF_DEEP)
    paint_gloves(wear, CREAM, CREAM_SHADE)
    paint_scrunchie(wear, LEAF_DEEP, LEAF)
    paint_skin(wear, look=MakeUp(lips=rgb(0xD0304A), lids=rgb(0xD88A7A), ink=rgb(0x2A1614), polish=BERRY))
    paint_skate(gear, SkatePaint(leather=CREAM, crease=CREAM_SHADE, counter=BERRY, stay=BERRY, thread=PINK, badge=BERRY, badge_rim=LEAF, scuff=CREAM_SHADE, tongue=PINK, label=LEAF, sole=BERRY,
                                 welt=CREAM, heel=BERRY, lace=LEAF, lace_shade=LEAF_DEEP, metal=GOLD, wheel=BERRY, tread=BERRY_DEEP, ring=CREAM, hub=CREAM, stopper=LEAF, gloss=0.12))
