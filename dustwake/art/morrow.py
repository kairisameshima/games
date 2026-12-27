from __future__ import annotations

import math
from math import cos, pi, sin, tau
from pathlib import Path

import bpy
from mathutils import Euler, Vector
from mathutils.bvhtree import BVHTree

Point = tuple[float, float, float]
PROJECT = Path(__file__).resolve().parent.parent
OCHRE = 'e88737'
APRICOT = 'ffad4e'
RED = 'c84428'
RED_HI = 'ff5832'
IVORY = 'f8e6bf'
BONE = 'cfb88f'
TEAL = '27777b'
BLUE = '224859'
DARK = '202938'
IRON = '42505a'
STEEL = '90938a'
VOID = '101726'
BRASS = 'c8894b'
LIGHT = 'fffbcf'


class Part:
    def __init__(self, name: str, pivot: Point = (0, 0, 0)) -> None:
        self.name = name
        self.pivot = Vector(pivot)
        self.points: list[Vector] = []
        self.faces: list[tuple[int, ...]] = []
        self.colors: list[str] = []

    def face(self, indices: tuple[int, ...], color: str) -> None:
        self.faces.append(indices)
        self.colors.append(color)

    def loft(self, rings: list[list[Vector]], color: str, caps: bool = True) -> None:
        start = len(self.points)
        n = len(rings[0])
        if caps:
            self.face(tuple(range(start + n - 1, start - 1, -1)), color)
        for row, ring in enumerate(rings):
            self.points.extend(ring)
            if row == 0:
                continue
            offset = start + (row - 1) * n
            for i in range(n):
                a = offset + i
                b = offset + (i + 1) % n
                self.face((a, b, b + n, a + n), color)
        if caps:
            end = len(self.points)
            self.face(tuple(range(end - n, end)), color)

    def hull(self, color: str, sections: list[tuple[float, float, float, float, float]], x: float = 0) -> None:
        rings = []
        for z, width, rear, front, corner in sections:
            rings.append([Vector((x + px, py, z)) for px, py in outline(width, rear, front, corner)])
        self.loft(rings, color)

    def box(self, color: str, center: Point, size: Point, bevel: float = 0, rotation: Point = (0, 0, 0)) -> None:
        width, length, height = size
        half = height / 2
        bevel = min(bevel, width * .32, length * .32, half * .8)
        layers = [(-half, 0), (half, 0)]
        if bevel:
            layers = [(-half, bevel), (-half + bevel, 0), (half - bevel, 0), (half, bevel)]
        matrix = Euler(rotation).to_matrix()
        origin = Vector(center)
        rings = []
        for z, inset in layers:
            extent = length / 2 - inset
            ring = outline(width - 2 * inset, -extent, extent, bevel - inset * .9)
            rings.append([origin + matrix @ Vector((x, y, z)) for x, y in ring])
        self.loft(rings, color)

    def pipe(self, color: str, a: Point, b: Point, radius: float, tip: float | None = None, sides: int = 10) -> None:
        axis = (Vector(b) - Vector(a)).normalized()
        right = axis.orthogonal().normalized()
        other = axis.cross(right)
        rim = [right * cos(tau*i/sides) + other * sin(tau*i/sides) for i in range(sides)]
        self.loft([[Vector(a) + d * radius for d in rim], [Vector(b) + d * (tip if tip is not None else radius) for d in rim]], color)

    def line(self, color: str, points: list[Point], radius: float, sides: int = 6) -> None:
        for a, b in zip(points, points[1:]):
            self.pipe(color, a, b, radius, sides=sides)

    def mesh(self, tree: BVHTree, rays: list[Vector]) -> None:
        mesh = bpy.data.meshes.new(self.name)
        mesh.from_pydata([p - self.pivot for p in self.points], [], self.faces)
        mesh.update()
        colors = mesh.color_attributes.new(name='Patina', type='BYTE_COLOR', domain='CORNER')
        palette = {c: [int(c[i:i+2], 16) / 255 for i in (0, 2, 4)] for c in set(self.colors)}
        # Bias rays toward the face interior so neighboring coplanar panels don't leave seams.
        for face, color in zip(mesh.polygons, self.colors):
            normal = face.normal
            center = face.center + self.pivot
            hemisphere = [r for r in rays if r.dot(normal) > .05]
            for loop in face.loop_indices:
                point = self.points[mesh.loops[loop].vertex_index]
                sample = point.lerp(center, .055) + normal * .025
                occlusion = 0.0
                if self.name not in ('Lights', 'Glass'):
                    for ray in hemisphere:
                        distance = tree.ray_cast(sample, ray, 2.3)[3]
                        if distance is not None:
                            occlusion += 1 - distance / 2.3
                shade = occlusion / len(hemisphere)
                r, g, b = palette[color]
                colors.data[loop].color_srgb = (r*(1-.55*shade), g*(1-.50*shade), b*(1-.38*shade), 1)
        obj = bpy.data.objects.new(self.name, mesh)
        obj.location = self.pivot
        bpy.context.scene.collection.objects.link(obj)


