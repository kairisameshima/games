import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import GOLD, WHITE, Atlas, blend, fractal, rgb, step
from designs import edge, flat
from recipes import MakeUp, SkatePaint, fill_shell, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

CORAL, CORAL_DEEP, CREAM = rgb(0xFF4A3D), rgb(0xB01F2C), rgb(0xFFF4E2)
SUNSET = [rgb(0xFFC23A), rgb(0xFF7A2E), rgb(0xEE2F62), rgb(0x8E1C8A), rgb(0x4A1A78)]
STRAW, STRAW_DEEP = rgb(0xE8C272), rgb(0x9A6A2A)
PETAL, PETAL_HEART, POLLEN = rgb(0xFF2F6E), rgb(0x8E0B3C), rgb(0xFFD23C)
# From the upper edge of the sarong to its lowest corner.
SARONG_HIGH, SARONG_LOW = 0.944, 0.585


def hibiscus(u: np.ndarray, v: np.ndarray, size: float, turn: float) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Metres inside a flower with five round petals, 1 on the lines between them, and 1 in its heart."""
    reach, angle = np.hypot(u, v), np.arctan2(v, u) - turn
    petal = np.abs(np.cos(2.5 * angle))
    field = size * (0.58 + 0.42 * petal ** 0.45) - reach
    veins = step(0.24, 0.10, petal) * step(size * 0.18, size * 0.35, reach)
    return field, veins, step(size * 0.24, size * 0.15, reach)


def print_flowers(p: np.ndarray, axis_y: float, radius: float, low: float, high: float, count: int, size: float) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Flowers scattered evenly around her, on the angle around the body and the height."""
    theta = np.arctan2(p[:, 0], -(p[:, 1] - axis_y))
    best, veins, heart = np.full(len(p), -1.0), np.zeros(len(p)), np.zeros(len(p))
    for i in range(count):
        around, height = (i * 2.39996 + 0.5) % (2 * np.pi) - np.pi, low + (high - low) * ((i * 0.6180 + 0.35) % 1)
        u = ((theta - around + np.pi) % (2 * np.pi) - np.pi) * radius
        field, lines, middle = hibiscus(u, p[:, 2] - height, size * (0.82 + 0.36 * (i * 0.37 % 1)), i * 1.3)
        nearer = field > best
        best, veins, heart = np.where(nearer, field, best), np.where(nearer, lines, veins), np.where(nearer, middle, heart)
    return best, veins, heart


