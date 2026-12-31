import math
import subprocess
import sys
from collections.abc import Callable, Sequence
from pathlib import Path

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector

ART = Path(__file__).parent
TEXTURES = ART.parent / 'src' / 'assets' / 'tex'
ASSETS = ART.parent / 'src' / 'assets'
PACKER = ART.parent / 'node_modules' / '.bin' / 'gltfpack'
# How far the surface may move in the light copies for phones, relative to the largest object in the file.
# Sealife spans a tiny lanternfish and an 8 m whale shark in one file; the tolerance is absolute (a share
# of the largest object), so it has to be small enough that the smallest objects survive simplification.
LITE_ERROR = {'shops': 0.003, 'props': 0.003, 'rides': 0.002, 'track': 0.003, 'people': 0.008, 'skater': 0.002, 'spats': 0.012, 'school': 0.003, 'brooklyn': 0.003, 'skyline': 0.002, 'resort': 0.003, 'festival': 0.002, 'oceanarium': 0.002, 'autumn': 0.003, 'students': 0.008, 'aquarium': 0.003, 'sealife': 0.0004, 'gadgets': 0.003}
LITE_SHARE = 0.25

# Metres covered by one repeat of each tiling texture. The runtime uses the same table.
TILE = {
    'planks': 2.1, 'timber': 1.0, 'siding': 2.4, 'plaster': 2.0, 'court': 3.0, 'metal': 2.0, 'corrugated': 1.2,
    'bark': 1.2, 'sand': 2.0, 'denim': 0.55, 'leather': 0.35, 'weave': 0.06,
    # Atlases use plain 0..1 UVs. `leaf` has alpha.
    'signs': 1.0, 'leaf': 1.0,
}
# Untextured finishes. Values are (roughness, metallic, emission strength for previews).
PLAIN = {
    'paint': (0.42, 0.0, 0.0), 'chrome': (0.18, 1.0, 0.0), 'steel': (0.38, 1.0, 0.0), 'rubber': (0.7, 0.0, 0.0),
    'cloth': (0.85, 0.0, 0.0), 'skin': (0.55, 0.0, 0.0), 'hair': (0.5, 0.0, 0.0), 'gloss': (0.16, 0.0, 0.0), 'glass': (0.05, 0.0, 0.0),
    'neon': (0.4, 0.0, 6.0), 'lamp': (0.4, 0.0, 5.0), 'window': (0.3, 0.0, 1.6),
    'jelly': (0.08, 0.0, 0.3), 'scales': (0.24, 0.35, 0.0), 'hide': (0.4, 0.0, 0.0), 'spotted': (0.4, 0.0, 0.0),
}
# Untextured finishes that read UVs all the same: the game draws the dots of the whale shark along them.
MAPPED = {'spotted'}

Color = tuple[float, float, float]
Point = Sequence[float]


def srgb(value: int) -> Color:
    """Hex colour to scene-linear, the space vertex colours are stored in."""
    channels = ((value >> 16) & 255, (value >> 8) & 255, value & 255)
    return tuple((c / 255 / 12.92) if c <= 10 else ((c / 255 + 0.055) / 1.055) ** 2.4 for c in channels)


def reset() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)


def tile(name: str) -> float:
    """Metres per repeat. Further atlases are called `<file>_signs` and `<file>_leaf`, after the model file that uses them."""
    return 1.0 if name.endswith(('_signs', '_leaf')) else TILE[name]


