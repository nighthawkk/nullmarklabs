import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { DIGITAL_PRODUCTS } from '../data/products';
import { SOCIAL_LINKS, STUDIO } from '../data/studio';
import { prefersReducedMotion } from '../lib/motion';
import { NullmarkWordmark } from '../components/NullmarkMark';

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  onNavigate: (path: string) => void;
}

const STUDIO_NAV = [
  { label: 'Commercial Products', path: '/#products' },
  { label: 'Open Source Archive', path: '/#open-source' },
  { label: 'Lab & Principles', path: '/#lab' },
  { label: 'Privacy Policy', path: '/privacy' },
  { label: 'Terms of Service', path: '/terms' },
  { label: 'Refund Policy', path: '/refund' },
  { label: 'Contact & Support', path: '/contact' },
] as const;

export function FooterSection({ onNavigate }: FooterSectionProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const footer = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!footer || !wordmark || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmark,
        { yPercent: -12 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: footer,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.85,
          },
        },
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleLinkClick = (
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
    <footer ref={footerRef} className="nm-footer">
      <div className="nm-footer-inner">
        <div className="nm-footer-cols">
          {/* Brand summary column matching 1.4fr first track in sections.css */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: 0 }}>
            <span
              className="nm-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: 'var(--nm-ink)',
              }}
            >
              <NullmarkWordmark size={18} showLabs />
            </span>
            <p
              style={{
                fontSize: '0.9rem',
                lineHeight: 1.6,
                color: 'var(--nm-slate)',
                maxWidth: '34ch',
              }}
            >
              Independent software studio and security research lab shipping local-first
              utilities, one-time licenses, and open-source Android internals tooling.
            </p>
            <a
              href={`mailto:${STUDIO.supportEmail}`}
              className="nm-mono"
              data-cursor="OPEN ↗"
              style={{ fontSize: '12px', color: 'var(--nm-ink)', marginTop: '4px' }}
            >
              {STUDIO.supportEmail}
            </a>
          </div>

          <div>
            <h3>Products</h3>
            <ul>
              {DIGITAL_PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN ↗"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <span>{product.name}</span>
                    <ArrowUpRight
                      size={12}
                      aria-hidden="true"
                      style={{ color: 'var(--nm-muted)' }}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Studio &amp; Legal</h3>
            <ul>
              {STUDIO_NAV.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(event) => handleLinkClick(event, item.path)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Social</h3>
            <ul>
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN ↗"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      size={12}
                      aria-hidden="true"
                      style={{ color: 'var(--nm-muted)' }}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ overflow: 'hidden' }} aria-hidden="true">
          <div ref={wordmarkRef} className="nm-footer-wordmark">
            {STUDIO.brandMark}
            <span className="nm-footer-period" />
          </div>
        </div>

        <div className="nm-footer-bottom">
          <span>
            © 2026 {STUDIO.name} · {STUDIO.founder} ({STUDIO.handle}). All rights reserved.
          </span>
          <div style={{ display: 'inline-flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
            <a href={`mailto:${STUDIO.supportEmail}`} data-cursor="OPEN ↗">
              {STUDIO.supportEmail}
            </a>
            <span aria-hidden="true">·</span>
            <span>{STUDIO.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
