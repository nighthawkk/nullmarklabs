# Nullmark Labs — Motion Architecture & Research Specification

> **Scope:** Implementation-ready motion system for `nullmarklabs.com` (React 19, Vite 6, TypeScript 5.8, GSAP `3.13.x` + ScrollTrigger, Lenis `1.3.x`, vanilla CSS, optional WebGL2 ambient canvas).  
> **Target aesthetic:** Restraint-first industrial research lab — precision instruments, calibrated optics, zero spectacle-for-spectacle's-sake.  
> **Palette binding:** Obsidian `#090A0D` · Surface `#12141A` / `#161922` · Hairline `#232732` · Ink `#F4F5F7` · Telemetry Slate `#8E95A5` · Muted `#5C6373` · Precision Orange `#FF4D00`.

---

## 1. Research Synthesis: 2025–2026 Studio Benchmarks

Every rule in this spec traces to concrete engineering patterns from award-winning studios and design engineers rather than vague adjectives:

| Source / Studio | Verified Pattern / Principle | Nullmark Labs Adaptation |
| --- | --- | --- |
| **Darkroom Engineering** (`darkroom.engineering` / `lenis` v1.3.x) | Native-scroll wrapper with exponential wheel interpolation (`duration: 1.2`, default `1 - 2^(-10t)`), `autoRaf: false` driven on GSAP's ticker for **one** shared RAF loop, built-in `respectReducedMotion: true`, `data-lenis-prevent` for nested/overlay scroll. | Single `gsap.ticker` loop driving Lenis + ScrollTrigger. Zero duplicate scroll loops; drawers lock/prevent Lenis cleanly. |
| **Lusion** (`lusion.co` WebGL2 architecture) | Replaces bloated PBR uber-shaders (`MeshStandardMaterial` / `MeshPhysicalMaterial`) with lean custom GLSL shaders, branch-free vectorized uniforms, `antialias: false`, `alpha: false`, and optical Fresnel/refraction approximations. | Ambient backdrop is a **single fullscreen triangle** WebGL2 GLSL ES 3.00 fragment shader with branch-free math, zero scene-graph overhead, and DPR capped at `1.5–2.0`. |
| **Active Theory** (`activetheory.net` engine study) | Frame-rate-independent exponential smoothing and strict read/write separation (collect `getBoundingClientRect()` measurements before mutating styles in the same tick) to prevent forced synchronous layout thrashing. | All pointer-tracking interactions (cursor, tilt, magnetic CTAs) cache rects on `pointerenter`/`resize` and mutate transforms via `gsap.quickTo()` or a single RAF pass. |
| **Unseen Studio** (`unseen.co`, Awwwards SOTD / Dev Award) | Restraint reads as premium. Focus WebGL budget on the hero/intro atmosphere, keep shaders mathematically simple (sine-wave / Fresnel distortions instead of heavy geometry), and offload complex scroll-linked graphics to single-canvas timelines. | Shader remains ultra-low contrast (`<= 8–12%` peak luminance modulation above `#090A0D`) and pauses off-screen via `IntersectionObserver`. |
| **Vucko** (`vucko.co`) | Motion identity is a **shared behavioral system** across surfaces — rules, proportions, and boundaries — rather than disconnected one-off effects. | One canonical token sheet (`MOTION` TS module + CSS custom properties) governs every reveal, hover, drawer, and transition site-wide. |
| **Awwwards 2025–2026 Jury Criteria** (Hon Tran juror breakdown: *By-Kin*, *Iventions*, *Mat Voyce*, *Uncommon Studio*) | Awards separate at three simultaneous gates: (1) **static frame art direction**, (2) **directed choreography** (transitions between states carry meaning), and (3) **locked 60fps** under CPU 4× throttling + built-in `prefers-reduced-motion` path. | Every section must look composed with zero animation running. Transitions prioritize state continuity over flash. |
| **Rauno Freiberg** (`rauno.me/craft/interaction-design`, `interfaces.rauno.me`) | Kinetic physics, interruptibility, spatial consistency, Fitts's law, direct DOM ref updates bypassing React re-renders, `tabular-nums`, `box-shadow` focus rings, no hover weight shifts, no animations on high-frequency low-novelty actions, pause off-screen loops. | Pointer/scroll loops never call `setState`. Hover states never mutate `font-weight`. Focus rings use `box-shadow` respecting border radius. |
| **Emil Kowalski** (`emilkowal.ski`, `vaul`, `emil-animate`) | Strict **Frequency Gate** + **Purpose Gate**. Never `ease-in` on UI. Never `scale(0)`. Origin-aware popovers. CSS `transition` over `keyframes` for interruptible/rapid triggers. UI durations `< 300ms`. Exact curves: `cubic-bezier(0.23, 1, 0.32, 1)`, `cubic-bezier(0.77, 0, 0.175, 1)`, `cubic-bezier(0.32, 0.72, 0, 1)`. Button press `scale(0.97)`. Reduced motion = gentler opacity variant, not broken/absent. | Direct adoption of all three curves, press scale, origin-aware dialogs, and interruptibility rules across drawers, filters, tooltips, and CTAs. |
| **GreenSock Official Guidelines** (`greensock/gsap-skills`) | `gsap.registerPlugin(ScrollTrigger)` once; `gsap.context()` / cleanup on unmount; `gsap.matchMedia()` for breakpoints + `prefers-reduced-motion`; `gsap.quickTo()` for high-frequency pointer updates; named function reference for `gsap.ticker.remove`; `refreshPriority` for out-of-order triggers; `autoAlpha` for fade+visibility. | All GSAP code follows official cleanup invariants so HMR, strict mode, and route/drawer state changes never leak listeners or orphaned ScrollTriggers. |

