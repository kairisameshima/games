from collections.abc import Callable

import numpy as np

from atlas import SKIN, Atlas, bell, blend, fractal, noise, rgb, step, stitches
from designs import Figure, creases, flat, line
from outfits.shared import blackbox_pattern as pattern
from outfits.shared.embroidery import scrolls
from outfits.shared.uniform_paint import feathers, plain
from recipes import SkatePaint, paint_skate, paint_skin

CLOTH, FOLD, LIT = rgb(0x232228), rgb(0x0D0C10), rgb(0x36353D)
THREAD, EMBROIDERY = rgb(0xB4B0AA), rgb(0xEFEBE2)
SATIN, SATIN_LIGHT = rgb(0x121115), rgb(0x34323A)
LACE, NET = rgb(0x0E0D11), rgb(0x54433D)
SHEER, STOCKING_BAND = rgb(0x1A171B), rgb(0x0F0E12)
LEATHER, CREASE, LACES, WORN = rgb(0x17161A), rgb(0x070709), rgb(0x2A292E), rgb(0x3A393F)
QUILL, BARB = rgb(0x0A0A0C), rgb(0x2D2B31)
GAUNTLET, GLOVE, CONTOUR = rgb(0xF0ECE4), rgb(0x141317), rgb(0xF4F0E9)
WHEEL, TREAD = rgb(0xEAE3D3), rgb(0x9A9486)
SOLE, STEEL, COTTON = rgb(0x0C0C0F), rgb(0xC9CCD2), rgb(0xF2F0ED)

# One fleur on the skirt, and how tall the embroidery is as a share of it.
REPEAT = 0.104
BORDER = 0.021


