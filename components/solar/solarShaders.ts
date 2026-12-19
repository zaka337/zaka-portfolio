/* GLSL for the solar-system lab (components/solar/SolarLab.tsx). All drawn from maths, nothing is downloaded. Plain ASCII only.
   The sun is at the world origin: every planet shades itself from uSunPos, so light falls off with distance and the shadows are right
   wherever the planet is. uOct is the number of noise octaves, lowered for planets that are small on screen. */

import { NOISE } from "./commonShaders";

const COMMON = /* glsl */ `
${NOISE}
uniform vec3 uSunPos; uniform float uTime; uniform float uStorm; uniform vec3 uStormDir; uniform float uCalm; uniform float uOct; uniform float uR;
varying vec3 vObj; varying vec3 vWN; varying vec3 vWP;
#define O(n) min(n, int(uOct + 0.5))
vec3 rot(vec3 v, vec3 k, float a) { float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
vec3 bumpN(vec3 Ng, vec3 wp, float h, float k) {
  vec3 dpx = dFdx(wp); vec3 dpy = dFdy(wp);
  vec3 r1 = cross(dpy, Ng); vec3 r2 = cross(Ng, dpx);
  float det = dot(dpx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  return normalize(abs(det) * Ng - k * uR * g);
}
float sunI(vec3 wp) { return 3.2 * clamp(16.0 / length(uSunPos - wp), 0.5, 2.4); }
vec3 finish(vec3 col) { return 1.0 - exp(-col * 1.6); }
`;

