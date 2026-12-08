'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { getScenePalette, type SceneMode } from './sceneTheme';

/**
 * Full-surround gradient dome.
 * Below the horizon paints sea colour so ocean fade meets continuous sky/haze.
 */
export function Sky({ mode = 'dark' }: { mode?: SceneMode }) {
  const material = useMemo(() => {
    const sky = getScenePalette(mode).sky;
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      fog: false,
      uniforms: {
        uTop: { value: new THREE.Color(sky.top) },
        uMid: { value: new THREE.Color(sky.mid) },
        uHorizon: { value: new THREE.Color(sky.horizon) },
        uSea: { value: new THREE.Color(sky.sea) },
        uGlow: { value: new THREE.Color(sky.glow) },
        uGlowStrength: { value: sky.glowStrength },
      },
      vertexShader: /* glsl */ `
        varying vec3 vPos;
        void main() {
          vPos = position;
          vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          // Keep sky at the far plane so it always fills the backdrop.
          gl_Position = clip.xyww;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uSea;
        uniform vec3 uGlow;
        uniform float uGlowStrength;
        varying vec3 vPos;

        void main() {
          vec3 dir = normalize(vPos);
          float y = dir.y;

          // Soft atmospheric bands.
          vec3 col;
          if (y > 0.0) {
            float h = smoothstep(0.0, 0.55, y);
            float h2 = smoothstep(0.35, 1.0, y);
            col = mix(uHorizon, uMid, h);
            col = mix(col, uTop, h2);
          } else {
            // Below horizon: sea continuity, then deepen.
            float d = smoothstep(0.0, -0.35, y);
            col = mix(uHorizon, uSea, d);
            col = mix(col, uSea * 0.72, smoothstep(-0.15, -0.7, y));
          }

          // Horizon haze bloom — hides the sea/sky join.
          float band = exp(-pow(y * 18.0, 2.0));
          col = mix(col, uHorizon, band * 0.55);

          float glowBand = exp(-pow((y - 0.03) * 12.0, 2.0));
          float azimuth = max(dir.z * 0.5 + 0.5, 0.0);
          col += uGlow * glowBand * azimuth * uGlowStrength;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, []);

  useEffect(() => () => material.dispose(), [material]);

  useEffect(() => {
    const sky = getScenePalette(mode).sky;
    material.uniforms.uTop.value.set(sky.top);
    material.uniforms.uMid.value.set(sky.mid);
    material.uniforms.uHorizon.value.set(sky.horizon);
    material.uniforms.uSea.value.set(sky.sea);
    material.uniforms.uGlow.value.set(sky.glow);
    material.uniforms.uGlowStrength.value = sky.glowStrength;
  }, [material, mode]);

  return (
    <mesh material={material} renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[1, 48, 24]} />
    </mesh>
  );
}
