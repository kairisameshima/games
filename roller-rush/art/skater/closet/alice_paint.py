import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, heart, rgb
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

BLUE = rgb(0x9CC4F0)
PANEL = rgb(0xFAF6EE)
LACE = rgb(0x201C24)
FRILL = rgb(0xFBF8F3)
TRIM = rgb(0xF4F0E8)
BOWBLACK = rgb(0x15131A)
BAND = rgb(0x1A1620)
RABBIT = rgb(0xFFFBF6)
EYE = rgb(0x100E14)
NOSE = rgb(0xE8A0AC)
CARD_BG, CARD_GOLD, CARD_RED = rgb(0xF7F2E4), rgb(0xC9A227), rgb(0xC81C30)
STOCK_A, STOCK_B = rgb(0xFBF4EC), rgb(0xF4EEE3)
BLACK_SKATE, WHITE_SOLE, CHROME = rgb(0x17151C), rgb(0xF2EFE8), rgb(0xDCDFE6)

# The front panel and its lacing, over the same neckline as `maid_cut.dress_top`.
BIB_HALF, BIB_TOP, PANEL_BOTTOM, LACE_PITCH = 0.056, 1.232, 0.965, 0.046
# Thigh-high stocking bands, white on white here so plain stockings become striped only once the colourway swaps them apart.
STRIPE_PITCH = 0.040
# Shared with alice_cut.py: keep both files matching.
CARD_W, CARD_H = 0.040, 0.056


def paint_dress(wear: Atlas) -> None:
    """Light blue bodice and sleeves, with a white front panel laced in black."""
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    front = f.front & ~f.sleeve
    panel = edge(np.minimum(BIB_HALF - f.ax, np.minimum(f.z - PANEL_BOTTOM, BIB_TOP - f.z))) * front
    color = blend(flat(BLUE, p, 0.05, 60), PANEL, panel)
    phase = ((BIB_TOP - f.z) / LACE_PITCH) % 1.0
    reach = BIB_HALF * 0.78 * (2 * phase - 1)
    lacing = np.maximum(line(f.x - reach, 0.0036), line(f.x + reach, 0.0036)) * panel
    color = blend(color, LACE, lacing)
    height = creases(p, f, 0.0012) + 0.0010 * panel + 0.0008 * lacing
    wear.fill(at, color, height, 0.56, extra=0.6)


def paint_skirt(wear: Atlas) -> None:
    at, p, _, _ = wear.select('skirt')
    wear.fill(at, flat(BLUE, p, 0.05, 50), 0.0004 * fractal(p, 200, 2), 0.60, extra=0.6)


def paint_frills(wear: Atlas) -> None:
    """White cotton: the apron, the petticoat, the shoulder ruffles, and their trim."""
    for coat, color in (('frill', FRILL), ('lining', TRIM)):
        at, p, _, _ = wear.select(coat)
        fold = fractal(p * [1, 1, 0.35], 60, 3)
        wear.fill(at, flat(color, p, 0.03, 60) * (0.90 + 0.12 * fold)[:, None], 0.0005 * fold, 0.70, extra=0.7)
    plain(wear, 'belt', FRILL, 0.55)
    plain(wear, 'collar', FRILL, 0.58)


def paint_bow(wear: Atlas) -> None:
    plain(wear, 'cape', BOWBLACK, 0.40)
    plain(wear, 'ribbon', BAND, 0.40)


def paint_stockings(wear: Atlas) -> None:
    at, p, _, _ = wear.select('tights')
    stripe = (np.floor(p[:, 2] / STRIPE_PITCH) % 2 > 0.5)[:, None]
    color = np.where(stripe, np.broadcast_to(STOCK_B, p.shape), np.broadcast_to(STOCK_A, p.shape))
    wear.fill(at, color, 0.0, 0.70, extra=0.6)


def paint_rabbit(gear: Atlas) -> None:
    at, p, _, c = gear.select('duck')
    kind = np.round(c[:, 0])
    pile = fractal(p, 300, 2)
    color = flat(RABBIT, p, 0.04, 50) * (0.90 + 0.14 * pile)[:, None]
    color = np.where((kind == 1)[:, None], np.broadcast_to(EYE, p.shape), np.where((kind == 2)[:, None], np.broadcast_to(NOSE, p.shape), color))
    gear.fill(at, color, 0.0006 * pile * (kind == 0), np.where(kind == 0, 0.92, 0.15))


def paint_card(gear: Atlas) -> None:
    at, p, _, c = gear.select('crest')
    mu, mv = c[:, 0] * (CARD_W / 2), c[:, 1] * CARD_H
    edge_dist = np.minimum(np.minimum(CARD_W / 2 - np.abs(mu), mv), CARD_H - mv)
    border = line(edge_dist - 0.0022, 0.0016)
    color = blend(np.broadcast_to(CARD_BG, p.shape), CARD_GOLD, border)
    big = heart(mu / 0.0150, (mv - CARD_H * 0.50) / 0.0150) * 0.0150
    color = blend(color, CARD_RED, edge(big, 0.0010))
    gear.fill(at, color, 0.0005 * border + 0.0006 * edge(big, 0.0010), 0.42)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_dress(wear)
    paint_skirt(wear)
    paint_frills(wear)
    paint_bow(wear)
    paint_stockings(wear)
    plain(wear, 'trousers', BLUE, 0.55)
    paint_rabbit(gear)
    paint_card(gear)
    paint_gloves(wear, BLUE, rgb(0x6C94C0))
    paint_scrunchie(wear, rgb(0x6C94C0), BLUE)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC84858), lids=rgb(0xA8C8E8), ink=rgb(0x201C24), polish=rgb(0xC84858)))
    plain_helmet(gear, BLUE, PANEL, rgb(0x2A2630))
    paint_skate(gear, SkatePaint(leather=BLACK_SKATE, crease=rgb(0x2B2833), counter=BLACK_SKATE, stay=BLACK_SKATE, thread=WHITE_SOLE, badge=BLUE, badge_rim=WHITE_SOLE,
                                 scuff=rgb(0x4A4654), tongue=BLACK_SKATE, label=BLUE, sole=BLACK_SKATE, welt=WHITE_SOLE, heel=BLACK_SKATE, lace=BLUE, lace_shade=rgb(0x6C94C0),
                                 metal=CHROME, wheel=BLUE, tread=rgb(0x6C94C0), ring=WHITE_SOLE, hub=CHROME, stopper=BLUE, gloss=0.16))