> **Stack note:** `package.json` ships `gsap` (`^3.13.0`) and `lenis` (`^1.3.3`) with **no** `framer-motion` / `motion` dependency. Do not add a second animation runtime. Use native CSS transitions for simple UI states, GSAP + ScrollTrigger for choreography/pointer kinematics, and raw WebGL2 (no Three.js) for the ambient optical field.

---

## 2. Color & Visual System Binding

Motion must reinforce Nullmark Labs' dark-room optical palette rather than wash it out.

| Token | Hex | Motion & Light Role | Contrast / Discipline |
| --- | --- | --- | --- |
| `--nm-bg` | `#090A0D` | Primary canvas & WebGL2 base clear color (`rgb(0.035, 0.039, 0.051)`). | Never pure `#000000` (avoids harsh OLED halation). |
| `--nm-surface` | `#12141A` | Drawer background, cards, pinned showcase frame. | Resting elevated plane. |
| `--nm-surface-raised` | `#161922` | Active hover row fill, specular base, tooltip/popover surface. | Subtle tonal step on hover — **no** drop-shadow glow. |
| `--nm-border` | `#232732` | `1px` architectural hairlines, row dividers, cursor crosshair hairline. | Transitions to `rgba(244, 245, 247, 0.18)` or `rgba(255, 77, 0, 0.5)` on active focus/hover. |
| `--nm-ink` | `#F4F5F7` | Primary headlines, body lead, active directional sweep text. | ~18.1:1 on `#090A0D`. |
| `--nm-slate` | `#8E95A5` | Secondary readable copy, telemetry values, inactive nav links. | ~6.5:1 on `#090A0D` — default body/meta floor. |
| `--nm-muted` | `#5C6373` | Structural indices (`01`), hairline ticks, inactive icons, decorative labels. | ~3.3:1 on `#090A0D` — **never** use for small essential prose. |
| `--nm-accent` | `#FF4D00` | Precision Orange: primary CTA, scroll progress hairline, active tab/filter bar, cursor lock reticle, subtle caustic rim grazing tint (`alpha <= 0.14`). | ~6.0:1 on `#090A0D`. For ink **on** `#FF4D00` buttons, use `#090A0D` (~5.96:1 AA pass) instead of white (~3.33:1 fail). Max 1–3 high-saturation orange marks visible per viewport. |

---

## 3. Frequency & Purpose Gate (Before Writing Any Motion)

Adopt Emil Kowalski & Rauno Freiberg's two-step gate before animating any element:

| Frequency Tier | Examples on `nullmarklabs.com` | Decision |
| --- | --- | --- |
| **100+ / day** (or keyboard-initiated) | `Esc` closing drawer immediately, keyboard tab focus ring jumps, copying email/URL icon swap | **No entrance delay.** Instant focus ring; instant or `<= 100ms` state confirmation only. |
| **Tens / day** | Nav link hover, table/index row hover sweep, filter chip selection | **Fast & restrained (`120–240ms`).** Subtle directional cue, zero bounce. |
| **Occasional** | Product spec drawer open/close, case-study modal, mobile menu sheet | **Calibrated curve (`280–460ms`).** Spatial entry/exit; interruptible. |
| **Rare / First-visit** | Preloader (`<= 0.7s`), hero line-mask stagger, pinned split-stage product transition, scroll-scrubbed manifesto | **Editorial choreography budget.** Must still feel crisp and never block reading. |

Every animation must declare one named purpose: **Feedback**, **Spatial consistency**, **State indication**, **Prevent jarring cut**, **Explanation**, or **Atmosphere**.

---

## 4. Exact Easing Curves & Spring Physics Tokens

Never use built-in CSS `ease-in`, weak built-in `ease-out`, or uncalibrated ad-hoc curves.

### 4.1 Canonical CSS Custom Properties (`:root`)

```css
:root {
  /* Strong UI & editorial deceleration curves */
  --ease-ui-out: cubic-bezier(0.23, 1, 0.32, 1);        /* Kowalski strong ease-out: tooltips, chips, hovers, micro exits */
  --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);       /* Awwwards studio expo-out: hero line masks, section reveals */
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);       /* Kowalski strong ease-in-out: on-screen morphs, sweep bars, shutters */
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);        /* iOS / Vaul precision sheet curve: side drawers & modal slides */
  --ease-quart-out: cubic-bezier(0.25, 1, 0.5, 1);      /* Controlled settle: card hover return, specular fade */

  /* Timing hierarchy (seconds) */
  --dur-press: 0.11s;       /* Active :active scale(0.97) */
  --dur-micro: 0.18s;       /* Hover color, underline, focus, chip switch (<= 200ms) */
  --dur-hover-sweep: 0.28s; /* Directional row ink sweep & arrow shift */
  --dur-popover: 0.18s;     /* Tooltips, copy confirmation badges */
  --dur-drawer-in: 0.42s;   /* Product detail drawer entrance */
  --dur-drawer-out: 0.26s;  /* Faster, decisive dismissal (asymmetric) */
  --dur-reveal: 0.78s;      /* Scroll-triggered line/block reveals */
  --dur-preloader: 0.65s;   /* Hard ceiling <= 0.70s */

  /* Scrollbar / Lenis */
  --lenis-duration: 1.15;   /* Weighted but responsive studio feel */
}
```

### 4.2 Exact GSAP Equivalents & Spring Physics Parameters

Because GSAP drives continuous choreography without `framer-motion`, use exact numeric mappings and damped-spring parameters:

| Interaction Role | GSAP Ease / Algorithm | Spring Equivalent (`stiffness` / `damping` / `mass`) | Damping Ratio `ζ` | Feel |
| --- | --- | --- | --- | --- |
| **Hero line-mask reveal** | `power4.out` (or `expo.out` matching `(0.16, 1, 0.3, 1)`) | N/A (predetermined curve) | — | Fast launch, razor-sharp settle, zero overshoot |
| **Scroll-scrubbed manifesto / stage** | `ease: 'none'` on scrubbed timeline + `scrub: 0.8` | N/A (Lenis provides inertia) | — | Direct tactile coupling, zero rubberiness |
| **Product drawer slide (open)** | `CustomEase` `(0.32, 0.72, 0, 1)` or `power4.out` (`0.42s`) | `stiffness: 260, damping: 32, mass: 1` | `0.99` (critically damped) | Heavy, confident, zero wobble |
| **Drawer close / dismissal** | `power3.out` (`0.26s`) | `stiffness: 380, damping: 36, mass: 1` | `0.92` | Snappy, gets out of the user's way |
| **Magnetic CTA button follow** | `gsap.quickTo(..., { duration: 0.28, ease: 'power3.out' })` | `stiffness: 320, damping: 24, mass: 0.8` | `0.75` (slightly lively) | Taut magnetic pull, crisp return |
| **Magnetic CTA snap-back** | `elastic.out(1, 0.55)` (`0.52s`) **or** `power3.out` (`0.38s`) | `stiffness: 300, damping: 22, mass: 0.9` | `0.67` | Subtle physical settle; keep amplitude `<= 2px` |
| **Contextual crosshair cursor** | Outer reticle: `quickTo` `duration: 0.26, ease: 'power3.out'` · Center dot: `duration: 0.06, ease: 'none'` | `stiffness: 420, damping: 30, mass: 0.6` | `0.95` | Dual-mass precision instrument (instant dot, weighted ring) |
| **3D card pointer tilt** | `quickTo` `rotationX/Y`, `duration: 0.24, ease: 'power2.out'` | `stiffness: 280, damping: 28, mass: 1` | `0.84` | Weighted glass card; resets via CSS `--ease-quart-out 0.45s` on leave |
| **Telemetry ticker rail** | `linear` (constant velocity) modulated by Lenis `velocity` | N/A | — | Constant drift, subtle scroll-momentum boost |
| **Button press (`:active`)** | CSS `transform: scale(0.97)`, `110ms var(--ease-ui-out)` | `stiffness: 500, damping: 32, mass: 1` | `0.72` | Tactile mechanical detent (never `< 0.94`) |

> **Why `linear` is strictly scoped:** Only allowed on continuous constant-velocity motion (telemetry rail marquee, scroll progress bar `scaleX`, WebGL time uniform). Never use `linear` on entrances, hovers, or drawers.  
> **CSS springs via `linear()`:** For pure-CSS interactive controls without JS physics, a critically damped spring (`stiffness: 320, damping: 36, mass: 1`) can be approximated in modern browsers with CSS `linear()` or `cubic-bezier(0.23, 1, 0.32, 1)`. Prefer `cubic-bezier(0.23, 1, 0.32, 1)` when velocity handoff is not needed — it avoids jitter and is smaller/universal.

### 4.3 Shared TypeScript Motion Token Module (`src/lib/motion.ts`)

```ts
export const MOTION = {
  ease: {
    uiOut: 'cubic-bezier(0.23, 1, 0.32, 1)',
    expoOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
    inOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
    drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
    quartOut: 'cubic-bezier(0.25, 1, 0.5, 1)',
    // GSAP built-in strings
    gsapReveal: 'expo.out',
    gsapUi: 'power3.out',
    gsapMorph: 'power4.inOut',
    gsapSnap: 'power3.out',
  },
  duration: {
    press: 0.11,
    micro: 0.18,
    sweep: 0.28,
    popover: 0.18,
    drawerIn: 0.42,
    drawerOut: 0.26,
    reveal: 0.78,
    preloaderMax: 0.65,
  },
  stagger: {
    heroLine: 0.085,
    heroMeta: 0.055,
    listRow: 0.045,
    card: 0.065,
  },
  scroll: {
    lenisDuration: 1.15,
    scrubSmooth: 0.85,
    revealStart: 'top 84%',
    anticipatePin: 1,
  },
  tilt: {
    maxDeg: 3.5,        // Never exceed 4deg on spec/product cards (avoid cheesy 12deg)
    perspective: 1000,
    specularOpacity: 0.14,
  },
  magnetic: {
    strength: 0.22,
    innerStrength: 0.1,
    maxOffsetPx: 10,
  },
} as const;
```

---

## 5. Timing Hierarchy & Page Choreography

### 5.1 Preloader Budget (`<= 0.70s` Hard Cap)

An Awwwards juror penalizes slow preloaders instantly. Keep the boot sequence crisp, purposeful, and skippable:

- **Condition:** Run full shutter reveal on first session load (`sessionStorage.getItem('nm_booted')` absent) **only** when `prefers-reduced-motion: no-preference`. On repeat views or reduced motion, render the hero immediately at `opacity: 1`.
- **Fallback safety:** Content is **never** permanently hidden if JS fails or fonts stall (`max wait 650ms` timeout).
- **Exact sequence (`0ms → 650ms` total):**
  - `0–280ms`: Minimal obsidian `#090A0D` veil displays crisp `JetBrains Mono` wordmark/counter (`00 → 100`, `tabular-nums`) and a `1px` Precision Orange `#FF4D00` progress hairline (`transform: scaleX(0 → 1)`, `transform-origin: left center`).
  - `280–650ms`: Veil lifts via `transform: translate3d(0, -100%, 0)` (`duration: 0.37s`, `ease: 'power4.inOut'`), overlapping hero entrance starting at `t = 420ms` so there is zero dead frame.

### 5.2 Hero Stagger Timeline (`420ms → 1150ms` relative to mount)

Reading order strictly leads the eye: **optical field → headline → supporting copy → primary CTA → telemetry strip**.