def material(name: str) -> bpy.types.Material:
    """Preview shader for a finish. Only the name travels to the game."""
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    shader = next(n for n in nodes if n.type == 'BSDF_PRINCIPLED')
    tint = nodes.new('ShaderNodeVertexColor')
    tint.layer_name = 'Col'
    if name in PLAIN:
        rough, metal, glow = PLAIN[name]
        links.new(tint.outputs['Color'], shader.inputs['Base Color'])
        shader.inputs['Roughness'].default_value = rough
        shader.inputs['Metallic'].default_value = metal
        if glow:
            links.new(tint.outputs['Color'], shader.inputs['Emission Color'])
            shader.inputs['Emission Strength'].default_value = glow
        return mat
    coordinates = nodes.new('ShaderNodeUVMap')
    mapping = nodes.new('ShaderNodeMapping')
    mapping.inputs['Scale'].default_value = (1 / tile(name),) * 3
    links.new(coordinates.outputs['UV'], mapping.inputs['Vector'])

    def image(suffix: str, data: bool) -> bpy.types.Node:
        node = nodes.new('ShaderNodeTexImage')
        node.image = bpy.data.images.load(str(next(TEXTURES.glob(f'{name}_{suffix}.*'))), check_existing=True)
        node.image.colorspace_settings.name = 'Non-Color' if data else 'sRGB'
        links.new(mapping.outputs['Vector'], node.inputs['Vector'])
        return node

    if list(TEXTURES.glob(f'{name}_c.*')):
        picture = image('c', False)
        if name.endswith('leaf'):
            links.new(picture.outputs['Alpha'], shader.inputs['Alpha'])
        mix = nodes.new('ShaderNodeMix')
        mix.data_type, mix.blend_type = 'RGBA', 'MULTIPLY'
        mix.inputs['Factor'].default_value = 1
        sockets = [s for s in mix.inputs if s.type == 'RGBA']
        links.new(picture.outputs['Color'], sockets[0])
        links.new(tint.outputs['Color'], sockets[1])
        links.new(next(s for s in mix.outputs if s.type == 'RGBA'), shader.inputs['Base Color'])
    else:
        links.new(tint.outputs['Color'], shader.inputs['Base Color'])
    if not list(TEXTURES.glob(f'{name}_n.*')):
        return mat
    split = nodes.new('ShaderNodeSeparateColor')
    join = nodes.new('ShaderNodeCombineColor')
    normal = nodes.new('ShaderNodeNormalMap')
    normal.uv_map = 'UVMap'
    links.new(image('n', True).outputs['Color'], split.inputs['Color'])
    links.new(split.outputs['Red'], join.inputs['Red'])
    links.new(split.outputs['Green'], join.inputs['Green'])
    join.inputs['Blue'].default_value = 1
    links.new(join.outputs['Color'], normal.inputs['Color'])
    links.new(normal.outputs['Normal'], shader.inputs['Normal'])
    links.new(split.outputs['Blue'], shader.inputs['Roughness'])
    return mat


