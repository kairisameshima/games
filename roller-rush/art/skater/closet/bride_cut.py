import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet import devil_cut
from closet.frills import helmet_rose, tier
from closet.kitsune_cut import back_bow
from closet.uniform import covered_briefs, right_only, skirt_cone, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist

SKIRT_HEM, SKIRT_FLARE = 0.748, 0.46
# Short layers of tulle that hold the skirt up.
TULLE = ((0.42, 0.42), (0.70, 0.38))
VEIL_LINKS, VEIL_CHAINS = 5, {'L': 0.86, 'M': 0.0, 'R': -0.86}
VEIL_LENGTH = 0.80
# Where around the helmet the roses of the wreath sit, from her left over the front to her right, and how large they are.
WREATH = ((14, 0.026), (-14, 0.031), (-42, 0.036), (-72, 0.030), (-104, 0.029), (-136, 0.034), (-166, 0.028), (166, 0.025))


def veil() -> tuple[bpy.types.Object, tailor.Bones]:
    """Gathered at the back of the helmet, and falling wider and wider behind her. The game moves it like the cape."""
    columns, rows = 61, 27
    across, down = np.linspace(-1, 1, columns), np.linspace(0, 1, rows)
    turn = np.radians(90 - across * 54)
    top = gear.helmet_point(turn, np.full(columns, 0.66), -0.005)
    out = np.stack([np.cos(turn), np.sin(turn), np.zeros(columns)], 1)
    points = []
    for v in down:
        # Clear of the ponytail at first, and then almost straight down.
        away = 0.150 * np.sin(np.pi / 2 * min(v * 2.6, 1)) + 0.040 * v
        fold = (0.004 + 0.020 * v) * np.cos(across * np.pi * 7)
        spread = np.stack([across * 0.090 * v ** 0.8, np.zeros(columns), np.zeros(columns)], 1)
        # Rounded at the hem, longest in the middle.
        fall = VEIL_LENGTH * v * (1 - 0.16 * np.abs(across) ** 2.5)
        points.append(top + out * (away + fold)[:, None] + spread - np.outer(fall, tailor.UP))
    points = np.array(points)
    cloth = parts.grid('veil', 'cape', points, flip=True)
    bones, names = {}, []
    for lane, u in VEIL_CHAINS.items():
        column = round((u + 1) / 2 * (columns - 1))
        nodes = [points[round(v * (rows - 1)), column] for v in np.linspace(0, 1, VEIL_LINKS + 1)]
        for i in range(VEIL_LINKS):
            bones[f'veil{lane}{i + 1}'] = ('head' if i == 0 else f'veil{lane}{i}', Vector(nodes[i]), Vector(nodes[i + 1]))
            names.append(f'veil{lane}{i + 1}')
    u, v = np.tile(across, rows), np.repeat(down, columns)
    share = np.exp(-((u[:, None] - np.array(list(VEIL_CHAINS.values()))) / 0.42) ** 2)
    share /= share.sum(1, keepdims=True)
    along = np.clip(v * VEIL_LINKS - 0.5, 0, VEIL_LINKS - 1)
    table = np.concatenate([share[:, [c]] * np.clip(1 - np.abs(along[:, None] - np.arange(VEIL_LINKS)), 0, 1) for c in range(len(VEIL_CHAINS))], 1)
    sewn = rig.smoothstep(0.10, 0.0, v)[:, None]
    rig.assign(cloth, [*names, 'head'], np.concatenate([table * (1 - sewn), sewn], 1))
    tailor.mark_loose(cloth, 1.5 * rig.smoothstep(0.0, 0.9, v))
    # Its border is lace, and that is solid.
    inside = (v > 0.03) & (v < 0.94) & (np.abs(u) < 0.94)
    cloth.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', inside.astype(np.float32))
    return cloth, bones


def garter() -> list[bpy.types.Object]:
    """A blue band with a small bow around her right thigh, above the stocking."""
    body = bpy.data.objects['body']
    middle = np.array([0.085, -0.012, 0.672])
    band = tailor.wrap('garter', 'sock', body, middle, tailor.UP, [(0.0004, -0.012), (0.0050, -0.009), (0.0030, -0.004), (0.0056, 0.0), (0.0030, 0.004), (0.0050, 0.009), (0.0004, 0.012)], 64, 0.080, 0.14)
    front = rig.positions(band.data)
    point = front[np.argmin(front[:, 1])]
    wings = [tailor.aim(tailor.boss('garterBow', 0.013, 0.008, 0.005, 0.7), point + [sign * 0.013, -0.002, 0.001], np.array([sign * 0.25, -1.0, 0])) for sign in (1, -1)]
    for obj in wings:
        parts.label(obj, 'sock')
    return right_only(sewn_to(body, [band, *wings], 2))


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('dressTop', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [tailor.above(0.962)], 0.0054, opening=devil_cut.sweetheart, hips=0.010, slack=0.004, bending=11.0, frames=16)
    edges = [tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]), 0.012, 0.0036, 96) for loop in tailor.loops(top) if loop[:, 2].mean() > 1.05]
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    cone, turn = skirt_cone(top, SKIRT_HEM, SKIRT_FLARE), np.linspace(0, 2 * np.pi, 240, endpoint=False)
    tulle = [obj for i, (start, height) in enumerate(TULLE) for obj in tier(cone, np.ones(len(turn)), turn, start, height, 0.028 + 0.010 * i, 24, i * 2.0)]
    sash = tailor.belt(top, width=0.040, ease=0.0045)
    sewn_to(top, [sash], 3)
    for obj in (sash, top):
        settle_waist(obj)
    sewn_to(top, edges)
    bow, bow_bones = back_bow(sash)
    cloth, veil_bones = veil()
    gloves, bands = devil_cut.long_gloves()
    sewn_to(gloves, bands)
    band, pendant = tailor.choker()
    parts.label(band, 'collar')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    roses = [helmet_rose(degrees, 0.80, size) for degrees, size in WREATH]
    return Clothes([top, *edges, skirt, *tulle, sash, *bow, cloth, *necklace, *roses, *garter(), *covered_briefs('trousers')],
                   [*stockings('collar'), gloves, *bands, *handwear(guards=False)], {**bones, **bow_bones, **veil_bones}, swinging=[skirt, *tulle, *bow, cloth])
