import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SplitHeadline } from '../components/SplitHeadline';
import { ECOSYSTEM_CHANNELS, SOCIAL_LINKS, STUDIO } from '../data/studio';
import { MOTION, prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial 2x2 grid showcasing the Nullmark media lab, research blog,
 * short-form series, and open-source GitHub ecosystem, plus founder attribution.
 */
export function EcosystemSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const splitLines = root.querySelectorAll<HTMLElement>('.nm-split-line');
      const cards = root.querySelectorAll<HTMLElement>('.nm-eco-card');
      const attribution = root.querySelector<HTMLElement>('[data-eco-attribution]');

      if (prefersReducedMotion()) {
        gsap.set(splitLines, { yPercent: 0, opacity: 1, clearProps: 'transform' });
        gsap.set(cards, { autoAlpha: 1, y: 0, clearProps: 'transform' });
        if (attribution) gsap.set(attribution, { autoAlpha: 1, y: 0, clearProps: 'transform' });
        return;
      }

      gsap.fromTo(
        splitLines,
        { yPercent: 105, opacity: 0.01 },
        {
          yPercent: 0,
          opacity: 1,
          duration: MOTION.duration.reveal,
          stagger: MOTION.stagger.heroLine,
          ease: MOTION.ease.gsapReveal,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: root,
            start: MOTION.scroll.revealStart,
            once: true,
          },
        },
      );

      gsap.fromTo(
        cards,
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: MOTION.duration.reveal,
          stagger: MOTION.stagger.card,
          ease: MOTION.ease.gsapReveal,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.nm-eco-grid',
            start: MOTION.scroll.revealStart,
            once: true,
          },
        },
      );

      if (attribution) {
        gsap.fromTo(
          attribution,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.62,
            ease: MOTION.ease.gsapUi,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: attribution,
              start: 'top 90%',
              once: true,
            },
          },
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="lab"
      className="nm-ecosystem"
      aria-label="Nullmark research and media ecosystem"
    >
      <div className="nm-ecosystem-inner">
        <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '24px',
          marginBottom: '48px',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--nm-font-mono)",
              fontSize: '0.6875rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--nm-muted)',
              marginBottom: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span style={{ color: 'var(--nm-accent)' }}>03</span>
            <span>//</span>
            <span>Research &amp; Media Lab</span>
          </div>

          <SplitHeadline
            as="h2"
            lines={['Beyond the', 'shipped binaries.']}
            ariaLabel="Beyond the shipped binaries."
            className="nm-section-title"
          />
        </div>

        <p
          style={{
            fontFamily: "var(--nm-font-sans)",
            fontSize: '0.9375rem',
            lineHeight: 1.6,
            color: 'var(--nm-slate)',
            maxWidth: '44ch',
            margin: 0,
          }}
        >
          Four independent channels feeding the same lab: hardware and software telemetry,
          low-level CVE research, 60-second breakdowns, and public tooling.
        </p>
      </div>

      <div className="nm-eco-grid">
        {ECOSYSTEM_CHANNELS.map((channel) => (
          <a
            key={channel.id}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="nm-eco-card"
            data-cursor="OPEN ↗"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontFamily: "var(--nm-font-mono)",
                  fontSize: '0.6875rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                <span style={{ color: 'var(--nm-accent)', fontVariantNumeric: 'tabular-nums' }}>
                  {channel.index}
                </span>
                <span style={{ color: 'var(--nm-muted)' }}>{channel.role}</span>
              </div>

              <ArrowUpRight
                className="nm-eco-arrow"
                size={18}
                strokeWidth={1.6}
                aria-hidden="true"
                style={{
                  color: 'var(--nm-slate)',
                  flexShrink: 0,
                  transition:
                    'transform 0.24s var(--ease-ui-out), color 0.18s var(--ease-ui-out)',
                }}
              />
            </div>

            <div style={{ marginTop: '24px', flexGrow: 1 }}>
              <h3
                style={{
                  fontFamily: "var(--nm-font-display)",
                  fontSize: 'clamp(1.5rem, 2.2vw, 2rem)',
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1,
                  color: 'var(--nm-ink)',
                  margin: 0,
                }}
              >
                {channel.name}
              </h3>

              <p
                style={{
                  fontFamily: "var(--nm-font-sans)",
                  fontSize: '0.9375rem',
                  lineHeight: 1.6,
                  color: 'var(--nm-slate)',
                  margin: '12px 0 0',
                  maxWidth: '52ch',
                }}
              >
                {channel.description}
              </p>
            </div>

            <div
              style={{
                marginTop: '24px',
                paddingTop: '16px',
                borderTop: '1px solid var(--nm-border)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {channel.formats.map((format) => (
                  <span
                    key={format}
                    style={{
                      fontFamily: "var(--nm-font-mono)",
                      fontSize: '0.6875rem',
                      letterSpacing: '0.04em',
                      color: 'var(--nm-slate)',
                      border: '1px solid var(--nm-border)',
                      padding: '4px 8px',
                      lineHeight: 1.2,
                    }}
                  >
                    {format}
                  </span>
                ))}
              </div>

              <span
                style={{
                  fontFamily: "var(--nm-font-mono)",
                  fontSize: '0.75rem',
                  color: 'var(--nm-muted)',
                  letterSpacing: '0.02em',
                }}
              >
                {channel.handle}
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Founder attribution & independence statement */}
      <div
        data-eco-attribution=""
        style={{
          marginTop: '32px',
          borderTop: '1px solid var(--nm-border)',
          paddingTop: '28px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div
            style={{
              fontFamily: "var(--nm-font-mono)",
              fontSize: '0.75rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--nm-ink)',
            }}
          >
            {STUDIO.founder}{' '}
            <span style={{ color: 'var(--nm-accent)' }}>{STUDIO.handle}</span>
            <span style={{ color: 'var(--nm-muted)' }}> — {STUDIO.location}</span>
          </div>
          <p
            style={{
              fontFamily: "var(--nm-font-sans)",
              fontSize: '0.875rem',
              lineHeight: 1.55,
              color: 'var(--nm-slate)',
              margin: 0,
              maxWidth: '62ch',
            }}
          >
            {STUDIO.independenceNote}
          </p>
        </div>

        <nav
          aria-label="Founder profiles"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            justifyContent: 'flex-start',
          }}
        >
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="nm-btn nm-btn-secondary nm-btn-sm"
              data-cursor="OPEN ↗"
            >
              <span>{link.label}</span>
              <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
      </div>
    </section>
  );
}
