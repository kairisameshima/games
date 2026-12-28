import sys
from pathlib import Path

import numpy as np
from scipy.spatial import cKDTree

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet import devil_wing
from designs import Figure, edge, flames, flat, line, rim_line
from recipes import MakeUp, SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

CRIMSON, DEEP_CRIMSON, BLACK, SILVER = rgb(0xC20E22), rgb(0x5E0711), rgb(0x0C0A0E), rgb(0xDCDCE4)
FIRE_DEEP, FIRE_MID, FIRE_HEART = rgb(0xD2220E), rgb(0xFF7A14), rgb(0xFFD648)
# Half width of the red front at each height, from the hem to the bust. It is narrowest at the waist.
PANEL_HEIGHTS, PANEL_HALVES = [0.79, 0.86, 0.94, 1.00, 1.07, 1.15, 1.25], [0.030, 0.046, 0.050, 0.034, 0.044, 0.070, 0.088]
LACE_TOP, LACE_LOW, LACE_HALF, LACE_CROSSINGS = 1.196, 1.036, 0.024, 7


def burn(color: np.ndarray, field: np.ndarray) -> np.ndarray:
    """Three layers of fire: red outside, orange, and yellow at the heart."""
    color = blend(color, FIRE_DEEP, edge(field))
    color = blend(color, FIRE_MID, edge(field - 0.0075))
    return blend(color, FIRE_HEART, edge(field - 0.0170))


def paint_bodysuit(wear: Atlas) -> None:
    """Patent leather: red down the front and the back, black at the sides, and laced up behind."""
    at, p, n, _ = wear.select('suit')
    x, _, z = p.T
    half = np.interp(z, PANEL_HEIGHTS, PANEL_HALVES)
    across = np.abs(x) - half
    behind = n[:, 1] > 0
    red = edge(-across) * step(0.12, 0.3, np.abs(n[:, 1]))
    seam = line(across, 0.0014) * step(0.12, 0.3, np.abs(n[:, 1]))
    color = blend(flat(BLACK, p, 0.06, 60), flat(CRIMSON, p, 0.06, 60), red)
    color = blend(color, SILVER * 0.8, seam)
    inside = edge(np.minimum(z - LACE_LOW, LACE_TOP - z)) * behind
    modesty = inside * edge(LACE_HALF + 0.005 - np.abs(x))
    color = blend(color, BLACK, modesty)
    cell = (LACE_TOP - z) / (LACE_TOP - LACE_LOW) * LACE_CROSSINGS % 1
    lace = np.maximum(line(x - LACE_HALF * (2 * cell - 1), 0.0022), line(x + LACE_HALF * (2 * cell - 1), 0.0022)) * inside
    eyelet = edge(0.0042 - np.hypot(np.abs(x) - LACE_HALF, (cell - np.round(cell)) * (LACE_TOP - LACE_LOW) / LACE_CROSSINGS)) * inside
    color = blend(color, CRIMSON * 1.15, lace)
    color = blend(color, SILVER, eyelet)
    wear.fill(at, color, 0.0008 * seam + 0.0012 * lace + 0.0008 * eyelet - 0.0006 * modesty, 0.17 + 0.25 * modesty, metal=0.8 * np.maximum(eyelet, seam))


def paint_trims(wear: Atlas, gear: Atlas) -> None:
    at, p, _, _ = wear.select('collar')
    wear.fill(at, flat(BLACK, p, 0.08, 120), 0.0002 * fractal(p, 200, 2), 0.30)
    at, p, _, c = wear.select('belt')
    middle = c[:, 1] - c[:, 1].max() / 2
    row = edge(0.0052 - np.hypot((c[:, 0] / 0.024 % 1 - 0.5) * 0.024, np.abs(middle) - c[:, 1].max() * 0.26))
    wear.fill(at, blend(flat(BLACK, p, 0.08, 90), SILVER, row), 0.0016 * row, 0.28 - 0.08 * row, metal=row)
    at, p, _, _ = gear.select('clasp')
    gear.fill(at, flat(SILVER, p, 0.08, 200), 0.0001 * fractal(p, 300, 2), 0.16, metal=1.0)