| Offset | Element | Motion | Duration / Ease |
| --- | --- | --- | --- |
| `0ms` | Ambient WebGL2 optical field | Already mounted; fades `opacity: 0 → 1` | `0.90s`, `power2.out` |
| `0ms` | `<h1>` Display lines (`overflow: hidden` mask wrappers) | `yPercent: 108 → 0`, `opacity: 0.01 → 1`, stagger `0.085s` | `0.78s`, `expo.out` |
| `180ms` | Subhead / positioning line (`Inter`) | `y: 18 → 0`, `autoAlpha: 0 → 1` | `0.62s`, `power3.out` |
| `260ms` | Primary CTA + secondary link | `y: 14 → 0`, `scale: 0.96 → 1`, `autoAlpha: 0 → 1`, stagger `0.06s` | `0.55s`, `power3.out` |
| `340ms` | Top nav items & bottom telemetry spec strip | `y: 10 → 0`, `autoAlpha: 0 → 1`, stagger `0.04s` | `0.48s`, `power3.out` |
| `420ms` | Specimen preview card / hero focal visual | `y: 24 → 0`, `scale: 0.97 → 1`, `autoAlpha: 0 → 1` (optional single `clipPath: inset(100% 0% 0% 0%) → inset(0% 0% 0% 0%)` on **one** hero frame only) | `0.85s`, `expo.out` |

> Never start any hero element from `scale(0)`. Never put a pulsing pill/badge above `<h1>`.

### 5.3 Scroll-Scrubbed Manifesto Reveal

- **Structure:** High-contrast `Space Grotesk` manifesto statement (`clamp(1.75rem, 3.6vw, 3.25rem)`) divided into word/phrase spans (prefer word-level spans to avoid mid-word breaks and keep DOM count low, `<= 45` words).
- **Scrub behavior:** `ScrollTrigger` attached to the manifesto timeline (`start: 'top 78%'`, `end: 'bottom 42%'`, `scrub: 0.65`, `ease: 'none'`).
- **Property:** Words animate **opacity only** (`0.18 → 1.0`) with subtle stagger (`0.08` normalized spread), optionally shifting one key phrase or numeral to `#FF4D00` as it crosses the reading plane. **Zero** `filter: blur()` scrubbing, zero `color` layout churn — you can even render dim and bright layered spans or pure `opacity` on `#F4F5F7` for compositor-only 60fps perfection.
- **Reduced motion fallback:** All manifesto words render immediately at `opacity: 1`.

### 5.4 Pinned Split-Stage Product Showcase (`>= 1024px` Desktop Only)

Showcases the 6 commercial products (`VaultPDF`, `ShopShield`, `CursorFlow`, `LocalSOP`, `PrintPack`, `BidFast`) with calm architectural pacing:

- **Desktop layout (`min-width: 1024px`):**
  - Left column (`~42%`): sticky/pinned stage showing active index (`01 / 06` in `JetBrains Mono tabular-nums`), hairline progress rail (`scaleY` or `scaleX` in `#FF4D00`), active product headline, pricing badge, metric readout, and architectural visual frame.
  - Right column (`~58%`): vertically stacked product chapters (`min-height: 78vh` each) that scroll naturally past the pinned stage — **zero scroll hijacking** (users can always scroll freely at their own speed and jump directly via anchor links).
- **GSAP config:** Use CSS `position: sticky` (Lenis natively preserves `position: sticky`!) **or** a single `ScrollTrigger` pin with `anticipatePin: 1`, `pinSpacing: true`, `invalidateOnRefresh: true`. Prefer CSS `position: sticky` inside the grid + per-chapter `ScrollTrigger` (`start: 'top center'`, `end: 'bottom center'`, `onToggle`) for the lowest mobile/resize fragility and zero DOM reparenting flicker.
- **Chapter swap transition:** Crossfade + micro-translate (`y: 12 → 0`, `autoAlpha: 0 → 1`, `duration: 0.36s`, `ease: 'power3.out'`), **never** hard cuts and never `clip-path` churn across 6 cards. Exiting chapter moves `y: -8, autoAlpha: 0` in `0.20s` so there is zero double-text clash.
- **Mobile (`< 1024px`):** Unpin completely into crisp vertical editorial cards with one-shot reveal (`start: 'top 86%'`, `once: true`).

### 5.5 Product Spec Drawer & Modal Sheets

- **Entrance (asymmetric open/close):**
  - Backdrop scrim: `rgba(9, 10, 13, 0.72)` (`backdrop-filter: blur(6px)` max — never `blur(24px+)` on full-screen overlays on integrated GPUs), `opacity: 0 → 1`, `0.28s var(--ease-ui-out)`.
  - Drawer panel (right slide): `transform: translate3d(100%, 0, 0) → translate3d(0, 0, 0)`, `0.42s var(--ease-drawer)`.
  - Inner drawer groups (header, tiers, architecture list): staggered `y: 10 → 0`, `opacity: 0 → 1`, `0.04s` stagger starting at `0.10s`.
- **Exit:** Symmetric path (exits back to the right). Drawer slides out faster (`0.26s var(--ease-ui-out)`), scrim fades `0.20s`.
- **Interruptibility & Scroll Lock:**
  - Add `data-lenis-prevent` on the drawer scroll container.
  - Call `lenis.stop()` on open and `lenis.start()` on close (or `lenis.lock()`/`unlock()` if keyboard scroll must remain active inside modal bounds).
  - Use CSS transitions (or kill-and-overwrite GSAP tweens with `overwrite: 'auto'`) so hitting `Esc` mid-open immediately reverses from the current transform instead of jumping.
  - Trap focus, restore focus to trigger button on close, support `Esc` instantly.

### 5.6 Open-Source Index & Filter Choreography

- **Filter switch (`All` / `Security & RE` / `Systems & Apps` / `Exploit & Education`):**
  - Active filter indicator underline/pill slides horizontally via compositor `transform: translate3d(x, 0, 0) scaleX(w)` (`0.24s var(--ease-ui-out)`), never animates `width`/`left`.
  - Filtered rows stagger in softly (`y: 10 → 0`, `opacity: 0 → 1`, `0.03s` stagger, capped at `0.24s` total delay so large lists never feel sluggish).
  - Always call `ScrollTrigger.refresh()` after a filter changes total document height!

