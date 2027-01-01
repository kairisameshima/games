import type * as T from 'three'

/** Vertex shader code for after `project_vertex`: this point counts as further away than it is by so many metres, and whatever lies over it
 * wins. Of several amounts the largest counts. */
export function recede(metres: string): string {
  return /* glsl */`{
    vec4 further = projectionMatrix * (mvPosition - vec4(0.0, 0.0, ${metres}, 0.0));
    gl_Position.z = max(gl_Position.z, further.z / further.w * gl_Position.w);
  }`
}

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
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = `${pars}\n${shader.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>\n${first}\n${recede(metres)}`)}`
  }
}
