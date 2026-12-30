import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown, Code2, ExternalLink, ShieldAlert, Star } from 'lucide-react';
import {
  GITHUB_PROJECTS,
  PROJECT_CATEGORIES,
  type GitHubProject,
  type ProjectCategory,
} from '../data/projects';
import { MOTION, isFinePointer, prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

interface FeaturedCardProps {
  project: GitHubProject;
  index: number;
}

function FeaturedProjectCard({ project, index }: FeaturedCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    const sheen = sheenRef.current;
    if (!card || !sheen) return;
    if (!isFinePointer() || prefersReducedMotion()) return;

    const maxDeg = MOTION.tilt.maxDeg;
    const setRotX = gsap.quickTo(card, 'rotationX', {
      duration: MOTION.duration.tiltMove,
      ease: MOTION.ease.gsapTiltReset,
    });
    const setRotY = gsap.quickTo(card, 'rotationY', {
      duration: MOTION.duration.tiltMove,
      ease: MOTION.ease.gsapTiltReset,
    });
    const setSheenX = gsap.quickTo(sheen, 'x', {
      duration: MOTION.duration.tiltMove,
      ease: MOTION.ease.gsapTiltReset,
    });
    const setSheenY = gsap.quickTo(sheen, 'y', {
      duration: MOTION.duration.tiltMove,
      ease: MOTION.ease.gsapTiltReset,
    });

    const handleEnter = () => {
      rectRef.current = card.getBoundingClientRect();
      gsap.to(sheen, {
        opacity: 1,
        duration: 0.22,
        ease: MOTION.ease.gsapTiltReset,
        overwrite: 'auto',
      });
    };

    const handleMove = (event: PointerEvent) => {
      const rect = rectRef.current ?? card.getBoundingClientRect();
      rectRef.current = rect;
      if (rect.width === 0 || rect.height === 0) return;

      const relX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

      setRotY((relX - 0.5) * 2 * maxDeg);
      setRotX((0.5 - relY) * 2 * maxDeg);
      setSheenX(event.clientX - rect.left);
      setSheenY(event.clientY - rect.top);
    };

    const handleLeave = () => {
      rectRef.current = null;
      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        duration: MOTION.duration.tiltReset,
        ease: MOTION.ease.gsapTiltReset,
        overwrite: 'auto',
      });
      gsap.to(sheen, {
        opacity: 0,
        duration: 0.3,
        ease: MOTION.ease.gsapTiltReset,
        overwrite: 'auto',
      });
    };

    const handleResize = () => {
      rectRef.current = null;
    };

    gsap.set(card, { transformPerspective: MOTION.tilt.perspective });
    card.addEventListener('pointerenter', handleEnter);
    card.addEventListener('pointermove', handleMove);
    card.addEventListener('pointerleave', handleLeave);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      card.removeEventListener('pointerenter', handleEnter);
      card.removeEventListener('pointermove', handleMove);
      card.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('resize', handleResize);
      gsap.killTweensOf(card);
      gsap.killTweensOf(sheen);
      gsap.set(card, { clearProps: 'transform' });
    };
  }, []);

  return (
    <article ref={cardRef} className="nm-oss-card" data-oss-card>
      <div ref={sheenRef} className="nm-card-sheen" aria-hidden="true" />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          flex: 1,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <span
              className="nm-mono"
              style={{ fontSize: '11px', color: 'var(--nm-muted)', letterSpacing: '0.06em' }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            {project.cve ? (
              <span className="nm-tag nm-tag-accent">
                <ShieldAlert size={11} aria-hidden="true" />
                {project.cve}
              </span>
            ) : (
              <span className="nm-tag nm-tag-accent">{project.statusLabel ?? 'FLAGSHIP'}</span>
            )}
          </div>

          <div
            className="nm-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '11px',
              color: 'var(--nm-slate)',
              letterSpacing: '0.04em',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <Code2 size={12} aria-hidden="true" />
              {project.language}
            </span>
            <span
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--nm-ink)' }}
              aria-label={`${project.stars} GitHub stars`}
            >
              <Star size={12} aria-hidden="true" />
              {project.stars}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
        </div>

        <div
          style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}
          aria-label="Technologies and topics"
        >
          {project.tags.slice(0, 5).map((tag) => (
            <span key={tag} className="nm-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '8px',
          paddingTop: '16px',
          borderTop: '1px solid var(--nm-border)',
        }}
      >
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="nm-btn nm-btn-secondary nm-btn-sm nm-btn-mono"
          data-cursor="OPEN ↗"
        >
          <span>GitHub</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nm-btn nm-btn-ghost nm-btn-sm nm-btn-mono"
            data-cursor="OPEN ↗"
          >
            <span>Live</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}

