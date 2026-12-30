import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_DIST_DIR = path.resolve(__dirname, '../dist');
const CANONICAL_ORIGIN = 'https://nullmarklabs.com';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const COMPRESSIBLE_EXTS = new Set([
  '.html',
  '.js',
  '.mjs',
  '.css',
  '.json',
  '.svg',
  '.txt',
  '.xml',
  '.webmanifest',
]);

const ROUTE_META = {
  '/': {
    title: 'Nullmark Labs — Local-First Software & Security Research Studio',
    description:
      'Nullmark Labs is the independent software studio and security research lab of Aman Kumar (@nighthawkk). Local-first commercial tools, one-time licenses, Android internals, and open-source reverse-engineering utilities.',
    canonical: `${CANONICAL_ORIGIN}/`,
  },
  '/privacy': {
    title: 'Privacy Policy — Nullmark Labs',
    description:
      'Privacy policy for Nullmark Labs. Local-first software architecture, client-side processing, minimal hosting logs, and Paddle Billing data handling.',
    canonical: `${CANONICAL_ORIGIN}/privacy`,
  },
  '/terms': {
    title: 'Terms of Service — Nullmark Labs',
    description:
      'Terms of Service governing one-time software licenses, acceptable use, Paddle Billing merchant-of-record orders, and independent research tooling from Nullmark Labs.',
    canonical: `${CANONICAL_ORIGIN}/terms`,
  },
  '/refund': {
    title: 'Refund Policy — Nullmark Labs',
    description:
      'Every commercial product from Nullmark Labs includes a 30-day money-back guarantee processed directly through Paddle Billing.',
    canonical: `${CANONICAL_ORIGIN}/refund`,
  },
  '/contact': {
    title: 'Contact & Support — Nullmark Labs',
    description:
      'Direct founder support, license delivery help, refund inquiries, and security contact details for Nullmark Labs.',
    canonical: `${CANONICAL_ORIGIN}/contact`,
  },
};

const CSP_HEADER = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function applySecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Content-Security-Policy', CSP_HEADER);
}

