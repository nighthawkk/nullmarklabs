import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { DigitalProduct } from '../data/products';
import { MOTION, prefersReducedMotion } from '../lib/motion';
import { ProductStageVisual } from './ProductStageVisual';

interface ProductDrawerProps {
  product: DigitalProduct | null;
  onClose: () => void;
}

interface LenisLike {
  stop?: () => void;
  start?: () => void;
}

function getLenis(): LenisLike | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { __nmLenis?: LenisLike }).__nmLenis;
}

const MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

export function ProductDrawer({ product, onClose }: ProductDrawerProps) {
  const [rendered, setRendered] = useState<DigitalProduct | null>(product);
  const [open, setOpen] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = prefersReducedMotion();

    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }

    if (product) {
      if (!triggerRef.current && document.activeElement instanceof HTMLElement) {
        triggerRef.current = document.activeElement;
      }
      setRendered(product);
      const raf = window.requestAnimationFrame(() => {
        setOpen(true);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    setOpen(false);
    const delayMs = reducedRef.current ? 180 : Math.round(MOTION.duration.drawerOut * 1000);
    exitTimerRef.current = window.setTimeout(() => {
      setRendered(null);
      exitTimerRef.current = null;
      const opener = triggerRef.current;
      triggerRef.current = null;
      if (opener && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    }, delayMs);

    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
    };
  }, [product]);

  // Body scroll lock, Lenis pause, focus trap & Escape handler
  useEffect(() => {
    if (!rendered) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const lenis = getLenis();
    lenis?.stop?.();

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      getLenis()?.start?.();
    };
  }, [rendered, onClose]);

  if (!rendered) return null;

  const isReduced = reducedRef.current;

  return createPortal(
    <div
      className={`nm-drawer-backdrop${open ? ' is-open' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={
        isReduced
          ? { transition: `opacity 0.18s ${MOTION.ease.uiOut}, visibility 0.18s ${MOTION.ease.uiOut}` }
          : undefined
      }
      data-lenis-prevent
    >
      <div
        ref={panelRef}
        className={`nm-drawer-panel${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="nm-drawer-title"
        style={
          isReduced
            ? {
                transform: 'translate3d(0, 0, 0)',
                opacity: open ? 1 : 0,
                transition: `opacity 0.18s ${MOTION.ease.uiOut}`,
              }
            : undefined
        }
        data-lenis-prevent
      >
        {/* Header */}
        <header className="nm-drawer-header">
          <div style={{ display: 'grid', gap: 6, minWidth: 0 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 8,
                fontFamily: MONO,
                fontSize: 11,
                letterSpacing: '0.08em',
                color: 'var(--nm-slate)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <span style={{ color: 'var(--nm-accent)' }}>{rendered.index} / 06</span>
              <span>·</span>
              <span>{rendered.status}</span>
              <span>·</span>
              <span>{rendered.priceBadge}</span>
            </div>
            <h2 id="nm-drawer-title">{rendered.name}</h2>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--nm-slate)', lineHeight: 1.45 }}>
              {rendered.category} — {rendered.audience}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${rendered.name} technical dossier`}
            className="nm-btn nm-btn-secondary nm-btn-sm nm-btn-mono"
            data-cursor="CLOSE"
          >
            <span className="nm-btn-inner">
              <span>ESC</span>
              <X size={14} aria-hidden="true" />
            </span>
          </button>
        </header>

        {/* Scrollable Body */}
        <div className="nm-drawer-body" data-lenis-prevent>
          {/* Summary */}
          <p
            style={{
              margin: 0,
              fontSize: 15,
              lineHeight: 1.65,
              color: '#D7DCE6',
            }}
          >
            {rendered.summary}
          </p>

          {/* Compact Telemetry Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: 10,
              fontFamily: MONO,
              fontSize: 11,
            }}
          >
            <div style={metaBoxStyle}>
              <span style={metaLabelStyle}>{rendered.metricLabel}</span>
              <span style={{ color: '#F4F5F7', fontVariantNumeric: 'tabular-nums' }}>
                {rendered.metricValue}
              </span>
            </div>
            <div style={metaBoxStyle}>
              <span style={metaLabelStyle}>WORKSPACE PATH</span>
              <span
                style={{
                  color: '#8E95A5',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
                title={rendered.appPathLabel}
              >
                {rendered.appPathLabel}
              </span>
            </div>
          </div>

          {/* Interactive Specimen Visual */}
          <ProductStageVisual product={rendered} compact />

          {/* Architecture */}
          <section aria-labelledby="nm-drawer-arch">
            <h3 id="nm-drawer-arch" style={sectionHeadingStyle}>
              ARCHITECTURE
            </h3>
            <ol
              style={{
                margin: 0,
                padding: 0,
                listStyle: 'none',
                display: 'grid',
                gap: 8,
              }}
            >
              {rendered.architecture.map((item, idx) => (
                <li
                  key={item}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '28px 1fr',
                    gap: 10,
                    alignItems: 'baseline',
                    padding: '9px 12px',
                    borderRadius: 5,
                    background: '#12141A',
                    border: '1px solid #1E222D',
                    fontSize: 13.5,
                    lineHeight: 1.5,
                    color: '#D7DCE6',
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 10.5,
                      color: '#FF4D00',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Key Highlights */}
          <section aria-labelledby="nm-drawer-highlights">
            <h3 id="nm-drawer-highlights" style={sectionHeadingStyle}>
              CAPABILITIES
            </h3>
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: 'none',
                display: 'grid',
                gap: 9,
              }}
            >
              {rendered.highlights.map((item) => (
                <li
                  key={item}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '18px 1fr',
                    gap: 8,
                    alignItems: 'start',
                    fontSize: 13.5,
                    lineHeight: 1.55,
                    color: '#C9CFD9',
                  }}
                >
                  <Check
                    size={14}
                    aria-hidden="true"
                    style={{ color: '#FF4D00', marginTop: 4, flexShrink: 0 }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Pricing Tiers */}
          <section aria-labelledby="nm-drawer-tiers">
            <h3 id="nm-drawer-tiers" style={sectionHeadingStyle}>
              ONE-TIME LICENSING TIERS
            </h3>
            <div
              style={{
                borderRadius: 6,
                border: '1px solid #232732',
                overflow: 'hidden',
                background: '#12141A',
              }}
            >
              {rendered.tiers.map((tier, idx) => (
                <div
                  key={tier.label}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) auto',
                    gap: '4px 16px',
                    padding: '11px 14px',
                    borderTop: idx === 0 ? 'none' : '1px solid #1E222D',
                    alignItems: 'center',
                  }}
                >
                  <div style={{ display: 'grid', gap: 2 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 500, color: '#F4F5F7' }}>
                      {tier.label}
                    </span>
                    <span style={{ fontSize: 12, color: '#8E95A5' }}>{tier.note}</span>
                  </div>
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 14,
                      fontWeight: 500,
                      color: '#F4F5F7',
                      fontVariantNumeric: 'tabular-nums',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {tier.price}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Stack */}
          <section aria-labelledby="nm-drawer-stack">
            <h3 id="nm-drawer-stack" style={sectionHeadingStyle}>
              STACK
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {rendered.stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontFamily: MONO,
                    fontSize: 10.5,
                    letterSpacing: '0.04em',
                    color: '#C9CFD9',
                    padding: '5px 9px',
                    borderRadius: 4,
                    background: '#12141A',
                    border: '1px solid #232732',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Per-Product Legal Links */}
          {rendered.legal && (
            <section aria-labelledby="nm-drawer-legal">
              <h3 id="nm-drawer-legal" style={sectionHeadingStyle}>
                PRODUCT POLICIES &amp; SUPPORT
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px' }}>
                {(
                  [
                    ['Terms', rendered.legal.terms],
                    ['Privacy', rendered.legal.privacy],
                    ['Refunds', rendered.legal.refund],
                    ['Support', rendered.legal.contact],
                  ] as const
                ).map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN ↗"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontFamily: MONO,
                      fontSize: 11,
                      letterSpacing: '0.05em',
                      color: '#8E95A5',
                      textDecoration: 'none',
                      borderBottom: '1px solid #2A303E',
                      paddingBottom: 2,
                    }}
                  >
                    {label}
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sticky Footer */}
        <footer className="nm-drawer-footer">
          <span style={{ fontSize: 12, color: 'var(--nm-slate)', maxWidth: 320, lineHeight: 1.4 }}>
            {rendered.accentDetail}
          </span>
          <a
            href={rendered.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nm-btn nm-btn-primary"
            data-cursor="LAUNCH ↗"
          >
            <span className="nm-btn-inner">
              <span>Launch Live</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </a>
        </footer>
      </div>
    </div>,
    document.body,
  );
}

const sectionHeadingStyle: React.CSSProperties = {
  margin: '0 0 10px',
  fontFamily: MONO,
  fontSize: 10.5,
  fontWeight: 500,
  letterSpacing: '0.1em',
  color: '#8E95A5',
};

const metaBoxStyle: React.CSSProperties = {
  display: 'grid',
  gap: 4,
  padding: '10px 12px',
  borderRadius: 5,
  background: '#12141A',
  border: '1px solid #232732',
  minWidth: 0,
};

const metaLabelStyle: React.CSSProperties = {
  fontSize: 9,
  letterSpacing: '0.09em',
  color: '#5C6373',
};
