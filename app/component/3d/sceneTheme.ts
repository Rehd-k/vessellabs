export type SceneMode = 'dark' | 'light';

export type ScenePalette = {
  clear: string;
  fog: string;
  fogNear: number;
  fogFar: number;
  ocean: {
    deep: string;
    shallow: string;
    horizon: string;
    skyReflect: string;
    specular: string;
    roughness: number;
    opacity: number;
    /** Distance where water begins blending into the sky haze. */
    fadeStart: number;
    /** Distance where water fully dissolves into sky. */
    fadeEnd: number;
  };
  sky: {
    top: string;
    mid: string;
    horizon: string;
    /** Colour just below the horizon — matches distant sea so the join disappears. */
    sea: string;
    glow: string;
    glowStrength: number;
  };
  atmosphere: {
    goldGlow: string;
    goldOpacity: number;
    mistGlow: string;
    mistOpacity: number;
  };
  lighting: {
    ambient: string;
    ambientIntensity: number;
    key: string;
    keyIntensity: number;
    fill: string;
    fillIntensity: number;
    rim: string;
    rimIntensity: number;
    hemiSky: string;
    hemiGround: string;
    hemiIntensity: number;
  };
  fallback: {
    gradient: string;
    silhouette: string;
    wash: string;
  };
};

/** Midnight ocean — cinematic dark hero. */
export const darkScenePalette: ScenePalette = {
  clear: '#071725',
  fog: '#122A3A',
  fogNear: 28,
  fogFar: 95,
  ocean: {
    deep: '#071725',
    shallow: '#0A2A3C',
    horizon: '#1A3A4E',
    skyReflect: '#243F52',
    specular: '#C8D8E4',
    roughness: 0.38,
    opacity: 1,
    fadeStart: 42,
    fadeEnd: 88,
  },
  sky: {
    top: '#030B12',
    mid: '#071725',
    horizon: '#1B3648',
    sea: '#0C2230',
    glow: '#D7B77A',
    glowStrength: 0.14,
  },
  atmosphere: {
    goldGlow: '#D7B77A',
    goldOpacity: 0.06,
    mistGlow: '#1A3A4E',
    mistOpacity: 0.16,
  },
  lighting: {
    ambient: '#A9BBC7',
    ambientIntensity: 0.32,
    key: '#F4F8FA',
    keyIntensity: 1.15,
    fill: '#39D6C1',
    fillIntensity: 0.28,
    rim: '#D7B77A',
    rimIntensity: 0.55,
    hemiSky: '#1A3A4E',
    hemiGround: '#071725',
    hemiIntensity: 0.35,
  },
  fallback: {
    gradient:
      'radial-gradient(ellipse at 70% 45%, #102C40 0%, #071725 55%, #040e16 100%)',
    silhouette: '#F4F8FA',
    wash: 'linear-gradient(90deg, rgba(7,23,37,0.75) 0%, rgba(7,23,37,0.35) 45%, transparent 70%)',
  },
};

/**
 * Ice-band light hero — bright sky that still meets the sea with haze,
 * not a hard white cut-off.
 */
export const lightScenePalette: ScenePalette = {
  clear: '#C9D9E6',
  fog: '#C5D5E2',
  fogNear: 32,
  fogFar: 100,
  ocean: {
    deep: '#2A4558',
    shallow: '#4E7388',
    horizon: '#7FA0B2',
    skyReflect: '#B7CBD8',
    specular: '#FFFFFF',
    roughness: 0.32,
    opacity: 1,
    fadeStart: 45,
    fadeEnd: 92,
  },
  sky: {
    top: '#8EB0C6',
    mid: '#C5D8E6',
    horizon: '#D7E4EC',
    sea: '#6E8FA3',
    glow: '#D7B77A',
    glowStrength: 0.1,
  },
  atmosphere: {
    goldGlow: '#D7B77A',
    goldOpacity: 0.08,
    mistGlow: '#A9BBC7',
    mistOpacity: 0.22,
  },
  lighting: {
    ambient: '#F4F8FA',
    ambientIntensity: 0.55,
    key: '#FFFFFF',
    keyIntensity: 1.35,
    fill: '#39D6C1',
    fillIntensity: 0.22,
    rim: '#D7B77A',
    rimIntensity: 0.4,
    hemiSky: '#F4F8FA',
    hemiGround: '#A9BBC7',
    hemiIntensity: 0.45,
  },
  fallback: {
    gradient:
      'radial-gradient(ellipse at 70% 42%, #D7E4EC 0%, #C5D8E6 45%, #A9C0D0 100%)',
    silhouette: '#071725',
    wash: 'linear-gradient(90deg, rgba(244,248,250,0.88) 0%, rgba(244,248,250,0.4) 45%, transparent 70%)',
  },
};

export function getScenePalette(mode: SceneMode): ScenePalette {
  return mode === 'light' ? lightScenePalette : darkScenePalette;
}
