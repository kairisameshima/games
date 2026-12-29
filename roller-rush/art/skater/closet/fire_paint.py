import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, bell, blend, fractal, rgb, step
from closet.uniform_paint import plain
from designs import Figure, creases, edge, flat
from recipes import MakeUp, SkatePaint, fill_shell, paint_helmet_lining, paint_skate, paint_skin

# Matches fire_cut.py; duplicated so this plain-Python file needs no bpy.
KNEE, WAIST_TOP = 0.48, 1.055

TAN = rgb(0xC99A4E)
SHELL = rgb(0xD81E2C)
BLACK = rgb(0x1B1C20)
NEON, SILVER = rgb(0xE8F52A), rgb(0xDDE2E8)
PATCH = rgb(0x17151A)
GOLD = rgb(0xE8B83E)
STEEL = rgb(0xC7CBD2)
AXE_RED = rgb(0xC21E24)
WOOD, WOOD_DEEP = rgb(0xB8863E), rgb(0x7C5A28)
SKATE_INK, LACE_RED = rgb(0x18171C), rgb(0xB81C22)
GLOVE_BASE, GLOVE_INSIDE = rgb(0x1C1A20), rgb(0x26222A)
SOOT = rgb(0x221D1A)


def reflective(z: np.ndarray, centre: float, half: float, stripe_half: float) -> tuple[np.ndarray, np.ndarray]:
    return edge(half - np.abs(z - centre)), edge(stripe_half - np.abs(z - centre))


def paint_trousers(wear: Atlas) -> None:
    """Tan turnout cloth with two 5 cm reflective bands a leg, black knee patches, and a narrower band at the waist."""
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    ax, z = np.abs(p[:, 0]), p[:, 2]
    color = flat(TAN, p, 0.05, 45)
    height = creases(p, f, 0.0009)

    patch = edge(0.034 - np.abs(z - KNEE))
    color = blend(color, PATCH, patch)
    height = height - 0.0004 * patch

    for centre, band_half, stripe_half in ((KNEE + 0.125, 0.0250, 0.0062), (KNEE - 0.120, 0.0250, 0.0062), (WAIST_TOP - 0.018, 0.0115, 0.0040)):
        band, stripe = reflective(z, centre, band_half, stripe_half)
        color = blend(color, NEON, band)
        color = blend(color, SILVER, stripe)
        height = height + 0.0006 * band

    wear.fill(at, color, height, 0.58, extra=0.45)


