export type ProjectCategory =
  | 'All'
  | 'Security & RE'
  | 'Systems & Apps'
  | 'Exploit & Education';

export interface GitHubProject {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  stars: number;
  language: string;
  summary: string;
  technicalDetail: string;
  repoUrl: string;
  liveUrl?: string;
  tags: string[];
  cve?: string;
  statusLabel?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Security & RE',
  'Systems & Apps',
  'Exploit & Education',
];

export const GITHUB_PROJECTS: GitHubProject[] = [
  // Flagship 4 Featured Projects
  {
    id: 'jnisleuth-mcp',
    name: 'JNISleuth-MCP',
    category: 'Security & RE',
    featured: true,
    stars: 20,
    language: 'Python',
    summary:
      'Automated Android JNI RegisterNatives recovery, stripped ARM64 .so type reconstruction, OLLVM BR X8 deobfuscator, and MCP bridge for JADX, Ghidra, and IDA Pro 9.0.',
    technicalDetail:
      'Resolves dynamically registered native methods from JNI_OnLoad, lifts obfuscated indirect branches, and exposes structured binary context to LLM workflows through a unified FastMCP interface.',
    repoUrl: 'https://github.com/nighthawkk/JNISleuth-MCP',
    tags: ['ARM64', 'JNI', 'OLLVM', 'MCP', 'Ghidra', 'IDA 9.0'],
    statusLabel: 'FLAGSHIP',
  },
  {
    id: 'segraph-android',
    name: 'SEGraph-Android',
    category: 'Security & RE',
    featured: true,
    stars: 0,
    language: 'Python',
    summary:
      'Graph-based attack-surface mapper for Android internals across SELinux policies, Binder IPC, ashmem/ioctl surfaces, mount namespaces, and DAC permissions.',
    technicalDetail:
      'Models multi-hop privilege escalation and sandbox escape paths with interactive query views and MCP integration for automated policy auditing.',
    repoUrl: 'https://github.com/nighthawkk/SEGraph-Android',
    liveUrl: 'https://nighthawkk.github.io/SEGraph-Android/',
    tags: ['SELinux', 'Binder IPC', 'Graph', 'AOSP', 'MCP'],
    statusLabel: 'FLAGSHIP',
  },
  {
    id: 'android-under-the-hood',
    name: 'android-under-the-hood',
    category: 'Exploit & Education',
    featured: true,
    stars: 2,
    language: 'JavaScript',
    summary:
      'Interactive 3D Manga and color 3D atlas covering Android 14–16 internals, security research, and Perfetto performance analysis.',
    technicalDetail:
      'Ships 144 structured modules, 12 hands-on labs, 18 Bug-Hunt case studies, and 6 free reference PDFs built as an interactive web atlas.',
    repoUrl: 'https://github.com/nighthawkk/android-under-the-hood',
    liveUrl: 'https://nighthawkk.github.io/android-under-the-hood/hub/',
    tags: ['Android 14–16', '3D Atlas', 'Perfetto', 'AOSP'],
    statusLabel: 'FLAGSHIP',
  },
  {
    id: 'airextend',
    name: 'AirExtend',
    category: 'Systems & Apps',
    featured: true,
    stars: 2,
    language: 'TypeScript',
    summary:
      'Open-source wireless secondary monitor for Windows. Turns any iPad, iPhone, Android device, Android TV, or laptop into a 60fps extended display with audio and touch.',
    technicalDetail:
      'Pairs a Windows virtual display pipeline with low-latency WebRTC transport and a browser/PWA receiver requiring no proprietary tablet app store install.',
    repoUrl: 'https://github.com/nighthawkk/AirExtend',
    liveUrl: 'https://nighthawkk.github.io/AirExtend/',
    tags: ['WebRTC', 'Virtual Display', 'PWA', 'Windows'],
    statusLabel: 'FLAGSHIP',
  },

  // Curated Full Index
  {
    id: 'pychainedproxy',
    name: 'pyChainedProxy',
    category: 'Security & RE',
    featured: false,
    stars: 15,
    language: 'Python',
    summary:
      'Zero-dependency pure-Python 3 library for chaining SOCKS4/4a, SOCKS5, Tor, HTTP/HTTPS, and TLS/SSL proxy hops in any order.',
    technicalDetail:
      'Uses ssl.MemoryBIO layering for TLS-in-TLS tunnels, RFC 6125 hostname validation, SHA-256 certificate pinning, IPv4/IPv6 support, and thread-isolated urllib/requests adapters.',
    repoUrl: 'https://github.com/nighthawkk/pyChainedProxy',
    liveUrl: 'https://nighthawkk.github.io/pyChainedProxy/',
    tags: ['SOCKS5', 'TLS-in-TLS', 'PyPI', 'Zero-Dep'],
    statusLabel: 'PYPI PACKAGE',
  },
  {
    id: 'binary-kernel-android-exploitation-roadmap',
    name: 'Binary-Kernel-Android-Exploitation-Roadmap',
    category: 'Exploit & Education',
    featured: false,
    stars: 6,
    language: 'C',
    summary:
      'Structured hands-on roadmap covering binary exploitation, Android internals, and Linux kernel vulnerability labs.',
    technicalDetail:
      'Pairs curated reading paths with reproducible C targets and QEMU-based kernel CVE exercises.',
    repoUrl: 'https://github.com/nighthawkk/Binary-Kernel-Android-Exploitation-Roadmap',
    liveUrl: 'https://nighthawkk.github.io/Binary-Kernel-Android-Exploitation-Roadmap/',
    tags: ['Kernel', 'QEMU', 'Exploitation', 'Labs'],
  },
  {
    id: 'audioserver-voip-recorder',
    name: 'AudioServer-Voip-Recorder',
    category: 'Security & RE',
    featured: false,
    stars: 5,
    language: 'C++',
    summary:
      'Android 14 research tool for real-time uplink/downlink VoIP audio capture by dynamically hooking libaudioflinger.so.',
    technicalDetail:
      'Uses Dobby inline hooking inside mediaserver/audioserver pipelines; tested against WhatsApp, Signal, and Telegram on Android 14.',
    repoUrl: 'https://github.com/nighthawkk/AudioServer-Voip-Recorder',
    tags: ['C++', 'Dobby', 'libaudioflinger', 'Hooking'],
  },
  {
    id: 'closer-ldr',
    name: 'closer-ldr',
    category: 'Systems & Apps',
    featured: false,
    stars: 2,
    language: 'TypeScript',
    summary:
      'Long-distance couples Android app and live PWA built for shared routines across time zones.',
    technicalDetail:
      'Combines a React PWA frontend with Jetpack Compose Android packaging and a live Cloud Run deployment.',
    repoUrl: 'https://github.com/nighthawkk/closer-ldr',
    liveUrl: 'https://closer-ldr-app.cloud.run',
    tags: ['PWA', 'React', 'Jetpack Compose', 'Android'],
    statusLabel: 'LIVE PWA',
  },
  {
    id: 'nothing-is-safe',
    name: 'nothing-is-safe',
    category: 'Exploit & Education',
    featured: false,
    stars: 0,
    language: 'Python',
    summary:
      'Reproducible security labs testing claims around irreversible deletion, visual redaction, side-channels, AI embeddings, and binary remnants.',
    technicalDetail:
      'Demonstrates failure modes across pixelation/blur, crypto traffic timing, audio/video channels, and file metadata alongside hardening patterns.',
    repoUrl: 'https://github.com/nighthawkk/nothing-is-safe',
    liveUrl: 'https://nighthawkk.github.io/nothing-is-safe/',
    tags: ['Side-Channels', 'Redaction', 'Forensics', 'Labs'],
  },
  {
    id: 'triagedeck',
    name: 'triagedeck',
    category: 'Security & RE',
    featured: false,
    stars: 0,
    language: 'JavaScript',
    summary:
      'Local-first Chrome MV3 Side Panel workbench for SOC analysts performing rapid alert triage.',
    technicalDetail:
      'Includes IOC extraction, Safe Links unwrapping, PowerShell deobfuscation, offline email header forensics, and SIEM query generation.',
    repoUrl: 'https://github.com/nighthawkk/triagedeck',
    tags: ['Chrome MV3', 'SOC', 'IOC', 'Offline'],
    statusLabel: 'CHROME MV3',
  },
  {
    id: 'velox-tv-browser',
    name: 'velox-tv-browser',
    category: 'Systems & Apps',
    featured: false,
    stars: 0,
    language: 'Kotlin',
    summary:
      'Zero-ad, open-source Android TV and Google TV browser built for remote navigation and local media playback.',
    technicalDetail:
      'Features a multi-layer ad/popup shield, 60fps D-pad cursor, Media3 cinema player, and local Wi-Fi phone companion.',
    repoUrl: 'https://github.com/nighthawkk/velox-tv-browser',
    tags: ['Kotlin', 'Android TV', 'Media3', 'No-Ads'],
  },
  {
    id: 'beamdrop',
    name: 'beamdrop',
    category: 'Systems & Apps',
    featured: false,
    stars: 0,
    language: 'JavaScript',
    summary:
      'Instant Windows-to-mobile LAN transfer utility with QR pairing, clipboard sync, text snippets, and streaming files.',
    technicalDetail:
      'Transfers files directly over local Wi-Fi via Node.js streaming endpoints without cloud relays or account logins.',
    repoUrl: 'https://github.com/nighthawkk/beamdrop',
    tags: ['LAN', 'QR Pairing', 'Node.js', 'Clipboard'],
  },
  {
    id: 'clipwise',
    name: 'clipwise',
    category: 'Systems & Apps',
    featured: false,
    stars: 0,
    language: 'JavaScript',
    summary:
      'Local-first Chrome extension for surfacing promo codes, live offers, and bank deals with 1-click checkout testing.',
    technicalDetail:
      'Evaluates deal rules client-side inside the browser without shipping full browsing histories to affiliate backends.',
    repoUrl: 'https://github.com/nighthawkk/clipwise',
    tags: ['Chrome MV3', 'Local-First', 'Extensions'],
    statusLabel: 'CHROME MV3',
  },
  {
    id: 'nighthawkk-github-io',
    name: 'nighthawkk.github.io',
    category: 'Exploit & Education',
    featured: false,
    stars: 0,
    language: 'Astro',
    summary:
      'Source for 0xNIGHTHAWK — personal security, exploitation, and reverse engineering research blog.',
    technicalDetail:
      'Static Astro publication hosting deep-dive vulnerability writeups, Android internals notes, and lab guides.',
    repoUrl: 'https://github.com/nighthawkk/nighthawkk.github.io',
    liveUrl: 'https://nighthawkk.github.io',
    tags: ['Astro', 'Research Blog', 'Writeups'],
  },
];