export const BODY_VERT = /* glsl */ `
varying vec3 vObj; varying vec3 vWN; varying vec3 vWP;
void main() {
  vObj = position;
  vWN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

/* ---------------- the sun ---------------- */
export const SUN_FRAG = /* glsl */ `
${COMMON}
void main() {
  vec3 p = normalize(vObj);
  vec3 V = normalize(cameraPosition - vWP);
  float t = uTime * 0.04 * (1.0 - uCalm);
  float n = fbm(p * 5.0 + vec3(0.0, t, 0.0), O(5));
  float g = fbm(p * 16.0 - vec3(t * 2.0, 0.0, 0.0), O(4));
  float flow = fbm(p * 2.2 + vec3(t * 0.5) + fbm(p * 3.0, O(3)), O(4));
  vec3 col = mix(vec3(1.0, 0.42, 0.06), vec3(1.0, 0.86, 0.45), smoothstep(0.30, 0.75, n * 0.7 + g * 0.5));
  float spots = smoothstep(0.60, 0.70, fbm(p * 3.0 + 7.0 + vec3(0.0, t * 0.2, 0.0), O(3)));
  col *= 1.0 - spots * 0.55;
  col += vec3(1.0, 0.7, 0.3) * smoothstep(0.62, 0.9, flow) * 0.5;
  float mu = max(dot(normalize(vWN), V), 0.0);
  col *= 0.35 + 0.65 * pow(mu, 0.55);
  col *= 2.2;
  gl_FragColor = vec4(finish(col), 1.0);
  #include <colorspace_fragment>
}
`;

/* ---------------- glow shells (sun corona, planet atmospheres) ---------------- */
export const SHELL_VERT = /* glsl */ `
varying vec3 vN; varying vec3 vVP; varying vec3 vWP; varying vec3 vWN;
void main() {
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vVP = mv.xyz;
  vWP = (modelMatrix * vec4(position, 1.0)).xyz;
  vWN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * mv;
}
`;
export const SHELL_FRAG = /* glsl */ `
uniform vec3 uColor; uniform float uPow; uniform float uGain; uniform vec3 uSunPos; uniform float uLit;
varying vec3 vN; varying vec3 vVP; varying vec3 vWP; varying vec3 vWN;
void main() {
  float d = abs(dot(normalize(vN), normalize(vVP)));
  float i = pow(d, uPow);
  float lit = mix(1.0, smoothstep(-0.35, 0.6, dot(normalize(vWN), normalize(uSunPos - vWP))), uLit);
  float a = clamp(i * lit * uGain, 0.0, 1.0);
  gl_FragColor = vec4(uColor * a, a);
}
`;

/* ---------------- performance: a hot world, cracked crust with glowing lava ---------------- */
export const LAVA_FRAG = /* glsl */ `
${COMMON}
void main() {
  vec3 p = normalize(vObj); vec3 Ng = normalize(vWN); vec3 V = normalize(cameraPosition - vWP);
  vec3 L = normalize(uSunPos - vWP);
  float h = fbm(p * 2.6, O(5));
  float ridge = 1.0 - abs(2.0 * fbm(p * 3.4 + vec3(5.0, 1.0, 2.0), O(5)) - 1.0);
  float lava = smoothstep(0.84, 0.965, ridge) + smoothstep(0.40, 0.30, h) * 0.55;
  vec3 crust = mix(vec3(0.016, 0.012, 0.010), vec3(0.075, 0.055, 0.042), fbm(p * 9.0, O(4)));
  vec3 N = bumpN(Ng, vWP, h * 1.4 + ridge * 0.6, 0.30);
  float day = smoothstep(-0.06, 0.28, dot(Ng, L));
  float diff = max(dot(N, L), 0.0) * day;
  vec3 col = crust * (diff * 3.0 * sunI(vWP) + 0.02);
  float pulse = 0.88 + 0.12 * sin(uTime * 1.7 * (1.0 - uCalm) + h * 12.0);
  float heat = 1.0 + uStorm * 3.4;
  vec3 lavaCol = mix(vec3(0.95, 0.16, 0.02), vec3(1.0, 0.62, 0.14), smoothstep(0.9, 1.0, ridge));
  col += lavaCol * clamp(lava, 0.0, 1.0) * heat * pulse;
  float fres = pow(1.0 - max(dot(Ng, V), 0.0), 3.0);
  col += vec3(1.0, 0.28, 0.08) * fres * (0.25 + 0.6 * day);
  gl_FragColor = vec4(finish(col), 1.0);
  #include <colorspace_fragment>
}
`;

/* ---------------- accessibility: a dry rocky world with a dust storm ---------------- */
export const ROCK_FRAG = /* glsl */ `
${COMMON}
void main() {
  vec3 p = normalize(vObj); vec3 Ng = normalize(vWN); vec3 V = normalize(cameraPosition - vWP);
  vec3 L = normalize(uSunPos - vWP);
  float h = fbm(p * 3.0 + 2.0, O(5));
  float m2 = fbm(p * 7.0, O(4));
  float rough = 1.0 - abs(2.0 * fbm(p * 5.0 + 11.0, O(4)) - 1.0);
  vec3 albedo = mix(mix(vec3(0.20, 0.085, 0.040), vec3(0.42, 0.20, 0.10), smoothstep(0.35, 0.6, h)), vec3(0.62, 0.40, 0.25), smoothstep(0.55, 0.8, m2));
  albedo *= 0.85 + 0.3 * rough;
  float ice = smoothstep(0.90, 0.97, abs(p.y) + (m2 - 0.5) * 0.08);
  albedo = mix(albedo, vec3(0.70, 0.72, 0.74), ice);
  vec3 N = bumpN(Ng, vWP, h * 0.8 + rough * 0.3, 0.09);
  float day = smoothstep(-0.05, 0.25, dot(Ng, L));
  float diff = max(dot(N, L), 0.0) * day;
  vec3 col = albedo * (diff * 3.0 * sunI(vWP) + 0.015);
  // the dust storm: a pale swirl that turns faster toward its eye
  float d = distance(p, uStormDir);
  float m = smoothstep(0.62, 0.0, d);
  vec3 q = rot(p, uStormDir, m * 4.0 + uTime * 0.12 * (1.0 - uCalm));
  float sn = fbm(q * 6.0, O(5));
  float sc = m * smoothstep(0.30, 0.55, sn);
  vec3 dust = mix(vec3(0.30, 0.17, 0.08), vec3(0.58, 0.38, 0.22), sn);
  col = mix(col, dust * (diff * 3.0 * sunI(vWP) + 0.02), clamp(sc * 1.2, 0.0, 1.0) * uStorm * 0.85);
  float fres = pow(1.0 - max(dot(Ng, V), 0.0), 3.5);
  col += vec3(0.85, 0.50, 0.30) * fres * (0.04 + 0.5 * day);
  gl_FragColor = vec4(finish(col), 1.0);
  #include <colorspace_fragment>
}
`;

/* ---------------- security: seas, land, ice, clouds, city lights and a red storm ---------------- */
export const EARTH_FRAG = /* glsl */ `
${COMMON}
void main() {
  vec3 p = normalize(vObj); vec3 Ng = normalize(vWN); vec3 V = normalize(cameraPosition - vWP);
  vec3 L = normalize(uSunPos - vWP);
  float h = fbm(p * 1.7 + 3.1, O(5));
  float land = smoothstep(0.50, 0.535, h);
  float shallow = smoothstep(0.40, 0.50, h);
  float n2 = fbm(p * 4.0, O(4));
  vec3 forest = mix(vec3(0.008, 0.026, 0.005), vec3(0.020, 0.030, 0.010), smoothstep(0.30, 0.48, n2));
  vec3 desert = mix(vec3(0.13, 0.085, 0.035), vec3(0.30, 0.24, 0.16), smoothstep(0.66, 1.0, n2));
  vec3 landCol = mix(forest, desert, smoothstep(0.48, 0.66, n2));
  vec3 oceanCol = mix(vec3(0.004, 0.022, 0.075), vec3(0.016, 0.130, 0.190), shallow);
  float ice = smoothstep(0.80, 0.92, abs(p.y) + (n2 - 0.5) * 0.16);
  vec3 albedo = mix(mix(oceanCol, landCol, land), vec3(0.80, 0.86, 0.92), ice);
  vec3 N = bumpN(Ng, vWP, h, 0.11 * (0.3 + 0.7 * land));
  float day = smoothstep(-0.06, 0.28, dot(Ng, L));
  float diff = max(dot(N, L), 0.0) * day;
  float I = sunI(vWP);
  vec3 col = albedo * (diff * vec3(1.0, 0.96, 0.9) * I + vec3(0.012, 0.02, 0.04));
  vec3 H = normalize(L + V);
  col += vec3(1.0, 0.95, 0.85) * pow(max(dot(N, H), 0.0), 90.0) * (1.0 - land) * (1.0 - ice) * day * 1.6;
  float night = smoothstep(0.06, -0.14, dot(Ng, L));
  float lights = smoothstep(0.58, 0.66, fbm(p * 90.0, O(2)));
  float pop = smoothstep(0.50, 0.62, fbm(p * 5.0 + 9.0, O(3)));
  float stormMask = smoothstep(0.66, 0.0, distance(p, uStormDir));
  vec3 emis = vec3(1.0, 0.62, 0.28) * lights * pop * land * (1.0 - ice) * night * (1.0 - stormMask * uStorm * 0.9) * 2.6;
  vec3 wind = vec3(uTime * 0.012 * (1.0 - uCalm), 0.0, 0.0);
  float c = fbm(p * 3.2 + wind + fbm(p * 1.6 + wind * 0.5, O(3)) * 0.8, O(5));
  float cov = smoothstep(0.54, 0.80, c);
  col = mix(col, vec3(0.95, 0.97, 1.0) * (diff * 0.85 * I + 0.012), cov * 0.88);
  emis *= (1.0 - cov * 0.9);
  float d = distance(p, uStormDir);
  float m = smoothstep(0.66, 0.0, d);
  vec3 q = rot(p, uStormDir, m * 5.0 + uTime * 0.15 * (1.0 - uCalm));
  float sn = fbm(q * 7.0, O(5));
  float sc = m * smoothstep(0.20, 0.46, sn);
  vec3 stormCol = mix(vec3(0.10, 0.004, 0.002), vec3(0.60, 0.035, 0.008), sn);
  float pulse = 0.85 + 0.15 * sin(uTime * 2.2 * (1.0 - uCalm));
  col = mix(col, stormCol * (0.25 + diff * 0.7 * I), clamp(sc * 1.7, 0.0, 1.0) * uStorm);
  emis += vec3(1.0, 0.07, 0.02) * sc * 1.1 * pulse * uStorm;
  col += emis;
  float fres = pow(1.0 - max(dot(Ng, V), 0.0), 3.0);
  col += vec3(0.26, 0.52, 1.0) * fres * (0.05 + 1.1 * day);
  gl_FragColor = vec4(finish(col), 1.0);
  #include <colorspace_fragment>
}
`;

/* ---------------- seo: a gas giant with bands and a great storm ---------------- */
export const GAS_FRAG = /* glsl */ `
${COMMON}
void main() {
  vec3 p = normalize(vObj); vec3 Ng = normalize(vWN); vec3 V = normalize(cameraPosition - vWP);
  vec3 L = normalize(uSunPos - vWP);
  float t = uTime * 0.02 * (1.0 - uCalm);
  float warp = fbm(vec3(p.x * 3.0 + t, p.y * 6.0, p.z * 3.0), O(4));
  float band = fbm(vec3(p.y * 11.0 + warp * 1.1, 0.7, 1.3), O(3));
  float fine = fbm(vec3(p.x * 10.0 - t * 3.0, p.y * 30.0 + warp * 2.0, p.z * 10.0), O(3));
  vec3 c1 = vec3(0.55, 0.40, 0.26); vec3 c2 = vec3(0.78, 0.60, 0.40); vec3 c3 = vec3(0.30, 0.18, 0.11); vec3 c4 = vec3(0.88, 0.80, 0.66);
  vec3 albedo = mix(mix(c3, c1, smoothstep(0.30, 0.50, band)), mix(c2, c4, smoothstep(0.55, 0.80, band)), smoothstep(0.45, 0.65, band));
  albedo *= 0.70 + 0.6 * fine;
  vec3 sd = vec3(p.x - uStormDir.x, (p.y - uStormDir.y) * 1.8, p.z - uStormDir.z);
  float d = length(sd);
  float m = smoothstep(0.62, 0.16, d);
  vec3 q = rot(p, uStormDir, m * 4.5 + uTime * 0.10 * (1.0 - uCalm));
  float sn = fbm(q * 8.0, O(4));
  vec3 spot = mix(vec3(0.16, 0.012, 0.006), vec3(0.50, 0.07, 0.025), smoothstep(0.25, 0.75, sn));
  spot *= 0.7 + 0.6 * smoothstep(0.15, 0.6, m);
  albedo = mix(albedo, spot, clamp(m * 2.0, 0.0, 1.0) * smoothstep(0.0, 0.5, uStorm));
  albedo = mix(albedo, vec3(0.9, 0.82, 0.7), clamp(m, 0.0, 1.0) * (1.0 - uStorm) * 0.35);
  float day = smoothstep(-0.35, 0.35, dot(Ng, L));
  float diff = max(dot(Ng, L) * 0.8 + 0.2, 0.0) * day;
  float limb = 0.55 + 0.45 * pow(max(dot(Ng, V), 0.0), 0.5);
  vec3 col = albedo * (diff * 3.0 * sunI(vWP) * limb * 0.42 + 0.02);
  col += vec3(1.0, 0.45, 0.2) * smoothstep(0.0, 0.2, dot(Ng, L)) * (1.0 - smoothstep(0.2, 0.5, dot(Ng, L))) * albedo * 0.5;
  float fres = pow(1.0 - max(dot(Ng, V), 0.0), 3.0);
  col += vec3(0.80, 0.62, 0.40) * fres * (0.03 + 0.35 * day);
  gl_FragColor = vec4(finish(col), 1.0);
  #include <colorspace_fragment>
}
`;

/* ---------------- links: a small ice world; broken links are cracks that glow red ---------------- */
export const ICE_FRAG = /* glsl */ `
${COMMON}
void main() {
  vec3 p = normalize(vObj); vec3 Ng = normalize(vWN); vec3 V = normalize(cameraPosition - vWP);
  vec3 L = normalize(uSunPos - vWP);
  float h = fbm(p * 3.0, O(5));
  float cr = 1.0 - abs(2.0 * fbm(p * 4.5 + 3.0, O(5)) - 1.0);
  float line = smoothstep(0.90, 0.975, cr);
  vec3 albedo = mix(vec3(0.55, 0.68, 0.80), vec3(0.88, 0.94, 0.99), smoothstep(0.3, 0.7, h));
  albedo = mix(albedo, vec3(0.16, 0.32, 0.50), line * 0.7);
  vec3 N = bumpN(Ng, vWP, h * 0.5 - line * 0.25, 0.12);
  float day = smoothstep(-0.05, 0.25, dot(Ng, L));
  float diff = max(dot(N, L), 0.0) * day;
  vec3 col = albedo * (diff * 3.0 * sunI(vWP) + 0.035);
  vec3 H = normalize(L + V);
  col += vec3(0.9, 0.95, 1.0) * pow(max(dot(N, H), 0.0), 60.0) * 0.8 * day;
  float broken = line * smoothstep(0.50, 0.72, fbm(p * 2.0 + 8.0, O(3)));
  float pulse = 0.85 + 0.15 * sin(uTime * 2.0 * (1.0 - uCalm) + h * 9.0);
  col += vec3(1.0, 0.10, 0.03) * broken * uStorm * 2.2 * pulse;
  float fres = pow(1.0 - max(dot(Ng, V), 0.0), 3.0);
  col += vec3(0.55, 0.75, 1.0) * fres * (0.05 + 0.5 * day);
  gl_FragColor = vec4(finish(col), 1.0);
  #include <colorspace_fragment>
}
`;

/* ---------------- the ring of the security planet, with its shield band ---------------- */
export const RING_FRAG2 = /* glsl */ `
${NOISE}
uniform vec3 uSunPos; uniform vec3 uCenter; uniform float uOuter; uniform float uStorm; uniform float uPlanetR;
varying vec3 vObj; varying vec3 vWP; varying vec3 vRN;
void main() {
  float r = length(vObj.xz) / uOuter;
  float band = fbm(vec3(r * 22.0, 1.3, 2.1), 3);
  float segA = smoothstep(0.62, 0.66, r) * (1.0 - smoothstep(0.78, 0.80, r)) * (0.9 - 0.2 * smoothstep(0.66, 0.78, r));
  float segB = smoothstep(0.80, 0.83, r) * (1.0 - smoothstep(0.95, 0.985, r)) * (0.8 - 0.35 * smoothstep(0.83, 0.95, r));
  float alpha = (segA + segB) * mix(0.15, 1.0, smoothstep(0.30, 0.60, band));
  float shield = smoothstep(0.785, 0.80, r) * (1.0 - smoothstep(0.80, 0.815, r));
  vec3 base = mix(vec3(0.30, 0.27, 0.24), vec3(0.62, 0.56, 0.48), smoothstep(0.3, 0.7, band));
  vec3 L = normalize(uSunPos - vWP);
  vec3 rel = vWP - uCenter;
  float t0 = -dot(rel, L);
  float d2 = dot(rel, rel) - t0 * t0;
  float shadow = t0 > 0.0 ? smoothstep(0.92 * uPlanetR, 1.06 * uPlanetR, sqrt(max(d2, 0.0))) : 1.0;
  float lit = 0.10 + 1.25 * abs(dot(normalize(vRN), L)) * shadow;
  float I = 3.2 * clamp(16.0 / length(uSunPos - vWP), 0.5, 2.4) / 3.2;
  vec3 col = base * lit * 0.8 * I;
  vec3 shieldCol = mix(vec3(0.25, 0.85, 1.0), vec3(1.0, 0.35, 0.22), uStorm * 0.55);
  col += shieldCol * shield * 1.1;
  alpha = max(alpha, shield * 0.85);
  col = 1.0 - exp(-col);
  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}
