import numpy as np

from atlas import SKIN, Atlas, blend, heart, rgb, step
from designs import edge, flat, line
from outfits.shared.cards_paint import card_face
from outfits.shared.jackpot_paint import club
from outfits.shared.uniform_paint import filigree, fur, plain
from outfits.shared.velvet_paint import finish, insignia


BLACK, RED, IVORY, GOLD, VELVET = map(rgb, [0x1C1329, 0xF12E4A, 0xFFF7E5, 0xF7C44E, 0x3B1839])


def harlequin(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    arc = 1.131 + 3.3 * (np.abs(x) - 0.059) ** 2
    above = step(-0.003, 0.003, z - arc) * step(0.012, -0.024, y)
    pips = np.maximum(heart((x + 0.056) / 0.057, (z - 1.197) / 0.057) * 0.057, club(x - 0.056, z - 1.197, 0.057))
    black_side = step(0.001, -0.001, x)
    faces = blend(IVORY, BLACK, black_side)
    faces = blend(faces, blend(BLACK, RED, black_side), edge(pips, 0.001))
    satin = blend(flat(BLACK, p), SKIN, 0.26 + 0.082 * np.sin(830 * x) * np.sin(780 * z))
    lace = line(z - arc, 0.002) * (y < 0)
    color = blend(satin, faces, above)
    wear.fill(at, blend(color, GOLD, lace), 0.0006 * (above * edge(pips) + lace), 0.40, 0.47 * lace, extra=0.4)


def lace_tops(wear: Atlas) -> None:
    at, p, _, _ = wear.select('tights')
    x, y, z = p.T
    turn = np.arctan2(np.abs(x) - 0.080, -y - 0.012)
    u = np.mod(5 * turn / np.pi, 1) - 0.5
    edge_line = 0.578 - 0.014 * np.cos(10 * turn)
    v = (z - 0.599) / 0.058
    curl = filigree(p)
    hearts = edge(heart(u * 2.9, v * 2.9), 0.04)
    band = step(-0.002, 0.002, z - edge_line)
    hem = line(z - edge_line, 0.0026)
    ruby = blend(RED, VELVET, 0.40 + 0.42 * curl)
    lace = blend(SKIN, ruby, 0.16 + band * (0.41 * curl + 0.46 * hearts + 0.30) + hem)
    stripe = line(z - 0.557, 0.011)
    wear.fill(at, blend(lace, ruby, stripe), 0.00078 * (band * curl + hem), 0.58, extra=0.52)
    plain(wear, 'rib', RED * 0.49 + VELVET * 0.51, 0.48)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, BLACK, VELVET, IVORY, RED, GOLD)
    insignia(gear, BLACK, RED, IVORY, GOLD, lambda x, y: edge(club(x, y, 1.16), 0.02))
    harlequin(wear)
    lace_tops(wear)
    plain(wear, 'ribbon', RED, 0.29, 0.15)
    plain(wear, 'rope', BLACK, 0.26)
    plain(wear, 'belt', BLACK, 0.26)
    plain(wear, 'frill', BLACK, 0.65, extra=0.66)
    plain(wear, 'lining', BLACK, 0.58, extra=0.37)
    at, p, _, _ = wear.select('fur')
    fur(wear, RED, at, p)
    at, _, _, c = wear.select('collar')
    color, relief = card_face(c[:, 0], c[:, 1], np.rint(c[:, 2]))
    wear.fill(at, color, relief, 0.43)
    at, p, _, c = wear.select('skirt')
    u, v, _ = c.T
    folds = 0.5 + 0.5 * np.cos(153 * u + 1.8 * np.sin(16 * v + 17 * u))
    wear.fill(at, flat(BLACK, p) * (0.54 + 0.58 * folds)[:, None], 0.0017 * folds, 0.66, extra=0.54)
