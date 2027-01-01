"""Stage 4: tailoring seams, metric UVs, two packed atlases and the geometry maps the painter needs."""
import heapq
import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import parts
import rig
from coats import COATS, GEAR, UNPAINTED

MAPS = rig.ROOM / 'maps'
SIZE = 512 if rig.DRAFT else 2048
SHADE_SAMPLES = 8 if rig.DRAFT else 40
# Fitting the pieces into each other takes the most time of all, and only the finished textures need the room that it saves.
FIT = 'AABB' if rig.DRAFT else 'CONCAVE'
# Texel budget relative to clothing.
DENSITY = {'liner': 0.35, 'lace': 0.8, 'metal': 0.8, 'sole': 0.8, 'heel': 0.8, 'rubber': 0.7, 'scrunchie': 0.7, 'strap': 0.8, 'neoprene': 0.8,
           'duck': 0.7, 'stud': 0.6, 'crest': 0.7, 'skirt': 0.75, 'chain': 0.35, 'fur': 0.6, 'lens': 1.65}
FACE_DENSITY = 1.75


def coat_of(obj: bpy.types.Object) -> str:
    return COATS[obj.data.attributes['part'].data[0].value]


def graph(mesh: bpy.types.Mesh) -> dict[int, list[tuple[int, int]]]:
    links: dict[int, list[tuple[int, int]]] = {}
    for e in mesh.edges:
        a, b = e.vertices
        links.setdefault(a, []).append((b, e.index))
        links.setdefault(b, []).append((a, e.index))
    return links


def cut_line(mesh: bpy.types.Mesh, links: dict, co: np.ndarray, start: int, goal: int, cost: np.ndarray) -> list[int]:
    """Cheapest edge path between two vertices. `cost` steers it along a natural seam."""
    best, back, queue = {start: 0.0}, {}, [(0.0, start)]
    while queue:
        distance, v = heapq.heappop(queue)
        if v == goal:
            break
        if distance > best[v]:
            continue
        for other, edge in links[v]:
            step = distance + np.linalg.norm(co[v] - co[other]) * (1 + cost[other])
            if step < best.get(other, np.inf):
                best[other], back[other] = step, (v, edge)
                heapq.heappush(queue, (step, other))
    path = []
    while goal != start:
        goal, edge = back[goal]
        path.append(edge)
    return path


def nearest(co: np.ndarray, pool: np.ndarray, target: tuple) -> int:
    weight = np.array([1 if t is not None else 0 for t in target])
    goal = np.array([t if t is not None else 0 for t in target])
    return int(pool[np.argmin((((co[pool] - goal) * weight) ** 2).sum(1))])


def jacket_seams(obj: bpy.types.Object) -> set[int]:
    mesh, links = obj.data, graph(obj.data)
    lying = np.empty(len(mesh.vertices) * 3, dtype=np.float32)
    mesh.attributes['lying'].data.foreach_get('vector', lying)
    co = lying.reshape(-1, 3).astype(float)
    loops = parts.border_loops(obj)
    hem = next(l for l in loops if co[l][:, 2].mean() < 1.03 and abs(co[l][:, 0].mean()) < 0.1)
    neck = max(loops, key=lambda l: co[l][:, 2].mean())
    seams = set()
    everything = np.arange(len(co))
    front = nearest(co, neck, (0, -1, None))
    seams.update(cut_line(mesh, links, co, front, nearest(co, hem, (0, -1, None)), np.abs(co[:, 0]) * 220))
    for side, sign in (('L', 1), ('R', -1)):
        cuff = next(l for l in loops if co[l][:, 0].mean() * sign > 0.2)
        ring = sleeve_ring(co, sign)
        order = [nearest(co, everything, tuple(p)) for p in ring]
        for a, b in zip(order, order[1:] + order[:1]):
            if a != b:
                seams.update(cut_line(mesh, links, co, a, b, np.zeros(len(co))))
        lowest = min(order, key=lambda i: co[i, 2])
        highest = max(order, key=lambda i: co[i, 2])
        under = min(cuff, key=lambda i: co[i, 0] * sign - co[i, 2] * 0.2)
        a, b = co[lowest], co[under]
        axis = (b - a) / np.linalg.norm(b - a)
        off = np.linalg.norm((co - a) - np.outer((co - a) @ axis, axis), axis=1)
        seams.update(cut_line(mesh, links, co, lowest, under, off * 60))
        seams.update(cut_line(mesh, links, co, lowest, nearest(co, hem, (sign, 0.0, None)), np.abs(co[:, 1] - co[lowest, 1] * 0.5) * 40))
        seams.update(cut_line(mesh, links, co, highest, nearest(co, neck, (sign, None, None)), np.zeros(len(co))))
    corner = np.array([loop.vertex_index for loop in mesh.loops])
    mesh.attributes['coat'].data.foreach_set('vector', np.repeat(armhole(co)[corner], 3).astype(np.float32))
    return seams


