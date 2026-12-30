"""Review renders: OUTFIT=<name> blender -b --python look.py -- <stage> <out.jpg> <pose> <view,view,...> [size]"""
import math
import subprocess
import sys
from pathlib import Path

import bpy
from mathutils import Euler, Matrix, Vector

sys.path[:0] = [str(Path(__file__).parent), str(Path(__file__).parent.parent)]
import kit
import rig
from coats import COATS

# Rotations in degrees about character axes: x pitches forward, y rolls, z yaws.
POSES = {
    'rest': {},
    'stride': {
        'spine': (14, 0, 6), 'chest': (12, 0, 8), 'neck': (-10, 0, -6), 'head': (-10, 0, -6),
        'thighL': (-38, 0, 0), 'shinL': (52, 0, 0), 'footL': (-14, 0, 0),
        'thighR': (18, 26, 0), 'shinR': (22, 0, 0), 'footR': (10, 0, 0),
        'armL': (42, 24, 0), 'foreL': (-50, 0, 0), 'armR': (-46, -20, 0), 'foreR': (-64, 0, 0),
    },
    'squat': {
        'hips': (26, 0, 0), 'spine': (18, 0, 0), 'chest': (14, 0, 0), 'neck': (-24, 0, 0), 'head': (-22, 0, 0),
        'thighL': (-118, 0, 12), 'shinL': (118, 0, 0), 'thighR': (-122, 0, -12), 'shinR': (118, 0, 0),
        'footL': (-22, 0, 0), 'footR': (-22, 0, 0),
        'armL': (-52, -8, 0), 'foreL': (-54, 0, 0), 'armR': (-52, 8, 0), 'foreR': (-54, 0, 0),
    },
    'reach': {
        'armL': (0, -62, 0), 'armR': (0, 62, 0), 'foreL': (0, -12, 0), 'foreR': (0, 12, 0),
        'chest': (0, 6, 0), 'thighL': (-30, -14, 0), 'thighR': (-30, 14, 0), 'shinL': (46, 0, 0), 'shinR': (46, 0, 0),
    },
}
VIEWS = {
    'front': (0, 4, 1.0), 'fq': (32, 6, 1.0), 'side': (90, 4, 1.0), 'back': (180, 8, 1.0), 'bq': (150, 10, 1.0), 'bl': (-150, 10, 1.0),
    'face': (0, 0, 0.27), 'faceq': (34, 2, 0.27), 'faceside': (90, 0, 0.3), 'faceback': (165, 8, 0.36), 'torso': (180, 6, 0.5), 'torsoq': (145, 8, 0.5),
    'chest': (18, 4, 0.5), 'legs': (160, 6, 0.55), 'feet': (150, 12, 0.28), 'feetf': (28, 14, 0.28), 'hand': (60, 6, 0.24), 'hips': (170, 6, 0.42),
}
FOCUS = {'face': 1.5, 'torso': 1.18, 'chest': 1.18, 'legs': 0.42, 'feet': 0.06, 'hand': 0.94, 'hips': 0.88}