### 5.7 Velocity-Aware Telemetry Rail

- Runs off a single GPU-composited `transform: translate3d(-50%, 0, 0)` loop (seamless duplicated track).
- Base drift speed: calm `32–42s` per full cycle (never frantic blinking ticker noise).
- Lenis scroll velocity subtly accelerates/decelerates the track via GSAP `timeScale` clamped to `[-2.5, 2.5]` and lerped smoothly back to `±1` (direction flips subtly with scroll direction `direction: 1 | -1`).
- Pauses automatically when scrolled out of viewport (`IntersectionObserver`) and freezes statically under `prefers-reduced-motion: reduce`.

---

## 6. Lenis + GSAP ScrollTrigger Integration (Canonical Pattern)

Derived directly from Darkroom Engineering's `lenis` v1.3.x README and GreenSock's official `gsap-scrolltrigger` / `gsap-performance` skills.

### 6.1 Single Source of Truth Loop (No Double RAF)

```ts
// src/lib/scroll.ts
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollController {
  lenis: Lenis;
  destroy: () => void;
}

export function initSmoothScroll(): ScrollController {
  const lenis = new Lenis({
    autoRaf: false,              // Critical: GSAP ticker owns the single RAF loop
    duration: 1.15,              // Weighted studio feel without sluggish lag
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Darkroom exponential ease
    smoothWheel: true,
    syncTouch: false,            // Keep native momentum on touch devices
    anchors: { offset: -72 },    // Account for sticky top header height
    respectReducedMotion: true,  // Lenis v1.3+ disables smoothing live when reduced motion is on
  });

  // Sync ScrollTrigger in the exact same frame as Lenis (prevents 1-frame lag)
  const onScroll = () => ScrollTrigger.update();
  lenis.on('scroll', onScroll);

  // Store exact callback reference so ticker.remove actually unsubscribes!
  const tick = (time: number) => {
    lenis.raf(time * 1000); // GSAP ticker emits seconds; Lenis expects milliseconds
  };

  gsap.ticker.add(tick);
  // Prevent GSAP lagSmoothing from delaying scroll-linked updates after tab switch/spike
  gsap.ticker.lagSmoothing(0);

  // Recalculate trigger offsets after custom webfonts finish loading
  if ('fonts' in document) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  return {
    lenis,
    destroy: () => {
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
    },
  };
}
```

### 6.2 Required Lenis CSS

Import `'lenis/dist/lenis.css'` (or copy its minimal rules). For nested scrollable panels (drawer, code viewer, mobile menu), always mark them with `data-lenis-prevent`.

### 6.3 React Lifecycle, `gsap.context()`, & `gsap.matchMedia()`

```ts
useLayoutEffect(() => {
  const mm = gsap.matchMedia(rootRef); // Scoped to containerRef

  mm.add(
    {
      isDesktop: '(min-width: 1024px)',
      isMobile: '(max-width: 1023px)',
      reduceMotion: '(prefers-reduced-motion: reduce)',
      finePointer: '(hover: hover) and (pointer: fine)',
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions ?? {};

      if (reduceMotion) {
        // Ensure all reveal targets are immediately readable without transform motion
        gsap.set('[data-reveal], [data-hero-line]', { clearProps: 'transform', autoAlpha: 1 });
        return;
      }

      // Desktop-only pinned/scrubbed sequences
      if (isDesktop) {
        // attach desktop ScrollTrigger timelines here
      }

      // Always register ScrollTriggers top-to-bottom (or pass explicit refreshPriority)
    }
  );

  return () => mm.revert(); // Automatically reverts tweens, inline styles, and ScrollTriggers
}, []);
```

### 6.4 `ScrollTrigger.refresh()` Invariants

Call `ScrollTrigger.refresh()` (debounced once via `requestAnimationFrame` if batched) after:
1. `document.fonts.ready` resolves (prevents `Space Grotesk` swap shifting section heights).
2. Open-source project index category filter toggles.
3. Images/specimens finish decoding if aspect-ratio wasn't reserved (always set explicit `width`/`height` or `aspect-ratio` to keep CLS = `0`).
4. Route or view switches (`lenis.reset()` before restoring top scroll).

---

## 7. Typography Motion & Rhythm

| Family | Role | Weight Range | Tracking | Line Height | Motion Rules |
| --- | --- | --- | --- | --- | --- |
| **`Space Grotesk`** | Display `<h1>`, `<h2>`, product titles, manifesto | `500–700` (display `>= 20px` only) | `-0.04em` on hero `<h1>`, `-0.03em` on `<h2>`, `-0.02em` on card titles | `0.94–1.05` display; `1.12–1.20` section headings | Line-mask reveal (`overflow: hidden` + `yPercent: 108 → 0`). **Never** use below `20px`. **Never** animate `letter-spacing` on scroll (layout thrash). |
| **`Inter`** | Body prose, descriptions, feature bullets, button labels | `400–600` | `-0.01em` UI, `0` body | `1.55–1.65` prose (cap width `58ch–65ch`) | Block reveal `y: 16 → 0, autoAlpha: 0 → 1`. **Never** shift `font-weight` on hover (prevents horizontal reflow). |
| **`JetBrains Mono`** | Index numbers (`01–06`), pricing, CVE IDs, star counts, telemetry strip, status tags | `400–500` | `+0.06em` to `+0.10em` on uppercase micro-labels (`11–12px`) | `1.35–1.45` | Always enforce `font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1;`. Animated counters (if used for stars/boot) must reserve width and finish in `<= 0.65s`. |