def vest_seams(obj: bpy.types.Object) -> set[int]:
    """Front opening, sides and shoulders."""
    mesh, co, links = obj.data, rig.positions(obj.data), graph(obj.data)
    loops = parts.border_loops(obj)
    middle = [l for l in loops if abs(co[l][:, 0].mean()) < 0.03]
    hem, neck = min(middle, key=lambda l: co[l][:, 2].mean()), max(middle, key=lambda l: co[l][:, 2].mean())
    seams = set(cut_line(mesh, links, co, nearest(co, neck, (0, -1, None)), nearest(co, hem, (0, -1, None)), np.abs(co[:, 0]) * 220))
    for sign in (1, -1):
        hole = next(l for l in loops if co[l][:, 0].mean() * sign > 0.03)
        lowest, highest = min(hole, key=lambda i: co[i, 2]), max(hole, key=lambda i: co[i, 2])
        seams.update(cut_line(mesh, links, co, lowest, nearest(co, hem, (sign, 0.0, None)), np.abs(co[:, 1] - co[lowest, 1] * 0.5) * 40))
        seams.update(cut_line(mesh, links, co, highest, nearest(co, neck, (sign, None, None)), np.zeros(len(co))))
    return seams


def armhole(co: np.ndarray) -> np.ndarray:
    """Metres from a tilted plane through the shoulder and armpit, positive on the sleeves."""
    return (np.abs(co[:, 0]) - 0.128) * 0.93 + (co[:, 2] - 1.2) * 0.36


def sleeve_ring(co: np.ndarray, sign: int) -> np.ndarray:
    """Armhole outline: where the plane of `armhole` meets the cloth."""
    band = co[(np.abs(armhole(co)) < 0.007) & (co[:, 0] * sign > 0.06) & (co[:, 2] > 1.09)]
    middle = band.mean(0)
    up = np.array([-sign * 0.36, 0, 0.93])
    angle = np.arctan2(band[:, 1] - middle[1], (band - middle) @ up)
    ring = []
    for a in np.linspace(-np.pi, np.pi, 14, endpoint=False):
        gap = np.abs(np.angle(np.exp(1j * (angle - a))))
        ring.append(band[gap.argmin()])
    return np.array(ring)


def shorts_seams(obj: bpy.types.Object) -> set[int]:
    mesh, co, links = obj.data, rig.positions(obj.data), graph(obj.data)
    loops = parts.border_loops(obj)
    waist = max(loops, key=lambda l: co[l][:, 2].mean())
    everything = np.arange(len(co))
    low = everything[np.abs(co[:, 0]) < 0.012]
    crotch = int(low[np.argmin(co[low, 2])])
    seams = set()
    for sign in (1, -1):
        leg = next(l for l in loops if l is not waist and co[l][:, 0].mean() * sign > 0)
        inner = nearest(co, leg, (0, -0.02, None))
        seams.update(cut_line(mesh, links, co, crotch, inner, np.abs(co[:, 1] + 0.02) * 40))
        seams.update(cut_line(mesh, links, co, nearest(co, waist, (sign, -0.02, None)), nearest(co, leg, (sign, -0.02, None)), np.abs(co[:, 1] + 0.02) * 40))
    return seams


def unwrap(obj: bpy.types.Object, seams: set[int]) -> None:
    mesh = obj.data
    while mesh.uv_layers:
        mesh.uv_layers.remove(mesh.uv_layers[0])
    mesh.uv_layers.new(name='UVMap')
    flags = np.zeros(len(mesh.edges), dtype=bool)
    flags[list(seams)] = True
    mesh.edges.foreach_set('use_seam', flags)
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.unwrap(method='ANGLE_BASED', margin=0.01)
    bpy.ops.object.mode_set(mode='OBJECT')


