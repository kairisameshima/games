import type * as T from 'three'

/** Vertex shader code for after `project_vertex`: this point counts as further away than it is by so many metres, and whatever lies over it
 * wins. Of several amounts the largest counts. The shader has to go through `tellDepth` too. */
export function recede(metres: string): string {
  return /* glsl */`{
    vec4 further = projectionMatrix * (mvPosition - vec4(0.0, 0.0, ${metres}, 0.0));
    gl_Position.z = max(gl_Position.z, further.z / further.w * gl_Position.w);
  }`
}

/** How much the alpha of the picture goes up for each metre. Near 1, a half float only tells millimetres apart. */
const PER_METRE = 64

/** Writes into the alpha of the picture how much further away something counts than it is. Other surfaces stay at 1 or below it.
 * The difference is taken in each pixel, because it does not change evenly across a triangle. */
export function tellDepth(shader: { vertexShader: string; fragmentShader: string }): void {
  if (shader.vertexShader.includes('vTrueDepth')) return
  shader.vertexShader = `varying highp float vTrueDepth;\n${shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvTrueDepth = mvPosition.z;')}`
  shader.fragmentShader = `varying highp float vTrueDepth;\nuniform highp mat4 projectionMatrix;\n${shader.fragmentShader.replace('#include <opaque_fragment>', `#include <opaque_fragment>
    highp float countedDepth = -projectionMatrix[3][2] / (2.0 * gl_FragCoord.z - 1.0 + projectionMatrix[2][2]);
    gl_FragColor.a = 1.0 + max(0.0, vTrueDepth - countedDepth) * ${PER_METRE.toFixed(1)};`)}`
}

/** Shader code that moves a point `p` of the view, found by its depth, back to where it really is. `alpha` is that of the picture there. */
export const trueDepth = /* glsl */`vec3 trueDepth(vec3 p, float alpha) { return p * (1.0 - max(0.0, alpha - 1.0) / (${PER_METRE.toFixed(1)} * -p.z)); }`

type Rule = {
  /** Distinguishes the shader from those without the rule. */
  name: string
  /** Declarations and statements that the amount needs. */
  pars?: string
  first?: string
  /** An expression in metres. */
  metres: string
  uniforms?: Record<string, T.IUniform>
}

/** Makes a material count as further away than it is, on top of whatever else its shader does. */
export function addRecession(material: T.Material, { name, pars = '', first = '', metres, uniforms }: Rule): void {
  const compile = material.onBeforeCompile, key = material.customProgramCacheKey()
  material.customProgramCacheKey = () => `${key}-${name}`
  material.onBeforeCompile = (shader, renderer) => {
    compile.call(material, shader, renderer)
    tellDepth(shader)
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = `${pars}\n${shader.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>\n${first}\n${recede(metres)}`)}`
  }
}
