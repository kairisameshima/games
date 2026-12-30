import numpy as np

from atlas import COLORWAY, HELMET, Atlas, blend, fractal, rgb, star, step, stitches
from designs import Figure, creases, edge, flat, line, rim_line
from outfits.shared.uniform_paint import plain
from recipes import SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

KNIT, INK, PIPING = rgb(0x283967), rgb(0x152144), rgb(0xFFF2CE)
RIBBON, WINE, CHECK = rgb(0xE63550), rgb(0x981F3F), rgb(0x3D2347)
SHIRT, SOCKS, SHELL = rgb(0xFFF6E9), rgb(0xF8EDDC), rgb(0xFCF3DE)
TAN, SADDLE, SHOE = rgb(0xAF5432), rgb(0x753033), rgb(0x351F32)
GOLD, THREAD, WHEEL = rgb(0xFFBF55), rgb(0xFFE693), rgb(0xFF5366)


def crest(color: np.ndarray, x: np.ndarray, y: np.ndarray, size: float) -> np.ndarray:
    """The skate club's winged shield, on the sleeves, helmet and book bag."""
    x, y = np.abs(x) / size, y / size
    wing = (x < 1.87 + y) & (x > 0.54) & (y < 0.52) & (y > -0.34)
    bars = line((y + 0.08 - x * 0.12) % 0.29 - 0.145, 0.085, 0.023)
    color = blend(color, GOLD, bars * wing)
    shield = np.minimum.reduce([0.79 - x, 0.80 - y, y + 0.92 - 0.47 * x - 0.48 * x ** 3])
    color = blend(color, INK, edge(shield + 0.085, 0.035))
    color = blend(color, GOLD, edge(shield, 0.035))
    color = blend(color, RIBBON, edge(shield - 0.115, 0.035))
    return blend(color, SHIRT, edge(star(x, y - 0.07, 0.59), 0.035))


