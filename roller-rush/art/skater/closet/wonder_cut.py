import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
import trims
from closet import devil_cut
from closet.bodice import ankle_sock
from closet.bow import knot, loop_outline, puffed as bow_puff, ribbon_outline
from closet.bunny_cut import playing_card
from closet.frills import on_cone
from closet.goth_cut import strap
from closet.kitsune_cut import back_bow
from closet.maid_cut import shoulder_ruffle
from closet.uniform import high_cut_suit, skirt_cone, slim_under_sleeves
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import borrow_weights

WAISTBAND = 0.044
# Share of the upper arm the puff sleeve reaches down to, from the shoulder.
PUFF_SHARE = 0.46
PUFF_TOP_MARGIN = 0.012

# The apron hangs from the waist to about mid-thigh, narrow and gathered at its rim.
APRON_HEM_Z, APRON_FLARE = 0.800, 0.22
APRON_HALF, APRON_LENGTH, APRON_POINT, APRON_GATHER = np.radians(24), 0.82, 0.30, 0.22

# Mid-thigh lace band, built for her left leg; the build pipeline mirrors it to the right.
THIGH_X, THIGH_BAND_Z, THIGH_BAND_WIDTH = 0.078, 0.660, 0.034
STRAP_FRONT, STRAP_BACK = (-0.100, 0.935), (0.080, 0.900)

# Tag stored in the card's own coat corner data so the painter draws a Q of hearts.
CARD_TAG = 2.0
CARD_SCALE = 1.75


def balloon(co: np.ndarray) -> np.ndarray:
    """A round puff between the two gathered ends of the sleeve."""
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    top, bottom = PUFF_TOP_MARGIN / -axis[2], PUFF_SHARE * np.linalg.norm(elbow - shoulder)
    out = co.copy()
    for sign in (1, -1):
        flip = np.array([sign, 1, 1])
        arm = co[:, 0] * sign > 0
        q = co[arm] * flip
        along = (q - shoulder) @ axis
        swell = np.sin(np.pi * np.clip((along - top) / (bottom - top), 0, 1)) ** 0.6
        middle = shoulder + np.outer(along, axis)
        out[arm] = (middle + (q - middle) * (1 + 0.62 * swell)[:, None]) * flip
    return out


def puff_sleeve() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """Off-the-shoulder puff on the upper arm, clear of the strapless neckline."""
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    top_z = shoulder[2] - PUFF_TOP_MARGIN
    bottom_z = shoulder[2] - PUFF_SHARE * (shoulder[2] - elbow[2])
    sleeve = tailor.fitted('puffSleeve', 'suit', (rig.UPPER_ARM,), [tailor.below(top_z), tailor.above(bottom_z)], 0.0042,
                          reshape=balloon, slack=0.030, bending=9.0, frames=10)
    edges = sewn_to(sleeve, [tailor.tape('puffHem', 'collar', loop, tailor.arm_axis(loop), 0.009, 0.0030) for loop in tailor.loops(sleeve)])
    return sleeve, edges


