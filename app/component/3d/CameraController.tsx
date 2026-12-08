'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getYachtLayout, type YachtViewport } from './yachtConfig';

export type CameraPointerState = {
  progress: number;
  pointerX: number;
  pointerY: number;
};

/** Pulled back to frame the large container ship without crowding hero copy. */
const CAM_START = { x: 10.5, y: 4.4, z: 15.5 } as const;
const CAM_NEAR = { x: 6.4, y: 3.3, z: 11 } as const;

/**
 * Scroll-driven cinematic path + extremely subtle pointer parallax.
 * Progress 0→1 is ship approach only; page scroll continues after the hero track.
 */
export function CameraController({
  stateRef,
  reducedMotion = false,
  pointerEnabled = true,
  viewport = 'desktop',
}: {
  stateRef: React.MutableRefObject<CameraPointerState>;
  reducedMotion?: boolean;
  pointerEnabled?: boolean;
  viewport?: YachtViewport;
}) {
  const { camera } = useThree();
  const layout = getYachtLayout(viewport);
  const target = useRef(new THREE.Vector3(...layout.lookAt));
  const desired = useRef(new THREE.Vector3(CAM_START.x, CAM_START.y, CAM_START.z));

  useEffect(() => {
    camera.position.set(CAM_START.x, CAM_START.y, CAM_START.z);
    target.current.set(...getYachtLayout(viewport).lookAt);
    camera.lookAt(target.current);
  }, [camera, viewport]);

  useFrame((_, delta) => {
    const p = stateRef.current.progress;
    const look = getYachtLayout(viewport).lookAt;

    // Full pin distance = ship move; no late pull-back that ejects from the scene.
    const approach = Math.min(Math.max(p, 0), 1);
    const x = THREE.MathUtils.lerp(CAM_START.x, CAM_NEAR.x, approach);
    const y = THREE.MathUtils.lerp(CAM_START.y, CAM_NEAR.y, approach);
    const z = THREE.MathUtils.lerp(CAM_START.z, CAM_NEAR.z, approach);

    const allowPointer = pointerEnabled && !reducedMotion;
    const px = allowPointer ? stateRef.current.pointerX * 0.22 : 0;
    const py = allowPointer ? stateRef.current.pointerY * 0.14 : 0;

    desired.current.set(x + px, y + py, z);

    const damp = reducedMotion ? 8 : 3.2;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, desired.current.x, damp, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desired.current.y, damp, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desired.current.z, damp, delta);

    target.current.set(
      THREE.MathUtils.lerp(look[0], look[0] + 1.6, approach),
      THREE.MathUtils.lerp(look[1], look[1] - 0.12, approach),
      THREE.MathUtils.lerp(look[2], look[2] - 1.8, approach),
    );
    camera.lookAt(target.current);
  });

  return null;
}

/** @deprecated Use CameraController + CameraPointerState */
export type ShipCameraState = CameraPointerState;
export { CameraController as ShipCamera };
