'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, type MutableRefObject } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Drives hero 3D camera progress from scroll (0–1 while the hero track is pinned).
 * Updates a ref so the Canvas can read progress without React re-renders each frame.
 */
export function useHeroScrollProgress(
  triggerSelector = '#hero-scroll-track',
): MutableRefObject<number> {
  const progressRef = useRef(0);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      reducedMotionRef.current = media.matches;
      if (media.matches) progressRef.current = 0;
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useGSAP(
    () => {
      if (reducedMotionRef.current) {
        progressRef.current = 0;
        return;
      }

      const trigger = document.querySelector(triggerSelector);
      if (!trigger) return;

      const tween = gsap.to(
        {},
        {
          ease: 'none',
          scrollTrigger: {
            trigger,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.85,
            onUpdate: (self) => {
              progressRef.current = self.progress;
            },
          },
        },
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { dependencies: [triggerSelector] },
  );

  return progressRef;
}
