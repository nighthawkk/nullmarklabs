import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Terminal } from 'lucide-react';
import { SplitHeadline } from '../components/SplitHeadline';
import { HERO_TELEMETRY, STUDIO } from '../data/studio';
import { useMagnetic } from '../hooks/useMagnetic';
import { MOTION, isFinePointer, prefersReducedMotion } from '../lib/motion';

export interface HeroSectionProps {
  onExploreProducts: () => void;
  onExploreOss: () => void;
  ready: boolean;
}

const SPECIMENS = HERO_TELEMETRY.specimens;
const CYCLE_DURATION_SEC = 4.8;

export function HeroSection({
  onExploreProducts,
  onExploreOss,
  ready,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryCtaRef = useMagnetic<HTMLButtonElement>(0.22);
  const secondaryCtaRef = useMagnetic<HTMLButtonElement>(0.16);

  const specimenFrameRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const specimenContentRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const pausedRef = useRef(false);
  const reduced = prefersReducedMotion();

  const activeSpecimen = SPECIMENS[activeIndex] ?? SPECIMENS[0];

  // Hero entrance choreography triggered once preloader finishes
  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const splitLines = root.querySelectorAll<HTMLElement>('.nm-split-line');
      const revealNodes = root.querySelectorAll<HTMLElement>('[data-hero-reveal]');
      const specStripItems = root.querySelectorAll<HTMLElement>('[data-hero-spec]');

      if (prefersReducedMotion()) {
        gsap.set(splitLines, { yPercent: 0, opacity: 1, clearProps: 'transform' });
        gsap.set(revealNodes, { autoAlpha: 1, y: 0, scale: 1, clearProps: 'transform' });
        gsap.set(specStripItems, { autoAlpha: 1, y: 0, clearProps: 'transform' });
        return;
      }

      if (!ready) {
        gsap.set(splitLines, { yPercent: 105, opacity: 0.01 });
        gsap.set(revealNodes, { autoAlpha: 0, y: 18 });
        gsap.set(specStripItems, { autoAlpha: 0, y: 10 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: MOTION.ease.gsapReveal } });

      tl.fromTo(
        splitLines,
        { yPercent: 105, opacity: 0.01 },
        {
          yPercent: 0,
          opacity: 1,
          duration: MOTION.duration.reveal,
          stagger: MOTION.stagger.heroLine,
          clearProps: 'transform',
        },
        0,
      )
        .fromTo(
          '[data-hero-eyebrow]',
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.52, ease: MOTION.ease.gsapUi, clearProps: 'transform' },
          0.02,
        )
        .fromTo(
          '[data-hero-lead]',
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.62, ease: MOTION.ease.gsapUi, clearProps: 'transform' },
          0.18,
        )
        .fromTo(
          '[data-hero-actions]',
          { autoAlpha: 0, y: 14, scale: 0.97 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            ease: MOTION.ease.gsapUi,
            clearProps: 'transform',
          },
          0.26,
        )
        .fromTo(
          '[data-hero-specimen]',
          { autoAlpha: 0, y: 24, scale: 0.97 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: MOTION.ease.gsapReveal,
            clearProps: 'transform',
          },
          0.28,
        )
        .fromTo(
          specStripItems,
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.04,
            ease: MOTION.ease.gsapUi,
            clearProps: 'transform',
          },
          0.34,
        );
    }, root);

    return () => ctx.revert();
  }, [ready]);

  // Subtle crossfade when switching specimen card
  useLayoutEffect(() => {
    const content = specimenContentRef.current;
    if (!content || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        { autoAlpha: 0, y: 10 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.34,
          ease: MOTION.ease.gsapUi,
          clearProps: 'transform',
        },
      );
    }, content);

    return () => ctx.revert();
  }, [activeIndex]);

  // Auto-advance specimen progress bar via RAF (pauses on hover/focus or reduced motion)
  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    if (prefersReducedMotion()) {
      bar.style.transform = 'scaleX(1)';
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    bar.style.transform = 'scaleX(0)';

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (pausedRef.current || document.hidden || !ready) return;

      elapsed += dt;
      const ratio = Math.min(elapsed / CYCLE_DURATION_SEC, 1);
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;

      if (elapsed >= CYCLE_DURATION_SEC) {
        elapsed = 0;
        setActiveIndex((prev) => (prev + 1) % SPECIMENS.length);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [activeIndex, ready]);

  // Subtle 3D pointer tilt (<= 3.5deg) with compositor-only specular sheen
  useEffect(() => {
    const frame = specimenFrameRef.current;
    const sheen = sheenRef.current;
    if (!frame || !sheen || prefersReducedMotion() || !isFinePointer()) return;

    let cachedRect: DOMRect | null = null;
    const maxDeg = Math.min(MOTION.tilt.maxDeg, 3.2);

    gsap.set(frame, {
      transformPerspective: MOTION.tilt.perspective,
      transformStyle: 'preserve-3d',
    });

    const rxTo = gsap.quickTo(frame, 'rotationX', {
      duration: MOTION.duration.tiltMove,
      ease: MOTION.ease.gsapTiltReset,
    });
    const ryTo = gsap.quickTo(frame, 'rotationY', {
      duration: MOTION.duration.tiltMove,
      ease: MOTION.ease.gsapTiltReset,
    });
    const sheenXTo = gsap.quickTo(sheen, 'x', { duration: 0.22, ease: MOTION.ease.gsapTiltReset });
    const sheenYTo = gsap.quickTo(sheen, 'y', { duration: 0.22, ease: MOTION.ease.gsapTiltReset });
    const sheenOpTo = gsap.quickTo(sheen, 'opacity', { duration: 0.28, ease: MOTION.ease.gsapTiltReset });

    const onEnter = () => {
      cachedRect = frame.getBoundingClientRect();
      sheenOpTo(1);
    };

    const onMove = (e: PointerEvent) => {
      const rect = cachedRect ?? frame.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width; // 0..1
      const ny = (e.clientY - rect.top) / rect.height; // 0..1

      rxTo((0.5 - ny) * maxDeg * 2);
      ryTo((nx - 0.5) * maxDeg * 2);
      sheenXTo(e.clientX - rect.left - 180);
      sheenYTo(e.clientY - rect.top - 180);
    };

    const onLeave = () => {
      cachedRect = null;
      rxTo(0);
      ryTo(0);
      sheenOpTo(0);
    };

    const onResize = () => {
      cachedRect = null;
    };

    frame.addEventListener('pointerenter', onEnter);
    frame.addEventListener('pointermove', onMove);
    frame.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      frame.removeEventListener('pointerenter', onEnter);
      frame.removeEventListener('pointermove', onMove);
      frame.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
      gsap.set(frame, { clearProps: 'transform,transformPerspective,transformStyle' });
    };
  }, []);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % SPECIMENS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + SPECIMENS.length) % SPECIMENS.length);
    }
  };

  return (
    <section ref={sectionRef} id="hero" className="nm-hero" aria-label="Nullmark Labs introduction">
      <div className="nm-hero-grid">
        <div className="nm-hero-copy">
          <div
            className="nm-hero-eyebrow"
            data-hero-reveal=""
            data-hero-eyebrow=""
          >
            <span>NULLMARK LABS // INDEPENDENT STUDIO — BENGALURU</span>
          </div>

          <SplitHeadline
            as="h1"
            className="nm-hero-title"
            lines={['Local-first tools.', 'Security-grade', 'by default.']}
            ariaLabel="Local-first tools. Security-grade by default."
            italicLastLine
          />

          <p
            className="nm-hero-lead"
            data-hero-reveal=""
            data-hero-lead=""
          >
            Independent software studio by {STUDIO.founder} ({STUDIO.handle}). We engineer
            offline-first commercial utilities sold with one-time licenses alongside open-source
            security, ARM64 reverse-engineering, and systems research.
          </p>

          <div
            className="nm-hero-actions"
            data-hero-reveal=""
            data-hero-actions=""
          >
            <button
              ref={primaryCtaRef}
              type="button"
              className="nm-btn nm-btn-primary"
              data-cursor="EXPLORE"
              onClick={onExploreProducts}
            >
              <span>Explore Products</span>
              <ArrowDownRight size={16} strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              ref={secondaryCtaRef}
              type="button"
              className="nm-btn nm-btn-secondary"
              data-cursor="EXPLORE"
              onClick={onExploreOss}
            >
              <Terminal size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Open-Source Index</span>
            </button>
          </div>
        </div>

        <div
          className="nm-hero-specimen-col"
          data-hero-reveal=""
          data-hero-specimen=""
        >
          <div
            ref={specimenFrameRef}
            className="nm-specimen-frame"
            data-cursor="INSPECT"
            onPointerEnter={() => {
              pausedRef.current = true;
            }}
            onPointerLeave={() => {
              pausedRef.current = false;
            }}
            onFocusCapture={() => {
              pausedRef.current = true;
            }}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                pausedRef.current = false;
              }
            }}
          >
            {/* Compositor-only internal specular sheen */}
            <div ref={sheenRef} className="nm-specimen-sheen" aria-hidden="true" />

            {/* Header rail — unified 24px horizontal padding */}
            <div className="nm-specimen-header">
              <span className="nm-specimen-id">
                <span className="nm-specimen-dot" aria-hidden="true" />
                <span>{activeSpecimen.index}</span>
              </span>
              <span className="nm-specimen-tag">{activeSpecimen.tag}</span>
              <span className="nm-specimen-counter">
                {String(activeIndex + 1).padStart(2, '0')} / {String(SPECIMENS.length).padStart(2, '0')}
              </span>
            </div>

            {/* Active specimen body — locked to same 24px left/right axes */}
            <div
              ref={specimenContentRef}
              id={`specimen-panel-${activeSpecimen.id}`}
              role="tabpanel"
              aria-labelledby={`specimen-tab-${activeSpecimen.id}`}
              className="nm-specimen-body"
            >
              <div className="nm-specimen-head">
                <div className="nm-specimen-titles">
                  <h2 className="nm-specimen-title">{activeSpecimen.title}</h2>
                  <p className="nm-specimen-subtitle">{activeSpecimen.subtitle}</p>
                </div>
                <button
                  type="button"
                  className="nm-specimen-jump"
                  onClick={activeSpecimen.tag === 'OPEN SOURCE' ? onExploreOss : onExploreProducts}
                  aria-label={`View ${activeSpecimen.title} in ${activeSpecimen.tag === 'OPEN SOURCE' ? 'open-source index' : 'products'}`}
                >
                  <span>Catalog</span>
                  <ArrowDownRight size={13} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>

              <div className="nm-specimen-well">
                <div className="nm-specimen-well-top">
                  <span className="nm-specimen-well-label">{activeSpecimen.metricLabel}</span>
                  <span className="nm-specimen-well-badge">
                    {activeSpecimen.tag === 'OPEN SOURCE' ? 'VERIFIED' : 'LIVE'}
                  </span>
                </div>
                <div
                  className={`nm-specimen-metric-value${
                    /['`]|connect-src/.test(activeSpecimen.metricValue) ? ' is-code' : ''
                  }`}
                >
                  {activeSpecimen.metricValue}
                </div>
                <div className="nm-specimen-detail">{activeSpecimen.detail}</div>
              </div>
            </div>

            {/* Full-width 2px razor progress track */}
            <div className="nm-specimen-progress" aria-hidden="true">
              <div
                ref={progressBarRef}
                className="nm-specimen-progress-bar"
                style={{ transform: reduced ? 'scaleX(1)' : 'scaleX(0)' }}
              />
            </div>

            {/* Selector footer — locked to same 24px horizontal axes */}
            <div
              role="tablist"
              aria-label="Select lab specimen"
              onKeyDown={handleTabKeyDown}
              className="nm-specimen-tabs"
            >
              {SPECIMENS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    id={`specimen-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`specimen-panel-${item.id}`}
                    aria-label={`${item.index} ${item.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`nm-specimen-tab${isActive ? ' is-active' : ''}`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Architectural bottom spec strip */}
      <div className="nm-spec-strip" role="list" aria-label="Studio telemetry summary">
        {HERO_TELEMETRY.specStrip.map((spec) => (
          <div
            key={spec.label}
            role="listitem"
            data-hero-spec=""
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <span
              style={{
                fontFamily: "var(--nm-font-mono)",
                fontSize: '0.6875rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--nm-muted)',
              }}
            >
              {spec.label}
            </span>
            <span
              style={{
                fontFamily: "var(--nm-font-mono)",
                fontSize: '0.875rem',
                fontWeight: 500,
                color: 'var(--nm-ink)',
                fontVariantNumeric: 'tabular-nums',
                letterSpacing: '0.02em',
              }}
            >
              {spec.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
