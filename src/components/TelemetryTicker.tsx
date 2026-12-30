import { useEffect, useRef, type MutableRefObject } from 'react';
import { prefersReducedMotion } from '../lib/motion';

export interface TelemetryTickerProps {
  items: string[];
  velocityRef?: MutableRefObject<number>;
}

/**
 * Seamless velocity-aware horizontal telemetry rail.
 * Drives transform directly in a single RAF pass without React state updates.
 */
export function TelemetryTicker({ items, velocityRef }: TelemetryTickerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    if (prefersReducedMotion()) {
      track.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let offsetPct = 0; // Loops seamlessly across [0, 50)
    let smoothedBoost = 1;
    let smoothedHover = 1;
    let isVisible = true;
    let isDocVisible = !document.hidden;

    // Base speed: ~38 seconds per full 50% cycle (calm studio cadence)
    const basePctPerSec = 50 / 38;

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    io.observe(root);

    const onVisibility = () => {
      isDocVisible = !document.hidden;
      lastTime = performance.now();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isVisible || !isDocVisible) return;

      const rawVel = velocityRef?.current ?? 0;
      // Map Lenis scroll velocity into a clamped timeScale boost [-2.4, 2.4]
      const targetBoost = Math.max(
        -2.4,
        Math.min(2.4, (rawVel >= 0 ? 1 : -1) * (1 + Math.min(Math.abs(rawVel) * 0.08, 1.4))),
      );
      const targetHover = hoveredRef.current ? 0 : 1;

      const lerpRate = 1 - Math.exp(-6.5 * dt);
      smoothedBoost += (targetBoost - smoothedBoost) * lerpRate;
      smoothedHover += (targetHover - smoothedHover) * lerpRate;

      const speed = basePctPerSec * smoothedBoost * smoothedHover;
      offsetPct = (offsetPct + speed * dt) % 50;
      if (offsetPct < 0) offsetPct += 50;

      track.style.transform = `translate3d(-${offsetPct.toFixed(4)}%, 0, 0)`;
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [velocityRef]);

  const reduced = prefersReducedMotion();

  return (
    <div
      ref={rootRef}
      className="nm-ticker"
      aria-label="Technical telemetry highlights"
      onPointerEnter={() => {
        hoveredRef.current = true;
      }}
      onPointerLeave={() => {
        hoveredRef.current = false;
      }}
    >
      <div
        ref={trackRef}
        className="nm-ticker-track"
        style={reduced ? { flexWrap: 'wrap', justifyContent: 'center' } : undefined}
      >
        <div className="nm-ticker-group" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          {items.map((phrase, idx) => (
            <span key={`a-${idx}-${phrase}`} className="nm-ticker-item">
              <span>{phrase}</span>
              <span
                aria-hidden="true"
                style={{
                  display: 'inline-block',
                  width: '4px',
                  height: '4px',
                  backgroundColor: 'var(--nm-accent)',
                  flexShrink: 0,
                }}
              />
            </span>
          ))}
        </div>

        {!reduced && (
          <div
            className="nm-ticker-group"
            aria-hidden="true"
            style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}
          >
            {items.map((phrase, idx) => (
              <span key={`b-${idx}-${phrase}`} className="nm-ticker-item">
                <span>{phrase}</span>
                <span
                  style={{
                    display: 'inline-block',
                    width: '4px',
                    height: '4px',
                    backgroundColor: 'var(--nm-accent)',
                    flexShrink: 0,
                  }}
                />
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
