import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, KeyRound, Mail, RotateCcw, ShieldCheck } from 'lucide-react';
import { DIGITAL_PRODUCTS } from '../data/products';
import { STUDIO } from '../data/studio';
import { MOTION, prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

interface BillingTrustSectionProps {
  onNavigate: (path: string) => void;
}

const LEGAL_SHORTCUTS = [
  { label: 'Terms of Service', path: '/terms' },
  { label: 'Privacy Policy', path: '/privacy' },
  { label: 'Refund Policy', path: '/refund' },
  { label: 'Contact & Support', path: '/contact' },
] as const;

export function BillingTrustSection({ onNavigate }: BillingTrustSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const productsWithLegal = DIGITAL_PRODUCTS.filter((p) => Boolean(p.legal));

  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-trust-reveal]',
        { y: 20, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: MOTION.duration.reveal,
          ease: MOTION.ease.gsapReveal,
          stagger: 0.06,
          scrollTrigger: {
            trigger: el,
            start: MOTION.scroll.revealStart,
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleInternalClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string,
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="nm-trust"
      aria-labelledby="trust-heading"
    >
      <div className="nm-trust-inner">
        <div className="nm-trust-card" data-trust-reveal>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div className="nm-section-head">
              <span className="nm-section-eyebrow">05 / Licensing &amp; Trust</span>
              <h2 id="trust-heading" className="nm-section-title">
                Straightforward one-time licensing.
              </h2>
            </div>
            <p className="nm-section-lead" style={{ maxWidth: '46ch', fontSize: '0.98rem' }}>
              Software tools from {STUDIO.name} are sold one-time via Paddle Billing without
              subscriptions. Physical 3D-printed objects from LayerLab by Nullmark are billed
              separately in INR under Hacked In 60 (GST registered, UPI/Razorpay), with global
              STL downloads handled via Gumroad.
            </p>
          </div>

          <div className="nm-trust-grid">
            <div className="nm-trust-item">
              <ShieldCheck size={16} aria-hidden="true" style={{ color: 'var(--nm-accent)' }} />
              <span
                className="nm-mono"
                style={{ fontSize: '10px', letterSpacing: '0.1em', color: 'var(--nm-muted)' }}
              >
                SOFTWARE MERCHANT OF RECORD
              </span>
              <h3>{STUDIO.merchantOfRecord}</h3>
              <p>
                One-time software licenses, global sales tax and VAT compliance, invoicing, and
                receipts processed securely by Paddle (digital software tools only).
              </p>
            </div>

            <div className="nm-trust-item">
              <RotateCcw size={16} aria-hidden="true" style={{ color: 'var(--nm-accent)' }} />
              <span
                className="nm-mono"
                style={{ fontSize: '10px', letterSpacing: '0.1em', color: 'var(--nm-muted)' }}
              >
                REFUND WINDOW
              </span>
              <h3>30-day guarantee</h3>
              <p>
                If a tool does not fit your workflow, email us within 30 days of purchase for a
                full refund with no runaround.
              </p>
            </div>

            <div className="nm-trust-item">
              <KeyRound size={16} aria-hidden="true" style={{ color: 'var(--nm-accent)' }} />
              <span
                className="nm-mono"
                style={{ fontSize: '10px', letterSpacing: '0.1em', color: 'var(--nm-muted)' }}
              >
                LICENSE DELIVERY
              </span>
              <h3 className="nm-mono" style={{ fontSize: '0.88rem', wordBreak: 'break-all' }}>
                {STUDIO.licenseEmail}
              </h3>
              <p>
                Automated ECDSA P-256 signed license keys issued immediately after checkout for
                offline-capable workstation activation.
              </p>
            </div>

            <div className="nm-trust-item">
              <Mail size={16} aria-hidden="true" style={{ color: 'var(--nm-accent)' }} />
              <span
                className="nm-mono"
                style={{ fontSize: '10px', letterSpacing: '0.1em', color: 'var(--nm-muted)' }}
              >
                FOUNDER SUPPORT
              </span>
              <h3 className="nm-mono" style={{ fontSize: '0.88rem', wordBreak: 'break-all' }}>
                <a
                  href={`mailto:${STUDIO.supportEmail}`}
                  data-cursor="OPEN ↗"
                  style={{ color: 'var(--nm-ink)' }}
                >
                  {STUDIO.supportEmail}
                </a>
              </h3>
              <p>
                Direct engineering support from {STUDIO.founder}. Typical response time within{' '}
                {STUDIO.responseSla}.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              paddingTop: '20px',
              borderTop: '1px solid var(--nm-border)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span
                className="nm-mono"
                style={{ fontSize: '10px', letterSpacing: '0.1em', color: 'var(--nm-muted)' }}
              >
                STUDIO POLICIES
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {LEGAL_SHORTCUTS.map((link) => (
                  <a
                    key={link.path}
                    href={link.path}
                    onClick={(event) => handleInternalClick(event, link.path)}
                    className="nm-btn nm-btn-secondary nm-btn-sm nm-btn-mono"
                    data-cursor="INSPECT"
                  >
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {productsWithLegal.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <span
                  className="nm-mono"
                  style={{ fontSize: '10px', letterSpacing: '0.1em', color: 'var(--nm-muted)' }}
                >
                  PRODUCT-SPECIFIC POLICIES
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {productsWithLegal.map((product) => (
                    <a
                      key={product.id}
                      href={product.legal!.terms}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nm-btn nm-btn-ghost nm-btn-sm nm-btn-mono"
                      data-cursor="OPEN ↗"
                    >
                      <span>{product.name} Legal</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <p
            style={{
              fontSize: '0.84rem',
              lineHeight: 1.55,
              color: 'var(--nm-muted)',
              maxWidth: '72ch',
              paddingTop: '14px',
              borderTop: '1px solid var(--nm-border)',
            }}
          >
            {STUDIO.independenceNote}
          </p>
        </div>
      </div>
    </section>
  );
}
