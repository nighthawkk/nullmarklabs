import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import type { DigitalProduct } from '../data/products';
import { prefersReducedMotion } from '../lib/motion';

interface ProductStageVisualProps {
  product: DigitalProduct;
  compact?: boolean;
}

const MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

/* -------------------------------------------------------------------------- */
/*  01. VaultPDF — Air-Gapped Rasterize-Burn-Rebuild Redaction Scanner        */
/* -------------------------------------------------------------------------- */
function VaultPdfVisual({ compact }: { compact: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const scanline = el.querySelector<HTMLElement>('[data-vpdf-scan]');
      const burns = el.querySelectorAll<HTMLElement>('[data-vpdf-burn]');
      const badge = el.querySelector<HTMLElement>('[data-vpdf-verified]');

      if (!scanline || burns.length === 0) return;

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.4 });
      tl.set(burns, { scaleX: 0, transformOrigin: 'left center', opacity: 0.96 })
        .set(scanline, { yPercent: 0, opacity: 0.95 })
        .set(badge, { opacity: 0.38 })
        .to(scanline, { yPercent: 340, duration: 2.1, ease: 'power1.inOut' })
        .to(
          burns,
          {
            scaleX: 1,
            duration: 0.32,
            stagger: 0.42,
            ease: 'power3.out',
          },
          0.28,
        )
        .to(badge, { opacity: 1, duration: 0.28, ease: 'power2.out' }, 1.65)
        .to(scanline, { opacity: 0, duration: 0.28, ease: 'power2.out' }, 2.15)
        .to({}, { duration: 1.2 });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const rows = [
    { label: 'SSN', raw: '412-88-9041', width: '48%' },
    { label: 'EIN', raw: '84-2093817', width: '42%' },
    { label: 'ACCT', raw: '021000021-88412', width: '58%' },
  ];

  return (
    <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: compact ? 10 : 14 }}>
      {/* Document Sheet */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 6,
          background: '#0D0F14',
          border: '1px solid #232732',
          padding: compact ? '12px 12px 14px' : '16px 18px 18px',
        }}
      >
        {/* Document Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            paddingBottom: 10,
            marginBottom: 12,
            borderBottom: '1px solid #1C202A',
            fontFamily: MONO,
            fontSize: 10,
            letterSpacing: '0.06em',
            color: '#8E95A5',
          }}
        >
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            EXHIBIT_04_CLOSING.pdf
          </span>
          <span
            data-vpdf-verified
            style={{
              color: '#10B981',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              background: 'rgba(16, 185, 129, 0.08)',
              padding: '2px 6px',
              borderRadius: 3,
              whiteSpace: 'nowrap',
            }}
          >
            SHA-256 OK
          </span>
        </div>

        {/* Neutral legal line skeleton */}
        <div style={{ display: 'grid', gap: 6, marginBottom: 12 }}>
          <div style={{ height: 4, width: '82%', background: '#1F2430', borderRadius: 2 }} />
          <div style={{ height: 4, width: '64%', background: '#1A1E28', borderRadius: 2 }} />
        </div>

        {/* PII Lines with Burn Overlays */}
        <div style={{ display: 'grid', gap: 9 }}>
          {rows.map((row) => (
            <div
              key={row.label}
              style={{
                display: 'grid',
                gridTemplateColumns: '44px 1fr auto',
                alignItems: 'center',
                gap: 10,
                fontFamily: MONO,
                fontSize: 11,
              }}
            >
              <span style={{ color: '#FF4D00', fontSize: 10, letterSpacing: '0.08em' }}>
                {row.label}
              </span>
              <div
                style={{
                  position: 'relative',
                  height: 20,
                  borderRadius: 3,
                  background: '#141821',
                  border: '1px solid #232732',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 8px',
                  overflow: 'hidden',
                }}
              >
                <span style={{ color: '#8E95A5', fontSize: 10.5, letterSpacing: '0.03em' }}>
                  {row.raw}
                </span>
                <span
                  data-vpdf-burn
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: '#050608',
                    borderRight: '2px solid #FF4D00',
                    boxShadow: 'inset 0 0 0 1px rgba(255, 77, 0, 0.35)',
                    transform: 'scaleX(1)',
                    transformOrigin: 'left center',
                  }}
                />
              </div>
              <span style={{ color: '#5C6373', fontSize: 9.5, width: row.width ? 42 : 'auto', textAlign: 'right' }}>
                BURNED
              </span>
            </div>
          ))}
        </div>

        {/* Neutral footer line skeleton */}
        <div style={{ display: 'grid', gap: 6, marginTop: 12 }}>
          <div style={{ height: 4, width: '74%', background: '#1A1E28', borderRadius: 2 }} />
          <div style={{ height: 4, width: '50%', background: '#161A23', borderRadius: 2 }} />
        </div>

        {/* Animated Precision-Orange Raster Scanline */}
        <div
          data-vpdf-scan
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 38,
            height: 2,
            background: '#FF4D00',
            boxShadow: '0 10px 26px rgba(255, 77, 0, 0.42)',
            opacity: 0.72,
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Air-Gap Verifier Readout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 8,
          fontFamily: MONO,
          fontSize: 10,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <div style={miniCellStyle}>
          <span style={miniLabelStyle}>NETWORK CSP</span>
          <span style={{ color: '#F4F5F7' }}>connect-src &apos;none&apos;</span>
        </div>
        <div style={miniCellStyle}>
          <span style={miniLabelStyle}>EGRESS</span>
          <span style={{ color: '#10B981' }}>0 BYTES SENT</span>
        </div>
        <div style={miniCellStyle}>
          <span style={miniLabelStyle}>FlateDecode</span>
          <span style={{ color: '#F4F5F7' }}>0 REMNANTS</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  02. ShopShield — USPTO Trademark Scanner & Fee Margin Breakdown           */