def apron_panel(suit: bpy.types.Object) -> tuple[bpy.types.Object, tailor.Bones]:
    """A small rounded apron hanging from the waist, gathered at its rim. Its pocket is painted on."""
    cone = skirt_cone(suit, APRON_HEM_Z, APRON_FLARE)
    across, down = np.linspace(-1, 1, 41), np.linspace(0, 1, 16)
    turn = -np.pi / 2 + across * APRON_HALF
    shares = down[:, None] * APRON_LENGTH * (1 - APRON_POINT * np.abs(across) ** 3)[None, :]
    rows = on_cone(cone, turn, shares)
    gather = rig.smoothstep(1 - APRON_GATHER, 1.0, np.maximum(np.abs(across)[None, :], down[:, None]))
    lift = 0.0035 + 0.009 * shares + gather * (0.004 + 0.0035 * np.cos(across[None, :] * 56))
    rows[..., :2] += lift[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    obj = parts.grid('apron', 'coat', rows, flip=True)
    bones = tailor.swing(obj, cone, np.tile(turn, len(down)), shares.ravel())
    return obj, bones


def small_bow(coat: str, root: np.ndarray, out: np.ndarray, up: np.ndarray, size: float) -> list[bpy.types.Object]:
    """Two flat puffed loops pinched by a knot, facing `out`, with `up` along their length."""
    out = out / np.linalg.norm(out)
    up = up / np.linalg.norm(up)
    side = np.cross(up, out)
    side /= np.linalg.norm(side)
    loops = [bow_puff('bowLoop', coat, root, side * sign, up, size * 1.0, size * 0.62, size * 0.16, loop_outline) for sign in (1.0, -1.0)]
    return [*loops, knot(coat, root + out * size * 0.10, out, size * 0.30, size * 0.30)]


def head_piece() -> list[bpy.types.Object]:
    """A flat bow at the top of the helmet, and behind it two playing cards as large as the bow, which stand up like a fan."""
    root = gear.helmet_point(np.array(np.pi / 2), np.array(0.14), -0.010)
    loops = [bow_puff('bowLoop', 'ribbon', root, np.array([sign, 0.08, 0.20]), np.array([0, -0.30, 1.0]), 0.120, 0.050, 0.013, ribbon_outline) for sign in (1.0, -1.0)]
    cards = []
    for sign in (1.0, -1.0):
        foot = root + [0.026 * sign, -0.030 - 0.006 * sign, 0.004]
        # Its face looks back, where the player is.
        card = playing_card('headCard', foot, np.array([-1.0, 0, 0]), tailor.UP, np.array([0, 1.0, 0]), 17.0 * sign, CARD_TAG)
        rig.place(card.data, foot + (rig.positions(card.data) - foot) * CARD_SCALE)
        cards.append(card)
    return [parts.rigid(obj, 'head') for obj in (*loops, knot('ribbon', root, np.array([0, 1.0, 0.55]), 0.018, 0.022), *cards)]


def thigh_accessory(tree) -> tuple[list[bpy.types.Object], list[bpy.types.Object]]:
    """Lace band at mid-thigh with a small bow front and back, and the straps that tie it to the suit."""
    centre = np.array([THIGH_X, -0.012, THIGH_BAND_Z])
    ring = trims.around(tree, centre, np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), 64, 0.055)
    half = THIGH_BAND_WIDTH / 2
    band = parts.band('thighBandL', 'tights', ring, tailor.UP,
                      [(-0.0016, -half), (0.0030, -half + 0.004), (0.0038, 0.0), (0.0030, half - 0.004), (-0.0016, half)])
    borrow_weights(band, [bpy.data.objects['body']])
    front_pt, back_pt = ring[np.argmin(ring[:, 1])], ring[np.argmax(ring[:, 1])]
    bows = []
    for point in (front_pt, back_pt):
        out = (point - centre) * np.array([1.0, 1.0, 0.0])
        out /= np.linalg.norm(out)
        bows += small_bow('frill', point + out * 0.004, out, tailor.UP, 0.020)
    for obj in bows:
        borrow_weights(obj, [band])
    straps_out = []
    for y_top, z_top in (STRAP_FRONT, STRAP_BACK):
        points = [(THIGH_X, y_top, z_top), (THIGH_X * 0.94, y_top * 0.65, (z_top + THIGH_BAND_Z + half) / 2), (THIGH_X * 0.90, y_top * 0.45, THIGH_BAND_Z + half + 0.004)]
        straps_out.append(strap(tree, points, 0.0038))
    sewn_to(bpy.data.objects['body'], straps_out, 1)
    return [band, *bows], straps_out


def build() -> Clothes:
    without_jacket_and_shorts()
    suit, edges = high_cut_suit(devil_cut.sweetheart)
    sleeve, sleeve_edges = puff_sleeve()
    sash = tailor.belt(suit, width=WAISTBAND, ease=0.0012)
    sewn_to(suit, [sash], 3)
    bow, bow_bones = back_bow(sash)
    apron, apron_bones = apron_panel(suit)
    body = bpy.data.objects['body']
    skin_tree = parts.surface_tree(body)
    band_pieces, leg_straps = thigh_accessory(skin_tree)
    clothes = Clothes(
        [suit, *edges, sleeve, *sleeve_edges, sash, *bow, apron, *head_piece()],
        [shoulder_ruffle(suit, body), *band_pieces, *leg_straps, *handwear(guards=False), *ankle_sock(0.262, True)],
        {**bow_bones, **apron_bones},
        swinging=[apron],
    )
    slim_under_sleeves(PUFF_SHARE)
    return clothes