- Apply `-webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;` globally on dark Obsidian surfaces (`#090A0D`), since light glyphs appear optically heavier on dark backgrounds.

---

## 8. Ambient WebGL2 Optical / Caustic Field vs. Forbidden Clichés

### 8.1 Recommended Shader Architecture (Calm Optical Instrument)

Instead of noisy 3D models or particle graphs, Nullmark Labs uses a **bare-metal WebGL2 (`GLSL ES 3.00`) fullscreen caustic/optical light field** inspired by Lusion's lean shader discipline and Unseen Studio's atmospheric restraint:

- **Geometry:** Single oversized fullscreen triangle (3 vertices, `gl.drawArrays(gl.TRIANGLES, 0, 3)` — avoids diagonal quad seam and cuts vertex overhead). Zero Three.js dependency (~3–4KB hand-written module).
- **Context options:** `{ antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false }`.
- **Resolution & DPR cap:** `const dpr = Math.min(window.devicePixelRatio || 1, 1.5);` (cap at `1.5` for smooth ambient caustics; soft optical fields look identical to `3x` while cutting fragment shading work by **75%** on mobile/Retina).
- **Shader math (branch-free):**
  - Domain-warped slow cosine/sine interference field representing light refracted through smoked dark glass / anodized obsidian.
  - Scroll progress uniform `uScroll` gently shifts focal refraction plane vertically (`0.0 → 1.0`).
  - Pointer uniform `uPointer` (lerped in JS at `0.06` exponential smoothing per frame) softly pulls the caustic crest within a wide radius so the light feels physical, not gimmicky.
  - Color ramp anchored strictly to Nullmark Labs tokens:
    - Base void: `#090A0D` (`vec3(0.035, 0.039, 0.051)`)
    - Cool optical highlight: `#161922` → muted slate `#2A3142` (`<= 0.14` luminance lift)
    - Grazing specular whisper: `#FF4D00` multiplied by tight caustic crest power (`pow(crest, 6.0) * 0.075`) — **barely perceptible warmth**, never neon orange wash.
    - Subtle high-frequency monochrome film dither (`±0.5/255`) to eliminate 8-bit dark-mode color banding!
- **Power & lifecycle safety:**
  - Pause RAF on `document.hidden` (`visibilitychange`).
  - Pause or lower tick when hero/canvas exits viewport (`IntersectionObserver`).
  - Handle `webglcontextlost` gracefully.
  - On `prefers-reduced-motion: reduce` or WebGL2 unavailable, fall back to a static CSS layered `radial-gradient` (`#12141A` + `rgba(255, 77, 0, 0.045)` offset off-center, zero animation).
- **Hero text protection:** Layer a soft CSS scrim/vignette behind the `<h1>` (`pointer-events: none`) guaranteeing contrast remains `>= 15:1` everywhere over the moving caustic field.

### 8.2 Explicitly Forbidden Visual & Motion Clichés

Wave 2 engineers must **NOT** ship any of the following:

| Forbidden Cliché | Why It's Banned | Nullmark Labs Replacement |
| --- | --- | --- |
| Purple / indigo / violet on dark | Overused generic AI-SaaS cliché | Obsidian `#090A0D` + crisp neutral ink `#F4F5F7` + surgical `#FF4D00` |
| Particle mesh / node-graph constellations | Dated 2019 Web3/cybersecurity trope | Smoked-glass optical caustic light field in WebGL2 |
| Exposed grid-line / blueprint backgrounds | Clutters typography & screams template | Clean open void separated by sparse `1px` `#232732` structural hairlines |
| Glowing neon borders / animated conic border beams | Visually cheap, breaks precision aesthetic | Sharp `1px` border tonal step (`#232732 → #3A4050`) + subtle internal specular sheen |
| Gradient-filled headline keywords | Cheapens display typography | Solid `#F4F5F7` `Space Grotesk` (with at most one intentional `#FF4D00` dot/numeral/underline) |
| Pulsing status pill above hero `<h1>` | Ubiquitous AI-landing template trope | Clean editorial metadata row or quiet `JetBrains Mono` index line (zero pulsing dots) |
| Random matrix/hex rain, CRT scanlines, glitch text | Destroys legibility & lab credibility | Tabular monospace telemetry + crisp mask reveals |
| Aggressive `scale(0)` pops or bouncy cartoon springs | Feels amateur, undermines engineering authority | `scale(0.95–0.97)` + strong exponential/critically damped deceleration |
| Scroll hijacking / locking wheel speed | Hostile UX, fails accessibility & jurors | Lenis native-scroll wrapper; free scrubbing and direct anchors always work |

---

## 9. Tactile Micro-Interactions (Desktop Fine-Pointer Only)

All pointer-driven effects **must** be gated behind `@media (hover: hover) and (pointer: fine)` and disabled under `(prefers-reduced-motion: reduce)`. Never trigger sticky hover states on touch screens.

### 9.1 Contextual Crosshair Cursor

- **Visual:** Minimal precision reticle — `6px` crisp center dot (`#FF4D00`) + `28px` hairline outer ring/crosshair ticks (`1px solid rgba(244, 245, 247, 0.38)`). Zero giant blurry blobs.
- **State machine (driven by `data-cursor` attribute on hovered targets):**
  - Default: `6px` dot + subtle `28px` open crosshair ticks.
  - `data-cursor="OPEN"` / `"INSPECT"` / `"VIEW"`: outer ring morphs to compact pill/frame (`scale: 1.45`, `#FF4D00` border) showing a crisp `9px–10px` `JetBrains Mono` uppercase label (`#F4F5F7`).
  - `data-cursor="LINK"`: ticks tighten toward center (`scale: 0.72`).
  - Over text inputs / `<textarea>`: fade to `opacity: 0`, restore native I-beam.
