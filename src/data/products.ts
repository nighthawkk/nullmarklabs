export interface ProductTier {
  label: string;
  price: string;
  note: string;
}

export interface ProductLegalLinks {
  terms: string;
  privacy: string;
  refund: string;
  contact: string;
}

export interface DigitalProduct {
  id: 'vaultpdf' | 'shopshield' | 'layerlab' | 'cursorflow' | 'localsop' | 'printpack' | 'bidfast';
  index: string;
  name: string;
  category: string;
  audience: string;
  tagline: string;
  summary: string;
  priceBadge: string;
  priceCadence?: string;
  liveUrl: string;
  appPathLabel: string;
  status: 'LIVE' | 'PWA + DESKTOP' | 'EXTENSION + WEB' | 'PHYSICAL + STL';
  architecture: string[];
  highlights: string[];
  tiers: ProductTier[];
  stack: string[];
  metricLabel: string;
  metricValue: string;
  accentDetail: string;
  legal?: ProductLegalLinks;
}

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    id: 'vaultpdf',
    index: '01',
    name: 'VaultPDF',
    category: 'Legal & CPA PDF Security',
    audience: 'Law firms, solo attorneys, paralegals & CPAs',
    tagline: 'Destructive PDF redaction, batch Bates numbering & offline OCR.',
    summary:
      'Runs a rasterize-burn-rebuild pipeline inside an isolated browser workspace enforced with literal connect-src \'none\'. Source text layers, metadata, form fields, annotations, and FlateDecode remnants are stripped and verified before export.',
    priceBadge: '$49–$98',
    liveUrl: 'https://vaultpdf.nullmarklabs.com/',
    appPathLabel: 'vaultpdf.nullmarklabs.com/app/',
    status: 'LIVE',
    architecture: [
      'Dual-entrypoint MPA isolates billing on / from the air-gapped /app/ workspace',
      'Rasterize-burn-rebuild pipeline: pdfjs-dist Canvas render, 2px-bleed opaque burn, clean pdf-lib rebuild',
      'Post-redaction forensic verifier scans text layers, raw bytes, and fflate.unzlibSync FlateDecode streams',
      'Locally bundled tesseract.js v7 English OCR assets with zero external CDN requests',
      'IndexedDB persistence with SHA-256 checksummed JSON backups and atomic rollback',
    ],
    highlights: [
      'Line-reconstructed PII detector handles split PDF text runs (SSN, IRS EIN, Luhn cards, ABA routing)',
      'Batch Bates numbering with 6 positions and 5 litigation, IRS, M&A, FOIA, and CPA presets',
      'Merge, reorder, rotate, split, burst-all ZIP, and 3-level offline compression with byte-savings reporting',
      'Exports Redaction Audit Certificate PDFs and FRCP Rule 26(b)(5) Privilege Log CSV/PDF',
      'ECDSA P-256 signed VPPDL licenses via Paddle Billing with offline workstation execution',
    ],
    tiers: [
      { label: 'Solo Core', price: '$49', note: '1 device, one-time license' },
      { label: 'Core', price: '$59', note: '2 devices, one-time license' },
      { label: 'Compliance Pack', price: '+$29', note: '5 Bates industry presets & privilege logs' },
      { label: '5-Seat Firm Upgrade', price: '+$39', note: 'Expands license cap to 5 devices' },
      { label: 'Complete Firm Bundle', price: '$98', note: 'All modules included, 5 devices' },
    ],
    stack: ['React 19', 'TypeScript 5.9', 'pdfjs-dist', 'pdf-lib', 'tesseract.js v7', 'fflate', 'IndexedDB'],
    metricLabel: 'WORKSPACE CSP',
    metricValue: "connect-src 'none'",
    accentDetail: 'Verifiable air-gapped redaction with in-browser stream forensics',
    legal: {
      terms: 'https://vaultpdf.nullmarklabs.com/terms',
      privacy: 'https://vaultpdf.nullmarklabs.com/privacy',
      refund: 'https://vaultpdf.nullmarklabs.com/refund',
      contact: 'https://vaultpdf.nullmarklabs.com/contact',
    },
  },
  {
    id: 'shopshield',
    index: '02',
    name: 'ShopShield',
    category: 'Etsy Compliance & Margin Audit',
    audience: 'US & international Etsy sellers and agencies',
    tagline: 'USPTO trademark scanning, AI-disclosure checks & CSV profit audits.',
    summary:
      'Catches high-enforcement trademark terms, validates 2026 Etsy Creativity Standards disclosures, and reconciles Monthly Statement plus Sold Order CSVs locally in the browser with no Etsy OAuth tokens or monthly fees.',
    priceBadge: '$39–$79',
    liveUrl: 'https://shopshield.nullmarklabs.com/',
    appPathLabel: 'shopshield.nullmarklabs.com/app/',
    status: 'EXTENSION + WEB',
    architecture: [
      'Client-side RFC 4180 CSV parser joins Monthly Statements and Orders by Order ID locally',
      'Local trademark engine combines exact, de-obfuscated, guarded Levenshtein, and phonetic matching',
      'Loadable Chrome MV3 companion extension hands listings to /app/#scan=<base64url> offline',
      'IndexedDB store (shopshield_local_db) with SHA-256 backup verification and corruption rollback',
      'ECDSA P-256 signed SSPDL licenses with 7-day offline revalidation grace',
    ],
    highlights: [
      '144 curated high-enforcement USPTO marks including obfuscations (D1sney, v3lcro, pop-socket)',
      'Title (<=140 char), 13-tag duplicate/stuffing, and 2026 AI-disclosure self-attestation checks',
      'Deterministic 0–100 safety score, 1-click safe rewrite, and pdf-lib Compliance Audit export',
      'Attributes listing, transaction (6.5%), processing (3%+$0.25), shipping, and 12–15% Offsite Ads fees',
      'Optional custom watchlist CRUD plus 5 editable Etsy IP Appeal & DMCA 512(g) Counter-Notice templates',
    ],
    tiers: [
      { label: 'Solo Core', price: '$39', note: '1 shop, 1 device, one-time' },
      { label: 'Core', price: '$49', note: '1 shop, 2 devices (web + extension)' },
      { label: 'Watchlist & IP Library', price: '+$24', note: 'Custom marks + 5 appeal/DMCA templates' },
      { label: '5-Shop Agency Pack', price: '+$29', note: '5 shops, 5 devices' },
      { label: 'Complete Bundle', price: '$79', note: 'All modules, 5 shops, 5 devices' },
    ],
    stack: ['React 19', 'TypeScript 5.9', 'Chrome MV3', 'PapaParse', 'pdf-lib', 'IndexedDB'],
    metricLabel: 'TRADEMARK RULES',
    metricValue: '144 marks',
    accentDetail: 'Zero Etsy OAuth risk · replaces $89/mo recurring seller stacks',
    legal: {
      terms: 'https://shopshield.nullmarklabs.com/terms',
      privacy: 'https://shopshield.nullmarklabs.com/privacy',
      refund: 'https://shopshield.nullmarklabs.com/refund',
      contact: 'https://shopshield.nullmarklabs.com/contact',
    },
  },
  {
    id: 'layerlab',
    index: '03',
    name: 'LayerLab by Nullmark',
    category: 'Custom 3D-Printed Objects',
    audience: 'Indian desk-setup builders, Bengaluru startups, cafes & global STL makers',
    tagline: 'Original-design backlit desk marquees, weighted nameplates & B2B QR stands.',
    summary:
      'Physical desk hardware line printed to order on a dual-nozzle Bambu Lab X2D AMS Combo in Bengaluru using Numakers PLA+ and dried PETG-HS. Physical India orders are billed in INR via UPI/Razorpay under Hacked In 60 (GST), with global digital STL packs sold via Gumroad.',
    priceBadge: '₹749–₹2,199',
    priceCadence: 'made to order · India',
    liveUrl: 'https://layers.nullmarklabs.com/',
    appPathLabel: 'layers.nullmarklabs.com/',
    status: 'PHYSICAL + STL',
    architecture: [
      '100% original support-free CAD engineered for the 235.5x256 mm dual-nozzle X2D envelope',
      'Pre-batched weighted bodies paired with flush Textured-PEI custom faceplates',
      'Strictly low-voltage 5V DC USB LED kits on illuminated pieces (zero 230V AC mains wiring)',
      'Zero-dependency Node 22 storefront with authoritative INR pricing & Resend quote intake',
    ],
    highlights: [
      '10 original-IP objects: GlowPlate Marquee, SeekBar Buddy, NullBlock, ScanSlab QR & FlexiRoute',
      'B2B GST tax invoices (HSN 39269099 / 9405 / SAC 9988) billed separately under Hacked In 60',
      'Honest 24-hour human-sliced quotes for custom STL/3MF/STEP files (no fake browser calculators)',
      'Global STL/3MF digital downloads distributed separately via Gumroad & Cults3D',
    ],
    tiers: [
      { label: 'ScanSlab UPI / Wi-Fi QR', price: '₹749', note: 'Glare-free matte dual-color counter stand' },
      { label: 'NullBlock Desk Nameplate', price: '₹799', note: 'Steel-weighted base + magnetic flush plate' },
      { label: 'SeekBar Buddy Toy', price: '₹999', note: 'Original Sliding Seekbar IP + 2 mascot tokens' },
      { label: 'GlowPlate 5V Marquee', price: '₹1,499', note: 'Flush backlit desk sign with 5V USB dimmer' },
      { label: 'Custom PETG-HS Print', price: '₹8/g floor', note: '₹399 ex-GST MOV + human Bambu Studio quote' },
    ],
    stack: ['Bambu Lab X2D', 'Numakers PLA+ / PETG-HS', 'Fusion 360', 'OpenSCAD', 'Node 22', 'Razorpay / UPI'],
    metricLabel: 'HARDWARE LINE',
    metricValue: '10 Original SKUs',
    accentDetail: 'Physical INR billing via Hacked In 60 (GST) · Global STLs via Gumroad',
    legal: {
      terms: 'https://layers.nullmarklabs.com/terms',
      privacy: 'https://layers.nullmarklabs.com/privacy',
      refund: 'https://layers.nullmarklabs.com/returns',
      contact: 'https://layers.nullmarklabs.com/contact',
    },
  },
  {
    id: 'cursorflow',
    index: '04',
    name: 'CursorFlow',
    category: 'Screen Recording & Motion',
    audience: 'Product engineers, indie makers & demo creators',
    tagline: '240Hz spring-physics auto-zoom screen recorder for Windows & Mac.',
    summary:
      'Local-first screen studio engineered as a one-time, cross-platform alternative to Mac-only subscription recorders. Combines a fixed-timestep spring camera kernel with hardware/software WebCodecs MP4 and GIF89a export.',
    priceBadge: '$59–$99',
    liveUrl: 'https://cursorflow-u34y2buotq-de.a.run.app/',
    appPathLabel: 'cursorflow-u34y2buotq-de.a.run.app/app/',
    status: 'PWA + DESKTOP',
    architecture: [
      'Second-order damped harmonic oscillator (a = -k(x - target) - cv) integrated at dt = 1/240s',
      'Shared deterministic Canvas 2D compositor drives live preview and final render frame-for-frame',
      'WebCodecs VideoEncoder H.264 + mp4-muxer export with VideoFrame.close() backpressure handling',
      'Electron desktop wrapper (NSIS/Portable Windows, DMG/ZIP macOS) with native input hooks',
      'Zero-tracker /app/ PWA workspace plus SHA-256 checksummed IndexedDB project backups',
    ],
    highlights: [
      'Automatic click-cluster zoom keyframes with strict [0, 1] viewport boundary clamping',
      '16:9 widescreen, 9:16 vertical Reels (cursor horizontal framing), and 1:1 square presets',
      '12 procedural 4K studio wallpapers, window chrome, click ripples, Webcam PiP, and Keystroke HUD',
      'Built-in 6-second synthetic SaaS workflow demo and local .mp4/.webm clip import',
      'Pure-JS gifenc 256-color GIF89a export alongside local H.264 MP4 rendering',
    ],
    tiers: [
      { label: 'Standard', price: '$59', note: 'Windows + macOS, one-time license' },
      { label: '5-Device Pro', price: '$99', note: '5 seats, 4K60 team license' },
      { label: 'Pro Motion & Outro Pack', price: '+$29', note: '6 motion profiles, branded outros & 4K packs' },
    ],
    stack: ['React 19', 'TypeScript 5.9', 'Electron', 'WebCodecs', 'mp4-muxer', 'gifenc', 'Canvas 2D'],
    metricLabel: 'CAMERA KERNEL',
    metricValue: '240 Hz',
    accentDetail: 'Windows + Mac · replaces $108/yr/seat cloud screen recorders',
  },
  {
    id: 'localsop',
    index: '05',
    name: 'LocalSOP',
    category: 'Operations & QA Documentation',
    audience: 'Ops teams, QA engineers, agencies & security-conscious orgs',
    tagline: 'Offline Chrome MV3 SOP recorder with irreversible PII pixelation.',
    summary:
      'Captures step-by-step browser guides entirely on-device, destroys detected secrets directly in RGBA pixel buffers before PNG encoding, and exports to four portable formats with zero cloud screenshot uploads.',
    priceBadge: '$39–$119',
    liveUrl: 'https://localsop-u34y2buotq-de.a.run.app/',
    appPathLabel: 'localsop-u34y2buotq-de.a.run.app/app/',
    status: 'EXTENSION + WEB',
    architecture: [
      'Stateless-safe MV3 service worker (chrome.storage.session) with 550ms rate-limited capture queue',
      'Capture-phase Shadow DOM (composedPath()) listener suppresses password values at source',
      'Viewport DOM PII scanner via Range.getClientRects() paired with regex/Luhn text scrubbing',
      'Irreversible 12x12 mosaic pixelation burned directly into raw RGBA buffers before PNG output',
      'IndexedDB workspace (localsop_local_db) with atomic SHA-256 backup restore',
    ],
    highlights: [
      'Detects emails, API keys (sk_live_, ghp_, AKIA, JWT, Bearer), SSNs, Luhn cards, and passwords',
      'Empirical DPR-scaled Smart Crop with target highlight rings and clamped numbered callouts',
      'Markdown + Images ZIP export via fflate (guide.md + step-XX.png)',
      'Notion-ready rich clipboard paste plus standalone offline HTML (zero external http(s) tags)',
      'Branded multi-page pdf-lib PDF export with WinAnsi sanitization and QA checklist summaries',
    ],
    tiers: [
      { label: 'Personal', price: '$39', note: '1 seat, MV3 extension + offline studio' },
      { label: '5-Seat Agency', price: '$119', note: '5 seats, one-time license' },
      { label: 'White-Label & QA Pack', price: '+$24', note: 'Custom footer branding & QA checklists' },
    ],
    stack: ['React 19', 'TypeScript 5.9', 'Chrome MV3', 'fflate', 'pdf-lib', 'IndexedDB'],
    metricLabel: 'PII REDACTION',
    metricValue: '12x12 RGBA',
    accentDetail: 'Replaces $780–$1,740/yr per-seat cloud SOP recorders',
  },
  {
    id: 'printpack',
    index: '06',
    name: 'PrintPack',
    category: 'Digital Art Production',
    audience: 'Etsy printable wall-art sellers & illustrators',
    tagline: 'Batch 300 DPI multi-ratio exporter, room mockups & <20 MB Etsy ZIPs.',
    summary:
      'Turns one high-resolution artwork into all five standard Etsy print ratios with verified binary 300 DPI headers, procedural interior room mockups, a branded printing guide PDF, and auto-split ZIP archives strictly under 20 MB.',
    priceBadge: '$49–$102',
    liveUrl: 'https://printpack-app.cloud.run/',
    appPathLabel: 'printpack-app.cloud.run/app/',
    status: 'LIVE',
    architecture: [
      'Sequential single-ratio Canvas rendering releases backing stores immediately after encoding',
      'Binary JPEG JFIF APP0 (300x300 DPI) and PNG pHYs (11811 px/m, CRC32) header writer & verifier',
      'Adaptive JPEG optimizer (0.92 down to 0.80, fallback 0.72) keeps print metadata intact',
      'First-Fit Decreasing fflate splitter enforces <20,000,000 bytes per archive and <=5 files',
      'Dual-entrypoint Vite MPA separating / preview from tracker-free /app/ PWA workspace',
    ],
    highlights: [
      'Exact 300 DPI tables: 2:3 (up to 7200x10800), 3:4, 4:5, 11:14, ISO A1–A3, plus 5:7 & US Letter',
      'Per-ratio effective DPI traffic-light grading (>=300 green, 150–299 amber, <150 red)',
      '8 procedural interior mockup scenes (4 core + 4 pack) with 5 frame finishes & mat controls',
      'Dynamic branded US Letter "How to Print" PDF matching only enabled ratios and GSM advice',
      '3 built-in procedural Canvas 2D artworks for instant offline testing without stock URLs',
    ],
    tiers: [
      { label: 'Core', price: '$49', note: '5 Etsy 300 DPI ratios + 4 room scenes' },
      { label: 'Frame & Room Pack', price: '+$24', note: '4 additional interior mockup scenes' },
      { label: 'Commercial & Presets', price: '+$29', note: 'Commercial license & niche presets' },
    ],
    stack: ['React 19', 'TypeScript 5.9', 'Canvas 2D', 'fflate', 'pdf-lib', 'IndexedDB'],
    metricLabel: 'PACKAGING SPEC',
    metricValue: '300 DPI / <20 MB',
    accentDetail: 'Verified binary JFIF/pHYs headers with automatic multi-part splitting',
  },
  {
    id: 'bidfast',
    index: '07',
    name: 'BidFast',
    category: 'Field Trades Operations',
    audience: 'Solo US handymen, lawn, cleaning, painting & repair pros',
    tagline: 'Good/Better/Best quote builder, invoicing & job-costing P&L PWA.',
    summary:
      'Mobile-first offline PWA replacing $79–$189/mo contractor software and brittle spreadsheets. Uses integer-cent arithmetic for 3-tier quotes, 1-click invoice conversion, partial payment tracking, and real job-margin variance.',
    priceBadge: '$49–$97',
    liveUrl: 'https://bidfast-app.cloud.run/',
    appPathLabel: 'bidfast-app.cloud.run/app/',
    status: 'LIVE',
    architecture: [
      'Exact integer-cent arithmetic prevents floating-point rounding drift across tax and discounts',
      'Offline-first PWA backed by IndexedDB with SHA-256 checksummed JSON backup/restore',
      'Client-side pdf-lib generator builds branded quotes, invoices, and contractor forms locally',
      'Runtime-agnostic HMAC-SHA256 webhook handler (Paddle, Dodo, Polar) for license verification',
    ],
    highlights: [
      '40 preloaded labor and material defaults across 5 US residential trades',
      '60-second Good/Better/Best builder with proportional tax, Labor Tax toggle & Margin Guard',
      '1-click quote-to-invoice conversion with sequential INV-YYYY-NNNN IDs and payment ledger',
      'Job-Costing P&L tracks estimated vs. actual hours, overhead, and flags <20% margin jobs',
      'Optional 4 autofill templates: Service Agreement, Change Order, Checklist & Lien Waiver',
    ],
    tiers: [
      { label: 'Core', price: '$49', note: 'Quotes, invoices, pricebook & P&L PWA' },
      { label: 'Printable Trade Toolkit', price: '+$19', note: '4 autofill contractor agreements & waivers' },
      { label: 'Multi-Crew Pack', price: '+$29', note: 'Multi-crew estimating & tracking pack' },
    ],
    stack: ['React 19', 'TypeScript 5.9', 'Vite 8', 'pdf-lib', 'IndexedDB', 'PWA'],
    metricLabel: 'ARITHMETIC',
    metricValue: 'Integer cents',
    accentDetail: 'Replaces $79–$189/mo field-service SaaS subscriptions',
  },
];
