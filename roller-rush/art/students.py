import math
import sys
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

ART = Path(__file__).parent
sys.path[:0] = [str(ART), str(ART / 'skater')]
import cloth
import cloth_tools as cut
import kit
import look
import people
import rig
from people import (
    SKINS, Outfit, block, brows, bun, cast, clear_layer, eyeball, face_outward,
    fist, fold_colour, grip, head_frame, lathe, locks, marks, reach, ride_on, rod,
    scalp, shoes, skirt, tail, tint_face, top, bottom, undress_hidden_skin,
    RELAXED, SITTING,
)

WORK = Path('/tmp/rr-art/students')
OUTPUT = ART.parent / 'src' / 'assets' / 'students.glb'
TRIANGLES = 4600
FONT = Path('/tmp/rr-art/fonts/YuseiMagic-Regular.ttf')

NAVY, GREY, WHITE, INK = 0x2A3A5E, 0x6B6E76, 0xF4F1EA, 0x15161C
GOLD, RED = 0xC9A227, 0xC4322E
# Black cloth read as shiny rubber under the shared `paint` finish (roughness 0.42). `cloth` is matte (0.85),
# and its per-copy hue turn and pastel blend both vanish on a colour this dark and this close to grey.
BLACK_CLOTH = 0x26262E


def is_neutral_dark(tint: int) -> bool:
    """True for a colour dark and grey enough that the crowd's per-copy dye cannot visibly shift it."""
    r, g, b = (tint >> 16) & 255, (tint >> 8) & 255, tint & 255
    return max(r, g, b) < 70 and max(r, g, b) - min(r, g, b) < 20


# --- A flat, crisply edged piece: lapels, collars, bands, cuffs, pockets ------------------------------------------

def panel(name: str, outline: list[tuple[float, float]], depth: float, matrix: Matrix, bevel: float = 0.0025) -> bpy.types.Object:
    """Extrudes a counterclockwise XZ outline along Y, then places it with `matrix`. Its own, separate piece of
    cloth, so its border is a real edge rather than a blend of vertex colours."""
    bm = bmesh.new()
    front = [bm.verts.new((x, -depth / 2, z)) for x, z in outline]
    back = [bm.verts.new((x, depth / 2, z)) for x, z in outline]
    bm.faces.new(front)
    bm.faces.new(list(reversed(back)))
    for i in range(len(outline)):
        k = (i + 1) % len(outline)
        bm.faces.new((front[k], front[i], back[i], back[k]))
    if bevel:
        rim = [e for e in bm.edges if abs(e.verts[0].co.y - e.verts[1].co.y) < 1e-6]
        bmesh.ops.bevel(bm, geom=rim, offset=bevel, segments=2, profile=0.5, affect='EDGES', clamp_overlap=True)
    bm.normal_update()
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.transform(matrix)
    mesh.shade_smooth()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def on_surface(obj: bpy.types.Object, centre: Vector, direction: Vector, offset: float = 0.004) -> tuple[Vector, Vector]:
    """Where a ray aimed at `centre` from outside first touches `obj`, and its outward normal. Places decals
    reliably on a lathed shell without guessing its radius at that height."""
    tree = BVHTree.FromObject(obj, bpy.context.evaluated_depsgraph_get())
    way = Vector(direction).normalized()
    hit, normal, _, _ = tree.ray_cast(Vector(centre) + way * 0.5, -way)
    if hit is None:
        return Vector(centre) + way * 0.1, way
    return hit + normal * offset, normal


def ring_at(name: str, profile: list[tuple[float, float]], at: Vector, along: Vector, sides: int = 10) -> bpy.types.Object:
    """A lathed ring (cuff, headband, collar band) turned to face along an arbitrary axis."""
    obj = lathe(name, profile, np.array([0, 0, 0]), 0, 1.0, sides)
    turn = np.array(along.to_track_quat('Z', 'Y').to_matrix())
    co = rig.positions(obj.data) @ turn.T + np.array(at)
    rig.place(obj.data, co)
    return face_outward(obj)


def cuffs(outfit: Outfit, tint: int, keep: float = 0.006) -> None:
    """A light ring just above each wrist, where a sleeve ends."""
    bones = bpy.data.objects['rig'].data.bones
    for side in 'LR':
        wrist, fore = Vector(bones['hand' + side].head_local), Vector(bones['fore' + side].head_local)
        axis = (wrist - fore).normalized()
        cuff = ring_at(f'cuff{side}', [(0.001, -0.014), (0.036, -0.01), (0.036, 0.012), (0.001, 0.016)], wrist - axis * 0.014, axis)
        outfit.add(ride_on(cuff, 'hand' + side), 'paint', tint, keep)


def sleeve_band(outfit: Outfit, tint: int, share: float, keep: float = 0.006) -> None:
    """A clean 2 cm band of cloth right at a sleeve's own cut edge, wherever along the arm that is, so the
    opening is a finished ring rather than a raw slice."""
    bones = bpy.data.objects['rig'].data.bones
    for side in 'LR':
        shoulder, elbow, wrist = (Vector(bones[n + side].head_local) for n in ('arm', 'fore', 'hand'))
        at = shoulder.lerp(elbow, share * 2) if share < 0.5 else elbow.lerp(wrist, share * 2 - 1)
        along = (elbow - shoulder) if share < 0.5 else (wrist - elbow)
        band = ring_at(f'sleeve_band{side}', [(0.001, -0.012), (0.038, -0.008), (0.04, 0.012), (0.001, 0.016)], at, along)
        outfit.add(ride_on(band, 'fore' + side), 'paint', tint, keep)


def hem_band(outfit: Outfit, tint: int, at: Vector, radius: float, bone: str, keep: float = 0.01) -> None:
    """A clean 2 cm band of cloth around a hem or neckline, a finished ring instead of a raw edge."""
    band = ring_at('hem_band', [(radius - 0.012, -0.01), (radius, 0.0), (radius - 0.012, 0.014)], at, Vector((0, 0, 1)), 24)
    outfit.add(ride_on(band, bone), 'paint', tint, keep)


# --- Wardrobe -------------------------------------------------------------------------------------------------------

