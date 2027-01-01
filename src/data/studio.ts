export interface StudioPrinciple {
  index: string;
  title: string;
  summary: string;
  spec: string;
}

export interface EcosystemChannel {
  id: string;
  index: string;
  name: string;
  role: string;
  description: string;
  formats: string[];
  url: string;
  handle: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface HeroSpecItem {
  label: string;
  value: string;
}

export interface HeroSpecimenCard {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
  detail: string;
  tag: string;
}

export const STUDIO = {
  name: 'Nullmark Labs',
  brandMark: 'NULLMARK',
  founder: 'Aman Kumar',
  handle: '@nighthawkk',
  location: 'Bengaluru, India',
  domain: 'https://nullmarklabs.com',
  secondaryDomain: 'https://nullmark.dev',
  supportEmail: 'support@nullmarklabs.com',
  licenseEmail: 'licenses@nullmarklabs.com',
  responseSla: '1 business day',
  guarantee: '30-day money-back guarantee',
  merchantOfRecord: 'Paddle Billing',
  independenceNote:
    'All software, security research, open-source repositories, and media published under Nullmark Labs and @nighthawkk are strictly personal and independent of any employer.',
} as const;

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    index: '01',
    title: 'Local-First by Architecture',
    summary:
      'Client files stay inside your browser, extension, or desktop runtime. Workspaces are split from billing portals, backed by IndexedDB, and shipped with SHA-256 checksummed backups.',
    spec: "connect-src 'none' · ZERO CLOUD UPLOADS",
  },
  {
    index: '02',
    title: 'One-Time Ownership',
    summary:
      'Pay once through Paddle Billing and keep working offline. No recurring per-seat SaaS lock-in, no account walls inside the workspace, and a clear 30-day refund window.',
    spec: 'ECDSA P-256 LICENSES · 30-DAY GUARANTEE',
  },
  {
    index: '03',
    title: 'Security-Engineered Internals',
    summary:
      'Built like offensive research tooling: rasterized pixel destruction instead of overlay boxes, 12x12 RGBA mosaic burns, binary header verification, and HMAC-verified webhooks.',
    spec: 'VERIFIED BYTES · FAIL-CLOSED DEFAULTS',
  },
];

export const ECOSYSTEM_CHANNELS: EcosystemChannel[] = [
  {
    id: 'nullmark-media',
    index: '01',
    name: 'NULLMARK',
    role: 'Flagship Lab & Video Channel',
    description:
      'Evidence-first teardowns and hardware/software stress tests pitting marketing claims against packet captures, USB-C watt-hour logs, and thermal telemetry.',
    formats: ['Myth vs. Telemetry', 'BREAKPOINT'],
    url: 'https://nullmarklabs.com',
    handle: '@nullmarklabs',
  },
  {
    id: 'research-blog',
    index: '02',
    name: '0xNIGHTHAWK',
    role: 'Independent Research Blog',
    description:
      'Technical writeups covering Android internals, ARM64 reverse engineering, Binder/SELinux surfaces, and security research notes.',
    formats: ['Android Internals', 'RE Field Notes'],
    url: 'https://nighthawkk.github.io',
    handle: 'nighthawkk.github.io',
  },
  {
    id: 'hackedin60',
    index: '03',
    name: 'HackedIn60',
    role: 'Short-Form Discovery Series',
    description:
      'Concise 60-second breakdowns of real bugs, privacy leaks, and engineering myths feeding deep-dive lab investigations on NULLMARK.',
    formats: ['60s Breakdowns', 'Security Shorts'],
    url: 'https://nullmarklabs.com',
    handle: 'HackedIn60',
  },
  {
    id: 'github-oss',
    index: '04',
    name: '@nighthawkk',
    role: 'Open-Source Code & Tooling',
    description:
      'Public security research tools, MCP bridges, interactive internals atlases, and desktop/TV utilities released directly on GitHub.',
    formats: ['MCP Servers', 'Security Tooling', 'Systems Apps'],
    url: 'https://github.com/nighthawkk',
    handle: 'github.com/nighthawkk',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    handle: '@nighthawkk',
    url: 'https://github.com/nighthawkk',
  },
  {
    label: 'X / Twitter',
    handle: '@Nighthawk0110',
    url: 'https://x.com/Nighthawk0110',
  },
  {
    label: 'LinkedIn',
    handle: 'in/nighthawkk',
    url: 'https://www.linkedin.com/in/nighthawkk/',
  },
  {
    label: 'Research Blog',
    handle: '0xNIGHTHAWK',
    url: 'https://nighthawkk.github.io',
  },
];

