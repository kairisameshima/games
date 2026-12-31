from collections.abc import Callable

import numpy as np

from atlas import HELMET, Atlas, blend, fractal, rgb, step, stitches
from designs import edge, flat, line, rim_line, sequins
from outfits.shared.uniform_paint import filigree, plain
from recipes import MakeUp, SkatePaint, fill_shell, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin


Mark = Callable[[np.ndarray, np.ndarray], np.ndarray]


def finish(wear: Atlas, gear: Atlas, leather: np.ndarray, ink: np.ndarray, trim: np.ndarray,
           jewel: np.ndarray, metal: np.ndarray, *, gloss: float = 0.11, shine: float = 0.07, lit: bool = False) -> None:
    paint_skin(wear, look=MakeUp(rgb(0xB42450), ink * 0.66 + jewel * 0.34, ink * 0.43, jewel))
    paint_scrunchie(wear, ink, jewel)
    plain(wear, 'strap', ink, 0.73)
    plain(wear, 'trousers', ink, 0.55)
    plain(gear, 'clasp', metal, 0.20, 0.83, 0.0)
    paint_skate(gear, SkatePaint(leather=leather, crease=leather * 0.66, counter=ink, stay=trim, thread=metal,
                                badge=jewel, badge_rim=ink, scuff=leather * 0.8, tongue=leather, label=jewel,
                                sole=ink, welt=jewel, heel=trim, lace=metal, lace_shade=trim * 0.59,
                                metal=metal, wheel=jewel, tread=jewel * 0.55, ring=trim, hub=metal, stopper=jewel,
                                gloss=gloss, shine=shine), lit_welt=lit)


def insignia(gear: Atlas, shell: np.ndarray, stripe: np.ndarray, paint: np.ndarray, foil: np.ndarray, mark: Mark) -> None:
    _, p, _, _ = gear.select('shell')
    x, y, z = (p - HELMET).T
    rim = p[:, 2] - rim_line(p)
    # Opposite emblems wrap the crown independently so they read upright from both ends.
    badge = mark(np.where(y < 0, x, -x) / 0.050, (z - 0.023) / 0.050)
    rail = 0.021 + 0.030 * np.abs(np.sin(np.arctan2(x, y))) ** 4
    piping = line(rim - rail - 0.011, 0.0016) + line(rim - 0.004, 0.0015)
    color = blend(flat(shell, p, 0.035, 100), stripe, edge(rail - rim))
    color = blend(color, foil, piping)
    color = blend(color, paint, badge)
    fill_shell(gear, color, 0.00045 * (piping + badge), 0.22, 0.13 + 0.48 * piping)
    paint_helmet_lining(gear, stripe)


def zip_teeth(wear: Atlas, tape: np.ndarray, metal: np.ndarray) -> None:
    at, p, _, _ = wear.select('zip')
    x, _, z = p.T
    tooth = step(0.0049, 0.0037, np.abs(x)) * step(0.0026, 0.0011, np.abs((z + np.sign(x) * 0.0015) % 0.006 - 0.003))
    wear.fill(at, blend(flat(tape, p), metal, tooth), 0.0009 * tooth, 0.35, 0.86 * tooth)


def lace(wear: Atlas, ground: np.ndarray, vine: np.ndarray, thread: np.ndarray) -> None:
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    angle = np.arctan2(x, -y - 0.015)
    stem = (22 * angle + 7 * np.sin(z * 48)) / 2
    a = (stem / np.pi % 1 - 0.5) * 2
    b = (z / 0.042 % 1 - 0.5) * 2
    petals = line(np.hypot(a, b) - 0.52 - 0.17 * np.cos(5 * np.arctan2(b, a)), 0.105, 0.05)
    scallop = line(z - 1.119 - 0.008 * np.sin(22 * angle), 0.0021)
    loops = 0.56 * filigree(p) + petals
    color = blend(flat(ground, p), vine, loops)
    color = blend(color, thread, scallop + 0.6 * stitches(z - 1.110, angle * 0.1))
    wear.fill(at, color, 0.0007 * loops + 0.0005 * scallop, 0.49 - 0.12 * petals, 0.08, 0.73)


def crystal_mesh(wear: Atlas, shade: np.ndarray, light: np.ndarray, foil: np.ndarray) -> None:
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    u = np.arctan2(x, -y - 0.018) * 0.12
    disc, value = sequins(u, z + 0.16 * np.abs(x), 0.008)
    gem = step(0.11, 0.31, disc)
    color = blend(shade, light, disc * 0.65 + value * 0.54)
    color = blend(color, foil, step(0.73, 0.91, value) * gem)
    wear.fill(at, color, 0.0012 * disc, 0.31 - 0.18 * gem, 0.36 + 0.45 * gem, 0.06, light=0.12 * gem * value ** 6)


def satin(wear: Atlas, coat: str, dark: np.ndarray, light: np.ndarray, braid: np.ndarray) -> None:
    at, p, _, c = wear.select(coat)
    u, v, width = c.T
    # Catch light on the bias, inside a pair of contrasting bound edges.
    wave = np.sin(22 * np.pi * u / width + 11 * v) * np.cos(8 * v)
    fold = 0.27 + 0.18 * wave + 0.36 * step(0.6, 1.0, wave)
    hem = np.minimum(v, v.max() - v)
    border = line(hem - 0.007, 0.0016) + stitches(hem - 0.013, u)
    color = blend(blend(dark, light, fold), braid, border)
    wear.fill(at, color, 0.00042 * border + 0.00006 * fractal(p, 210, 2), 0.28, 0.18 + 0.27 * border, 0.42)
