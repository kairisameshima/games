import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

MINT, MINT_DEEP = rgb(0x8ADCC0), rgb(0x4CA88C)
WHITE, SHADE = rgb(0xFBF8F2), rgb(0xD6D2D4)
CORAL, CORAL_DEEP, INK = rgb(0xFF6A6E), rgb(0xC03A48), rgb(0x1E1C24)
CHERRY, STEM, CHROME = rgb(0xD41430), rgb(0x5A8A34), rgb(0xDCDFE6)
# One square of the checkerboard along the hem.
SQUARE = 0.0165


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    piping = line(f.ax - 0.052 - 0.10 * np.abs(f.z - 1.06), 0.0016) * ~f.sleeve
    wear.fill(at, blend(flat(MINT, p, 0.05, 60), WHITE, piping), creases(p, f, 0.0009) + 0.0004 * piping, 0.58, extra=0.6)
    at, p, _, c = wear.select('skirt')
    rise = c[:, 1].max() - c[:, 1]
    column = np.floor(c[:, 0] / c[:, 2] * 2 * np.round(c[:, 2] / SQUARE / 2))
    board = (column + np.floor(rise / SQUARE)) % 2
    band = edge(2 * SQUARE - rise)
    color = blend(flat(MINT, p, 0.05, 40), WHITE, line(rise - 2 * SQUARE - 0.008, 0.0024))
    wear.fill(at, blend(color, np.where(board[:, None] > 0.5, INK, WHITE), band), 0.0, 0.52, extra=0.6)
    at, p, _, c = wear.select('frill')
    u, v, total = c.T
    fold = fractal(p * [1, 1, 0.35], 60, 3)
    color = flat(WHITE, p, 0.03, 60) * (0.93 + 0.08 * fold)[:, None]
    # The paper hat has a mint stripe, and the apron a coral line inside its ruffle.
    hat = p[:, 2] > 1.5
    panel = ~hat & (total < 0.45) & (p[:, 1] < 0.0)
    inside = np.minimum(np.minimum(u, total - u), v[panel].max() - v) if panel.any() else u
    color = blend(color, CORAL, line(inside - 0.031, 0.0022) * panel)
    color = blend(color, CORAL, line(v - 0.036, 0.0052) * hat * (v < 0.06))
    wear.fill(at, color, 0.0004 * fold, 0.74, extra=0.7)
    at, p, _, _ = wear.select('lining')
    fold = fractal(p * [1, 1, 0.4], 60, 3)
    wear.fill(at, flat(WHITE, p, 0.03, 60) * (0.90 + 0.12 * fold)[:, None], 0.0005 * fold, 0.60, extra=0.6)
    plain(wear, 'collar', WHITE, 0.60)
    plain(wear, 'belt', CORAL, 0.45)
    plain(wear, 'sock', WHITE, 0.80)
    plain(wear, 'trousers', WHITE, 0.60)
    plain(wear, 'strap', MINT_DEEP, 0.80)
    at, p, _, _ = gear.select('clasp')
    tag = p[:, 0] > 0.03
    words = tag * line(p[:, 2] - 1.190 - 0.0022 * np.sin(p[:, 0] * 900), 0.0010) * edge(0.015 - np.abs(p[:, 0] - 0.066))
    gear.fill(at, blend(np.where(tag[:, None], WHITE, CORAL) * np.ones(p.shape), INK, words), 0.0, 0.25)
    plain(gear, 'duck', CHERRY, 0.10)
    plain(gear, 'crest', STEM, 0.50)
    plain_helmet(gear, MINT, WHITE, CORAL_DEEP)
    paint_gloves(wear, WHITE, SHADE)
    paint_scrunchie(wear, CORAL_DEEP, CORAL)
    paint_skin(wear, look=MakeUp(lips=rgb(0xD42840), lids=rgb(0x8ABCA8), ink=rgb(0x1A161C), polish=CHERRY))
    paint_skate(gear, SkatePaint(leather=WHITE, crease=SHADE, counter=MINT, stay=MINT, thread=MINT_DEEP, badge=CORAL, badge_rim=WHITE, scuff=SHADE, tongue=MINT, label=CORAL, sole=INK,
                                 welt=WHITE, heel=INK, lace=CORAL, lace_shade=CORAL_DEEP, metal=CHROME, wheel=CORAL, tread=CORAL_DEEP, ring=WHITE, hub=CHROME, stopper=CORAL, gloss=0.14))
