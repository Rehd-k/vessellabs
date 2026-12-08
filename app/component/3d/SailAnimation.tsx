'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { yachtConfig } from './yachtConfig';

export type SailTargets = {
  mainSail: THREE.Object3D | null;
  jib: THREE.Object3D | null;
};

/**
 * Subtle wind-on-sail motion.
 * - Plays GLB animation clips when present (name contains "sail" / "wind").
 * - Otherwise gently rotates any meshes exposed via sailTargetsRef (placeholder).
 */
export function SailAnimation({
  root,
  animations,
  sailTargetsRef,
  reducedMotion = false,
}: {
  root?: THREE.Object3D | null;
  animations?: THREE.AnimationClip[];
  sailTargetsRef?: React.MutableRefObject<SailTargets>;
  reducedMotion?: boolean;
}) {
  const mixer = useRef<THREE.AnimationMixer | null>(null);
  const baseMain = useRef<number | null>(null);
  const baseJib = useRef<number | null>(null);

  useEffect(() => {
    if (!root || !animations?.length || reducedMotion) {
      mixer.current = null;
      return;
    }

    const sailClips = animations.filter((clip) =>
      /sail|wind|cloth|canvas/i.test(clip.name),
    );
    if (!sailClips.length) {
      mixer.current = null;
      return;
    }

    const next = new THREE.AnimationMixer(root);
    for (const clip of sailClips) {
      const action = next.clipAction(clip);
      action.setLoop(THREE.LoopRepeat, Infinity);
      action.play();
    }
    mixer.current = next;

    return () => {
      next.stopAllAction();
      mixer.current = null;
    };
  }, [root, animations, reducedMotion]);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    if (mixer.current) {
      mixer.current.update(delta);
      return;
    }

    const targets = sailTargetsRef?.current;
    if (!targets) return;

    const t = performance.now() * 0.001;
    const amp = yachtConfig.motion.sail;

    if (targets.mainSail) {
      if (baseMain.current === null) {
        baseMain.current = targets.mainSail.rotation.y;
      }
      targets.mainSail.rotation.y = baseMain.current + Math.sin(t * 0.75) * amp;
    }
    if (targets.jib) {
      if (baseJib.current === null) {
        baseJib.current = targets.jib.rotation.y;
      }
      targets.jib.rotation.y = baseJib.current + Math.sin(t * 0.9 + 0.6) * amp * 0.7;
    }
  });

  return null;
}