class Build:
    """Accumulates parts of one object. Every part has a finish, a tint and metre-scale UVs."""

    def __init__(self, name: str) -> None:
        self.name = name
        self.bm = bmesh.new()
        self.uv = self.bm.loops.layers.uv.new('UVMap')
        self.tint = self.bm.loops.layers.float_color.new('Col')
        self.slots: list[str] = []
        self.frame = Matrix.Identity(4)

    def _slot(self, finish: str) -> int:
        if finish not in self.slots:
            self.slots.append(finish)
        return self.slots.index(finish)

    def _paint(self, faces: Sequence[bmesh.types.BMFace], finish: str, tint: Color, smooth: bool,
               matrix: Matrix, project: bool = True, grain: int = 0) -> None:
        """`grain` is the local axis that directional textures (timber, planks, siding) run along."""
        slot = self._slot(finish)
        for face in faces:
            face.material_index = slot
            face.smooth = smooth
            axis = max(range(3), key=lambda i: abs(face.normal[i]))
            for loop in face.loops:
                loop[self.tint] = (*tint, 1)
                if project:
                    a, b = (i for i in range(3) if i != axis)
                    if b == grain:
                        a, b = b, a
                    loop[self.uv].uv = (loop.vert.co[a], loop.vert.co[b])
        vertices = {v for face in faces for v in face.verts}
        bmesh.ops.transform(self.bm, matrix=self.frame @ matrix, verts=list(vertices))

    def box(self, finish: str, tint: Color, center: Point, size: Point, bevel: float = 0.012,
            rotate: Point = (0, 0, 0), segments: int = 2, dense: float = 0.0) -> None:
        """Bevelled box. `dense` splits edges longer than that many metres, for vertex occlusion."""
        before = set(self.bm.faces)
        result = bmesh.ops.create_cube(self.bm, size=1)
        bmesh.ops.scale(self.bm, vec=Vector(size), verts=result['verts'])
        edges = list({e for v in result['verts'] for e in v.link_edges})
        if dense:
            for axis in range(3):
                run = [e for e in {e for f in self.bm.faces if f not in before for e in f.edges}
                       if abs((e.verts[0].co - e.verts[1].co)[axis]) > 0.9 * size[axis]]
                cuts = int(size[axis] / dense)
                if cuts > 0:
                    bmesh.ops.subdivide_edges(self.bm, edges=run, cuts=cuts, use_grid_fill=True)
            edges = [e for f in self.bm.faces if f not in before for e in f.edges if e.calc_face_angle(0) > 0.5]
            edges = list(set(edges))
        bevel = min(bevel, min(size) * 0.45)
        if bevel > 0:
            bmesh.ops.bevel(self.bm, geom=edges, offset=bevel, segments=segments, profile=0.5, affect='EDGES', clamp_overlap=True)
        self.bm.normal_update()
        faces = [f for f in self.bm.faces if f not in before]
        grain = max(range(3), key=lambda i: size[i])
        self._paint(faces, finish, tint, True, Matrix.Translation(Vector(center)) @ Euler(rotate).to_matrix().to_4x4(), grain=grain)

    def loft(self, finish: str, tint: Color, rings: Sequence[Sequence[Point]], caps: bool = True, smooth: bool = True,
             closed: bool = True, tints: Sequence[Color] | None = None) -> None:
        """Skins consecutive rings of equal length. UV runs along the ring (u) and the sweep (v)."""
        rows = [[self.bm.verts.new(Vector(p)) for p in ring] for ring in rings]
        count = len(rows[0])
        span = count if closed else count - 1
        along = 0.0
        faces = []
        for i in range(len(rows) - 1):
            step = (sum((rows[i + 1][j].co - rows[i][j].co).length for j in range(count))) / count
            around = 0.0
            for j in range(span):
                k = (j + 1) % count
                width = ((rows[i][k].co - rows[i][j].co).length + (rows[i + 1][k].co - rows[i + 1][j].co).length) / 2
                face = self.bm.faces.new((rows[i][j], rows[i][k], rows[i + 1][k], rows[i + 1][j]))
                for loop, uv in zip(face.loops, ((around, along), (around + width, along), (around + width, along + step), (around, along + step))):
                    loop[self.uv].uv = uv
                faces.append(face)
                around += width
            along += step
        if caps and closed and count > 2:
            for row, flip in ((rows[0], True), (rows[-1], False)):
                face = self.bm.faces.new(list(reversed(row)) if flip else row)
                for loop in face.loops:
                    loop[self.uv].uv = loop.vert.co.xy
                faces.append(face)
        self.bm.normal_update()
        self._paint(faces, finish, tint, smooth, Matrix.Identity(4), project=False)
        if tints:
            level = {v: tints[i] for i, row in enumerate(rows) for v in row}
            for face in faces:
                for loop in face.loops:
                    loop[self.tint] = (*level[loop.vert], 1)

    def lathe(self, finish: str, tint: Color, profile: Sequence[tuple[float, float]], center: Point = (0, 0, 0),
              steps: int = 20, axis: str = 'Z', caps: bool = True) -> None:
        """Revolves (radius, height) pairs around an axis through `center`."""
        turn = {'Z': Matrix.Identity(3), 'X': Matrix.Rotation(math.pi / 2, 3, 'Y'), 'Y': Matrix.Rotation(-math.pi / 2, 3, 'X')}[axis]
        rings = [[Vector(center) + turn @ Vector((r * math.cos(a), r * math.sin(a), h))
                  for a in (2 * math.pi * i / steps for i in range(steps))] for r, h in profile]
        self.loft(finish, tint, rings, caps)

    def tube(self, finish: str, tint: Color, path: Sequence[Point], radius: float | Callable[[float], float],
             steps: int = 10, caps: bool = True) -> None:
        """Sweeps a circle along a polyline with a rotation-minimising frame."""
        points = [Vector(p) for p in path]
        tangents = [(points[min(i + 1, len(points) - 1)] - points[max(i - 1, 0)]).normalized() for i in range(len(points))]
        side = tangents[0].orthogonal().normalized()
        rings = []
        for i, (point, tangent) in enumerate(zip(points, tangents)):
            if i:
                side = (tangents[i - 1].rotation_difference(tangent) @ side).normalized()
            up = tangent.cross(side)
            r = radius(i / (len(points) - 1)) if callable(radius) else radius
            rings.append([point + (side * math.cos(a) + up * math.sin(a)) * r for a in (2 * math.pi * k / steps for k in range(steps))])
        self.loft(finish, tint, rings, caps)

    def slab(self, finish: str, tint: Color, outline: Sequence[tuple[float, float]], depth: float, center: Point = (0, 0, 0),
             rotate: Point = (0, 0, 0), bevel: float = 0.008) -> None:
        """Extrudes a counterclockwise XZ outline along Y. Good for signs, brackets and gables."""
        before = set(self.bm.faces)
        front = [self.bm.verts.new((x, -depth / 2, z)) for x, z in outline]
        back = [self.bm.verts.new((x, depth / 2, z)) for x, z in outline]
        self.bm.faces.new(front)
        self.bm.faces.new(list(reversed(back)))
        for i in range(len(outline)):
            k = (i + 1) % len(outline)
            self.bm.faces.new((front[k], front[i], back[i], back[k]))
        if bevel:
            rim = [e for f in self.bm.faces if f not in before for e in f.edges if abs(e.verts[0].co.y - e.verts[1].co.y) < 1e-6]
            bmesh.ops.bevel(self.bm, geom=list(set(rim)), offset=bevel, segments=2, profile=0.5, affect='EDGES', clamp_overlap=True)
        self.bm.normal_update()
        faces = [f for f in self.bm.faces if f not in before]
        self._paint(faces, finish, tint, True, Matrix.Translation(Vector(center)) @ Euler(rotate).to_matrix().to_4x4())

    def quad(self, finish: str, tint: Color, corners: Sequence[Point], uv: Sequence[tuple[float, float]] | None = None) -> None:
        """Single flat face, counterclockwise from its visible side. Pass `uv` for atlas graphics."""
        face = self.bm.faces.new([self.bm.verts.new(Vector(p)) for p in corners])
        self.bm.normal_update()
        self._paint([face], finish, tint, False, Matrix.Identity(4), project=uv is None)
        for loop, value in zip(face.loops, uv or ()):
            loop[self.uv].uv = value

    def finish(self, parent: bpy.types.Object | None = None, sharp: float = 40) -> bpy.types.Object:
        """Creates the object with area-weighted normals, split where faces meet above `sharp` degrees."""
        bmesh.ops.remove_doubles(self.bm, verts=self.bm.verts, dist=1e-5)
        mesh = bpy.data.meshes.new(self.name)
        self.bm.to_mesh(mesh)
        self.bm.free()
        for slot in self.slots:
            mesh.materials.append(material(slot))
        mesh.set_sharp_from_angle(angle=math.radians(sharp))
        obj = bpy.data.objects.new(self.name, mesh)
        bpy.context.scene.collection.objects.link(obj)
        weighted = obj.modifiers.new('normals', 'WEIGHTED_NORMAL')
        weighted.keep_sharp = True
        obj.parent = parent
        return obj


