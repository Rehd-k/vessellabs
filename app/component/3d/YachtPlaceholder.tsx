'use client';

import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import type { SailTargets } from './SailAnimation';
import type { SceneMode } from './sceneTheme';

/**
 * Temporary procedural sailing yacht for development.
 * Replace by setting yachtConfig.usePlaceholder = false and adding a GLB.
 */
export function YachtPlaceholder({
  detail = 'high',
  mode = 'dark',
  sailTargetsRef,
}: {
  detail?: 'high' | 'low';
  mode?: SceneMode;
  sailTargetsRef?: React.MutableRefObject<SailTargets>;
}) {
  const mainSail = useRef<THREE.Mesh>(null);
  const jib = useRef<THREE.Mesh>(null);
  const hullSegments = detail === 'high' ? 24 : 12;
  const light = mode === 'light';

  useLayoutEffect(() => {
    if (!sailTargetsRef) return;
    sailTargetsRef.current = {
      mainSail: mainSail.current,
      jib: jib.current,
    };
  }, [sailTargetsRef]);

  return (
    <group>
      <mesh castShadow={false}>
        <boxGeometry args={[3.2, 0.55, 0.9, hullSegments, 1, 1]} />
        <meshStandardMaterial
          color={light ? '#D5DEE6' : '#E8EEF2'}
          metalness={0.35}
          roughness={0.4}
        />
      </mesh>
      <mesh position={[1.55, -0.05, 0]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[1.1, 0.45, 0.75]} />
        <meshStandardMaterial
          color={light ? '#C3D0DA' : '#D7DEE4'}
          metalness={0.3}
          roughness={0.45}
        />
      </mesh>
      <mesh position={[-0.15, 0.45, 0]}>
        <boxGeometry args={[1.4, 0.45, 0.65]} />
        <meshStandardMaterial
          color={light ? '#EEF3F6' : '#F4F8FA'}
          metalness={0.2}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[0.2, 1.55, 0]}>
        <cylinderGeometry args={[0.035, 0.045, 2.6, 8]} />
        <meshStandardMaterial color="#4E6574" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh ref={mainSail} position={[0.55, 1.35, 0.02]} rotation={[0, 0, -0.12]}>
        <planeGeometry args={[1.5, 2.1]} />
        <meshStandardMaterial
          color="#F4F8FA"
          side={THREE.DoubleSide}
          transparent
          opacity={0.94}
          roughness={0.85}
        />
      </mesh>
      <mesh ref={jib} position={[1.35, 1.05, 0.02]} rotation={[0, 0, 0.35]}>
        <planeGeometry args={[0.9, 1.4]} />
        <meshStandardMaterial
          color="#E7EEF2"
          side={THREE.DoubleSide}
          transparent
          opacity={0.9}
          roughness={0.85}
        />
      </mesh>
      <mesh position={[0, -0.22, 0]}>
        <boxGeometry args={[3.15, 0.06, 0.92]} />
        <meshStandardMaterial color="#39D6C1" metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]}>
        <circleGeometry args={[1.6, 24]} />
        <meshBasicMaterial
          color="#071725"
          transparent
          opacity={light ? 0.18 : 0.28}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
