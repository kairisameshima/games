import math
import sys
from math import cos, sin, tau
from pathlib import Path

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.dont_write_bytecode = True
from morrow import APRICOT, BLUE, BONE, BRASS, DARK, IRON, IVORY, LIGHT, OCHRE, PROJECT, RED, RED_HI, STEEL, TEAL, VOID, Part


def windshield(frame: Part, lamps: Part) -> None:
    frame.box(IRON, (0,1.08,.81), (4.85,.61,.35), .055)
    frame.box(BONE, (0,1.34,.728), (4.5,.22,.17), .025)
    for s in (-1,1):
        frame.box(DARK,(s*1.72,1.21,.056),(.91,.24,1.74),.04)
        frame.box(TEAL,(s*1.34,1.05,.16),(.13,.14,1.74),.031,rotation=(-.114,.077*s,0))
        frame.box(IVORY,(s*1.267,1.075,.11),(.05,.1,1.63),.013,rotation=(-.114,.077*s,0))
        frame.box(BLUE,(s*1.17,1.24,.635),(.25,.22,.21),.047)
        frame.pipe(IRON,(s*.89,1.28,-.48),(s*1.05,1.35,.69),.035,sides=8)
        frame.pipe(BONE,(s*.864,1.266,-.48),(s*1.024,1.336,.69),.012,sides=8)
        for i in range(7):
            z = -.26+i*.122
            frame.pipe(STEEL,(s*(1.345+.077*z),.952+.114*z,z),(s*(1.345+.077*z),1.008+.114*z,z),.017,sides=8)
        frame.line(BRASS,[(s*1.31,1.07,-.12),(s*1.18,.941,-.12),(s*1.18,.98,.26),(s*1.31,1.09,.26)],.018)
        frame.box(DARK, (s*.61,1.11,.645), (1.02,.24,.14),.025)
        frame.box(BLUE, (s*.58,1.012,.636), (.78,.089,.105),.013)
        for i in range(10):
            frame.box(VOID,(s*(.31+i*.051),.959,.636),(.028,.031,.068),rotation=(0,s*.26,0))
    frame.box(DARK,(0,1.072,.605),(.38,.33,.21),.036)
    frame.box(TEAL,(0,.948,.595),(.34,.153,.178),.02)
    frame.box(VOID,(0,.863,.597),(.262,.04,.093),.01)
    for i in range(5):
        lamps.box([RED,APRICOT,IVORY,TEAL,TEAL][i],(-.094+i*.047,.837,.597),(.026,.012,.026))
    for x in (-.184,.184):
        frame.line(DARK,[(x,1.12,.52),(x,1.09,.455),(x*1.5,1.08,.49),(x*1.9,1.08,.59)],.012)


STEERING_HUB = (-.204,.683,-.644)


def console(panel: Part, lamps: Part) -> None:
    panel.box(DARK,(0,1.34,-.678),(4.83,.76,.661),.045)
    panel.box(TEAL,(0,1.41,-.353),(3.76,.45,.125),.027)
    panel.box(BONE,(0,1.414,-.296),(3.76,.45,.025),.009)
    panel.box(IRON,(0,1.12,-.535),(1.73,.265,.456),.051)
    panel.box(VOID,(0,1.016,-.519),(1.657,.104,.4),.022)
    panel.box('31464a',(0,.979,-.515),(1.608,.06,.365),.02)
    panel.box(DARK,(0,1.084,-.314),(1.75,.35,.044),.009)
    panel.box(OCHRE,(0,.926,-.318),(1.713,.049,.021),.006)
    for s in (-1,1):
        for z in (-.67,-.365):
            for x in (.766,.327):
                panel.pipe(STEEL,(s*x,.932,z),(s*x,.953,z),.012,sides=8)
                panel.box(IRON,(s*x,.931,z),(.02,.003,.004))
        panel.box(TEAL,(s*1.14,.957,-.557),(.543,.24,.433),.038)
        panel.box(BLUE,(s*1.14,.846,-.557),(.493,.047,.394),.018)
        for i in range(5):
            x = s*(.982+i*.074)
            panel.box(DARK,(x,.802,-.437),(.061,.067,.095),.012)
            panel.box(RED if i == 4 else STEEL,(x,.765,-.431),(.044,.051,.065),.009,rotation=(i%2*.57-.23,0,0))
            lamps.box(TEAL if i%2 else APRICOT,(x,.795,-.374),(.043,.021,.014))
        for i in range(3):
            x = s*(1.02+i*.116)
            panel.pipe(VOID,(x,.74,-.578),(x,.875,-.578),.054,sides=16)
            panel.pipe(IRON,(x,.707,-.578),(x,.751,-.578),.046,sides=16)
            panel.box(IVORY,(x,.706,-.554),(.009,.018,.028))
        for i in range(3):
            panel.box(VOID,(s*(.924+i*.095),1.29,-.273),(.076,.18,.019),.005)
    panel.pipe(DARK,STEERING_HUB,(-.204,1.018,-.71),.056)
    panel.box(IRON,(.769,.783,-.532),(.226,.29,.389),.03)
    panel.box(VOID,(.761,.628,-.52),(.108,.031,.299),.013)
    for i in range(9):
        panel.box(BONE,(.836,.628,-.395-.032*i),(.025,.038,.004))
    # A chipped insulated tea flask in the corner of the dash.
    panel.pipe(IRON,(-1.17,1.105,-.412),(-1.17,1.105,-.276),.095,sides=16)
    panel.pipe(RED,(-1.17,1.105,-.275),(-1.17,1.105,-.069),.072,.078,16)
    panel.pipe(BONE,(-1.17,1.105,-.132),(-1.17,1.105,-.101),.079,sides=16)
    panel.pipe(DARK,(-1.17,1.105,-.071),(-1.17,1.105,-.034),.084,.082,16)
    panel.pipe(STEEL,(-1.17,1.105,-.032),(-1.17,1.105,-.021),.063,sides=16)
    panel.line(RED,[(-1.103,1.109,-.21),(-1.037,1.109,-.21),(-1.037,1.109,-.102),(-1.103,1.109,-.102)],.016)


