import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet import maid_cut, tide_cut
from closet.bow import knot, loop_outline, puffed
from closet.bunny_cut import stamp_id
from closet.diver_cut import vent_covers
from closet.frills import tier
from closet.goth_cut import strap
from closet.kitsune_cut import helmet_normal
from closet.magic_cut import star
from closet.uniform import bind_edges, covered_briefs, fluff, leg_warmers, skirt_cone, slim_under_sleeves, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.740, 0.50
# Start, height, depth, waves, phase and room for each of the four tiers: every one sits a step further
# out than the one above, for a cascading cake silhouette that still clears her elbows.
LAYERS = ((0.00, 0.30, 0.020, 20, 0.0, 0.000), (0.22, 0.32, 0.024, 18, 1.4, 0.014),
          (0.46, 0.34, 0.028, 16, 2.6, 0.030), (0.68, 0.36, 0.034, 14, 3.8, 0.048))
TURN = np.linspace(0, 2 * np.pi, 220, endpoint=False)
# Degrees around the helmet (0 her left, 90 the back, 180 her right, -90 the front), crown-to-rim share, shape,
# and the place of its colour in the palette of the painter. Two pompoms take the rest of the back.
CLIPS = (
    (90, 0.20, 'star', 0), (90, 0.47, 'heart', 4), (90, 0.76, 'bow', 1), (62, 0.80, 'star', 2), (118, 0.80, 'star', 5), (34, 0.78, 'heart', 3), (146, 0.78, 'heart', 0),
    (8, 0.74, 'bow', 4), (172, 0.74, 'bow', 1), (18, 0.42, 'candy', 1), (162, 0.42, 'candy', 2), (-18, 0.56, 'star', 0), (-162, 0.56, 'star', 3),
    (-42, 0.76, 'candy', 5), (-138, 0.76, 'candy', 4), (-52, 0.42, 'bow', 2), (-128, 0.42, 'bow', 0), (-72, 0.70, 'heart', 1), (-108, 0.70, 'star', 2), (-90, 0.36, 'heart', 4), (-90, 0.08, 'candy', 3),
)
CLIP_INSET = -0.0045
# Azimuths of the two pompoms, clear of the ponytail root and the crown, and their shared height and radius.
POMPOMS = (55.0, 125.0)
POMPOM_T, POMPOM_RADIUS = 0.50, 0.044
# How far a pompom's centre stands proud of the shell, like a bear ear rather than a badge lying flat on it.
POMPOM_STANDOFF = 0.030
LEG_WARMER_TOP, LEG_WARMER_EASE = 0.420, 0.0110


def puff_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A tee cropped above the hip, with the square neckline and puffed sleeves of maid_cut, left plain for
    the painted star and the lilac sleeves. `bind_edges` tapes the neck, both sleeves and the raw hem in one go."""
    top = tailor.fitted('puffTop', 'coat', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(0.962)], 0.0062, opening=maid_cut.dress_opening, reshape=maid_cut.puffed,
                        hips=0.012, slack=0.006, bending=10.0, frames=18)
    return top, bind_edges(top, 0.012)


def shell_tangent(azimuth: np.ndarray, t: np.ndarray, eps: float = 0.02) -> tuple[np.ndarray, np.ndarray]:
    """The local frame on the shell at (azimuth, t): around the helmet, then down it."""
    side = gear.helmet_point(azimuth + eps, t) - gear.helmet_point(azimuth - eps, t)
    ahead = gear.helmet_point(azimuth, np.clip(t + eps, 0, 1)) - gear.helmet_point(azimuth, np.clip(t - eps, 0, 1))
    return side / np.linalg.norm(side), ahead / np.linalg.norm(ahead)


def clip(degrees: float, t: float, shape: str, colour: int) -> bpy.types.Object:
    """One decora clip lying flush on the shell: a star, a heart, a round candy button or a small bow."""
    az = np.array(np.radians(degrees))
    point = gear.helmet_point(az, np.array(t), CLIP_INSET)
    normal = helmet_normal(az, np.array(t))
    if shape == 'star':
        obj = tailor.aim(star(0.0290, 0.0110), point, normal)
    elif shape == 'heart':
        obj = tailor.aim(tailor.heart('clip', 0.0255, 0.0110), point, normal)
    elif shape == 'candy':
        obj = tailor.aim(tailor.boss('clip', 0.0190, 0.0190, 0.0110, steps=24), point, normal)
    else:
        side, ahead = shell_tangent(az, np.array(t))
        loops = [puffed('clipBow', 'clasp', point, side * sign, ahead, 0.031, 0.0185, 0.0085, loop_outline) for sign in (1.0, -1.0)]
        obj = parts.join('clip', [*loops, knot('clasp', point, normal, 0.0078, 0.0110)])
    parts.label(obj, 'clasp')
    return parts.rigid(stamp_id(obj, colour), 'head')


def pompom(degrees: float) -> bpy.types.Object:
    """A fluffy ball standing proud of the shell like a bear ear, not lying flat on it."""
    az = np.array(np.radians(degrees))
    on_shell = gear.helmet_point(az, np.array(POMPOM_T))
    normal = helmet_normal(az, np.array(POMPOM_T))
    centre = on_shell + normal * POMPOM_STANDOFF
    obj = tailor.blob(f'pompom{int(degrees)}', 'fur', [(tuple(centre), (POMPOM_RADIUS,) * 3)], 0.006, 2, 0)
    parts.shell_mesh(obj, np.random.default_rng(int(degrees)).uniform(-0.003, 0.006, len(obj.data.vertices)))
    return parts.rigid(obj, 'head')


def crown() -> list[bpy.types.Object]:
    """The crowded helmet: two pompoms either side of the back, and clips all around the shell, whose vents are closed so that none falls into one."""
    covers = vent_covers()
    for obj in covers:
        parts.label(obj, 'sock')
        parts.rigid(obj, 'head')
    return [*covers, *(pompom(degrees) for degrees in POMPOMS), *(clip(*place) for place in CLIPS)]


def braces(top: bpy.types.Object) -> list[bpy.types.Object]:
    """Two wide straps from the front waist, over each shoulder, down to the opposite hip, crossing on her back."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(top, body)
    lines = []
    for sign in (1.0, -1.0):
        path = [(sign * 0.065, -0.085, 0.995), (sign * 0.085, -0.030, 1.145), (sign * 0.095, 0.045, 1.295),
                (sign * 0.055, 0.130, 1.220), (sign * -0.015, 0.145, 1.090), (sign * -0.065, 0.110, 0.985)]
        obj = strap(tree, path, 0.020)
        parts.label(obj, 'strap')
        lines.append(obj)
    return sewn_to(body, lines, 2)


