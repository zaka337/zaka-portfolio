import * as THREE from "three";

/* The shop's materials, written as shaders so that the baked light, the reflection picture and the mirror floor can be mixed the way the
   Blender pictures were (docs/BOUTIQUE.md has the picture of the whole pipeline).

   Every surface is   albedo x baked light  +  Fresnel x reflection  +  glow.
   The baked light comes from Blender (a vertex colour, or a small picture laid over the floor and walls); the reflection is Blender's picture of
   the shop seen from its middle, filtered by roughness (three's PMREM) and bent to the room's box, so a reflection moves as you walk.
   The renderer's own tone mapping (Khronos PBR Neutral, the same as the Blender pictures) and exposure finish the colour. */

export const ROOM_MIN = new THREE.Vector3(-5, 0, -12.5);
export const ROOM_MAX = new THREE.Vector3(5, 4.2, 0);
export const PROBE_AT = new THREE.Vector3(0, 1.7, -5.8);

export interface EnvState { tex: THREE.Texture; height: number }

export interface Shared {
  env: { value: THREE.Texture | null };
  probe: { value: THREE.Vector3 };
  boxMin: { value: THREE.Vector3 };
  boxMax: { value: THREE.Vector3 };
  lmMax: { value: number };
  time: { value: number };
  reflect: { value: THREE.Texture | null };
  reflectMat: { value: THREE.Matrix4 };
  reflectOn: { value: number };
  reflectTexel: { value: THREE.Vector2 };
}

export function makeShared(lmMax: number): Shared {
  return {
    env: { value: null },
    probe: { value: PROBE_AT.clone() },
    boxMin: { value: ROOM_MIN.clone() },
    boxMax: { value: ROOM_MAX.clone() },
    lmMax: { value: lmMax },
    time: { value: 0 },
    reflect: { value: null },
    reflectMat: { value: new THREE.Matrix4() },
    reflectOn: { value: 0 },
    reflectTexel: { value: new THREE.Vector2(1 / 512, 1 / 512) },
  };
}

/** Defines three's cube-UV helper needs (it reads the size of the PMREM picture from these). */
export function envDefines(height: number): Record<string, string | number> {
  const maxMip = Math.log2(height) - 2;
  return {
    ENVMAP_TYPE_CUBE_UV: "",
    CUBEUV_TEXEL_WIDTH: 1 / (3 * Math.max(Math.pow(2, maxMip), 7 * 16)),
    CUBEUV_TEXEL_HEIGHT: 1 / height,
    CUBEUV_MAX_MIP: maxMip.toFixed(1),
  };
}

const ENV_GLSL = /* glsl */`
#include <cube_uv_reflection_fragment>
uniform sampler2D uEnv;
uniform vec3 uProbe;
uniform vec3 uBoxMin;
uniform vec3 uBoxMax;
vec3 envDir(vec3 pos, vec3 dir) {
  vec3 inv = 1.0 / (dir + vec3(1e-5));
  vec3 t1 = (uBoxMax - pos) * inv;
  vec3 t2 = (uBoxMin - pos) * inv;
  vec3 tf = max(t1, t2);
  float t = min(min(tf.x, tf.y), tf.z);
  return normalize(pos + dir * t - uProbe);
}
vec3 envLight(vec3 pos, vec3 dir, float rough) { return textureCubeUV(uEnv, envDir(pos, dir), rough).rgb; }
float fresnel(float ndv, float f0) { return f0 + (1.0 - f0) * pow(1.0 - clamp(ndv, 0.0, 1.0), 5.0); }
vec3 fresnelC(float ndv, vec3 f0) { return f0 + (vec3(1.0) - f0) * pow(1.0 - clamp(ndv, 0.0, 1.0), 5.0); }
vec3 decodeLight(vec3 c, float lmMax) { return pow(max(c, vec3(0.0)), vec3(2.2)) * lmMax; }
`;

