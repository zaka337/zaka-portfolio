/* Shared GLSL for the website solar system (components/solar): the noise, the star field and the faint Milky Way. Plain ASCII only. */

export const NOISE = /* glsl */ `
float hash31(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x), mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x), mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p, int oct) {
  float a = 0.5; float s = 0.0; float n = 0.0;
  for (int i = 0; i < 6; i++) { if (i >= oct) break; s += a * vnoise(p); n += a; p = p * 2.02 + 17.3; a *= 0.5; }
  return s / n;
}
`;

export const STAR_VERT = /* glsl */ `
attribute float aSize; attribute vec3 aColor; uniform float uPx; uniform float uTime;
varying vec3 vC;
void main() {
  vC = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uPx * (0.9 + 0.1 * sin(uTime * 1.3 + position.x * 40.0));
  gl_Position = projectionMatrix * mv;
}
`;

export const STAR_FRAG = /* glsl */ `
varying vec3 vC;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d); a *= a;
  gl_FragColor = vec4(vC * a * 1.4, a);
}
`;

export const NEBULA_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}
`;

export const NEBULA_FRAG = /* glsl */ `
${NOISE}
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float band = 1.0 - smoothstep(0.0, 0.42, abs(dot(d, normalize(vec3(0.35, 1.0, 0.25)))));
  float n = fbm(d * 3.0 + 4.0, 4);
  float m = band * smoothstep(0.35, 0.75, n);
  vec3 col = mix(vec3(0.0016, 0.002, 0.005), vec3(0.030, 0.040, 0.085), m) * (0.3 + 0.7 * band) + vec3(0.0003, 0.0004, 0.0012);
  col = 1.0 - exp(-col * 1.3);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`;