def twin(obj: bpy.types.Object, name: str) -> bpy.types.Object:
    """A plain mirrored copy with its own name, so it keeps its own place in the atlas instead of sharing the
    original's baked texture the way the engine's own `.mirror` copies for `Clothes.left` do."""
    copy = parts.mirrored(obj, name)
    swap = {'L': 'R', 'R': 'L'}
    rig.assign(copy, [g.name[:-1] + swap[g.name[-1]] if g.name[-1] in swap else g.name for g in obj.vertex_groups], rig.weights(obj))
    return copy


def necklace(top: bpy.types.Object) -> bpy.types.Object:
    """Chunky candy beads lying on her chest, strung from one side of the neck to the other."""
    tree = parts.surface_tree(top, bpy.data.objects['body'])
    line = [(0.054, 0.010, 1.270), (0.060, -0.060, 1.230), (0.040, -0.110, 1.195), (0.0, -0.120, 1.175),
            (-0.040, -0.110, 1.195), (-0.060, -0.060, 1.230), (-0.054, 0.010, 1.270)]
    path, normals = tide_cut.on_skin(tree, parts.spline(line, 42), 0.0060)
    path = parts.clear(path, tree, 0.0060)
    beads = [tailor.aim(tailor.boss('candy', 0.0105, 0.0105, 0.0120, steps=14), point, normal) for point, normal in zip(path, normals)]
    obj = parts.join('necklace', beads)
    parts.label(obj, 'bell')
    return obj


def mismatched_legs() -> list[bpy.types.Object]:
    """Two independent stockings, so each leg paints its own stripes instead of sharing one mirrored texture,
    and one fluffy warmer that `leg_warmers` builds for her left leg only."""
    left_socks = stockings('collar')
    right_socks = [twin(obj, f'{obj.name}R') for obj in left_socks]
    warmer = leg_warmers(LEG_WARMER_TOP, LEG_WARMER_EASE)
    parts.label(warmer, 'sock')
    cuffs = sewn_to(warmer, [fluff('legFur', loop, tailor.UP, 0.0140) for loop in tailor.loops(warmer)])
    return [*left_socks, *right_socks, warmer, *cuffs]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = puff_top()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    tiers = [obj for start, height, depth, waves, shift, room in LAYERS
             for obj in tier(skirt_cone(top, SKIRT_HEM, SKIRT_FLARE, room), np.ones(len(TURN)), TURN, start, height, depth, waves, shift)]
    chain = sewn_to(bpy.data.objects['body'], [necklace(top)], 1)
    clothes = Clothes([top, *edges, skirt, *tiers, *chain, *crown(), *covered_briefs('trousers'), *mismatched_legs(), *braces(top)],
                      [*handwear(guards=False)], bones, swinging=[skirt, *tiers])
    slim_under_sleeves(maid_cut.SLEEVE_SHARE)
    slim_under_skirt(SKIRT_HEM)
    return clothes
