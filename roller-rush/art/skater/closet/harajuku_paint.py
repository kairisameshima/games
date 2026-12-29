import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, star
from closet.uniform_paint import fur, plain, plain_helmet
from designs import Figure, creases, edge, flat
from recipes import Complexion, MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

WHITE, PINK, LEMON, MINT, SKY, RED, LILAC = rgb(0xFBF8F3), rgb(0xFF9CCB), rgb(0xFFE98A), rgb(0x9CF0CF), rgb(0x9CD4FF), rgb(0xFF5A6E), rgb(0xCBA8FF)
# Technical ink and hardware tones: kept out of the colourway, so the night version still reads cleanly.
INK, CHROME = rgb(0x1C1820), rgb(0xDCDFE6)
# Make-up is never a colourway key.
LIPSTICK, LIDS, BLUSH = rgb(0xFF5C8A), rgb(0xE2A8E8), rgb(0xFF86B8)
# In the order that harajuku_cut.py counts them for the clips.
PALETTE = np.array([PINK, LEMON, MINT, SKY, RED, LILAC])

# Measured once on the built skirt (print p[:, 2] on the 'frill' selection): the height where one tier's
# cloth gives way to the next one's, from the top's hem down to the skirt's hem.
TIER_BOUNDS = (0.915, 0.855, 0.790)
TIER_COLOURS = (PINK, LEMON, MINT, SKY)

# Front and back centres of the smiley star, clear of the waist and above where the braces cross, and its radius.
FRONT_STAR_Z, BACK_STAR_Z, STAR_RADIUS, STAR_WIDE = 1.13, 1.25, 0.075, 1.3


def smiley(dx: np.ndarray, dz: np.ndarray, radius: float) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """The star itself, and the two eyes and the smile that make it smile."""
    body = edge(star(dx / STAR_WIDE, dz, radius))
    eyes = np.maximum(edge(radius * 0.10 - np.hypot(dx - radius * 0.38, dz - radius * 0.10)),
                       edge(radius * 0.10 - np.hypot(dx + radius * 0.38, dz - radius * 0.10)))
    smile = edge(radius * 0.028 - np.abs(np.hypot(dx / 1.1, dz + radius * 0.16) - radius * 0.46)) * (dz < radius * 0.02)
    return body, eyes, smile


def paint_top(wear: Atlas) -> None:
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    color = np.where(f.sleeve[:, None], flat(LILAC, p, 0.04, 60), flat(WHITE, p, 0.04, 60))
    for mask, z in ((n[:, 1] < -0.35, FRONT_STAR_Z), (n[:, 1] > 0.35, BACK_STAR_Z)):
        body, eyes, smile = smiley(p[:, 0], p[:, 2] - z, STAR_RADIUS)
        star_mask = body * mask
        color = blend(color, flat(LEMON, p, 0.03, 70), star_mask)
        color = blend(color, INK, np.minimum(eyes, star_mask))
        color = blend(color, INK, np.minimum(smile, star_mask))
    wear.fill(at, color, creases(p, f, 0.0007), 0.55, extra=0.5)


def tier_tint(z: np.ndarray) -> np.ndarray:
    """Which of the four tier pastels a height belongs to, picked by the boundaries measured on the built skirt."""
    index = np.searchsorted(-np.asarray(TIER_BOUNDS), -z)
    return np.array(TIER_COLOURS)[index]


def paint_skirt(wear: Atlas) -> None:
    at, p, _, _ = wear.select('frill')
    tint = tier_tint(p[:, 2])
    fold = fractal(p * [1, 1, 0.3], 55, 3)
    wear.fill(at, tint * (0.88 + 0.16 * fold)[:, None], 0.0005 * fold, 0.48, extra=0.6)
    at, p, _, _ = wear.select('lining')
    wear.fill(at, tier_tint(p[:, 2]) * 0.72, 0.0, 0.40, extra=0.6)
    plain(wear, 'skirt', WHITE, 0.55)
    plain(wear, 'trousers', WHITE, 0.58)


def paint_necklace(gear: Atlas) -> None:
    at, p, _, _ = gear.select('bell')
    angle = np.arctan2(p[:, 0], -(p[:, 1] + 0.02))
    index = np.floor(angle / (2 * np.pi) * 14 + 0.5).astype(int) % len(PALETTE)
    color = PALETTE[index] * (0.90 + 0.20 * fractal(p, 220, 2))[:, None]
    gear.fill(at, color, 0.0010, 0.20, metal=0.05, extra=0.5)


def paint_legs(wear: Atlas) -> None:
    plain(wear, 'sock', WHITE, 0.55)
    at, p, _, _ = wear.select('tights')
    band = (np.floor(p[:, 2] / 0.040) % 2 == 0)
    left = p[:, 0] > 0
    left_tone = np.where(band[:, None], np.broadcast_to(LEMON, p.shape), np.broadcast_to(MINT, p.shape))
    right_tone = np.where(band[:, None], np.broadcast_to(PINK, p.shape), np.broadcast_to(WHITE, p.shape))
    color = np.where(left[:, None], left_tone, right_tone) * (0.94 + 0.10 * fractal(p, 260, 2))[:, None]
    wear.fill(at, color, 0.0, 0.42, extra=0.4)
    at, p, _, _ = wear.select('fur')
    pompom = p[:, 2] > 1.3
    fur_color = np.where(pompom[:, None], np.where((p[:, 0] > 0)[:, None], np.broadcast_to(PINK, p.shape), np.broadcast_to(SKY, p.shape)), np.broadcast_to(WHITE, p.shape))
    fur(wear, fur_color, at, p)


def paint_clips(gear: Atlas) -> None:
    at, p, _, c = gear.select('clasp')
    color = PALETTE[np.round(c[:, 2]).astype(int)] * (0.92 + 0.12 * fractal(p, 220, 3))[:, None]
    gear.fill(at, color, 0.0, 0.16, extra=0.5)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_skirt(wear)
    paint_legs(wear)
    plain(wear, 'collar', LILAC, 0.42)
    plain(wear, 'strap', LILAC, 0.45)
    paint_necklace(gear)
    paint_clips(gear)
    plain_helmet(gear, WHITE, LILAC, rgb(0xCBA8FF) * 0.5)
    paint_gloves(wear, LILAC, WHITE)
    paint_scrunchie(wear, rgb(0xCBA8FF) * 0.55, PINK)
    paint_skin(wear, look=MakeUp(lips=LIPSTICK, lids=LIDS, ink=INK, polish=LIPSTICK), tone=Complexion(blush=BLUSH))
    paint_skate(gear, SkatePaint(leather=WHITE, crease=WHITE * 0.85, counter=MINT, stay=PINK, thread=INK, badge=RED, badge_rim=WHITE,
                                 scuff=rgb(0xC9C4CC), tongue=WHITE, label=RED, sole=INK, welt=WHITE, heel=INK, lace=SKY, lace_shade=SKY * 0.72,
                                 metal=CHROME, wheel=LEMON, tread=LEMON * 0.6, ring=WHITE, hub=CHROME, stopper=RED, gloss=0.22))
