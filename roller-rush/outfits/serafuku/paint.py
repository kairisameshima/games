import numpy as np

from atlas import COLORWAY, HELMET, Atlas, blend, rgb, step, stitches
from designs import Figure, creases, edge, flat, line, rim_line
from outfits.shared.uniform_paint import plain
from recipes import SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

BLOUSE, COLLAR, BRAID = rgb(0xFAFCFF), rgb(0x1E3264), rgb(0xFFF8EC)
SKIRT, INK, SKY = rgb(0x223461), rgb(0x101937), rgb(0x7196C8)
SCARLET, WINE, GOLD = rgb(0xEB233F), rgb(0x971832), rgb(0xFFCA62)
FLOWER, HEART, PEARL = rgb(0xFFB6C8), rgb(0xF35783), rgb(0xFFF0EF)
SHELL, SOCK, WHEEL = rgb(0x162A57), rgb(0x17203C), rgb(0xFF6475)
LEATHER, WALNUT = rgb(0x512730), rgb(0x873F32)


def blossom(color: np.ndarray, x: np.ndarray, y: np.ndarray, size: float) -> None:
    """Five notched petals, dark at the root, with gold stamens."""
    here = (np.abs(x) <= size * 1.1) & (np.abs(y) <= size * 1.1)
    radius = np.hypot(x[here], y[here]) / size
    petal = np.cos(5 * np.arctan2(x[here], y[here]))
    reach = 0.48 + 0.52 * np.sqrt(0.5 + 0.5 * petal) - 0.16 * np.maximum(petal, 0) ** 12
    tint = blend(HEART, FLOWER, step(0.12, 0.72, radius))
    tint = blend(tint, PEARL, 0.85 * edge(radius - reach + 0.11, 0.045))
    tint = blend(tint, GOLD, edge(0.15 + 0.09 * petal - radius, 0.05))
    color[here] = blend(color[here], tint, edge(reach - radius, 0.04))


def seigaiha(u: np.ndarray, v: np.ndarray) -> np.ndarray:
    """Staggered fans of concentric arcs. Units are one full wave across."""
    row = np.ceil(v * 4)
    arcs = np.zeros_like(u)
    for offset in (0, 1, 2):
        x = (u + 0.5 * (row - offset)) % 1 - 0.5
        radius = np.hypot(x, v - 0.25 * (row - offset))
        arcs = np.where(radius <= 0.5, line((radius + 0.095) % 0.125 - 0.0625, 0.022, 0.012), arcs)
    return arcs


