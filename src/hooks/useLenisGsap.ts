import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __nmLenis?: Lenis | null;
  }
}

export interface LenisGsapState {
  scrollProgress: number;
  velocityRef: React.MutableRefObject<number>;
  scrollTo: (target: string | number) => void;
}

const SECTION_IDS = ['hero', 'products', 'open-source', 'lab', 'contact'];

export function useLenisGsap(
  enabled: boolean,
  onSectionChange?: (id: string) => void
): LenisGsapState {
  const [scrollProgress, setScrollProgress] = useState(0);
  const velocityRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);
  const onSectionChangeRef = useRef(onSectionChange);
  const lastProgressRef = useRef(-1);
  const lastSectionRef = useRef('');

  useEffect(() => {
    onSectionChangeRef.current = onSectionChange;
  }, [onSectionChange]);

  const computeProgress = useCallback(() => {
    const doc = document.documentElement;
    const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
    if (maxScroll <= 0) return 0;
    return Math.min(1, Math.max(0, window.scrollY / maxScroll));
  }, []);

  const updateActiveSection = useCallback(() => {
    const callback = onSectionChangeRef.current;
    if (!callback) return;

    const triggerLine = window.innerHeight * 0.36;
    let matched = '';

    for (let i = SECTION_IDS.length - 1; i >= 0; i -= 1) {
      const id = SECTION_IDS[i];
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerLine) {
        matched = id;
        break;
      }
    }

    if (!matched) {
      matched = document.getElementById('hero') ? 'hero' : '';
    }

    if (matched && matched !== lastSectionRef.current) {
      lastSectionRef.current = matched;
      callback(matched);
    }
  }, []);

  const syncProgress = useCallback(
    (progress: number) => {
      const clamped = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
      const delta = Math.abs(clamped - lastProgressRef.current);
      if (delta >= 0.004 || clamped === 0 || clamped === 1) {
        lastProgressRef.current = clamped;
        setScrollProgress(clamped);
      }
    },
    []
  );

  useEffect(() => {
    if (!enabled) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      window.__nmLenis = null;
      velocityRef.current = 0;
      lastProgressRef.current = 0;
      setScrollProgress(0);
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
      duration: MOTION.scroll.lenisDuration,
      easing: MOTION.scroll.lenisEasing,
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: MOTION.scroll.anchorOffset },
      respectReducedMotion: true,
    });

    lenisRef.current = lenis;
    window.__nmLenis = lenis;

    let sectionRaf = 0;
    const onLenisScroll = (instance: Lenis) => {
      velocityRef.current = instance.velocity;
      ScrollTrigger.update();
      syncProgress(instance.progress);
      if (!sectionRaf) {
        sectionRaf = window.requestAnimationFrame(() => {
          sectionRaf = 0;
          updateActiveSection();
        });
      }
    };

    lenis.on('scroll', onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Sync initial state on mount
    syncProgress(computeProgress());
    updateActiveSection();

    let cancelled = false;
    if ('fonts' in document && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
          syncProgress(computeProgress());
          updateActiveSection();
        }
      });
    }

    const onNativeScrollFallback = () => {
      // Keeps progress/nav accurate when Lenis disables smoothing under reduced motion
      if (Math.abs(velocityRef.current) < 0.001) {
        syncProgress(computeProgress());
        if (!sectionRaf) {
          sectionRaf = window.requestAnimationFrame(() => {
            sectionRaf = 0;
            updateActiveSection();
          });
        }
      }
    };

    window.addEventListener('scroll', onNativeScrollFallback, { passive: true });

    const onResize = () => {
      ScrollTrigger.refresh();
      syncProgress(computeProgress());
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelled = true;
      if (sectionRaf) {
        window.cancelAnimationFrame(sectionRaf);
      }
      window.removeEventListener('scroll', onNativeScrollFallback);
      window.removeEventListener('resize', onResize);
      lenis.off('scroll', onLenisScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
      if (window.__nmLenis === lenis) {
        window.__nmLenis = null;
      }
      velocityRef.current = 0;
    };
  }, [enabled, computeProgress, syncProgress, updateActiveSection]);

  const scrollTo = useCallback((target: string | number) => {
    const lenis = lenisRef.current;
    if (typeof target === 'string') {
      const cleaned = target.startsWith('#') ? target : target.startsWith('/#') ? target.slice(1) : target;
      const el = cleaned.startsWith('#') ? document.querySelector<HTMLElement>(cleaned) : document.getElementById(cleaned);
      if (el) {
        if (lenis) {
          lenis.scrollTo(el, { offset: MOTION.scroll.anchorOffset, duration: 1.05 });
        } else {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }
    }

    if (lenis) {
      lenis.scrollTo(target, { offset: typeof target === 'number' ? 0 : MOTION.scroll.anchorOffset, duration: 1.0 });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  }, []);

  return { scrollProgress, velocityRef, scrollTo };
}
