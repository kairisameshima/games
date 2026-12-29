import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import HELMET, Atlas, blend, fractal, rgb, step
from closet.uniform_paint import fur, plain
from designs import Figure, creases, edge, flat, rim_line
from recipes import MakeUp, SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

RUSSET, RUSSET_DEEP = rgb(0x8A3E20), rgb(0x5C2812)
CREAM, CREAM_SHADE = rgb(0xF5EAD6), rgb(0xDCC6A0)
MARK = rgb(0xFBF3E6)
BROWN, BROWN_DEEP = rgb(0x2E1C12), rgb(0x1A100A)
GOLD = rgb(0xD8A84A)


def knit(p: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """A ribbed cable knit: vertical ribs woven with a soft braid between them."""
    col = np.arctan2(p[:, 0], -p[:, 1]) * 42
    rib = np.sin(col)
    cable = np.sin(col * 0.5 + p[:, 2] * 110) * np.sin(col * 0.5 - p[:, 2] * 110)
    bump = 0.55 * rib + 0.45 * cable
    color = blend(flat(RUSSET, p, 0.05, 55), RUSSET_DEEP, 0.30 + 0.28 * bump)
    return color, bump


def rings(along: np.ndarray, p: np.ndarray) -> np.ndarray:
    """Five to six rings of alternating russet and cream, blended smoothly into each other like soft fur
    instead of flat bands, darkening to the tip."""
    ragged = 0.15 * fractal(p * [1, 1, 0.7], 70, 2)
    phase = along * 5.5 + ragged
    wave = np.sin(2 * np.pi * phase) * 0.5 + 0.5
    color = blend(RUSSET, CREAM, wave)
    tip = step(0.82, 0.94, along)
    return blend(color, BROWN_DEEP, tip)


def face_marks(p: np.ndarray) -> np.ndarray:
    """Cream brow and cheek markings on the front of the helmet, like a red panda's face."""
    rel = p - HELMET
    front, side, height = -rel[:, 1], rel[:, 0], rel[:, 2]
    brow = np.exp(-((np.abs(side) - 0.044) / 0.024) ** 2) * np.exp(-((height - 0.098) / 0.026) ** 2) * step(0.06, 0.10, front)
    cheek = np.exp(-((np.abs(side) - 0.078) / 0.032) ** 2) * np.exp(-((height - 0.040) / 0.032) ** 2) * step(0.05, 0.09, front)
    return np.clip(1.4 * (brow + cheek), 0, 1)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color, bump = knit(p)
    wear.fill(at, color, creases(p, f, 0.0006) + 0.0014 * bump, 0.60, extra=0.5)
    at, p, _, c = wear.select('skirt')
    rise = c[:, 1].max() - c[:, 1]
    hem = step(0.07, 0.015, rise)
    color = blend(flat(RUSSET, p, 0.05, 50), BROWN_DEEP, hem)
    wear.fill(at, color, 0.0004 * fractal(p, 90, 2), 0.58, extra=0.5)
    at, p, _, _ = wear.select('frill')
    wear.fill(at, flat(CREAM, p, 0.03, 70), 0.0003 * fractal(p, 80, 2), 0.42, extra=0.6)
    at, p, _, c = wear.select('tights')
    wear.fill(at, flat(BROWN, p, 0.04, 70), 0.0002 * fractal(p, 200, 2), 0.70, extra=0.5)
    at, p, _, c = wear.select('fur')
    along = c[:, 1] / c[:, 1].max()
    fur(wear, rings(along, p), at, p)
    plain(wear, 'collar', CREAM, 0.50)
    plain(wear, 'belt', RUSSET_DEEP, 0.50)
    plain(wear, 'trousers', CREAM, 0.60)
    # extra feeds the night wheel-light mask on gear parts: must stay 0 on anything that is not a wheel.
    plain(gear, 'clasp', GOLD, 0.18, metal=1.0, extra=0.0)
    # The ear's grid runs front (v=0, cream and fluffy) to back (v=1, russet), with a thin dark ring at
    # its rim in between, since the baked front/back faces cannot be told apart once exported.
    at, p, _, c = gear.select('headset')
    v = c[:, 1] / c[:, 1].max()
    fuzz = fractal(p * [1, 1, 0.6], 260, 2)
    front = step(0.55, 0.20, v)
    ring_shadow = 1 - np.abs(v - 0.5) / 0.5
    color = blend(RUSSET, CREAM * (0.85 + 0.3 * fuzz)[:, None], front)
    color = blend(color, RUSSET_DEEP, 0.35 * step(0.35, 0.5, ring_shadow))
    gear.fill(at, color, 0.0006 * fuzz * front, 0.60)
    _, p, _, _ = gear.select('shell')
    base = blend(flat(RUSSET, p, 0.03), CREAM, edge(0.011 - (p[:, 2] - rim_line(p))))
    fill_shell(gear, blend(base, MARK, face_marks(p)), 0.0, 0.16)
    paint_helmet_lining(gear, BROWN_DEEP)
    paint_gloves(wear, BROWN, BROWN_DEEP)
    paint_scrunchie(wear, RUSSET_DEEP, CREAM)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC06048), lids=rgb(0xB8906C), ink=rgb(0x241810), polish=RUSSET))
    paint_skate(gear, SkatePaint(leather=CREAM, crease=CREAM_SHADE, counter=RUSSET, stay=RUSSET, thread=BROWN, badge=RUSSET, badge_rim=CREAM,
                                 scuff=CREAM_SHADE, tongue=CREAM, label=BROWN, sole=BROWN, welt=CREAM, heel=BROWN, lace=BROWN, lace_shade=BROWN_DEEP,
                                 metal=GOLD, wheel=RUSSET, tread=BROWN_DEEP, ring=CREAM, hub=CREAM, stopper=BROWN, gloss=0.14))