interface IndexRowProps {
  project: GitHubProject;
  displayIndex: number;
  expanded: boolean;
  onToggle: (id: string) => void;
}

function ArchiveIndexRow({ project, displayIndex, expanded, onToggle }: IndexRowProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const sweepRef = useRef<HTMLDivElement | null>(null);
  const tickRef = useRef<HTMLSpanElement | null>(null);
  const titleRef = useRef<HTMLSpanElement | null>(null);
  const arrowRef = useRef<HTMLSpanElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);

  useEffect(() => {
    const row = rowRef.current;
    const sweep = sweepRef.current;
    const tick = tickRef.current;
    const title = titleRef.current;
    const arrow = arrowRef.current;
    if (!row || !sweep || !tick || !title || !arrow) return;
    if (!isFinePointer() || prefersReducedMotion()) return;

    const getFromTop = (event: PointerEvent) => {
      const rect = rectRef.current ?? row.getBoundingClientRect();
      rectRef.current = rect;
      return event.clientY - rect.top < rect.height / 2;
    };

    const handleEnter = (event: PointerEvent) => {
      rectRef.current = row.getBoundingClientRect();
      const fromTop = getFromTop(event);
      gsap.fromTo(
        sweep,
        { yPercent: fromTop ? -100 : 100 },
        { yPercent: 0, duration: MOTION.duration.sweep, ease: MOTION.ease.gsapUi, overwrite: true },
      );
      gsap.to(tick, { scaleY: 1, duration: 0.24, ease: MOTION.ease.gsapUi, overwrite: true });
      gsap.to(title, { x: 8, duration: 0.24, ease: MOTION.ease.gsapUi, overwrite: true });
      gsap.to(arrow, { x: 3, y: -2, duration: 0.22, ease: MOTION.ease.gsapUi, overwrite: true });
    };

    const handleLeave = (event: PointerEvent) => {
      const fromTop = getFromTop(event);
      rectRef.current = null;
      gsap.to(sweep, {
        yPercent: fromTop ? -100 : 100,
        duration: MOTION.duration.sweepExit,
        ease: MOTION.ease.gsapUi,
        overwrite: true,
      });
      gsap.to(tick, {
        scaleY: expanded ? 1 : 0,
        duration: 0.22,
        ease: MOTION.ease.gsapUi,
        overwrite: true,
      });
      gsap.to(title, { x: 0, duration: 0.24, ease: MOTION.ease.gsapUi, overwrite: true });
      gsap.to(arrow, { x: 0, y: 0, duration: 0.22, ease: MOTION.ease.gsapUi, overwrite: true });
    };

    const handleResize = () => {
      rectRef.current = null;
    };

    gsap.set(sweep, { yPercent: 100 });
    gsap.set(tick, { scaleY: expanded ? 1 : 0, transformOrigin: 'center center' });

    row.addEventListener('pointerenter', handleEnter);
    row.addEventListener('pointerleave', handleLeave);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      row.removeEventListener('pointerenter', handleEnter);
      row.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('resize', handleResize);
      gsap.killTweensOf([sweep, tick, title, arrow]);
    };
  }, [expanded]);

  const panelId = `oss-detail-${project.id}`;

  return (
    <div ref={rowRef} className={`nm-oss-row${expanded ? ' is-open' : ''}`} data-oss-row>
      <div ref={sweepRef} className="nm-row-sweep-fill" aria-hidden="true" />
      <span
        ref={tickRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: '2px',
          backgroundColor: 'var(--nm-accent)',
          pointerEvents: 'none',
          zIndex: 2,
          transformOrigin: 'center center',
          transform: expanded ? 'scaleY(1)' : 'scaleY(0)',
        }}
      />

      {/* 4 direct children matching .nm-oss-row-main grid template in sections.css */}
      <button
        type="button"
        className="nm-oss-row-main"
        onClick={() => onToggle(project.id)}
        aria-expanded={expanded}
        aria-controls={panelId}
        data-cursor="INSPECT"
      >
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            minWidth: 0,
          }}
        >
          <span
            className="nm-mono"
            style={{ fontSize: '11px', color: 'var(--nm-muted)', letterSpacing: '0.06em' }}
          >
            {String(displayIndex).padStart(2, '0')}
          </span>
          <span
            ref={titleRef}
            style={{
              display: 'inline-block',
              fontFamily: 'var(--nm-font-display)',
              fontSize: '1.05rem',
              fontWeight: 500,
              color: 'var(--nm-ink)',
              letterSpacing: 'var(--nm-track-title)',
              wordBreak: 'break-word',
            }}
          >
            {project.name}
          </span>
          {project.cve ? (
            <span className="nm-tag nm-tag-accent">
              <ShieldAlert size={10} aria-hidden="true" />
              {project.cve}
            </span>
          ) : project.statusLabel ? (
            <span className="nm-tag">{project.statusLabel}</span>
          ) : null}
        </span>

        <span
          style={{
            fontSize: '0.9rem',
            lineHeight: 1.48,
            color: 'var(--nm-slate)',
            minWidth: 0,
          }}
        >
          {project.summary}
        </span>

        <span
          className="nm-mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '11px',
            color: 'var(--nm-slate)',
            whiteSpace: 'nowrap',
          }}
        >
          <span>{project.language}</span>
          <span
            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--nm-ink)' }}
            aria-label={`${project.stars} stars`}
          >
            <Star size={11} aria-hidden="true" />
            {project.stars}
          </span>
        </span>

        <span
          ref={arrowRef}
          aria-hidden="true"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '28px',
            height: '28px',
            borderRadius: 'var(--nm-radius-xs)',
            border: '1px solid var(--nm-border)',
            color: expanded ? 'var(--nm-accent)' : 'var(--nm-slate)',
          }}
        >
          <ChevronDown
            size={14}
            style={{
              transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.24s var(--ease-ui-out)',
            }}
          />
        </span>
      </button>

      <div
        id={panelId}
        aria-hidden={!expanded}
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateRows: expanded ? '1fr' : '0fr',
          opacity: expanded ? 1 : 0,
          transition: 'grid-template-rows 0.3s var(--ease-ui-out), opacity 0.22s var(--ease-ui-out)',
        }}
      >
        <div style={{ overflow: 'hidden' }}>
          <div className="nm-oss-row-detail">
            <p>{project.technicalDetail}</p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {project.tags.map((tag) => (
                  <span key={tag} className="nm-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '8px' }}>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nm-btn nm-btn-secondary nm-btn-sm nm-btn-mono"
                  data-cursor="OPEN ↗"
                  tabIndex={expanded ? 0 : -1}
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nm-btn nm-btn-ghost nm-btn-sm nm-btn-mono"
                    data-cursor="OPEN ↗"
                    tabIndex={expanded ? 0 : -1}
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OpenSourceArchive() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const filterBarRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hasMountedFilterRef = useRef(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return GITHUB_PROJECTS;
    return GITHUB_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const featuredProjects = useMemo(
    () => filteredProjects.filter((project) => project.featured),
    [filteredProjects],
  );

  const indexProjects = useMemo(
    () => filteredProjects.filter((project) => !project.featured),
    [filteredProjects],
  );

  const totals = useMemo(() => {
    const stars = filteredProjects.reduce((sum, p) => sum + p.stars, 0);
    const liveDemos = filteredProjects.filter((p) => Boolean(p.liveUrl)).length;
    return { count: filteredProjects.length, stars, liveDemos };
  }, [filteredProjects]);

  useLayoutEffect(() => {
    const updateIndicator = (instant = false) => {
      const bar = filterBarRef.current;
      const indicator = indicatorRef.current;
      const activeBtn = tabRefs.current[activeCategory];
      if (!bar || !indicator || !activeBtn) return;

      const offsetX = activeBtn.offsetLeft;
      const width = activeBtn.offsetWidth;

      indicator.style.transition =
        instant || prefersReducedMotion()
          ? 'none'
          : 'transform 0.24s var(--ease-ui-out)';
      indicator.style.transform = `translate3d(${offsetX}px, 0, 0) scaleX(${width})`;
    };

    updateIndicator(!hasMountedFilterRef.current);
    hasMountedFilterRef.current = true;

    const handleResize = () => updateIndicator(true);
    window.addEventListener('resize', handleResize, { passive: true });
    const ro =
      typeof ResizeObserver !== 'undefined' && filterBarRef.current
        ? new ResizeObserver(() => updateIndicator(true))
        : null;
    if (ro && filterBarRef.current) {
      ro.observe(filterBarRef.current);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      ro?.disconnect();
    };
  }, [activeCategory]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    if (!sectionRef.current || prefersReducedMotion()) {
      return () => window.cancelAnimationFrame(rafId);
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-oss-card]');
      const rows = gsap.utils.toArray<HTMLElement>('[data-oss-row]');

      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 12, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.38,
            ease: MOTION.ease.gsapUi,
            stagger: { each: MOTION.stagger.card, from: 'start' },
            overwrite: 'auto',
          },
        );
      }

      if (rows.length > 0) {
        gsap.fromTo(
          rows,
          { y: 10, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.32,
            ease: MOTION.ease.gsapUi,
            stagger: { amount: Math.min(0.24, rows.length * MOTION.stagger.filterRow), from: 'start' },
            overwrite: 'auto',
          },
        );
      }
    }, sectionRef);

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [activeCategory]);

  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-oss-reveal]',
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

  const handleCategoryChange = (category: ProjectCategory) => {
    if (category === activeCategory) return;
    setExpandedId(null);
    setActiveCategory(category);
  };

  const handleToggleRow = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 340);
  };

  return (
    <section
      id="open-source"
      ref={sectionRef}
      className="nm-oss"
      aria-labelledby="oss-heading"
    >
      <div className="nm-oss-inner">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '24px',
          }}
          data-oss-reveal
        >
          <div className="nm-section-head">
            <span className="nm-section-eyebrow">03 / Open Source &amp; Research</span>
            <h2 id="oss-heading" className="nm-section-title">
              Original{' '}
              <span className="nm-serif-accent nm-heading-serif">open-source tooling.</span>
            </h2>
            <p className="nm-section-lead">
              Original public repositories built and maintained directly by @nighthawkk —
              Android internals utilities, MCP bridges, proxy libraries, and local-first apps.
            </p>
          </div>

          <div
            className="nm-mono"
            aria-live="polite"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '11px',
              letterSpacing: '0.06em',
              color: 'var(--nm-slate)',
              paddingBottom: '6px',
            }}
          >
            <span>{String(totals.count).padStart(2, '0')} REPOS</span>
            <span aria-hidden="true" style={{ color: 'var(--nm-muted)' }}>·</span>
            <span>{totals.stars} STARS</span>
            <span aria-hidden="true" style={{ color: 'var(--nm-muted)' }}>·</span>
            <span>{String(totals.liveDemos).padStart(2, '0')} LIVE DEMOS</span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
          data-oss-reveal
        >
          <div
            ref={filterBarRef}
            className="nm-filter-bar"
            role="tablist"
            aria-label="Filter open-source repositories by category"
          >
            <span ref={indicatorRef} className="nm-filter-indicator" aria-hidden="true" />

            {PROJECT_CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              const count =
                category === 'All'
                  ? GITHUB_PROJECTS.length
                  : GITHUB_PROJECTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  ref={(node) => {
                    tabRefs.current[category] = node;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`nm-filter-btn${isActive ? ' is-active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                  data-cursor="FILTER"
                >
                  <span>{category}</span>
                  <span style={{ color: isActive ? 'var(--nm-accent)' : 'var(--nm-muted)' }}>
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          <a
            href="https://github.com/nighthawkk"
            target="_blank"
            rel="noopener noreferrer"
            className="nm-btn nm-btn-ghost nm-btn-sm nm-btn-mono"
            data-cursor="OPEN ↗"
          >
            <span>github.com/nighthawkk</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="nm-oss-featured" aria-label="Featured flagship repositories">
            {featuredProjects.map((project, idx) => (
              <FeaturedProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        ) : null}

        {indexProjects.length > 0 ? (
          <div className="nm-oss-index" role="region" aria-label="Complete repository index">
            {indexProjects.map((project, idx) => (
              <ArchiveIndexRow
                key={project.id}
                project={project}
                displayIndex={featuredProjects.length + idx + 1}
                expanded={expandedId === project.id}
                onToggle={handleToggleRow}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