export const HERO_TELEMETRY = {
  specStrip: [
    { label: 'COMMERCIAL PRODUCTS', value: '07 LIVE' },
    { label: 'ORIGINAL PUBLIC REPOS', value: '14' },
    { label: 'LICENSE MODEL', value: 'ONE-TIME' },
    { label: 'WORKSPACE STORAGE', value: 'INDEXEDDB' },
    { label: 'LIVE WEB DEMOS', value: '08' },
  ] satisfies HeroSpecItem[],
  specimens: [
    {
      id: 'spec-vaultpdf',
      index: 'LAB-01',
      title: 'VaultPDF',
      subtitle: 'Air-gapped legal & CPA redactor',
      metricLabel: 'WORKSPACE CSP',
      metricValue: "connect-src 'none'",
      detail: 'Rasterize-burn-rebuild + fflate stream forensics',
      tag: 'PRODUCT',
    },
    {
      id: 'spec-jnisleuth',
      index: 'LAB-02',
      title: 'JNISleuth-MCP',
      subtitle: 'ARM64 JNI recovery & MCP bridge',
      metricLabel: 'GITHUB STARS',
      metricValue: '20 ★',
      detail: 'JADX · Ghidra · IDA Pro 9.0 · OLLVM BR X8',
      tag: 'OPEN SOURCE',
    },
    {
      id: 'spec-cursorflow',
      index: 'LAB-03',
      title: 'CursorFlow',
      subtitle: 'Windows + Mac auto-zoom studio',
      metricLabel: 'SPRING KERNEL',
      metricValue: '240 Hz',
      detail: 'WebCodecs H.264 MP4 + GIF89a local export',
      tag: 'PRODUCT',
    },
    {
      id: 'spec-segraph',
      index: 'LAB-04',
      title: 'SEGraph-Android',
      subtitle: 'SELinux & Binder path analysis',
      metricLabel: 'SURFACES',
      metricValue: '5 LAYERS',
      detail: 'SELinux · Binder · ioctl · mounts · DAC',
      tag: 'RESEARCH',
    },
    {
      id: 'spec-localsop',
      index: 'LAB-05',
      title: 'LocalSOP',
      subtitle: 'Offline MV3 SOP & QA recorder',
      metricLabel: 'PIXEL BURN',
      metricValue: '12x12 RGBA',
      detail: '4 exporters: ZIP · Notion · HTML · PDF',
      tag: 'PRODUCT',
    },
  ] satisfies HeroSpecimenCard[],
} as const;

export const TICKER_ITEMS: string[] = [
  'LOCAL-FIRST SOFTWARE',
  'ZERO CLOUD UPLOADS',
  'CONNECT-SRC NONE',
  'ONE-TIME LICENSING',
  'ECDSA P-256 SIGNED',
  '240 HZ SPRING KERNEL',
  '300 DPI JFIF + PHYS',
  '12X12 RGBA REDACTION',
  '144 TRADEMARK RULES',
  'INTEGER-CENT MATH',
  'ARM64 JNI RECOVERY',
  'SELINUX & BINDER GRAPHS',
  'ANDROID 14–16 ATLAS',
  'LIBAUDIOFLINGER HOOKING',
  'ZERO-DEP PROXY CHAINS',
  'NULLMARK LABS',
];
