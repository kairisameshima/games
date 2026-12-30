"""Cold Feet After Dark: the bridal corset remade for the club. The sweetheart
bodice and choker stay from Cold Feet, but the gown is cut to a short sheer
overskirt, with a pearl hip chain, twin black garters and a short mourning
veil pinned by a spray of roses instead of the full wreath and train."""
import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import parts
import rig
import trims
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.arms import long_gloves
from outfits.shared.bodice import bodice, close_waist
from outfits.shared.frills import helmet_rose, rose
from outfits.shared.uniform import covered_briefs, smooth_skirt, stockings

SKIRT_HEM, SKIRT_FLARE = 0.756, 0.318
# Short, so it falls no further than the shoulder blades.
VEIL_LENGTH = 0.22
# The game's hanging cloth solver uses five links per lane, even for a short veil.
VEIL_LINKS, VEIL_CHAINS = 5, {'L': 0.76, 'M': 0.0, 'R': -0.76}
# Angle around the helmet, depth from the crown and radius of each flower.
ROSES = ((-21, 0.73, 0.044), (-47, 0.69, 0.028), (3, 0.78, 0.024))


def veil() -> tuple[bpy.types.Object, tailor.Bones]:
    """A short comb veil gathered at the back of the helmet, falling only to the shoulder blades."""
    columns, rows = 37, 11
    across, down = np.linspace(-1, 1, columns), np.linspace(0, 1, rows)
    turn = np.radians(90 - across * 50)
    top = gear.helmet_point(turn, np.full(columns, 0.70), -0.004)
    out = np.stack([np.cos(turn), np.sin(turn), np.zeros(columns)], 1)
    points = []
    for v in down:
        away = 0.144 * np.sin(np.pi / 2 * min(v * 3.2, 1)) + 0.028 * v
        fold = (0.003 + 0.012 * v) * np.cos(across * np.pi * 6)
        spread = np.stack([across * 0.060 * v ** 0.8, np.zeros(columns), np.zeros(columns)], 1)
        fall = VEIL_LENGTH * v * (1 - 0.18 * np.abs(across) ** 2.5)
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
    share = np.exp(-((u[:, None] - np.array(list(VEIL_CHAINS.values()))) / 0.5) ** 2)
    share /= share.sum(1, keepdims=True)
    along = np.clip(v * VEIL_LINKS - 0.5, 0, VEIL_LINKS - 1)
    table = np.concatenate([share[:, [c]] * np.clip(1 - np.abs(along[:, None] - np.arange(VEIL_LINKS)), 0, 1) for c in range(len(VEIL_CHAINS))], 1)
    sewn = rig.smoothstep(0.14, 0.0, v)[:, None]
    rig.assign(cloth, [*names, 'head'], np.concatenate([table * (1 - sewn), sewn], 1))
    tailor.mark_loose(cloth, 1.2 * rig.smoothstep(0.0, 0.9, v))
    # The lace border is solid, the net between is sheer.
    inside = (v > 0.04) & (v < 0.95) & (np.abs(u) < 0.95)
    cloth.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', inside.astype(np.float32))
    return cloth, bones


def garters() -> list[bpy.types.Object]:
    """A black ribbon garter with a small bow above each stocking."""
    body = bpy.data.objects['body']
    middle = np.array([0.085, -0.012, 0.672])
    band = tailor.wrap('garter', 'sock', body, middle, tailor.UP,
                        [(0.0004, -0.012), (0.0050, -0.009), (0.0030, -0.004), (0.0056, 0.0), (0.0030, 0.004), (0.0050, 0.009), (0.0004, 0.012)], 64, 0.080, 0.14)
    front = rig.positions(band.data)
    point = front[np.argmin(front[:, 1])]
    wings = [tailor.aim(tailor.boss('garterBow', 0.011, 0.007, 0.004, 0.7), point + [sign * 0.011, -0.002, 0.001], np.array([sign * 0.25, -1.0, 0])) for sign in (1, -1)]
    for obj in wings:
        parts.label(obj, 'sock')
    return sewn_to(body, [band, *wings])


def pearl(centre: np.ndarray, radius: float) -> bpy.types.Object:
    """A small round pearl bead."""
    profile = [(radius * np.cos(t), radius * np.sin(t)) for t in np.linspace(-1.35, 1.35, 6)]
    return gear.revolve('pearl', 'clasp', profile, tuple(centre), 'Z', 9)


def pearl_strand(points: np.ndarray, radius: float) -> bpy.types.Object:
    return parts.join('pearls', [pearl(point, radius) for point in points])


def body_chain(sash: bpy.types.Object) -> list[bpy.types.Object]:
    """Scalloped pearl chain stitched into the sash, resting just outside the silk."""
    centre = np.array([0, -0.02, tailor.WAIST])
    ring = trims.around(parts.surface_tree(sash), centre, np.array([1., 0, 0]), np.array([0, 1., 0]), 64, 0.13)
    ring = centre + 1.07 * (ring - centre)
    ring[:, 2] -= 0.008 * np.cos(np.linspace(0, 8 * np.pi, len(ring), endpoint=False))
    return sewn_to(sash, [pearl_strand(ring, 0.0045)])


def overskirt(top: bpy.types.Object) -> tuple[bpy.types.Object, tailor.Bones]:
    """Scallop the opaque lace binding, leaving a sheer panel between it and the yoke."""
    net, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE, 0.005)
    co = rig.positions(net.data)
    turn = np.arctan2(co[:, 1] + 0.022, co[:, 0])
    down = (tailor.WAIST - co[:, 2]) / (tailor.WAIST - SKIRT_HEM)
    co[:, 2] += rig.smoothstep(0.46, 1.0, down) * (0.019 * np.abs(np.sin(10 * turn)) ** 3 - 0.009 * np.sin(turn))
    rig.place(net.data, co)
    sheer = (down > 0.18) & (down < 0.83)
    net.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', sheer.astype(np.float32))
    return net, bones


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice(0.009)
    sash = tailor.belt(top, width=0.032, ease=0.0032)
    close_waist(top, [sash], edges)
    skirt, bones = overskirt(top)
    cloth, veil_bones = veil()
    band, pendant = tailor.choker()
    bpy.data.objects.remove(pendant)
    parts.label(band, 'collar')
    hang = rig.positions(band.data)
    drop = hang[hang[:, 1].argmin()]
    pendant_pearls = pearl_strand(np.array([drop + [0, -0.003, -0.007 * (i + 1)] for i in range(3)]), 0.0034)
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant_pearls)]
    comb = [helmet_rose(*spec) for spec in ROSES]
    point, normal = tailor.front_of(sash, 0.065, tailor.WAIST)
    corsage = rose(point + 0.008 * normal, normal, 0.034)
    sewn_to(sash, [corsage])
    gloves, glove_bands = long_gloves()
    sewn_to(gloves, glove_bands)
    return Clothes(
        [top, *edges, sash, skirt, cloth, *necklace, *comb, corsage, *body_chain(sash), *covered_briefs('trousers')],
        [*garters(), *stockings('collar'), gloves, *glove_bands, *handwear(guards=False)],
        {**bones, **veil_bones},
        swinging=[skirt, cloth],
    )
