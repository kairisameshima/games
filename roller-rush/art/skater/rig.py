"""Joint table and proportions shared by every stage of the skater build."""
import os
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent.parent))

OUTFIT = os.environ.get('OUTFIT', 'classic')
WORK = Path(__file__).parent.parent / '.work'
# A draft has small textures and a place of its own, so that it never ends up among the finished files.
DRAFT = os.environ.get('DRAFT_ASSETS')
# One folder for each outfit, with its code, models, textures and menu pictures. A draft folder is laid out the same way.
OUTFITS = Path(DRAFT) if DRAFT else Path(__file__).parent.parent.parent / 'outfits'
ROOM = WORK / 'draft' / OUTFIT if DRAFT else WORK / OUTFIT
# Human Base Meshes 1.4.1, unpacked. Source and licence are in public/Assets-LICENSE.
BUNDLE = WORK / 'base' / 'human-base-meshes-bundle-v1.4.1' / 'human_base_meshes_bundle.blend'
# The body and the simulated jacket and shorts are the same whatever she wears.
COMMON = ('body', 'cloth')
HEAD_SCALE = 0.88
LEG_STRETCH = 1.07
HIP_LINE = 0.84
SOLE_LIFT = HIP_LINE * (LEG_STRETCH - 1)
NECK_PIVOT = np.array([0, -0.02, 1.345])

# Region ids painted on the base mesh by its authors.
HEAD = (44, 27, 28, 37, 29, 45, 46, 47, 48, 49)
NECK, CHEST, BELLY, SHOULDER, UPPER_ARM, FOREARM = 6, 259, 258, 260, 263, 262
THIGH, SHIN, ANKLE = 256, 257, 288
FEET = (316, 317, 318, 319, 320, 321, 322)

# Bone: (parent, head, tail) for the centre line and the skater's left side (+X), in base-mesh space.
CENTRE = {
    'hips': (None, (0, 0.0, 0.875), (0, -0.012, 0.965)),
    'spine': ('hips', (0, -0.016, 0.965), (0, -0.026, 1.065)),
    'chest': ('spine', (0, -0.026, 1.065), (0, -0.004, 1.24)),
    'neck': ('chest', (0, 0.002, 1.272), (0, -0.012, 1.362)),
    'head': ('neck', (0, -0.012, 1.362), (0, -0.02, 1.6)),
}
LEFT = {
    'clav': ('chest', (0.022, -0.012, 1.232), (0.112, 0.012, 1.226)),
    'arm': ('clav', (0.12, 0.012, 1.218), (0.1786, 0.0148, 1.1413)),
    'armTwist': ('arm', (0.1786, 0.0148, 1.1413), (0.2371, 0.0176, 1.0645)),
    'fore': ('armTwist', (0.2371, 0.0176, 1.0645), (0.2827, 0.0005, 0.9794)),
    'foreTwist': ('fore', (0.2827, 0.0005, 0.9794), (0.3282, -0.0166, 0.8942)),
    'hand': ('foreTwist', (0.3282, -0.0166, 0.8942), (0.3465, -0.021, 0.805)),
    'index': ('hand', (0.3448, -0.042, 0.7985), (0.3436, -0.046, 0.7693)),
    'indexTip': ('index', (0.3436, -0.046, 0.7693), (0.331, -0.0465, 0.726)),
    'middle': ('hand', (0.3475, -0.0226, 0.7974), (0.3476, -0.0231, 0.7641)),
    'middleTip': ('middle', (0.3476, -0.0231, 0.7641), (0.335, -0.022, 0.715)),
    'ring': ('hand', (0.3468, -0.0024, 0.8013), (0.3477, 0.0016, 0.7702)),
    'ringTip': ('ring', (0.3477, 0.0016, 0.7702), (0.336, 0.007, 0.724)),
    'pinky': ('hand', (0.3464, 0.0153, 0.8079), (0.343, 0.0209, 0.7854)),
    'pinkyTip': ('pinky', (0.343, 0.0209, 0.7854), (0.332, 0.026, 0.75)),
    'thumb': ('hand', (0.329, -0.035, 0.875), (0.3243, -0.0571, 0.8412)),
    'thumbTip': ('thumb', (0.3243, -0.0571, 0.8412), (0.312, -0.079, 0.79)),
    'thigh': ('hips', (0.08, -0.012, 0.838), (0.0785, -0.018, 0.66)),
    'thighTwist': ('thigh', (0.0785, -0.018, 0.66), (0.077, -0.024, 0.482)),
    'shin': ('thighTwist', (0.077, -0.024, 0.482), (0.069, -0.002, 0.088)),
    'foot': ('shin', (0.069, -0.002, 0.088), (0.098, -0.11, 0.02)),
}
TWISTS = {'arm': 'armTwist', 'fore': 'foreTwist', 'thigh': 'thighTwist'}


