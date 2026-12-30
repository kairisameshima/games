import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { weather } from './atmosphere.ts'
import { DECK_HEIGHT, DECK_LENGTH, DECK_WIDTH, THICKNESS, TRUCK_SPAN, WHEEL_OFFSET, type RideModel } from './skateboard.ts'
import { heroFill, wheelLight } from './skater.ts'

const RADIUS = 0.027
const AXLE = THICKNESS + RADIUS - DECK_HEIGHT

/** Pressed maple with a shallow transverse concave and a kick at either end. One continuous print per face. */
function deck(lite: boolean): T.BufferGeometry {
  const mesh = new T.BoxGeometry(DECK_WIDTH, THICKNESS, DECK_LENGTH, lite ? 6 : 10, 1, lite ? 32 : 56)
  const { position, normal, uv } = mesh.attributes
  const half = DECK_WIDTH / 2, straight = DECK_LENGTH / 2 - half
  for (let i = 0; i < position.count; i++) {
    // Concentrate samples in the curves instead of the long straight middle.
    const z = DECK_LENGTH / 2 * Math.sin(position.getZ(i) / DECK_LENGTH * Math.PI)
    const round = Math.sqrt(Math.max(0, 1 - (Math.max(0, Math.abs(z) - straight) / half) ** 2))
    const x = position.getX(i) * round, top = position.getY(i) > 0
    const beyond = Math.max(0, Math.abs(z) - 0.27)
    const kick = 0.42 * (beyond - 0.03 * (1 - Math.exp(-beyond / 0.03)))
    position.setXYZ(i, x, kick + (x / half) ** 2 * 0.004 - (top ? 0 : THICKNESS), z)
    // Clip the print to the outline instead of pinching it at the ends. Both sides read nose up.
    if (normal.getY(i)) uv.setXY(i, ((top ? 384 : 128) + (top ? 1 : -1) * x / DECK_WIDTH * 248) / 1024, 0.5 + z / DECK_LENGTH * 992 / 1024)
    else uv.setXY(i, 0.75 + z / 2, (top ? 609 : 635) / 640)
  }
  mesh.clearGroups()
  mesh.computeVertexNormals()
  return mesh
}

/** The bearing recess, lip and riding surface are a single turning piece. */
function wheel(lite: boolean): T.BufferGeometry {
  const side = [[0, 17], [6, 17], [7, 14], [11, 14], [12, 16], [16, 17], [21, 17], [25, 15], [27, 11]]
  const profile = [...side.map(([r, x]) => new T.Vector2(r / 1000, -x / 1000)), ...side.reverse().map(([r, x]) => new T.Vector2(r / 1000, x / 1000))]
  const mesh = new T.LatheGeometry(profile, lite ? 14 : 24).rotateZ(-Math.PI / 2)
  const { position, uv } = mesh.attributes
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i), z = position.getZ(i), scale = Math.abs(position.getX(i)) < 0.012 ? 2300 : 2100
    uv.setXY(i, 0.5 + (229 + z * scale) / 640, (535 + y * scale) / 640)
  }
  return mesh
}

/** The axle, cast hanger, bushings and kingpin lean together. Join them for one draw per truck. */
function casting(): T.BufferGeometry {
  const pieces: T.BufferGeometry[] = []
  function metal(geometry: T.BufferGeometry, colour: number): void {
    const tint = new T.Color(colour), count = geometry.attributes.position.count, rgb = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) tint.toArray(rgb, i * 3)
    geometry.setAttribute('color', new T.BufferAttribute(rgb, 3))
    pieces.push(geometry)
  }
  const alloy = 0xc6cedd, steel = 0x7a8197
  metal(new T.BoxGeometry(0.055, 0.012, 0.078).translate(0, -0.004, 0), steel)
  metal(new T.CylinderGeometry(0.011, 0.014, 0.057, 8).rotateX(0.46).translate(0, AXLE / 2, 0.014), alloy)
  metal(new T.CylinderGeometry(0.013, 0.012, 0.055, 8).rotateX(-0.3).translate(0, -0.034, -0.016), steel)
  metal(new T.CylinderGeometry(0.016, 0.016, 0.014, 10).rotateX(-0.3).translate(0, -0.023, -0.019), 0x313342)
  metal(new T.CylinderGeometry(0.01, 0.01, 0.012, 6).rotateX(-0.3).translate(0, -0.059, -0.009), alloy)
  for (const sign of [-1, 1]) {
    metal(new T.CylinderGeometry(0.008, 0.016, 0.064, 10).rotateZ(-sign * Math.PI / 2).translate(sign * 0.032, AXLE, 0), alloy)
    metal(new T.CylinderGeometry(0.006, 0.006, 0.021, 8).rotateZ(Math.PI / 2).translate(sign * 0.069, AXLE, 0), steel)
  }
  return mergeGeometries(pieces)
}

/** Geometry belongs to the board; the skater owns the print shared with her shoes. */
export function createSkateboard(sheet: T.Texture, wheelColor: number, lite: boolean): RideModel {
  const group = new T.Group(), trucks: T.Group[] = [], wheels: T.Mesh[] = []
  const laminate = weather(new T.MeshStandardMaterial({ map: sheet, roughness: 0.7 }), {
    key: 'board-deck', uniforms: heroFill, fragmentPars: 'uniform vec3 uFill;',
    surface: 'surfaceRoughness = vMapUv.x < 0.25 ? 0.4 : 0.89;',
    finish: 'outgoingLight += diffuseColor.rgb * (0.12 + uFill * 0.75);',
  })
  const urethane = weather(new T.MeshStandardMaterial({ map: sheet, roughness: 0.44 }), {
    key: 'board-wheel', uniforms: { ...wheelLight, uWheels: { value: new T.Color(wheelColor) } },
    fragmentPars: 'uniform vec3 uHeat; uniform vec3 uWheels; uniform float uHeated;',
    surface: `float edge = smoothstep(0.068, 0.091, distance(vMapUv, vec2(0.5 + 229.0 / 640.0, 535.0 / 640.0)));
      glow = mix(uWheels, uHeat, min(uHeated, 1.0)) * max(uDusk, uHeated) * 2.4 * edge;`,
  })
  const alloy = weather(new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.72, roughness: 0.32 }), { key: 'board-truck' })
  const board = new T.Mesh(deck(lite), laminate), axle = casting(), tire = wheel(lite)
  board.name = 'deck'
  board.castShadow = board.receiveShadow = true
  group.add(board)
  for (const end of [-1, 1]) {
    const pivot = new T.Group(), truck = new T.Mesh(axle, alloy)
    pivot.position.set(0, -THICKNESS, end * TRUCK_SPAN / 2)
    if (end < 0) truck.rotation.y = Math.PI
    pivot.add(truck)
    for (const side of [-1, 1]) {
      const roller = new T.Mesh(tire, urethane)
      roller.position.set(side * WHEEL_OFFSET, AXLE, 0)
      roller.castShadow = true
      pivot.add(roller)
      wheels.push(roller)
    }
    group.add(pivot)
    trucks.push(pivot)
  }
  return {
    group, trucks, wheels,
    dispose(): void {
      board.geometry.dispose()
      axle.dispose()
      tire.dispose()
      laminate.dispose()
      alloy.dispose()
      urethane.dispose()
    },
  }
}