const FINISH = /* glsl */`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;

const COMMON_UNIFORMS = (s: Shared) => ({ uEnv: s.env, uProbe: s.probe, uBoxMin: s.boxMin, uBoxMax: s.boxMax, uLm: s.lmMax });

/* ---------------------------------------------------------------- lit surfaces of the room (vertex-baked)
   walnut, black and cream marble, leather, rug. The baked light is the vertex colour. A swatch picture (grain, veins) tints it when there is one. */
export interface LitOpts {
  albedo: [number, number, number];
  tex?: THREE.Texture | null;
  texMetres?: number;
  rough: number;
  spec: number;                 // how strong the polish is (0 = none, 1 = glossy marble)
  grainUp?: boolean;            // walnut: grain runs up walls and along the length of flat tops
  planar?: { u: THREE.Texture; origin: THREE.Vector3; ax: THREE.Vector3; ay: THREE.Vector3; su: number; sv: number } | null;   // take light from a picture instead of vertices
}

export function litMaterial(s: Shared, o: LitOpts, envHeight: number): THREE.ShaderMaterial {
  const planar = !!o.planar;
  const m = new THREE.ShaderMaterial({
    defines: { ...envDefines(envHeight), ...(planar ? { PLANAR_LIGHT: "" } : {}), ...(o.tex ? { USE_SWATCH: "" } : {}), ...(o.grainUp ? { GRAIN: "" } : {}) },
    uniforms: {
      ...COMMON_UNIFORMS(s),
      uAlbedo: { value: new THREE.Color().setRGB(o.albedo[0], o.albedo[1], o.albedo[2], THREE.LinearSRGBColorSpace) },
      uTex: { value: o.tex ?? null },
      uTexM: { value: o.texMetres ?? 1.2 },
      uRough: { value: o.rough },
      uSpec: { value: o.spec },
      uPlane: { value: o.planar?.u ?? null },
      uPOrigin: { value: o.planar?.origin ?? new THREE.Vector3() },
      uPX: { value: o.planar?.ax ?? new THREE.Vector3(1, 0, 0) },
      uPY: { value: o.planar?.ay ?? new THREE.Vector3(0, 1, 0) },
      uPSize: { value: new THREE.Vector2(o.planar?.su ?? 1, o.planar?.sv ?? 1) },
    },
    vertexShader: /* glsl */`
      attribute vec4 color;
      varying vec3 vW; varying vec3 vN; varying vec3 vL;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz; vN = normal.xyz; vL = color.rgb;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uAlbedo; uniform sampler2D uTex; uniform float uTexM; uniform float uRough; uniform float uSpec; uniform float uLm;
      uniform sampler2D uPlane; uniform vec3 uPOrigin; uniform vec3 uPX; uniform vec3 uPY; uniform vec2 uPSize;
      varying vec3 vW; varying vec3 vN; varying vec3 vL;
      ${ENV_GLSL}
      void main() {
        vec3 n = normalize(vN);
        vec3 V = normalize(cameraPosition - vW);
        #ifdef PLANAR_LIGHT
          vec3 d = vW - uPOrigin;
          vec2 uv = vec2(dot(d, uPX) / uPSize.x, dot(d, uPY) / uPSize.y);
          vec3 light = decodeLight(texture2D(uPlane, uv).rgb, uLm);
        #else
          vec3 light = decodeLight(vL, uLm);
        #endif
        vec3 alb = uAlbedo;
        #ifdef USE_SWATCH
          vec3 an = abs(n);
          vec2 p;
          #ifdef GRAIN
            p = an.y > 0.6 ? vec2(vW.x, vW.z) : (an.x > an.z ? vec2(vW.z, vW.y) : vec2(vW.x, vW.y));
          #else
            p = an.y > 0.6 ? vec2(vW.x, vW.z) : (an.x > an.z ? vec2(vW.z, vW.y) : vec2(vW.x, vW.y));
          #endif
          alb = texture2D(uTex, p / uTexM).rgb * uAlbedo;
        #endif
        float ndv = max(dot(n, V), 0.0);
        float F = fresnel(ndv, 0.04) * uSpec;
        vec3 refl = envLight(vW, reflect(-V, n), uRough);
        vec3 col = alb * light + refl * F;
        gl_FragColor = vec4(col, 1.0);
        ${FINISH}
      }`,
  });
  return m;
}

/* ---------------------------------------------------------------- metals (brass, gold, dark metal): colour = reflection tinted by the metal */
export function metalMaterial(s: Shared, color: [number, number, number], rough: number, envHeight: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    defines: envDefines(envHeight),
    uniforms: { ...COMMON_UNIFORMS(s), uCol: { value: new THREE.Color().setRGB(color[0], color[1], color[2], THREE.LinearSRGBColorSpace) }, uRough: { value: rough } },
    vertexShader: /* glsl */`
      varying vec3 vW; varying vec3 vN;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normal.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */`
      uniform vec3 uCol; uniform float uRough;
      varying vec3 vW; varying vec3 vN;
      ${ENV_GLSL}
      void main() {
        vec3 n = normalize(vN);
        vec3 V = normalize(cameraPosition - vW);
        float ndv = max(dot(n, V), 0.0);
        vec3 refl = envLight(vW, reflect(-V, n), uRough);
        vec3 col = refl * fresnelC(ndv, uCol) + uCol * 0.012;
        gl_FragColor = vec4(col, 1.0);
        ${FINISH}
      }`,
  });
}