def bake_occlusion(objects: Sequence[bpy.types.Object], distance: float = 1.6, samples: int = 48, floor: bool = True) -> None:
    """Bakes ambient occlusion into the alpha of `Col`. Occluders are everything visible to render."""
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = samples
    scene.cycles.device = 'CPU'
    scene.world = scene.world or bpy.data.worlds.new('world')
    scene.world.light_settings.distance = distance
    ground = None
    if floor:
        bpy.ops.mesh.primitive_plane_add(size=80, location=(0, 0, -0.002))
        ground = bpy.context.object
    for obj in objects:
        bpy.ops.object.select_all(action='DESELECT')
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        for modifier in list(obj.modifiers):
            bpy.ops.object.modifier_apply(modifier=modifier.name)
        mesh = obj.data
        target = mesh.color_attributes.new('occlusion', 'FLOAT_COLOR', 'CORNER')
        mesh.color_attributes.active_color = target
        bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
        tint = mesh.color_attributes['Col']
        shade = mesh.color_attributes['occlusion']
        for a, b in zip(tint.data, shade.data):
            r, g, b_, _ = a.color
            a.color = (r, g, b_, b.color[0])
        mesh.color_attributes.remove(shade)
        mesh.color_attributes.active_color = mesh.color_attributes['Col']
    if ground:
        bpy.data.objects.remove(ground)