SWATCH = {
    'skin': (0xC9825A, 0.5), 'jacket': (0xF2A81D, 0.45), 'rib': (0xD9243F, 0.8), 'zip': (0x2A2440, 0.5), 'denim': (0x3C5C94, 0.85), 'denim_trim': (0x7F9CC8, 0.85),
    'sock': (0xF6F1E6, 0.9), 'neoprene': (0x2B2A3C, 0.8), 'cap': (0x25C9C4, 0.3), 'strap': (0x26233A, 0.8), 'glove': (0x35304F, 0.7), 'plate': (0x25C9C4, 0.3),
    'shell': (0xD91F3A, 0.12), 'shell_trim': (0x201C30, 0.5), 'liner': (0x3A3650, 0.9), 'buckle': (0x1B1828, 0.4), 'leather': (0xF3EDE0, 0.42), 'sole': (0x241F2E, 0.6),
    'heel': (0x2A2430, 0.5), 'lace': (0xE02845, 0.8), 'metal': (0xC9CDD6, 0.25), 'wheel': (0xE0283E, 0.3), 'hub': (0xF5F0E8, 0.4), 'rubber': (0xF0A52A, 0.6), 'tongue': (0xE9E0CE, 0.6),
    'hair': (0x3A2350, 0.38), 'scrunchie': (0x25C9C4, 0.8), 'brow': (0x2A1A35, 0.7), 'lash': (0x140E1C, 0.6),
    'suit': (0xD8DCE6, 0.5), 'tights': (0x3A3346, 0.8), 'cape': (0x2A4FC0, 0.6), 'collar': (0xE0405A, 0.6), 'belt': (0x35507A, 0.5), 'clasp': (0xE8C060, 0.25),
    'stud': (0xC9CDD6, 0.25), 'float': (0xFF7A1A, 0.15), 'duck': (0xFFD21F, 0.35), 'crest': (0xA8E020, 0.7), 'headset': (0x25C9C4, 0.3), 'peak': (0xF4EFE3, 0.2),
    'skirt': (0xC4A0F0, 0.7), 'chain': (0xD5D8DE, 0.25),
    'coat': (0x2B3F86, 0.8), 'lining': (0xC8323A, 0.7), 'trousers': (0xB02A3A, 0.75), 'rope': (0xF0E6D2, 0.9), 'towel': (0xF4F1EA, 0.9), 'fan': (0xF2F0E8, 0.5), 'braid': (0xE0B040, 0.35),
    'epaulette': (0xE0B040, 0.4), 'plume': (0xF8F6F0, 0.9), 'mask': (0xF6F3EC, 0.2), 'fur': (0xF2F2F6, 0.95), 'frill': (0xBFE6F6, 0.4), 'ribbon': (0xE3B8F0, 0.5), 'bell': (0xD8ECFA, 0.1),
    'fin': (0x5F7486, 0.45), 'teeth': (0xF8F6EE, 0.3), 'brass': (0xC58A3A, 0.3), 'porthole': (0x9FD8D0, 0.05), 'hose': (0x2A2A30, 0.6), 'sheath': (0x3A2E22, 0.6), 'horn': (0x1A1416, 0.15), 'whip': (0x3A0E14, 0.12),
    'lens': (0x67229C, 0.12),
}


def color_parts() -> None:
    for obj in bpy.data.objects:
        if obj.type != 'MESH' or 'part' not in obj.data.attributes:
            continue
        coat = COATS[obj.data.attributes['part'].data[0].value]
        tint, roughness = SWATCH[coat]
        mat = bpy.data.materials.get('swatch_' + coat) or bpy.data.materials.new('swatch_' + coat)
        mat.use_nodes = True
        shader = next(n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        shader.inputs['Base Color'].default_value = (*kit.srgb(tint), 1)
        shader.inputs['Roughness'].default_value = roughness
        shader.inputs['Metallic'].default_value = 1.0 if coat == 'metal' else 0.0
        if coat == 'lens':
            shader.inputs['Alpha'].default_value = 0.88
        obj.data.materials.clear()
        obj.data.materials.append(mat)


def strike(armature: bpy.types.Object, pose: dict[str, tuple[float, float, float]]) -> None:
    for name, angles in pose.items():
        bone = armature.pose.bones[name]
        rest = bone.bone.matrix_local.to_3x3()
        turn = Euler([math.radians(a) for a in angles], 'XYZ').to_matrix()
        bone.rotation_mode = 'QUATERNION'
        bone.rotation_quaternion = (rest.inverted() @ turn @ rest).to_quaternion()
    bpy.context.view_layer.update()


def main() -> None:
    stage, out, pose, views, *rest = sys.argv[sys.argv.index('--') + 1:]
    height = int(rest[0]) if rest else 760
    rig.load(stage)
    armature = bpy.data.objects['rig']
    armature.hide_render = True
    if stage == 'dressed':
        color_parts()
    strike(armature, POSES[pose])
    kit.studio()
    fill = bpy.data.objects.new('fill', bpy.data.lights.new('fill', 'SUN'))
    fill.data.energy = 1.1
    fill.data.color = kit.srgb(0xCFE2FF)
    bpy.context.scene.collection.objects.link(fill)
    shots = []
    for i, name in enumerate(views.split(',')):
        azimuth, elevation, scale = VIEWS[name]
        focus = next((z for key, z in FOCUS.items() if name.startswith(key)), 0.9)
        x = 0.33 if name == 'hand' else 0
        fill.rotation_euler = Euler((math.radians(70), 0, math.radians(azimuth + 25)))
        path = str(rig.WORK / rig.OUTFIT / f'shot_{i}.png')
        kit.render(path, (x, 0, focus), 4.6 * scale, azimuth, elevation, lens=85, size=(int(height * 0.62), height), samples=24, floor_height=-0.105)
        shots.append(path)
    subprocess.run(['/opt/homebrew/bin/magick', 'montage', *shots, '-tile', f'{len(shots)}x1', '-geometry', '+3+3', '-quality', '92', out], check=True)


if __name__ == '__main__':
    main()
