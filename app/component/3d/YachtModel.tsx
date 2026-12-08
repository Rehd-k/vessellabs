'use client';

import { useGLTF } from '@react-three/drei';
import { Suspense, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { YachtErrorBoundary } from './YachtErrorBoundary';
import { YachtPlaceholder } from './YachtPlaceholder';
import type { SailTargets } from './SailAnimation';
import type { SceneMode } from './sceneTheme';
import { yachtConfig } from './yachtConfig';

type YachtModelProps = {
  detail?: 'high' | 'low';
  mode?: SceneMode;
  sailTargetsRef?: React.MutableRefObject<SailTargets>;
  onSceneReady?: (scene: THREE.Group, animations: THREE.AnimationClip[]) => void;
};

/** Approximate longest axis of YachtPlaceholder geometry (for load-time sizing). */
const PLACEHOLDER_LENGTH = 4.2;

/**
 * Loads the configured vessel GLB. Shows the procedural ship while the GLB
 * loads, then swaps in. Falls back to YachtPlaceholder on error or when
 * yachtConfig.usePlaceholder is true.
 */
export function YachtModel({
  detail = 'high',
  mode = 'dark',
  sailTargetsRef,
  onSceneReady,
}: YachtModelProps) {
  if (yachtConfig.usePlaceholder) {
    return (
      <YachtPlaceholder detail={detail} mode={mode} sailTargetsRef={sailTargetsRef} />
    );
  }

  return (
    <YachtErrorBoundary detail={detail} mode={mode} sailTargetsRef={sailTargetsRef}>
      <Suspense
        fallback={
          <YachtLoadingPlaceholder
            detail={detail}
            mode={mode}
            sailTargetsRef={sailTargetsRef}
          />
        }
      >
        <YachtGltfModel
          detail={detail}
          sailTargetsRef={sailTargetsRef}
          onSceneReady={onSceneReady}
        />
      </Suspense>
    </YachtErrorBoundary>
  );
}

/** Procedural ship sized like the fitted GLB so the swap does not jump scale. */
function YachtLoadingPlaceholder({
  detail = 'high',
  mode = 'dark',
  sailTargetsRef,
}: YachtModelProps) {
  const detailScale = detail === 'high' ? yachtConfig.scale : yachtConfig.scale * 0.92;
  const fitScale = yachtConfig.fit.enabled
    ? yachtConfig.fit.targetLength / PLACEHOLDER_LENGTH
    : 1;

  return (
    <group scale={fitScale * detailScale}>
      <YachtPlaceholder detail={detail} mode={mode} sailTargetsRef={sailTargetsRef} />
    </group>
  );
}

function normalizeVessel(root: THREE.Object3D) {
  const { fit } = yachtConfig;
  if (!fit.enabled) return;

  // Reset local transform before measuring so fit is deterministic.
  root.position.set(0, 0, 0);
  root.rotation.set(0, 0, 0);
  root.scale.set(1, 1, 1);
  root.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const longest = Math.max(size.x, size.y, size.z) || 1;
  const fitScale = fit.targetLength / longest;
  root.scale.setScalar(fitScale);
  root.updateMatrixWorld(true);

  const fitted = new THREE.Box3().setFromObject(root);
  const fittedCenter = new THREE.Vector3();
  fitted.getCenter(fittedCenter);

  root.position.x -= fittedCenter.x;
  root.position.z -= fittedCenter.z;

  if (fit.sitOnWater) {
    root.position.y -= fitted.min.y + fit.waterlineOffset;
  } else {
    root.position.y -= fittedCenter.y;
  }
}

function YachtGltfModel({
  detail = 'high',
  sailTargetsRef,
  onSceneReady,
}: YachtModelProps) {
  const { scene, animations } = useGLTF(yachtConfig.modelUrl);
  const cloned = useMemo(() => scene.clone(true), [scene]);
  // Keep callback out of effect deps so parent setState cannot retrigger forever.
  const onSceneReadyRef = useRef(onSceneReady);
  useLayoutEffect(() => {
    onSceneReadyRef.current = onSceneReady;
  }, [onSceneReady]);

  useLayoutEffect(() => {
    normalizeVessel(cloned);

    cloned.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mesh.frustumCulled = true;

      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of materials) {
        if (!mat) continue;
        if ('metalness' in mat && typeof mat.metalness === 'number') {
          mat.metalness = Math.min(mat.metalness, 0.55);
        }
        if ('roughness' in mat && typeof mat.roughness === 'number') {
          mat.roughness = Math.max(mat.roughness, 0.28);
        }
        mat.needsUpdate = true;
      }
    });

    if (process.env.NODE_ENV === 'development') {
      const nodes: string[] = [];
      cloned.traverse((obj) => {
        if (obj.name) nodes.push(obj.name);
      });
      const box = new THREE.Box3().setFromObject(cloned);
      const size = new THREE.Vector3();
      box.getSize(size);
      console.info('[YachtModel] nodes:', nodes);
      console.info(
        '[YachtModel] animations:',
        animations.map((a) => a.name),
      );
      console.info('[YachtModel] fitted size:', {
        x: Number(size.x.toFixed(3)),
        y: Number(size.y.toFixed(3)),
        z: Number(size.z.toFixed(3)),
      });
    }

    if (sailTargetsRef) {
      let mainSail: THREE.Object3D | null = null;
      let jib: THREE.Object3D | null = null;
      cloned.traverse((obj) => {
        const n = obj.name.toLowerCase();
        if (!mainSail && /mainsail|main_sail|sail_main|^sail$/i.test(obj.name)) {
          mainSail = obj;
        } else if (!jib && /jib|genoa|headsail/i.test(n)) {
          jib = obj;
        }
      });
      sailTargetsRef.current = { mainSail, jib };
    }

    onSceneReadyRef.current?.(cloned, animations);
  }, [cloned, animations, sailTargetsRef]);

  // Apply config/detail scale on a wrapper so it does not overwrite fit normalization.
  const scale = detail === 'high' ? yachtConfig.scale : yachtConfig.scale * 0.92;

  return (
    <group scale={scale}>
      <primitive object={cloned} />
    </group>
  );
}

/** Preload only when actively using the GLB path. */
export function preloadYachtModel() {
  if (!yachtConfig.usePlaceholder) {
    useGLTF.preload(yachtConfig.modelUrl);
  }
}
