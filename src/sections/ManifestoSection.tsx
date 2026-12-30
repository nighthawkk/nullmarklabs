import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STUDIO_PRINCIPLES } from '../data/studio';
import { MOTION, prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_TEXT =
  'Most desktop software rents your workflow back to you and uploads files you never asked to leave your machine. We build local-first utilities, verify the bytes on disk, and hand you the keys once.';

const MANIFESTO_WORDS = MANIFESTO_TEXT.split(' ');

/**
 * Editorial thesis section featuring a scroll-scrubbed word-by-word opacity reveal
 * followed by the three foundational architectural principles.
 */
export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    const textEl = textRef.current;
    if (!root || !textEl) return;

    const ctx = gsap.context(() => {
      const words = textEl.querySelectorAll<HTMLElement>('.nm-manifesto-word');
      const cards = root.querySelectorAll<HTMLElement>('.nm-principle-card');

      if (prefersReducedMotion()) {
        gsap.set(words, { opacity: 1 });
        gsap.set(cards, { autoAlpha: 1, y: 0, clearProps: 'transform' });
        return;
      }

      gsap.fromTo(
        words,
        { opacity: 0.2 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: textEl,
            start: 'top 78%',
            end: 'bottom 44%',
            scrub: 0.8,
          },
        },
      );

      gsap.fromTo(
        cards,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: MOTION.duration.reveal,
          stagger: MOTION.stagger.card,
          ease: MOTION.ease.gsapReveal,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.nm-principles-grid',
            start: MOTION.scroll.revealStart,
            once: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="nm-manifesto"
      aria-label="Studio thesis and engineering principles"
    >
      <div className="nm-manifesto-inner">
        <div
        style={{
          fontFamily: "var(--nm-font-mono)",
          fontSize: '0.6875rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--nm-muted)',
          marginBottom: '28px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <span style={{ color: 'var(--nm-accent)' }}>00</span>
        <span>//</span>
        <span>Studio Thesis</span>
      </div>

      <p
        ref={textRef}
        className="nm-manifesto-text"
        aria-label={MANIFESTO_TEXT}
      >
        {MANIFESTO_WORDS.map((word, idx) => (
          <span
            key={`${idx}-${word}`}
            className="nm-manifesto-word"
            aria-hidden="true"
          >
            {word}
            {idx < MANIFESTO_WORDS.length - 1 ? ' ' : ''}
          </span>
        ))}
      </p>

      <div className="nm-principles-grid">
        {STUDIO_PRINCIPLES.map((principle) => (
          <article key={principle.index} className="nm-principle-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: '12px',
                paddingBottom: '16px',
                borderBottom: '1px solid var(--nm-border)',
              }}
            >
              <span
                style={{
                  fontFamily: "var(--nm-font-mono)",
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  color: 'var(--nm-accent)',
                  fontVariantNumeric: 'tabular-nums',
                  letterSpacing: '0.06em',
                }}
              >
                {principle.index}
              </span>
              <span
                style={{
                  fontFamily: "var(--nm-font-mono)",
                  fontSize: '0.625rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--nm-muted)',
                }}
              >
                Invariant
              </span>
            </div>

            <h3
              style={{
                fontFamily: "var(--nm-font-display)",
                fontSize: 'clamp(1.25rem, 1.6vw, 1.5rem)',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                color: 'var(--nm-ink)',
                margin: '20px 0 12px',
              }}
            >
              {principle.title}
            </h3>

            <p
              style={{
                fontFamily: "var(--nm-font-sans)",
                fontSize: '0.9375rem',
                lineHeight: 1.6,
                color: 'var(--nm-slate)',
                margin: 0,
                flexGrow: 1,
              }}
            >
              {principle.summary}
            </p>

            <div
              style={{
                marginTop: '24px',
                paddingTop: '14px',
                borderTop: '1px solid var(--nm-border)',
                fontFamily: "var(--nm-font-mono)",
                fontSize: '0.6875rem',
                letterSpacing: '0.06em',
                color: 'var(--nm-slate)',
              }}
            >
              {principle.spec}
            </div>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
