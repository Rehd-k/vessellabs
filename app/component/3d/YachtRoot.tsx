'use client';

import { useCallback, useRef, useState } from 'react';
import * as THREE from 'three';
import { SailAnimation, type SailTargets } from './SailAnimation';
import type { SceneMode } from './sceneTheme';
import { YachtMovement } from './YachtMovement';
import { YachtModel } from './YachtModel';
import {
  getYachtLayout,
  yachtConfig,
  type YachtViewport,
} from './yachtConfig';

/**
 * Yacht centrepiece: responsive pose, motion + sails, GLB or placeholder.
 */
export function YachtRoot({
  reducedMotion = false,
  detail = 'high',
  mode = 'dark',
  viewport = 'desktop',
}: {
  reducedMotion?: boolean;
  detail?: 'high' | 'low';
  mode?: SceneMode;
  viewport?: YachtViewport;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const sailTargetsRef = useRef<SailTargets>({ mainSail: null, jib: null });
  const [gltf, setGltf] = useState<{
    scene: THREE.Group;
    animations: THREE.AnimationClip[];
  } | null>(null);

  const layout = getYachtLayout(viewport);
  const responsiveScale =
    layout.scale *
    (yachtConfig.usePlaceholder ? (detail === 'high' ? 1 : 0.92) : detail === 'high' ? 1 : 0.94);

  const onSceneReady = useCallback(
    (scene: THREE.Group, animations: THREE.AnimationClip[]) => {
      setGltf((prev) => {
        if (prev?.scene === scene) return prev;
        return { scene, animations };
      });
    },
    [],
  );

  return (
    <group
      ref={groupRef}
      position={[...layout.position]}
      rotation={[...yachtConfig.rotation]}
      scale={responsiveScale}
    >
      <YachtMovement
        groupRef={groupRef}
        basePosition={layout.position}
        reducedMotion={reducedMotion}
      />
      <YachtModel
        detail={detail}
        mode={mode}
        sailTargetsRef={sailTargetsRef}
        onSceneReady={onSceneReady}
      />
      <SailAnimation
        root={gltf?.scene ?? null}
        animations={gltf?.animations}
        sailTargetsRef={sailTargetsRef}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