/* ---------------------------------------------------------------- things that glow (LED lines, cove, downlights, the sign) */
export function glowMaterial(color: [number, number, number], strength: number, radial?: { cx: number; cy: number; sx: number; sy: number; centre: number; edge: number; r1: number }): THREE.ShaderMaterial {
  const u: Record<string, THREE.IUniform> = {
    uCol: { value: new THREE.Color().setRGB(color[0] * strength, color[1] * strength, color[2] * strength, THREE.LinearSRGBColorSpace) },
    uRad: { value: radial ? new THREE.Vector4(radial.cx, radial.cy, radial.sx, radial.sy) : new THREE.Vector4() },
    uRadK: { value: radial ? new THREE.Vector3(radial.centre / strength, radial.edge / strength, radial.r1) : new THREE.Vector3(1, 1, 1) },
  };
  return new THREE.ShaderMaterial({
    defines: radial ? { RADIAL: "" } : {},
    uniforms: u,
    vertexShader: /* glsl */`varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */`
      uniform vec3 uCol; uniform vec4 uRad; uniform vec3 uRadK;
      varying vec3 vW;
      void main() {
        vec3 c = uCol;
        #ifdef RADIAL
          float r = length(vec2((vW.x - uRad.x) * uRad.z, (vW.y - uRad.y) * uRad.w));
          float f = clamp(r / uRadK.z, 0.0, 1.0);
          c *= mix(uRadK.x, uRadK.y, f);
        #endif
        gl_FragColor = vec4(c, 1.0);
        ${FINISH}
      }`,
  });
}

/* ---------------------------------------------------------------- the shelves' glass: nearly clear, a reflection that grows towards the edges */
export function glassMaterial(s: Shared, envHeight: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    defines: envDefines(envHeight),
    uniforms: { ...COMMON_UNIFORMS(s) },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      varying vec3 vW; varying vec3 vN;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normal.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */`
      varying vec3 vW; varying vec3 vN;
      ${ENV_GLSL}
      void main() {
        vec3 n = normalize(vN);
        vec3 V = normalize(cameraPosition - vW);
        float ndv = abs(dot(n, V));
        vec3 refl = envLight(vW, reflect(-V, n * sign(dot(n, V))), 0.06);
        gl_FragColor = vec4(refl * fresnel(ndv, 0.05) * 1.1, 1.0);
        ${FINISH}
      }`,
  });
}

/* ---------------------------------------------------------------- flat surfaces baked as pictures: floor, ceiling, walls
   uv comes from the world position, so any part of the plane (a pier beside the glass front, the strip over the doors) can use the same picture. */
export interface PlaneOpts {
  light: THREE.Texture;
  origin: THREE.Vector3; ax: THREE.Vector3; ay: THREE.Vector3; su: number; sv: number;
  albedo: [number, number, number];
  tex?: { map: THREE.Texture; kind: "floor" | "swatch"; floor?: { origin: [number, number]; size: [number, number] }; metres?: number } | null;
  rough: number; spec: number;
  mirror?: boolean;             // the floor: add the live reflection
}

export function planeMaterial(s: Shared, o: PlaneOpts, envHeight: number): THREE.ShaderMaterial {
  const floor = o.tex?.kind === "floor";
  return new THREE.ShaderMaterial({
    defines: { ...envDefines(envHeight), ...(o.tex ? (floor ? { FLOORTEX: "" } : { SWATCH: "" }) : {}), ...(o.mirror ? { MIRROR: "" } : {}) },
    uniforms: {
      ...COMMON_UNIFORMS(s),
      uLight: { value: o.light },
      uOrigin: { value: o.origin }, uAX: { value: o.ax }, uAY: { value: o.ay }, uSize: { value: new THREE.Vector2(o.su, o.sv) },
      uAlbedo: { value: new THREE.Color().setRGB(o.albedo[0], o.albedo[1], o.albedo[2], THREE.LinearSRGBColorSpace) },
      uTex: { value: o.tex?.map ?? null },
      uFloorO: { value: new THREE.Vector2(...(o.tex?.floor?.origin ?? [0, 0])) },
      uFloorS: { value: new THREE.Vector2(...(o.tex?.floor?.size ?? [1, 1])) },
      uTexM: { value: o.tex?.metres ?? 1.2 },
      uRough: { value: o.rough }, uSpec: { value: o.spec },
      uReflect: s.reflect as THREE.IUniform, uReflectMat: s.reflectMat, uReflectOn: s.reflectOn, uTexel: s.reflectTexel,
    },
    vertexShader: /* glsl */`
      varying vec3 vW;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uLight; uniform vec3 uOrigin; uniform vec3 uAX; uniform vec3 uAY; uniform vec2 uSize; uniform vec3 uAlbedo;
      uniform sampler2D uTex; uniform vec2 uFloorO; uniform vec2 uFloorS; uniform float uTexM; uniform float uRough; uniform float uSpec; uniform float uLm;
      uniform sampler2D uReflect; uniform mat4 uReflectMat; uniform float uReflectOn; uniform vec2 uTexel;
      varying vec3 vW;
      ${ENV_GLSL}
      void main() {
        vec3 d = vW - uOrigin;
        vec2 uv = vec2(dot(d, uAX) / uSize.x, dot(d, uAY) / uSize.y);
        vec3 light = decodeLight(texture2D(uLight, uv).rgb, uLm);
        vec3 alb = uAlbedo;
        #ifdef FLOORTEX
          alb = texture2D(uTex, vec2((vW.x - uFloorO.x) / uFloorS.x, 1.0 - (-vW.z - uFloorO.y) / uFloorS.y)).rgb;
        #endif
        #ifdef SWATCH
          alb = texture2D(uTex, vec2(vW.x, vW.y) / uTexM).rgb * uAlbedo;
        #endif
        vec3 V = normalize(cameraPosition - vW);
        vec3 n = normalize(cross(uAX, uAY));
        n *= sign(dot(n, V) + 1e-5);
        float ndv = max(dot(n, V), 0.0);
        float F = fresnel(ndv, 0.04) * uSpec;
        vec3 refl;
        #ifdef MIRROR
          if (uReflectOn > 0.5) {
            vec4 rc = uReflectMat * vec4(vW, 1.0);
            vec2 ruv = rc.xy / rc.w;
            vec3 a = texture2D(uReflect, ruv).rgb;
            vec3 b = texture2D(uReflect, ruv + vec2(uTexel.x * 2.0, uTexel.y * 2.0)).rgb;
            vec3 c = texture2D(uReflect, ruv - vec2(uTexel.x * 2.0, uTexel.y * 2.0)).rgb;
            vec3 e = texture2D(uReflect, ruv + vec2(-uTexel.x * 2.0, uTexel.y * 2.0)).rgb;
            vec3 f = texture2D(uReflect, ruv + vec2(uTexel.x * 2.0, -uTexel.y * 2.0)).rgb;
            refl = (a * 2.0 + b + c + e + f) / 6.0;
          } else {
            refl = envLight(vW, reflect(-V, n), uRough + 0.12);
          }
        #else
          refl = envLight(vW, reflect(-V, n), uRough);
        #endif
        vec3 col = alb * light + refl * F;
        gl_FragColor = vec4(col, 1.0);
        ${FINISH}
      }`,
  });
}

/* ---------------------------------------------------------------- the plaza at night: ground, the stone front, planters, hedges
   Simple on purpose: a base colour, a little ambient, pools of light under the street lamps, a spill of warm light from the shop's glass front, and
   (for the ground) the live reflection, so the lit front shows in the wet-looking stone. */
export interface StoneOpts {
  base: [number, number, number];
  rough?: number; spec?: number; ambient?: number;
  pools?: Array<[number, number, number, number]>;          // lamp pools: x, y, z, radius
  poolColor?: [number, number, number]; poolK?: number;
  spill?: { at: [number, number, number]; k: number; reach: number };
  paving?: boolean; flute?: number; mirror?: boolean; grain?: number;
}

export function stoneMaterial(s: Shared, o: StoneOpts, envHeight: number): THREE.ShaderMaterial {
  const pools = Array.from({ length: 4 }, (_, i) => new THREE.Vector4(...(o.pools?.[i] ?? [0, -100, 0, 1])));
  return new THREE.ShaderMaterial({
    defines: { ...envDefines(envHeight), ...(o.paving ? { PAVING: "" } : {}), ...(o.flute ? { FLUTES: "" } : {}), ...(o.mirror ? { MIRROR: "" } : {}) },
    uniforms: {
      ...COMMON_UNIFORMS(s),
      uBase: { value: new THREE.Color().setRGB(o.base[0], o.base[1], o.base[2], THREE.LinearSRGBColorSpace) },
      uRough: { value: o.rough ?? 0.5 }, uSpec: { value: o.spec ?? 0.5 }, uAmbient: { value: o.ambient ?? 0.02 },
      uPools: { value: pools },
      uPoolCol: { value: new THREE.Vector3(...(o.poolColor ?? [1.0, 0.72, 0.42])) }, uPoolK: { value: o.poolK ?? 0.5 },
      uSpillAt: { value: new THREE.Vector3(...(o.spill?.at ?? [0, 1.8, 0.5])) }, uSpill: { value: new THREE.Vector2(o.spill?.k ?? 0, o.spill?.reach ?? 6) },
      uFlute: { value: o.flute ?? 8 }, uGrain: { value: o.grain ?? 0.12 },
      uReflect: s.reflect as THREE.IUniform, uReflectMat: s.reflectMat, uReflectOn: s.reflectOn, uTexel: s.reflectTexel,
    },
    vertexShader: /* glsl */`
      varying vec3 vW; varying vec3 vN;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */`
      uniform vec3 uBase; uniform float uRough; uniform float uSpec; uniform float uAmbient;
      uniform vec4 uPools[4]; uniform vec3 uPoolCol; uniform float uPoolK; uniform vec3 uSpillAt; uniform vec2 uSpill; uniform float uFlute; uniform float uGrain;
      uniform sampler2D uReflect; uniform mat4 uReflectMat; uniform float uReflectOn; uniform vec2 uTexel;
      varying vec3 vW; varying vec3 vN;
      ${ENV_GLSL}
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        vec3 n = normalize(vN);
        vec3 V = normalize(cameraPosition - vW);
        vec3 alb = uBase;
        vec2 q = abs(n.y) > 0.5 ? vW.xz : (abs(n.x) > abs(n.z) ? vW.zy : vW.xy);
        alb *= 1.0 - uGrain + uGrain * 2.0 * (vnoise(q * 3.0) * 0.6 + vnoise(q * 17.0) * 0.4);
        #ifdef PAVING
          vec2 g = vW.xz / 1.4;
          vec2 f = abs(fract(g) - 0.5);
          float joint = smoothstep(0.488, 0.5, max(f.x, f.y));
          alb *= (1.0 - 0.55 * joint) * (0.86 + 0.28 * hash(floor(g)));
        #endif
        #ifdef FLUTES
          alb *= 0.72 + 0.28 * (0.5 + 0.5 * sin(vW.x * 6.2831853 * uFlute));
        #endif
        float pools = 0.0;
        for (int i = 0; i < 4; i++) { float d = distance(vW, uPools[i].xyz) / uPools[i].w; pools += exp(-d * d * 2.2); }
        vec3 toS = uSpillAt - vW;
        float sd = length(toS);
        float spill = uSpill.x * exp(-sd / uSpill.y) * (0.35 + 0.65 * max(dot(n, toS / sd), 0.0));
        vec3 light = vec3(uAmbient) + uPoolCol * (pools * uPoolK * (0.4 + 0.6 * max(n.y, 0.0))) + vec3(1.0, 0.72, 0.42) * spill;
        float ndv = max(dot(n, V), 0.0);
        float F = fresnel(ndv, 0.04) * uSpec;
        vec3 refl;
        #ifdef MIRROR
          if (uReflectOn > 0.5) {
            vec4 rc = uReflectMat * vec4(vW, 1.0);
            vec2 ruv = rc.xy / rc.w;
            vec3 a = texture2D(uReflect, ruv).rgb;
            vec3 b = texture2D(uReflect, ruv + vec2(uTexel.x * 2.5, uTexel.y * 2.5)).rgb;
            vec3 c = texture2D(uReflect, ruv - vec2(uTexel.x * 2.5, uTexel.y * 2.5)).rgb;
            vec3 e = texture2D(uReflect, ruv + vec2(-uTexel.x * 2.5, uTexel.y * 2.5)).rgb;
            vec3 h = texture2D(uReflect, ruv + vec2(uTexel.x * 2.5, -uTexel.y * 2.5)).rgb;
            refl = (a * 2.0 + b + c + e + h) / 6.0;
            // the stone is not a mirror: slabs and grit scatter it
            refl *= 0.75 + 0.25 * vnoise(vW.xz * 9.0);
          } else {
            refl = vec3(0.02);
          }
        #else
          refl = envLight(vW, reflect(-V, n), uRough);
        #endif
        vec3 col = alb * light + refl * F;
        gl_FragColor = vec4(col, 1.0);
        ${FINISH}
      }`,
  });
}