/* -------------------------------------------------------------------------- */
function ShopShieldVisual({ compact }: { compact: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const scoreBar = el.querySelector<HTMLElement>('[data-ss-scorebar]');
      const feeSegs = el.querySelectorAll<HTMLElement>('[data-ss-seg]');
      if (scoreBar) {
        gsap.fromTo(
          scoreBar,
          { scaleX: 0.62, transformOrigin: 'left center' },
          { scaleX: 0.92, duration: 1.15, ease: 'power3.out' },
        );
      }
      if (feeSegs.length > 0) {
        gsap.fromTo(
          feeSegs,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.75, stagger: 0.08, ease: 'power3.out' },
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const checks = [
    { token: 'pop-socket', status: 'FLAGGED · TM', tone: '#FF4D00' },
    { token: 'D1sney', status: 'DE-OBFUSCATED', tone: '#F59E0B' },
    { token: '2026 AI Attest', status: 'PASS', tone: '#10B981' },
  ];

  const segments = [
    { label: 'Net Margin', pct: 58, color: '#F4F5F7' },
    { label: 'Etsy 6.5%', pct: 12, color: '#FF4D00' },
    { label: 'Processing', pct: 9, color: '#8E95A5' },
    { label: 'Offsite 12%', pct: 13, color: '#3E4656' },
    { label: 'Ship', pct: 8, color: '#232732' },
  ];

  return (
    <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: compact ? 10 : 14 }}>
      <div
        style={{
          borderRadius: 6,
          background: '#0D0F14',
          border: '1px solid #232732',
          padding: compact ? 12 : 16,
          display: 'grid',
          gap: 12,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            fontFamily: MONO,
            fontSize: 10,
            letterSpacing: '0.06em',
            borderBottom: '1px solid #1C202A',
            paddingBottom: 9,
          }}
        >
          <span style={{ color: '#8E95A5' }}>144 USPTO MARKS</span>
          <span style={{ color: '#F4F5F7' }}>LISTING #884129</span>
        </div>

        {/* Rule Hits */}
        <div style={{ display: 'grid', gap: 7 }}>
          {checks.map((item) => (
            <div
              key={item.token}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                padding: '6px 9px',
                borderRadius: 4,
                background: '#13161E',
                border: `1px solid ${item.tone === '#FF4D00' ? 'rgba(255,77,0,0.45)' : '#232732'}`,
                fontFamily: MONO,
                fontSize: 11,
              }}
            >
              <span style={{ color: '#F4F5F7' }}>{item.token}</span>
              <span style={{ fontSize: 9.5, letterSpacing: '0.06em', color: item.tone }}>
                {item.status}
              </span>
            </div>
          ))}
        </div>

        {/* Score Bar */}
        <div style={{ display: 'grid', gap: 6 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              fontFamily: MONO,
              fontSize: 10.5,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span style={{ color: '#8E95A5' }}>POST-REWRITE SCORE</span>
            <span style={{ color: '#10B981', fontWeight: 500 }}>92/100 SAFE</span>
          </div>
          <div
            style={{
              height: 7,
              borderRadius: 2,
              background: '#1A1E28',
              overflow: 'hidden',
            }}
          >
            <div
              data-ss-scorebar
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, #FF4D00 0%, #10B981 100%)',
                transform: 'scaleX(0.92)',
                transformOrigin: 'left center',
              }}
            />
          </div>
        </div>
      </div>

      {/* Net-Margin Fee Breakdown Bar */}
      <div
        style={{
          borderRadius: 6,
          background: '#0D0F14',
          border: '1px solid #232732',
          padding: compact ? '10px 12px' : '12px 14px',
          display: 'grid',
          gap: 8,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: MONO,
            fontSize: 10,
            color: '#8E95A5',
            letterSpacing: '0.06em',
          }}
        >
          <span>CSV FEE RECONCILIATION</span>
          <span style={{ color: '#F4F5F7', fontVariantNumeric: 'tabular-nums' }}>58.0% NET</span>
        </div>
        <div style={{ display: 'flex', height: 10, borderRadius: 2, overflow: 'hidden', gap: 2 }}>
          {segments.map((seg) => (
            <div
              key={seg.label}
              data-ss-seg
              title={`${seg.label} (${seg.pct}%)`}
              style={{
                flexGrow: seg.pct,
                background: seg.color,
                borderRadius: 1,
              }}
            />
          ))}
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px 12px',
            fontFamily: MONO,
            fontSize: 9.5,
            color: '#8E95A5',
          }}
        >
          {segments.map((seg) => (
            <span key={seg.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 1,
                  background: seg.color,
                  display: 'inline-block',
                }}
              />
              {seg.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  03. CursorFlow — 240Hz Damped Spring-Physics Plot & Viewport Pan          */
/* -------------------------------------------------------------------------- */
function CursorFlowVisual({ compact }: { compact: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  const springPlot = useMemo(() => {
    const w = 320;
    const h = 112;
    const padX = 14;
    const padTop = 18;
    const padBottom = 18;
    const plotW = w - padX * 2;
    const plotH = h - padTop - padBottom;

    // Exact analytical second-order step response: zeta = 0.78, wn = 13.5 rad/s
    const zeta = 0.78;
    const wn = 13.5;
    const wd = wn * Math.sqrt(1 - zeta * zeta);
    const totalT = 0.85;
    const stepT = 0.08;
    const samples = 140;

    const pts: string[] = [];
    for (let i = 0; i <= samples; i++) {
      const t = (i / samples) * totalT;
      let yVal = 0;
      if (t >= stepT) {
        const tau = t - stepT;
        yVal =
          1 -
          Math.exp(-zeta * wn * tau) *
            (Math.cos(wd * tau) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd * tau));
      }
      const x = padX + (t / totalT) * plotW;
      const y = h - padBottom - yVal * (plotH * 0.82);
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }

    const stepX = padX + (stepT / totalT) * plotW;
    const baseY = h - padBottom;
    const targetY = h - padBottom - plotH * 0.82;
    const stepPath = `M${padX},${baseY} L${stepX.toFixed(1)},${baseY} L${stepX.toFixed(1)},${targetY.toFixed(1)} L${(w - padX).toFixed(1)},${targetY.toFixed(1)}`;

    return { w, h, springPath: pts.join(' '), stepPath, baseY, targetY, stepX };
  }, []);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const path = el.querySelector<SVGPathElement>('[data-cf-curve]');
      const viewport = el.querySelector<HTMLElement>('[data-cf-viewport]');
      const cursorDot = el.querySelector<HTMLElement>('[data-cf-cursor]');
      const ripple = el.querySelector<HTMLElement>('[data-cf-ripple]');

      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: 'power2.out',
          repeat: -1,
          repeatDelay: 1.4,
        });
      }

      if (viewport && cursorDot && ripple) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.9 });
        tl.to(cursorDot, { x: 46, y: 12, duration: 0.55, ease: 'power3.out' })
          .to(viewport, { scale: 1.24, xPercent: -8, yPercent: -4, duration: 0.72, ease: 'power3.out' }, '<0.1')
          .fromTo(
            ripple,
            { scale: 0.35, opacity: 0.9 },
            { scale: 2.1, opacity: 0, duration: 0.55, ease: 'power2.out' },
            '<0.35',
          )
          .to({}, { duration: 0.6 })
          .to(cursorDot, { x: 112, y: 38, duration: 0.55, ease: 'power3.out' })
          .to(viewport, { scale: 1.32, xPercent: -22, yPercent: -16, duration: 0.72, ease: 'power3.out' }, '<0.1')
          .fromTo(
            ripple,
            { scale: 0.35, opacity: 0.9 },
            { scale: 2.1, opacity: 0, duration: 0.55, ease: 'power2.out' },
            '<0.35',
          )
          .to({}, { duration: 0.7 })
          .to(viewport, { scale: 1, xPercent: 0, yPercent: 0, duration: 0.68, ease: 'power3.inOut' })
          .to(cursorDot, { x: 0, y: 0, duration: 0.6, ease: 'power3.inOut' }, '<');
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: compact ? 10 : 12 }}>
      {/* Spring Response SVG Plot */}
      <div
        style={{
          borderRadius: 6,
          background: '#0D0F14',
          border: '1px solid #232732',
          padding: compact ? '10px 10px 8px' : '12px 14px 10px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: MONO,
            fontSize: 10,
            color: '#8E95A5',
            marginBottom: 4,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          <span>STEP RESPONSE · dt = 1/240s</span>
          <span style={{ color: '#FF4D00' }}>ζ ≈ 0.78</span>
        </div>
        <svg
          viewBox={`0 0 ${springPlot.w} ${springPlot.h}`}
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="240Hz damped spring-physics cursor response curve"
        >
          {/* Baseline grid hairlines */}
          <line x1={14} y1={springPlot.baseY} x2={306} y2={springPlot.baseY} stroke="#1F2430" strokeWidth={1} />
          <line x1={14} y1={springPlot.targetY} x2={306} y2={springPlot.targetY} stroke="#1F2430" strokeWidth={1} />
          {/* Target step reference */}
          <path
            d={springPlot.stepPath}
            fill="none"
            stroke="#5C6373"
            strokeWidth={1.15}
            strokeDasharray="4 4"
          />
          {/* Damped harmonic response curve */}
          <path
            data-cf-curve
            d={springPlot.springPath}
            fill="none"
            stroke="#FF4D00"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <text x={18} y={springPlot.targetY - 5} fill="#8E95A5" fontSize={8.5} fontFamily={MONO}>
            TARGET
          </text>
          <text x={242} y={springPlot.baseY + 12} fill="#5C6373" fontSize={8.5} fontFamily={MONO}>
            850ms WINDOW
          </text>
        </svg>
      </div>

      {/* Mini Viewport Pan/Zoom Preview */}
      <div
        style={{
          position: 'relative',
          height: compact ? 86 : 106,
          overflow: 'hidden',
          borderRadius: 6,
          background: 'linear-gradient(135deg, #161922 0%, #090A0D 100%)',
          border: '1px solid #232732',
        }}
      >
        <div
          data-cf-viewport
          style={{
            position: 'absolute',
            inset: 12,
            borderRadius: 5,
            background: '#0F1117',
            border: '1px solid #282D3A',
            padding: 10,
            transformOrigin: 'center center',
            willChange: 'transform',
          }}
        >
          <div style={{ display: 'flex', gap: 5, marginBottom: 10 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#2A303E' }} />
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#2A303E' }} />
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#2A303E' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr', gap: 10 }}>
            <div style={{ display: 'grid', gap: 5 }}>
              <div style={{ height: 5, borderRadius: 2, background: '#232732' }} />
              <div style={{ height: 5, width: '75%', borderRadius: 2, background: '#1B1F29' }} />
              <div style={{ height: 5, width: '88%', borderRadius: 2, background: '#1B1F29' }} />
            </div>
            <div style={{ display: 'grid', gap: 6 }}>
              <div style={{ height: 14, width: '64%', borderRadius: 3, background: '#1B1F29', border: '1px solid #262C39' }} />
              <div style={{ height: 14, width: '42%', borderRadius: 3, background: 'rgba(255,77,0,0.18)', border: '1px solid rgba(255,77,0,0.45)' }} />
            </div>
          </div>

          {/* Cursor + Click Ripple */}
          <div
            data-cf-cursor
            style={{
              position: 'absolute',
              top: 24,
              left: 34,
              width: 10,
              height: 10,
              pointerEvents: 'none',
            }}
          >
            <span
              data-cf-ripple
              style={{
                position: 'absolute',
                inset: -5,
                borderRadius: '50%',
                border: '1.5px solid #FF4D00',
                opacity: 0,
              }}
            />
            <span
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                background: '#F4F5F7',
                border: '1.5px solid #090A0D',
              }}
            />
          </div>
        </div>
        <span
          style={{
            position: 'absolute',
            right: 8,
            bottom: 6,
            fontFamily: MONO,
            fontSize: 9,
            letterSpacing: '0.06em',
            color: '#8E95A5',
            background: 'rgba(9, 10, 13, 0.85)',
            padding: '2px 6px',
            borderRadius: 3,
          }}
        >
          16:9 · [0,1] CLAMPED
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  04. LocalSOP — Capture Frame, Callout Pins & 12x12 RGBA Mosaic Burn       */
/* -------------------------------------------------------------------------- */
function LocalSopVisual({ compact }: { compact: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const ring = el.querySelector<HTMLElement>('[data-lsop-ring]');
      if (ring) {
        gsap.fromTo(
          ring,
          { scale: 0.9, opacity: 0.85 },
          { scale: 1.42, opacity: 0, duration: 1.6, ease: 'power2.out', repeat: -1, repeatDelay: 0.4 },
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Deterministic 12x3 mosaic swatch grid simulating irreversible RGBA buffer burn
  const mosaicColors = [
    '#141720', '#272C3A', '#1B1F2A', '#343B4D', '#181C26', '#2D3342',
    '#212633', '#151822', '#3B4255', '#1C202C', '#292F3E', '#171A24',
    '#2C3240', '#161923', '#363C4E', '#202531', '#12151E', '#303647',
    '#1D212D', '#2F3545', '#151923', '#3A4154', '#222735', '#181C27',
  ];

  return (
    <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: compact ? 10 : 12 }}>
      <div
        style={{
          position: 'relative',
          borderRadius: 6,
          background: '#0D0F14',
          border: '1px solid #232732',
          padding: compact ? 12 : 16,
          display: 'grid',
          gap: 12,
        }}
      >
        {/* Browser bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            fontFamily: MONO,
            fontSize: 10,
            color: '#8E95A5',
            borderBottom: '1px solid #1C202A',
            paddingBottom: 8,
          }}
        >
          <span>app.internal/settings/keys</span>
          <span style={{ color: '#FF4D00' }}>STEP 03</span>
        </div>

        {/* Pin 01: Settings nav */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={pinStyle(false)}>01</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: '#8E95A5' }}>Workspace Security</span>
          </div>
          <span style={{ fontFamily: MONO, fontSize: 9.5, color: '#5C6373' }}>CLICK</span>
        </div>

        {/* Pin 02: Rotate Key button with focus ring pulse */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={pinStyle(true)}>02</span>
            <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
              <span
                data-lsop-ring
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: -4,
                  borderRadius: 6,
                  border: '1.5px solid #FF4D00',
                  pointerEvents: 'none',
                  opacity: 0.6,
                }}
              />
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 10.5,
                  color: '#F4F5F7',
                  background: '#161922',
                  border: '1px solid rgba(255,77,0,0.6)',
                  padding: '4px 10px',
                  borderRadius: 4,
                }}
              >
                Rotate Secret Key
              </span>
            </div>
          </div>
          <span style={{ fontFamily: MONO, fontSize: 9.5, color: '#FF4D00' }}>ACTIVE</span>
        </div>

        {/* Pin 03: Irreversible 12x12 Mosaic Burn */}
        <div style={{ display: 'grid', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={pinStyle(false)}>03</span>
            <span style={{ fontFamily: MONO, fontSize: 10, color: '#8E95A5', letterSpacing: '0.04em' }}>
              API KEY · REDACTED IN RGBA BUFFER
            </span>
          </div>
          <div
            aria-label="12 by 12 irreversible pixelated mosaic masking API key"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              height: compact ? 26 : 30,
              borderRadius: 4,
              overflow: 'hidden',
              border: '1px solid #2A303E',
            }}
          >
            {mosaicColors.map((hex, i) => (
              <span key={i} style={{ background: hex, display: 'block' }} />
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 8,
          fontFamily: MONO,
          fontSize: 10,
        }}
      >
        <div style={miniCellStyle}>
          <span style={miniLabelStyle}>SCRUB MODE</span>
          <span style={{ color: '#F4F5F7' }}>12×12 RGBA</span>
        </div>
        <div style={miniCellStyle}>
          <span style={miniLabelStyle}>EXPORTS</span>
          <span style={{ color: '#F4F5F7' }}>MD · HTML · PDF</span>
        </div>
        <div style={miniCellStyle}>
          <span style={miniLabelStyle}>CLOUD</span>
          <span style={{ color: '#10B981' }}>0 UPLOADS</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  05. PrintPack — 300 DPI Multi-Ratio Frame Morpher                         */
/* -------------------------------------------------------------------------- */
const PRINT_RATIOS = [
  { id: '2:3', label: '2:3', px: '7200×10800 px', spec: 'JFIF 300 DPI', sx: 0.72, sy: 1.0 },
  { id: '3:4', label: '3:4', px: '5400×7200 px', spec: 'JFIF 300 DPI', sx: 0.81, sy: 1.0 },
  { id: '4:5', label: '4:5', px: '4800×6000 px', spec: 'JFIF 300 DPI', sx: 0.86, sy: 0.99 },
  { id: '11:14', label: '11:14', px: '3300×4200 px', spec: 'JFIF 300 DPI', sx: 0.85, sy: 0.96 },
  { id: 'A2', label: 'ISO A2', px: '4961×7016 px', spec: 'pHYs 11811 px/m', sx: 0.76, sy: 1.0 },
] as const;

function PrintPackVisual({ compact }: { compact: boolean }) {
  const [ratioIdx, setRatioIdx] = useState(0);
  const current = PRINT_RATIOS[ratioIdx];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setRatioIdx((prev) => (prev + 1) % PRINT_RATIOS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? 10 : 12 }}>
      {/* Ratio Selector Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {PRINT_RATIOS.map((r, i) => {
          const active = i === ratioIdx;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setRatioIdx(i)}
              style={{
                fontFamily: MONO,
                fontSize: 10,
                letterSpacing: '0.06em',
                padding: '4px 8px',
                borderRadius: 3,
                border: `1px solid ${active ? '#FF4D00' : '#232732'}`,
                background: active ? 'rgba(255, 77, 0, 0.14)' : '#0D0F14',
                color: active ? '#F4F5F7' : '#8E95A5',
                cursor: 'pointer',
                transition: 'border-color 0.18s ease, background 0.18s ease, color 0.18s ease',
              }}
            >
              {r.label}
            </button>
          );
        })}
      </div>

      {/* Architectural Gallery Frame */}
      <div
        style={{
          height: compact ? 132 : 168,
          borderRadius: 6,
          background: '#0D0F14',
          border: '1px solid #232732',
          display: 'grid',
          placeItems: 'center',
          padding: 14,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: compact ? 118 : 146,
            height: compact ? 106 : 136,
            borderRadius: 2,
            border: '3px solid #F4F5F7',
            background: '#161922',
            boxShadow: 'inset 0 0 0 8px #0E1015, inset 0 0 0 9px #2A303E',
            display: 'grid',
            placeItems: 'center',
            transform: `scale(${current.sx}, ${current.sy})`,
            transition: 'transform 0.55s cubic-bezier(0.77, 0, 0.175, 1)',
            willChange: 'transform',
          }}
        >
          {/* Minimalist Architectural Print Artwork */}
          <svg
            viewBox="0 0 100 120"
            style={{ width: '68%', height: '68%', display: 'block' }}
            aria-hidden="true"
          >
            <rect x="8" y="8" width="84" height="104" fill="#0B0D12" />
            <circle cx="50" cy="48" r="22" fill="#FF4D00" opacity="0.88" />
            <rect x="18" y="64" width="64" height="36" fill="#1C212C" />
            <line x1="8" y1="64" x2="92" y2="64" stroke="#F4F5F7" strokeWidth="1" opacity="0.5" />
            <line x1="50" y1="16" x2="50" y2="104" stroke="#F4F5F7" strokeWidth="0.6" opacity="0.24" />
          </svg>
        </div>

        {/* Live Dimensions Overlay */}
        <div
          style={{
            position: 'absolute',
            left: 10,
            bottom: 8,
            fontFamily: MONO,
            fontSize: 9.5,
            color: '#F4F5F7',
            fontVariantNumeric: 'tabular-nums',
            background: 'rgba(9, 10, 13, 0.86)',
            padding: '2px 6px',
            borderRadius: 3,
            border: '1px solid #232732',
          }}
        >
          {current.px}
        </div>
        <div
          style={{
            position: 'absolute',
            right: 10,
            bottom: 8,
            fontFamily: MONO,
            fontSize: 9.5,
            color: '#10B981',
            fontVariantNumeric: 'tabular-nums',
            background: 'rgba(9, 10, 13, 0.86)',
            padding: '2px 6px',
            borderRadius: 3,
            border: '1px solid #232732',
          }}
        >
          {current.spec}
        </div>
      </div>

      {/* Auto-Split <20 MB ZIP Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 8,
          fontFamily: MONO,
          fontSize: 10,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <div style={miniCellStyle}>
          <span style={miniLabelStyle}>ZIP PART 1 (≤20 MB)</span>
          <span style={{ color: '#F4F5F7' }}>14.2 MB · 3 FILES</span>
        </div>
        <div style={miniCellStyle}>
          <span style={miniLabelStyle}>ZIP PART 2 (≤20 MB)</span>
          <span style={{ color: '#F4F5F7' }}>11.8 MB · 2 FILES</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  06. BidFast — Good/Better/Best Quotes & Margin Guard                      */
/* -------------------------------------------------------------------------- */
const BID_TIERS = [
  { id: 'good', label: 'GOOD', price: '$1,240', margin: 31.2, rate: '$96/HR', note: 'Standard patch & coat' },
  { id: 'better', label: 'BETTER ★', price: '$1,680', margin: 38.4, rate: '$118/HR', note: 'Prep + 2 premium coats' },
  { id: 'best', label: 'BEST', price: '$2,190', margin: 44.6, rate: '$142/HR', note: 'Turnkey + 2-yr warranty' },
] as const;

function BidFastVisual({ compact }: { compact: boolean }) {
  const [selected, setSelected] = useState(1);
  const activeTier = BID_TIERS[selected];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? 10 : 14 }}>
      {/* 3-Tier Good / Better / Best Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 8,
        }}
      >
        {BID_TIERS.map((tier, idx) => {
          const isActive = idx === selected;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setSelected(idx)}
              style={{
                textAlign: 'left',
                borderRadius: 5,
                padding: compact ? '9px 8px' : '12px 10px',
                background: isActive ? '#161922' : '#0D0F14',
                border: `1px solid ${isActive ? '#FF4D00' : '#232732'}`,
                boxShadow: isActive ? 'inset 0 2px 0 #FF4D00' : 'none',
                display: 'grid',
                gap: 6,
                cursor: 'pointer',
                transition: 'border-color 0.18s ease, background 0.18s ease',
              }}
            >
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 9,
                  letterSpacing: '0.07em',
                  color: isActive ? '#FF4D00' : '#8E95A5',
                }}
              >
                {tier.label}
              </span>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: compact ? 14 : 16,
                  fontWeight: 500,
                  color: '#F4F5F7',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {tier.price}
              </span>
              <span style={{ fontSize: 10, color: '#8E95A5', lineHeight: 1.35 }}>{tier.note}</span>
            </button>
          );
        })}
      </div>

      {/* Margin Guard Gauge */}
      <div
        style={{
          borderRadius: 6,
          background: '#0D0F14',
          border: '1px solid #232732',
          padding: compact ? '10px 12px' : '13px 14px',
          display: 'grid',
          gap: 10,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            flexWrap: 'wrap',
            gap: 6,
            fontFamily: MONO,
            fontSize: 10.5,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          <span style={{ color: '#F4F5F7' }}>
            {activeTier.margin.toFixed(1)}% GROSS MARGIN
          </span>
          <span style={{ color: '#10B981' }}>{activeTier.rate}</span>
        </div>

        {/* Gauge track with 20% floor tick */}
        <div style={{ position: 'relative', height: 10, borderRadius: 2, background: '#1A1E28' }}>
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 2,
              background: '#FF4D00',
              transform: `scaleX(${Math.min(1, activeTier.margin / 60)})`,
              transformOrigin: 'left center',
              transition: 'transform 0.36s cubic-bezier(0.23, 1, 0.32, 1)',
            }}
          />
          {/* 20% Floor Indicator (20 / 60 = 33.3%) */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '33.33%',
              top: -4,
              bottom: -4,
              width: 1.5,
              background: '#F4F5F7',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: MONO,
            fontSize: 9.5,
            color: '#8E95A5',
            letterSpacing: '0.05em',
          }}
        >
          <span>20% FLOOR GUARD</span>
          <span>INTEGER-CENT MATH</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Shared Micro Styles                                                       */
/* -------------------------------------------------------------------------- */
const miniCellStyle: React.CSSProperties = {
  display: 'grid',
  gap: 3,
  padding: '7px 9px',
  borderRadius: 4,
  background: '#0D0F14',
  border: '1px solid #232732',
};

const miniLabelStyle: React.CSSProperties = {
  fontSize: 8.5,
  letterSpacing: '0.08em',
  color: '#5C6373',
};

function pinStyle(active: boolean): React.CSSProperties {
  return {
    display: 'inline-grid',
    placeItems: 'center',
    width: 20,
    height: 20,
    borderRadius: '50%',
    fontFamily: MONO,
    fontSize: 9.5,
    fontVariantNumeric: 'tabular-nums',
    color: active ? '#090A0D' : '#F4F5F7',
    background: active ? '#FF4D00' : '#1A1E28',
    border: `1px solid ${active ? '#FF4D00' : '#2E3444'}`,
    flexShrink: 0,
  };
}

/* -------------------------------------------------------------------------- */
/*  03. LayerLab by Nullmark — Dual-Nozzle X2D Hardware Print Specimen        */
/* -------------------------------------------------------------------------- */
function LayerLabVisual({ compact }: { compact: boolean }) {
  const swatches = [
    { label: 'PLA+ BLACK', hex: '#1A1C21' },
    { label: 'PLA+ WHITE', hex: '#ECEAE4' },
    { label: 'PLA+ BLUE', hex: '#1D4ED8' },
    { label: 'PETG GRAY', hex: '#9CA3AF' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? 10 : 14 }}>
      <div
        style={{
          borderRadius: 6,
          background: '#0D0F14',
          border: '1px solid #232732',
          padding: compact ? '12px' : '16px 18px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: 10,
            marginBottom: 12,
            borderBottom: '1px solid #1C202A',
            fontFamily: MONO,
            fontSize: 10,
            letterSpacing: '0.06em',
            color: '#8E95A5',
          }}
        >
          <span>BAMBU X2D · DUAL-NOZZLE AMS</span>
          <span
            style={{
              color: '#FF4D00',
              border: '1px solid rgba(255, 77, 0, 0.35)',
              background: 'rgba(255, 77, 0, 0.08)',
              padding: '2px 6px',
              borderRadius: 3,
            }}
          >
            BENGALURU LAB
          </span>
        </div>

        <div
          style={{
            borderRadius: 4,
            background: '#141821',
            border: '1px solid #232732',
            padding: '14px 12px',
            textAlign: 'center',
            marginBottom: 12,
          }}
        >
          <div style={{ fontFamily: MONO, fontSize: 9.5, color: '#5C6373', marginBottom: 6 }}>
            LL-07 GLOWPLATE · FLUSH 5V USB MARQUEE
          </div>
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: compact ? 18 : 22,
              letterSpacing: '0.1em',
              color: '#FFF7E6',
            }}
          >
            NULLMARK
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6 }}>
          {swatches.map((s) => (
            <div
              key={s.label}
              style={{
                border: '1px solid #232732',
                borderRadius: 4,
                padding: '6px',
                background: '#12141A',
                fontFamily: MONO,
                fontSize: 8.5,
                color: '#8E95A5',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: s.hex,
                  border: '1px solid #3A4050',
                  flexShrink: 0,
                }}
              />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main Export                                                               */
/* -------------------------------------------------------------------------- */
export function ProductStageVisual({ product, compact = false }: ProductStageVisualProps) {
  let content: React.ReactNode;
  switch (product.id) {
    case 'vaultpdf':
      content = <VaultPdfVisual compact={compact} />;
      break;
    case 'shopshield':
      content = <ShopShieldVisual compact={compact} />;
      break;
    case 'layerlab':
      content = <LayerLabVisual compact={compact} />;
      break;
    case 'cursorflow':
      content = <CursorFlowVisual compact={compact} />;
      break;
    case 'localsop':
      content = <LocalSopVisual compact={compact} />;
      break;
    case 'printpack':
      content = <PrintPackVisual compact={compact} />;
      break;
    case 'bidfast':
      content = <BidFastVisual compact={compact} />;
      break;
  }

  return (
    <div
      className={`nm-stage-shell${compact ? ' is-compact' : ''}`}
      data-product-stage={product.id}
    >
      {/* Instrument Header Bar */}
      <div className="nm-stage-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
          <span
            aria-hidden="true"
            style={{
              width: 6,
              height: 6,
              borderRadius: 1,
              background: 'var(--nm-accent)',
              flexShrink: 0,
            }}
          />
          <span style={{ color: 'var(--nm-slate)' }}>{product.index} / 07</span>
          <span
            style={{
              color: 'var(--nm-ink)',
              fontWeight: 500,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {product.name}
          </span>
        </div>
        <span style={{ fontSize: 10, whiteSpace: 'nowrap' }}>{product.status}</span>
      </div>

      {/* Hardware-Specimen Body */}
      <div className="nm-stage-body">{content}</div>

      {/* Telemetry Metric Footer */}
      <div className="nm-stage-metric">
        <span>{product.metricLabel}</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <strong>{product.metricValue}</strong>
          <span style={{ color: 'var(--nm-accent)' }}>{product.priceBadge}</span>
        </span>
      </div>
    </div>
  );
}
