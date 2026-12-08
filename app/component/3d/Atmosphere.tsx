'use client';

import { getScenePalette, type SceneMode } from './sceneTheme';

/**
 * Distance fog only — no soft glow blobs that read as blur over the ship.
 */
export function Atmosphere({ mode = 'dark' }: { mode?: SceneMode }) {
  const palette = getScenePalette(mode);

  return <fog attach="fog" args={[palette.fog, palette.fogNear, palette.fogFar]} />;
}
