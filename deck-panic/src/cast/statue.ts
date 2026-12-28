import * as THREE from 'three'
import { actorGroup, InkMaterial } from '../render/ink'
import type { Look } from './looks'
import { expressionOffset, type Expression } from './paint'
import { Rig, type Pose } from './rig'

const carved = new Map<string,{ shape: THREE.BufferGeometry; material: InkMaterial }>()
const corner = new THREE.Vector3()
const slide = new THREE.Vector2()

export interface Stance { pose: Partial<Pose>; expression: Expression; feet?: { spread: number; forward: number; height: number } }

/**
 * A bystander frozen in one pose. The skeleton is baked out, so crowds cost one
 * plain mesh each and can be repeated along a moving set.
 */
export function statue(look: Look,{pose,expression,feet = {spread:.13,forward:.05,height:0}}: Stance): THREE.Mesh<THREE.BufferGeometry,InkMaterial> {
  const key = JSON.stringify([look,pose,expression,feet])
  let made = carved.get(key)
  if (!made) {
    const rig = new Rig(look)
    rig.strike(pose)
    rig.left.x = feet.spread
    rig.right.x = -feet.spread
    rig.left.z = feet.forward
    rig.right.z = feet.forward*.6
    rig.left.y = rig.right.y = feet.height
    rig.settle()
    rig.root.updateWorldMatrix(true,true)
    made = {shape:carve(rig.skin,expression),material:new InkMaterial({map:rig.material.map,group:actorGroup+.06})}
    carved.set(key,made)
    rig.dispose()
  }
  const mesh = new THREE.Mesh(made.shape,made.material)
  // Shape and material are shared by every copy, so a set never frees them.
  mesh.userData.shared = true
  return mesh
}

function carve(skin: THREE.SkinnedMesh,expression: Expression): THREE.BufferGeometry {
  const source = skin.geometry
  const shape = new THREE.BufferGeometry()
  const positions = new Float32Array(source.attributes.position.count*3)
  const uvs = new Float32Array(source.attributes.uv.array)
  expressionOffset(expression,slide)
  for (let i=0;i<source.attributes.position.count;i++) {
    skin.applyBoneTransform(i,corner.fromBufferAttribute(source.attributes.position,i))
    corner.toArray(positions,i*3)
    if (uvs[i*2]<=1.5) continue
    uvs[i*2] += slide.x-2
    uvs[i*2+1] += slide.y
  }
  shape.setAttribute('position',new THREE.BufferAttribute(positions,3))
  shape.setAttribute('uv',new THREE.BufferAttribute(uvs,2))
  shape.setAttribute('color',source.attributes.color)
  shape.setAttribute('part',source.attributes.part)
  shape.setIndex(source.index)
  // Facets own their corners, so this gives the same hard shading as the original.
  shape.computeVertexNormals()
  return shape
}
