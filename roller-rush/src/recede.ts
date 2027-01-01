/** Vertex shader code for after `project_vertex`: this point counts as further away than it is by so many metres, and whatever lies over it
 * wins. Of several amounts the largest counts. */
export function recede(metres: string): string {
  return /* glsl */`{
    vec4 further = projectionMatrix * (mvPosition - vec4(0.0, 0.0, ${metres}, 0.0));
    gl_Position.z = max(gl_Position.z, further.z / further.w * gl_Position.w);
  }`
}