def outline(width: float, rear: float, front: float, corner: float) -> list[tuple[float, float]]:
    x = width / 2
    c = corner
    if not c:
        return [(-x, rear), (x, rear), (x, front), (-x, front)]
    return [(-x+c, rear), (x-c, rear), (x, rear+c), (x, front-c), (x-c, front), (-x+c, front), (-x, front-c), (-x, rear+c)]


def chassis(body: Part, lamps: Part) -> None:
    body.hull(DARK, [(1.12, 5.4, -7, 6.8, .7), (2.6, 7.5, -8.1, 7.8, .55), (3.25, 8.4, -8.3, 8.25, .7)])
    body.hull(IRON, [(2.98, 9.7, -8.38, 8.2, .65), (3.42, 10, -8.5, 8.4, .8)])
    body.hull(OCHRE, [(3.42, 9.96, -8.5, 8.4, .8), (3.68, 9.86, -8.42, 8.34, .8)])
    body.hull(RED, [(3.69, 8.65, -8.1, 8.12, 1.2), (4.88, 8.84, -7.97, 8.66, 1.1), (5.08, 8.7, -7.93, 8.6, 1)])
    body.hull(IVORY, [(5.08, 8.7, -7.93, 8.6, 1), (5.52, 8.48, -7.75, 8.5, .95)])
    body.hull(IRON, [(5.52, 8.25, -7.72, 8.32, 1), (5.61, 8.15, -7.65, 8.21, .9)])
    for s in (-1, 1):
        for y in (-4.1, 4.1):
            body.pipe(STEEL, (s*2.45,y,1.37), (s*3.82,y,1.37), .59)
            body.box(DARK, (s*4.6,y,3.15), (.84, 6.5, .34), .08)
            for i in range(5):
                body.box(OCHRE if i != 3 else APRICOT, (s*4.84,y-2.78+1.39*i,3.49), (.59,1.34,.42), .07)
        for y, paint in [(-6.2, TEAL), (-4.12, BLUE), (-2.04, RED), (.04, OCHRE), (2.12, IVORY), (4.2, IVORY), (6.28, IVORY)]:
            body.box(paint, (s*4.44,y,4.37), (.49,2.02,1.32), .1)
            body.box(DARK, (s*4.7, y-.65,4.71), (.04,.37,.093))
            body.box(BONE, (s*4.71, y+.64,4.04), (.04,.16,.37))
            if y < 0:
                for j in range(5):
                    body.box(IRON, (s*4.698,y-.72+j*.21,4.3), (.04,.117,.44), rotation=(.2,0,0))
        for y in (-7.2, .3, 6.95):
            lamps.box(LIGHT, (s*4.99,y,3.55), (.08,.36,.12))
        for y in (-7.65, 7.86):
            body.box(DARK,(s*3.55,y,2.87),(1.8,.53,.51),.08)
        for direction in (-1,1):
            y = 8.36*direction
            body.box(IRON, (s*3.05,y,3.1), (1.96,.46,.58), .08)
            lamps.box(LIGHT if direction == 1 else RED_HI, (s*3.05,y+direction*.24,3.14), (1.43,.07,.2))
            for i in (-1,0,1):
                body.box(DARK, (s*3.05+i*.48,y+direction*.29,3.14), (.07,.06,.39))
    body.box(VOID,(0,8.49,4.55),(5.8,.45,.74),.1)
    for i in range(13):
        body.box(IRON,(i*.4-2.4,8.74,4.55),(.13,.095,.59),rotation=(0,.18,0))
    body.box(BRASS,(0,8.85,3.8),(3.65,.3,.28),.06)
    for x in (-2.65, 2.65):
        body.pipe(IRON,(x,8.2,4.56),(x,8.82,4.56),.47,sides=16)
        lamps.pipe(LIGHT,(x,8.83,4.56),(x,8.89,4.56),.34,sides=16)