def metric(obj: bpy.types.Object, factor: float, faces: np.ndarray | None = None) -> None:
    """Scales UVs so that one unit is one metre of surface, then applies a texel density factor."""
    mesh = obj.data
    layer = mesh.uv_layers['UVMap'].data
    uv = np.empty(len(layer) * 2, dtype=np.float32)
    layer.foreach_get('uv', uv)
    uv = uv.reshape(-1, 2)
    solid = flat = 0.0
    for polygon in mesh.polygons:
        if faces is not None and not faces[polygon.index]:
            continue
        ring = uv[list(polygon.loop_indices)]
        solid += polygon.area
        flat += abs(np.dot(ring[:, 0], np.roll(ring[:, 1], -1)) - np.dot(ring[:, 1], np.roll(ring[:, 0], -1))) / 2
    scale = np.sqrt(solid / max(flat, 1e-12)) * factor
    corners = np.ones(len(uv), dtype=bool)
    if faces is not None:
        corners[:] = False
        for polygon in mesh.polygons:
            if faces[polygon.index]:
                corners[list(polygon.loop_indices)] = True
    uv[corners] *= scale
    layer.foreach_set('uv', uv.ravel())


def metres_per_unit(obj: bpy.types.Object) -> float:
    """Size of the whole atlas in the scale of the clothes. The game tiles the weave of the fabric with it."""
    uv = np.empty(len(obj.data.loops) * 2, dtype=np.float32)
    obj.data.uv_layers['UVMap'].data.foreach_get('uv', uv)
    uv = uv.reshape(-1, 2)
    flat = sum(abs(np.dot(r[:, 0], np.roll(r[:, 1], -1)) - np.dot(r[:, 1], np.roll(r[:, 0], -1))) / 2 for r in (uv[list(p.loop_indices)] for p in obj.data.polygons))
    return float(np.sqrt(sum(p.area for p in obj.data.polygons) / flat))


def tag_seams(obj: bpy.types.Object, seams: set[int]) -> np.ndarray:
    """Dense samples along the seams: position and distance walked, for drawing stitches."""
    co = rig.positions(obj.data)
    # The cuts follow the edges of the mesh, but a sewing machine runs straight.
    along = np.array([obj.data.edges[index].vertices[:] for index in seams])
    neighbours = np.bincount(along.ravel(), minlength=len(co))
    inner = np.nonzero(neighbours == 2)[0]
    for _ in range(30):
        total = np.zeros_like(co)
        np.add.at(total, along[:, 0], co[along[:, 1]])
        np.add.at(total, along[:, 1], co[along[:, 0]])
        co[inner] = (co[inner] + total[inner] / 2) / 2
    samples = []
    walked = 0.0
    for index in seams:
        a, b = (co[i] for i in obj.data.edges[index].vertices)
        length = np.linalg.norm(b - a)
        steps = max(2, int(length / 0.0008))
        for t in np.linspace(0, 1, steps, endpoint=False):
            samples.append((*(a + (b - a) * t), walked + length * t))
        walked += length
    return np.array(samples)


def pack(objects: list[bpy.types.Object]) -> None:
    bpy.ops.object.select_all(action='DESELECT')
    for obj in objects:
        obj.data.uv_layers.active = obj.data.uv_layers['UVMap']
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True, rotate_method='ANY', scale=True, margin_method='FRACTION', margin=0.0022, shape_method=FIT)
    bpy.ops.object.mode_set(mode='OBJECT')