def pack(raw: Path, path: Path, position_bits: int = 14, normal_bits: int = 8) -> None:
    """Quantises and compresses a GLB, and writes a `_lite` copy for phones.

    Positions and UVs stay in floats, because the runtime merges and simplifies them.
    """
    settings = ['-cz', '-kn', '-km', '-ke', '-kv', '-vpf', '-vtf', '-vp', str(position_bits), '-vt', '14', '-vn', str(normal_bits), '-vc', '8']
    subprocess.run([PACKER, '-i', raw, '-o', path, *settings], check=True)
    subprocess.run([PACKER, '-i', raw, '-o', path.with_stem(f'{path.stem}_lite'), *settings, '-sp', '-sv', '-si', str(LITE_SHARE), '-se', str(LITE_ERROR[path.stem.split('_')[0]])], check=True)


def drop_unread_uvs(mesh: bpy.types.Mesh) -> None:
    """Empties the UVs of finishes without a texture. Nothing reads them, and they would take a seventh of the file."""
    unread = [slot is not None and slot.name in PLAIN and slot.name not in MAPPED for slot in mesh.materials]
    if not mesh.uv_layers.active or not any(unread):
        return
    uvs = mesh.uv_layers.active.uv
    for polygon in mesh.polygons:
        if unread[polygon.material_index]:
            for loop in polygon.loop_indices:
                uvs[loop].vector = (0, 0)


def export(path: Path, objects: Sequence[bpy.types.Object]) -> None:
    """Writes a packed GLB. Materials keep their names only."""
    bpy.ops.object.select_all(action='DESELECT')
    for obj in objects:
        for item in (obj, *obj.children_recursive):
            item.select_set(True)
            if item.type == 'MESH':
                drop_unread_uvs(item.data)
            if item.type == 'MESH' and 'Col' in item.data.color_attributes:
                # The exporter reads the render index, which baking leaves unset.
                item.data.color_attributes.render_color_index = item.data.color_attributes.find('Col')
    for mat in bpy.data.materials:
        # Preview textures live beside the game already, so detach them from the export.
        if mat.use_nodes:
            for link in [l for l in mat.node_tree.links if l.from_node.type == 'TEX_IMAGE']:
                mat.node_tree.links.remove(link)
    path.parent.mkdir(parents=True, exist_ok=True)
    raw = Path(bpy.app.tempdir) / path.name
    bpy.ops.export_scene.gltf(filepath=str(raw), export_format='GLB', use_selection=True, export_apply=True,
                              export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_image_format='NONE',
                              export_animations=False, export_extras=True, export_cameras=False, export_lights=False)
    pack(raw, path)
    print(f'EXPORT {path.name} {path.stat().st_size // 1024}KB', file=sys.stderr)


def triangles(objects: Sequence[bpy.types.Object]) -> dict[str, int]:
    graph = bpy.context.evaluated_depsgraph_get()
    return {o.name: sum(len(p.vertices) - 2 for p in o.evaluated_get(graph).data.polygons) for o in objects if o.type == 'MESH'}