def bridge(body: Part, glass: Part, lamps: Part) -> None:
    body.hull(IVORY, [(5.6,7.36,.95,7.5,.79), (6.39,7.82,.45,7.8,.92), (6.62,7.92,.38,7.85,1.03)])
    body.hull(BLUE, [(6.62,7.92,.38,7.85,1.03), (6.82,8.05,.32,7.95,1.03)])
    glass.hull('265166', [(6.82,8.05,.32,7.95,1.03), (8.08,8.46,.02,8.31,1.19)])
    body.hull(DARK, [(8.08,8.67,-.09,8.44,1.16), (8.21,8.78,-.13,8.56,1.17)])
    body.hull(IVORY, [(8.21,8.78,-.13,8.56,1.17), (8.52,8.38,.03,8.36,1.18), (8.61,8.12,.15,8.23,1.09)])
    for x in (-3, -1.53, 0, 1.53, 3):
        body.pipe(IRON, (x,7.95,6.79),(x*1.02,8.32,8.11),.093, sides=6)
        body.pipe(IRON, (x,.32,6.79),(x*1.02,.02,8.11),.1, sides=6)
    for s in (-1,1):
        for y in (1.31, 2.75, 4.15, 5.55, 6.97):
            body.pipe(IRON,(s*4.04,y,6.79),(s*4.24,y,8.11),.097, sides=6)
        body.box(TEAL,(s*3.856,4.14,6.17),(.21,5.96,.47),.045)
        body.box(IVORY,(s*3.97,2.23,6.17),(.056,1.12,.31))
        body.box(OCHRE,(s*3.65,4.23,8.62),(.42,5.74,.07))
        body.box(BLUE,(s*2.18,4.27,8.68),(2.02,4.88,.18),.07)
        for j in range(9):
            body.box('396574',(s*2.18,2.21+.51*j,8.79),(1.84,.472,.04))
        for x in (1.36,2.18,3):
            body.box(STEEL,(s*x,4.27,8.82),(.036,4.65,.043))
        for x in (1.38,2.08,2.78):
            body.box(IRON,(s*x,7.88,8.75),(.62,.45,.38),.065)
            lamps.box(LIGHT,(s*x,8.13,8.75),(.47,.09,.22))
        body.line(IRON,[(s*3.82,5.6,6.48),(s*4.9,6.68,6.76),(s*4.9,6.68,7.35)],.066)
        body.box(TEAL,(s*4.9,6.68,7.48),(.52,.27,.74),.08)
        body.box(BLUE,(s*4.9,6.52,7.48),(.44,.07,.62))
    body.box(TEAL,(0,4.55,8.66),(1.1,7.2,.12),.03)
    body.box(IVORY,(0,3.24,8.83),(1.76,2.46,.26),.1)
    body.pipe(DARK,(0,3.24,8.96),(0,3.24,9.23),.74,sides=16)
    body.pipe(BONE,(0,3.24,9.23),(0,3.24,9.34),.61,sides=16)
    for i in range(6):
        body.box(IRON,(0,-.2,5.86+i*.48),(.89,.11,.09))
    for x in (-.46,.46):
        body.line(BRASS,[(x,.46,5.7),(x,-.25,5.7),(x,-.25,8.96),(x,.41,8.96),(x,.41,8.55)],.059)