- **Performance:** Two `gsap.quickTo` pairs (inner dot `duration: 0.06, ease: 'none'`; outer reticle `duration: 0.26, ease: 'power3.out'`). Zero React state updates per `pointermove`. Element is `position: fixed; pointer-events: none; z-index: 90; mix-blend-mode: normal`.
- **Accessibility rule:** Only hide the native cursor (`cursor: none`) if explicitly opted into and **never** break keyboard focus or click precision on form controls. Keeping the native cursor subtle or pairing the trailing crosshair ring around it preserves usability across screen recorders and accessibility tools.

### 9.2 Directional Row Hover Sweep (Open-Source Index & Archive Rows)

Inspired by studio index tables (Obys / Osmo / Unseen Studio) using **edge-aware entry & exit**:

- **Detection:** On `pointerenter` and `pointerleave`, compute whether the pointer crossed the top half or bottom half of the row using cached `getBoundingClientRect()`:
  ```ts
  const rect = row.getBoundingClientRect();
  const fromTop = (e.clientY - rect.top) < rect.height / 2;
  ```
- **Sweep surface:** Absolutely positioned child fill (`background: #161922; pointer-events: none; z-index: 0`) animated via **compositor transform only**:
  - Entering from top: `gsap.fromTo(fill, { yPercent: -100 }, { yPercent: 0, duration: 0.28, ease: 'power3.out', overwrite: true })`.
  - Entering from bottom: `yPercent: 100 → 0`.
  - Exiting toward the edge the pointer left from (`yPercent: fromTop ? -100 : 100`, `duration: 0.24, ease: 'power3.out'`).
- **Secondary row feedback:**
  - Title shifts subtly right: `x: 0 → 8px` (`<= 16px` cap).
  - Trailing diagonal arrow `↗` translates `(x: 3px, y: -3px)` in `#FF4D00`.
  - Leading hairline tick (`2px` wide `#FF4D00`) scales vertically `scaleY: 0 → 1`.
- **Touch / focus parity:** Keyboard `:focus-visible` mirrors the active fill state cleanly (no edge detection needed).

### 9.3 Subtle 3D Pointer Tilt with Specular Highlight

Reserved **only** for the hero specimen card and featured flagship cards (`<= 4` visible at once):

- **Bounds (anti-gimmick):** `perspective(1000px)`, maximum tilt **`±3.5°`** (`rotateX`, `rotateY`). Never ship aggressive `12°–15°` gamer tilts.
- **Specular highlight layer:** Positioned absolute overlay (`pointer-events: none; inset: 0; border-radius: inherit; overflow: hidden`) containing a soft oversized radial sheen (`rgba(244, 245, 247, 0.08)` core fading to transparent at `55%`, with optional faint `rgba(255, 77, 0, 0.04)` warm rim).
- **Zero parent style-recalc rule (Rauno / Kowalski):** Move the sheen child directly with `transform: translate3d(px, py, 0)` + `opacity` via `gsap.quickTo()` rather than updating `--mouse-x/--mouse-y` CSS variables on the card container (which invalidates style across all child DOM nodes!).
- **Reset on `pointerleave`:** Return `rotateX: 0, rotateY: 0` smoothly (`0.45s`, `power2.out`) and fade sheen `opacity: 0` (`0.30s`).
- **Reduced motion:** Tilt and sheen completely disabled.

### 9.4 Magnetic Buttons (Primary CTAs & Floating Nav Actions)

Use sparingly — maximum 1–2 primary CTA buttons per section + drawer launch button:

- **Pull math:** Relative to cached button center `(cx, cy)`:
  - Outer shell: `dx = clamp((clientX - cx) * 0.22, -10, 10)`, `dy = clamp((clientY - cy) * 0.22, -10, 10)`.
  - Inner label/icon span: `dx * 0.45`, `dy * 0.45` (creates quiet layered parallax depth inside the button).
- **Engine:** `gsap.quickTo(btn, 'x' | 'y', { duration: 0.28, ease: 'power3.out' })`.
- **Press feedback:** `:active` applies `scale(0.97)` on the button (`110ms var(--ease-ui-out)`). Never exceed `scale(1.03)` on hover.
- **Leave snap-back:** Return to `(0, 0)` with `duration: 0.48, ease: 'elastic.out(1, 0.55)'` (subtle, settles in 1 micro-oscillation) or `power3.out` (`0.38s`) for ultra-serious utility controls.

---

## 10. Accessibility & 60fps Performance Invariants

### 10.1 Frame Budget & Compositor Discipline

- **Frame budget:** `16.67ms` (60Hz) / `8.33ms` (120Hz ProMotion).
- **Allowed animated properties:**
  1. `transform` (`translate3d`, `scale`, `rotate`, `rotateX/Y` — prefer GSAP aliases `x`, `y`, `xPercent`, `yPercent`, `scale`).
  2. `opacity` / GSAP `autoAlpha` (sets `visibility: hidden` at `0` so hidden elements cannot intercept clicks/focus).
  3. **Short-lived `clip-path`** — allowed **only** on the single hero specimen/reveal frame; do **not** scrub `clip-path` across long card grids (triggers paint per frame).
- **Banned animated properties:** `top`, `left`, `right`, `bottom`, `width`, `height`, `margin`, `padding`, `border-width`, `font-size`, `font-weight`, `letter-spacing`, `background-position`, large `filter: blur()` (> 6px), animated SVG `<feTurbulence>` / `<feGaussianBlur>`.
- **`transition: all` is banned.** Always enumerate exact properties (e.g., `transition: transform 0.18s var(--ease-ui-out), opacity 0.18s var(--ease-ui-out), border-color 0.18s var(--ease-ui-out)`).
- **`will-change` discipline:** Never spam `will-change: transform` globally across dozens of cards (VRAM exhaustion & blurry raster text on Safari). Apply only to persistently animated layers (magnetic cursor, active shader canvas, open drawer) or toggle just-in-time on active interaction and clear afterward.
- **Zero layout thrash:** Batch all DOM geometry reads (`getBoundingClientRect()`, `offsetHeight`) on resize/enter, never interleaved with style writes inside a `pointermove` or `scroll` tick.
- **Zero React render-loop coupling:** Never store scroll offset, cursor coordinates, tilt angles, or Lenis velocity in `useState`. Use refs + `gsap.quickTo` + WebGL uniforms directly.