def smoothstep(low: float, high: float, x: np.ndarray) -> np.ndarray:
    t = np.clip((x - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


def warp(points: np.ndarray) -> np.ndarray:
    """Base-mesh space to the skater's proportions: adult head size, longer and leaner legs."""
    p = np.array(points, dtype=np.float64).reshape(-1, 3).copy()
    x, y, z = p.T
    leg = np.where(x >= 0, 1, -1)[:, None] * np.array([[0.078, 0, 0]]) + np.array([[0, -0.018, 0]])
    slim = 1 - 0.07 * smoothstep(0.84, 0.72, z) * smoothstep(0.42, 0.52, z)
    inside = (np.abs(x) < 0.19) & (z < 0.86)
    p[inside, :2] = leg[inside, :2] + (p[inside, :2] - leg[inside, :2]) * slim[inside, None]
    p[:, 2] = np.where((z < HIP_LINE) & (np.abs(x) < 0.2), HIP_LINE + (z - HIP_LINE) * LEG_STRETCH, z)
    grow = 1 + (HEAD_SCALE - 1) * smoothstep(1.3, 1.4, z)
    head = z > 1.3
    p[head] = NECK_PIVOT + (p[head] - NECK_PIVOT) * grow[head, None]
    p[:, 2] += SOLE_LIFT
    return p


def joints() -> dict[str, tuple[str | None, Vector, Vector]]:
    """Every bone in skater space with sides expanded to an L or R suffix."""
    bones = {name: (parent, *(Vector(warp(p)[0]) for p in ends)) for name, (parent, *ends) in CENTRE.items()}
    for suffix, sign in (('L', 1), ('R', -1)):
        for name, (parent, *ends) in LEFT.items():
            parent = parent if parent in CENTRE else parent + suffix
            bones[name + suffix] = (parent, *(Vector(warp((sign * x, y, z))[0]) for x, y, z in ends))
    return bones


def add_brief_bone(armature: bpy.types.Object, side: str) -> None:
    """In edit mode, give the hip its half-angle support at the thigh pivot."""
    edit = armature.data.edit_bones
    thigh = edit['thigh' + side]
    bend = edit.new('brief' + side)
    bend.head, bend.tail, bend.parent = thigh.head, thigh.tail, edit['hips']


def append_base(gender: str) -> tuple[bpy.types.Object, dict[str, bpy.types.Object]]:
    """Brings in one stylized body and its eyes, centred on the floor with transforms applied.

    The female and male bodies share their vertex order, so weights and regions carry over between them.
    """
    name = f'GEO-body_{gender}_stylized'
    wanted = [name, f'{name}.eye.L', f'{name}.eye.R']
    with bpy.data.libraries.load(str(BUNDLE)) as (_, target):
        target.objects = list(wanted)
    objects = [bpy.data.objects[n] for n in wanted]
    for obj in objects:
        bpy.context.scene.collection.objects.link(obj)
    bpy.context.view_layer.update()
    matrices = [obj.matrix_world.copy() for obj in objects]
    for obj, matrix in zip(objects, matrices):
        obj.parent = None
        obj.data = obj.data.copy()
        obj.data.transform(matrix)
        obj.matrix_world.identity()
    co = positions(objects[0].data)
    offset = np.array([(co[:, 0].min() + co[:, 0].max()) / 2, 0, co[:, 2].min()])
    for obj in objects:
        place(obj.data, positions(obj.data) - offset)
    return objects[0], {'L': objects[1], 'R': objects[2]}


def stage_file(stage: str) -> Path:
    return (WORK / 'common' if stage in COMMON else ROOM) / f'{stage}.blend'


def save(stage: str) -> None:
    path = stage_file(stage)
    path.parent.mkdir(parents=True, exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(path), compress=False)


def load(stage: str) -> None:
    bpy.ops.wm.open_mainfile(filepath=str(stage_file(stage)))


def positions(mesh: bpy.types.Mesh) -> np.ndarray:
    co = np.empty(len(mesh.vertices) * 3, dtype=np.float32)
    mesh.vertices.foreach_get('co', co)
    return co.reshape(-1, 3).astype(np.float64)


def place(mesh: bpy.types.Mesh, co: np.ndarray) -> None:
    mesh.vertices.foreach_set('co', np.asarray(co, dtype=np.float32).ravel())
    mesh.update()


def weights(obj: bpy.types.Object) -> np.ndarray:
    """Dense vertex-by-group weight table."""
    table = np.zeros((len(obj.data.vertices), len(obj.vertex_groups)), dtype=np.float64)
    for v in obj.data.vertices:
        for g in v.groups:
            table[v.index, g.group] = g.weight
    return table


def assign(obj: bpy.types.Object, names: list[str], table: np.ndarray) -> None:
    """Replaces all vertex groups, keeping the four strongest influences normalised."""
    table = table.copy()
    if table.shape[1] > 4:
        cut = np.sort(table, axis=1)[:, -4][:, None]
        table[table < cut] = 0
    table /= np.maximum(table.sum(axis=1, keepdims=True), 1e-9)
    obj.vertex_groups.clear()
    for j, name in enumerate(names):
        used = np.nonzero(table[:, j] > 0.002)[0]
        group = obj.vertex_groups.new(name=name)
        for i in used:
            group.add([int(i)], float(table[i, j]), 'REPLACE')


def object_from(name: str, vertices: np.ndarray, faces: list, smooth: bool = True) -> bpy.types.Object:
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([tuple(map(float, v)) for v in vertices], [], [tuple(map(int, f)) for f in faces])
    mesh.validate()
    if smooth:
        mesh.shade_smooth()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj
