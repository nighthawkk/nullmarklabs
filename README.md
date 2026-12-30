<div align="center">

<a href="https://nullmarklabs.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./brand/pack/png/lockup-transparent-dark-1600x400.png" />
    <source media="(prefers-color-scheme: light)" srcset="./brand/pack/png/lockup-transparent-light-1600x400.png" />
    <img alt="NULLMARK — Nullmark Labs" src="./brand/pack/png/lockup-transparent-light-1600x400.png" width="440" />
  </picture>
</a>

<p><strong>Local-first software studio &amp; independent security research lab</strong><br />Founded by Aman Kumar (<a href="https://github.com/nighthawkk">@nighthawkk</a>) · Bengaluru, India</p>

<p>
  <a href="https://nullmarklabs.com"><strong>Live Site</strong></a> ·
  <a href="https://nullmarklabs.com/#products">Products</a> ·
  <a href="https://nullmarklabs.com/#open-source">Open Source</a> ·
  <a href="#brand-identity--asset-pack">Brand Kit</a> ·
  <a href="./docs/motion-research.md">Motion Spec</a> ·
  <a href="mailto:support@nullmarklabs.com">Support</a>
</p>

<p>
  <a href="https://nullmarklabs.com"><img src="https://img.shields.io/badge/live-nullmarklabs.com-FF4D00?style=flat-square&labelColor=090A0D" alt="Live Site: nullmarklabs.com" /></a>
  <img src="https://img.shields.io/badge/React_19_+_Vite_6-12141A?style=flat-square" alt="React 19 + Vite 6" />
  <img src="https://img.shields.io/badge/GSAP_+_Lenis-090A0D?style=flat-square" alt="GSAP + Lenis" />
  <img src="https://img.shields.io/badge/WebGL2-090A0D?style=flat-square" alt="WebGL2" />
  <img src="https://img.shields.io/badge/Node_22-Zero--Dep_Server-12141A?style=flat-square&labelColor=090A0D" alt="Node 22 Zero-Dep Server" />
  <img src="https://img.shields.io/badge/Tests-10%2F10_Passing-FF4D00?style=flat-square&labelColor=090A0D" alt="Tests: 10/10 Passing" />
  <img src="https://img.shields.io/badge/Cloud_Run-asia--east1-12141A?style=flat-square&labelColor=090A0D" alt="Cloud Run asia-east1" />
</p>

<br />

<a href="https://nullmarklabs.com">
  <img src="./brand/pack/png/og-card-1200x675.png" alt="Nullmark Labs Showcase" width="880" />
</a>

</div>

---

## Architecture & Motion Craft

The portfolio is engineered like precision instrumentation—zero CSS frameworks, zero runtime server dependencies, and a single deterministic animation loop.

| Layer | Implementation |
| --- | --- |
| **Single-RAF Motion Loop** | `Lenis` (`^1.3.3`) smooth scrolling synchronized to `GSAP 3.13` + `ScrollTrigger` inside [`src/hooks/useLenisGsap.ts`](./src/hooks/useLenisGsap.ts) (no double-RAF jitter). |
| **WebGL2 Optical Backdrop** | Fullscreen-triangle procedural optical caustic shader in [`src/components/AmbientCanvas.tsx`](./src/components/AmbientCanvas.tsx) with DPR capping, off-screen/tab-hidden pause, and zero external textures. |
| **Pure Vanilla CSS Tokens** | Zero Tailwind; modular stylesheets under [`src/styles/`](./src/styles/) (`tokens.css`, `base.css`, `motion.css`, `sections.css`, `legal.css`) enforcing **WCAG AA `5.96:1`** contrast (`#090A0D` ink on `#FF4D00` CTAs). |
| **Sticky Split-Stage Showcase** | Scrolling product dossiers paired with bespoke coded micro-visualizers ([`ProductStageVisual.tsx`](./src/components/ProductStageVisual.tsx)) and `createPortal`-mounted, focus-trapped spec drawers ([`ProductDrawer.tsx`](./src/components/ProductDrawer.tsx)). |
| **Tactile Pointer & Accessibility** | Dual-mass crosshair cursor ([`CustomCursor.tsx`](./src/components/CustomCursor.tsx)), magnetic buttons ([`useMagnetic.ts`](./src/hooks/useMagnetic.ts)), scroll-cleared chips, crisp keyboard focus rings, and full `prefers-reduced-motion` support. |

See [`docs/motion-research.md`](./docs/motion-research.md) for the complete motion architecture, easing curves, and timing hierarchy.

