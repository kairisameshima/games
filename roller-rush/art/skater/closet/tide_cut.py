import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
import trims
from outfits import Clothes, sewn_to, without_jacket_and_shorts
from sew import blend, borrow_weights, hold_waist, join_thighs, remove_skin, settle_waist, split_skin

# The sarong sits low on her hips. Angles go around her from her left (0) over the back (90) to the front (270).
SARONG_TOP, SARONG_HEM, KNOT = 0.944, 0.585, -28.0
# Where along the way around her the sarong is how long, as a share of its full length. It opens in front of her left thigh.
SARONG_WAY, SARONG_LENGTHS = [0.0, 0.12, 0.35, 0.62, 0.85, 1.0], [0.40, 0.72, 0.98, 1.00, 0.74, 0.34]
SARONG_TURN = 318.0
FLOWER = -38.0
STRAP, STRAP_LIFT = 0.0036, 0.0032
BRIEF_TOP = 0.940
# How far skin reaches under the legs of the briefs, and under their waist, where both are fixed to the hips. More would show through in a crouch.
LEG_MARGIN, WAIST_MARGIN = 0.022, 0.004

Bones = dict[str, tuple[str, Vector, Vector]]


def top_edges(co: np.ndarray) -> np.ndarray:
    """Two full cups with a dip between them, on a band that is narrow behind."""
    x, y, z = co.T
    front = rig.smoothstep(0.03, -0.035, y)
    upper = (1.182 + 0.060 * np.exp(-((np.abs(x) - 0.061) / 0.034) ** 2)) * front + 1.146 * (1 - front)
    return np.minimum(upper - z, z - 1.104)


def brief_legs(co: np.ndarray) -> np.ndarray:
    side, behind = rig.smoothstep(0.018, 0.125, np.abs(co[:, 0])), rig.smoothstep(-0.02, 0.05, co[:, 1])
    # Her crotch is at 0.846 m. The front has to end below it, or no fabric joins the front to the back.
    low = 0.836 - 0.046 * behind
    # Behind it reaches further out over the seat, which moves the most when she bends.
    high = 0.893 - 0.030 * behind
    return co[:, 2] - (low + (high - low) * side)


def brief_edges(co: np.ndarray) -> np.ndarray:
    return np.minimum(BRIEF_TOP - co[:, 2], brief_legs(co))


def bikini() -> tuple[list[bpy.types.Object], list[bpy.types.Object]]:
    hold_waist(BRIEF_TOP)
    top = tailor.fitted('top', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0036, opening=top_edges, frames=0)
    brief = tailor.fitted('brief', 'suit', (rig.BELLY, rig.THIGH), [], 0.0034, opening=brief_edges, frames=0)
    edges = []
    for cloth in (top, brief):
        for loop in tailor.loops(cloth):
            middle = loop.mean(0)
            axis = tailor.UP if abs(middle[0]) < 0.03 else np.array([np.sign(middle[0]) * 0.75, 0.0, 0.66])
            edges += sewn_to(cloth, [tailor.tape('edge', 'collar', loop, axis, 0.0055, 0.0024, 96)])
    return [top, brief], edges


def remove_skin_under_briefs() -> None:
    # Whole faces would reach over the edge of the cloth and leave gaps there.
    split_skin(BRIEF_TOP - WAIST_MARGIN)
    remove_skin(lambda co: np.minimum(BRIEF_TOP - co[:, 2] - WAIST_MARGIN, brief_legs(co) - LEG_MARGIN))


def on_skin(tree: BVHTree, points: np.ndarray, away: float) -> tuple[np.ndarray, np.ndarray]:
    """The nearest points of the skin, lifted off it, and the way it faces there."""
    hits = [tree.find_nearest(Vector(point)) for point in points]
    normals = np.array([hit[1] for hit in hits])
    return np.array([hit[0] for hit in hits]) + normals * away, normals