def bake(name: str, objects: list[bpy.types.Object], occluders: list[bpy.types.Object]) -> None:
    """Writes position, normal, coat, part and occlusion as float arrays."""
    copies = []
    for obj in objects:
        copy = bpy.data.objects.new('bake', obj.data.copy())
        bpy.context.scene.collection.objects.link(copy)
        copies.append(copy)
    target = parts.join('bake_' + name, copies)
    target.data.materials.clear()
    mat = bpy.data.materials.new('bake_' + name)
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    nodes.clear()
    output, emit = nodes.new('ShaderNodeOutputMaterial'), nodes.new('ShaderNodeEmission')
    links.new(emit.outputs[0], output.inputs['Surface'])
    geometry = nodes.new('ShaderNodeNewGeometry')
    coat, part = nodes.new('ShaderNodeAttribute'), nodes.new('ShaderNodeAttribute')
    coat.attribute_name, part.attribute_name = 'coat', 'part'
    # Shift ids by one so that zero means an uncovered texel.
    shifted = nodes.new('ShaderNodeMath')
    shifted.inputs[1].default_value = 1
    links.new(part.outputs['Fac'], shifted.inputs[0])
    texture = nodes.new('ShaderNodeTexImage')
    nodes.active = texture
    target.data.materials.append(mat)
    target.data.polygons.foreach_set('material_index', np.zeros(len(target.data.polygons), dtype=np.int32))

    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.render.bake.margin = 6
    scene.render.bake.margin_type = 'EXTEND'
    bpy.ops.object.select_all(action='DESELECT')
    target.select_set(True)
    bpy.context.view_layer.objects.active = target
    sources = {'position': geometry.outputs['Position'], 'normal': geometry.outputs['Normal'], 'coat': coat.outputs['Vector'], 'part': shifted.outputs['Value']}
    for kind in (*sources, 'occlusion'):
        image = bpy.data.images.new(f'{name}_{kind}', SIZE, SIZE, alpha=True, float_buffer=True)
        image.generated_color = (0, 0, 0, 0)
        image.colorspace_settings.name = 'Non-Color'
        texture.image = image
        for link in list(emit.inputs['Color'].links):
            links.remove(link)
        if kind == 'occlusion':
            for obj in bpy.data.objects:
                obj.hide_render = obj not in occluders and obj is not target
            for obj in objects:
                obj.hide_render = True
            scene.cycles.samples = SHADE_SAMPLES
            scene.world = scene.world or bpy.data.worlds.new('world')
            scene.world.light_settings.distance = 0.09
            bpy.ops.object.bake(type='AO')
        else:
            scene.cycles.samples = 1
            links.new(sources[kind], emit.inputs['Color'])
            scene.render.bake.margin = 0 if kind == 'part' else 6
            bpy.ops.object.bake(type='EMIT')
        pixels = np.empty(SIZE * SIZE * 4, dtype=np.float32)
        image.pixels.foreach_get(pixels)
        pixels = pixels.reshape(SIZE, SIZE, 4)[::-1]
        if kind == 'part':
            np.save(MAPS / f'{name}_part.npy', pixels[..., 0] - 1)
            np.save(MAPS / f'{name}_mask.npy', pixels[..., 0] > 0.5)
        else:
            np.save(MAPS / f'{name}_{kind}.npy', pixels[..., 0] if kind == 'occlusion' else pixels[..., :3])
        bpy.data.images.remove(image)
    bpy.data.objects.remove(target)


def main() -> None:
    MAPS.mkdir(parents=True, exist_ok=True)
    rig.load('dressed')
    armature = bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    mirrored = [o for o in bpy.data.objects if '.mirror' in o.name]
    meshes = [o for o in bpy.data.objects if o.type == 'MESH' and o not in mirrored and o.name not in ('eyeL', 'eyeR')]
    body = bpy.data.objects['body']
    # Suits were unwrapped while they were cut. The simulated garments get their tailoring seams here.
    for name, find_seams in (('jacket', jacket_seams), ('vest', vest_seams), ('shorts', shorts_seams)):
        garment = bpy.data.objects.get(name)
        if garment:
            seams = find_seams(garment)
            np.save(MAPS / f'{name}_seams.npy', tag_seams(garment, seams))
            unwrap(garment, seams)

    for obj in meshes:
        coat = coat_of(obj)
        if coat in UNPAINTED:
            continue
        if obj is body:
            centres = np.array([p.center[2] for p in body.data.polygons])
            face = centres > 1.36
            metric(body, FACE_DENSITY, face)
            metric(body, 1.0, ~face)
        elif 'UVMap' not in obj.data.uv_layers or coat == 'glove':
            # Cut from the body, so its islands already exist but at another scale.
            metric(obj, 1.0)
        else:
            metric(obj, DENSITY.get(coat, 1.0))
    wear = [o for o in meshes if coat_of(o) not in GEAR + UNPAINTED]
    gear = [o for o in meshes if coat_of(o) in GEAR]
    pack(wear)
    pack(gear)
    armature['metres'] = metres_per_unit(max(wear, key=lambda o: sum(p.area for p in o.data.polygons)))
    bake('wear', wear, meshes + mirrored)
    bake('gear', gear, meshes + mirrored)
    armature.data.pose_position = 'POSE'
    print('S packed', len(wear), 'wear', len(gear), 'gear')
    rig.save('packed')


if __name__ == '__main__':
    main()