`;
export const RING_VERT2 = /* glsl */ `
varying vec3 vObj; varying vec3 vWP; varying vec3 vRN;
void main() {
  vObj = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  vRN = normalize(mat3(modelMatrix) * vec3(0.0, 1.0, 0.0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

/* ---------------- a cratered moon ---------------- */
export const MOON_FRAG2 = /* glsl */ `
${COMMON}
float cells(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); float m = 1.0;
  for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) for (int c = -1; c <= 1; c++) {
    vec3 g = vec3(float(a), float(b), float(c));
    vec3 o = vec3(hash31(i + g), hash31(i + g + 7.7), hash31(i + g + 13.1));
    m = min(m, length(g + o - f));
  }
  return m;
}
void main() {
  vec3 p = normalize(vObj);
  float mn = fbm(p * 5.0, O(4));
  float cr = cells(p * 5.0);
  float h = smoothstep(0.0, 0.5, cr) * 0.6 + mn * 0.4;
  vec3 Ng = normalize(vWN);
  vec3 N = bumpN(Ng, vWP, h, 0.30);
  vec3 L = normalize(uSunPos - vWP);
  float diff = max(dot(N, L), 0.0) * smoothstep(-0.05, 0.2, dot(Ng, L));
  vec3 alb = mix(vec3(0.020, 0.018, 0.016), vec3(0.14, 0.13, 0.12), mn) * (0.55 + 0.6 * smoothstep(0.0, 0.5, cr));
  vec3 col = alb * (diff * 3.4 * sunI(vWP) / 3.2 + 0.004);
  gl_FragColor = vec4(finish(col / 1.15 * 1.15), 1.0);
  #include <colorspace_fragment>
}
`;