def cardigan(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color = flat(KNIT, p, 0.11, 90)
    # Contrasting placket branches into a V around the shirt front.
    v = (f.z - 1.166) * 0.53 - f.ax
    trim = np.where((f.y < -0.016) & (f.ax < 0.125), np.maximum(v, -f.ax + 0.014), -1.0)
    color = blend(color, INK, edge(trim + 0.012))
    piping = line(trim + 0.006, 0.0032)
    color = blend(color, PIPING, piping)
    color = blend(color, GOLD, line(trim + 0.014, 0.0013))
    color = blend(color, SHIRT, edge(v) * (f.y < -0.016))
    # Twin rings above the ribbed cuffs and a patch on each shoulder.
    rings = np.minimum(np.abs(f.arm - 0.325), np.abs(f.arm - 0.352))
    color = blend(color, PIPING, line(rings, 0.006) * f.sleeve)
    color = blend(color, RIBBON, line(f.arm - 0.3385, 0.0045) * f.sleeve)
    color = crest(color, f.seam, np.where(f.sleeve, 0.103 - f.arm, 1.0), 0.035)
    wear.fill(at, color, creases(p, f, 0.001) + 0.0012 * edge(trim + 0.012) + 0.0005 * piping, 0.83, extra=0.84)
    at, p, _, _ = wear.select('belt')
    stripe = np.abs(p[:, 2] - 1.004)
    color = blend(flat(INK, p), PIPING, line(stripe - 0.011, 0.0032))
    wear.fill(at, blend(color, RIBBON, line(stripe, 0.004)), 0.00035 * np.cos(np.arctan2(p[:, 0], p[:, 1] + 0.03) * 134), 0.80, extra=0.8)
    plain(wear, 'collar', SHIRT, 0.66)
    plain(wear, 'ribbon', RIBBON, 0.38)
    at, p, _, _ = wear.select('lining')
    end = p[:, 2] - 0.194 * np.abs(p[:, 0])
    wear.fill(at, blend(flat(RIBBON, p), THREAD, line(end - 1.198, 0.002)), 0.0, 0.44)


def tartan(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    u, v, around = c.T
    # Thirteen repeats around the twenty-six pressed pleats. Crossings get both yarn colours.
    rise = v.max() - v
    repeat = u / around * 13
    warp, weft = np.abs((repeat + 0.12) % 1 - 0.5), np.abs((rise / 0.119 + 0.04) % 1 - 0.5)
    dark = step(0.16, 0.14, warp) + step(0.16, 0.14, weft)
    color = blend(flat(RIBBON, p, 0.12, 70), WINE, dark)
    color = blend(color, CHECK, dark - 1)
    shadow = np.minimum(np.abs(warp - 0.21), np.abs(weft - 0.21))
    color = blend(color, CHECK, line(shadow, 0.019, 0.006))
    pearl = np.minimum(np.abs(warp - 0.06), np.abs(weft - 0.06))
    color = blend(color, SHIRT, 0.82 * line(pearl, 0.012, 0.007))
    color = blend(color, THREAD, line(np.maximum(warp, weft) - 0.46, 0.012, 0.006))
    color *= (1 - 0.23 * step(0.67, 0.78, repeat * 2 % 1))[:, None]
    hem = edge(0.016 - rise)
    color = blend(color, INK, hem)
    color = blend(color, THREAD, line(rise - 0.010, 0.002))
    wear.fill(at, color, 0.0006 * hem + 0.00022 * np.cos((u + v) * 1700), 0.79, extra=0.76)


def leather(wear: Atlas, gear: Atlas) -> None:
    plain(wear, 'rope', SADDLE, 0.51)
    plain(gear, 'sheath', SADDLE, 0.49)
    plain(gear, 'clasp', GOLD, 0.26, 0.78)
    at, p, _, _ = wear.select('coat')
    x, _, z = p.T
    height = z - 1.120 - 0.017 * (x / 0.099) ** 4
    border = np.minimum(height, 0.099 - np.abs(x))
    stitch = stitches(height - 0.009, x, 0.006, 0.001)
    color = blend(flat(TAN, p, 0.12, 90), SADDLE, edge(0.005 - border))
    color = crest(blend(color, THREAD, stitch), x, z - 1.166, 0.034)
    wear.fill(at, color, 0.0006 * stitch + 0.00036 * fractal(p, 350, 2), 0.45)


def paint(wear: Atlas, gear: Atlas) -> None:
    cardigan(wear)
    tartan(wear)
    leather(wear, gear)
    plain(wear, 'trousers', rgb(0xFFFFFF) if COLORWAY == 'alt' else INK, 0.81)
    at, p, n, _ = wear.select('sock')
    rib = np.cos(Figure(p, n).turn * 58)
    z = p[:, 2]
    color = blend(flat(SOCKS, p), PIPING, line(z - 0.445, 0.025))
    color = blend(color, INK, line(z - 0.444, 0.010))
    color = blend(color, RIBBON, line(z - 0.421, 0.005))
    wear.fill(at, color * (0.96 + 0.04 * rib)[:, None], 0.00032 * rib, 0.87, extra=0.82)
    _, p, _, _ = gear.select('shell')
    x, y, z = (p - HELMET).T
    rim = p[:, 2] - rim_line(p)
    color = blend(flat(SHELL, p), RIBBON, line(x, 0.022))
    color = blend(color, GOLD, line(np.abs(x) - 0.031, 0.003))
    color = blend(color, INK, edge(0.014 - rim))
    color = blend(color, GOLD, line(rim - 0.016, 0.002))
    color = crest(color, y, z - 0.017, 0.039)
    fill_shell(gear, color, 0.0, 0.19)
    paint_helmet_lining(gear, INK)
    plain(wear, 'strap', INK, 0.79)
    paint_scrunchie(wear, WINE, RIBBON)
    paint_gloves(wear, INK, SADDLE)
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=SHOE, crease=SADDLE, counter=INK, stay=SHOE, thread=THREAD, badge=RIBBON, badge_rim=GOLD, scuff=SADDLE, tongue=INK, label=GOLD,
                                 sole=INK, welt=TAN, heel=SADDLE, lace=RIBBON, lace_shade=WINE, metal=GOLD, wheel=WHEEL, tread=WINE, ring=SHIRT, hub=GOLD, stopper=RIBBON, gloss=0.12))