def aft(body: Part, lamps: Part) -> None:
    body.box(IRON,(0,-8.23,3.89),(4.13,.56,3.57),.16)
    body.box(VOID,(0,-8.56,3.91),(3.72,.18,3.11),.06)
    for i in range(11):
        body.box(TEAL if i < 2 else BONE, (0,-8.69,2.6+.255*i),(3.48,.12,.232))
    for s in (-1,1):
        body.box(OCHRE,(s*1.95,-8.6,3.77),(.24,.27,3.47),.04)
        body.box(IRON,(s*3.03,-7.95,4.65),(1.85,.82,1.79),.14)
        for i in range(6):
            body.box(DARK,(s*3.03,-8.4,4.09+.22*i),(1.51,.15,.12),rotation=(.3,0,0))
        body.box(RED,(s*2.92,-6.31,6.08),(1.74,2.27,1.02),.1)
        for x in (-.61,.61):
            body.box(DARK,(s*2.92+x,-6.31,6.11),(.12,2.32,1.1))
        for y in (-4.8,-3.22,-1.64,-.12):
            body.pipe(OCHRE,(s*4.02,y,5.53),(s*4.02,y,6.68),.047,sides=6)
        for z in (6,6.67):
            body.pipe(APRICOT,(s*4.02,-4.82,z),(s*4.02,.01,z),.047,sides=6)
        for y in (-3.99,-3.21):
            x = s*3.19
            top = 8.09 if y < -3.9 else 7.63
            body.pipe(VOID,(x,y,5.56),(x,y,top),.34)
            body.pipe(STEEL,(x,y,6.07),(x,y,top-.43),.38)
            body.pipe(RED,(x,y,top-.44),(x,y,top-.23),.4)
            body.pipe(DARK,(x,y,top-.16),(x,y,top+.13),.44,.4)
            body.pipe(VOID,(x,y,top+.14),(x,y,top+.15),.32)
        lamps.box(RED_HI,(s*1.48,-8.77,5.42),(.51,.12,.14))
    body.box(IVORY, (0,-8.63,5.67),(4.4,.67,.31),.055)
    for i in range(9):
        body.box(DARK, (-1.89+i*.47,-8.982,5.67),(.2,.045,.31),rotation=(0,.45,0))
    body.box(TEAL,(0,-3.76,6.26),(4.76,6.04,1.34),.2)
    body.box(IVORY,(0,-3.76,6.94),(4.9,6.11,.28),.1)
    for x in (-1.13,1.13):
        body.pipe(IRON,(x,-6.58,6.25),(x,-7.35,6.25),.73,sides=16)
        body.pipe(VOID,(x,-7.35,6.25),(x,-7.43,6.25),.62,sides=16)
        for j in range(8):
            a = j*pi/4
            body.box(STEEL,(x+.39*cos(a),-7.47,6.25+.39*sin(a)),(.41,.07,.12),rotation=(.28,-a+.25,0))
        body.pipe(RED,(x,-7.4,6.25),(x,-7.58,6.25),.24)
        for j in range(9):
            body.box(IRON,(x,-5.98+j*.22,7.11),(1.79,.114,.1))
    body.pipe(IRON,(.68,-2.32,7.08),(.68,-2.32,8.06),1.05,.83,16)
    body.pipe(BONE,(.68,-2.32,8.06),(.68,-2.32,9.13),.63,.45)
    body.pipe(TEAL,(.68,-2.32,9.13),(.68,-2.32,9.47),.83)
    for s in (-1,1):
        body.line(DARK,[(2.28*s,-6.31,7.04),(2.28*s,-6.31,7.63),(2.28*s,-1.04,7.63),(2.28*s,-1.04,7.04)],.04)
    # A raised pennant mast and two flexible whip aerials break the roof silhouette.
    body.pipe(IRON,(-2.63,-6.67,6.58),(-2.63,-6.67,11.72),.124,.056)
    body.pipe(IVORY,(-2.63,-6.67,9.81),(-2.63,-6.67,10.28),.099)
    lamps.pipe(RED_HI,(-2.63,-6.67,11.72),(-2.63,-6.67,11.94),.1)
    for i in range(2):
        x = 3.16 - i*.38
        body.pipe(IRON,(x,.97,8.61),(x,.97,9.21),.122)
        body.pipe(DARK,(x,.97,9.21),(x,.63,11.04-i*.9),.043,.025,6)
    for i in range(3):
        body.pipe(BRASS,(-3.46+i*.23,-7.49,5.58),(-3.46+i*.23,-7.49,6.86),.074)


def lettering() -> Part:
    decal = Part('Markings')
    for side in (-1,1):
        y = 3.19
        decal.box(TEAL,(4.72*side,y,4.39),(.059,2.64,1.18))
        for start, end in [((-.82,-.4),(-.82,.4)), ((-.82,.4),(-.17,.4)), ((-.17,.4),(-.17,-.4)), ((-.17,-.4),(-.82,-.4)), ((.12,.4),(.82,.4)), ((.82,.4),(.36,-.4))]:
            dy, dz = end[0]-start[0], end[1]-start[1]
            decal.box(IVORY,(4.76*side,y+side*(start[0]+dy/2),4.39+start[1]+dz/2),(.042,math.hypot(dy,dz)+.095,.145),rotation=(math.atan2(dz,dy*side),0,0))
    for i in (-1,1):
        decal.box(RED,(i*.28,-8.775,4.01),(.2,.045,.92),rotation=(0,-i*.52,0))
    decal.box(RED,(0,-8.775,3.51),(1.16,.045,.16))
    return decal