def paint_top(wear: Atlas) -> None:
    """A plain close-fitting black tee, cropped above the waistband."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color = flat(BLACK, p, 0.05, 55)
    wear.fill(at, color, creases(p, f, 0.0007), 0.42, extra=0.35)
    plain(wear, 'collar', BLACK, 0.40)


def paint_ribbon(wear: Atlas) -> None:
    """The reflective band around each sleeve: neon yellow with a silver stripe down the middle."""
    at, p, _, c = wear.select('ribbon')
    _, v, total = c.T
    stripe = edge(0.0035 - np.abs(v - total / 2))
    color = blend(np.broadcast_to(NEON, p.shape), SILVER, stripe)
    wear.fill(at, color, 0.0004 * np.sin(c[:, 0] * 500), 0.30, extra=0.55)


def paint_braces(wear: Atlas, gear: Atlas) -> None:
    """Wide red braces with a woven look, and a steel buckle and clips."""
    at, p, _, c = wear.select('belt')
    _, v, total = c.T
    web = 0.75 + 0.25 * np.abs(np.sin(np.pi * v / 0.004))
    color = np.broadcast_to(SHELL, p.shape) * web[:, None]
    wear.fill(at, color, 0.0003 * np.sin(v * 600), 0.42, extra=0.35)
    plain(gear, 'clasp', STEEL, 0.16, 1.0)


def paint_helmet(gear: Atlas) -> None:
    """Red leather lacquer over the whole shell, including its ribbed crown and the long brim."""
    _, p, _, _ = gear.select('shell')
    fill_shell(gear, flat(SHELL, p, 0.04, 30), 0.0, 0.26)
    at, p, _, _ = gear.select('peak')
    gear.fill(at, flat(SHELL, p, 0.04, 40), 0.0003 * fractal(p, 90, 2), 0.30)
    paint_helmet_lining(gear, rgb(0x18151A))


def flame_mark(u: np.ndarray, v: np.ndarray) -> np.ndarray:
    """A single plain flame, rounded at the foot and pointed at the top."""
    body = 0.5 - np.hypot(u, v - 0.4) / 0.42
    tip = 0.3 - np.hypot(u * 1.4, v - 0.78) / 0.30
    return np.maximum(body, tip)


def paint_badge(gear: Atlas) -> None:
    """The gold shield badge on the front of the shell, with a plain flame."""
    at, p, _, c = gear.select('crest')
    u, v = (c[:, 0] - 0.5) * 2, c[:, 1]
    gold = flat(GOLD, p, 0.04, 60)
    flame = flame_mark(u * 0.9, (1 - v) * 1.4 - 0.22)
    color = blend(gold, rgb(0xFFF4C2), edge(flame))
    color = blend(color, GOLD * 0.45, edge(-flame) * edge(0.045 - np.abs(flame)))
    gear.fill(at, color, 0.0012 * edge(flame) - 0.0006 * edge(-flame) * edge(0.045 - np.abs(flame)), 0.22, 0.65)


def paint_brass(gear: Atlas) -> None:
    plain(gear, 'brass', GOLD, 0.18, 0.85)


def paint_axe(gear: Atlas) -> None:
    """A small axe with a red head and a wooden handle, on her right hip."""
    at, p, _, _ = gear.select('horn')
    gear.fill(at, flat(AXE_RED, p, 0.04, 50), 0.0003 * fractal(p, 120, 2), 0.30, 0.20)
    at, p, _, _ = gear.select('sheath')
    grain = fractal(p * [1, 1, 20], 40, 3)
    gear.fill(at, blend(np.broadcast_to(WOOD_DEEP, p.shape), WOOD, grain), 0.0004 * grain, 0.55)


def paint_gloves_fire(wear: Atlas) -> None:
    """Black gloves with a yellow band at the cuff."""
    at, p, n, _ = wear.select('glove')
    palm = step(0.1, 0.5, -n[:, 0])
    color = blend(np.broadcast_to(GLOVE_BASE, p.shape), GLOVE_INSIDE, palm) * (0.9 + 0.18 * fractal(p, 150, 3))[:, None]
    top = p[:, 2].max()
    band, stripe = reflective(p[:, 2], top - 0.014, 0.0090, 0.0032)
    color = blend(color, NEON, band)
    color = blend(color, SILVER, stripe)
    wear.fill(at, color, -0.0003 * palm, 0.55, extra=0.4)


def paint_skates(gear: Atlas) -> None:
    paint_skate(gear, SkatePaint(leather=SKATE_INK, crease=rgb(0x2C292F), counter=NEON, stay=rgb(0x2C292F), thread=rgb(0x3A363D),
                                 badge=LACE_RED, badge_rim=STEEL, scuff=rgb(0x403C42), tongue=SKATE_INK, label=STEEL, sole=rgb(0x100F12),
                                 welt=rgb(0x2C292F), heel=rgb(0x100F12), lace=LACE_RED, lace_shade=rgb(0x7A1016), metal=STEEL,
                                 wheel=LACE_RED, tread=rgb(0x3A1316), ring=STEEL, hub=STEEL, stopper=rgb(0x1A1820), gloss=0.12))


def soot_field(p: np.ndarray) -> np.ndarray:
    """A small uneven smudge on one cheek."""
    face = p[:, 2] > 1.36
    smear = bell(np.linalg.norm((p - [0.052, -0.095, 1.455]) * [1, 1, 1.3], axis=1), 0.016) * face
    return smear * (0.6 + 0.4 * fractal(p, 240, 3, 7))


def paint_face(wear: Atlas) -> None:
    look = MakeUp(lips=rgb(0xC8273A), lids=rgb(0x8A6456), ink=rgb(0x17120F), polish=rgb(0xC8273A))
    paint_skin(wear, look=look)
    at, p, _, _ = wear.select('skin')
    smudge = soot_field(p)
    color = blend(wear.color[at], SOOT, 0.75 * smudge)
    wear.fill(at, color, wear.height[at] + 0.0004 * smudge, wear.rough[at], wear.metal[at], wear.extra[at], wear.light[at])


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_ribbon(wear)
    paint_trousers(wear)
    paint_braces(wear, gear)
    paint_helmet(gear)
    paint_brass(gear)
    paint_badge(gear)
    paint_axe(gear)
    paint_gloves_fire(wear)
    paint_skates(gear)
    paint_face(wear)