def cut_open(obj: bpy.types.Object, half_width: float, below: float) -> None:
    """Removes a thin strip down the centre front, so the layer beneath shows through an open jacket."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    doomed = [f for f in bm.faces if abs(f.calc_center_median().x) < half_width and f.calc_center_median().y < -0.01
              and f.calc_center_median().z < below]
    bmesh.ops.delete(bm, geom=doomed, context='FACES')
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bm.to_mesh(obj.data)
    bm.free()


def one_leg(name: str, regions: tuple[int, ...], side_sign: int, top_z: float, bottom_z: float) -> bpy.types.Object:
    """One shin's worth of body faces, kept whole by picking a side on each face's own centre, never by
    bisecting through it (which can strand a sliver and leave a gap of bare skin)."""
    source = bpy.data.objects['body']
    bm = bmesh.new()
    bm.from_mesh(source.data)
    layer = bm.faces.layers.int['region']
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f[layer] not in regions], context='FACES')
    for point, normal in ((Vector((0, 0, top_z)), Vector((0, 0, -1))), (Vector((0, 0, bottom_z)), Vector((0, 0, 1)))):
        geometry = [*bm.verts, *bm.edges, *bm.faces]
        bmesh.ops.bisect_plane(bm, geom=geometry, plane_co=point, plane_no=normal, clear_inner=True, dist=1e-4)
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.calc_center_median().x * side_sign < 0], context='FACES')
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for attribute in [a.name for a in mesh.attributes if a.name.startswith('.sculpt') or a.name in ('region', 'crease_edge')]:
        mesh.attributes.remove(mesh.attributes[attribute])
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    mesh.shade_smooth()
    return obj


def sock_tube(name: str, top_z: float, bottom_z: float, sign: int, sides: int = 14) -> bpy.types.Object:
    """A closed tube wrapped around the shin's own vertices at each height, ignoring the body's region ids,
    so there is no seam where a region boundary might leave a gap of bare skin showing."""
    skin = rig.positions(bpy.data.objects['body'].data)
    leg = skin[skin[:, 0] * sign > 0.015]
    rings = 9
    cx = float(leg[(leg[:, 2] > bottom_z) & (leg[:, 2] < top_z), 0].mean()) if len(leg) else sign * 0.08
    angles = np.linspace(-np.pi, np.pi, sides, endpoint=False)
    rays = np.stack([np.cos(angles), np.sin(angles)])
    vertices, faces = [], []
    for j in range(rings + 1):
        t = j / rings
        z = bottom_z + (top_z - bottom_z) * t
        band = leg[np.abs(leg[:, 2] - z) < 0.02]
        if len(band) < 3:
            band = leg[np.abs(leg[:, 2] - z) < 0.05]
        mid = np.array([cx, float(band[:, 1].mean()) if len(band) else 0.0])
        if len(band):
            reach = ((band[:, :2] - mid) @ rays).max(0) + 0.018
        else:
            reach = np.full(sides, 0.06)
        kernel = np.array([1, 2, 1]) / 4
        reach = kernel[0] * np.roll(reach, 1) + kernel[1] * reach + kernel[2] * np.roll(reach, -1)
        for i in range(sides):
            vertices.append((mid[0] + rays[0, i] * reach[i], mid[1] + rays[1, i] * reach[i], z))
    for j in range(rings):
        for i in range(sides):
            a, b = j * sides + i, j * sides + (i + 1) % sides
            faces.append((a, a + sides, b + sides, b))
    return rig.object_from(name, np.array(vertices), faces)


def socks(name: str, top_z: float, bottom_z: float) -> list[bpy.types.Object]:
    """A sock on each shin, from just below the knee to the ankle, both legs, fully closed."""
    pieces = []
    for sign, side in ((1, 'L'), (-1, 'R')):
        obj = sock_tube(f'{name}{side}', top_z, bottom_z, sign)
        cloth.push_out(obj, np.full(len(obj.data.vertices), 0.012))
        pieces.append(obj)
    return pieces


TOPS = ('blazer', 'sailor', 'tee_fest', 'apron', 'cardigan_long', 'shirt_roll', 'gakuran', 'happi', 'vest')


def build_wardrobe(gender: str) -> None:
    """Drapes the uniform and festival clothes on the resting body, loose enough that no body shape presses through."""
    cast(gender)
    body = bpy.data.objects['body']
    armature = bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    collision = body.modifiers.new('collision', 'COLLISION')
    body.collision.thickness_outer = 0.003
    body.collision.cloth_friction = 12
    m = marks()
    made = [
        top('blazer', 0.95, 0.0, 0.026, 0.04, neck=(0.11, 0.02, 0.09)),
        top('shirt_roll', 0.58, 0.0, 0.02, 0.022),
        bottom('trousers', m['ankle'], 0.016),
    ]
    if gender == 'female':
        made += [
            top('sailor', 0.55, 0.12, 0.018, 0.026, neck=(0.03, 0.014, 0.09)),
            top('tee_fest', 0.32, 0.05, 0.018, 0.03),
            top('apron', 0.0, -0.05, 0.02, 0.045, neck=(0.08, 0.04, 0.075)),
            top('cardigan_long', 1.0, 0.04, 0.03, 0.055, neck=(0.04, 0.01, 0.09)),
            top('happi', 0.2, -0.02, 0.03, 0.05),
            bottom('shorts', m['hip'] - (m['hip'] - m['knee']) * 0.5, 0.02),
            skirt('pleat_skirt', m['knee'] + 0.03, 0.1),
            skirt('sailor_skirt', m['ankle'] + 0.08, 0.05),
        ]
        for skirt_obj in made[-2:]:
            cloth.push_out(skirt_obj, np.full(len(skirt_obj.data.vertices), 0.014))
        cut_open(bpy.data.objects['happi'], 0.022, m['shoulder'] + 0.05)
        made += socks('sock', m['knee'] - 0.02, m['ankle'] + 0.015)
    else:
        made += [
            top('gakuran', 1.0, -0.01, 0.024, 0.03, neck=None),
            top('vest', 0.0, 0.0, 0.012, 0.008, neck=(0.05, 0.022, 0.07)),
            top('apron', 0.0, -0.05, 0.02, 0.045, neck=(0.08, 0.04, 0.075)),
        ]
    for obj in made:
        if obj.name in TOPS:
            unders = [o for o in made if o.name == 'trousers']
            if obj.name == 'vest':
                unders += [o for o in made if o.name == 'shirt_roll']
            if obj.name in ('happi', 'apron'):
                unders += [o for o in made if o.name == 'tee_fest']
            clear_layer(obj, unders)
    made += shoes('shoe', m['ankle'] - 0.008, 0.007)
    body.modifiers.remove(collision)
    for obj in made:
        cloth.carry_weights(obj, 8)
        obj.parent = armature
        obj.modifiers.new('rig', 'ARMATURE').object = armature
        print('S', gender, obj.name, len(obj.data.vertices))
    armature.data.pose_position = 'POSE'
    WORK.mkdir(parents=True, exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(WORK / f'{gender}.blend'))


# --- Lettering --------------------------------------------------------------------------------------------------

def text_mesh(text: str, size: float, extrude: float = 0.0012, bevel: float = 0.0003) -> bpy.types.Object:
    """Converts text to a small extruded mesh, in its own local XY plane facing +Z."""
    bpy.ops.object.text_add()
    obj = bpy.context.object
    obj.data.body = text
    obj.data.font = bpy.data.fonts.load(str(FONT), check_existing=True)
    obj.data.size = size
    obj.data.extrude = extrude
    obj.data.bevel_depth = bevel
    obj.data.resolution_u = 2
    obj.data.bevel_resolution = 1
    obj.data.align_x = 'CENTER'
    obj.data.align_y = 'CENTER'
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.convert(target='MESH')
    return obj


def label_on(text: str, size: float, at: Vector, facing: str, extrude: float = 0.0012, bevel: float = 0.0003) -> bpy.types.Object:
    """Mesh text centred at `at`, lying flat against a surface whose outward normal is `facing`."""
    obj = text_mesh(text, size, extrude, bevel)
    co = rig.positions(obj.data)
    turn = {
        '-Y': np.array(Matrix.Rotation(math.pi / 2, 3, 'X')),
        '+Y': np.array(Matrix.Rotation(-math.pi / 2, 3, 'X')),
        '+Z': np.identity(3),
    }[facing]
    co = co @ turn.T + np.array(at)
    rig.place(obj.data, co)
    return face_outward(obj)


# --- Garment details: real geometry, each a separate piece with its own flat colour -------------------------------

def blazer_details(outfit: Outfit, tie_tint: int, shirt_tint: int = WHITE) -> None:
    """A white shirt seen through the open V, a necktie, two buttons, a breast crest and white cuffs."""
    bones = bpy.data.objects['rig'].data.bones
    _neck, chest = bones['neck'].head_local, bones['chest'].head_local
    front_y = -0.145
    shirt = panel('blazer_shirt', [(-0.048, 0.03), (0.048, 0.03), (0.052, -0.07), (0, -0.14), (-0.052, -0.07)], 0.012,
                  Matrix.Translation((0, front_y, chest.z + 0.06)))
    outfit.add(ride_on(shirt, 'chest'), 'paint', shirt_tint, 0.012)
    knot = Vector((0, front_y - 0.01, chest.z + 0.055))
    tip = Vector((0, front_y - 0.018, chest.z - 0.07))
    outfit.add(ride_on(rod('tie', knot, tip, 0.028, 0.01), 'chest'), 'paint', tie_tint, 0.01)
    outfit.add(ride_on(block('tie_knot', (0.032, 0.02, 0.026), np.array(knot)), 'chest'), 'paint', tie_tint, 0.004)
    for i, dz in enumerate((-0.1, -0.17)):
        outfit.add(ride_on(block(f'blazer_button{i}', (0.012, 0.01, 0.012), np.array([0, front_y - 0.015, chest.z + dz])), 'chest'), 'paint', INK, 0.003)
    crest = panel('crest', [(-0.016, 0), (0.016, 0), (0.016, 0.02), (-0.016, 0.02)], 0.006,
                  Matrix.Translation((0.052, front_y - 0.01, chest.z - 0.06)))
    outfit.add(ride_on(crest, 'chest'), 'paint', GOLD, 0.004)
    cuffs(outfit, shirt_tint)


def sailor_details(outfit: Outfit, trim: int, scarf: int) -> None:
    """The square collar hanging down the back with two white lines, a knotted scarf, and cuffs with a line."""
    bones = bpy.data.objects['rig'].data.bones
    neck, _chest = bones['neck'].head_local, bones['chest'].head_local
    shoulder_x = abs(bones['armL'].head_local.x)
    z0 = neck.z - 0.005
    back = panel('sailor_back', [(-shoulder_x * 0.86, 0), (shoulder_x * 0.86, 0), (shoulder_x * 0.68, -0.17), (-shoulder_x * 0.68, -0.17)], 0.01,
                 Matrix.Translation((0, 0.09, z0)))
    outfit.add(ride_on(back, 'chest'), 'paint', trim, 0.018)
    stripe = panel('sailor_stripe', [(-shoulder_x * 0.8, -0.025), (shoulder_x * 0.8, -0.025), (shoulder_x * 0.63, -0.065), (-shoulder_x * 0.63, -0.065)], 0.012,
                   Matrix.Translation((0, 0.088, z0)))
    outfit.add(ride_on(stripe, 'chest'), 'paint', WHITE, 0.009)
    for sign in (1, -1):
        front = panel(f'sailor_front{sign}', [(0, 0.01), (sign * shoulder_x * 0.52, -0.02), (sign * shoulder_x * 0.26, -0.15), (0, -0.11)], 0.01,
                      Matrix.Translation((0, -0.088, z0)))
        outfit.add(ride_on(front, 'chest'), 'paint', trim, 0.012)
    outfit.add(ride_on(panel('scarf_knot', [(-0.024, 0.02), (0.024, 0.02), (0.017, -0.035), (-0.017, -0.035)], 0.015,
                              Matrix.Translation((0, -0.1, z0 - 0.08))), 'chest'), 'paint', scarf, 0.008)
    outfit.add(ride_on(rod('scarf_tail', Vector((0, -0.095, z0 - 0.09)), Vector((0.012, -0.075, z0 - 0.2)), 0.018, 0.01), 'chest'), 'paint', scarf, 0.006)
    cuffs(outfit, trim)


def gakuran_details(outfit: Outfit) -> None:
    """A standing collar and five gold buttons, real geometry instead of a painted mask."""
    bones = bpy.data.objects['rig'].data.bones
    neck, chest = bones['neck'].head_local, bones['chest'].head_local
    collar = ring_at('gakuran_collar', [(0.001, -0.012), (0.056, -0.01), (0.058, 0.026), (0.001, 0.03)], Vector((0, 0.01, neck.z - 0.01)), Vector((0, 0, 1)), 18)
    outfit.add(ride_on(collar, 'neck'), 'cloth', BLACK_CLOTH, 0.012)
    for i in range(5):
        dz = -0.03 - i * 0.075
        outfit.add(ride_on(lathe(f'gakuran_button{i}', [(0.001, -0.005), (0.013, 0.0), (0.001, 0.005)], np.array([0, -0.145, chest.z + dz]), 0, 1.0, 10), 'chest'),
                   'paint', GOLD, 0.004)


def happi_details(outfit: Outfit, trim: int, belt: int) -> None:
    """Wide collar bands down the open front, a belt, a twisted headband, and 祭 inside a white circle on the back."""
    bones = bpy.data.objects['rig'].data.bones
    neck, _chest = bones['neck'].head_local, bones['chest'].head_local
    m = marks()
    for sign in (1, -1):
        band = panel(f'happi_band{sign}', [(sign * 0.005, 0.02), (sign * 0.04, 0.012), (sign * 0.034, -0.26), (sign * 0.004, -0.25)], 0.014,
                     Matrix.Translation((0, -0.1, neck.z - 0.02)))
        outfit.add(ride_on(band, 'chest'), 'paint', trim, 0.014)
    outfit.add(ride_on(rod('happi_belt', Vector((-0.12, -0.08, m['waist'])), Vector((0.12, -0.08, m['waist'])), 0.028, 0.014), 'hips'), 'paint', belt, 0.012)
    outfit.add(ride_on(block('happi_belt_knot', (0.03, 0.022, 0.05), np.array([0, -0.095, m['waist'] - 0.01])), 'hips'), 'paint', belt, 0.004)
    disc = lathe('happi_disc', [(0.001, 0.0), (0.095, 0.0)], np.array([0, 0, 0]), 0, 1.0, 20)
    co = rig.positions(disc.data) @ np.array(Matrix.Rotation(math.pi / 2, 3, 'X')).T + np.array([0, 0.11, (m['hip'] + m['shoulder']) / 2])
    rig.place(disc.data, co)
    outfit.add(ride_on(face_outward(disc), 'chest'), 'paint', WHITE, 0.012)
    back = co[(np.abs(co[:, 0]) < 0.07) & (co[:, 2] > m['hip']) & (co[:, 2] < m['shoulder'])]
    centre = back.mean(0) if len(back) else np.array([0, 0.12, (m['hip'] + m['shoulder']) / 2])
    text = label_on('祭', 0.095, Vector(centre + np.array([0, 0.014, 0])), '+Y', 0.0012, 0.0002)
    outfit.add(ride_on(text, 'chest'), 'paint', INK, 0.012)


def headband(outfit: Outfit, a: int, b: int) -> None:
    """A twisted cloth hachimaki tied at the back, two colours spiralling around it."""
    centre, r = head_frame()
    band = lathe('headband', [(r * 1.0, r * 0.14), (r * 1.08, r * 0.04), (r * 1.0, r * -0.06)], centre + np.array([0, 0.01, 0]), 0.0, 1.0, 20)
    co = rig.positions(band.data)
    angle = np.arctan2(co[:, 1] - centre[1], co[:, 0])
    twist = (np.sin(angle * 5 + co[:, 2] * 24) > 0).astype(float)
    tint = np.array(kit.srgb(a))[None, :] * (1 - twist[:, None]) + np.array(kit.srgb(b))[None, :] * twist[:, None]
    outfit.add(ride_on(band, 'head'), 'paint', tint, 0.02)
    knot = centre + np.array([0, r * 1.1, r * 0.05])
    outfit.add(ride_on(block('headband_knot', (0.02, 0.016, 0.03), knot), 'head'), 'paint', a, 0.006)
    for dz in (0.0, -0.03):
        outfit.add(ride_on(rod('headband_tail', Vector(knot + [0, 0.01, dz]), Vector(knot + [0, 0.05, dz - 0.05]), 0.012, 0.004), 'head'), 'paint', a, 0.003)


def apron_details(outfit: Outfit, strap: int) -> None:
    """Straps crossing over the shoulders and a patch pocket, real geometry over a loose smock."""
    bones = bpy.data.objects['rig'].data.bones
    m = marks()
    for side, sign in (('L', 1), ('R', -1)):
        shoulder = Vector(bones['arm' + side].head_local)
        waist = Vector((sign * 0.08, -0.06, m['waist']))
        outfit.add(ride_on(rod(f'apron_strap{side}', shoulder, waist, 0.024, 0.008), 'chest'), 'paint', strap, 0.008)
    pocket = panel('apron_pocket', [(-0.055, 0), (0.055, 0), (0.05, -0.08), (-0.05, -0.08)], 0.012,
                   Matrix.Translation((0, -0.1, m['hip'] - 0.01)))
    outfit.add(ride_on(pocket, 'hips'), 'paint', strap, 0.008)
    hem_band(outfit, strap, Vector((0, -0.05, m['crotch'] + 0.04)), 0.21, 'hips')


def jersey_number(outfit: Outfit, number: str, tint: int = WHITE) -> None:
    """A big number on the back of a class T-shirt."""
    m = marks()
    centre = np.array([0, 0.11, (m['hip'] + m['shoulder']) / 2 + 0.02])
    text = label_on(number, 0.1, Vector(centre), '+Y', 0.0012, 0.0002)
    outfit.add(ride_on(text, 'chest'), 'paint', tint, 0.012)


def star_glasses(outfit: Outfit) -> None:
    """Star-shaped sunglasses, a festival novelty."""
    centre, r = head_frame()
    for sign in (1, -1):
        points = []
        at = centre + np.array([sign * r * 0.42, -r * 0.92, r * 0.1])
        for i in range(10):
            a = math.pi / 2 + i * math.pi / 5
            rr = (0.028 if i % 2 == 0 else 0.013)
            points.append((math.cos(a) * rr, math.sin(a) * rr))
        lens = panel(f'star_lens{sign}', points, 0.01, Matrix.Translation(tuple(at)))
        outfit.add(ride_on(lens, 'head'), 'gloss', 0x1B1A22, 0.01)
    outfit.add(ride_on(rod('glasses_bridge', Vector(centre + [r * 0.1, -r * 0.9, r * 0.1]), Vector(centre + [-r * 0.1, -r * 0.9, r * 0.1]), 0.01, 0.006), 'head'),
               'paint', 0x1B1A22, 0.003)


ACCESSORIES = {
    'cardigan_tie': lambda outfit, who: cardigan_tie(outfit, who.get('trim', GREY)),
    'bow_tie': lambda outfit, who: bow_tie(outfit, who.get('trim', INK)),
    'bandana': lambda outfit, who: bandana(outfit, who.get('trim', 0xE8532E)),
    'armband': lambda outfit, who: armband(outfit),
    'headband': lambda outfit, who: headband(outfit, *who.get('headband', (0xC4322E, WHITE))),
    'star_glasses': lambda outfit, who: star_glasses(outfit),
}


def cardigan_tie(outfit: Outfit, tint: int) -> None:
    """A cardigan knotted by its sleeves around the waist, the rest hanging low in front."""
    m = marks()
    shoulder_x = abs(bpy.data.objects['rig'].data.bones['armL'].head_local.x)
    r = shoulder_x * 0.74
    centre = np.array([0, 0.015, m['hip'] - 0.01])
    band = lathe('cardigan_band', [(r * 0.92, -0.008), (r, 0.02), (r * 0.88, 0.038)], centre, 0.0, 1.0, 16)
    outfit.add(ride_on(band, 'hips'), 'paint', tint, 0.02)
    left = centre + np.array([r * 0.8, -0.03, 0.0])
    right = centre + np.array([-r * 0.8, -0.03, 0.0])
    knot = centre + np.array([0.0, -0.09, -0.17])
    outfit.add(ride_on(rod('sleeveL', Vector(left), Vector(knot + Vector((0.016, 0, 0))), 0.022, 0.016), 'hips'), 'paint', tint, 0.01)
    outfit.add(ride_on(rod('sleeveR', Vector(right), Vector(knot + Vector((-0.016, 0, 0))), 0.022, 0.016), 'hips'), 'paint', tint, 0.01)
    outfit.add(ride_on(block('cardigan_knot', (0.03, 0.026, 0.034), np.array(knot), bevel=0.012), 'hips'), 'paint', tint, 0.005)


def bow_tie(outfit: Outfit, tint: int) -> None:
    bones = bpy.data.objects['rig'].data.bones
    at = Vector(bones['neck'].head_local) + Vector((0, -0.05, -0.035))
    for sign in (1, -1):
        wing = block('bow_wing', (0.028, 0.012, 0.022), np.array(at + Vector((sign * 0.018, 0, 0))),
                      Matrix.Rotation(math.radians(sign * 18), 4, 'Z'))
        outfit.add(ride_on(wing, 'neck'), 'paint', tint, 0.006)
    outfit.add(ride_on(block('bow_knot', (0.014, 0.012, 0.016), np.array(at)), 'neck'), 'paint', tint, 0.004)


def bandana(outfit: Outfit, tint: int) -> None:
    centre, r = head_frame()
    band = lathe('bandana', [(r * 1.02, r * 0.22), (r * 1.08, r * 0.1), (r * 1.02, r * -0.02)], centre + np.array([0, 0.01, 0]), 0.0, 1.0, 18)
    outfit.add(ride_on(band, 'head'), 'paint', tint, 0.02)
    knot = centre + np.array([0, r * 1.08, r * 0.08])
    outfit.add(ride_on(block('bandana_knot', (0.022, 0.018, 0.018), knot), 'head'), 'paint', tint, 0.006)


def armband(outfit: Outfit, side: str = 'R') -> None:
    bones = bpy.data.objects['rig'].data.bones
    shoulder, elbow = Vector(bones['arm' + side].head_local), Vector(bones['fore' + side].head_local)
    at = shoulder.lerp(elbow, 0.42)
    band = block('armband', (0.052, 0.046, 0.03), np.array(at))
    outfit.add(ride_on(band, 'arm' + side), 'paint', RED, 0.012)
    text = label_on('実行\n委員', 0.015, at + Vector((0, -0.016, 0)), '-Y', 0.0009, 0.00015)
    outfit.add(ride_on(text, 'arm' + side), 'paint', WHITE, 0.012)


# --- Hand-held props, built in the posed body --------------------------------------------------------------------

def extra_prop(outfit: Outfit, hold: str) -> None:
    if hold in ('phone', 'cone', 'cup', 'tote'):
        people.props(outfit, hold)
        return
    if hold == 'megaphone':
        at = np.array(grip('R'))
        tilt = math.radians(75)
        cone = lathe('megaphone', [(0.014, -0.11), (0.013, -0.09), (0.05, 0.05), (0.052, 0.07)], at, tilt, 1.0, 14)
        outfit.add(cone, 'paint', 0xE8532E, 0.018)
        ring = lathe('megaphone_ring', [(0.052, 0.066), (0.057, 0.07), (0.05, 0.073)], at, tilt, 1.0, 14)
        outfit.add(ring, 'paint', WHITE, 0.006)
        axis = np.array(Matrix.Rotation(tilt, 3, 'X') @ Vector((0, 0, 1)))
        outfit.add(rod('megaphone_handle', Vector(at - axis * 0.1), Vector(at - axis * 0.14), 0.012, 0.028), 'paint', INK, 0.006)
    elif hold == 'tray':
        at = np.array(grip('R')) + np.array([0, -0.015, 0.05])
        tilt = Matrix.Rotation(math.radians(18), 4, 'X')
        outfit.add(block('tray', (0.16, 0.11, 0.008), at, tilt), 'paint', 0xC9A877, 0.02)
        up = np.array(Matrix.Rotation(math.radians(18), 3, 'X') @ Vector((0, 0, 1)))
        for i, (dx, c) in enumerate(((-0.05, 0xF25C54), (0.0, 0x2EA8E8), (0.05, 0xF2C14E))):
            cup = lathe(f'cup{i}', [(0.001, 0.0), (0.018, 0.0), (0.021, 0.034), (0.022, 0.038), (0.001, 0.038)], at + np.array([dx, 0, 0]) + up * 0.016, math.radians(18), 1.0, 10)
            outfit.add(cup, 'gloss', c, 0.008)
    elif hold == 'sign':
        at = np.array(grip('R'))
        top_pt = at + np.array([0, -0.01, 0.46])
        outfit.add(rod('sign_stick', Vector(at), Vector(top_pt), 0.014, 0.014), 'paint', 0x6B4A32, 0.012)
        board_at = top_pt + np.array([0, 0.0, 0.1])
        outfit.add(block('sign_board', (0.19, 0.016, 0.13), board_at), 'paint', WHITE, 0.018)
        text = label_on('文化祭', 0.04, Vector(board_at + np.array([0, -0.01, 0])), '-Y', 0.0014, 0.0002)
        outfit.add(text, 'paint', NAVY, 0.012)


# --- Roster --------------------------------------------------------------------------------------------------

SHARES = {
    'blazer': 0.17, 'gakuran': 0.17, 'sailor': 0.13, 'shirt_roll': 0.14, 'tee_fest': 0.12, 'apron': 0.1,
    'cardigan_long': 0.13, 'happi': 0.13, 'pleat_skirt': 0.13, 'sailor_skirt': 0.15, 'shorts': 0.09, 'trousers': 0.14, 'vest': 0.07,
}

ROSTER: dict[str, dict] = {
    'student_stand_a': {
        'gender': 'female', 'skin': 'fair', 'lips': 0xC25A58, 'iris': 0x3F6A8C, 'hair': 0x19120D, 'style': 'tail',
        'wear': {'sailor': WHITE, 'sailor_skirt': NAVY, 'shoe': 0x2D3350}, 'trim': NAVY, 'scarf': RED,
        'pose': {**RELAXED, 'armL': (-6, 18, 0), 'foreL': (-74, 0, 0), 'armR': (-6, -18, 0), 'foreR': (-74, 0, 0), 'spine': (2, 0, 0), 'head': (-2, 6, 4)},
    },
    'student_stand_b': {
        'gender': 'male', 'skin': 'tan', 'lips': 0xA65A48, 'iris': 0x5A3A22, 'hair': 0x1E1713, 'style': 'crop',
        'wear': {'vest': BLACK_CLOTH, 'shirt_roll': WHITE, 'apron': BLACK_CLOTH, 'trousers': BLACK_CLOTH, 'shoe': INK},
        'accessory': ['bow_tie'], 'hold': 'tray',
        'pose': {**fist('L', 20), 'armR': (-32, -34, 0), 'foreR': (-96, 0, 0), 'armL': (4, 20, 0), 'foreL': (-10, 0, 0), 'spine': (-3, 0, 0), 'head': (3, 0, 0)},
        'hands': {'R': ('hips', (0.17, -0.1, 0.17), (0.3, 1, 0.2), (-0.3, -0.4, 0.9))},
    },
    'student_stand_c': {
        'gender': 'female', 'skin': 'olive', 'lips': 0xB0504C, 'iris': 0x5A3D22, 'hair': 0x1C140F, 'style': 'bun',
        'wear': {'blazer': NAVY, 'pleat_skirt': GREY, 'sock': WHITE, 'shoe': INK}, 'tie': RED, 'hold': 'tote',
        'pose': {**RELAXED, **fist('R', 30), 'hips': (0, -5, 0), 'spine': (0, 6, 0), 'chest': (-2, 4, 0), 'head': (-3, -6, -6)},
    },
    'student_stand_d': {
        'gender': 'male', 'skin': 'olive', 'lips': 0x86483A, 'iris': 0x3A2418, 'hair': 0x120E0B, 'style': 'crop',
        'wear': {'gakuran': BLACK_CLOTH, 'trousers': BLACK_CLOTH, 'shoe': INK}, 'hold': 'phone',
        'pose': {**fist('R', 44), **fist('L', 44), 'spine': (-4, 0, 0), 'neck': (6, 0, 0), 'head': (4, 0, 0)},
        'hands': {'R': ('neck', (-0.07, -0.27, -0.11), (-0.7, 0.1, -1), (0.15, -0.3, 0.9)), 'L': ('neck', (0.07, -0.27, -0.11), (0.7, 0.1, -1), (-0.15, -0.3, 0.9))},
    },
    'student_stand_e': {
        'gender': 'female', 'skin': 'fair', 'lips': 0xC4564F, 'iris': 0x3F7A63, 'hair': 0x241810, 'style': 'tail',
        'wear': {'tee_fest': 0xE8532E, 'pleat_skirt': GREY, 'sock': WHITE, 'shoe': WHITE}, 'number': '7', 'hold': 'sign',
        'accessory': ['headband'], 'headband': (0xE8532E, WHITE),
        'pose': {**fist('L', 24), **fist('R', 70), 'armR': (-150, -8, 0), 'foreR': (-14, 0, 0), 'armL': (0, 14, 0), 'foreL': (-16, 0, 0), 'spine': (4, 0, 0), 'head': (-4, 8, 0)},
        'hands': {'R': ('head', (-0.04, -0.26, 0.44), (-0.2, 0.2, -1), (0.05, -0.2, 1))},
    },
    'student_cheer': {
        'gender': 'male', 'skin': 'tan', 'lips': 0xAA5E4C, 'iris': 0x55703F, 'hair': 0x201712, 'style': 'crop', 'cheers': True,
        'wear': {'shirt_roll': WHITE, 'trousers': BLACK_CLOTH, 'shoe': INK}, 'accessory': ['armband', 'star_glasses'], 'hold': 'megaphone',
        'pose': {**fist('L', 20), 'clavR': (0, 10, 0), 'armR': (-78, -46, 0), 'foreR': (-84, 0, 0), 'spine': (-4, 0, 0), 'chest': (-5, 0, 0), 'head': (-4, 0, 0)},
        'hands': {'R': ('head', (-0.18, -0.22, -0.02), (-0.6, 0.3, -0.8), (0.2, -0.3, 0.9))},
    },
    'student_clap': {
        'gender': 'female', 'skin': 'deep', 'lips': 0x8E3B45, 'iris': 0x3B2415, 'hair': 0x17100F, 'style': 'bun', 'cheers': True,
        'wear': {'tee_fest': 0xE8532E, 'happi': 0x27314F, 'pleat_skirt': BLACK_CLOTH, 'sock': WHITE, 'shoe': WHITE}, 'trim': WHITE,
        'pose': {**fist('L', 8), **fist('R', 8), 'spine': (4, 0, 0), 'chest': (2, 0, 0), 'head': (-6, 0, 0),
                 'armL': (-24, 30, 0), 'foreL': (-100, 0, 0), 'armR': (-24, -30, 0), 'foreR': (-100, 0, 0)},
    },
    'student_sit_a': {
        'gender': 'female', 'skin': 'olive', 'lips': 0xB0504C, 'iris': 0x5A3D22, 'hair': 0x1C140F, 'style': 'tail', 'scale': 0.76,
        'wear': {'tee_fest': 0x2EA8E8, 'shorts': 0xF2C14E, 'sock': WHITE, 'shoe': 0xE8532E}, 'number': '3', 'hold': 'cone',
        'pose': {**SITTING, **fist('R', 54), **fist('L', 20), 'head': (4, 0, -10)},
        'hands': {'R': ('head', (-0.13, -0.22, -0.14), (-0.7, 0, -1), (0.45, -0.3, 0.5)), 'L': ('shinL', (0.0, 0.1, 0.075), (1, 0.4, 0.2), (-0.1, -1, -0.15))},
    },
    'student_sit_b': {
        'gender': 'female', 'skin': 'fair', 'lips': 0xB4685C, 'iris': 0x6B7686, 'hair': 0xD9D3CB, 'style': 'bun',
        'wear': {'cardigan_long': 0xA9788A, 'sailor_skirt': 0x5C5A66, 'shoe': 0x8A5A3C}, 'hold': 'cup',
        'pose': {**SITTING, **fist('R', 50), **fist('L', 24), 'spine': (-2, 0, 0), 'head': (2, 0, 18)},
        'hands': {'R': ('neck', (-0.13, -0.27, -0.17), (-0.8, 0.1, -1), (0.25, -0.9, 0.15)), 'L': ('neck', (0.45, 0.13, -0.16), (0.2, 0.7, -1), (1, 0.05, -0.35))},
    },
    'student_walk_a': {
        'gender': 'female', 'skin': 'tan', 'lips': 0xAA5E4C, 'iris': 0x55703F, 'hair': 0x1E1610, 'style': 'crop',
        'wear': {'tee_fest': 0xF2C14E, 'apron': 0xE4D9C4, 'trousers': 0x3C3F46, 'shoe': WHITE}, 'number': '9',
        'accessory': ['bandana'], 'trim': 0xE8532E, 'pose': RELAXED, 'walks': True,
    },
    'student_walk_b': {
        'gender': 'male', 'skin': 'fair', 'lips': 0xB9695A, 'iris': 0x3B6A8C, 'hair': 0x4F3420, 'style': 'crop',
        'wear': {'blazer': NAVY, 'trousers': GREY, 'shoe': 0xF4F0EA}, 'tie': 0x3E8E4A, 'pose': RELAXED, 'walks': True,
    },
    'student_walk_c': {
        'gender': 'female', 'skin': 'brown', 'lips': 0x8E3B45, 'iris': 0x3B2415, 'hair': 0x17100F, 'style': 'tail',
        'wear': {'sailor': WHITE, 'sailor_skirt': NAVY, 'shoe': 0x2D3350}, 'trim': NAVY, 'scarf': RED, 'pose': RELAXED, 'walks': True,
    },
    'student_walk_d': {
        'gender': 'male', 'skin': 'olive', 'lips': 0xA65A48, 'iris': 0x5A3A22, 'hair': 0x1A130E, 'style': 'crop',
        'wear': {'gakuran': BLACK_CLOTH, 'trousers': BLACK_CLOTH, 'shoe': INK}, 'pose': RELAXED, 'walks': True,
    },
    'student_walk_e': {
        'gender': 'male', 'skin': 'tan', 'lips': 0x86483A, 'iris': 0x3A2418, 'hair': 0x55371F, 'style': 'crop',
        'wear': {'shirt_roll': WHITE, 'trousers': GREY, 'shoe': 0x8A5A3C}, 'accessory': ['cardigan_tie'], 'trim': 0x7C9070,
        'pose': RELAXED, 'walks': True,
    },
    'student_lean': {
        'gender': 'female', 'skin': 'olive', 'lips': 0x8E3B45, 'iris': 0x3B2415, 'hair': 0x19120D, 'style': 'bun',
        'wear': {'blazer': NAVY, 'trousers': GREY, 'shoe': INK}, 'tie': RED,
        'pose': {**fist('L', 40), **fist('R', 40), 'hips': (-12, 0, 0), 'spine': (-3, 0, 0), 'chest': (5, 0, 0), 'neck': (9, 0, 0), 'head': (4, 0, 16),
                 'thighL': (-18, -5, 0), 'shinL': (12, 0, 0), 'footL': (-4, 0, 0), 'thighR': (-8, 6, 0), 'shinR': (4, 0, 0)},
    },
}


def give_smile(body: bpy.types.Object, amount: float = 0.007) -> None:
    """Lifts the corners of the mouth, so a resting face reads as cheerful rather than worried. It is a party."""
    region = np.empty(len(body.data.polygons), dtype=np.int32)
    body.data.attributes['region'].data.foreach_get('value', region)
    mouth = sorted({i for p, r in zip(body.data.polygons, region) if r in (47, 48) for i in p.vertices})
    if not mouth:
        return
    co = rig.positions(body.data)
    lip = co[mouth]
    centre_x = (lip[:, 0].max() + lip[:, 0].min()) / 2
    half_width = np.ptp(lip[:, 0]) / 2 + 1e-4
    corner = np.clip(np.abs(co[mouth, 0] - centre_x) / half_width, 0, 1) ** 2
    co[mouth, 2] += amount * corner
    co[mouth, 1] -= amount * 0.35 * corner
    rig.place(body.data, co)


def wear(name: str) -> Outfit:
    who = ROSTER[name]
    bpy.ops.wm.open_mainfile(filepath=str(WORK / f'{who["gender"]}.blend'))
    armature, body = bpy.data.objects['rig'], bpy.data.objects['body']
    armature.data.pose_position = 'REST'
    outfit = Outfit(name)
    give_smile(body)
    outfit.add(body, 'skin', tint_face(rig.positions(body.data), SKINS[who['skin']], who['lips'], 0xC9604C, who['gender']), 0.34)
    for side in 'LR':
        outfit.add(ride_on(bpy.data.objects['eye' + side], 'head'), 'gloss', eyeball(side, who['iris']), 0.02)
    outfit.add(ride_on(brows(who['hair']), 'head'), 'hair', who['hair'], 0.012)

    long_hair = who['style'] != 'crop'
    volume = 0.02 if long_hair else 0.014
    hair = scalp('hair', volume, 0.55 if long_hair else 0.42, 0.4 if long_hair else 0.52, 0.07 if long_hair else 0.12)
    outfit.add(ride_on(hair, 'head'), 'hair', fold_colour(hair, who['hair']), 0.08)
    if long_hair:
        outfit.add(ride_on(locks(0.014), 'head'), 'hair', who['hair'], 0.06)
    if who['style'] == 'bun':
        outfit.add(ride_on(bun(0.5, 0.8), 'head'), 'hair', who['hair'], 0.03)
    if who['style'] == 'tail':
        outfit.add(ride_on(tail(0.26, 0.45), 'head'), 'hair', who['hair'], 0.035)

    garments = []
    for garment, tint in who['wear'].items():
        if garment == 'shoe':
            for side in 'LR':
                garments.append(bpy.data.objects['shoe' + side])
                outfit.add(garments[-1], 'cloth', tint, 0.03)
                outfit.add(bpy.data.objects['shoeSole' + side], 'rubber', 0xF4EFE4 if tint != 0xF4F0EA else 0xF25C54, 0.012)
            continue
        if garment == 'sock':
            for side in 'LR':
                outfit.add(bpy.data.objects['sock' + side], 'paint', tint, 0.085)
            continue
        obj = bpy.data.objects[garment]
        garments.append(obj)
        outfit.add(obj, 'cloth' if garment == 'tee_fest' or is_neutral_dark(tint) else 'paint', fold_colour(obj, tint), SHARES[garment])
        if garment == 'blazer':
            blazer_details(outfit, who.get('tie', RED))
        elif garment == 'sailor':
            sailor_details(outfit, who.get('trim', NAVY), who.get('scarf', RED))
        elif garment == 'gakuran':
            gakuran_details(outfit)
        elif garment == 'happi':
            happi_details(outfit, who.get('trim', WHITE), 0x1F2A44)
        elif garment == 'apron':
            apron_details(outfit, tint)
        elif garment == 'shirt_roll':
            sleeve_band(outfit, tint, 0.58)
        elif garment == 'cardigan_long':
            cuffs(outfit, tint)
            hem_band(outfit, tint, Vector((0, -0.03, marks()['hip'] + 0.02)), 0.22, 'hips')
        elif garment == 'tee_fest' and 'number' in who:
            jersey_number(outfit, who['number'])
    undress_hidden_skin(garments)

    for accessory in who.get('accessory', []):
        ACCESSORIES[accessory](outfit, who)

    armature.data.pose_position = 'POSE'
    look.strike(armature, who['pose'])
    for side, goal in who.get('hands', {}).items():
        reach(side, goal, 1.07 if who['gender'] == 'male' else 1.0)
    if 'hold' in who:
        extra_prop(outfit, who['hold'])
    return outfit


# --- Mascots -------------------------------------------------------------------------------------------------------

def ball_profile(radius: float, rings: int = 8) -> list[tuple[float, float]]:
    """A sphere's (radius, height) rings for `lathe`, top to bottom."""
    return [(radius * math.sin(t * math.pi), radius * math.cos(t * math.pi)) for t in (i / rings for i in range(rings + 1))]


