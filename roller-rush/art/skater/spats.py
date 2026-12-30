"""Shared safety shorts. Build once after the common body with `sh art/skater/build.sh spats`."""
import os
import sys
from pathlib import Path

import bpy
import numpy as np

sys.dont_write_bytecode = True
sys.path[:0] = [str(Path(__file__).parent), str(Path(__file__).parent.parent.parent)]
import export
import cloth
import kit
import rig
from garments import WAIST
from outfits.shared.uniform import shorts_panel

HEM = 0.750


def main() -> None:
    # Work from the uncut body. Never apply the shorts' skin edits to an outfit.
    cache = Path(os.environ.get('SPATS_COMMON_CACHE', rig.WORK / 'common'))
    bpy.ops.wm.open_mainfile(filepath=str(cache / 'body.blend'))
    body, armature = bpy.data.objects['body'], bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    body.modifiers.clear()
    collision = body.modifiers.new('collision', 'COLLISION')
    body.collision.thickness_outer = 0.003
    body.collision.cloth_friction = 12
    # Tuck the top edge under the centre of the belt, even in a full split.
    panel = shorts_panel('spats', WAIST, HEM)
    body.modifiers.remove(collision)
    # The exported thigh has more volume than the mesh the pattern was cut on.
    # Recheck clearance after both surfaces have their final shape.
    export.support_hip_bend(body, True)
    export._refine_proximal_thigh_fold(body)
    export.support_hip_bend(panel, True)
    cloth.push_out(panel, np.full(len(panel.data.vertices), 0.0045))
    # The trim follows rest coordinates, so there are no atlas seams to preserve.
    for layer in list(panel.data.uv_layers):
        panel.data.uv_layers.remove(layer)
    panel.data.materials.clear()
    panel.data.materials.append(kit.material('cloth'))
    panel.parent = armature
    panel.modifiers.new('rig', 'ARMATURE').object = armature
    export.pack_skinned(armature, [panel], kit.ASSETS / 'spats.glb')


main()
