import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MOTION, isFinePointer, prefersReducedMotion } from '../lib/motion';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function useMagnetic<T extends HTMLElement>(
  strength: number = MOTION.magnetic.strength
): React.RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) {
      return;
    }

    const inner = el.querySelector<HTMLElement>('.nm-btn-inner, [data-magnetic-inner]');
    const maxOffset = MOTION.magnetic.maxOffsetPx;

    const xTo = gsap.quickTo(el, 'x', {
      duration: MOTION.duration.magneticMove,
      ease: MOTION.ease.gsapUi,
    });
    const yTo = gsap.quickTo(el, 'y', {
      duration: MOTION.duration.magneticMove,
      ease: MOTION.ease.gsapUi,
    });

    const innerXTo = inner
      ? gsap.quickTo(inner, 'x', {
          duration: MOTION.duration.magneticMove,
          ease: MOTION.ease.gsapUi,
        })
      : null;
    const innerYTo = inner
      ? gsap.quickTo(inner, 'y', {
          duration: MOTION.duration.magneticMove,
          ease: MOTION.ease.gsapUi,
        })
      : null;

    let cachedRect: DOMRect | null = null;

    const updateRect = () => {
      cachedRect = el.getBoundingClientRect();
    };

    const onPointerEnter = () => {
      updateRect();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = cachedRect ?? el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;

      const dx = clamp((e.clientX - cx) * strength, -maxOffset, maxOffset);
      const dy = clamp((e.clientY - cy) * strength, -maxOffset, maxOffset);

      xTo(dx);
      yTo(dy);
      if (innerXTo && innerYTo) {
        innerXTo(dx * MOTION.magnetic.innerRatio);
        innerYTo(dy * MOTION.magnetic.innerRatio);
      }
    };

    const onPointerLeave = () => {
      cachedRect = null;
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: MOTION.duration.magneticReturn,
        ease: MOTION.ease.gsapElasticReturn,
        overwrite: 'auto',
      });
      if (inner) {
        gsap.to(inner, {
          x: 0,
          y: 0,
          duration: MOTION.duration.magneticReturn,
          ease: MOTION.ease.gsapElasticReturn,
          overwrite: 'auto',
        });
      }
    };

    el.addEventListener('pointerenter', onPointerEnter, { passive: true });
    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('resize', updateRect, { passive: true });

    return () => {
      el.removeEventListener('pointerenter', onPointerEnter);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', updateRect);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: 'transform' });
      if (inner) {
        gsap.killTweensOf(inner);
        gsap.set(inner, { clearProps: 'transform' });
      }
    };
  }, [strength]);

  return ref;
}
