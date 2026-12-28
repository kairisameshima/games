import sys
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import CREAM, WHITE, Atlas, bell, blend, fractal, noise, rgb, step
from designs import Figure
from recipes import SkatePaint, fill_shell, foot_space, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin, paint_straps

COAT, COAT_DEEP = rgb(0x2548B0), rgb(0x142668)
RED, RED_DEEP = rgb(0xDB2A30), rgb(0x9C1A24)
# Rasterised once from Yuji Boku (OFL-1.1): the crest on the back, and three characters for the band along the opening.
MON = np.asarray(Image.open(Path(__file__).parent / 'matsuri_mon.png').convert('L'), dtype=np.float64) / 255
ERI = np.asarray(Image.open(Path(__file__).parent / 'matsuri_eri.png').convert('L'), dtype=np.float64) / 255
# Metres. The hem is that of matsuri_cut.py.
HEM = 0.735
CREST, CREST_Z = 0.138, 1.135
LETTERS = 0.21


def flat(tint: np.ndarray, p: np.ndarray, wear: float = 0.06, grain: float = 50) -> np.ndarray:
    return np.broadcast_to(tint, p.shape) * (1 - wear / 2 + wear * fractal(p, grain, 3))[:, None]


def sample(image: np.ndarray, u: np.ndarray, v: np.ndarray) -> np.ndarray:
    """Bilinear lookup into a mask image; u, v in 0..1, v = 0 at the bottom."""
    h, w = image.shape
    x, y = np.clip(u, 0, 1) * (w - 1), (1 - np.clip(v, 0, 1)) * (h - 1)
    x0, y0 = np.floor(x).astype(int), np.floor(y).astype(int)
    x1, y1 = np.minimum(x0 + 1, w - 1), np.minimum(y0 + 1, h - 1)
    fx, fy = x - x0, y - y0
    return (image[y0, x0] * (1 - fx) * (1 - fy) + image[y0, x1] * fx * (1 - fy)
            + image[y1, x0] * (1 - fx) * fy + image[y1, x1] * fx * fy)


def seigaiha(u: np.ndarray, v: np.ndarray, radius: float) -> tuple[np.ndarray, np.ndarray]:
    """Overlapping wave scales: how far each point is from the centre of the scale that is seen there, as a share of its radius, and how high that centre is."""
    row = np.floor(v / (radius / 2))
    share, base = np.ones_like(u), v.copy()
    # Lower rows lie in front, so they come last.
    for k in (row, row - 1):
        across = (u - (k % 2) * radius + radius) % (2 * radius) - radius
        away = np.hypot(across, v - k * radius / 2) / radius
        share, base = np.where(away < 1, away, share), np.where(away < 1, k * radius / 2, base)
    return share, base


def rings(share: np.ndarray) -> np.ndarray:
    return np.maximum.reduce([step(0.82, 0.86, share), step(0.50, 0.54, share) * step(0.70, 0.66, share), step(0.30, 0.26, share)])


def asanoha(u: np.ndarray, v: np.ndarray, scale: float, width: float = 0.08) -> np.ndarray:
    """1 on the lines of a triangular hemp-leaf lattice, 0 between them."""
    nearest = np.ones_like(u)
    for angle in (0.0, np.pi / 3, 2 * np.pi / 3):
        t = (u * np.cos(angle) + v * np.sin(angle)) / scale
        nearest = np.minimum(nearest, np.abs((t + 0.5) % 1 - 0.5))
    return step(width, width * 0.3, nearest)


def creases(p: np.ndarray, f: Figure, strength: float) -> np.ndarray:
    fold = 1 - np.abs(noise(p * [1, 1, 1.8], 30, 9) * 2 - 1)
    bend = bell(f.arm - 0.14, 0.05) * f.sleeve + (~f.sleeve) * 0.6 * bell(p[:, 2] - 0.86, 0.05)
    return strength * bend * fold ** 3


