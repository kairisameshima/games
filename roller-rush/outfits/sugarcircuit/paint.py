import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, fill_shell, paint_caps, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_straps

# Frosted periwinkle-blue iridescent puffer, candy-pink parachute pants.
BLUE, DEEP_BLUE = rgb(0x6FC6F5), rgb(0x3A8FC9)
PINK, DEEP_PINK = rgb(0xFF4FA8), rgb(0xE0317E)
LIME, DEEP_LIME = rgb(0xAEFF75), rgb(0x6FC43C)
IVORY, GOLD, INK = rgb(0xF7F1E3), rgb(0xE8B649), rgb(0x2A2238)
# A rainbow of stripes for the leg warmers, lowest first.
STRIPES = (rgb(0xFF6FA8), rgb(0xFF4FA8), rgb(0xFCE86A), rgb(0xAEFF75), rgb(0x79D7FF), rgb(0x6FC6F5))


def quilt(z: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """The seams follow the lobes of the inflated vest."""
    rib = np.sin(np.pi * (z - 1.020) / 0.072)
    return rib**2, step(0.21, 0.06, np.abs(rib))


def paint_vest(wear: Atlas) -> None:
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    dome, seam = quilt(f.z)
    color = blend(flat(BLUE, p, 0.03, 70), DEEP_BLUE, 0.30 * (1 - dome) + 0.5 * seam)
    sheen = 0.5 * np.exp(-((f.turn + 0.3) / 0.5) ** 2) * dome
    color = blend(color, IVORY, 0.35 * sheen)
    color = blend(color, PINK, edge(0.009 - np.abs(p[:, 0])) * f.front)
    wear.fill(at, color, 0.0020 * dome + creases(p, f, 0.0004), 0.14, extra=0.85)
    at, p, _, _ = wear.select('collar')
    wear.fill(at, flat(IVORY, p, 0.03, 85), 0.0003 * np.sin(p[:, 2] * 1300), 0.29, extra=0.45)


def paint_patch(wear: Atlas) -> None:
    """The heart on the back, the hip pouch and the leg warmers all share the lining atlas region."""
    at, p, n, _ = wear.select('lining')
    heart = (p[:, 2] > 1.02) & (p[:, 1] > 0)
    pouch = (p[:, 2] > 0.80) & (p[:, 2] < 1.02) & ~heart
    legs = ~heart & ~pouch
    # The heart glows a deeper candy pink toward its edge.
    rim = fractal(p, 180, 2)
    color = blend(flat(rgb(0xFF8FC2), p, 0.03, 60), rgb(0xFF4F92), 0.30 * rim)
    # The d-pad and two round buttons, drawn flat on the pouch.
    u, v = p[:, 0] + 0.114, p[:, 2] - 0.869
    pad = np.maximum(np.minimum(0.019 - np.abs(u + 0.031), 0.007 - np.abs(v)), np.minimum(0.007 - np.abs(u + 0.031), 0.019 - np.abs(v)))
    buttons = np.maximum(0.009 - np.hypot(u - 0.027, v - 0.010), 0.009 - np.hypot(u - 0.041, v + 0.008))
    pouch_color = blend(np.broadcast_to(IVORY, p.shape), INK, edge(np.maximum(pad, buttons) + 0.002))
    pouch_color = blend(pouch_color, GOLD, edge(pad))
    pouch_color = blend(pouch_color, np.where((v > 0)[:, None], BLUE, PINK), edge(buttons))
    color = np.where(pouch[:, None], pouch_color, color)
    # Rainbow bands up the leg, lowest first.
    rows = np.clip(np.round((p[:, 2] - 0.17) / 0.034).astype(int), 0, len(STRIPES) - 1)
    stripe_color = np.array(STRIPES)[rows] * (0.92 + 0.14 * fractal(p, 300, 2))[:, None]
    color = np.where(legs[:, None], stripe_color, color)
    wear.fill(at, color, 0.0006 * fractal(p, 260, 2), 0.42, extra=0.4)


def paint_trousers(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    color = flat(PINK, p, 0.03, 60)
    seam = line(np.sin(f.turn * 6) * 0.05 - (p[:, 2] - 0.60), 0.0022)
    pocket = (np.abs(p[:, 0]) > 0.14) & (p[:, 2] > 0.46) & (p[:, 2] < 0.63)
    stitch = edge(0.006 - np.abs(np.abs(p[:, 0]) - 0.195)) + edge(0.006 - np.abs(p[:, 2] - 0.60)) + edge(0.006 - np.abs(p[:, 2] - 0.46))
    color = blend(color, DEEP_PINK, np.clip(seam + pocket * stitch * 0.6, 0, 1))
    color = blend(color, LIME, 0.12 * pocket)
    wear.fill(at, color, creases(p, f, 0.0006), 0.48, extra=0.4)


def paint_waistband(wear: Atlas) -> None:
    at, p, _, _ = wear.select('belt')
    wear.fill(at, flat(IVORY, p, 0.02, 60), 0.0, 0.30, metal=0.3)


def paint_goggles(gear: Atlas) -> None:
    at, p, _, _ = gear.select('lens')
    glint = np.exp(-np.square((p[:, 2] + 0.28 * p[:, 0] - 1.588) / 0.014))
    glass = blend(flat(PINK, p, 0.02, 40), IVORY, 0.25 + 0.60 * glint)
    gear.fill(at, glass, 0.0, 0.08, extra=0.9, light=0.22)
    at, p, _, _ = gear.select('bell')
    gear.fill(at, flat(IVORY, p, 0.02, 40), 0.0, 0.16, metal=0.15)
    at, p, _, _ = gear.select('clasp')
    gear.fill(at, flat(GOLD, p, 0.02, 40), 0.0, 0.14, metal=0.9)


def paint_helmet(gear: Atlas) -> None:
    _, p, _, _ = gear.select('shell')
    color = blend(flat(BLUE, p, 0.03, 60), LIME, step(0.60, 0.64, fractal(p, 90, 1, 3)))
    fill_shell(gear, color, 0.0, 0.16)
    paint_helmet_lining(gear, DEEP_BLUE)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_vest(wear)
    paint_patch(wear)
    paint_trousers(wear)
    paint_waistband(wear)
    paint_straps(wear, rgb(0x3A3350), PINK)
    paint_goggles(gear)
    paint_scrunchie(wear, BLUE, PINK)
    paint_helmet(gear)
    paint_knee_sleeves(wear, rgb(0x3A3350), BLUE)
    paint_caps(gear, cap=BLUE, plate=BLUE, emblem=IVORY)
    paint_gloves(wear, rgb(0xFF8FC2), IVORY)
    paint_skin(wear, look=MakeUp(lips=rgb(0xE0558C), lids=rgb(0x9CC8F0), ink=rgb(0x3A2A58), polish=PINK))
    paint_skate(gear, SkatePaint(leather=IVORY, crease=rgb(0xE6DCC0), counter=PINK, stay=rgb(0xDCE8F0), thread=BLUE, badge=LIME, badge_rim=IVORY, scuff=rgb(0xE6DCC0), tongue=PINK,
                                 label=BLUE, sole=IVORY, welt=LIME, heel=DEEP_PINK, lace=IVORY, lace_shade=rgb(0xDCE8F0), wheel=LIME, tread=rgb(0x7FD94B), ring=PINK, hub=BLUE, stopper=rgb(0xFF8FC2)))
