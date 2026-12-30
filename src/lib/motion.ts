export const MOTION = {
  ease: {
    uiOut: 'cubic-bezier(0.23, 1, 0.32, 1)',
    expoOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
    inOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
    drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
    quartOut: 'cubic-bezier(0.25, 1, 0.5, 1)',
    // GSAP built-in string equivalents
    gsapReveal: 'expo.out',
    gsapUi: 'power3.out',
    gsapMorph: 'power4.inOut',
    gsapSnap: 'power3.out',
    gsapTiltReset: 'power2.out',
    gsapElasticReturn: 'elastic.out(1, 0.55)',
  },
  duration: {
    press: 0.11,
    micro: 0.18,
    sweep: 0.28,
    sweepExit: 0.24,
    popover: 0.18,
    drawerIn: 0.42,
    drawerOut: 0.26,
    reveal: 0.78,
    preloaderMax: 0.65,
    preloaderCount: 0.28,
    preloaderExit: 0.37,
    chapterIn: 0.36,
    chapterOut: 0.2,
    cursorOuter: 0.26,
    cursorInner: 0.06,
    tiltMove: 0.24,
    tiltReset: 0.45,
    magneticMove: 0.28,
    magneticReturn: 0.48,
  },
  springs: {
    drawerIn: { stiffness: 260, damping: 32, mass: 1, zeta: 0.99 },
    drawerOut: { stiffness: 380, damping: 36, mass: 1, zeta: 0.92 },
    magnetic: { stiffness: 320, damping: 24, mass: 0.8, zeta: 0.75 },
    magneticReturn: { stiffness: 300, damping: 22, mass: 0.9, zeta: 0.67 },
    cursor: { stiffness: 420, damping: 30, mass: 0.6, zeta: 0.95 },
    tilt: { stiffness: 280, damping: 28, mass: 1, zeta: 0.84 },
    press: { stiffness: 500, damping: 32, mass: 1, zeta: 0.72 },
  },
  stagger: {
    heroLine: 0.085,
    heroMeta: 0.055,
    listRow: 0.045,
    filterRow: 0.03,
    card: 0.065,
    drawerItem: 0.04,
  },
  scroll: {
    lenisDuration: 1.15,
    lenisEasing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    scrubSmooth: 0.85,
    manifestoScrub: 0.65,
    revealStart: 'top 84%',
    anticipatePin: 1,
    anchorOffset: -72,
  },
  tilt: {
    maxDeg: 3.5,
    perspective: 1000,
    specularOpacity: 0.14,
  },
  magnetic: {
    strength: 0.22,
    innerRatio: 0.45,
    maxOffsetPx: 10,
  },
} as const;

export type MotionTokens = typeof MOTION;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}
