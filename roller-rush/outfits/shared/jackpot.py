"""Shared cut geometry for Jackpot and Jackpot After Dark: the rounded bow tie they both wear at the collar."""
import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import sewn_to
from outfits.shared.bow import bow_wing, knot
from outfits.shared.jackpot_motif import BOW_TAG, CENTRE
from outfits.shared.uniform import stamp_id
from sew import stiffen


def bow_tie(surface: bpy.types.Object) -> list[bpy.types.Object]:
    """Two padded wings and a knot, pressed flat against whatever she wears at the collar."""
    centre = np.array(CENTRE)
    front = np.array([0.0, -1.0, 0.0])
    wings = [bow_wing('bowWing', centre, np.array([side, 0, 0]), tailor.UP, front + [0, 0, 0.18], 0.030, 0.034, 0.0095) for side in (1.0, -1.0)]
    pieces = [*wings, knot('collar', centre, front, 0.0125, 0.0095)]
    tree = parts.surface_tree(surface, bpy.data.objects['body'])
    for obj in pieces:
        co = rig.positions(obj.data)
        co[:, 1] += np.array([tree.ray_cast(Vector((x, -0.5, z)), -front)[0].y for x, _, z in co]) - 0.008
        stamp_id(obj, BOW_TAG)
        rig.place(obj.data, co)
    sewn_to(surface, pieces, 1)
    for obj in pieces:
        stiffen(obj)
    return pieces
