import { useCallback, useEffect, useState } from 'react';
import { AmbientCanvas } from './components/AmbientCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { TelemetryTicker } from './components/TelemetryTicker';
import { TICKER_ITEMS } from './data/studio';
import { useLenisGsap } from './hooks/useLenisGsap';
import { LegalPage, type LegalRoute } from './pages/LegalPage';
import { BillingTrustSection } from './sections/BillingTrustSection';
import { EcosystemSection } from './sections/EcosystemSection';
import { FooterSection } from './sections/FooterSection';
import { HeroSection } from './sections/HeroSection';
import { ManifestoSection } from './sections/ManifestoSection';
import { OpenSourceArchive } from './sections/OpenSourceArchive';
import { ProductsShowcase } from './sections/ProductsShowcase';

const LEGAL_ROUTES = new Set<LegalRoute>(['/privacy', '/terms', '/refund', '/contact']);

const LEGAL_TITLES: Record<LegalRoute, string> = {
  '/privacy': 'Privacy Policy — Nullmark Labs',
  '/terms': 'Terms of Service — Nullmark Labs',
  '/refund': 'Refund Policy — Nullmark Labs',
  '/contact': 'Contact & Support — Nullmark Labs',
};

const HOME_TITLE = 'Nullmark Labs — Local-First Software & Security Research Studio';

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0] || '/';
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean;
}

function getLegalRoute(pathname: string): LegalRoute | null {
  const norm = normalizePath(pathname);
  return LEGAL_ROUTES.has(norm as LegalRoute) ? (norm as LegalRoute) : null;
}

export function App() {
  const [pathname, setPathname] = useState<string>(() => normalizePath(window.location.pathname));
  const [preloaderDone, setPreloaderDone] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem('nm_visited') === '1';
    } catch {
      return false;
    }
  });
  const [activeSection, setActiveSection] = useState<string>('hero');

  const legalRoute = getLegalRoute(pathname);
  const isHome = legalRoute === null;

  const { scrollProgress, velocityRef, scrollTo } = useLenisGsap(
    isHome && preloaderDone,
    setActiveSection,
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = legalRoute ? LEGAL_TITLES[legalRoute] : HOME_TITLE;
  }, [legalRoute]);

  const handleNavigate = useCallback(
    (target: string) => {
      if (target.startsWith('mailto:') || target.startsWith('http://') || target.startsWith('https://')) {
        window.location.href = target;
        return;
      }

      const [rawPath, rawHash] = target.split('#');
      const nextPath = normalizePath(rawPath || '/');
      const nextHash = rawHash ? `#${rawHash}` : '';

      // Legal subpage navigation
      if (LEGAL_ROUTES.has(nextPath as LegalRoute)) {
        if (nextPath !== pathname) {
          window.history.pushState({}, '', nextPath);
          setPathname(nextPath);
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      // Home or home section anchor navigation
      if (!isHome) {
        window.history.pushState({}, '', nextHash ? `/${nextHash}` : '/');
        setPathname('/');
        if (nextHash) {
          window.setTimeout(() => {
            const el = document.querySelector(nextHash);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 120);
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      if (nextHash) {
        scrollTo(nextHash);
        window.history.replaceState({}, '', `/${nextHash}`);
        return;
      }

      scrollTo(0);
    },
    [isHome, pathname, scrollTo],
  );

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    if (window.location.hash) {
      window.setTimeout(() => {
        scrollTo(window.location.hash);
      }, 60);
    }
  }, [scrollTo]);

  return (
    <div className="nm-app">
      <a className="nm-skip-link" href="#main-content">
        Skip to content
      </a>

      <AmbientCanvas scrollProgress={scrollProgress} />
      <CustomCursor />

      {!preloaderDone && isHome ? (
        <Preloader onComplete={handlePreloaderComplete} />
      ) : null}

      <Navbar
        activeSection={legalRoute ? (legalRoute === '/contact' ? 'contact' : '') : activeSection}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
      />

      <main id="main-content">
        {legalRoute ? (
          <LegalPage route={legalRoute} onNavigate={handleNavigate} />
        ) : (
          <>
            <HeroSection
              ready={preloaderDone}
              onExploreProducts={() => handleNavigate('/#products')}
              onExploreOss={() => handleNavigate('/#open-source')}
            />
            <TelemetryTicker items={TICKER_ITEMS} velocityRef={velocityRef} />
            <ManifestoSection />
            <ProductsShowcase />
            <OpenSourceArchive />
            <EcosystemSection />
            <BillingTrustSection onNavigate={handleNavigate} />
          </>
        )}
      </main>

      <FooterSection onNavigate={handleNavigate} />
    </div>
  );
}
