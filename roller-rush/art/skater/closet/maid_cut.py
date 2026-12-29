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
from closet.kitsune_cut import back_bow
from closet.uniform import covered_briefs, skirt_cone, slim_under_sleeves, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import borrow_weights, settle_waist, slim_under_skirt

WAISTBAND = 0.050
SLEEVE_SHARE = 0.50
# How far the apron reaches to each side of the middle, in radians, and down the skirt as a share of its length.
APRON_HALF, APRON_LENGTH = np.radians(52), 0.76
# The outer share of the apron that is gathered into a ruffle.
RUFFLE = 0.16


def dress_opening(co: np.ndarray) -> np.ndarray:
    """Short sleeves and a square neckline that leaves the shoulders covered."""
    ax = np.abs(co[:, 0])
    front = np.where(co[:, 1] < -0.02, np.maximum(1.210 + 0.9 * np.clip(ax - 0.058, 0, 1) - co[:, 2], ax - 0.074), 1.0)
    return np.minimum(front, tailor.short_sleeves(co, SLEEVE_SHARE))


def puffed(co: np.ndarray) -> np.ndarray:
    """Sleeves that swell below the shoulder and are gathered again at the hem."""
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    length = np.linalg.norm(elbow - shoulder)
    axis = (elbow - shoulder) / length
    out = co.copy()
    for sign in (1, -1):
        flip = np.array([sign, 1, 1])
        arm = (tailor.armhole(co) < 0) & (co[:, 0] * sign > 0)
        q = co[arm] * flip
        along = (q - shoulder) @ axis
        swell = np.sin(np.pi * np.clip(along / (length * SLEEVE_SHARE), 0, 1)) ** 0.7
        middle = shoulder + np.outer(along, axis)
        out[arm] = (middle + (q - middle) * (1 + 0.42 * swell)[:, None]) * flip
    return out


def dress_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('dressTop', 'coat', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(0.962)], 0.0062, opening=dress_opening, reshape=puffed,
                        hips=0.012, slack=0.006, bending=10.0, frames=18)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if middle[2] < 1.05:
            continue
        sleeve = abs(middle[0]) > 0.1
        edges.append(tailor.tape('sleeveBand' if sleeve else 'neckEdge', 'collar', loop, tailor.arm_axis(loop) if sleeve else np.array([0, -0.35, 0.94]), 0.018 if sleeve else 0.010))
    return top, edges


def apron(cone: tailor.Cone) -> bpy.types.Object:
    """A panel with rounded corners and a ruffle, just outside of the pleats. It hangs on the bones of the skirt."""
    across, down = np.linspace(-1, 1, 65), np.linspace(0, 1, 22)
    turn = -np.pi / 2 + across * APRON_HALF
    ring = cone.at(turn)
    heights = np.linspace(0, 1, len(cone.z))
    rows, shares = [], []
    for v in down:
        share = v * APRON_LENGTH * (1 - 0.20 * np.abs(across) ** 4)
        row = np.stack([[np.interp(share[i], heights, ring[:, i, axis]) for axis in range(3)] for i in range(len(across))])
        rim = np.maximum(np.abs(across), v)
        gather = rig.smoothstep(1 - RUFFLE, 1.0, rim) * rig.smoothstep(0.05, 0.25, np.full(len(across), v))
        # The pleats stand out further toward the hem, and the apron has to clear their folds.
        lift = 0.0035 + 0.0080 * rig.smoothstep(0.0, 0.05, share) + 0.0080 * share + gather * (0.004 + 0.0045 * np.cos(across * 74))
        row[:, :2] += np.stack([np.cos(turn), np.sin(turn)], 1) * lift[:, None]
        rows.append(row)
        shares.append(share)
    obj = parts.grid('apron', 'frill', np.array(rows), flip=True)
    tailor.swing(obj, cone, np.tile(turn, len(down)), np.concatenate(shares))
    return obj