def straps() -> list[bpy.types.Object]:
    """From the top of each cup past the side of the neck to the nape, where they are tied."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body)
    out = []
    for sign in (1.0, -1.0):
        guide = parts.spline(np.array([[0.062, -0.12, 1.236], [0.063, -0.11, 1.262], [0.060, -0.07, 1.296], [0.054, -0.02, 1.322], [0.040, 0.030, 1.332], [0.012, 0.060, 1.330]]) * [sign, 1, 1], 72)
        path, normals = on_skin(tree, guide, STRAP_LIFT)
        # Smoothing cuts the corner over the shoulder, so the strap is put back on top of the skin every time.
        for _ in range(8):
            path[1:-1] = path[1:-1] * 0.5 + 0.25 * (path[:-2] + path[2:])
            path = parts.clear(path, tree, STRAP_LIFT)
        strap = parts.tube('strap', 'collar', path, STRAP, 0.0013, normals, 8)
        out.append(strap)
    nape, _ = on_skin(tree, np.array([[0.0, 0.08, 1.330]]), 0.006)
    out.append(tailor.torus('knot', 'collar', nape[0], np.array([1.0, 0, 0]), 0.0048, 0.0042, 0.0, 14, 10))
    for sign in (1.0, -1.0):
        fall = nape[0] + np.array([[0, 0, 0], [sign * 0.010, 0.010, -0.014], [sign * 0.017, 0.014, -0.042], [sign * 0.014, 0.012, -0.072]])
        out.append(parts.tube('end', 'collar', parts.spline(fall, 14), STRAP, 0.0012, np.array([0, 1.0, 0]), 6))
    for obj in out:
        borrow_weights(obj, [body])
    return out


def sarong(under: bpy.types.Object) -> tuple[list[bpy.types.Object], Bones]:
    """A cloth wrapped once around her hips, longest behind her right leg, and knotted at her left hip."""
    cone = tailor.cone_around([under], SARONG_HEM, 0.20)
    levels, heights = np.linspace(0, 1, len(cone.z)), 26
    way = np.linspace(0, 1, 110)
    turn = np.radians(KNOT + SARONG_TURN * way)
    start = (cone.z[0] - SARONG_TOP) / (cone.z[0] - cone.z[-1])
    length = np.interp(way, SARONG_WAY, SARONG_LENGTHS)
    for _ in range(30):
        length[1:-1] = length[1:-1] * 0.5 + 0.25 * (length[:-2] + length[2:])
    share = np.linspace(0, 1, heights)[:, None]
    down = start + (length[None, :] - start) * share
    around = cone.at(turn)
    rows = np.stack([np.stack([np.interp(down[:, j], levels, around[:, j, axis]) for axis in range(3)], 1) for j in range(len(turn))], 1)
    # Folds run out from the knot and get deeper toward the hem.
    fold = np.sin(way * 58 + 2.0 * np.sin(way * 9))[None, :] * share ** 1.3
    rows[..., :2] += (0.0040 + 0.0075 * fold)[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    cloth = parts.grid('sarong', 'skirt', rows)
    bones = tailor.swing(cloth, cone, np.tile(turn, heights), down.ravel())
    edge = np.vstack([rows[1:, 0], rows[-1, 1:-1], rows[::-1, -1][:-1]])
    hem = parts.tube('sarongHem', 'collar', edge, 0.0030, 0.0022, tailor.UP, 8)
    sewn_to(cloth, [hem], 0)
    out = [cloth, hem]

    at = np.radians(KNOT + 4)
    centre = rows[1, 2] + np.array([np.cos(at), np.sin(at), 0]) * 0.010
    face = np.array([np.cos(at), np.sin(at), 0.0])
    side = np.cross(tailor.UP, face)
    knot = [tailor.torus('bow', 'skirt', centre, side, 0.013, 0.011, 0.0, 20, 14)]
    for sign, long in ((1.0, 0.165), (-1.0, 0.125)):
        along = np.linspace(0, 1, 14)
        path = centre + np.outer(sign * 0.045 * np.sin(along * 1.7), side) + np.outer(0.014 + 0.018 * along, face) - np.outer(long * along ** 1.15, tailor.UP)
        half = 0.010 + 0.022 * np.sin(np.pi * (0.12 + 0.80 * along)) ** 0.8
        leaf = np.array([path + np.outer(v * half, side) + np.outer(0.004 * np.cos(v * 4 + along * 5), face) for v in np.linspace(-1, 1, 7)])
        knot.append(parts.grid('tie', 'skirt', leaf))
    for obj in knot:
        parts.rigid(obj, 'hips')
    return [*out, *knot], bones


def waist_chain() -> bpy.types.Object:
    body = bpy.data.objects['body']
    middle = np.array([0, -0.02, 0.992])
    ring = trims.around(parts.surface_tree(body), middle, np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), 76, 0.14)
    out = (ring - middle) * [1, 1, 0]
    out /= np.linalg.norm(out, axis=1, keepdims=True)
    along = np.roll(ring, -1, 0) - np.roll(ring, 1, 0)
    along /= np.linalg.norm(along, axis=1, keepdims=True)
    links = [tailor.chain_link(point + away * 0.0016, way, away if i % 2 else np.cross(way, away), 0.0050, 0.0031, 0.0009) for i, (point, away, way) in enumerate(zip(ring, out, along))]
    chain = parts.join('waistChain', links)
    borrow_weights(chain, [body], 2)
    settle_waist(chain)
    return chain


def brim() -> bpy.types.Object:
    """A wide brim in one closed ring that waves a little, bent up in front so that her eyes stay free."""
    turn = np.linspace(0, 2 * np.pi, 96, endpoint=False)
    front = np.clip(-np.sin(turn), 0, 1)
    foot = np.array([gear.helmet_point(np.array(a), np.array(0.90), -0.002) for a in turn])
    out = np.stack([np.cos(turn), np.sin(turn), np.zeros(len(turn))], 1)
    wide = 0.078 - 0.020 * front
    lift = 0.034 * front ** 1.5 - 0.012 + 0.0075 * np.sin(turn * 5 + 0.6)
    profile = [(0.0, 0.0030), (0.30, 0.0032), (0.62, 0.0028), (0.92, 0.0024), (1.0, 0.0), (0.92, -0.0024), (0.62, -0.0028), (0.30, -0.0030), (0.0, -0.0030)]
    rows = [foot + out * (wide * share)[:, None] + np.outer(lift * share ** 1.6 + thick, tailor.UP) for share, thick in profile]
    return parts.rigid(parts.grid('brim', 'peak', np.array(rows), wrap=True), 'head')


def hat_band() -> bpy.types.Object:
    turn = np.linspace(0, 2 * np.pi, 72, endpoint=False)
    rows = [np.array([gear.helmet_point(np.array(a), np.array(t), inset) for a in turn]) for t, inset in ((0.905, 0.004), (0.900, -0.0040), (0.860, -0.0046), (0.800, -0.0042), (0.790, 0.004))]
    return parts.rigid(parts.grid('hatBand', 'collar', np.array(rows), wrap=True), 'head')


def hibiscus() -> list[bpy.types.Object]:
    """A big flower on the hat above her left eye: five ruffled petals and a long stamen."""
    root = gear.helmet_point(np.array(np.radians(FLOWER)), np.array(0.80), -0.007)
    face = (root - gear.HELMET) * [1, 1, 0.55]
    face /= np.linalg.norm(face)
    side = np.cross(tailor.UP, face)
    side /= np.linalg.norm(side)
    up = np.cross(face, side)
    pieces = []
    reach, across = np.linspace(0, 1, 9), np.linspace(-1, 1, 11)
    for k in range(5):
        angle = np.radians(90 + 72 * k)
        way, wide = np.cos(angle) * side + np.sin(angle) * up, -np.sin(angle) * side + np.cos(angle) * up
        half = 0.0265 * np.sin(np.pi * (0.06 + 0.80 * reach)) ** 0.75
        # Petals overlap like a fan, each with one edge above and one below its neighbours.
        petal = [root + np.outer(np.full(11, 0.004 + 0.041 * r - 0.004 * (r > 0.95)) - 0.0035 * across ** 2 * r, way) + np.outer(across * h, wide)
                 + np.outer(0.0045 * across + 0.012 * r * (1 - 0.55 * r) + 0.0030 * np.sin(across * 9 + k) * r ** 2, face) for r, h in zip(reach, half)]
        pieces.append(parts.grid('petal', 'ribbon', np.array(petal)))
    stem = parts.spline([root, root + face * 0.018 + up * 0.004, root + face * 0.036 + up * 0.013], 10)
    pieces.append(parts.tube('stamen', 'frill', stem, lambda t: 0.0017 + 0.0016 * t, lambda t: 0.0017 + 0.0016 * t, side, 8))
    return [parts.rigid(obj, 'head') for obj in pieces]


def bangles() -> list[bpy.types.Object]:
    bones = rig.joints()
    wrist, elbow = np.array(bones['handL'][1]), np.array(bones['foreL'][1])
    axis = (elbow - wrist) / np.linalg.norm(elbow - wrist)
    out = []
    for i in range(3):
        side = np.array([0, 1.0, 0])
        ring = trims.around(parts.surface_tree(bpy.data.objects['body']), wrist + axis * (0.010 + 0.010 * i), side, np.cross(axis, side), 40, 0.030)
        band = parts.band('bangle', 'clasp', ring, axis, [(-0.0006, -0.0032), (0.0024, -0.0028), (0.0034, 0.0), (0.0024, 0.0028), (-0.0006, 0.0032)])
        blend(band, {'foreTwistL': 0.7, 'handL': 0.3})
        out.append(band)
    return out


def build() -> Clothes:
    without_jacket_and_shorts()
    join_thighs(bpy.data.objects['body'])
    pieces, edges = bikini()
    wrapped, bones = sarong(pieces[1])
    clothes = Clothes([*pieces, *edges, *straps(), *wrapped, waist_chain(), brim(), hat_band(), *hibiscus()], bangles(), bones, swinging=wrapped)
    remove_skin_under_briefs()
    return clothes
