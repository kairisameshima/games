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
import trims
from closet.bow import knot, loop_outline, puffed, ribbon_outline
from closet.frills import helmet_rose, tier
from closet.kitsune_cut import back_bow
from closet.maid_cut import apron
from closet.uniform import STOCKING_TOP, covered_briefs, curled_brim, feather, skirt_cone, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import blend, settle_waist, slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.735, 0.52
# The bell of her sleeves: where on the forearm it begins, how far past the wrist it reaches, and its radius at the edge.
BELL_FROM, BELL_TO, BELL_RADIUS = 0.30, 1.10, 0.074
# The wooden mug at her right hip: its top, its height, and how far behind her it hangs.
MUG_TOP, MUG_HEIGHT = 0.965, 0.140
MUG_Y = 0.058
MUG_BASE_R, MUG_RIM_R = 0.027, 0.031


def dress_opening(co: np.ndarray) -> np.ndarray:
    """A square neckline over the chest, a waist seam above the hips, and sleeves the full length of the arm."""
    ax = np.abs(co[:, 0])
    front = np.where(co[:, 1] < -0.02, np.maximum(1.232 + 0.9 * np.clip(ax - 0.052, 0, 1) - co[:, 2], ax - 0.068), 1.0)
    waist = np.where(ax < 0.15, co[:, 2] - 0.965, 1.0)
    return np.minimum(np.minimum(front, waist), tailor.sleeve_end(co, 0.97))


def sleeve_shape(co: np.ndarray) -> np.ndarray:
    """A small puff where the sleeve meets the shoulder. Below it the sleeve lies close."""
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    length = np.linalg.norm(elbow - shoulder)
    axis = (elbow - shoulder) / length
    out = co.copy()
    for sign in (1, -1):
        flip = np.array([sign, 1, 1])
        arm = (tailor.armhole(co) < 0) & (co[:, 0] * sign > 0) & (co[:, 2] >= elbow[2])
        q = co[arm] * flip
        along = (q - shoulder) @ axis
        middle = shoulder + np.outer(along, axis)
        out[arm] = (middle + (q - middle) * (1 + 0.30 * np.sin(np.pi * np.clip(along / (length * 0.62), 0, 1)) ** 0.8)[:, None]) * flip
    return out


def sleeve_bell(top: bpy.types.Object) -> list[bpy.types.Object]:
    """The wide end of the left sleeve, open around her wrist, with the woven ribbon along its edge."""
    elbow, wrist = np.array(rig.joints()['foreL'][1]), np.array(rig.joints()['handL'][1])
    axis = (wrist - elbow) / np.linalg.norm(wrist - elbow)
    side = np.cross(axis, [0, 1.0, 0])
    side /= np.linalg.norm(side)
    ahead = np.cross(side, axis)
    turn, share = np.linspace(0, 2 * np.pi, 56, endpoint=False), np.linspace(0, 1, 16)
    sleeve = parts.surface_tree(top)
    start = trims.around(sleeve, elbow + (wrist - elbow) * BELL_FROM, side, ahead, len(turn), 0.045)
    close = np.linalg.norm(start - (elbow + (wrist - elbow) * BELL_FROM), axis=1) + 0.0015
    rows = []
    for v in share:
        reach = close + (BELL_RADIUS - close) * v ** 1.6 + 0.0055 * v * np.cos(7 * turn)
        rows.append(elbow + (wrist - elbow) * (BELL_FROM + (BELL_TO - BELL_FROM) * v) + np.outer(np.cos(turn) * reach, side) + np.outer(np.sin(turn) * reach, ahead))
    bell = parts.grid('sleeveBell', 'suit', np.array(rows), wrap=True)
    parts.face_outward(bell)
    edge = tailor.tape('bellRibbon', 'ribbon', rows[-1], -axis, 0.024, 0.0030, 96)
    for obj in (bell, edge):
        blend(obj, {'foreTwistL': 0.75, 'foreL': 0.25})
    return [bell, edge]


def dress_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('dressTop', 'suit', (*tailor.TORSO, *tailor.ARMS), [], 0.0062, opening=dress_opening, reshape=sleeve_shape,
                        hips=0.011, slack=0.012, bending=9.0, frames=18)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if abs(middle[0]) > 0.15:
            continue
        if middle[2] > 1.05:
            edges.append(tailor.tape('neckEdge', 'collar', loop, np.array([0, -0.35, 0.94]), 0.010))
        # the waist seam is left raw; the sash and the apron cover it
    return top, edges