def paint_coat(wear: Atlas) -> None:
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    x, y, z = p.T
    weave = np.sin(z * 2100) * np.sin((x + y) * 2100)
    color = flat(COAT, p, 0.10, 45) * (1 + 0.05 * weave)[:, None]
    height = creases(p, f, 0.0013) + 0.0004 * (fractal(p, 60, 3, 4) - 0.5) + 0.00006 * weave

    share, base = seigaiha(np.arctan2(x, y + 0.02) * 0.22, z - HEM, 0.052)
    waves = step(0.054, 0.053, base) * (z < 0.96) * ~f.sleeve
    foam = rings(share) * waves
    color = blend(color, COAT_DEEP, 0.75 * waves)
    color = blend(color, WHITE, foam)

    cuff = f.arm[f.sleeve].max() - f.arm
    bands = np.maximum(step(0.010, 0.012, cuff) * step(0.036, 0.034, cuff), step(0.044, 0.046, cuff) * step(0.052, 0.050, cuff)) * f.sleeve
    color = blend(color, WHITE, bands)

    d = np.hypot(x, z - CREST_Z) + np.where(y > 0, 0, 1)
    disc = step(CREST + 0.001, CREST - 0.001, d)
    color = blend(color, WHITE, disc)
    size = CREST * 1.66
    ink = sample(MON, 0.5 - x / size, (z - CREST_Z) / size + 0.5) * disc
    color = blend(color, RED, ink)
    print_on = np.maximum.reduce([foam, bands, disc])
    wear.fill(at, color, height + 0.0002 * print_on, 0.66 - 0.10 * print_on + 0.06 * fractal(p, 70, 2), extra=0.6)


def paint_collar_band(wear: Atlas) -> None:
    """Red, with white characters that read downward on both fronts."""
    at, p, _, c = wear.select('collar')
    along, across, total = c.T
    share = across / across.max()
    left = p[:, 0] > 0
    up = np.where(left, along, total - along)
    color = flat(RED, p, 0.08, 60)
    piping = np.maximum(step(0.16, 0.13, share), step(0.90, 0.93, share))
    u = 0.5 + (np.where(left, share, 1 - share) - 0.52) * 0.84
    letters = sample(ERI, u, (up % LETTERS) / LETTERS) * step(1.215, 1.205, p[:, 2])
    white = np.maximum(piping, letters)
    color = blend(color, WHITE, white)
    wear.fill(at, color, 0.0003 * (fractal(p, 110, 3) - 0.5) + 0.0003 * letters, 0.6, extra=0.5)


def paint_lining(wear: Atlas) -> None:
    at, p, _, _ = wear.select('lining')
    wear.fill(at, flat(RED_DEEP, p, 0.10, 60), 0.0002 * fractal(p, 120, 2), 0.7, extra=0.4)