def pleated_sheet(profile: list[tuple[float, float]], pleats: int, depth: float, sides: int = 36) -> bpy.types.Object:
    """A lathed sheet whose radius ripples by `pleats` around the circumference, the ripple deepening toward the hem."""
    vertices, faces = [], []
    rows = len(profile)
    for j, (r, z) in enumerate(profile):
        fold = depth * (j / (rows - 1)) ** 1.6
        for i in range(sides):
            a = 2 * math.pi * i / sides
            rr = r + fold * math.sin(a * pleats)
            vertices.append((rr * math.cos(a), rr * math.sin(a), z))
    for j in range(rows - 1):
        for i in range(sides):
            a, b = j * sides + i, j * sides + (i + 1) % sides
            faces.append((a, a + sides, b + sides, b))
    return rig.object_from('ghost_sheet', np.array(vertices), faces)


MASCOT_TINTS = {'fox': 0xE8824A, 'fox_cream': 0xF7F0E0, 'daruma': 0xC23A2E, 'ghost': 0xF4F1EA}
MASCOT_POSE = {'thighL': (-4, -6, 0), 'thighR': (-4, 6, 0), 'shinL': (6, 0, 0), 'shinR': (6, 0, 0)}
FOX_POSE = {**MASCOT_POSE, 'armL': (14, 8, -10), 'foreL': (-20, 0, 0), 'armR': (14, -8, 10), 'foreR': (-20, 0, 0)}