def bodice_bow(top: bpy.types.Object) -> list[bpy.types.Object]:
    """A small bow where the front lacing begins, just below the neckline."""
    point, out = tailor.front_of(top, 0.0, 1.195)
    loops = [puffed('bodiceBowLoop', 'strap', point + out * 0.003, np.array([sign, -0.1, 0.25]), out, 0.020, 0.011, 0.0042, loop_outline) for sign in (1.0, -1.0)]
    return sewn_to(top, [*loops, knot('strap', point + out * 0.004, out, 0.0058, 0.0068)], 0)


def stocking_bow(sock: bpy.types.Object) -> list[bpy.types.Object]:
    """A small bow on the outside of the left stocking, just below its band."""
    tree = parts.surface_tree(sock)
    hit, normal, _, _ = tree.ray_cast(Vector((0.02, -0.01, STOCKING_TOP - 0.012)), Vector((1.0, 0, 0)))
    point, out = np.array(hit), np.array(normal)
    loops = [puffed('stockingBowLoop', 'strap', point + out * 0.0020, np.array([0, sign, 0.1]), out, 0.052, 0.024, 0.0080, ribbon_outline) for sign in (1.0, -1.0)]
    return sewn_to(sock, [*loops, knot('strap', point + out * 0.0028, out, 0.0115, 0.0120)], 1)


def ear_bow() -> list[bpy.types.Object]:
    """A small bow beside the left ear, mirrored to the right."""
    root = gear.helmet_point(np.array(np.radians(10)), np.array(0.90), -0.004)
    face = root - gear.HELMET
    loops = [puffed('earBowLoop', 'strap', root, np.array([sign, 0.2, -0.05]), face, 0.026, 0.012, 0.0045, loop_outline) for sign in (1.0, -1.0)]
    return [parts.rigid(obj, 'head') for obj in (*loops, knot('strap', root + face * 0.002, face, 0.0062, 0.0070))]


def alpine_hat() -> list[bpy.types.Object]:
    """A felt hat that narrows toward a creased top, with a cord around it and a short brim."""
    turn = np.linspace(0, 2 * np.pi, 72, endpoint=False)
    rows = [np.array([gear.helmet_point(np.array(a), np.array(t), -0.005) for a in turn]) for t in (0.92, 0.80, 0.68)]
    foot = rows[-1]
    middle = foot.mean(0)
    for size, rise in ((0.95, 0.034), (0.86, 0.070), (0.76, 0.102), (0.66, 0.122), (0.50, 0.128), (0.22, 0.116)):
        ring = middle + (foot - middle) * [size * (1 - 0.18 * rise / 0.128), size, 0]
        # Higher in front than behind, with a crease along the middle line.
        dent = np.exp(-(ring[:, 0] / 0.020) ** 2) * (0.020 if size < 0.70 else 0.0)
        ring[:, 2] = middle[2] + rise - 0.014 * np.sin(turn) - dent
        rows.append(ring)
    crown = parts.grid('hat', 'coat', np.array(rows), wrap=True, close_ends=True)
    cord = parts.grid('hatBand', 'belt', np.array([middle + (rows[2] - middle) * [s, s, 1] + [0, 0, z] for s, z in ((0.98, -0.004), (1.035, 0.000), (1.045, 0.014), (1.02, 0.028), (0.93, 0.030))]), wrap=True)
    return [parts.rigid(obj, 'head') for obj in (crown, cord)] + [curled_brim(0.040, 0.012)]


def hat_feather() -> bpy.types.Object:
    """A tall feather standing up from the hatband, back and to her left, so it reads from behind."""
    root = gear.helmet_point(np.array(np.radians(48)), np.array(0.52), -0.006)
    out = (root - gear.HELMET) * np.array([1.0, 1.0, 0.3])
    return parts.rigid(feather(root, np.array([0.18, 0.45, 1.0]), out, 0.185, 0.044, bend=0.04), 'head')


