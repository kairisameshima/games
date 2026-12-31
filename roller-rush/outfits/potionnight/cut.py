import bpy
import numpy as np

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import close_waist
from outfits.shared.frills import tier
from outfits.shared.potion import charm_set, helmet_charm
from outfits.shared.suits import strap, sweetheart
from outfits.shared.uniform import covered_briefs, skirt_cone, smooth_skirt

# A narrow laced gap up the spine of the corset.
CORSET_GAP, CORSET_BOTTOM, CORSET_TOP = 0.013, 0.978, 1.150
SKIRT_HEM, SKIRT_FLARE = 0.700, 0.46
# Two tulle tiers over the satin base, from the waist (0) to how far down they reach.
TULLE = ((0.0, 0.56), (0.40, 0.62))


def laced_back(co: np.ndarray) -> np.ndarray:
    """`sweetheart` in front; a narrow laced slit up the spine behind."""
    x, _, z = co.T
    strip = CORSET_GAP - np.abs(x)
    cut = np.maximum.reduce([-strip, CORSET_BOTTOM - z, z - CORSET_TOP, 0.004 - co[:, 1]])
    return np.minimum(sweetheart(co), cut)


def corset_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('corset', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [tailor.above(0.962)], 0.0052,
                        opening=laced_back, hips=0.010, slack=0.004, bending=12.0, frames=16)
    edges = [tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]), 0.009, 0.0032, 96) for loop in tailor.loops(top)]
    return top, edges


def corset_lacing(top: bpy.types.Object) -> list[bpy.types.Object]:
    """A pale ribbon cord zigzags up the laced gap at her spine."""
    tree = parts.surface_tree(bpy.data.objects['body'])
    levels = np.linspace(CORSET_BOTTOM + 0.010, CORSET_TOP - 0.010, 7)
    points = [((-1) ** i * (CORSET_GAP + 0.018), 0.075 + 0.006 * (i % 2), z) for i, z in enumerate(levels)]
    cord = strap(tree, points, 0.0026)
    return sewn_to(top, [cord], 2)


def tulle_tiers(under: bpy.types.Object) -> list[bpy.types.Object]:
    """Two ruffled, sheer tulle tiers over the satin skirt beneath."""
    cone = skirt_cone(under, SKIRT_HEM, SKIRT_FLARE)
    turn = np.linspace(0, 2 * np.pi, 200, endpoint=False)
    pieces = []
    for i, (start, height) in enumerate(TULLE):
        tier_pieces = tier(cone, np.ones(len(turn)), turn, start, height, 0.030 + 0.008 * i, 20, i * 2.4)
        for obj in tier_pieces:
            obj.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(obj.data.vertices), dtype=np.float32))
        pieces += tier_pieces
    return pieces


def puff_sleeve() -> list[bpy.types.Object]:
    """A gathered puff of sheer tulle floating around the upper arm, just below the bare shoulder."""
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    place = shoulder + axis * 0.030
    side = np.array([0, 1.0, 0])
    ring = trims.around(parts.surface_tree(bpy.data.objects['body']), place, side, np.cross(axis, side), 44, 0.052)
    profile = [(0.000, -0.004), (0.014, 0.004), (0.030, 0.020), (0.040, 0.040), (0.040, 0.058), (0.028, 0.072), (0.012, 0.080), (0.000, 0.084)]
    puff = parts.band('sleevePuff', 'cape', ring, axis, profile)
    rows, cols = len(profile), len(ring)
    row = np.arange(rows * cols) // cols
    sheer = ((row > 0) & (row < rows - 1)).astype(np.float32)
    puff.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', sheer)
    bands = [tailor.tape(f'puffEdge{i}', 'collar', loop, axis, 0.009, 0.0022) for i, loop in enumerate(tailor.loops(puff))]
    body = bpy.data.objects['body']
    return sewn_to(body, [puff, *bands], 2)


def build() -> Clothes:
    """Elixir After Dark: a laced corset with sheer, off-shoulder puffed sleeves over a tiered tulle skirt."""
    without_jacket_and_shorts()
    top, edges = corset_top()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE, -0.004)
    tulle = tulle_tiers(top)
    sash = tailor.belt(top, width=0.018, ease=0.0050)
    close_waist(top, [sash], edges)
    lacing = corset_lacing(top)
    sleeves = puff_sleeve()
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    parts.label(pendant, 'stud')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    charms = charm_set(sash)
    kneepads = legwear(bpy.data.objects['body'], socks=False)
    return Clothes([top, *edges, *lacing, skirt, *tulle, sash, *necklace, *charms, *helmet_charm(), *covered_briefs('trousers')],
                   [*sleeves, *kneepads, *handwear(guards=False)], bones, swinging=[skirt, *tulle])