def studio(dusk: bool = False) -> None:
    """Sunset lighting that matches the game's sun height and sky colours."""
    scene = bpy.context.scene
    world = bpy.data.worlds.new('studio')
    scene.world = world
    world.use_nodes = True
    nodes, links = world.node_tree.nodes, world.node_tree.links
    background = next(n for n in nodes if n.type == 'BACKGROUND')
    ramp = nodes.new('ShaderNodeValToRGB')
    split = nodes.new('ShaderNodeSeparateXYZ')
    direction = nodes.new('ShaderNodeTexCoord')
    links.new(direction.outputs['Generated'], split.inputs['Vector'])
    links.new(split.outputs['Z'], ramp.inputs['Fac'])
    links.new(ramp.outputs['Color'], background.inputs['Color'])
    stops = [(0.0, 0x5a4a55), (0.5, 0xffb27a), (0.56, 0xff9a86), (0.72, 0x8c8fd0), (1.0, 0x3f7fd0)]
    if dusk:
        stops = [(0.0, 0x15122a), (0.5, 0x6a3a78), (0.6, 0x34286e), (1.0, 0x0b1038)]
    elements = ramp.color_ramp.elements
    while len(elements) < len(stops):
        elements.new(0.5)
    for element, (position, value) in zip(elements, stops):
        element.position = position
        element.color = (*srgb(value), 1)
    background.inputs['Strength'].default_value = 0.55 if dusk else 0.95
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy = 0.5 if dusk else 4.2
    sun.data.color = srgb(0xaab8ff) if dusk else srgb(0xffc48a)
    sun.data.angle = 0.02
    sun.rotation_euler = Euler((math.radians(62), 0, math.radians(-38)))
    scene.collection.objects.link(sun)


def preview(builders: Sequence[Callable[[], bpy.types.Object]], folder: Path) -> None:
    """A picture of every model on its own, without baking anything, and its number of triangles."""
    reset()
    objects = [build() for build in builders]
    print('TRIS', triangles(objects), file=sys.stderr)
    folder.mkdir(parents=True, exist_ok=True)
    studio()
    for shown in objects:
        for other in objects:
            other.hide_render = other is not shown
        middle = sum((Vector(corner) for corner in shown.bound_box), Vector()) / 8
        render(str(folder / f'{shown.name}.png'), tuple(middle), 1.5 + max(shown.dimensions) * 1.35, azimuth=32, elevation=9, lens=38, size=(620, 500), samples=16)


def render(path: str, target: Point, distance: float, azimuth: float = -30, elevation: float = 12, lens: float = 50,
           size: tuple[int, int] = (960, 720), ground: Color | None = (0.32, 0.26, 0.22), samples: int = 32,
           floor_height: float = 0.0) -> None:
    """Preview from an orbit. Azimuth 0 looks at the front (-Y side), positive orbits to the right."""
    scene = bpy.context.scene
    scene.render.engine = next(e for e in ('BLENDER_EEVEE_NEXT', 'BLENDER_EEVEE') if _engine(e))
    scene.eevee.taa_render_samples = samples
    scene.eevee.use_raytracing = True
    camera = scene.camera
    if camera is None:
        camera = bpy.data.objects.new('camera', bpy.data.cameras.new('camera'))
        scene.collection.objects.link(camera)
        scene.camera = camera
    a, e = math.radians(azimuth), math.radians(elevation)
    offset = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * distance
    camera.location = Vector(target) + offset
    camera.rotation_euler = (-offset).to_track_quat('-Z', 'Y').to_euler()
    camera.data.lens = lens
    floor = None
    if ground:
        bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, floor_height))
        floor = bpy.context.object
        floor.data.materials.append(bpy.data.materials.new('floor'))
        floor.data.materials[0].use_nodes = True
        shader = next(n for n in floor.data.materials[0].node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        shader.inputs['Base Color'].default_value = (*ground, 1)
        shader.inputs['Roughness'].default_value = 0.6
    scene.render.resolution_x, scene.render.resolution_y = size
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = 'AgX - Medium High Contrast'
    scene.render.image_settings.file_format = 'JPEG' if path.endswith('.jpg') else 'PNG'
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    if floor:
        bpy.data.objects.remove(floor)


def _engine(name: str) -> bool:
    try:
        bpy.context.scene.render.engine = name
    except TypeError:
        return False
    return True