def paint_top(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    rib = np.abs(np.sin(np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 90))
    wear.fill(at, flat(WHITE, p, 0.05, 90) * (0.9 + 0.1 * rib)[:, None], 0.0003 * rib, 0.6, extra=0.4)


def paint_shorts(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    weave = np.sin(p[:, 2] * 1700) * np.sin((p[:, 0] + p[:, 1]) * 1700)
    color = flat(CREAM, p, 0.07, 60) * (1 + 0.03 * weave)[:, None]
    stripe = step(0.010, 0.009, np.abs(f.outseam))
    color = blend(color, COAT, stripe)
    wear.fill(at, color, creases(p, f, 0.0012) + 0.0004 * (fractal(p, 50, 3) - 0.5), 0.72, extra=0.6)


def paint_rope(wear: Atlas) -> None:
    """One red and one white strand, twisted like the model."""
    at, p, _, c = wear.select('rope')
    along, around, strands = c.T
    twist = np.cos(2 * np.pi * around + np.pi * strands * along)
    fibre = noise(np.stack([along * strands * 9, around * 46, strands], 1), 1.0, 3)
    color = blend(np.broadcast_to(WHITE, p.shape), RED, step(-0.05, 0.05, twist)) * (0.86 + 0.18 * fibre)[:, None]
    groove = np.exp(-(twist / 0.22) ** 2)
    wear.fill(at, color * (1 - 0.42 * groove)[:, None], 0.0005 * fibre - 0.0008 * groove, 0.72, extra=0.6)


def paint_fan(gear: Atlas) -> None:
    at, p, n, _ = gear.select('fan')
    mean_n = n.mean(0)
    mean_n /= np.linalg.norm(mean_n)
    side = np.cross(mean_n, [0, 0, 1.0])
    side /= np.linalg.norm(side)
    up = np.cross(side, mean_n)
    centre = p.mean(0)
    u, v = (p - centre) @ side, (p - centre) @ up
    radius = np.hypot(u, v)
    color = np.broadcast_to(CREAM, p.shape) * (0.96 + 0.08 * fractal(p, 220, 2))[:, None]
    share, base = seigaiha(u, v + 0.09, 0.024)
    band = rings(share) * step(0.050, 0.049, base)
    color = blend(color, COAT, band)
    sun = radius - 0.0185 - 0.009 * u
    color = blend(color, RED, step(0.0012, -0.0012, sun))
    rib = step(0.0016, 0.0009, np.abs(np.sin(np.arctan2(v, u) * 12)) * radius - 0.002) * step(0.052, 0.058, radius)
    color = blend(color, rgb(0xE4DCC0), rib)
    height = 0.0003 * rib
    gear.fill(at, color, height, 0.5)
    at, p, _, _ = gear.select('buckle')
    gear.fill(at, flat(rgb(0x7A5A34), p, 0.08, 90), 0.0003 * fractal(p, 140, 2), 0.55)


def paint_wristband(wear: Atlas) -> None:
    paint_straps(wear, rgb(0xF2EEDF), RED)


def paint_helmet(gear: Atlas) -> None:
    _, p, _, _ = gear.select('shell')
    x, y, z = p.T
    color = np.broadcast_to(CREAM, p.shape) * (0.97 + 0.05 * fractal(p, 18, 2))[:, None]
    rim = 1.41
    fade = step(rim + 0.13, rim + 0.01, z)
    weave = asanoha(x, z - rim, 0.028)
    color = blend(color, RED, weave * fade)
    scratch = step(0.9, 0.97, noise(p * [260, 260, 30], 1.0, 5)) * step(0.55, 0.75, fractal(p, 22, 2, 8))
    color = blend(color, rgb(0xCFCABB), 0.2 * scratch)
    fill_shell(gear, color, 0.0005 * weave * fade - 0.0001 * scratch, 0.22 + 0.3 * scratch + 0.05 * fractal(p, 40, 2))
    paint_helmet_lining(gear, rgb(0x2A2638))


def split_toe(gear: Atlas) -> None:
    """A stitched line down the centre of the toe, like a tabi boot."""
    at, p, n, c = gear.select('leather')
    q = foot_space(p)
    x, y, z = q.T
    flap = c[:, 2] < 0.06
    split = step(0.0030, 0.0010, np.abs(x)) * step(-0.03, -0.09, y) * step(0.0, 0.01, z) * step(0.085, 0.07, z) * ~flap
    color = gear.color[at]
    color = blend(color, rgb(0xD2CFC2), split)
    gear.color[at] = color
    gear.height[at] += 0.0007 * split


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_coat(wear)
    paint_collar_band(wear)
    paint_lining(wear)
    paint_top(wear)
    paint_shorts(wear)
    paint_rope(wear)
    paint_fan(gear)
    paint_wristband(wear)
    paint_helmet(gear)
    paint_scrunchie(wear, RED_DEEP, RED)
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=WHITE, crease=rgb(0xDAD6C8), counter=CREAM * 0.97, stay=RED, thread=rgb(0xB9A88C), badge=RED, badge_rim=COAT_DEEP,
                                 scuff=rgb(0xA8968A), tongue=CREAM, label=RED, sole=COAT_DEEP, welt=CREAM, heel=rgb(0x2A2330), lace=RED, lace_shade=RED_DEEP,
                                 wheel=RED, tread=rgb(0x7E2A2A), stopper=RED_DEEP))
    split_toe(gear)
