import numpy as np

from atlas import HELMET, WHITE, Atlas, blend, fractal, rgb, step
from designs import Figure, creases, flat, line, paint_buckle, sequins
from recipes import SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

SILVER, PINK, TANGERINE, SUN, VIOLET = rgb(0xCFD5E4), rgb(0xF0418F), rgb(0xFF7B2E), rgb(0xFFC72E), rgb(0x7A3FD0)
RAINBOW = (SUN, TANGERINE, PINK, VIOLET)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    around = np.where(f.sleeve, f.seam, np.where(f.leg, f.outseam, np.arctan2(f.x, -f.y - 0.02) * 0.14))
    along = np.where(f.sleeve, f.arm, f.z)
    disc, tone = sequins(around, along, 0.0078)
    # Darker than the evening sky behind her, with patches where the discs lie at another angle.
    color = np.broadcast_to(SILVER, p.shape) * (0.50 + 0.40 * tone + 0.22 * (fractal(p, 15, 3, 6) - 0.5))[:, None]
    # Four stripes run over the shoulders, meet in a V on the chest and the back, and fan out down the flares.
    # The one on the back is larger, because the ponytail hangs in front of it.
    chevron = f.z - np.where(f.front, 1.13, 1.112) - 1.05 * f.ax
    stripe = np.where(f.front, 0.0225, 0.032)
    fan = 0.0105 + 0.026 * step(0.50, 0.06, f.z)
    for i, tint in enumerate(RAINBOW):
        shade = tint * (0.78 + 0.36 * tone)[:, None]
        torso = line(chevron - (i - 1.5) * stripe, stripe / 2) * ~f.sleeve * (f.z > 1.03)
        # On the flares each stripe opens like a fan from the knee.
        flare = line(f.outseam - (i - 1.5) * fan * 1.02, fan / 2) * f.leg * step(0.50, 0.46, f.z)
        cuff = line(f.arm - 0.262 - i * 0.0245, 0.0122) * f.sleeve
        color = blend(color, shade, torso + flare + cuff)
    wear.fill(at, color, 0.0009 * disc + creases(p, f, 0.0006), 0.30 + 0.12 * tone, 0.82, extra=0.12)

    at, p, _, c = wear.select('collar')
    u, v, _ = c.T
    border = step(0.0085, 0.0075, v.max() - v)
    color = blend(flat(WHITE, p), PINK, border)
    wear.fill(at, color, 0.0003 * np.sin((u + v) * 3000) + 0.0008 * border, 0.38, extra=0.35)
    at, p, _, c = wear.select('belt')
    wear.fill(at, flat(rgb(0xE7B23A), p, 0.1), 0.0004 * np.abs(np.sin(c[:, 1] * 700)), 0.3, 0.9, extra=0.0)
    paint_buckle(gear)

    # Mirror tiles in rings around the helmet, each tilted a little its own way.
    _, p, _, _ = gear.select('shell')
    q = p - HELMET - [0, 0, 0.012]
    polar = np.arccos(np.clip(q[:, 2] / np.linalg.norm(q, axis=1), -1, 1))
    ring = np.floor(polar / 0.1)
    count = np.maximum(np.round(2 * np.pi * np.sin((ring + 0.5) * 0.1) / 0.105), 5)
    column = (np.arctan2(q[:, 1], q[:, 0]) / (2 * np.pi) + 0.5) * count
    a, b = column % 1 - 0.5, polar / 0.1 % 1 - 0.5
    cell = ring * 53.7 + np.floor(column) * 17.3
    r1, r2, r3 = (np.modf(np.sin(cell * k + k) * 43758.5)[0] % 1 for k in (1.0, 2.3, 3.7))
    grout = np.maximum(np.abs(a), np.abs(b))
    tile = step(0.47, 0.43, grout)
    hue = 0.5 + 0.5 * np.cos(2 * np.pi * (r3[:, None] + np.array([0.0, 0.33, 0.67])))
    color = blend(np.broadcast_to(rgb(0x4A4E60), p.shape), blend(np.broadcast_to(rgb(0xE9EDF6), p.shape), hue, np.full(len(p), 0.16)), tile)
    # A slope across the whole tile is what makes neighbours flash at different moments.
    height = tile * (0.0004 + (a * (r1 - 0.5) + b * (r2 - 0.5)) * 0.0042)
    fill_shell(gear, color, height, 0.09 + 0.4 * (1 - tile), tile)
    paint_helmet_lining(gear, rgb(0x3B3F52))

    paint_gloves(wear, rgb(0xEDEFF5), rgb(0xD9DCE6))
    paint_scrunchie(wear, rgb(0xC22C70), PINK)
    paint_skin(wear, socks=WHITE)
    paint_skate(gear, SkatePaint(leather=rgb(0xE8B94A), crease=rgb(0xA87A22), counter=rgb(0xF2CC66), stay=PINK, thread=rgb(0xFFE7A8), badge=PINK, badge_rim=WHITE, scuff=rgb(0xB88A35),
                                 label=PINK, tongue=WHITE, sole=rgb(0x5A2A6A), welt=WHITE, heel=rgb(0x5A2A6A), lace=WHITE, lace_shade=rgb(0xC9CCD8), wheel=PINK, tread=rgb(0x8A3A60),
                                 stopper=SUN, gloss=0.12, shine=0.75))
