import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, rgb
from closet.uniform_paint import feathers, plain
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin, fill_shell

EMERALD, EMERALD_SHADE = rgb(0x0F7A48), rgb(0x0A5233)
BODICE, BODICE_SHADE = rgb(0x171420), rgb(0x0D0B12)
BLOUSE, BLOUSE_SHADE = rgb(0xF7F1E4), rgb(0xDCD2BE)
LACE, LACE_SHADE = rgb(0x1E8F57), rgb(0x11542F)
APRON_WHITE, PETTICOAT_WHITE = rgb(0xF8F4EC), rgb(0xFFFDF8)
RIBBON_GROUND = rgb(0x1B1710)
FLOWER_RED, FLOWER_CREAM, FLOWER_GOLD = rgb(0xC4283A), rgb(0xF4EFE3), rgb(0xE8B84A)
HAT_BLACK, HAT_BAND = rgb(0x15131A), rgb(0x1C8A54)
SASH_BLACK = rgb(0x17141B)
TRIM_BLACK = rgb(0x1A171D)
WOOD, WOOD_SHADE = rgb(0x8A5A2E), rgb(0x5E3A1C)
METAL, FOAM = rgb(0xD7DAE2), rgb(0xF8F6F0)
SKATE_BLACK, SKATE_SHADE = rgb(0x18151D), rgb(0x2B2833)
# How the laces cross: the spacing of the zigzag and how wide it swings each way.
LACE_PITCH, LACE_AMP, LACE_HALF = 0.024, 0.011, 0.0021
GAP_HALF = 0.017
# Middle and half width of the ribbon on the skirt, as shares of its length.
HEM_RIBBON = (0.885, 0.050)


