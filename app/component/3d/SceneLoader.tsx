'use client';

import { Html, useProgress } from '@react-three/drei';
import type { SceneMode } from './sceneTheme';

export function SceneLoader({ mode = 'dark' }: { mode?: SceneMode }) {
  const { progress } = useProgress();
  const light = mode === 'light';

  return (
    <Html center>
      <div
        className={`rounded-full px-4 py-2 font-mono text-xs ${
          light
            ? 'border border-[#071725]/10 bg-[#F4F8FA]/90 text-[#4E6574]'
            : 'border border-white/10 bg-[#071725]/80 text-[#A9BBC7]'
        }`}
      >
        Loading scene {Math.round(progress)}%
      </div>
    </Html>
  );
}