### 10.2 `prefers-reduced-motion: reduce` Contract

Reduced motion does **not** mean broken opacity-0 elements or blank screens. Ship a deliberate, calm variant:

| Feature | Full Motion | `prefers-reduced-motion: reduce` |
| --- | --- | --- |
| Lenis smooth scroll | Enabled (`duration: 1.15`) | Disabled live (`respectReducedMotion: true` → 1:1 native scroll) |
| Preloader shutter | `<= 0.65s` veil lift | Skipped immediately (hero visible at frame 0) |
| Hero & scroll reveals | Line-mask `yPercent` + stagger | Immediate `opacity: 1` (or gentle `0.18s` opacity fade on state changes only) |
| Manifesto scrub | Word-by-word scroll opacity scrub | Static full-contrast `#F4F5F7` text |
| Pinned split-stage | Sticky/pinned cross-fade progression | Normal unpinned stacked cards |
| WebGL2 caustic shader | Continuous `uTime` + pointer drift | Static dark optical radial-gradient fallback (0 RAF loops) |
| Custom cursor / 3D tilt / magnetic CTA | Active on fine pointer | Disabled completely (native cursor, flat cards) |
| Telemetry ticker rail | Continuous velocity-modulated drift | Static horizontal row (or paused wrap) |
| Product drawer | Slide `translate3d(100% → 0)` | Gentle opacity crossfade (`0.18s ease`) |

### 10.3 Focus, Touch, & Progressive Enhancement

- **Focus rings:** Use `box-shadow: 0 0 0 2px #090A0D, 0 0 0 4px #FF4D00` on `:focus-visible` (respects `border-radius` cleanly across browsers).
- **Touch protection:** Gate all hover/cursor/tilt/magnetic CSS & JS with `@media (hover: hover) and (pointer: fine)` and `window.matchMedia('(hover: hover) and (pointer: fine)')`. Remove mobile tap flash cleanly (`-webkit-tap-highlight-color: transparent`) and provide crisp `:active` feedback instead.
- **No-JS / slow-network safety:** Elements should not stay permanently invisible if hydration lags; initialize hidden reveal classes only after JS confirms mount (e.g., `document.documentElement.dataset.motion = 'ready'`).

---

## 11. Wave 2 QA Verification Checklist

Before declaring implementation complete, verify:

- [ ] Static check: kill motion mentally / toggle `prefers-reduced-motion: reduce` — every section renders at full readability with zero stuck `opacity: 0` elements or clipped text.
- [ ] Preloader completes in `<= 0.70s` on first load and skips on repeat session load.
- [ ] DevTools Performance tab (CPU `4×` slowdown): zero layout/paint bars inside Lenis scroll ticks; frame times stay under `16.67ms`.
- [ ] Single RAF loop confirmed: Lenis has `autoRaf: false` and removes the exact same `tick` reference on unmount; no duplicate callbacks on React StrictMode double-mount.
- [ ] `ScrollTrigger.refresh()` runs after `document.fonts.ready` and after project index category filtering.
- [ ] WebGL2 canvas DPR capped (`<= 1.5`), pauses when tab hidden or off-screen, falls back silently if context is unavailable.
- [ ] Zero forbidden clichés present (no purple/indigo, no particle mesh, no grid-line background, no glowing borders, no gradient headline keywords, no pulsing pill above `<h1>`).
- [ ] All tactile pointer features (`cursor`, `tilt`, `magnetic`, `directional sweep`) verified disabled on touch viewports (`(hover: none)`).
- [ ] Drawer sets `data-lenis-prevent`, pauses Lenis, traps/restores focus, and closes instantaneously/interruptibly on `Esc`.
- [ ] `JetBrains Mono` readouts use `tabular-nums`; `#FF4D00` CTAs use `#090A0D` text for WCAG AA contrast.

---

## 12. Primary References Consulted

1. Darkroom Engineering — Lenis (`v1.3.32` README, Ticker sync, `respectReducedMotion`): https://github.com/darkroomengineering/lenis
2. Emil Kowalski — *Great Animations*: https://emilkowal.ski/ui/great-animations
3. Emil Kowalski — *7 Practical Animation Tips*: https://emilkowal.ski/ui/7-practical-animation-tips
4. Emil Kowalski — *Animate Skill* (`emilkowalski/skills` easing & duration tables): https://craftwork.design/skills/emil-animate
5. Rauno Freiberg — *Invisible Details of Interaction Design*: https://rauno.me/craft/interaction-design
6. Rauno Freiberg — *Web Interface Guidelines*: https://interfaces.rauno.me/
7. Hon Tran (Awwwards Jury Member) — *10 Best Award-Winning Websites of 2026*: https://www.hontran.dev/blog/best-award-winning-websites-2026
8. Vucko — *Motion Identity & Brand Motion Systems*: https://vucko.co/
9. GreenSock Official Skills (`gsap-core`, `gsap-scrolltrigger`, `gsap-performance`): https://github.com/greensock/gsap-skills/blob/main/skills/gsap-core/SKILL.md
10. Lusion WebGL2 Architecture Study (shader economy & bare-metal GLSL): https://github.com/DDW-X/lusion.co
11. Active Theory Architecture Study (DOM/WebGL sync & read/write batching): https://github.com/DDW-X/activetheory.net
12. Unseen Studio — *Insights: Casa di Solare* (shader economy & scroll restraint): https://unread.unseen.co/insights-casa-di-solare-8188451ef08a
