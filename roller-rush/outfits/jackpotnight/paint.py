import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, edge, flat, line
from outfits.shared.cards_paint import card_face
from outfits.shared.jackpot_motif import BOW_TAG, CARD_TAG, PITCH, PLEATS, SIZE
from outfits.shared.jackpot_paint import GOLD, GOLD_BRIGHT, INK, suit_at, suit_strip
from outfits.shared.mainstage_paint import fishnet_paint
from outfits.shared.uniform_paint import plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_skate, paint_skin, paint_straps

SATIN = rgb(0x151017)
RED = rgb(0x6E1024)
RED_DEEP = rgb(0x3A0A14)
SKIN = rgb(0xCB9270)
PLEAT_FACE = 0.56


def paint(wear: Atlas, gear: Atlas) -> None:
    # The halter: near-black satin, gold at every edge.
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    color = flat(SATIN, p, 0.08, 120)
    wear.fill(at, color, creases(p, f, 0.5) * 0.0006, 0.16, extra=0.75)

    # Collar bucket: gold piping, the small red bow tie, and the house card hanging from the sash.
    at, p, n, c = wear.select('collar')
    is_card = c[:, 2] == CARD_TAG
    card_color, card_height = card_face(c[:, 0], c[:, 1], np.zeros(len(p)))
    color = blend(np.broadcast_to(GOLD, p.shape), RED, c[:, 2] == BOW_TAG)
    color = np.where(is_card[:, None], card_color, color)
    height = np.where(is_card, card_height, 0.0)
    wear.fill(at, color, height, 0.22, extra=0.6)

    # Belt bucket: the wide ruby sash low at the waist, and the fine gold chains crossing her back.
    at, p, n, _ = wear.select('belt')
    f = Figure(p, n)
    high = p[:, 2] > 1.085
    icon = suit_strip(np.arctan2(p[:, 0], -p[:, 1] - 0.015) * 0.11, p[:, 2] - 1.004, PITCH * 1.65, SIZE * 2.4, 0.5)
    color = np.where(high[:, None], np.broadcast_to(GOLD, p.shape), blend(np.broadcast_to(RED, p.shape), GOLD_BRIGHT, edge(icon, 0.0012)))
    wear.fill(at, color, creases(p, f, 0.4) * 0.0005, np.where(high, 0.16, 0.26), np.where(high, 1.0, 0.0), extra=0.6)

    # Skirt: knife pleats, black outside and ruby inside, each inner face stamped with a suit near the hem.
    at, p, n, c = wear.select('skirt')
    f = Figure(p, n)
    u, v, around = c.T
    turn = u / np.maximum(around, 1e-6) * PLEATS
    index = np.floor(turn)
    pleat_u = (turn % 1 - 0.5) * (around / PLEATS)
    face = (turn % 1 < PLEAT_FACE).astype(float)
    low = v.max() - v
    icon = suit_at(index, pleat_u, low - 0.040, SIZE * 2.0)
    inside = blend(np.broadcast_to(RED, p.shape), GOLD, 0.85 * edge(icon, 0.0012))
    inside = blend(inside, GOLD_BRIGHT, line(icon, 0.0006))
    color = blend(inside, np.broadcast_to(INK, p.shape), face)
    hem = edge(0.0065 - low)
    color = blend(color, GOLD, hem)
    wear.fill(at, color, creases(p, f, 0.4) * 0.0006 + 0.0004 * edge(icon, 0.0012), 0.26, extra=0.6)

    # The hidden panel under the skirt.
    at, p, _, _ = wear.select('trousers')
    wear.fill(at, flat(INK, p, 0.04, 60), 0.0, 0.5, extra=0.3)

    # Fishnet legs.
    fishnet_paint(wear, SKIN, INK)

    paint_knee_sleeves(wear, INK, GOLD)
    paint_caps(gear, cap=INK, plate=INK, emblem=GOLD)
    paint_straps(wear, INK, GOLD)
    plain_helmet(gear, INK, INK, INK)
    paint_gloves(wear, INK, RED_DEEP)
    paint_skin(wear, look=MakeUp(lips=rgb(0xA3294A), lids=rgb(0x5C2A38), ink=INK, polish=rgb(0x7A1428)))
    paint_skate(gear, SkatePaint(leather=INK, crease=rgb(0x2A2430), counter=INK, stay=GOLD, thread=GOLD, badge=GOLD, badge_rim=INK,
                                 scuff=rgb(0x3A3440), label=GOLD, tongue=INK, sole=INK, welt=GOLD, heel=INK, lace=GOLD, lace_shade=RED_DEEP,
                                 wheel=rgb(0xD3223C), tread=rgb(0x6E1024), ring=GOLD, hub=GOLD, stopper=INK, gloss=0.4))