function injectRouteMeta(html, routeMeta) {
  const safeTitle = escapeHtmlText(routeMeta.title);
  const safeDesc = escapeHtmlAttr(routeMeta.description);
  const safeCanonical = escapeHtmlAttr(routeMeta.canonical);

  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${safeDesc}" />`,
  );
  out = out.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${safeCanonical}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${safeCanonical}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${safeTitle}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${safeDesc}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`,
  );
  return out;
}

function hasTraversalSegment(rawPath) {
  if (rawPath.includes('\0') || rawPath.includes('\\')) return true;
  const segments = rawPath.split('/');
  for (const segment of segments) {
    if (segment === '..' || segment === '.') {
      if (segment === '..') return true;
    }
  }
  return false;
}

function sendBuffer(req, res, buffer, { status = 200, contentType, cacheControl, compressible }) {
  applySecurityHeaders(res);
  res.statusCode = status;
  res.setHeader('Content-Type', contentType);
  res.setHeader('Cache-Control', cacheControl);

  const acceptEncoding = String(req.headers['accept-encoding'] ?? '');
  const canGzip = compressible && acceptEncoding.includes('gzip') && buffer.length >= 1024;

  if (compressible) {
    res.setHeader('Vary', 'Accept-Encoding');
  }

  let payload = buffer;
  if (canGzip) {
    payload = zlib.gzipSync(buffer);
    res.setHeader('Content-Encoding', 'gzip');
  }

  res.setHeader('Content-Length', String(payload.length));
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  res.end(payload);
}

function sendText(req, res, status, message, extraHeaders = {}) {
  applySecurityHeaders(res);
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  for (const [key, value] of Object.entries(extraHeaders)) {
    res.setHeader(key, value);
  }
  const buf = Buffer.from(message, 'utf8');
  res.setHeader('Content-Length', String(buf.length));
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  res.end(buf);
}

export function createAppServer(options = {}) {
  const supportEmail = options.supportEmail ?? process.env.SUPPORT_EMAIL ?? 'support@nullmarklabs.com';
  const shopShieldUrl = options.shopShieldUrl ?? process.env.SHOPSHIELD_URL ?? 'https://shopshield.nullmarklabs.com';
  const vaultPdfUrl = options.vaultPdfUrl ?? process.env.VAULTPDF_URL ?? 'https://vaultpdf.nullmarklabs.com';
  const distDir = path.resolve(options.distDir ?? DEFAULT_DIST_DIR);

  const resolveRealDistDir = () => {
    try {
      return fs.realpathSync(distDir);
    } catch {
      return distDir;
    }
  };

  // Expose resolved config on server for observability if desired
  const server = http.createServer((req, res) => {
    const method = (req.method ?? 'GET').toUpperCase();
    if (method !== 'GET' && method !== 'HEAD') {
      sendText(req, res, 405, 'Method Not Allowed', { Allow: 'GET, HEAD' });
      return;
    }

    const rawUrl = req.url ?? '/';
    const qIndex = rawUrl.indexOf('?');
    const rawPathname = qIndex === -1 ? rawUrl : rawUrl.slice(0, qIndex);

    if (rawPathname.includes('\0') || hasTraversalSegment(rawPathname)) {
      sendText(req, res, 403, 'Forbidden');
      return;
    }

    let decodedPathname;
    try {
      decodedPathname = decodeURIComponent(rawPathname);
    } catch {
      sendText(req, res, 400, 'Bad Request');
      return;
    }

    if (hasTraversalSegment(decodedPathname)) {
      sendText(req, res, 403, 'Forbidden');
      return;
    }

    // Check double-encoded traversal attempts safely
    try {
      const doubleDecoded = decodeURIComponent(decodedPathname);
      if (hasTraversalSegment(doubleDecoded)) {
        sendText(req, res, 403, 'Forbidden');
        return;
      }
    } catch {
      // Single-decoded valid path containing literal '%' (e.g. %25)
    }

    // Normalize trailing slash (keep '/' as '/')
    const normalizedPath =
      decodedPathname.length > 1 && decodedPathname.endsWith('/')
        ? decodedPathname.slice(0, -1)
        : decodedPathname;

    // 1. Health endpoint
    if (normalizedPath === '/health') {
      const body = Buffer.from(
        JSON.stringify({
          ok: true,
          app: 'nullmarklabs',
          supportEmail,
        }),
        'utf8',
      );
      sendBuffer(req, res, body, {
        status: 200,
        contentType: 'application/json; charset=utf-8',
        cacheControl: 'no-store',
        compressible: false,
      });
      return;
    }

    // 2. Pricing redirect
    if (normalizedPath === '/pricing') {
      applySecurityHeaders(res);
      res.statusCode = 302;
      res.setHeader('Location', '/#products');
      res.setHeader('Cache-Control', 'no-store');
      res.end();
      return;
    }

    // 3. SPA routes with per-route SEO meta injection
    const routeMeta = ROUTE_META[normalizedPath];
    if (routeMeta) {
      const indexPath = path.join(distDir, 'index.html');
      let html;
      try {
        html = fs.readFileSync(indexPath, 'utf8');
      } catch {
        sendText(req, res, 503, 'Application build missing. Run npm run build.');
        return;
      }

      const rendered = injectRouteMeta(html, routeMeta)
        .replaceAll('support@nullmarklabs.com', escapeHtmlText(supportEmail))
        .replaceAll('https://shopshield.nullmarklabs.com', escapeHtmlAttr(shopShieldUrl))
        .replaceAll('https://vaultpdf.nullmarklabs.com', escapeHtmlAttr(vaultPdfUrl));

      sendBuffer(req, res, Buffer.from(rendered, 'utf8'), {
        status: 200,
        contentType: 'text/html; charset=utf-8',
        cacheControl: 'public, max-age=300',
        compressible: true,
      });
      return;
    }

    // 4. Static files from dist/ with strict path-traversal & symlink guard
    const relPath = decodedPathname.replace(/^\/+/, '');
    if (!relPath) {
      sendText(req, res, 404, 'Not Found');
      return;
    }

    const candidatePath = path.resolve(distDir, relPath);
    if (candidatePath !== distDir && !candidatePath.startsWith(distDir + path.sep)) {
      sendText(req, res, 403, 'Forbidden');
      return;
    }

    let realPath;
    let stat;
    try {
      realPath = fs.realpathSync(candidatePath);
      const realDist = resolveRealDistDir();
      if (realPath !== realDist && !realPath.startsWith(realDist + path.sep)) {
        sendText(req, res, 403, 'Forbidden');
        return;
      }
      stat = fs.statSync(realPath);
    } catch {
      sendText(req, res, 404, 'Not Found');
      return;
    }

    if (!stat.isFile()) {
      sendText(req, res, 404, 'Not Found');
      return;
    }

    const ext = path.extname(realPath).toLowerCase();
    const contentType = MIME_TYPES[ext] ?? 'application/octet-stream';
    const isHashedAsset = normalizedPath.startsWith('/assets/');
    const cacheControl = isHashedAsset
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=300';

    let fileBuf;
    try {
      fileBuf = fs.readFileSync(realPath);
    } catch {
      sendText(req, res, 500, 'Internal Server Error');
      return;
    }

    sendBuffer(req, res, fileBuf, {
      status: 200,
      contentType,
      cacheControl,
      compressible: COMPRESSIBLE_EXTS.has(ext),
    });
  });

  return server;
}

const isMainModule =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isMainModule) {
  const port = Number.parseInt(process.env.PORT ?? '8080', 10);
  const host = process.env.HOST ?? '0.0.0.0';
  const server = createAppServer();

  server.listen(port, host, () => {
    console.log(`[nullmarklabs] listening on http://${host}:${port}`);
  });

  const shutdown = (signal) => {
    console.log(`[nullmarklabs] received ${signal}, shutting down`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 5000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}
