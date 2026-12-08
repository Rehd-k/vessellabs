'use client';

import { Canvas, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState } from 'react';
import { Atmosphere } from './Atmosphere';
import {
  CameraController,
  type CameraPointerState,
} from './CameraController';
import { Lighting } from './Lighting';
import { Ocean } from './Ocean';
import { SceneFallback } from './SceneFallback';
import { SceneLoader } from './SceneLoader';
import { getScenePalette, type SceneMode } from './sceneTheme';
import { Sky } from './Sky';
import { useSceneMode } from './useSceneMode';
import type { YachtViewport } from './yachtConfig';
import { YachtRoot } from './YachtRoot';

function ClearColor({ mode }: { mode: SceneMode }) {
  const { gl } = useThree();
  useEffect(() => {
    gl.setClearColor(getScenePalette(mode).clear);
  }, [gl, mode]);
  return null;
}

function SceneContents({
  stateRef,
  reducedMotion,
  detail,
  pointerEnabled,
  mode,
  viewport,
}: {
  stateRef: React.MutableRefObject<CameraPointerState>;
  reducedMotion: boolean;
  detail: 'high' | 'low';
  pointerEnabled: boolean;
  mode: SceneMode;
  viewport: YachtViewport;
}) {
  const clear = getScenePalette(mode).clear;

  return (
    <>
      <ClearColor mode={mode} />
      <color attach="background" args={[clear]} />
      <Sky mode={mode} />
      <Atmosphere mode={mode} />
      <CameraController
        stateRef={stateRef}
        reducedMotion={reducedMotion}
        pointerEnabled={pointerEnabled}
        viewport={viewport}
      />
      <Lighting detail={detail} mode={mode} />
      <Ocean reducedMotion={reducedMotion} detail={detail} mode={mode} />
      <YachtRoot
        reducedMotion={reducedMotion}
        detail={detail}
        mode={mode}
        viewport={viewport}
      />
    </>
  );
}

export function VesselScene({
  progressRef,
  className,
}: {
  progressRef: React.MutableRefObject<number>;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<CameraPointerState>({
    progress: 0,
    pointerX: 0,
    pointerY: 0,
  });
  const mode = useSceneMode();
  const [webgl, setWebgl] = useState(true);
  const [allow3d, setAllow3d] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [detail, setDetail] = useState<'high' | 'low'>('high');
  const [viewport, setViewport] = useState<YachtViewport>('desktop');
  const [pointerEnabled, setPointerEnabled] = useState(true);
  const [visible, setVisible] = useState(true);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    let frame = 0;
    const sync = () => {
      stateRef.current.progress = progressRef.current;
      frame = window.requestAnimationFrame(sync);
    };
    frame = window.requestAnimationFrame(sync);
    return () => window.cancelAnimationFrame(frame);
  }, [progressRef]);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const ok = !!(
        canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      );
      setWebgl(ok);
    } catch {
      setWebgl(false);
    }

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = window.matchMedia('(max-width: 768px)');
    const finePointer = window.matchMedia('(pointer: fine)');
    const saveData =
      'connection' in navigator &&
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const lowMemory =
      'deviceMemory' in navigator &&
      typeof (navigator as Navigator & { deviceMemory?: number }).deviceMemory === 'number' &&
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;
    const lowCores =
      typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;

    const apply = () => {
      setReducedMotion(motion.matches);
      const constrained = narrow.matches || motion.matches || saveData || lowMemory || lowCores;
      setAllow3d(!saveData && !motion.matches);
      setDetail(constrained ? 'low' : 'high');
      setViewport(narrow.matches ? 'mobile' : 'desktop');
      setPointerEnabled(finePointer.matches && !narrow.matches && !motion.matches && !saveData);
    };
    apply();
    motion.addEventListener('change', apply);
    narrow.addEventListener('change', apply);
    finePointer.addEventListener('change', apply);
    return () => {
      motion.removeEventListener('change', apply);
      narrow.removeEventListener('change', apply);
      finePointer.removeEventListener('change', apply);
    };
  }, []);

  useEffect(() => {
    if (!webgl || !allow3d) return;
    let cancelled = false;
    const boot = () => {
      if (!cancelled) setCanvasReady(true);
    };
    // Defer Canvas mount so first paint can show the poster fallback.
    const timer = window.setTimeout(boot, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [webgl, allow3d]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting && entry.intersectionRatio > 0.05);
      },
      { threshold: [0, 0.05, 0.2] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!pointerEnabled) {
      stateRef.current.pointerX = 0;
      stateRef.current.pointerY = 0;
      return;
    }

    const onMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      stateRef.current.pointerX = x;
      stateRef.current.pointerY = -y;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion, pointerEnabled]);

  if (!webgl || !allow3d) {
    return <SceneFallback className={className} mode={mode} />;
  }

  if (!canvasReady) {
    return <SceneFallback className={className} mode={mode} />;
  }

  const frameloop: 'always' | 'demand' =
    reducedMotion || !visible ? 'demand' : 'always';
  const clear = getScenePalette(mode).clear;

  return (
    <div ref={hostRef} className={`pointer-events-none ${className ?? ''}`}>
      <Canvas
        dpr={detail === 'high' ? [1, 1.5] : [1, 1.1]}
        camera={{ position: [10.5, 4.4, 15.5], fov: 38, near: 0.1, far: 250 }}
        gl={{
          antialias: detail === 'high',
          alpha: false,
          powerPreference: detail === 'high' ? 'high-performance' : 'low-power',
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(clear);
        }}
        frameloop={frameloop}
      >
        <Suspense fallback={<SceneLoader mode={mode} />}>
          <SceneContents
            stateRef={stateRef}
            reducedMotion={reducedMotion}
            detail={detail}
            pointerEnabled={pointerEnabled}
            mode={mode}
            viewport={viewport}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
