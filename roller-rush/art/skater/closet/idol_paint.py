import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain, plain_helmet
from designs import edge, line, sequins, stars_field
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

VIOLET, INDIGO, SKY, ROSE, WHITE = rgb(0x7A5AE8), rgb(0x2E2270), rgb(0x8ADCFF), rgb(0xFF8ADC), rgb(0xF8F6FF)
SILVER = rgb(0xE0E4F0)
SKIRT_HEM = 0.772


def paint(wear: Atlas, gear: Atlas) -> None:
    # Sequins that go from sky blue at the shoulder to violet at the waist.
    at, p, _, _ = wear.select('suit')
    disc, tone = sequins(np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 0.11, p[:, 2], 0.0060)
    color = blend(np.broadcast_to(VIOLET, p.shape), SKY, step(1.02, 1.26, p[:, 2])) * (0.76 + 0.40 * np.clip(tone, 0, 1))[:, None]
    wear.fill(at, color, 0.0006 * disc, 0.24, metal=0.65, extra=0.1)
    at, p, _, _ = wear.select('skirt')
    rise, around = p[:, 2] - SKIRT_HEM, np.arctan2(p[:, 0], p[:, 1] + 0.015) * 0.2
    trim = line(rise - 0.006, 0.0050)
    wear.fill(at, blend(blend(np.broadcast_to(ROSE, p.shape), WHITE, step(0.02, 0.18, rise)), SILVER, trim), 0.0002 * np.sin(around * 600), 0.34, metal=0.8 * trim, extra=0.4)
    # The train: a night sky with silver stars.
    at, p, _, c = wear.select('frill')
    u, v, total = c.T
    rim = np.minimum(np.minimum(u, total - u), v.max() - v)
    stars = edge(stars_field(u, v, 0.046, 0.0095))
    silver = np.maximum(stars, line(rim - 0.006, 0.0030))
    fall = np.clip((0.99 - p[:, 2]) / 0.49, 0, 1)
    fold = fractal(p * [1, 1, 0.2], 50, 3)
    color = blend(np.broadcast_to(INDIGO, p.shape), VIOLET, fall) * (0.84 + 0.26 * fold)[:, None]
    wear.fill(at, blend(color, SILVER, silver), 0.0004 * fold, 0.34, metal=0.7 * silver, extra=0.4, light=0.25 * stars)
    plain(wear, 'collar', SILVER, 0.24, 0.9)
    plain(wear, 'belt', INDIGO, 0.26)
    plain(wear, 'ribbon', INDIGO, 0.40)
    plain(wear, 'tights', WHITE, 0.42)
    plain(wear, 'trousers', INDIGO, 0.50)
    plain(wear, 'strap', INDIGO, 0.80)
    plain(gear, 'clasp', ROSE, 0.14, 0.3)
    plain(gear, 'headset', WHITE, 0.22)
    plain_helmet(gear, VIOLET, SILVER, INDIGO)
    paint_gloves(wear, WHITE, SKY)
    paint_scrunchie(wear, VIOLET, SKY)
    paint_skin(wear, look=MakeUp(lips=rgb(0xD8486C), lids=rgb(0x9A80D8), ink=rgb(0x2A1E48), polish=SKY))
    paint_skate(gear, SkatePaint(leather=WHITE, crease=rgb(0xC8C4DC), counter=VIOLET, stay=VIOLET, thread=SILVER, badge=ROSE, badge_rim=INDIGO, scuff=rgb(0xC8C4DC), tongue=WHITE, label=ROSE, sole=INDIGO,
                                 welt=SKY, heel=VIOLET, lace=ROSE, lace_shade=rgb(0xB04A90), metal=SILVER, wheel=SKY, tread=VIOLET, ring=WHITE, hub=ROSE, stopper=ROSE, gloss=0.16))
