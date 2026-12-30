import bpy
import numpy as np

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.kitsune.cut import fox_tail
from outfits.shared.bow import puffed, ribbon_outline
from outfits.shared.chains import chain_bones, chain_weights
from outfits.shared.frills import on_cone
from outfits.shared.suits import sweetheart
from outfits.shared.uniform import covered_briefs, skirt_cone, stockings
from sew import borrow_weights, settle_waist

Bones = tailor.Bones

# The bodice crops well above the belt, baring the midriff under a narrow obi.
CROP_HEM = 1.078
SASH_WIDTH = 0.046
# A deep reference cone, down to just above the knee, so one flyaway point can reach past the hip while the
# rest of the hem stays short. `SKIRT_SHORT_HEM` is where most of the hem sits; only the lobe around
# `POINT_ANGLE` dips toward `SKIRT_DEEP_HEM`.
SKIRT_DEEP_HEM = 0.560
SKIRT_SHORT_HEM = 0.773
SKIRT_FLARE = 0.50
POINT_ANGLE = np.radians(205.0)
POINT_HALF = np.radians(55.0)
# The sleeves are fully detached: a cuff band above the elbow, and a long trailing streamer with nothing
# bridging it to the shoulder.
STREAM_LEN = 0.440
STREAM_HALF = 0.066
STREAM_THICK = 0.006
TRAIL_LINKS = 4
EAR_SCALE = np.array([1.12, 1.28, 1.63])


def fox_skirt(under: bpy.types.Object) -> tuple[bpy.types.Object, Bones]:
    """Short almost all the way around, with one long flyaway point curling past her hip."""
    cone = skirt_cone(under, hem=SKIRT_DEEP_HEM, flare=SKIRT_FLARE)
    columns, rows = 144, 30
    turn = np.linspace(0, 2 * np.pi, columns, endpoint=False)
    delta = (turn - POINT_ANGLE + np.pi) % (2 * np.pi) - np.pi
    lobe = np.clip(1 - np.abs(delta) / POINT_HALF, 0, 1) ** 2.2
    base_share = (SKIRT_SHORT_HEM - tailor.SKIRT_TOP) / (SKIRT_DEEP_HEM - tailor.SKIRT_TOP)
    share = base_share + (1 - base_share) * lobe
    v = np.linspace(0, 1, rows)[:, None]
    down = v * share
    grid = on_cone(cone, turn, down)
    grid[..., :2] += (0.004 * v * np.sin(9 * turn))[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    obj = parts.grid('skirt', 'skirt', grid, wrap=True, flip=True)
    return obj, tailor.swing(obj, cone, np.tile(turn, rows), down.ravel())


def fox_ear() -> bpy.types.Object:
    """Widen the ear at its base and lift the tip without moving its seat on the helmet."""
    obj = tailor.cat_ear()
    co = rig.positions(obj.data)
    foot = np.array([co[:, 0].mean(), co[:, 1].mean(), co[:, 2].min()])
    rig.place(obj.data, foot + (co - foot) * EAR_SCALE)
    return parts.rigid(obj, 'head')


def sleeve_rig(sign: float) -> tuple[bpy.types.Object, bpy.types.Object, Bones]:
    """A narrow cuff ring above the elbow and a dramatic streamer hanging loose from it, nothing else bridging the shoulder."""
    side = 'L' if sign > 0 else 'R'
    shoulder, elbow = np.array(rig.joints()[f'arm{side}'][1]), np.array(rig.joints()[f'fore{side}'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    root = shoulder + (elbow - shoulder) * 0.42
    out_side = np.array([0, 1.0, 0])
    ring = trims.around(parts.surface_tree(bpy.data.objects['body']), root, out_side, np.cross(axis, out_side), 56, 0.045)
    band = tailor.tape('sleeveBand', 'collar', ring, axis, 0.026, 0.0034, 72)
    borrow_weights(band, [bpy.data.objects['body']], 2)

    foot = ring[np.argmax(ring[:, 1])]
    along = np.array([0.0, 0.28, -1.0])
    along /= np.linalg.norm(along)
    across = np.array([-1.0, 0.0, 0.0])
    bend = 0.070
    streamer = puffed('sleeveTrail', 'ribbon', foot, along, across, STREAM_LEN, STREAM_HALF, STREAM_THICK, ribbon_outline, bend=bend)
    share = np.linspace(0, 1, 40)
    path = foot + np.outer(STREAM_LEN * share, along) + np.outer(bend * share ** 2, np.cross(along, across))
    names = [f'ribbonChest_sleeve{side}_{i + 1}' for i in range(TRAIL_LINKS)]
    chain_weights(streamer, path, names)
    bones = chain_bones(names, f'armTwist{side}', path)
    return band, streamer, bones


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('kimonoTop', 'coat', tailor.TORSO, [tailor.above(CROP_HEM)], 0.0052, opening=sweetheart, hips=0.010, slack=0.005, bending=11.0, frames=16)
    edges = []
    for loop in tailor.loops(top):
        if loop[:, 2].mean() > 1.15:
            edges.append(tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]), 0.012, 0.0034, 96))
        else:
            edges.append(tailor.tape('hem', 'collar', loop, tailor.UP, 0.012, 0.0034, 96))
    sewn_to(top, edges)
    body = bpy.data.objects['body']
    sash = tailor.belt(body, width=SASH_WIDTH, ease=0.009)
    sewn_to(body, [sash], 3)
    settle_waist(sash)
    briefs = covered_briefs('tights')
    skirt, skirt_bones = fox_skirt(briefs[0])
    socks = stockings('collar')
    left_band, left_stream, left_bones = sleeve_rig(1.0)
    right_band, right_stream, right_bones = sleeve_rig(-1.0)
    tail, tail_bones = fox_tail(np.array(rig.joints()['hips'][1]))
    ear = fox_ear()
    return Clothes(
        [top, *edges, sash, skirt, *briefs, tail, left_band, left_stream, right_band, right_stream],
        [*socks, ear],
        {**skirt_bones, **left_bones, **right_bones, **tail_bones},
        swinging=[skirt, tail, left_stream, right_stream],
    )
