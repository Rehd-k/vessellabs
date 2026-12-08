'use client';

import { useFrame } from '@react-three/fiber';
import type { MutableRefObject } from 'react';
import * as THREE from 'three';
import { yachtConfig, type Vec3 } from './yachtConfig';

/**
 * Applies cinematic bob / roll / drift to a yacht root group.
 * Base pose is supplied by the parent (responsive layout).
 */
export function useYachtMovement(
  groupRef: MutableRefObject<THREE.Group | null>,
  basePosition: Vec3,
  reducedMotion = false,
) {
  const { rotation, motion } = yachtConfig;

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) return;

    if (reducedMotion) {
      group.position.set(basePosition[0], basePosition[1], basePosition[2]);
      group.rotation.set(rotation[0], rotation[1], rotation[2]);
      return;
    }

    const t = clock.getElapsedTime();
    group.position.x = basePosition[0] + Math.sin(t * 0.22) * motion.forward;
    group.position.y = basePosition[1] + Math.sin(t * 0.7) * motion.bob;
    group.position.z = basePosition[2];
    group.rotation.x = rotation[0] + Math.sin(t * 0.4) * motion.pitch;
    group.rotation.y = rotation[1] + Math.sin(t * 0.3) * motion.yaw;
    group.rotation.z = rotation[2] + Math.sin(t * 0.5) * motion.roll;
  });
}

/** Null render component so movement can live beside JSX children if preferred. */
export function YachtMovement({
  groupRef,
  basePosition,
  reducedMotion = false,
}: {
  groupRef: MutableRefObject<THREE.Group | null>;
  basePosition: Vec3;
  reducedMotion?: boolean;
}) {
  useYachtMovement(groupRef, basePosition, reducedMotion);
  return null;
}
