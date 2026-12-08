'use client';

import { Html, useProgress } from '@react-three/drei';
import type { SceneMode } from './sceneTheme';
import { BrandSpinner } from '../BrandSpinner';

export function SceneLoader({ mode = 'dark' }: { mode?: SceneMode }) {
  const { progress } = useProgress();
  const light = mode === 'light';

  return (
    <Html center>
      <div className="flex flex-col items-center gap-2">
        <BrandSpinner
          size={72}
          tone={light ? 'dark' : 'light'}
          label="Loading scene"
        />
        <p
          className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
            light ? 'text-[#4E6574]' : 'text-[#A9BBC7]'
          }`}
        >
          {Math.round(progress)}%
        </p>
      </div>
    </Html>
  );
}
