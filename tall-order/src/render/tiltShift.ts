import * as THREE from "three";

/**
 * One direction of a separable tilt-shift blur. Rows within `band` of `focus` (in screen UV height) stay
 * sharp; past it the blur ramps up toward the top and bottom edges, which reads as a macro lens on a model.
 * `step` is the UV offset between taps at full blur, along the pass's direction.
 */
export const TiltShiftShader = {
  name: "TiltShiftShader",
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    step: { value: new THREE.Vector2() },
    focus: { value: 0.5 },
    band: { value: 0.1 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 step;
    uniform float focus;
    uniform float band;
    varying vec2 vUv;
    void main() {
      float amount = smoothstep(band, 0.5, abs(vUv.y - focus));
      vec2 offset = step * amount;
      vec4 sum = texture2D(tDiffuse, vUv) * 0.1633;
      sum += (texture2D(tDiffuse, vUv - offset) + texture2D(tDiffuse, vUv + offset)) * 0.1531;
      sum += (texture2D(tDiffuse, vUv - offset * 2.0) + texture2D(tDiffuse, vUv + offset * 2.0)) * 0.12245;
      sum += (texture2D(tDiffuse, vUv - offset * 3.0) + texture2D(tDiffuse, vUv + offset * 3.0)) * 0.0918;
      sum += (texture2D(tDiffuse, vUv - offset * 4.0) + texture2D(tDiffuse, vUv + offset * 4.0)) * 0.051;
      gl_FragColor = sum;
    }
  `,
};
