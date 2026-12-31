import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import flat, line
from outfits.shared.uniform_paint import filigree, plain
from recipes import MakeUp, SkatePaint, fill_shell, paint_caps, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

IVORY, IVORY_SHADE = rgb(0xF6F1E6), rgb(0xE2D5B8)
GOLD, GOLD_DEEP = rgb(0xE8B64E), rgb(0x9C7A2E)
RED, RED_DEEP = rgb(0xA32332), rgb(0x641420)
INK = rgb(0x1C1712)


def paint_robe(wear: Atlas) -> None:
    """Ivory silk with a fine gold brocade lattice."""
    at, p, _, _ = wear.select('coat')
    lattice = filigree(p * [1, 1, 1.3])
    x, y, z = p.T
    crossing = (np.abs(x) < 0.123) * (y < -0.054) * line(x - 0.54 * (z - 1.216), 0.010)
    color = blend(flat(IVORY, p, 0.05, 60), GOLD, 0.64 * lattice)
    color = blend(color, RED, crossing)
    wear.fill(at, color, 0.0004 * lattice, 0.38, metal=0.20 * lattice, extra=0.4)


def paint_trim(wear: Atlas) -> None:
    """Gold piping along every edge, and the gold band of her collar charm."""
    at, p, _, _ = wear.select('lining')
    wear.fill(at, flat(GOLD, p, 0.08, 70), 0.0003 * fractal(p, 220, 2), 0.24, metal=0.85, extra=0.3)


def paint_hakama(wear: Atlas) -> None:
    """Deep red fabric with a quiet woven texture."""
    at, p, _, _ = wear.select('trousers')
    weave = fractal(p * [1, 1, 0.6], 120, 3)
    color = blend(flat(RED, p, 0.05, 70), RED_DEEP, 0.30 * weave)
    wear.fill(at, color, 0.0006 * weave, 0.52, extra=0.5)


def paint_belt(wear: Atlas) -> None:
    """A gold obi with a fine woven texture."""
    at, p, _, _ = wear.select('belt')
    weave = fractal(p, 200, 2)
    edge = line(np.abs(p[:, 2] - 1.004) - 0.028, 0.0022) + line(p[:, 2] - 1.004, 0.0035)
    color = blend(flat(RED, p, 0.08, 60), GOLD, edge)
    wear.fill(at, color, 0.0004 * weave + 0.0008 * edge, 0.35, metal=0.75 * edge, extra=0.4)


def paint_mask(gear: Atlas) -> None:
    """Ivory muzzle with a small rosy nose."""
    at, p, n, _ = gear.select('mask')
    x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]
    nose = np.exp(-(x / 0.009)**2 - ((z - 1.571) / 0.007)**2)
    eyes = np.exp(-((x - 0.022) / 0.014)**4 - ((z - 1.598 - 0.45 * x) / 0.004)**2)
    ears = step(1.659, 1.681, z) * step(0.034, 0.020, np.abs(x - 0.070 - 0.28 * (z - 1.670)))
    color = blend(np.broadcast_to(IVORY, p.shape), GOLD, 0.96 * ears)
    color = blend(color, RED, np.maximum(eyes, nose) * (y < -0.095))
    gear.fill(at, color, 0.0004 * fractal(p, 220, 2), 0.42, extra=0.5)


def paint_helmet(gear: Atlas) -> None:
    """Ivory lacquer with a gold rim."""
    _, p, _, _ = gear.select('shell')
    fill_shell(gear, flat(IVORY, p, 0.03, 70), 0.0, 0.16)
    paint_helmet_lining(gear, GOLD_DEEP)


def paint_face(wear: Atlas) -> None:
    """A faint rosy flush on the cheeks."""
    at, p, _, _ = wear.select('skin')
    cheeks = np.exp(-((np.abs(p[:, 0]) - 0.040) / 0.016) ** 2 - ((p[:, 2] - 1.470) / 0.018) ** 2) * (p[:, 1] < -0.06)
    wear.color[at] = blend(wear.color[at], RED, 0.18 * cheeks)


def regalia(wear: Atlas, gear: Atlas) -> None:
    paint_robe(wear)
    paint_trim(wear)
    paint_belt(wear)
    plain(wear, 'strap', GOLD_DEEP, 0.60)
    plain(gear, 'clasp', GOLD, 0.22, metal=0.9)
    paint_knee_sleeves(wear, IVORY_SHADE, GOLD_DEEP)
    paint_caps(gear, GOLD_DEEP, IVORY_SHADE, GOLD)
    paint_mask(gear)
    paint_helmet(gear)
    at, p, _, c = wear.select('fur')
    u, v, circumference = c.T
    angle = np.divide(u, circumference, out=np.zeros_like(u), where=circumference > 0)
    strokes = np.sin(2 * np.pi * (angle * 18 + 1.2 * v))
    tip = step(0.34, 0.50, v + strokes * 0.017)
    fur = blend(flat(IVORY, p, 0.07, 100), GOLD, tip)
    wear.fill(at, fur * (0.93 + 0.07 * strokes)[:, None], 0.00035 * strokes, 0.79, extra=0.8)
    paint_gloves(wear, RED, RED_DEEP)
    paint_scrunchie(wear, GOLD_DEEP, GOLD)
    paint_skin(wear, look=MakeUp(lips=RED, lids=IVORY_SHADE, ink=INK, polish=GOLD))
    paint_face(wear)
    paint_skate(gear, SkatePaint(leather=IVORY, crease=IVORY_SHADE, counter=INK, stay=GOLD, thread=RED_DEEP, badge=GOLD, badge_rim=INK,
                                 scuff=IVORY_SHADE, tongue=IVORY, label=GOLD, sole=INK, welt=IVORY_SHADE, heel=INK, lace=RED,
                                 lace_shade=RED_DEEP, metal=GOLD, wheel=rgb(0x9EF4EA), tread=INK, ring=GOLD, hub=GOLD, stopper=INK, gloss=0.18, shine=0.16))


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_hakama(wear)
    regalia(wear, gear)