def paint_suit(wear: Atlas) -> None:
    """Emerald satin sleeves; a black velvet bodice laced in green over a white blouse showing at the front and back centre."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    cell = (f.z / LACE_PITCH) % 1
    lace = np.maximum(line(f.x - LACE_AMP * (2 * cell - 1), LACE_HALF), line(f.x + LACE_AMP * (2 * cell - 1), LACE_HALF)) * (f.ax < GAP_HALF)
    gap = edge(GAP_HALF - f.ax) * f.front
    # The gathered blouse shows above the bodice, whose upper edge dips toward the middle.
    blouse = edge(f.z - 1.166 - 0.10 * f.ax) * (f.ax < 0.118) * (~f.sleeve)
    gathers = 0.90 + 0.10 * np.cos(f.x * 520)
    bodice = blend(blend(blend(flat(BODICE, p, 0.07, 70), BLOUSE, gap), LACE, lace), BLOUSE * gathers[:, None], blouse)
    sleeve = flat(EMERALD, p, 0.05, 55)
    color = np.where(f.sleeve[:, None], sleeve, bodice)
    rough = np.where(f.sleeve, 0.26, 0.84 - 0.3 * gap)
    # One continuous height field, so the seam between the sleeve and the bodice does not flash as a ridge.
    height = creases(p, f, 0.0009) + 0.0009 * lace + 0.0006 * gap
    wear.fill(at, color, height, rough, extra=0.5)


def woven(along: np.ndarray, across: np.ndarray, half: float, pitch: float) -> np.ndarray:
    """Black ribbon with round flowers in three colours, each with a gold heart, between two gold edges. `across` runs from the middle of the ribbon."""
    local, index = (along % pitch) - pitch / 2, np.floor(along / pitch).astype(np.int64) % 3
    away = np.hypot(local, across)
    color = blend(np.broadcast_to(RIBBON_GROUND, (len(along), 3)), np.stack([FLOWER_RED, FLOWER_CREAM, LACE])[index], edge(half * 0.62 - away))
    color = blend(color, FLOWER_GOLD, edge(half * 0.24 - away))
    return blend(color, FLOWER_GOLD, edge(np.abs(across) - half * 0.84))


def paint_skirt(wear: Atlas) -> None:
    """Satin with a woven ribbon above the hem."""
    at, p, _, c = wear.select('skirt')
    down = c[:, 1] / c[:, 1].max()
    turn = np.arctan2(p[:, 0], -p[:, 1] - 0.02)
    ribbon = edge(HEM_RIBBON[1] - np.abs(down - HEM_RIBBON[0]), 0.002)
    height = c[:, 1].max()
    color = blend(flat(EMERALD, p, 0.07, 45), woven(turn * 0.24, (down - HEM_RIBBON[0]) * height, HEM_RIBBON[1] * height, 0.24 * 2 * np.pi / 42), ribbon)
    wear.fill(at, color, 0.0006 * ribbon, 0.40 + 0.2 * ribbon, extra=0.6)


def paint_ribbon(wear: Atlas) -> None:
    """The same ribbon along her sleeves, and the edelweiss on the hat."""
    at, p, _, c = wear.select('ribbon')
    high = p[:, 2] > 1.3
    middle = c[:, 1].max() / 2 if (~high).any() else 0.0
    color = np.where(high[:, None], flat(FLOWER_CREAM, p, 0.06, 90), woven(c[:, 0], c[:, 1] - middle, 0.012, 0.026))
    wear.fill(at, color, 0.0, 0.60, extra=0.6)


def paint_frills(wear: Atlas) -> None:
    """White cotton: the apron panel higher up the skirt, and the petticoat ruffle peeking out below the hem."""
    at, p, _, _ = wear.select('frill')
    apron_area = p[:, 2] > 0.71
    color = np.where(apron_area[:, None], flat(APRON_WHITE, p, 0.04, 60), flat(PETTICOAT_WHITE, p, 0.04, 60))
    wear.fill(at, color, 0.0, 0.70, extra=0.6)


def paint_belt(wear: Atlas) -> None:
    """Black sash under the apron, and a green band on the hat."""
    at, p, _, _ = wear.select('belt')
    high = p[:, 2] > 1.3
    color = np.where(high[:, None], flat(HAT_BAND, p, 0.06, 90), flat(SASH_BLACK, p, 0.05, 60))
    wear.fill(at, color, 0.0002, 0.45, extra=0.5)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_suit(wear)
    paint_skirt(wear)
    paint_ribbon(wear)
    paint_frills(wear)
    at, p, _, _ = wear.select('lining')
    wear.fill(at, flat(PETTICOAT_WHITE, p, 0.04, 60), 0.0, 0.70, extra=0.6)
    plain(wear, 'collar', BLOUSE, 0.55)
    paint_belt(wear)
    plain(wear, 'strap', TRIM_BLACK, 0.55)
    plain(wear, 'trousers', EMERALD, 0.55)
    at, p, _, c = wear.select('tights')
    knit = np.abs(np.sin(c[:, 0] * 420))
    wear.fill(at, flat(BLOUSE, p, 0.03, 60) * (0.94 + 0.06 * knit)[:, None], 0.0003 * knit, 0.78, extra=0.6)
    feathers(wear, FLOWER_CREAM, BLOUSE)
    at, p, _, _ = wear.select('coat')
    wear.fill(at, flat(HAT_BLACK, p, 0.06, 90), 0.0002, 0.85, extra=0.3)
    at, p, _, _ = gear.select('sheath')
    wood = np.abs(np.sin(p[:, 2] * 300))
    gear.fill(at, blend(np.broadcast_to(WOOD, p.shape), WOOD_SHADE, 0.4 * wood), 0.0004 * wood, 0.55, extra=0.2)
    at, p, _, _ = gear.select('clasp')
    gear.fill(at, flat(METAL, p, 0.08, 160), 0.0, 0.22, 1.0)
    at, p, _, _ = gear.select('horn')
    gear.fill(at, flat(FOAM, p, 0.04, 100), 0.0003, 0.82, extra=0.4)
    _, shell_p, _, _ = gear.select('shell')
    fill_shell(gear, np.broadcast_to(HAT_BLACK, shell_p.shape), 0.0, 0.18)
    paint_helmet_lining(gear, HAT_BAND)
    paint_gloves(wear, BODICE, BODICE_SHADE)
    paint_scrunchie(wear, EMERALD_SHADE, EMERALD)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC4283A), lids=rgb(0x6A3A28), ink=rgb(0x201C18), polish=EMERALD))
    paint_skate(gear, SkatePaint(leather=SKATE_BLACK, crease=SKATE_SHADE, counter=SKATE_BLACK, stay=SKATE_SHADE, thread=rgb(0x4A4650),
                                 badge=METAL, badge_rim=SKATE_BLACK, scuff=rgb(0x3A3640), tongue=SKATE_BLACK, label=METAL,
                                 sole=rgb(0x0E0C10), welt=METAL, heel=rgb(0x0E0C10), lace=rgb(0x2DA86A), lace_shade=rgb(0x1C6E42),
                                 metal=METAL, wheel=SKATE_BLACK, tread=SKATE_SHADE, ring=METAL, hub=METAL,
                                 stopper=SKATE_SHADE, gloss=0.20))
