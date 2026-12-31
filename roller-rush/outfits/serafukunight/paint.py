import numpy as np

from atlas import HELMET, Atlas, blend, rgb, star, step
from designs import Figure, creases, edge, flat, line, rim_line
from outfits.serafuku.paint import seigaiha
from outfits.shared.uniform_paint import plain
from recipes import SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

NIGHT, BLOUSE, SEA = rgb(0x161444), rgb(0x262566), rgb(0x373DC3)
DUSK, SURF, PEARL = rgb(0x9878FF), rgb(0x56E6FC), rgb(0xE8F9FF)
MOON, SATIN, FOLD = rgb(0xFFCF76), rgb(0x98F5FF), rgb(0x2098CE)
INK, WHEEL, SILVER = rgb(0x121431), rgb(0x59EEFF), rgb(0xB6CEFA)


def constellation(color: np.ndarray, u: np.ndarray, v: np.ndarray) -> np.ndarray:
    """A notched moon and a bright companion star, in units of the moon's radius."""
    moon = edge(np.minimum(1 - np.hypot(u, v), np.hypot(u - 0.42, v - 0.29) - 0.94), 0.029)
    starlet = edge(star(u - 0.38, v - 0.17, 0.48), 0.033)
    color[:] = blend(blend(color, MOON, moon), PEARL, starlet)
    return moon + starlet