def fox_tail(base: np.ndarray) -> tuple[bpy.types.Object, bpy.types.Object]:
    """A bushy tail 0.7 m long, swept up and back from the hips, with a rounder, separate white tip."""
    profile = [(0.022, 0.0), (0.1, 0.18), (0.11, 0.42), (0.09, 0.58)]
    obj = lathe('fox_tail', profile, np.array([0, 0, 0]), 0, 0.85, 14)
    cut.subdivide(obj, 1)
    turn = np.array(Matrix.Rotation(math.radians(-62), 3, 'X'))
    co = rig.positions(obj.data) @ turn.T + base
    rig.place(obj.data, co)
    face_outward(obj)
    tip_at = np.array([0, 0, 0.58]) @ turn.T + base
    tip = lathe('fox_tail_tip', [(0.001, -0.04), (0.08, 0.0), (0.001, 0.08)], tip_at, math.radians(-62), 1.0, 14)
    cut.subdivide(tip, 1)
    return obj, face_outward(tip)


def fox_outfit() -> Outfit:
    """A kigurumi: a 0.62 m round head and a 0.6 m pear body, one continuous orange, never the crowd's dye."""
    cast('female')
    armature = bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    outfit = Outfit('mascot_fox')
    bones = armature.data.bones
    centre, _ = head_frame()
    m = marks()
    orange, cream = MASCOT_TINTS['fox'], MASCOT_TINTS['fox_cream']
    head_r = 0.31
    head_c = np.array([0, 0.0, centre[2] + 0.02])
    head = lathe('fox_head', ball_profile(head_r, 10), head_c, 0, 1.0, 22)
    cut.subdivide(head, 1)
    outfit.add(ride_on(head, 'head'), 'paint', orange, 0.24)
    cheek_r = head_r * 0.72
    cheek_c = head_c + np.array([0, -head_r * 0.5, -head_r * 0.3])
    cheeks = lathe('fox_cheeks', ball_profile(cheek_r, 10), cheek_c, 0, 1.0, 20)
    cut.subdivide(cheeks, 1)
    outfit.add(ride_on(cheeks, 'head'), 'paint', WHITE, 0.07)
    muzzle_at, muzzle_n = on_surface(cheeks, Vector(cheek_c), Vector((0, -1, -0.3)), offset=0.012)
    turn = np.array(muzzle_n.to_track_quat('Z', 'Y').to_matrix())
    muzzle_len = 0.21
    muzzle = lathe('fox_muzzle', [(0.001, 0.0), (0.082, 0.04), (0.075, 0.1), (0.001, muzzle_len)], np.array([0, 0, 0]), 0, 0.82, 16)
    rig.place(muzzle.data, rig.positions(muzzle.data) @ turn.T + np.array(muzzle_at))
    outfit.add(ride_on(face_outward(muzzle), 'head'), 'paint', WHITE, 0.045)
    nose_at = np.array(muzzle_at) + np.array(muzzle_n) * (muzzle_len - 0.015)
    outfit.add(ride_on(block('fox_nose', (0.024, 0.018, 0.018), nose_at, Matrix(turn.tolist()).to_4x4()), 'head'), 'paint', INK, 0.01)
    smile_turn = muzzle_n.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    smile_at = np.array(muzzle_at) + np.array(muzzle_n) * (muzzle_len - 0.05) + np.array([0, 0, -0.03])
    smile = panel('fox_smile', [(-0.052, 0.024), (-0.02, -0.014), (0, -0.03), (0.02, -0.014), (0.052, 0.024), (0.05, 0.036), (0, 0.006), (-0.05, 0.036)], 0.007,
                  Matrix.Translation(smile_at) @ smile_turn)
    outfit.add(ride_on(smile, 'head'), 'paint', INK, 0.014)
    for sign in (1, -1):
        ear_at = Vector(head_c + np.array([sign * head_r * 0.42, 0.05, head_r * 0.66]))
        ear_dir = Vector((sign * 0.5, 0.05, 1.0)).normalized()
        ear = ring_at(f'fox_ear{sign}', [(0.095, 0.0), (0.09, 0.05), (0.055, 0.16), (0.001, 0.25)], ear_at, ear_dir, 14)
        pos = rig.positions(ear.data)
        rel = pos - np.array(ear_at)
        along = rel @ np.array(ear_dir)
        radial = rel - along[:, None] * np.array(ear_dir)
        front = radial @ np.array([0, -1, 0])
        radial_len = np.linalg.norm(radial, axis=1) + 1e-5
        inner = np.clip(front / radial_len, 0, 1) ** 2 * rig.smoothstep(0.02, 0.07, along) * rig.smoothstep(0.24, 0.16, along)
        tint = np.array(kit.srgb(orange))[None, :] * (1 - inner[:, None]) + np.array(kit.srgb(0xF2A0A8))[None, :] * inner[:, None]
        outfit.add(ride_on(ear, 'head'), 'paint', tint, 0.04)
    for sign in (1, -1):
        eye_at, eye_n = on_surface(cheeks, Vector(cheek_c), Vector((sign * 0.5, -1, 0.42)), offset=0.003)
        eye_turn = np.array(eye_n.to_track_quat('Z', 'Y').to_matrix())
        white = lathe(f'fox_eye_white{sign}', [(0.001, 0.0), (0.042, 0.0)], np.array([0, 0, 0]), 0, 1.0, 14)
        rig.place(white.data, rig.positions(white.data) @ eye_turn.T + np.array(eye_at))
        outfit.add(ride_on(face_outward(white), 'head'), 'gloss', WHITE, 0.016)
        iris = lathe(f'fox_eye_iris{sign}', [(0.001, 0.0), (0.03, 0.0)], np.array([0, 0, 0]), 0, 1.0, 12)
        rig.place(iris.data, rig.positions(iris.data) @ eye_turn.T + np.array(eye_at) + np.array(eye_n) * 0.0015)
        outfit.add(ride_on(face_outward(iris), 'head'), 'paint', INK, 0.012)
        for dx, dy, s in ((-0.012, -0.013, 0.008), (0.009, 0.01, 0.005)):
            glint_at = np.array(eye_at) + np.array(eye_n) * 0.0028 + np.array([dx * sign, dy, 0])
            outfit.add(ride_on(block(f'fox_eye_glint{sign}_{s}', (s, 0.002, s), glint_at), 'head'), 'gloss', WHITE, 0.0025)
    body_top_z = centre[2] - head_r * 0.55
    body_bottom_z = max(m['knee'] + 0.1, body_top_z - 0.6)
    body = lathe('fox_body', [
        (head_r * 0.82, body_top_z), (0.27, body_top_z - 0.1), (0.3, body_top_z - 0.3),
        (0.28, body_top_z - 0.46), (0.21, body_bottom_z + 0.05), (0.13, body_bottom_z),
    ], np.array([0, 0.01, 0]), 0, 1.0, 20)
    cut.subdivide(body, 1)
    outfit.add(ride_on(body, 'spine'), 'paint', orange, 0.26)
    belly_c = np.array([0, -0.22, body_top_z - 0.3])
    belly = lathe('fox_belly', ball_profile(0.19, 8), belly_c, 0, 0.55, 16)
    cut.subdivide(belly, 1)
    outfit.add(ride_on(belly, 'spine'), 'paint', cream, 0.1)
    for side, sign in (('L', 1), ('R', -1)):
        shoulder = Vector(bones['arm' + side].head_local)
        along = Vector((sign * 0.72, 0.12, -0.52)).normalized()
        arm_turn = np.array(along.to_track_quat('Z', 'Y').to_matrix())
        arm = lathe(f'fox_arm{side}', [(0.001, 0.0), (0.07, 0.04), (0.075, 0.18), (0.06, 0.24)], np.array([0, 0, 0]), 0, 1.0, 12)
        rig.place(arm.data, rig.positions(arm.data) @ arm_turn.T + np.array(shoulder))
        outfit.add(ride_on(face_outward(arm), 'arm' + side), 'paint', orange, 0.06)
        paw_at = np.array(shoulder) + np.array(along) * 0.26
        outfit.add(ride_on(block(f'fox_paw{side}', (0.09, 0.08, 0.08), paw_at, Matrix(arm_turn.tolist()).to_4x4(), bevel=0.02), 'arm' + side), 'paint', cream, 0.022)
    for side, sign in (('L', 1), ('R', -1)):
        top_pt = Vector((sign * 0.1, 0.0, body_bottom_z + 0.02))
        bottom_pt = Vector((sign * 0.1, 0.0, m['ankle'] + 0.07))
        leg = ring_at(f'fox_leg{side}', [(0.082, 0.0), (0.062, (bottom_pt - top_pt).length)], top_pt, bottom_pt - top_pt)
        outfit.add(ride_on(leg, 'shin' + side), 'paint', orange, 0.04)
    for obj in shoes('fox_paw', m['ankle'] - 0.004, 0.16):
        cloth.carry_weights(obj, 6)
        obj.parent = armature
        obj.modifiers.new('rig', 'ARMATURE').object = armature
        outfit.add(obj, 'rubber' if 'Sole' in obj.name else 'paint', cream, 0.04)
    tail_obj, tail_tip = fox_tail(np.array([0, 0.12, body_bottom_z + 0.12]))
    outfit.add(ride_on(tail_obj, 'hips'), 'paint', orange, 0.06)
    outfit.add(ride_on(tail_tip, 'hips'), 'paint', cream, 0.022)
    neck_at = np.array(bones['neck'].head_local)
    scarf = lathe('fox_scarf', [(0.07, 0.075), (0.1, 0.02), (0.1, -0.05), (0.075, -0.095)], neck_at, 0, 1.0, 18)
    outfit.add(ride_on(scarf, 'neck'), 'paint', RED, 0.03)
    outfit.add(ride_on(lathe('fox_bell', ball_profile(0.06, 6), neck_at + np.array([0, -0.1, -0.1]), 0, 1.0, 12), 'neck'), 'gloss', GOLD, 0.01)
    look.strike(armature, FOX_POSE)
    armature.data.pose_position = 'POSE'
    return outfit