def blouse(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color = flat(BLOUSE, p, 0.08, 95)
    cuff = f.sleeve * edge(f.arm - 0.071)
    trim = line(np.abs(f.arm - 0.088) - 0.006, 0.003) * cuff
    color = blend(blend(color, COLLAR, cuff), BRAID, trim)
    # Bib behind the scarf and a small embroidered pocket on the left.
    insert = (f.y < -0.04) & (f.ax < 0.056)
    color = blend(color, COLLAR, line(f.z - 1.290, 0.004) * insert)
    x, y = f.x - 0.068, np.where(f.y < -0.052, f.z - 1.163, 1.0)
    pocket = np.minimum.reduce([0.028 - np.abs(x), 0.031 - y, 0.034 + y - 0.40 * np.abs(x)])
    stitch = stitches(pocket - 0.003, x + y, 0.005, 0.001)
    color = blend(color, SKY, line(pocket, 0.0013) + 0.42 * stitch)
    color = blend(color, COLLAR, line(y - 0.026, 0.003) * edge(pocket))
    blossom(color, x, y, 0.016)
    wear.fill(at, color, creases(p, f, 0.0011) + 0.001 * edge(pocket) + 0.0004 * stitch + 0.0006 * trim, 0.79, extra=0.68)
    at, p, _, c = wear.select('collar')
    # Distance from the long edge or the square back hem mitres all three stripes at the corners.
    u, v, _ = c.T
    d = np.minimum(u, v)
    braid = line(np.minimum(np.abs(d - 0.009), np.minimum(np.abs(d - 0.019), np.abs(d - 0.029))), 0.0027)
    color = blend(flat(COLLAR, p), BRAID, braid)
    blossom(color, u - 0.054, v - 0.055, 0.016)
    wear.fill(at, color, 0.0007 * braid + 0.00045 * line(d - 0.003, 0.0017), 0.73, extra=0.8)
    at, p, _, _ = wear.select('ribbon')
    x, _, z = p.T
    fold = np.abs(x) - np.maximum((1.206 - z) * 0.27, (z - 1.206) * 0.48)
    color = blend(flat(SCARLET, p), WINE, 0.42 * line(fold + 0.008, 0.002, 0.004))
    wear.fill(at, color, 0.0009 * np.cos(fold * 310), 0.38, extra=0.54)
    plain(wear, 'lining', COLLAR, 0.5)


def pleats(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    u, v, around = c.T
    turn, rise = u / around, v.max() - v
    color = blend(flat(SKIRT, p, 0.07, 84), INK, 0.24 * step(0.13, 0.37, rise))
    # A strip of waves below the twin hem lines, with drifting blossoms climbing one side.
    waves = seigaiha(turn * 18, rise / 0.083) * edge(0.041 - rise)
    color = blend(color, SKY, 0.60 * waves)
    braid = line(rise - 0.043, 0.0036) + line(rise - 0.053, 0.0019)
    color = blend(color, PEARL, braid)
    drift = ((turn + 0.628) % 1 - 0.5) * 1.50
    for x, z, size in ((-0.132, 0.073, 0.011), (-0.085, 0.086, 0.018), (-0.026, 0.095, 0.035), (0.020, 0.139, 0.018),
                       (0.044, 0.084, 0.014), (0.081, 0.158, 0.027), (0.104, 0.209, 0.012), (0.156, 0.227, 0.017)):
        blossom(color, drift - x, rise - z, size)
    color *= (1 - 0.25 * step(0.66, 0.79, turn * 26 % 1))[:, None]
    wear.fill(at, color, 0.00015 * np.cos((u + v) * 1700) + 0.00055 * braid + 0.0003 * waves, 0.78, extra=0.8)
    at, p, _, _ = wear.select('belt')
    seam = line(np.abs(p[:, 2] - 1.004) - 0.012, 0.0014)
    wear.fill(at, blend(flat(INK, p), SKIRT, 0.76 * seam), 0.0006 * seam, 0.75)
    plain(wear, 'trousers', INK if COLORWAY == 'alt' else rgb(0xFFFFFF), 0.83)


def helmet(gear: Atlas) -> None:
    _, p, _, _ = gear.select('shell')
    x, y, z = (p - HELMET).T
    rim = p[:, 2] - rim_line(p)
    turn = np.arctan2(x, -y) / (2 * np.pi)
    waves = seigaiha(turn * 10, rim / 0.072) * step(0.100, 0.056, rim)
    color = blend(flat(SHELL, p, 0.03), SKY, 0.76 * waves)
    color = blend(color, PEARL, edge(0.012 - rim))
    color = blend(color, SCARLET, line(rim - 0.014, 0.0032))
    for centre, height, size in ((-0.196, 0.055, 0.034), (-0.124, 0.038, 0.017), (-0.058, 0.051, 0.012),
                                  (0.047, 0.037, 0.011), (0.206, 0.062, 0.018), (0.269, 0.088, 0.012)):
        blossom(color, (turn - centre) * 0.75, rim - height, size)
    fill_shell(gear, color, 0.00032 * waves, 0.18)
    paint_helmet_lining(gear, INK)
    plain(gear, 'mask', FLOWER, 0.21)
    plain(gear, 'clasp', GOLD, 0.24, 0.76)


def paint(wear: Atlas, gear: Atlas) -> None:
    blouse(wear)
    pleats(wear)
    helmet(gear)
    at, p, n, _ = wear.select('sock')
    f = Figure(p, n)
    rib = np.cos(f.turn * 64)
    color = blend(flat(SOCK, p), PEARL, line(f.z - 0.402, 0.0036))
    color = blend(color, SCARLET, line(f.z - 0.392, 0.002))
    blossom(color, f.outseam, f.z - 0.365, 0.013)
    wear.fill(at, color * (0.97 + 0.03 * rib)[:, None], 0.00033 * rib, 0.86, extra=0.85)
    plain(wear, 'strap', INK, 0.75)
    paint_scrunchie(wear, WINE, SCARLET)
    paint_gloves(wear, INK, SCARLET)
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=LEATHER, crease=WALNUT, counter=INK, stay=LEATHER, thread=GOLD, badge=SCARLET, badge_rim=GOLD,
                                 scuff=WALNUT, tongue=WALNUT, label=PEARL, sole=INK, welt=WALNUT, heel=LEATHER, lace=SCARLET, lace_shade=WINE,
                                 metal=GOLD, wheel=WHEEL, tread=WINE, ring=PEARL, hub=GOLD, stopper=SCARLET, gloss=0.17))
