import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MOTION, prefersReducedMotion } from '../lib/motion';
import { NullmarkWordmark } from './NullmarkMark';

const VISITED_KEY = 'nm_visited';

function shouldSkipPreloader(): boolean {
  if (typeof window === 'undefined') return true;
  if (prefersReducedMotion()) return true;
  try {
    return window.sessionStorage.getItem(VISITED_KEY) === '1';
  } catch {
    return false;
  }
}

function markVisited(): void {
  try {
    window.sessionStorage.setItem(VISITED_KEY, '1');
  } catch {
    // Storage unavailable (private browsing restrictions) — safe no-op
  }
}

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [hidden, setHidden] = useState<boolean>(() => shouldSkipPreloader());
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      markVisited();
      setHidden(true);
      onCompleteRef.current();
    };

    if (hidden) {
      if (!completedRef.current) {
        completedRef.current = true;
        onCompleteRef.current();
      }
      return;
    }

    const overlay = overlayRef.current;
    const counter = counterRef.current;
    const bar = barRef.current;
    if (!overlay || !counter || !bar) {
      finish();
      return;
    }

    const state = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finish,
      });

      tl.to(
        state,
        {
          value: 100,
          duration: MOTION.duration.preloaderCount,
          ease: 'power2.out',
          onUpdate: () => {
            const v = Math.min(100, Math.round(state.value));
            counter.textContent = v.toString().padStart(2, '0');
          },
        },
        0
      )
        .to(
          bar,
          {
            scaleX: 1,
            duration: MOTION.duration.preloaderCount,
            ease: 'power2.out',
          },
          0
        )
        .to(
          overlay,
          {
            yPercent: -100,
            duration: MOTION.duration.preloaderExit,
            ease: MOTION.ease.gsapMorph,
          },
          MOTION.duration.preloaderCount
        );
    }, overlay);

    // Hard safety cap so content is never stuck behind curtain
    const safetyTimer = window.setTimeout(finish, MOTION.duration.preloaderMax * 1000 + 80);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, [hidden]);

  if (hidden) {
    return null;
  }

  return (
    <div ref={overlayRef} className="nm-preloader" aria-hidden="true">
      <div className="nm-preloader-top">
        <span className="nm-preloader-brand">
          <NullmarkWordmark size={22} reticle />
        </span>
        <span className="nm-preloader-meta">BENGALURU // LOCAL-FIRST LAB</span>
      </div>

      <div className="nm-preloader-bottom">
        <div className="nm-preloader-readout">
          <span className="nm-preloader-label">INITIALIZING INDEX</span>
          <span ref={counterRef} className="nm-preloader-counter">
            00
          </span>
        </div>
        <div className="nm-preloader-track">
          <div ref={barRef} className="nm-preloader-bar" />
        </div>
      </div>
    </div>
  );
}