def paint_legs_and_arms(wear: Atlas) -> None:
    """Black, with fire that climbs up from the skates and from the wrists."""
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    around = np.arctan2(p[:, 1] + 0.005, np.abs(p[:, 0]) - 0.073) * 0.060
    legs = flames(around, p[:, 2] - 0.165, 0.0628, 0.30)
    cuff = f.arm[f.sleeve].max() - f.arm
    arms = flames(f.seam / 0.042 * 0.030, cuff, 0.0471, 0.17)
    fire = np.where(f.sleeve, arms, legs)
    color = burn(flat(BLACK, p, 0.06, 80), fire)
    wear.fill(at, color, 0.0003 * edge(fire), 0.24, light=0.9 * edge(fire - 0.0075) + 0.3 * edge(fire))


def paint_wings(wear: Atlas) -> None:
    """Dark red skin, black toward the wrist and along the fingers, with thin veins that run out to the edge."""
    at, p, _, _ = wear.select('cape')
    flat_p = devil_wing.flatten(p)
    away = flat_p - devil_wing.WRIST
    reach, turn = np.hypot(*away.T), np.arctan2(away[:, 1], away[:, 0])
    near = cKDTree(np.vstack([*devil_wing.FINGERS, devil_wing.ARM])).query(flat_p)[0]
    veins = step(0.14, 0.04, np.abs((turn * 6.5 + 0.30 * np.sin(reach * 30)) % 1 - 0.5)) * step(0.05, 0.12, reach)
    color = blend(np.broadcast_to(DEEP_CRIMSON * 0.55, p.shape), CRIMSON, step(0.02, 0.30, reach))
    color = blend(color, DEEP_CRIMSON, 0.55 * veins)
    color = blend(color, BLACK, 0.85 * step(0.016, 0.005, near))
    color *= (0.86 + 0.28 * fractal(p, 60, 3))[:, None]
    wear.fill(at, color, 0.0006 * veins, 0.42, extra=0.7, light=0.25 * step(0.16, 0.34, reach))


def paint_horns_and_tail(gear: Atlas) -> None:
    at, p, _, _ = gear.select('horn')
    height = (p[:, 2] - p[:, 2].min()) / np.ptp(p[:, 2])
    ring = 0.5 + 0.5 * np.sin(height * 46)
    gear.fill(at, blend(np.broadcast_to(CRIMSON * 0.9, p.shape), BLACK, step(0.30, 0.85, height)) * (0.82 + 0.18 * ring)[:, None], 0.0008 * ring, 0.12, light=0.5 * step(0.12, 0.0, height))
    at, p, _, _ = gear.select('whip')
    # The tail hangs behind the middle of her.
    wing = (p[:, 2] > 1.03) | (np.abs(p[:, 0]) > 0.09)
    color = np.where(wing[:, None], BLACK, blend(np.broadcast_to(CRIMSON, p.shape), BLACK, step(0.72, 0.56, p[:, 2])))
    gear.fill(at, color, 0.0001 * fractal(p, 200, 2), 0.14)


def paint_helmet(gear: Atlas) -> None:
    """Black lacquer with fire blown back from the rim."""
    _, p, _, _ = gear.select('shell')
    around = np.arctan2(p[:, 0], -p[:, 1]) * 0.12
    fire = flames(around, p[:, 2] - rim_line(p) - 0.002, 0.0538, 0.105)
    color = burn(flat(BLACK, p, 0.04), fire)
    fill_shell(gear, color, 0.0002 * edge(fire), 0.10, light=0.8 * edge(fire - 0.0075) + 0.25 * edge(fire))
    paint_helmet_lining(gear, DEEP_CRIMSON)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_bodysuit(wear)
    paint_trims(wear, gear)
    paint_legs_and_arms(wear)
    paint_wings(wear)
    paint_horns_and_tail(gear)
    paint_helmet(gear)
    paint_gloves(wear, back=BLACK, inside=rgb(0x2A1A1E))
    paint_scrunchie(wear, BLACK, DEEP_CRIMSON)
    paint_skin(wear, look=MakeUp(lips=rgb(0x9E1026), lids=rgb(0x24181E), ink=rgb(0x100C10), polish=rgb(0xB8101E)))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=rgb(0x201A1C), counter=rgb(0x14100F), stay=CRIMSON, thread=SILVER, badge=FIRE_MID, badge_rim=BLACK, scuff=rgb(0x2A2224),
                                 label=CRIMSON, tongue=BLACK, sole=rgb(0x0E0C0D), welt=FIRE_MID, heel=BLACK, lace=CRIMSON, lace_shade=DEEP_CRIMSON, metal=SILVER,
                                 wheel=FIRE_MID, tread=rgb(0x5C2A12), ring=SILVER, hub=BLACK, stopper=CRIMSON, gloss=0.18, shine=0.4), lit_welt=True)
