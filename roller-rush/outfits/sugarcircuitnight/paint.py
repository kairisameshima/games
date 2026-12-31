import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import Figure, creases, flat
from outfits.shared.uniform_paint import plain
from recipes import MakeUp, SkatePaint, fill_shell, paint_caps, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_straps

BLUE, DEEP_BLUE, MIDNIGHT_BLUE = rgb(0x6FC6F5), rgb(0x3A8FC9), rgb(0x1E3A6E)
PINK, DEEP_PINK = rgb(0xFF4FA8), rgb(0xE0317E)
LIME, DEEP_LIME = rgb(0xAEFF75), rgb(0x6FC43C)
IVORY, GOLD, CANDY_PINK, DEEP_CANDY_PINK = rgb(0xF7F1E3), rgb(0xE8B649), rgb(0xFF8FC2), rgb(0xFF4F92)
SKIRT_HEM_REF = 0.790
TIER_COLOURS = (BLUE, PINK, LIME)


def paint_bustier(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    iridescent = 0.5 + 0.5 * np.sin(f.turn * 3 + p[:, 2] * 40)
    color = blend(flat(BLUE, p, 0.02, 60), rgb(0xA8E0FF), 0.30 * iridescent)
    color = blend(color, IVORY, 0.20 * np.exp(-((f.turn + 0.2) / 0.4) ** 2))
    wear.fill(at, color, creases(p, f, 0.0005), 0.18, extra=0.8)
    at, p, _, _ = wear.select('collar')
    wear.fill(at, flat(IVORY, p, 0.02, 60), 0.0, 0.26)


def paint_wings(wear: Atlas) -> None:
    at, p, n, _ = wear.select('cape')
    f = Figure(p, n)
    rays = np.arctan2(f.z - 1.167, f.ax + 0.001)
    base = blend(flat(BLUE, p, 0.02, 60), PINK, 0.85 * step(0.032, 0.129, f.ax))
    stripes = np.abs(np.sin(11 * rays + f.ax * 6))
    color = blend(base, IVORY, 0.65 * step(0.19, 0.06, stripes))
    wear.fill(at, color, 0.0016 * stripes, 0.16, extra=0.85)
    at, p, _, _ = wear.select('ribbon')
    glow = 0.5 + 0.5 * np.sin(p[:, 2] * 55 + p[:, 0] * 33)
    veil = blend(flat(BLUE, p, 0.04, 45), CANDY_PINK, glow)
    wear.fill(at, veil, 0.0006 * fractal(p, 190, 2), 0.17, extra=0.75)


def paint_patch(wear: Atlas) -> None:
    """A candy heart and striped fuzzy leg warmers."""
    at, p, _, _ = wear.select('lining')
    rim = fractal(p, 180, 2)
    color = blend(flat(CANDY_PINK, p, 0.03, 60), DEEP_CANDY_PINK, 0.30 * rim)
    leg = p[:, 2] < 0.5
    bands = np.array([PINK, BLUE, LIME, GOLD, CANDY_PINK, IVORY])
    color[leg] = bands[np.floor(p[leg, 2] / 0.036).astype(int) % len(bands)]
    wear.fill(at, color, 0.0010 * rim, np.where(leg, 0.71, 0.28), extra=0.4)


def paint_skirt(wear: Atlas) -> None:
    at, p, n, _ = wear.select('skirt')
    f = Figure(p, n)
    wear.fill(at, flat(MIDNIGHT_BLUE, p, 0.03, 60), creases(p, f, 0.0006), 0.42, extra=0.5)
    at, p, _, _ = wear.select('frill')
    rows = np.clip(np.round((p[:, 2] - SKIRT_HEM_REF) / 0.055).astype(int), 0, len(TIER_COLOURS) - 1)
    color = np.array(TIER_COLOURS)[rows] * (0.9 + 0.18 * fractal(p, 260, 2))[:, None]
    wear.fill(at, color, 0.0006 * fractal(p, 260, 2), 0.24, extra=0.6)


def paint_jewels(gear: Atlas) -> None:
    at, p, _, _ = gear.select('clasp')
    gear.fill(at, flat(CANDY_PINK, p, 0.02, 40), 0.0, 0.14, metal=0.25)


def paint_goggles(gear: Atlas) -> None:
    at, p, _, _ = gear.select('lens')
    glint = np.exp(-np.square((p[:, 2] + 0.28 * p[:, 0] - 1.588) / 0.014))
    glass = blend(flat(PINK, p, 0.02, 40), IVORY, 0.25 + 0.60 * glint)
    gear.fill(at, glass, 0.0, 0.08, extra=0.9, light=0.22)
    at, p, _, _ = gear.select('bell')
    gear.fill(at, flat(IVORY, p, 0.02, 40), 0.0, 0.16, metal=0.15)


def paint_helmet(gear: Atlas) -> None:
    _, p, _, _ = gear.select('shell')
    color = blend(flat(MIDNIGHT_BLUE, p, 0.03, 60), LIME, step(0.60, 0.64, fractal(p, 90, 1, 3)))
    fill_shell(gear, color, 0.0, 0.16)
    paint_helmet_lining(gear, DEEP_BLUE)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_bustier(wear)
    paint_wings(wear)
    paint_patch(wear)
    paint_skirt(wear)
    plain(wear, 'belt', IVORY, 0.28, metal=0.2)
    plain(wear, 'trousers', CANDY_PINK, 0.40)
    paint_straps(wear, rgb(0x3A3350), PINK)
    paint_jewels(gear)
    paint_goggles(gear)
    paint_scrunchie(wear, BLUE, PINK)
    paint_helmet(gear)
    paint_knee_sleeves(wear, rgb(0x3A3350), BLUE)
    paint_caps(gear, cap=BLUE, plate=BLUE, emblem=IVORY)
    paint_gloves(wear, CANDY_PINK, IVORY)
    paint_skin(wear, look=MakeUp(lips=rgb(0xE0558C), lids=rgb(0x9CC8F0), ink=rgb(0x3A2A58), polish=PINK))
    paint_skate(gear, SkatePaint(leather=IVORY, crease=rgb(0xE6DCC0), counter=PINK, stay=rgb(0xDCE8F0), thread=BLUE, badge=LIME, badge_rim=IVORY, scuff=rgb(0xE6DCC0), tongue=PINK,
                                 label=BLUE, sole=IVORY, welt=LIME, heel=DEEP_PINK, lace=IVORY, lace_shade=rgb(0xDCE8F0), wheel=LIME, tread=rgb(0x7FD94B), ring=PINK, hub=BLUE, stopper=CANDY_PINK))