def sailor_blouse(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    glow = f.sleeve * step(0.16, 0.32, f.arm)
    color = blend(flat(BLOUSE, p, 0.09, 90), SEA, glow)
    waves = seigaiha(f.seam / 0.055, f.arm / 0.058) * glow
    color = blend(color, DUSK, 0.72 * waves)
    cuff = edge(f.arm - 0.31) * f.sleeve
    braid = line(np.abs(f.arm - 0.336) - 0.011, 0.0033) * cuff
    color = blend(blend(color, NIGHT, cuff), SURF, braid)
    badge = constellation(color, f.seam / 0.034, np.where(f.sleeve, (0.098 - f.arm) / 0.034, 4))
    bib = line(f.z - 1.259 - f.ax * 0.72, 0.0042) * (f.y < -0.03) * (f.ax < 0.05)
    color = blend(color, PEARL, bib)
    height = creases(p, f, 0.0011) + 0.0006 * (braid + badge + bib) + 0.0003 * waves
    wear.fill(at, color, height, 0.71, 0.16 * badge, extra=0.7, light=0.54 * braid + 0.44 * badge)
    # The same three braid lines run from both tips right round the square back.
    at, p, _, c = wear.select('collar')
    u, v, _ = c.T
    d = np.minimum(u, v)
    border = line(np.abs(d - 0.019) - 0.010, 0.0029)
    stripe = line(d - 0.019, 0.0031)
    color = blend(flat(NIGHT, p), SEA, step(0.028, 0.098, d))
    color = blend(blend(color, PEARL, border), SURF, stripe)
    moon = constellation(color, p[:, 0] / 0.045, np.where(p[:, 1] > 0.026, (p[:, 2] - 1.252) / 0.045, 4))
    wear.fill(at, color, 0.00063 * (stripe + border + moon), 0.56, 0.4 * moon, extra=0.58, light=0.55 * stripe + 0.48 * moon)
    at, p, _, _ = wear.select('ribbon')
    x, _, z = p.T
    span = np.maximum(np.abs(x), 1.211 - z)
    fold = np.where(z > 1.191, z - 0.29 * np.abs(x), np.abs(x) - 0.31 * (1.211 - z))
    color = blend(flat(SATIN, p), FOLD, 0.6 * step(0.012, 0.115, span))
    stripe = line(span - np.where(z > 1.191, 0.078, 0.107), 0.0027)
    wear.fill(at, blend(color, PEARL, stripe), 0.00072 * np.cos(233 * fold), 0.33, extra=0.46, light=0.14 * stripe)
    plain(wear, 'lining', PEARL, 0.58)
    at, p, _, _ = wear.select('belt')
    rim = line(np.abs(p[:, 2] - 1.004) - 0.014, 0.0026)
    color = blend(flat(INK, p), MOON, rim)
    wear.fill(at, color, 0.0006 * rim, 0.37, 0.53 * rim, light=0.22 * rim)


def night_sea(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    u, v, around = c.T
    turn, rise = u / around, v.max() - v
    # Several tides run round the pleats, behind a field of unequal four-point stars.
    tide = rise + 0.025 * np.sin(6 * np.pi * turn) + 0.011 * np.sin(14 * np.pi * turn)
    color = blend(flat(NIGHT, p, 0.08, 70), SEA, step(0.32, 0.048, tide))
    color = blend(color, DUSK, 0.89 * step(0.132, 0.02, tide))
    waves = seigaiha(turn * 17, tide / 0.092) * step(0.145, 0.072, tide)
    color = blend(color, SURF, waves)
    border = line(rise - 0.014, 0.0035) + line(rise - 0.029, 0.0018)
    color = blend(blend(color, INK, edge(0.042 - rise)), PEARL, border)
    row = np.floor(rise / 0.079)
    a = turn * 16 + row * 0.39
    phase = np.floor(a) * (2 * np.pi * 7 / 16) + row * 5
    dx = a % 1 - 0.50 - 0.24 * np.sin(phase)
    height = (row + 0.5 + 0.24 * np.sin(phase * 2)) * 0.079
    x, y = np.abs(dx), np.abs(rise - height) / 0.079
    size = 0.075 + 0.045 * np.cos(phase * 3)
    # Keep each whole star outside the moons, rather than clipping its points at the rim.
    offset = ((turn + 0.094) % 0.5 - 0.25) * 1.41
    moon_height, radius = 0.47 * v.max(), 0.054
    clear = np.hypot(offset - dx * (1.41 / 16), height - moon_height) > radius + 0.022
    stars = edge(size - np.minimum(x + 0.35 * y, y + 0.45 * x), 0.018) * edge(tide - 0.128) * edge(0.352 - rise) * clear
    color = blend(color, PEARL, stars)
    moon = constellation(color, offset / radius, (rise - moon_height) / radius)
    color *= (1 - 0.23 * step(0.67, 0.79, turn * 26 % 1))[:, None]
    height = 0.0003 * waves + 0.0006 * (border + moon + stars) + 0.00015 * np.cos(1600 * (u + v))
    wear.fill(at, color, height, 0.67 - 0.3 * moon, 0.49 * moon + 0.35 * stars, extra=0.64, light=0.65 * stars + 0.3 * (moon + waves + border))


def headpiece(wear: Atlas, gear: Atlas) -> None:
    _, p, _, _ = gear.select('shell')
    x, y, _ = (p - HELMET).T
    up = p[:, 2] - rim_line(p)
    turn = np.arctan2(x, -y) / (2 * np.pi)
    color = blend(flat(NIGHT, p), SEA, step(0.018, 0.13, up))
    waves = seigaiha(turn * 12, up / 0.073) * step(0.12, 0.045, up)
    color = blend(color, DUSK, 0.81 * waves)
    trim = line(up - 0.016, 0.0036)
    color = blend(blend(color, INK, edge(0.021 - up)), SURF, trim)
    moon = constellation(color, (turn + 0.148) * 24, (up - 0.057) / 0.031)
    fill_shell(gear, color, 0.0003 * waves + 0.0005 * moon, 0.18, 0.24 * moon, light=0.58 * trim + 0.3 * moon)
    paint_helmet_lining(gear, INK)
    plain(gear, 'mask', SURF, 0.16, 0.28)
    plain(gear, 'clasp', MOON, 0.24, 0.65)
    at, p, _, c = wear.select('rope')
    along = c[:, 1]
    color = blend(flat(SATIN, p), DUSK, step(0.02, 0.18, along))
    wear.fill(at, color, 0, 0.34, extra=0.46, light=0.34 * step(0.06, 0.2, along))


def paint(wear: Atlas, gear: Atlas) -> None:
    sailor_blouse(wear)
    night_sea(wear)
    headpiece(wear, gear)
    plain(wear, 'trousers', INK, 0.81)
    plain(wear, 'strap', INK, 0.77)
    at, p, n, _ = wear.select('sock')
    f = Figure(p, n)
    cuff = f.z.max() - f.z
    rings = line(np.abs(cuff - 0.031) - 0.010, 0.004)
    color = blend(flat(NIGHT, p), SURF, rings)
    moon = constellation(color, f.outseam / 0.018, (f.z - 0.353) / 0.018)
    rib = np.cos(68 * f.turn)
    wear.fill(at, color * (0.96 + 0.04 * rib)[:, None], 0.0003 * rib + 0.00042 * moon, 0.8, extra=0.9, light=0.25 * rings)
    paint_scrunchie(wear, SEA, SURF)
    paint_gloves(wear, NIGHT, FOLD)
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=PEARL, crease=SILVER, counter=SEA, stay=NIGHT, thread=MOON, badge=SURF, badge_rim=MOON,
                                 scuff=SILVER, tongue=SEA, label=PEARL, sole=INK, welt=SURF, heel=NIGHT, lace=SATIN, lace_shade=FOLD,
                                 metal=MOON, wheel=WHEEL, tread=SEA, ring=INK, hub=PEARL, stopper=SURF, gloss=0.26), lit_welt=True)
