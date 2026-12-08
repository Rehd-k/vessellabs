'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { applyOceanPalette, createOceanMaterial } from './OceanShader';
import { getScenePalette, type SceneMode } from './sceneTheme';

export function Ocean({
  reducedMotion = false,
  detail = 'high',
  mode = 'dark',
}: {
  reducedMotion?: boolean;
  detail?: 'high' | 'low';
  mode?: SceneMode;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const palette = getScenePalette(mode);
  const material = useMemo(
    () => createOceanMaterial(palette.ocean, palette.fog),
    [palette.ocean, palette.fog],
  );

  useEffect(() => () => material.dispose(), [material]);

  useEffect(() => {
    const next = getScenePalette(mode);
    applyOceanPalette(material, next.ocean, next.fog);
  }, [material, mode]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material as THREE.ShaderMaterial;
    if (reducedMotion) {
      mat.uniforms.uTime.value = 0;
      mat.uniforms.uWaveAmp.value = 0.018;
      return;
    }
    mat.uniforms.uTime.value = clock.getElapsedTime();
    mat.uniforms.uWaveAmp.value = detail === 'high' ? 0.085 : 0.05;
  });

  const segments = detail === 'high' ? 96 : 48;

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1.15, 0]}
      material={material}
      frustumCulled={false}
    >
      {/* Large enough that the soft fade reaches sky before any hard edge. */}
      <planeGeometry args={[260, 260, segments, segments]} />
    </mesh>
  );
}
