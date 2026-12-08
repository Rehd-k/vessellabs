export type Vec3 = readonly [number, number, number];

export type YachtViewport = 'mobile' | 'desktop';

export type YachtMotionConfig = {
  /** Vertical bob amplitude (metres). */
  bob: number;
  /** Roll (Z) amplitude (radians). */
  roll: number;
  /** Pitch (X) amplitude (radians). */
  pitch: number;
  /** Yaw sway amplitude (radians). */
  yaw: number;
  /** Slow forward drift amplitude along local +X (metres). */
  forward: number;
  /** Procedural sail sway amplitude (radians). */
  sail: number;
};

export type YachtFitConfig = {
  /** Normalize the loaded GLB so its longest axis matches targetLength. */
  enabled: boolean;
  /** Desired longest-axis length in scene units (hero framing). */
  targetLength: number;
  /** Lower the model so the bounding-box bottom sits near the waterline. */
  sitOnWater: boolean;
  /** Extra sink below waterline (positive = deeper). */
  waterlineOffset: number;
};

export type YachtLayout = {
  position: Vec3;
  scale: number;
  lookAt: Vec3;
};

export type YachtConfig = {
  /** Public URL for the GLB/GLTF asset. */
  modelUrl: string;
  /**
   * When true, skip network load and render the procedural placeholder.
   * Flip to false after placing your model at modelUrl.
   */
  usePlaceholder: boolean;
  rotation: Vec3;
  /**
   * Extra uniform scale after optional fit normalization.
   * Prefer fit.targetLength for first-pass sizing; use scale for fine tuning.
   */
  scale: number;
  fit: YachtFitConfig;
  /** @deprecated Prefer getYachtLayout().lookAt */
  lookAt: Vec3;
  /** @deprecated Prefer getYachtLayout().position */
  position: Vec3;
  motion: YachtMotionConfig;
};

/** Desktop keeps the large hero ship; mobile shrinks it so copy stays readable. */
export function getYachtLayout(viewport: YachtViewport): YachtLayout {
  if (viewport === 'mobile') {
    return {
      position: [0.55, -1.05, 0.35],
      scale: 0.52,
      lookAt: [0.5, 0.55, 0.1],
    };
  }

  return {
    // A little further right on large screens.
    position: [4.8, -1.05, 0.9],
    scale: 1,
    lookAt: [3.4, 0.95, 0.35],
  };
}

/**
 * Single source of truth for vessel pose, model path, and motion.
 *
 * Current asset: `public/container_ship.glb`
 * Responsive placement: `getYachtLayout('mobile' | 'desktop')`
 */
export const yachtConfig: YachtConfig = {
  modelUrl: '/container_ship.glb',
  usePlaceholder: false,
  position: [4.8, -1.05, 0.9],
  rotation: [0, -0.85, 0],
  scale: 1,
  fit: {
    enabled: true,
    targetLength: 16,
    sitOnWater: true,
    waterlineOffset: 0.2,
  },
  lookAt: [3.4, 0.95, 0.35],
  motion: {
    bob: 0.095,
    roll: 0.022,
    pitch: 0.014,
    yaw: 0.01,
    forward: 0.03,
    sail: 0,
  },
};
