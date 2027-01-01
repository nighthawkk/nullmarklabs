import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, FileSearch } from 'lucide-react';
import { DIGITAL_PRODUCTS, type DigitalProduct } from '../data/products';
import { MOTION, prefersReducedMotion } from '../lib/motion';
import { ProductDrawer } from '../components/ProductDrawer';
import { ProductStageVisual } from '../components/ProductStageVisual';

gsap.registerPlugin(ScrollTrigger);

interface LenisScrollLike {
  scrollTo?: (target: HTMLElement | string | number, options?: { offset?: number; duration?: number }) => void;
}

function getLenis(): LenisScrollLike | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { __nmLenis?: LenisScrollLike }).__nmLenis;
}

export function ProductsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const indexBarRef = useRef<HTMLDivElement>(null);
  const jumpRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const isFirstStageRenderRef = useRef(true);

  const [activeId, setActiveId] = useState<DigitalProduct['id']>(DIGITAL_PRODUCTS[0].id);
  const [drawerProduct, setDrawerProduct] = useState<DigitalProduct | null>(null);
  const [indicator, setIndicator] = useState({ x: 0, width: 0, ready: false });

  const activeIndex = Math.max(
    0,
    DIGITAL_PRODUCTS.findIndex((p) => p.id === activeId),
  );
  const activeProduct = DIGITAL_PRODUCTS[activeIndex] ?? DIGITAL_PRODUCTS[0];

  // Update sliding orange hairline indicator beneath active quick-jump button
  const measureIndicator = useCallback(() => {
    const btn = jumpRefs.current[activeIndex];
    const bar = indexBarRef.current;
    if (!btn || !bar) return;
    setIndicator({
      x: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: true,
    });
  }, [activeIndex]);

  useLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator]);

  useEffect(() => {
    const bar = indexBarRef.current;
    if (!bar) return;
    const onResize = () => measureIndicator();
    window.addEventListener('resize', onResize, { passive: true });
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onResize);
      ro.observe(bar);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  }, [measureIndicator]);

  // Desktop (>= 1024px) ScrollTrigger sync to sticky stage
  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia(root);

    mm.add(
      {
        isDesktop: '(min-width: 1024px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.isDesktop);
        if (!isDesktop) return;

        const dossiers = Array.from(
          root.querySelectorAll<HTMLElement>('[data-product-dossier]'),
        );

        dossiers.forEach((node) => {
          const id = node.dataset.productDossier as DigitalProduct['id'] | undefined;
          if (!id) return;

          ScrollTrigger.create({
            trigger: node,
            start: 'top center',
            end: 'bottom center',
            invalidateOnRefresh: true,
            onToggle: (self) => {
              if (self.isActive) {
                setActiveId(id);
              }
            },
          });
        });
      },
    );

    return () => mm.revert();
  }, []);

  // Crossfade + subtle vertical settle on sticky stage when active product switches
  useLayoutEffect(() => {
    if (isFirstStageRenderRef.current) {
      isFirstStageRenderRef.current = false;
      return;
    }
    const el = stageWrapRef.current;
    if (!el || prefersReducedMotion()) return;

    const tween = gsap.fromTo(
      el,
      { autoAlpha: 0.45, y: 10 },
      {
        autoAlpha: 1,
        y: 0,
        duration: MOTION.duration.chapterIn,
        ease: MOTION.ease.gsapUi,
        overwrite: 'auto',
      },
    );

    return () => {
      tween.kill();
    };
  }, [activeId]);

  const handleJump = (product: DigitalProduct, idx: number) => {
    setActiveId(product.id);
    const target = document.getElementById(`product-${product.id}`);
    if (!target) return;

    const lenis = getLenis();
    if (lenis?.scrollTo) {
      lenis.scrollTo(target, { offset: MOTION.scroll.anchorOffset - 16, duration: 0.85 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }

    const btn = jumpRefs.current[idx];
    btn?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  return (
    <section ref={sectionRef} id="products" className="nm-products" aria-labelledby="nm-products-heading">
      <div className="nm-products-inner">
        {/* Section Header */}
        <div className="nm-section-head">
          <span className="nm-section-eyebrow">01 — Commercial Products &amp; Print Lab</span>
          <h2 id="nm-products-heading" className="nm-section-title">
            Local-first software &amp; physical desk objects.{' '}
            <span className="nm-serif-accent nm-heading-serif">Zero subscriptions.</span>
          </h2>
          <p className="nm-section-lead">
            Six local-first commercial software tools with one-time licensing, plus LayerLab by
            Nullmark — our Bengaluru custom 3D-printing line for original desk hardware and
            global STL files.
          </p>
        </div>

        {/* Quick-Jump Index Bar with Sliding Precision-Orange Indicator */}
        <nav
          ref={indexBarRef}
          className="nm-products-index"
          aria-label="Jump to commercial product"
        >
          {DIGITAL_PRODUCTS.map((p, idx) => {
            const isActive = p.id === activeId;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  jumpRefs.current[idx] = el;
                }}
                type="button"
                className={`nm-products-jump${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => handleJump(p, idx)}
                data-cursor="JUMP"
              >
                <span className="nm-products-jump-idx">{p.index}</span>
                <span>{p.name}</span>
              </button>
            );
          })}

          {/* Sliding Hairline Indicator (compositor transform only) */}
          <span
            aria-hidden="true"
            className="nm-products-jump-indicator"
            style={{
              transform: `translate3d(${indicator.x}px, 0, 0) scaleX(${indicator.width})`,
              opacity: indicator.ready ? 1 : 0,
              transition: prefersReducedMotion()
                ? 'none'
                : `transform 0.28s ${MOTION.ease.uiOut}, opacity 0.2s ${MOTION.ease.uiOut}`,
            }}
          />
        </nav>

        {/* Split-Stage Showcase (Sticky Stage >= 1024px, Inline Visuals < 1024px) */}
        <div className="nm-products-split">
          {/* Left Column: Scrolling Dossiers */}
          <div className="nm-products-list">
            {DIGITAL_PRODUCTS.map((p) => {
              const isActive = p.id === activeId;
              const totalCount = String(DIGITAL_PRODUCTS.length).padStart(2, '0');
              return (
                <article
                  key={p.id}
                  id={`product-${p.id}`}
                  data-product-dossier={p.id}
                  className={`nm-product-dossier${isActive ? ' is-active' : ''}`}
                >
                  {/* Meta Header */}
                  <div className="nm-product-meta">
                    <span className="nm-dossier-index">{p.index} / {totalCount}</span>
                    <span className="nm-product-status">{p.status}</span>
                    <span className="nm-product-category">{p.category}</span>
                  </div>

                  {/* Product Title & Tagline */}
                  <div className="nm-product-heading-group">
                    <h3>{p.name}</h3>
                    <p className="nm-product-tagline">{p.tagline}</p>
                    <p className="nm-product-summary">{p.summary}</p>
                  </div>

                  {/* Mobile / Tablet Inline Visual */}
                  <div className="nm-product-mobile-visual">
                    <ProductStageVisual product={p} compact />
                  </div>

                  {/* Top 3 Concise Highlights */}
                  <ul className="nm-product-highlights">
                    {p.highlights.slice(0, 3).map((item) => (
                      <li key={item}>
                        <Check
                          size={14}
                          strokeWidth={2.2}
                          aria-hidden="true"
                          className="nm-product-check"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Audience & Price Line */}
                  <div className="nm-product-pricing">
                    <span className="nm-product-price-badge">
                      {p.priceBadge} · {p.priceCadence ?? 'one-time'}
                    </span>
                    <span className="nm-product-audience">{p.audience}</span>
                  </div>

                  {/* Actions */}
                  <div className="nm-product-actions">
                    <a
                      href={p.liveUrl}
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
                    <button
                      type="button"
                      className="nm-btn nm-btn-secondary"
                      onClick={() => setDrawerProduct(p)}
                      data-cursor="INSPECT"
                    >
                      <span className="nm-btn-inner">
                        <FileSearch size={14} aria-hidden="true" />
                        <span>Inspect Specs</span>
                      </span>
                    </button>
                  </div>

                  {/* Per-Product Legal Links (VaultPDF, ShopShield) */}
                  {p.legal && (
                    <div className="nm-product-legal">
                      {(
                        [
                          ['Terms', p.legal.terms],
                          ['Privacy', p.legal.privacy],
                          ['Refund', p.legal.refund],
                          ['Support', p.legal.contact],
                        ] as const
                      ).map(([label, href]) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="OPEN ↗"
                        >
                          {label}
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky Hardware-Specimen Stage (Desktop >= 1024px) */}
          <div className="nm-products-stage-col" aria-live="polite">
            <div className="nm-products-stage">
              {/* Stage Progress Hairline */}
              <div className="nm-products-stage-head">
                <span className="nm-products-stage-label">
                  <span className="nm-specimen-dot" aria-hidden="true" />
                  <span>LIVE SPECIMEN · {activeProduct.name.toUpperCase()}</span>
                </span>
                <span className="nm-products-stage-count">
                  {activeProduct.index} / {String(DIGITAL_PRODUCTS.length).padStart(2, '0')}
                </span>
              </div>
              <div className="nm-products-stage-track">
                <div
                  className="nm-products-stage-fill"
                  style={{
                    transform: `scaleX(${(activeIndex + 1) / DIGITAL_PRODUCTS.length})`,
                    transition: prefersReducedMotion()
                      ? 'none'
                      : `transform 0.36s ${MOTION.ease.uiOut}`,
                  }}
                />
              </div>

              {/* Crossfading Stage Visual */}
              <div ref={stageWrapRef}>
                <ProductStageVisual key={activeProduct.id} product={activeProduct} />
              </div>

              {/* Quick Footnote & Inspect Action */}
              <div className="nm-products-stage-foot">
                <span className="nm-products-stage-note">{activeProduct.accentDetail}</span>
                <button
                  type="button"
                  onClick={() => setDrawerProduct(activeProduct)}
                  className="nm-btn nm-btn-ghost nm-btn-sm nm-btn-mono"
                  data-cursor="INSPECT"
                >
                  <span className="nm-btn-inner">
                    <span>Specs</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Dossier Slide-Over Drawer */}
      <ProductDrawer product={drawerProduct} onClose={() => setDrawerProduct(null)} />
    </section>
  );
}
