# Nullmark Labs (`nullmarklabs.com`)

Motion-animated studio portfolio, open-source tooling index, and official **02 + 06 (`∅ NULLMARK.`)** brand kit for **Nullmark Labs** — the independent software studio and security research lab founded by Aman Kumar (`@nighthawkk`).

- **Live site:** [https://nullmarklabs.com](https://nullmarklabs.com)
- **Support:** `support@nullmarklabs.com`

---

## Highlights

- **Motion-engineered frontend** — React 19, Vite 6, TypeScript, Vanilla CSS (zero Tailwind), `Lenis` + `GSAP ScrollTrigger` driven on a single `requestAnimationFrame` ticker, custom fullscreen-triangle WebGL2 optical caustic backdrop, dual-mass contextual crosshair cursor, and full `prefers-reduced-motion` support.
- **Commercial software showcase (6 local-first tools)** — Sticky desktop split-stage showcase synchronized to scrolling product dossiers, bespoke coded micro-visualizers, and slide-over spec drawers:
  - **VaultPDF** (`vaultpdf.nullmarklabs.com`) — Air-gapped legal & CPA destructive PDF redactor, Batch Bates & local WASM OCR
  - **ShopShield** (`shopshield.nullmarklabs.com`) — Etsy listing compliance scanner & true-profit CSV analyzer
  - **CursorFlow** — Windows + Mac auto-zoom screen recorder with 240Hz spring camera kernel
  - **LocalSOP** — Offline Chrome MV3 step-by-step SOP & QA guide recorder
  - **PrintPack** — Local-first 300 DPI multi-ratio Etsy printable & room mockup studio
  - **BidFast** — Solo US trades Good/Better/Best quote, invoice & job-costing PWA
- **Original open-source index (14 public repos)** — Filterable archive featuring only original, public, non-archived repositories built by `@nighthawkk` (`JNISleuth-MCP`, `SEGraph-Android`, `android-under-the-hood`, `AirExtend`, `pyChainedProxy`, `AudioServer-Voip-Recorder`, `Binary-Kernel-Android-Exploitation-Roadmap`, `closer-ldr`, `nothing-is-safe`, `triagedeck`, `velox-tv-browser`, `beamdrop`, `clipwise`, `nighthawkk.github.io`).
- **Zero-dependency production server** — `server/server.mjs` uses Node 22 built-ins only, handles gzip, immutable `/assets/*` caching, strict path-traversal guards, CSP/security headers, `/health`, `/pricing` (`302 -> /#products`), and route-specific `<title>` + canonical injection on `/privacy`, `/terms`, `/refund`, and `/contact`.
- **Official brand kit (`brand/pack/`)** — Production SVG vectors and high-resolution PNG exports (including transparent RGBA marks, YouTube avatar & safe-area banner, GitHub avatar, favicon, apple-touch-icon, and Open Graph card) in the locked palette: Obsidian `#090A0D`, Surface `#12141A`, Border `#232732`, Ink `#F4F5F7`, Slate `#8E95A5`, Precision Orange `#FF4D00`.

---

## Local Development

```bash
npm install
npm run dev        # http://127.0.0.1:4180
npm run typecheck  # Strict TypeScript check
npm run build      # Typecheck + production Vite bundle into dist/
npm test           # Node built-in server integration tests (10/10)
npm start          # Serve built dist/ via zero-dependency server/server.mjs
```

---

## Cloud Run Deployment

Deployed as a zero-dependency Node 22 service (`--no-build`) with `brand/`, `src/`, `docs/`, and `tests/` excluded via `.gcloudignore`. Run `npm prune --omit=dev` after `npm run build` before uploading.

```bash
npm run build && npm test
npm prune --omit=dev && npm test
```

See [`docs/motion-research.md`](./docs/motion-research.md) for the complete motion architecture and easing/spring specification.

---

*All software, security research, open-source repositories, and media published under Nullmark Labs and `@nighthawkk` are personal and independent of any employer.*
