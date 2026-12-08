'use client';

import type { SceneMode } from './sceneTheme';

/**
 * Hero scene is always ocean (dark). Bands carry light/dark contrast — not a site theme.
 */
export function useSceneMode(): SceneMode {
  return 'dark';
}
