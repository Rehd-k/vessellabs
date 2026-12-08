import * as THREE from 'three';
import type { ScenePalette } from './sceneTheme';

export const oceanVertexShader = /* glsl */ `
uniform float uTime;
uniform float uWaveAmp;
uniform float uWaveSpeed;

varying vec3 vWorldPos;
varying vec3 vNormalW;

void main() {
  vec3 pos = position;

  float t = uTime * uWaveSpeed;
  float w1 = sin(pos.x * 0.12 + t * 0.55) * cos(pos.y * 0.08 + t * 0.35);
  float w2 = sin(pos.x * 0.28 - t * 0.4 + pos.y * 0.15) * 0.55;
  float w3 = sin(pos.x * 0.55 + pos.y * 0.42 + t * 0.7) * 0.22;
  float displacement = (w1 + w2 + w3) * uWaveAmp;
  pos.z += displacement;

  float e = 0.45;
  float hx = (
    sin((pos.x + e) * 0.12 + t * 0.55) * cos(pos.y * 0.08 + t * 0.35)
    + sin((pos.x + e) * 0.28 - t * 0.4 + pos.y * 0.15) * 0.55
    + sin((pos.x + e) * 0.55 + pos.y * 0.42 + t * 0.7) * 0.22
  ) * uWaveAmp;
  float hz = (
    sin(pos.x * 0.12 + t * 0.55) * cos((pos.y + e) * 0.08 + t * 0.35)
    + sin(pos.x * 0.28 - t * 0.4 + (pos.y + e) * 0.15) * 0.55
    + sin(pos.x * 0.55 + (pos.y + e) * 0.42 + t * 0.7) * 0.22
  ) * uWaveAmp;

  vec3 tangent = normalize(vec3(e, 0.0, hx - displacement));
  vec3 bitangent = normalize(vec3(0.0, e, hz - displacement));
  vec3 nLocal = normalize(cross(tangent, bitangent));

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorldPos = world.xyz;
  vNormalW = normalize(mat3(modelMatrix) * nLocal);

  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const oceanFragmentShader = /* glsl */ `
uniform vec3 uDeepColor;
uniform vec3 uShallowColor;
uniform vec3 uHorizonColor;
uniform vec3 uSkyReflect;
uniform vec3 uSpecularColor;
uniform vec3 uFogColor;
uniform vec3 uLightDir;
uniform float uRoughness;
uniform float uOpacity;
uniform float uTime;
uniform float uFadeStart;
uniform float uFadeEnd;

varying vec3 vWorldPos;
varying vec3 vNormalW;

void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uLightDir);

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);
  fresnel = clamp(fresnel, 0.0, 1.0);

  // Distance from camera on the water plane — drives horizon haze.
  float dist = length(vWorldPos.xz - cameraPosition.xz);
  float depthMix = smoothstep(6.0, 55.0, dist);
  vec3 base = mix(uShallowColor, uDeepColor, depthMix);

  // Near water stays deep; distant water lifts toward sky reflection.
  vec3 water = mix(base, uHorizonColor, fresnel * 0.45);
  water = mix(water, uSkyReflect, depthMix * 0.55 + fresnel * 0.25);

  vec3 H = normalize(L + V);
  float NdotH = max(dot(N, H), 0.0);
  float specPower = mix(110.0, 32.0, uRoughness);
  float spec = pow(NdotH, specPower) * (1.0 - uRoughness * 0.65);
  // Specular dies out near the horizon so the seam stays soft.
  water += uSpecularColor * spec * 0.45 * (1.0 - depthMix);

  float micro = 0.015 * sin(vWorldPos.x * 1.3 + uTime * 0.4) * cos(vWorldPos.z * 1.1);
  water += micro * (1.0 - depthMix);

  // Soft dissolve into sky/fog — removes the hard ocean edge.
  float haze = smoothstep(uFadeStart, uFadeEnd, dist);
  water = mix(water, uFogColor, haze);

  float alpha = uOpacity * (1.0 - haze * 0.92);
  if (alpha < 0.02) discard;

  gl_FragColor = vec4(water, alpha);
}
`;

export function createOceanMaterial(palette: ScenePalette['ocean'], fog: string) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uWaveAmp: { value: 0.065 },
      uWaveSpeed: { value: 1 },
      uDeepColor: { value: new THREE.Color(palette.deep) },
      uShallowColor: { value: new THREE.Color(palette.shallow) },
      uHorizonColor: { value: new THREE.Color(palette.horizon) },
      uSkyReflect: { value: new THREE.Color(palette.skyReflect) },
      uSpecularColor: { value: new THREE.Color(palette.specular) },
      uFogColor: { value: new THREE.Color(fog) },
      uLightDir: { value: new THREE.Vector3(0.35, 0.55, 0.65).normalize() },
      uRoughness: { value: palette.roughness },
      uOpacity: { value: palette.opacity },
      uFadeStart: { value: palette.fadeStart },
      uFadeEnd: { value: palette.fadeEnd },
    },
    vertexShader: oceanVertexShader,
    fragmentShader: oceanFragmentShader,
    transparent: true,
    depthWrite: true,
  });
}

export function applyOceanPalette(
  material: THREE.ShaderMaterial,
  palette: ScenePalette['ocean'],
  fog: string,
) {
  material.uniforms.uDeepColor.value.set(palette.deep);
  material.uniforms.uShallowColor.value.set(palette.shallow);
  material.uniforms.uHorizonColor.value.set(palette.horizon);
  material.uniforms.uSkyReflect.value.set(palette.skyReflect);
  material.uniforms.uSpecularColor.value.set(palette.specular);
  material.uniforms.uFogColor.value.set(fog);
  material.uniforms.uRoughness.value = palette.roughness;
  material.uniforms.uOpacity.value = palette.opacity;
  material.uniforms.uFadeStart.value = palette.fadeStart;
  material.uniforms.uFadeEnd.value = palette.fadeEnd;
}