export function skyMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: /* glsl */`varying vec3 vD; void main() { vD = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = (projectionMatrix * p).xyww; }`,
    fragmentShader: /* glsl */`
      varying vec3 vD;
      float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      void main() {
        vec3 d = normalize(vD);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 col = mix(vec3(0.030, 0.024, 0.030), vec3(0.0035, 0.005, 0.014), pow(h, 0.45));
        col += vec3(0.10, 0.05, 0.02) * exp(-abs(d.y) * 9.0) * 0.55;
        vec3 sp = floor(d * 320.0);
        float s = hash(sp);
        col += vec3(0.9, 0.92, 1.0) * smoothstep(0.9965, 1.0, s) * smoothstep(0.08, 0.4, d.y) * 0.5;
        gl_FragColor = vec4(col, 1.0);
        ${FINISH}
      }`,
  });
}

/* ---------------------------------------------------------------- bottles on the shelves (instanced; one light colour per bottle) */
export function bottleMaterial(s: Shared, envHeight: number, clear: boolean): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    defines: { ...envDefines(envHeight), ...(clear ? { CLEAR: "" } : {}) },
    uniforms: { ...COMMON_UNIFORMS(s), uTime: s.time },
    transparent: clear, depthWrite: !clear, blending: clear ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: /* glsl */`
      attribute vec4 alb; attribute vec4 mr;
      attribute vec3 aLight; attribute float aHover;
      varying vec3 vW; varying vec3 vN; varying vec3 vA; varying vec3 vM; varying vec3 vL; varying float vH;
      void main() {
        vec4 p = vec4(position, 1.0);
        vec3 n = normal.xyz;
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
          n = mat3(instanceMatrix) * n;
        #endif
        vec4 w = modelMatrix * p;
        vW = w.xyz; vN = normalize(n); vA = alb.rgb; vM = mr.rgb; vL = aLight; vH = aHover;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */`
      uniform float uTime;
      varying vec3 vW; varying vec3 vN; varying vec3 vA; varying vec3 vM; varying vec3 vL; varying float vH;
      ${ENV_GLSL}
      void main() {
        vec3 n = normalize(vN);
        vec3 V = normalize(cameraPosition - vW);
        float ndv = max(dot(n, V), 0.0);
        vec3 alb = pow(vA, vec3(2.2));
        float metal = vM.r, rough = max(vM.g, 0.04), glass = vM.b;
        vec3 refl = envLight(vW, reflect(-V, n), rough);
        #ifdef CLEAR
          vec3 col = refl * fresnel(ndv, 0.06) * 1.2 + alb * 0.02;
        #else
          vec3 f0 = mix(vec3(0.04), alb, metal);
          vec3 F = fresnelC(ndv, f0);
          vec3 diff = alb * (1.0 - metal) * vL;
          vec3 col = diff + refl * F;
          // tinted glass and liquid: lit from behind by the glowing shelf, darker where the glass is thick and edge-on
          col += glass * alb * (0.55 + 0.9 * (1.0 - ndv)) * vL * 1.4;
        #endif
        col += vH * vec3(0.9, 0.62, 0.28) * (0.25 + 0.75 * pow(1.0 - ndv, 2.0)) * (0.8 + 0.2 * sin(uTime * 5.0));
        gl_FragColor = vec4(col, 1.0);
        ${FINISH}
      }`,
  });
}