def bogie(side: int) -> Part:
    pod = Part('Port' if side < 0 else 'Starboard')
    pod.box(VOID,(0,0,0),(1.58,5.2,1.87),.22)
    pod.box(DARK,(0,0,0),(1.7,4.88,2.37),.09)
    for y in (-2.4,2.4):
        pod.pipe(DARK,(-.86,y,0),(.86,y,0),1.177,sides=20)
    for index in range(5):
        y = (index-2)*1.2
        radius = 1.05 if index in (0,4) else .64
        z = radius-1.09
        for depth, factor, paint in [(.89,1,VOID),(.932,.87,IRON),(.97,.72,STEEL),(1.01,.55,DARK),(1.05,.35,BRASS)]:
            pod.pipe(paint, (side*(depth-.061),y,z), (side*depth,y,z), radius*factor, sides=16)
        if index in (0,4):
            for j in range(8):
                a = tau*j/8
                pod.box(VOID,(side*.98,y+.67*sin(a),z+.67*cos(a)),(.045,.116,.116))
    pod.box(IRON,(side*1.01,0,.39),(.16,3.69,.51),.055)
    for i in range(3):
        pod.box(TEAL,(side*1.1,(i-1)*1.21,.43),(.12,1.16,.37),.041)
    return pod


def scanner() -> Part:
    dish = Part('Scanner',(.68,-2.32,9.47))
    dish.box(RED,(.68,-2.32,9.72),(.89,.96,.49),.075)
    dish.pipe(IRON,(.68,-2.32,9.8),(.68,-2.32,10.64),.24)
    axis = Vector((0,.86,.51)).normalized()
    center = Vector((.68,-2.32,10.53))
    for distance, length, radius, end, color in [(-.42,.29,.45,1.24,TEAL),(-.13,.26,1.24,1.71,IVORY),(.13,.11,1.71,1.76,RED),(.24,.04,1.76,1.66,BONE)]:
        dish.pipe(color,tuple(center+axis*distance),tuple(center+axis*(distance+length)),radius,end,24)
    for i in range(3):
        a = tau*i/3
        point = center + axis*.29 + Vector((cos(a),-.51*sin(a),.86*sin(a)))*1.48
        dish.pipe(IRON,tuple(point),tuple(center+axis*1.33),.043,sides=6)
    dish.pipe(DARK,tuple(center+axis*1.18),tuple(center+axis*1.61),.21,.29)
    dish.pipe(APRICOT,tuple(center+axis*1.61),tuple(center+axis*1.77),.19)
    return dish


def export() -> None:
    if not bpy.app.background:
        raise RuntimeError('Run this exporter with blender --background --python morrow.py')
    bpy.ops.wm.read_factory_settings(use_empty=True)
    body, lamps, glass = Part('Morrow'), Part('Lights'), Part('Glass')
    chassis(body, lamps)
    bridge(body, glass, lamps)
    aft(body, lamps)
    parts = [body, glass, lamps, lettering(), scanner()]
    points = []
    faces = []
    for part in parts:
        offset = len(points)
        faces.extend(tuple(i+offset for i in face) for face in part.faces)
        points.extend(part.points)
    tree = BVHTree.FromPolygons(points, faces)
    rays = []
    for i in range(40):
        z = (i+.5)/20 - 1
        r = math.sqrt(1-z*z)
        rays.append(Vector((cos(2.39996*i)*r,sin(2.39996*i)*r,z)))
    for part in parts:
        part.mesh(tree, rays)
    for side in (-1,1):
        part = bogie(side)
        part.mesh(BVHTree.FromPolygons(part.points, part.faces), rays)
        obj = bpy.data.objects[part.name]
        obj.location = (side*3.86,4.1,1.37)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(PROJECT/'art'/'Morrow.blend'), compress=True)
    bpy.ops.export_scene.gltf(filepath=str(PROJECT/'public'/'morrow.glb'), export_format='GLB', export_vertex_color='ACTIVE', export_materials='NONE', export_yup=True)


if __name__ == '__main__':
    export()