def daruma_outfit() -> Outfit:
    """A round 0.95 m body with a sunk, gold-rimmed face plate, white tights and straw sandals, both legs apart."""
    cast('male')
    armature = bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    outfit = Outfit('mascot_daruma')
    m = marks()
    top_z, bottom_z = m['shoulder'] + 0.2, m['hip'] - 0.1
    shell = lathe('daruma_shell', ball_profile(0.475, 9), np.array([0, 0, (top_z + bottom_z) / 2]), 0, 1.0, 22)
    co = rig.positions(shell.data)
    t = np.clip((co[:, 2] - bottom_z) / (top_z - bottom_z), 0, 1)
    squash = 0.6 + 0.4 * (1 - t) ** 0.7
    co[:, 0] *= squash
    co[:, 1] *= squash
    rig.place(shell.data, co)
    cut.subdivide(shell, 1)
    co = rig.positions(shell.data)
    face_y, face_z = -0.27, top_z - 0.28
    sunk = np.clip(1 - (((co[:, 0]) / 0.21) ** 2 + ((co[:, 2] - face_z) / 0.25) ** 2), 0, 1) ** 0.5
    recess = rig.smoothstep(0.25, 0.7, sunk) * rig.smoothstep(0.03, -0.1, co[:, 1])
    normal = cut.normals_of(shell.data)
    co -= normal * (recess * 0.032)[:, None]
    rig.place(shell.data, co)
    red, white = np.array(kit.srgb(0xC23A2E)), np.array(kit.srgb(0xF4ECD8))
    hem = rig.smoothstep(bottom_z + 0.1, bottom_z, co[:, 2])
    face_mask = rig.smoothstep(0.35, 0.65, sunk) * rig.smoothstep(0.03, -0.1, co[:, 1])
    color = red[None, :] * (1 - hem[:, None]) + white[None, :] * hem[:, None]
    color = color * (1 - face_mask[:, None]) + white[None, :] * face_mask[:, None]
    shade = np.clip(1 - np.abs(co[:, 0]) * 0.2 - (top_z - co[:, 2]) * 0.05, 0.82, 1.08)
    outfit.add(ride_on(shell, 'spine'), 'paint', color * shade[:, None], 0.32)
    rim_segs = 26
    for i in range(rim_segs):
        a, b = 2 * math.pi * i / rim_segs, 2 * math.pi * (i + 1) / rim_segs
        p1 = Vector((0.205 * math.cos(a), face_y - 0.105, face_z + 0.245 * math.sin(a)))
        p2 = Vector((0.205 * math.cos(b), face_y - 0.105, face_z + 0.245 * math.sin(b)))
        outfit.add(ride_on(rod(f'daruma_rim{i}', p1, p2, 0.016, 0.016), 'spine'), 'paint', GOLD, 0.0018)
    for sign in (1, -1):
        brow = panel(f'daruma_brow{sign}', [(sign * 0.012, 0.0), (sign * 0.105, 0.03), (sign * 0.125, 0.014), (sign * 0.09, 0.006), (sign * 0.03, -0.01)], 0.013,
                     Matrix.Translation((0, face_y - 0.11, face_z + 0.088)))
        outfit.add(ride_on(brow, 'spine'), 'paint', INK, 0.014)
        eye_at = np.array([sign * 0.067, face_y - 0.115, face_z + 0.025])
        outfit.add(ride_on(lathe(f'daruma_eye_white{sign}', [(0.001, 0.0), (0.036, 0.0)], eye_at, math.radians(96), 1.0, 14), 'spine'), 'gloss', WHITE, 0.014)
        outfit.add(ride_on(lathe(f'daruma_eye_iris{sign}', [(0.001, 0.0), (0.023, 0.0)], eye_at + np.array([0, -0.004, 0]), math.radians(96), 1.0, 12), 'spine'), 'paint', INK, 0.01)
    stache = panel('daruma_stache', [(-0.095, 0.022), (-0.05, 0.03), (-0.028, 0.0), (0, 0.018), (0.028, 0.0), (0.05, 0.03), (0.095, 0.022), (0.06, -0.014), (0, 0.004), (-0.06, -0.014)], 0.013,
                   Matrix.Translation((0, face_y - 0.105, face_z - 0.048)))
    outfit.add(ride_on(stache, 'spine'), 'paint', INK, 0.014)
    lips = panel('daruma_lips', [(-0.032, 0.012), (0, 0.004), (0.032, 0.012), (0.026, -0.006), (0, -0.002), (-0.026, -0.006)], 0.01,
                 Matrix.Translation((0, face_y - 0.1, face_z - 0.09)))
    outfit.add(ride_on(lips, 'spine'), 'paint', 0xB8373A, 0.008)
    text_at, _ = on_surface(shell, Vector((0, 0, face_z - 0.18)), Vector((0, -1, -0.1)), offset=0.002)
    text = label_on('福', 0.08, text_at, '-Y', 0.0012, 0.0002)
    outfit.add(ride_on(text, 'spine'), 'paint', GOLD, 0.014)
    for sign in (1, -1):
        p1, _ = on_surface(shell, Vector((sign * 0.14, 0, bottom_z + 0.22)), Vector((sign * 0.4, -1, 0.05)), offset=0.002)
        p2, _ = on_surface(shell, Vector((sign * 0.3, 0, bottom_z + 0.38)), Vector((sign * 0.4, -1, 0.3)), offset=0.002)
        line = rod(f'daruma_gold{sign}', p1, p2, 0.016, 0.016)
        outfit.add(ride_on(line, 'spine'), 'paint', GOLD, 0.008)
    for side, sign in (('L', 1), ('R', -1)):
        leg = one_leg(f'daruma_leg{side}', (rig.THIGH, rig.SHIN, rig.ANKLE, *rig.FEET), sign, m['hip'] + 0.02, -1.0)
        cloth.carry_weights(leg, 8)
        leg.parent = armature
        leg.modifiers.new('rig', 'ARMATURE').object = armature
        outfit.add(leg, 'paint', np.tile(kit.srgb(WHITE), (len(leg.data.vertices), 1)), 0.08)
    for obj in shoes('daruma_sandal', m['ankle'] - 0.01, 0.018):
        cloth.carry_weights(obj, 6)
        obj.parent = armature
        obj.modifiers.new('rig', 'ARMATURE').object = armature
        outfit.add(obj, 'rubber' if 'Sole' in obj.name else 'paint', 0xD4B06A, 0.018)
    for side, sign in (('L', 1), ('R', -1)):
        ankle = Vector(bpy.data.objects['rig'].data.bones['foot' + side].head_local)
        strap = ring_at(f'sandal_strap{side}', [(0.001, -0.008), (0.04, -0.006), (0.042, 0.008), (0.001, 0.01)], ankle + Vector((0, 0, 0.026)), Vector((1, 0, 0)))
        outfit.add(ride_on(strap, 'foot' + side), 'paint', 0xD4B06A, 0.006)
    look.strike(armature, MASCOT_POSE)
    armature.data.pose_position = 'POSE'
    return outfit


