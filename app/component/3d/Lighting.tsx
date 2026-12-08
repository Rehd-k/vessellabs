'use client';

import { getScenePalette, type SceneMode } from './sceneTheme';

/**
 * Cinematic lighting constrained to the VesselLabs palette.
 * Soft key, gentle ambient, quiet teal fill, faint gold rim.
 */
export function Lighting({
  detail = 'high',
  mode = 'dark',
}: {
  detail?: 'high' | 'low';
  mode?: SceneMode;
}) {
  const palette = getScenePalette(mode).lighting;
  const keyBoost = detail === 'high' ? 1 : 0.85;

  return (
    <>
      <ambientLight intensity={palette.ambientIntensity} color={palette.ambient} />
      <directionalLight
        position={[6, 8, 10]}
        intensity={palette.keyIntensity * keyBoost}
        color={palette.key}
        castShadow={false}
      />
      <directionalLight
        position={[-8, 3, -4]}
        intensity={palette.fillIntensity}
        color={palette.fill}
      />
      <pointLight
        position={[2, 2.5, -18]}
        intensity={palette.rimIntensity}
        color={palette.rim}
        distance={42}
        decay={2}
      />
      <hemisphereLight
        args={[palette.hemiSky, palette.hemiGround, palette.hemiIntensity]}
      />
    </>
  );
}