def metres(field: Callable[[np.ndarray, np.ndarray], np.ndarray], x: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Distance from the line where `field` is zero, with its sign."""
    small = 0.0005
    slope = np.hypot(field(x + small, z) - field(x - small, z), field(x, z + small) - field(x, z - small)) / (2 * small)
    return field(x, z) / np.maximum(slope, 0.25)


def weave(wear: Atlas, coat: str, tint: np.ndarray, seams: np.ndarray, along: np.ndarray, folds: np.ndarray | float = 0.0) -> None:
    """Matt woven cloth with one row of light stitching on each seam."""
    at, p, _, _ = wear.select(coat)
    thread = stitches(seams, along, 0.0046, 0.0011)
    groove = bell(seams, 0.0016)
    color = blend(flat(tint, p, 0.10, 70), FOLD, 0.55 * groove)
    wear.fill(at, blend(color, THREAD, thread), 0.0004 * thread - 0.0004 * groove + folds, 0.86, extra=0.9)


def bodice(wear: Atlas) -> None:
    _, p, n, _ = wear.select('suit')
    x, y, z = p.T
    ax, f = np.abs(x), Figure(p, n)
    torso = ax < 0.121 - (z - 1.2) * 0.387
    front = torso & (y < -0.02)
    raw = np.where(y < -0.02, pattern.front_opening(x, z), pattern.back_opening(x, z))
    window = np.where(y < -0.02, metres(pattern.front_opening, x, z), metres(pattern.back_opening, x, z)) + 0.0062
    # Beside the tip of the arch the slope is so steep that far places would count as near.
    window = np.where(np.abs(raw) < 0.014, window, 1.0)
    princess = ax - 0.054 - 0.10 * (z - 1.10)
    raglan = ((ax - 0.046) * 0.090 + (z - 1.338) * 0.044) / 0.1002
    seams = np.where(torso & ((z < np.where(y < -0.02, pattern.FRONT_TIP, pattern.BACK_TIP)) | (ax < 0.008)) & (np.abs(window) < 0.0022), window, 1.0)
    seams = np.where(front & (z < pattern.FRONT_CORNER[1] - 0.02) & (np.abs(princess) < 0.003), princess, seams)
    seams = np.where(front & (z > pattern.FRONT_CORNER[1]) & (np.abs(raglan) < 0.003), raglan, seams)
    weave(wear, 'suit', CLOTH, seams, x + z, creases(p, f, 0.0004) * torso)
    # Pleats run out of both ends of every puff. Only the puffs carry coordinates of their own.
    at, _, _, c = wear.select('suit')
    u, v, wide = c.T
    puff = wide > 0.05
    end = np.where(ax < 0.235, 0.160, 0.0)
    near = np.maximum(bell(v, 0.050), np.maximum(bell(v - 0.215, 0.040) * (end > 0), bell(v - 0.150, 0.030) * (end == 0)))
    ray = np.abs(noise(np.column_stack([u / np.maximum(wide, 0.05) * 34, v * 5, x * 0]), 1.0, 5) * 2 - 1)
    valley = puff * near * (1 - ray) ** 3
    wear.color[at] = blend(wear.color[at], FOLD, 0.85 * valley)
    wear.color[at] = blend(wear.color[at], LIT, 0.55 * puff * near * ray ** 2)
    wear.height[at] += 0.0016 * puff * near * ray


def embroidered_skirt(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    u, v, wide = c.T
    rise = v.max() - v
    # The cloth is cut wider toward the hem, and `u` is its average width.
    reach = np.hypot(p[:, 0], p[:, 1] + 0.015)
    grow = reach / np.median(reach)
    side = np.minimum(u, wide - u) * grow
    count = np.round(wide * 1.18 / REPEAT)
    along = u / wide * count * REPEAT
    hem = scrolls(along, rise - BORDER, REPEAT) * (side > 0.060)
    # A narrower row climbs both edges of the slit and runs out below the bow.
    climb = scrolls(rise + 0.012, side - BORDER * 0.86, REPEAT * 0.56, 0.021) * step(0.212, 0.196, rise) * (side < 0.066)
    near = np.minimum(rise, np.where(rise < 0.222, side, 1.0))
    border = np.maximum(line(near - 0.0052, 0.0017), line(near - 0.0135, 0.0015))
    pattern_mask = np.maximum.reduce([hem, climb * (rise > BORDER), border])
    color = blend(flat(CLOTH, p, 0.10, 70), EMBROIDERY, pattern_mask)
    ribs = pattern_mask * (0.75 + 0.25 * np.sin((u + v) * 5200))
    wear.fill(at, color, 0.0009 * ribs, 0.86 - 0.24 * pattern_mask, extra=0.9 - 0.45 * pattern_mask)


def satin(wear: Atlas) -> None:
    at, p, _, _ = wear.select('ribbon')
    fold = fractal(p * [1, 1, 2.2], 46, 2, 3)
    wear.fill(at, blend(flat(SATIN, p, 0.03), SATIN_LIGHT, 0.75 * step(0.50, 0.74, fold)), 0.0009 * fold, 0.30, 0.10, 0.10)


def leather(gear: Atlas, coat: str, wrinkles: float) -> tuple[tuple, np.ndarray, np.ndarray]:
    at, p, _, c = gear.select(coat)
    grain = fractal(p, 620, 2, 3)
    knee, ankle = np.array([0.077, -0.0237, 0.5157]), np.array([0.069, -0.002, 0.0942])
    middle = ankle + np.outer((p[:, 2] - ankle[2]) / (knee[2] - ankle[2]), knee - ankle)
    fold = pattern.leather_folds(p[:, 2], np.arctan2(p[:, 1] - middle[:, 1], np.abs(p[:, 0]) - middle[:, 0])) / 0.0070
    bent = p + 0.016 * np.column_stack([noise(p, 38, seed) - 0.5 for seed in (1, 2, 3)])
    worn = (1 - np.abs(noise(bent * [1, 1, 3.4], 27, 9) * 2 - 1)) ** 7
    worn *= wrinkles * np.maximum(step(0.33, 0.25, p[:, 2]), bell(p[:, 2] - 0.455, 0.045))
    color = blend(flat(LEATHER, p, 0.06, 60), CREASE, 0.30 * worn)
    gathered = np.maximum(*pattern.fold_places(p[:, 2]))
    color = blend(color, CREASE, wrinkles * 0.62 * gathered * step(0.55, 0.12, fold))
    # Ridges of the folds are worn lighter.
    color = blend(color, WORN, wrinkles * 0.60 * step(0.25, 1.0, fold))
    gear.fill(at, color, 0.00016 * grain - 0.0005 * worn, 0.31 + 0.08 * grain)
    # The legs part when she moves, so what shades them at rest must not stay dark.
    gear.occlusion[at] = 0.55 + 0.45 * gear.occlusion[at]
    return at, p, c


def knee_pads(gear: Atlas) -> None:
    at, p, _ = leather(gear, 'cap', 0.0)
    _, _, _, c = gear.select('cap')
    u, v, wide = c.T
    across, up = np.abs(u - wide / 2), v - v.max() / 2
    motif = step(-0.0004, 0.0004, pattern.knee_motif((u - wide / 2), up - 0.004))
    rim = (across / (wide / 2)) ** 3.4 + (np.abs(up) / (v.max() / 2)) ** 3.4
    thread = stitches((rim - 0.56) * 0.012, u + v, 0.0040, 0.0008)
    mask = np.maximum(motif, 0.8 * thread)
    gear.fill(at, blend(gear.color[at], EMBROIDERY, mask), 0.0009 * mask, 0.34 + 0.3 * mask)


def gauntlets(wear: Atlas) -> None:
    at, p, n, _ = wear.select('lining')
    f = Figure(p, n)
    wrinkle = 1 - np.abs(noise(p * [1, 1, 1.6], 70, 4) * 2 - 1)
    wear.fill(at, flat(GAUNTLET, p, 0.05, 60), 0.0009 * wrinkle ** 4 + creases(p, f, 0.0003), 0.42, extra=0.15)
    at, p, _, _ = wear.select('glove')
    away = pattern.glove_opening(p)
    contour = np.maximum(line(away - 0.0052, 0.0016), line(away - 0.0108, 0.0008))
    grain = fractal(p, 300, 2, 4)
    wear.fill(at, blend(flat(GLOVE, p, 0.08, 60), CONTOUR, contour), 0.0006 * contour + 0.00025 * grain, 0.46 + 0.10 * grain, extra=0.2)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_skin(wear)
    bodice(wear)
    embroidered_skirt(wear)
    satin(wear)

    _, p, _, c = wear.select('collar')
    high = p[:, 2] > 1.325
    opening = np.where(high & (p[:, 1] < -0.02), np.abs(p[:, 0]), 1.0)
    rows = np.where(high, np.minimum(np.abs(c[:, 1] - 0.016), np.abs(c[:, 1] - 0.047)), 1.0)
    weave(wear, 'collar', CLOTH, np.minimum(opening, rows), c[:, 0] + p[:, 2])

    _, p, _, _ = wear.select('belt')
    x, y, z = p.T
    placket = np.where(y < 0, np.abs(np.abs(x - pattern.LACING_X) - 0.0215), 1.0)
    weave(wear, 'belt', CLOTH, np.minimum.reduce([np.abs(z - pattern.WAIST_HIGH + 0.006), np.abs(z - pattern.WAIST_LOW - 0.006), placket]), x + y + z)
    at, p, _, _ = wear.select('belt')
    slot = line(p[:, 0] - pattern.LACING_X, 0.0030) * (p[:, 1] < 0)
    wear.color[at] = blend(wear.color[at], FOLD, slot)
    wear.height[at] -= 0.0012 * slot

    at, p, _, _ = wear.select('cape')
    x, y, z = p.T
    cords = np.where(y < 0, pattern.front_lace(x, z), pattern.back_lace(x, z))
    thread = step(-0.0008, 0.0002, cords)
    wear.fill(at, blend(flat(NET, p), LACE, thread), 0.0012 * thread * (0.8 + 0.2 * np.sin((x + z) * 4200)), 0.72, extra=0.4)

    at, p, n, _ = wear.select('tights')
    sheer = np.broadcast_to(SKIN, p.shape) * (0.95 + 0.10 * fractal(p, 30, 2))[:, None]
    wear.fill(at, blend(sheer, SHEER, np.full(len(p), 0.70)), 0.0, 0.46, extra=0.25)
    plain(wear, 'sock', STOCKING_BAND, 0.60, extra=0.5)

    # White in both colours, as in every fitted cut.
    plain(wear, 'trousers', COTTON, 0.79, extra=0.8)

    gauntlets(wear)
    plain(wear, 'frill', CLOTH, 0.84, extra=0.8)
    plain(wear, 'rope', THREAD, 0.55, extra=0.2)
    feathers(wear, QUILL, BARB)
    # Feathers let light through, so the ones below are not as dark as solid parts would be.
    at, *_ = wear.select('fur')
    wear.occlusion[at] = 0.7 + 0.3 * wear.occlusion[at]

    leather(gear, 'sheath', 1.0)
    at, p, c = leather(gear, 'hose', 0.0)
    thread = stitches(np.minimum(np.abs(c[:, 1] - 0.0045), np.abs(c[:, 1] - c[:, 1].max() + 0.0045)), c[:, 0], 0.0040, 0.0007)
    gear.color[at] = blend(gear.color[at], THREAD, thread)
    knee_pads(gear)
    plain(gear, 'mask', STEEL, 0.26, 1.0)
    plain(gear, 'stud', STEEL, 0.30, 1.0)
    paint_skate(gear, SkatePaint(leather=LEATHER, crease=CREASE, counter=LEATHER, stay=LEATHER, thread=THREAD, badge=LEATHER, badge_rim=LEATHER, scuff=CREASE,
                                 tongue=LEATHER, label=LEATHER, sole=SOLE, welt=SOLE, heel=SOLE, lace=LACES, lace_shade=LACES * 0.6, metal=STEEL,
                                 wheel=WHEEL, tread=TREAD, ring=WHEEL, hub=STEEL, stopper=WHEEL, gloss=0.08))