def ghost_outfit() -> Outfit:
    """A sheet with a rounded top over a head and two raised arms, 12 deep pleats, a hem 0.35 m up showing jeans
    and red sneakers."""
    cast('female')
    armature = bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    outfit = Outfit('mascot_ghost')
    centre, r = head_frame()
    m = marks()
    hem_z = 0.35
    top_z = centre[2] + 0.22
    profile = [
        (0.13, top_z), (0.19, top_z - 0.12), (0.24, centre[2] - 0.05), (0.3, m['shoulder'] - 0.05),
        (0.35, m['shoulder'] - 0.35), (0.4, m['hip']), (0.44, m['knee'] + 0.1), (0.47, hem_z),
    ]
    sheet = pleated_sheet(profile, pleats=12, depth=0.08, sides=36)
    cut.subdivide(sheet, 1)
    co = rig.positions(sheet.data)
    angle = np.arctan2(co[:, 1], co[:, 0])
    low = co[:, 2] < hem_z + 0.12
    wave = 0.05 * np.sin(angle * 5 + 0.7) * rig.smoothstep(hem_z + 0.12, hem_z, co[:, 2])
    co[low, 2] += wave[low]
    rig.place(sheet.data, co)
    white, black = np.array(kit.srgb(WHITE)), np.array(kit.srgb(0x000000))
    tint = np.tile(white, (len(co), 1))
    front = rig.smoothstep(0.03, -0.12, co[:, 1])
    eye_h = centre[2] - 0.01
    for sign in (1, -1):
        eye = np.clip(1 - (((co[:, 0] - sign * 0.065) / 0.08) ** 2 + ((co[:, 2] - eye_h) / 0.055) ** 2), 0, 1)
        share = (rig.smoothstep(0.35, 0.5, eye) * front)[:, None]
        tint = tint * (1 - share) + black[None, :] * share
        cheek = np.clip(1 - (((co[:, 0] - sign * 0.11) / 0.045) ** 2 + ((co[:, 2] - (eye_h - 0.065)) / 0.04) ** 2), 0, 1)
        blush = (rig.smoothstep(0.45, 0.6, cheek) * front)[:, None]
        tint = tint * (1 - blush * 0.55) + np.array(kit.srgb(0xF2A0A8))[None, :] * (blush * 0.55)
    shade = np.clip(1 - np.abs(co[:, 0]) * 0.18 - (top_z - co[:, 2]) * 0.04, 0.82, 1.06)
    outfit.add(ride_on(sheet, 'spine'), 'paint', tint * shade[:, None], 0.56)
    tongue_at, _ = on_surface(sheet, Vector((0, 0, eye_h - 0.15)), Vector((0, -1, -0.15)), offset=0.002)
    tongue_turn = Vector((0, -1, -0.15)).to_track_quat('Z', 'Y').to_matrix().to_4x4()
    tongue = panel('ghost_tongue', [(-0.028, 0.0), (0.028, 0.0), (0.022, -0.032), (0, -0.05), (-0.022, -0.032)], 0.012,
                   Matrix.Translation(tongue_at) @ tongue_turn)
    outfit.add(ride_on(tongue, 'spine'), 'paint', 0xE86E8A, 0.012)
    for sign in (1, -1):
        bump_at = np.array([sign * 0.16, 0.02, m['shoulder'] + 0.04])
        along = Vector((sign * 0.45, 0.25, 0.85)).normalized()
        bump = lathe(f'ghost_arm{sign}', [(0.001, 0.0), (0.1, 0.12), (0.11, 0.3), (0.09, 0.42), (0.1, 0.5)], np.array([0, 0, 0]), 0, 1.0, 14)
        turn = np.array(along.to_track_quat('Z', 'Y').to_matrix())
        rig.place(bump.data, rig.positions(bump.data) @ turn.T + bump_at)
        co_bump = rig.positions(bump.data)
        shade_bump = np.clip(1 - np.abs(co_bump[:, 0] - sign * 0.16) * 0.25, 0.86, 1.02)
        outfit.add(ride_on(face_outward(bump), 'spine'), 'paint', white[None, :] * shade_bump[:, None], 0.1)
        hand_at = bump_at + np.array(along) * 0.5
        drape = lathe(f'ghost_drape{sign}', [(0.001, 0.0), (0.1, -0.02), (0.11, -0.12), (0.09, -0.24), (0.06, -0.34)], np.array([0, 0, 0]), 0, 1.0, 12)
        rig.place(drape.data, rig.positions(drape.data) @ turn.T + hand_at)
        co_drape = rig.positions(drape.data)
        shade_drape = np.clip(1 - np.abs(co_drape[:, 0] - hand_at[0]) * 0.25, 0.86, 1.02)
        outfit.add(ride_on(face_outward(drape), 'spine'), 'paint', white[None, :] * shade_drape[:, None], 0.08)
    for side, sign in (('L', 1), ('R', -1)):
        leg = one_leg(f'ghost_leg{side}', (rig.THIGH, rig.SHIN, rig.ANKLE, *rig.FEET), sign, hem_z - 0.02, -1.0)
        cloth.carry_weights(leg, 8)
        leg.parent = armature
        leg.modifiers.new('rig', 'ARMATURE').object = armature
        outfit.add(leg, 'paint', np.tile(kit.srgb(0x3A5A8C), (len(leg.data.vertices), 1)), 0.07)
    for obj in shoes('ghost_shoe', m['ankle'] - 0.006, 0.02):
        cloth.carry_weights(obj, 6)
        obj.parent = armature
        obj.modifiers.new('rig', 'ARMATURE').object = armature
        outfit.add(obj, 'rubber' if 'Sole' in obj.name else 'paint', 0xD32F2F, 0.03)
    look.strike(armature, {**MASCOT_POSE, 'armL': (-30, 10, -10), 'armR': (-30, -10, 10), 'foreL': (-30, 0, 0), 'foreR': (-30, 0, 0)})
    armature.data.pose_position = 'POSE'
    return outfit