def steering() -> Part:
    x,y,z = STEERING_HUB
    wheel = Part('Wheel',(x,y,z))
    for i in range(36):
        a = i*tau/36
        b = (i+1)*tau/36
        wheel.pipe(IVORY if i in (8,9) else RED_HI,(x+cos(a)*.186,y,z+sin(a)*.186),(x+cos(b)*.186,y,z+sin(b)*.186),.02,sides=8)
    for i in range(3):
        a = i*tau/3+math.pi/6
        wheel.box(IRON,(x+cos(a)*.104,y,z+sin(a)*.104),(.159,.026,.038),.006,rotation=(0,-a,0))
    wheel.pipe(DARK,(x,y+.036,z),(x,y-.036,z),.067,.059,20)
    wheel.pipe(BRASS,(x,y-.038,z),(x,y-.043,z),.048,sides=20)
    wheel.pipe(TEAL,(x,y-.044,z),(x,y-.046,z),.036,sides=20)
    wheel.pipe(DARK,(x-.186,y,z),(x-.186,y-.075,z),.016)
    wheel.pipe(IRON,(x-.186,y-.062,z),(x-.186,y-.101,z),.032)
    return wheel


def throttle() -> Part:
    lever = Part('Throttle',(.761,.598,-.557))
    lever.pipe(STEEL,(.761,.645,-.557),(.761,.523,-.498),.027)
    lever.box(OCHRE,(.761,.498,-.49),(.129,.071,.069),.013)
    lever.box(BONE,(.761,.458,-.49),(.071,.013,.013))
    return lever


def keepsakes() -> list[Part]:
    letters = Part('The Petrel')
    for i in range(5):
        letters.box(IVORY if i % 2 else BONE, (-.57,1.078,-.287+i*.009), (.201,.132,.009), .002, rotation=(0,0,.09*sin(3.7*i)))
    letters.box(RED,(-.57,1.078,-.269),(.015,.141,.054),.002)
    letters.box(RED,(-.57,1.078,-.269),(.213,.013,.055),.002)
    letters.box(TEAL,(-.501,1.039,-.242),(.034,.03,.004))

    dial = Part('Glass Meridian')
    dial.box(TEAL,(.63,1.1,-.28),(.184,.117,.024),.007)
    dial.pipe(BRASS,(.63,1.1,-.28),(.63,1.1,-.198),.016)
    dial.pipe(BRASS,(.63,1.1,-.199),(.63,1.08,-.199),.081,sides=24)
    dial.pipe(BLUE,(.63,1.079,-.199),(.63,1.075,-.199),.073,sides=24)
    for i in range(8):
        a = i*tau/8
        dial.pipe(IVORY,(.63+.067*cos(a),1.072,-.199+.067*sin(a)),(.63+.05*cos(a),1.072,-.199+.05*sin(a)),.003)
    dial.pipe(APRICOT,(.601,1.07,-.235),(.66,1.07,-.157),.007)

    seedling = Part('Larkspur')
    seedling.pipe(RED,(.405,1.111,-.292),(.405,1.111,-.188),.052,.072,12)
    seedling.pipe(APRICOT,(.405,1.111,-.203),(.405,1.111,-.178),.078,sides=12)
    seedling.pipe(DARK,(.405,1.111,-.178),(.405,1.111,-.171),.065,sides=12)
    seedling.line('497354',[(.405,1.111,-.178),(.398,1.111,-.08),(.415,1.111,-.034)],.005)
    for i, side in enumerate((-1,1,-1,1)):
        z = -.127+.028*i
        seedling.pipe('81bf67' if i%2 else '4f9c71',(.402,1.111,z),(.402+side*.047,1.111,z+.027),.002,.022,6)
        seedling.pipe('90d568' if i%2 else '6fb87a',(.402+side*.047,1.111,z+.027),(.402+side*.087,1.111,z+.046),.022,.001,6)
    return [letters,dial,seedling]


def export() -> None:
    if not bpy.app.background:
        raise RuntimeError('Run cab.py in Blender background mode')
    bpy.ops.wm.read_factory_settings(use_empty=True)
    frame, lamps = Part('Cab'), Part('Lights')
    windshield(frame,lamps)
    console(frame,lamps)
    parts = [frame,lamps,steering(),throttle(),*keepsakes()]
    tree = BVHTree.FromPolygons(frame.points,frame.faces)
    rays = [Vector((cos(i*2.4),sin(i*2.4),i/12-1)).normalized() for i in range(25)]
    for part in parts:
        part.mesh(tree,rays)
    bpy.ops.export_scene.gltf(filepath=str(PROJECT/'public'/'cab.glb'), export_format='GLB', export_vertex_color='ACTIVE', export_materials='NONE',export_yup=True)


if __name__ == '__main__':
    export()
