import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useMagnetic } from '../hooks/useMagnetic';
import { NullmarkWordmark } from './NullmarkMark';

const NAV_ITEMS = [
  { id: 'products', index: '01', label: 'Products', href: '/#products' },
  { id: 'open-source', index: '02', label: 'Open Source', href: '/#open-source' },
  { id: 'lab', index: '03', label: 'Lab', href: '/#lab' },
  { id: 'contact', index: '04', label: 'Contact', href: '/#contact' },
] as const;

export function Navbar({
  activeSection,
  scrollProgress,
  onNavigate,
}: {
  activeSection: string;
  scrollProgress: number;
  onNavigate: (href: string) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const ctaRef = useMagnetic<HTMLButtonElement>(0.2);
  const isScrolled = scrollProgress > 0.015;
  const clampedProgress = Math.min(1, Math.max(0, scrollProgress));

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      if (window.__nmLenis) {
        window.__nmLenis.start();
      }
      return;
    }

    document.body.style.overflow = 'hidden';
    if (window.__nmLenis) {
      window.__nmLenis.stop();
    }

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      if (window.__nmLenis) {
        window.__nmLenis.start();
      }
    };
  }, [menuOpen]);

  const handleLink = (href: string) => {
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header className={`nm-nav${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="nm-nav-inner">
          <a
            href="/"
            className="nm-nav-brand"
            aria-label="Nullmark Labs home"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/');
            }}
          >
            <NullmarkWordmark size={22} />
          </a>

          <nav className="nm-nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`nm-nav-link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(item.href);
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="nm-nav-actions">
            <button
              ref={ctaRef}
              type="button"
              className="nm-btn nm-btn-primary nm-btn-sm nm-nav-cta"
              data-cursor="EXPLORE"
              onClick={() => handleLink('/#products')}
            >
              <span className="nm-btn-inner">Products</span>
            </button>

            <button
              ref={toggleBtnRef}
              type="button"
              className="nm-nav-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="nm-mobile-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
            </button>
          </div>
        </div>

        <div
          className="nm-nav-progress"
          aria-hidden="true"
          style={{ transform: `scaleX(${clampedProgress})` }}
        />
      </header>

      <div
        className={`nm-mobile-backdrop${menuOpen ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={() => {
          setMenuOpen(false);
          toggleBtnRef.current?.focus();
        }}
      />

      <aside
        id="nm-mobile-drawer"
        className={`nm-mobile-drawer${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        data-lenis-prevent
      >
        <div>
          <div className="nm-mobile-header">
            <span className="nm-nav-brand">
              <NullmarkWordmark size={22} />
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              className="nm-nav-toggle"
              aria-label="Close navigation menu"
              onClick={() => {
                setMenuOpen(false);
                toggleBtnRef.current?.focus();
              }}
            >
              <X size={18} strokeWidth={1.75} />
            </button>
          </div>

          <nav className="nm-mobile-list" aria-label="Mobile navigation links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nm-mobile-link${isActive ? ' is-active' : ''}`}
                  onClick={() => handleLink(item.href)}
                >
                  <span>{item.label}</span>
                  <span className="nm-mobile-link-idx">{item.index}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="nm-mobile-footer">
          <button
            type="button"
            className="nm-btn nm-btn-primary"
            style={{ width: '100%' }}
            onClick={() => handleLink('/#products')}
          >
            <span className="nm-btn-inner">Explore Products</span>
          </button>
          <p className="nm-mobile-meta">
            Independent software studio &amp; security lab.
            <br />
            support@nullmarklabs.com
          </p>
        </div>
      </aside>
    </>
  );
}