MASCOTS = {'mascot_fox': fox_outfit, 'mascot_daruma': daruma_outfit, 'mascot_ghost': ghost_outfit}


# --- Export ----------------------------------------------------------------------------------------------------

def main() -> None:
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    if 'wardrobe' in args or not (WORK / 'male.blend').exists():
        for gender in ('female', 'male'):
            build_wardrobe(gender)
    all_names = [*ROSTER, *MASCOTS]
    people.PEOPLE.update(ROSTER)
    people.PEOPLE.update({name: {} for name in MASCOTS})
    people.TRIANGLES = TRIANGLES
    names = [a for a in args if a in all_names]
    for name in names or all_names:
        outfit = MASCOTS[name]() if name in MASCOTS else wear(name)
        person = people.freeze(outfit)
        scale = ROSTER.get(name, {}).get('scale')
        if scale:
            co = rig.positions(person.data) * scale
            rig.place(person.data, co)
            co = rig.positions(person.data)
            co[:, 2] -= co[:, 2].min()
            rig.place(person.data, co)
        kit.bake_occlusion([person])
        tint = person.data.color_attributes['Col'].data
        values = np.empty(len(tint) * 4, dtype=np.float32)
        tint.foreach_get('color', values)
        steps = np.tile([255, 255, 255, 48], len(tint))
        tint.foreach_set('color', (np.round(values * steps) / steps).astype(np.float32))
        bpy.ops.wm.save_as_mainfile(filepath=str(WORK / f'{name}.blend'))
        print('S', name, kit.triangles([person])[name], [round(v, 2) for v in person.dimensions])
    if names:
        return
    kit.reset()
    for name in all_names:
        with bpy.data.libraries.load(str(WORK / f'{name}.blend')) as (source, target):
            target.objects = [name]
        person = bpy.data.objects[name]
        bpy.context.scene.collection.objects.link(person)
        for slot in person.material_slots:
            slot.material = kit.material(slot.material.name.split('.')[0])
    kit.export(OUTPUT, [bpy.data.objects[name] for name in all_names])


if __name__ == '__main__':
    main()