def shoulder_ruffle(*worn: bpy.types.Object) -> bpy.types.Object:
    """The left strap of the apron: a gathered strip from the waistband over the shoulder and down the back, lying on what she wears there, or on her body."""
    tree = parts.surface_tree(*worn)
    guide = parts.spline([(0.050, -0.16, 1.030), (0.060, -0.17, 1.120), (0.076, -0.13, 1.215), (0.086, -0.05, 1.300), (0.088, 0.01, 1.320), (0.080, 0.08, 1.270), (0.062, 0.12, 1.150), (0.046, 0.12, 1.030)], 84)
    seam, out = [], []
    for point in guide:
        hit, normal, _, _ = tree.find_nearest(Vector(point))
        seam.append(np.array(hit))
        out.append(np.array(normal))
    seam, out = np.array(seam), np.array(out)
    for _ in range(4):
        seam[1:-1] = seam[1:-1] * 0.5 + 0.25 * (seam[2:] + seam[:-2])
        out[1:-1] = out[1:-1] * 0.5 + 0.25 * (out[2:] + out[:-2])
    out /= np.linalg.norm(out, axis=1, keepdims=True)
    ahead = np.gradient(seam, axis=0)
    ahead /= np.linalg.norm(ahead, axis=1, keepdims=True)
    side = np.cross(ahead, out)
    side *= np.sign(side[:, :1])
    share = np.linspace(0, 1, len(seam))
    width = 0.006 + 0.032 * np.sin(np.pi * share) ** 0.8
    rows = []
    for v in np.linspace(-0.25, 1, 9):
        open_edge = max(v, 0.0)
        row = seam + side * (width * v)[:, None] + out * (0.0035 + open_edge * (0.007 + 0.005 * np.cos(share * 118)))[:, None]
        rows.append(parts.clear(row, tree, 0.003))
    strip = parts.grid('shoulderRuffle', 'frill', np.array(rows), flip=True)
    borrow_weights(strip, list(worn), 2)
    return strip


def headpiece() -> list[bpy.types.Object]:
    """A frilled band that stands up on the helmet from ear to ear, with a black ribbon at its foot."""
    left = [gear.helmet_point(np.array(0.0), np.array(t)) for t in np.linspace(0.62, 0.0, 14)]
    path = parts.spline([*left, *(p * [-1, 1, 1] for p in left[-2::-1])], 110)
    out = path - gear.HELMET
    out /= np.linalg.norm(out, axis=1, keepdims=True)
    share = np.linspace(0, 1, len(path))
    height = 0.046 * np.sin(np.pi * share) ** 0.45
    rows = []
    for v in np.linspace(0, 1, 8):
        wave = np.stack([np.zeros(len(path)), -0.010 - 0.016 * v + 0.0075 * v * np.cos(share * 128), np.zeros(len(path))], 1)
        rows.append(path + out * (height * v - 0.002)[:, None] + wave)
    ribbon = parts.tube('headRibbon', 'ribbon', path + [0, -0.004, 0], 0.0085, 0.0034, out, 12, power=0.6)
    return [parts.rigid(parts.grid('headFrill', 'frill', np.array(rows)), 'head'), parts.rigid(ribbon, 'head')]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = dress_top()
    skirt, bones = tailor.skirt(top)
    panel = apron(skirt_cone(top))
    ruffle = shoulder_ruffle(top)
    sash = tailor.belt(top, width=WAISTBAND, ease=0.0045)
    sewn_to(top, [sash], 3)
    for obj in (sash, top):
        settle_waist(obj)
    sewn_to(top, edges)
    bow, bow_bones = back_bow(sash)
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([top, *edges, skirt, panel, sash, *bow, *covered_briefs('tights'), *necklace, *headpiece()],
                      [ruffle, *stockings('collar'), *handwear(guards=False)], {**bones, **bow_bones}, swinging=[skirt, panel, *bow])
    slim_under_sleeves(SLEEVE_SHARE)
    slim_under_skirt(tailor.SKIRT_HEM)
    return clothes