def paint_bikini(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    top = p[:, 2] > 1.02
    color = flat(CORAL, p, 0.05, 60)
    height = np.zeros(len(p))
    for part, axis_y, radius, low, high, count, size in ((top, -0.015, 0.105, 1.108, 1.235, 11, 0.030), (~top, -0.010, 0.125, 0.815, 0.925, 11, 0.027)):
        field, veins, heart = print_flowers(p, axis_y, radius, low, high, count, size)
        bloom = edge(field) * part
        color = blend(color, WHITE, bloom)
        color = blend(color, CORAL, 0.45 * veins * bloom)
        color = blend(color, POLLEN, heart * bloom)
        height += 0.0002 * bloom
    wear.fill(at, color, height, 0.48, extra=0.35)


def paint_sarong(wear: Atlas) -> None:
    """A sunset from gold to violet, with flowers a little lighter than the cloth."""
    at, p, _, _ = wear.select('skirt')
    fall = np.clip((SARONG_HIGH - p[:, 2]) / (SARONG_HIGH - SARONG_LOW) + 0.05 * (fractal(p, 7, 2) - 0.5), 0, 0.999) * (len(SUNSET) - 1)
    index = fall.astype(int)
    table = np.array(SUNSET)
    share = (fall - index)[:, None]
    color = table[index] * (1 - share) + table[np.minimum(index + 1, len(SUNSET) - 1)] * share
    field, veins, heart = print_flowers(p, -0.015, 0.165, 0.62, 0.90, 17, 0.040)
    bloom = edge(field)
    color = blend(color, CREAM, 0.55 * bloom * (1 - 0.6 * veins))
    color = blend(color, POLLEN, 0.8 * heart * bloom)
    weave = np.sin(p[:, 2] * 2100) * np.sin((p[:, 0] + p[:, 1]) * 2100)
    wear.fill(at, color * (1 + 0.03 * weave)[:, None], 0.00006 * weave, 0.62, extra=0.75)


def paint_trims(wear: Atlas, gear: Atlas) -> None:
    at, p, _, _ = wear.select('collar')
    hat = p[:, 2] > 1.40
    color = np.where(hat[:, None], flat(CORAL, p, 0.08, 90), flat(CREAM, p, 0.05, 90))
    wear.fill(at, color, 0.0002 * fractal(p, 200, 2), 0.50, extra=0.4)
    at, p, _, c = wear.select('ribbon')
    heart = p[np.argsort(p[:, 1])][: max(len(p) // 50, 1)].mean(0)
    reach = np.linalg.norm(p - heart, axis=1)
    reach = np.clip((reach - reach.min()) / np.ptp(reach), 0, 1)
    veins = 0.5 + 0.5 * np.sin(c[:, 0] * 1900)
    color = blend(np.broadcast_to(PETAL, p.shape), PETAL_HEART, step(0.34, 0.08, reach))
    color = blend(color, blend(PETAL[None], WHITE, np.array([0.45]))[0], step(0.72, 1.0, reach))
    wear.fill(at, color * (0.94 + 0.08 * veins)[:, None], 0.0002 * veins, 0.46, extra=0.8)
    at, p, _, _ = wear.select('frill')
    wear.fill(at, flat(POLLEN, p, 0.15, 400), 0.0006 * fractal(p, 700, 2), 0.6)
    for name in ('chain', 'clasp'):
        at, p, _, _ = gear.select(name)
        gear.fill(at, flat(GOLD, p, 0.08, 170), 0.0, 0.20, metal=1.0)


def straw(around: np.ndarray, down: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Plaited straw in rows: how deep each point lies between the strands, and how light its strand is."""
    row = np.floor(down / 0.0062)
    strand = around / 0.0075 + 0.5 * (row % 2) + 0.5 * (down / 0.0062 - row)
    groove = np.maximum(np.abs(down / 0.0062 % 1 - 0.5), np.abs(strand % 1 - 0.5))
    tone = np.sin(np.floor(strand) * 12.9898 + row * 78.233) * 43758.5453
    return step(0.28, 0.46, groove), tone - np.floor(tone)


def paint_hat(gear: Atlas) -> None:
    for name in ('shell', 'peak'):
        at, p, _, _ = gear.select(name)
        around = np.arctan2(p[:, 0], -(p[:, 1] - 0.02))
        reach = np.hypot(p[:, 0], p[:, 1] - 0.02)
        down = -p[:, 2] if name == 'shell' else reach
        groove, tone = straw(around * (0.125 if name == 'shell' else 0.170), down)
        color = blend(np.broadcast_to(STRAW, p.shape) * (0.86 + 0.26 * tone)[:, None], STRAW_DEEP, 0.75 * groove)
        if name == 'shell':
            fill_shell(gear, color, -0.0010 * groove, 0.72)
        else:
            gear.fill(at, color, -0.0010 * groove, 0.78, extra=0.5)
    paint_helmet_lining(gear, rgb(0x5A4326))


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_bikini(wear)
    paint_sarong(wear)
    paint_trims(wear, gear)
    paint_hat(gear)
    paint_scrunchie(wear, CORAL_DEEP, CORAL)
    paint_skin(wear, look=MakeUp(lips=rgb(0xE2453E), lids=rgb(0xC46A3A), ink=rgb(0x3A1C14), polish=CORAL))
    paint_skate(gear, SkatePaint(leather=WHITE, crease=rgb(0xE7E2D4), counter=CREAM, stay=CORAL, thread=rgb(0xC9A878), badge=PETAL, badge_rim=WHITE, scuff=rgb(0xB8A89C), tongue=CREAM, label=CORAL,
                                 sole=rgb(0xF0E8D8), welt=CREAM, heel=CORAL_DEEP, lace=CORAL, lace_shade=CORAL_DEEP, wheel=rgb(0x8FF0E6), tread=rgb(0x3FAFA6), ring=GOLD, hub=WHITE,
                                 stopper=CORAL, gloss=0.35, shine=0.1))
