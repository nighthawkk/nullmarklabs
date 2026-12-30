import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MOTION, isFinePointer, prefersReducedMotion } from '../lib/motion';

function isDesktopFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return isFinePointer() && window.innerWidth >= 1024 && !prefersReducedMotion();
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest('input, textarea, select, [contenteditable="true"]')
  );
}

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    const reticle = reticleRef.current;
    if (!root || !dot || !reticle) return;

    let active = isDesktopFinePointer();
    let visible = false;
    let currentLabel = '';

    const dotX = gsap.quickTo(dot, 'x', {
      duration: MOTION.duration.cursorInner,
      ease: 'none',
    });
    const dotY = gsap.quickTo(dot, 'y', {
      duration: MOTION.duration.cursorInner,
      ease: 'none',
    });

    const reticleX = gsap.quickTo(reticle, 'x', {
      duration: MOTION.duration.cursorOuter,
      ease: MOTION.ease.gsapUi,
    });
    const reticleY = gsap.quickTo(reticle, 'y', {
      duration: MOTION.duration.cursorOuter,
      ease: MOTION.ease.gsapUi,
    });

    const setCursorLabel = (next: string) => {
      if (next === currentLabel) return;
      currentLabel = next;
      setLabel(next);
      root.classList.toggle('is-labeled', next.length > 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!active || e.pointerType !== 'mouse') return;

      if (isEditableElement(e.target)) {
        root.classList.add('is-hidden');
        setCursorLabel('');
        return;
      }

      root.classList.remove('is-hidden');
      if (!visible) {
        visible = true;
        root.classList.add('is-visible');
      }

      dotX(e.clientX);
      dotY(e.clientY);
      reticleX(e.clientX);
      reticleY(e.clientY);

      const target = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-cursor]') : null;
      const nextLabel = target?.dataset.cursor?.trim() ?? '';
      setCursorLabel(nextLabel);
    };

    const onPointerLeave = () => {
      visible = false;
      root.classList.remove('is-visible', 'is-labeled');
      setCursorLabel('');
    };

    const onResize = () => {
      active = isDesktopFinePointer();
      if (!active) {
        visible = false;
        root.classList.remove('is-visible', 'is-labeled');
        setCursorLabel('');
      }
    };

    const onScroll = () => {
      if (currentLabel) setCursorLabel('');
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('blur', onPointerLeave);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('blur', onPointerLeave);
      window.removeEventListener('resize', onResize);
      gsap.killTweensOf(dot);
      gsap.killTweensOf(reticle);
    };
  }, []);

  return (
    <div ref={rootRef} className="nm-cursor-root" aria-hidden="true">
      <div ref={dotRef} className="nm-cursor-dot" />
      <div ref={reticleRef} className="nm-cursor-reticle">
        <span className="nm-cursor-label">{label}</span>
      </div>
    </div>
  );
}