---

## Commercial Products (6 Local-First Tools)

Every commercial tool keeps user files on-device inside isolated browser, extension, or desktop runtimes backed by `IndexedDB` and SHA-256 checksummed backups.

| Product | Category | Core Architecture | Key Spec | One-Time Pricing |
| --- | --- | --- | --- | --- |
| **[VaultPDF](https://vaultpdf.nullmarklabs.com/)** | Legal & CPA PDF Security | Rasterize-burn-rebuild redaction, Batch Bates numbering, offline `tesseract.js v7` OCR, `fflate` stream forensics | `connect-src 'none'` | `$49–$98` |
| **[ShopShield](https://shopshield.nullmarklabs.com/)** | Etsy Compliance & Margin Audit | 144 USPTO mark scanner, 2026 AI checks, local RFC 4180 CSV profit guard, Chrome MV3 companion | `144 marks` | `$39–$79` |
| **[CursorFlow](https://cursorflow-u34y2buotq-de.a.run.app/)** | Screen Recording & Motion | 240Hz damped-spring camera kernel, deterministic Canvas 2D compositor, WebCodecs H.264 MP4 & GIF89a export | `240 Hz` | `$59–$99` |
| **[LocalSOP](https://localsop-u34y2buotq-de.a.run.app/)** | Operations & QA Documentation | Offline Chrome MV3 recorder, irreversible `12×12` RGBA PII mosaic burn, ZIP / Notion / HTML / PDF export | `12×12 RGBA` | `$39–$119` |
| **[PrintPack](https://printpack-app.cloud.run/)** | Digital Art Production | 300 DPI multi-ratio Etsy exporter (`2:3`, `3:4`, `4:5`, `11:14`, ISO A), JFIF/pHYs headers, 8 room mockups | `300 DPI / <20 MB` | `$49–$102` |
| **[BidFast](https://bidfast-app.cloud.run/)** | Field Trades Operations | Offline Good/Better/Best quote builder, 1-click invoicing & job-costing P&L PWA | `Integer cents` | `$49–$97` |

> All commercial licenses are one-time purchases processed by **Paddle Billing** (Merchant of Record) with offline ECDSA P-256 license verification and a **30-day money-back guarantee**.

---

## Original Open-Source Index (14 Public Repositories)

This portfolio indexes **only original, public, non-archived repositories** authored by [`@nighthawkk`](https://github.com/nighthawkk) — zero forks, zero archived projects, and zero private repositories.

### Flagship 4

| Repository | Category | Lang | Stars | Live Demo | Summary |
| --- | --- | --- | ---: | --- | --- |
| **[JNISleuth-MCP](https://github.com/nighthawkk/JNISleuth-MCP)** | Security & RE | Python | 20 | — | Automated Android JNI `RegisterNatives` recovery, stripped ARM64 `.so` type reconstruction, OLLVM `BR X8` deobfuscator & MCP bridge for JADX, Ghidra, and IDA Pro 9.0. |
| **[SEGraph-Android](https://github.com/nighthawkk/SEGraph-Android)** | Security & RE | Python | 0 | [Live Atlas](https://nighthawkk.github.io/SEGraph-Android/) | Graph-based attack-surface mapper across SELinux policies, Binder IPC, `ashmem`/`ioctl`, mount namespaces, and DAC permissions. |
| **[android-under-the-hood](https://github.com/nighthawkk/android-under-the-hood)** | Exploit & Education | JavaScript | 2 | [Live Hub](https://nighthawkk.github.io/android-under-the-hood/hub/) | Interactive 3D Manga & color 3D atlas covering Android 14–16 internals, security research, and Perfetto analysis (144 modules, 12 labs, 18 Bug-Hunts). |
| **[AirExtend](https://github.com/nighthawkk/AirExtend)** | Systems & Apps | TypeScript | 2 | [Live Site](https://nighthawkk.github.io/AirExtend/) | Open-source wireless secondary monitor for Windows turning iPad, iPhone, Android, TV, or laptops into a 60fps extended display with audio & touch via WebRTC. |

### Curated Index (10 Repositories)

| Repository | Category | Lang | Stars | Live / Link | Focus |
| --- | --- | --- | ---: | --- | --- |
| **[pyChainedProxy](https://github.com/nighthawkk/pyChainedProxy)** | Security & RE | Python | 15 | [Docs](https://nighthawkk.github.io/pyChainedProxy/) | Zero-dependency SOCKS4/5, Tor, HTTP & TLS-in-TLS proxy chaining library. |
| **[Binary-Kernel-Android-Exploitation-Roadmap](https://github.com/nighthawkk/Binary-Kernel-Android-Exploitation-Roadmap)** | Exploit & Education | C | 6 | [Live](https://nighthawkk.github.io/Binary-Kernel-Android-Exploitation-Roadmap/) | Hands-on roadmap for binary exploitation, Android internals & QEMU kernel labs. |
| **[AudioServer-Voip-Recorder](https://github.com/nighthawkk/AudioServer-Voip-Recorder)** | Security & RE | C++ | 5 | — | Android 14 VoIP audio capture research via Dobby inline hooking on `libaudioflinger.so`. |
| **[closer-ldr](https://github.com/nighthawkk/closer-ldr)** | Systems & Apps | TypeScript | 2 | [Live PWA](https://closer-ldr-app.cloud.run) | Long-distance couples Android app (Jetpack Compose) and React PWA. |
| **[nothing-is-safe](https://github.com/nighthawkk/nothing-is-safe)** | Exploit & Education | Python | 0 | [Labs](https://nighthawkk.github.io/nothing-is-safe/) | Reproducible labs on deletion claims, visual redaction, side-channels & forensics. |
| **[triagedeck](https://github.com/nighthawkk/triagedeck)** | Security & RE | JavaScript | 0 | — | Local-first Chrome MV3 Side Panel workbench for SOC alert triage. |
| **[velox-tv-browser](https://github.com/nighthawkk/velox-tv-browser)** | Systems & Apps | Kotlin | 0 | — | Zero-ad open-source Android TV / Google TV browser with Media3 cinema player. |
| **[beamdrop](https://github.com/nighthawkk/beamdrop)** | Systems & Apps | JavaScript | 0 | — | Instant Windows-to-mobile LAN file & clipboard transfer with QR pairing. |
| **[clipwise](https://github.com/nighthawkk/clipwise)** | Systems & Apps | JavaScript | 0 | — | Local-first Chrome MV3 extension for promo codes and live checkout offers. |
| **[nighthawkk.github.io](https://github.com/nighthawkk/nighthawkk.github.io)** | Exploit & Education | Astro | 0 | [Blog](https://nighthawkk.github.io) | Source for **0xNIGHTHAWK** — personal security, exploitation & RE research blog. |

---

## Brand Identity & Asset Pack

The locked **02 + 06** identity pairs the **02 · Zero Calibration Reticle (`∅`)** symbol with the **06 · Flagship Wordmark Lockup (`∅ NULLMARK.`)**.

### Color Tokens

| Token | Hex | Role |
| --- | --- | --- |
| `--nm-bg` | `#090A0D` | Obsidian primary background |
| `--nm-surface-deep` | `#0D0F14` | Deep recessed surface |
| `--nm-surface` | `#12141A` | Primary card & panel surface |
| `--nm-surface-raised` | `#161922` | Elevated surface / hover state |
| `--nm-border` | `#232732` | Structural hairline border |
| `--nm-ink` | `#F4F5F7` | Primary high-contrast ink |
| `--nm-slate` | `#8E95A5` | Secondary body copy |
| `--nm-muted` | `#5C6373` | Metadata & tertiary labels |
| `--nm-accent` | `#FF4D00` | Precision Orange accent (CTA ink `#090A0D` — WCAG AA `5.96:1`) |

### Typography Stack

- **Display:** `Syne` (`500–800`) — tight geometric display headlines
- **Editorial Accent:** `Instrument Serif` (italic) — selective tonal contrast
- **UI & Body:** `Plus Jakarta Sans` (`400–700`) — crisp reading & interface controls
- **Telemetry & Specs:** `JetBrains Mono` (`400–600`, `tabular-nums`) — aligned indices, metrics, and code

### Asset Pack Inventory

- **[`brand/pack/svg/`](./brand/pack/svg/)** — 11 production SVGs (`nullmark-icon-micro`, dark/light/transparent reticles & wordmark lockups, `nullmark-og-card`, `nullmark-youtube-banner`).
- **[`brand/pack/png/`](./brand/pack/png/)** — 12 rasterized PNGs including transparent RGBA lockups & reticles, GitHub avatar (`512×512`), YouTube avatar (`800×800`), YouTube safe-area banner (`2560×1440`), Open Graph card (`1200×675`), Apple touch icon (`180×180`), and favicon (`32×32`).
- **[`brand/logos/`](./brand/logos/)** — 6 original logo exploration concepts (`01-datum-slash` through `06-wordmark-lockup`).

---

## Zero-Dependency Production Server

[`server/server.mjs`](./server/server.mjs) serves the built bundle using **Node 22 built-ins only** (`node:http`, `node:fs`, `node:path`, `node:url`, `node:zlib`) — zero runtime npm dependencies.

| Route | Status | Cache-Control | Behavior |
| --- | :---: | --- | --- |
| `GET /` | `200` | `public, max-age=300` | Portfolio SPA with canonical & OG metadata (gzip when `>= 1 KB`) |
| `GET /health` | `200` | `no-store` | JSON health probe (`{"ok":true,"app":"nullmarklabs","supportEmail":"..."}`) |
| `GET /privacy`, `/terms`, `/refund`, `/contact` | `200` | `public, max-age=300` | Per-route `<title>`, `<meta name="description">`, `canonical`, OG & Twitter injection |
| `GET /pricing` | `302` | `no-store` | Redirects to `/#products` |
| `GET /assets/*` | `200` | `public, max-age=31536000, immutable` | Hashed static JS/CSS/font bundles (gzip) |
| `GET /robots.txt`, `/sitemap.xml`, `/favicon.svg`, `/og-image.png`, `/apple-touch-icon.png` | `200` | `public, max-age=300` | Static public assets from `dist/` |

**Hardening & Config:**
- Strict path-traversal & double-encoding guards (`403`), `fs.realpathSync` symlink containment, `405 Method Not Allowed` (only `GET`/`HEAD` permitted).
- Security headers on every response: `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.
- Graceful `SIGTERM`/`SIGINT` shutdown with 5-second drain timeout.
- Runtime environment variables: `PORT` (default `8080`), `HOST` (default `0.0.0.0`), `SUPPORT_EMAIL`, `SHOPSHIELD_URL`, `VAULTPDF_URL`.

---

## Local Development

```bash
npm install
npm run dev        # Vite dev server at http://127.0.0.1:4180
npm run typecheck  # Strict TypeScript check (tsc --noEmit)
npm run build      # Typecheck + production bundle into dist/
npm test           # Node built-in server integration tests (10/10)
npm start          # Serve dist/ via zero-dependency server/server.mjs
```

### Repository Structure

```text
nullmarklabs/
├── brand/
│   ├── logos/          # 6 original logo concept SVGs
│   └── pack/
│       ├── png/        # 12 rasterized PNG exports (avatars, banners, OG, transparent RGBA)
│       └── svg/        # 11 production vector assets
├── docs/
│   └── motion-research.md
├── public/             # Favicon, Apple touch icon, OG card, robots.txt, sitemap.xml
├── server/
│   └── server.mjs      # Zero-dependency Node 22 production server
├── src/
│   ├── components/     # AmbientCanvas, CustomCursor, Navbar, NullmarkMark, ProductDrawer, etc.
│   ├── data/           # products.ts (6 tools), projects.ts (14 repos), studio.ts
│   ├── hooks/          # useLenisGsap.ts, useMagnetic.ts
│   ├── lib/            # motion.ts helpers
│   ├── pages/          # LegalPage.tsx (/privacy, /terms, /refund, /contact)
│   ├── sections/       # Hero, Manifesto, ProductsShowcase, OpenSourceArchive, Ecosystem, Billing, Footer
│   └── styles/         # Pure Vanilla CSS tokens, base, motion, sections & legal styles
└── tests/
    └── server.test.mjs # 10 Node built-in HTTP & security integration tests
```

### Cloud Run Deployment

Deployed as a zero-dependency Node 22 service (`--no-build`) to Google Cloud Run (`asia-east1`). [`.gcloudignore`](./.gcloudignore) excludes `brand/`, `src/`, `docs/`, `tests/`, and `README.md` from upload.

```bash
npm run build && npm test
npm prune --omit=dev && npm test
```

---

## Ecosystem & Independence

- **Studio:** [nullmarklabs.com](https://nullmarklabs.com) · [support@nullmarklabs.com](mailto:support@nullmarklabs.com)
- **GitHub:** [github.com/nighthawkk](https://github.com/nighthawkk)
- **Research Blog:** [0xNIGHTHAWK (`nighthawkk.github.io`)](https://nighthawkk.github.io)
- **X / Twitter:** [@Nighthawk0110](https://x.com/Nighthawk0110)
- **LinkedIn:** [in/nighthawkk](https://www.linkedin.com/in/nighthawkk/)

*All software, security research, open-source repositories, and media published under Nullmark Labs and `@nighthawkk` are strictly personal and independent of any employer.*