def beer_mug(skirt: bpy.types.Object) -> list[bpy.types.Object]:
    """A small wooden mug with two metal hoops and foam, hanging by a strap from the belt at her right hip, clear of the skirt, behind her arm."""
    bottom_z = MUG_TOP - MUG_HEIGHT
    tree = parts.surface_tree(skirt)
    hit, _, _, _ = tree.ray_cast(Vector((-0.4, MUG_Y, bottom_z + 0.010)), Vector((1.0, 0, 0)))
    mug_x = hit.x - 0.016 if hit else -0.22
    body = gear.revolve('mugBody', 'sheath', [
        (0.0, 0.0), (MUG_BASE_R, 0.004), (MUG_BASE_R * 1.03, 0.014), (MUG_BASE_R * 0.96, MUG_HEIGHT * 0.52),
        (MUG_RIM_R, MUG_HEIGHT * 0.90), (MUG_RIM_R * 1.04, MUG_HEIGHT * 0.95), (MUG_RIM_R * 0.98, MUG_HEIGHT * 0.975),
    ], (mug_x, MUG_Y, bottom_z), 'Z', 22)
    hoops = [gear.revolve('mugHoop', 'clasp', [(r * 0.98, -0.0028), (r * 1.08, 0.0), (r * 0.98, 0.0028)], (mug_x, MUG_Y, bottom_z + h), 'Z', 22)
             for h, r in ((MUG_HEIGHT * 0.16, MUG_BASE_R * 1.05), (MUG_HEIGHT * 0.68, MUG_RIM_R * 1.01))]
    handle_outer = mug_x - MUG_RIM_R - 0.026
    handle = parts.tube('mugHandle', 'clasp', parts.spline([
        (mug_x - MUG_RIM_R * 0.9, MUG_Y, bottom_z + MUG_HEIGHT * 0.80),
        (handle_outer, MUG_Y, bottom_z + MUG_HEIGHT * 0.56),
        (mug_x - MUG_RIM_R * 0.9, MUG_Y, bottom_z + MUG_HEIGHT * 0.30),
    ], 18), 0.0048, 0.0048, np.array([0, 1.0, 0]), 10)
    foam = gear.revolve('mugFoam', 'horn', [(0.0, 0.0), (MUG_RIM_R * 1.06, 0.003), (MUG_RIM_R * 0.92, 0.015), (MUG_RIM_R * 0.55, 0.022), (0.0, 0.025)],
                        (mug_x, MUG_Y, MUG_TOP), 'Z', 18)
    strap = parts.tube('mugStrap', 'clasp', np.array([
        (mug_x - MUG_RIM_R * 0.4, MUG_Y - 0.004, tailor.WAIST - 0.006), (mug_x - MUG_RIM_R * 0.9, MUG_Y, MUG_TOP + 0.018),
    ]), 0.0040, 0.0040, np.array([0, 1.0, 0]), 8)
    return [parts.rigid(obj, 'hips') for obj in (body, *hoops, handle, foam, strap)]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = dress_top()
    cone = skirt_cone(top, SKIRT_HEM, SKIRT_FLARE)
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    turn = np.linspace(0, 2 * np.pi, 240, endpoint=False)
    petticoat = tier(skirt_cone(top, SKIRT_HEM - 0.022, SKIRT_FLARE - 0.10), np.ones(len(turn)), turn, 0.86, 0.22, 0.016, 28, 0.0)
    panel = apron(cone)
    sash = tailor.belt(top, width=0.046, ease=0.0040)
    sewn_to(top, [sash], 3)
    settle_waist(sash)
    settle_waist(top)
    sewn_to(top, edges)
    bow, bow_bones = back_bow(sash)
    legs = stockings('collar')
    clothes = Clothes(
        [top, *edges, skirt, *petticoat, panel, sash, *bow, *bodice_bow(top), *covered_briefs('trousers'),
         *alpine_hat(), hat_feather(), helmet_rose(40, 0.60, 0.055), *beer_mug(skirt)],
        [*sleeve_bell(top), *legs, *stocking_bow(legs[0]), *ear_bow(), *handwear(guards=False)],
        {**bones, **bow_bones}, swinging=[skirt, *petticoat, panel, *bow], sealed=(rig.UPPER_ARM, rig.FOREARM))
    slim_under_skirt(SKIRT_HEM)
    return clothes
