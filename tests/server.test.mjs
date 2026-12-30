import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import { createAppServer } from '../server/server.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');

function rawRequest(port, rawPath, { method = 'GET', headers = {} } = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        host: '127.0.0.1',
        port,
        path: rawPath,
        method,
        headers,
      },
      (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode ?? 0,
            headers: res.headers,
            bodyBuffer: Buffer.concat(chunks),
            body: Buffer.concat(chunks).toString('utf8'),
          });
        });
      },
    );
    req.on('error', reject);
    req.end();
  });
}

describe('Nullmark Labs production server', () => {
  let server;
  let port;

  before(async () => {
    server = createAppServer();
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const address = server.address();
    port = typeof address === 'object' && address ? address.port : 0;
  });

  after(async () => {
    if (server) {
      await new Promise((resolve, reject) =>
        server.close((err) => (err ? reject(err) : resolve())),
      );
    }
  });

  it('GET /health returns 200 JSON schema with no-store', async () => {
    const res = await rawRequest(port, '/health');
    assert.equal(res.statusCode, 200);
    assert.match(String(res.headers['content-type']), /application\/json/);
    assert.equal(res.headers['cache-control'], 'no-store');
    const json = JSON.parse(res.body);
    assert.deepEqual(json, {
      ok: true,
      app: 'nullmarklabs',
      supportEmail: 'support@nullmarklabs.com',
    });
  });

  it('GET /health respects custom SUPPORT_EMAIL option', async () => {
    const customServer = createAppServer({ supportEmail: 'ops@nullmarklabs.com' });
    await new Promise((resolve) => customServer.listen(0, '127.0.0.1', resolve));
    const customAddress = customServer.address();
    const customPort = typeof customAddress === 'object' && customAddress ? customAddress.port : 0;

    try {
      const res = await rawRequest(customPort, '/health');
      assert.equal(res.statusCode, 200);
      assert.deepEqual(JSON.parse(res.body), {
        ok: true,
        app: 'nullmarklabs',
        supportEmail: 'ops@nullmarklabs.com',
      });
    } finally {
      await new Promise((resolve, reject) =>
        customServer.close((err) => (err ? reject(err) : resolve())),
      );
    }
  });

  it('GET / returns HTML with security headers and canonical URL', async () => {
    const res = await rawRequest(port, '/');
    assert.equal(res.statusCode, 200);
    assert.match(String(res.headers['content-type']), /text\/html/);
    assert.equal(res.headers['cache-control'], 'public, max-age=300');
    assert.equal(res.headers['x-content-type-options'], 'nosniff');
    assert.equal(res.headers['x-frame-options'], 'DENY');
    assert.equal(res.headers['referrer-policy'], 'strict-origin-when-cross-origin');
    assert.equal(
      res.headers['permissions-policy'],
      'camera=(), microphone=(), geolocation=()',
    );
    assert.match(String(res.headers['content-security-policy']), /default-src 'self'/);
    assert.match(String(res.headers['content-security-policy']), /fonts\.googleapis\.com/);
    assert.match(String(res.headers['content-security-policy']), /fonts\.gstatic\.com/);
    assert.match(res.body, /<link rel="canonical" href="https:\/\/nullmarklabs\.com\/" \/>/);
    assert.match(res.body, /<title>Nullmark Labs/);
  });

  it('serves /privacy, /terms, /refund, /contact with route-specific meta tags', async () => {
    const routes = [
      { path: '/privacy', title: 'Privacy Policy — Nullmark Labs', canonical: 'https://nullmarklabs.com/privacy' },
      { path: '/privacy/', title: 'Privacy Policy — Nullmark Labs', canonical: 'https://nullmarklabs.com/privacy' },
      { path: '/terms', title: 'Terms of Service — Nullmark Labs', canonical: 'https://nullmarklabs.com/terms' },
      { path: '/refund', title: 'Refund Policy — Nullmark Labs', canonical: 'https://nullmarklabs.com/refund' },
      { path: '/contact', title: 'Contact &amp; Support — Nullmark Labs', canonical: 'https://nullmarklabs.com/contact' },
    ];

    for (const route of routes) {
      const res = await rawRequest(port, route.path);
      assert.equal(res.statusCode, 200, `expected 200 for ${route.path}`);
      assert.ok(
        res.body.includes(`<title>${route.title}</title>`),
        `expected route-specific title for ${route.path}`,
      );
      assert.ok(
        res.body.includes(`<link rel="canonical" href="${route.canonical}" />`),
        `expected canonical link for ${route.path}`,
      );
    }
  });

  it('GET /pricing redirects 302 to /#products', async () => {
    const res = await rawRequest(port, '/pricing');
    assert.equal(res.statusCode, 302);
    assert.equal(res.headers.location, '/#products');
  });

  it('GET /robots.txt and /sitemap.xml return 200 with expected content types', async () => {
    const robots = await rawRequest(port, '/robots.txt');
    assert.equal(robots.statusCode, 200);
    assert.match(String(robots.headers['content-type']), /text\/plain/);
    assert.match(robots.body, /Sitemap:\s*https:\/\/nullmarklabs\.com\/sitemap\.xml/);

    const sitemap = await rawRequest(port, '/sitemap.xml');
    assert.equal(sitemap.statusCode, 200);
    assert.match(String(sitemap.headers['content-type']), /application\/xml/);
    assert.match(sitemap.body, /https:\/\/nullmarklabs\.com\/privacy/);
    assert.match(sitemap.body, /https:\/\/nullmarklabs\.com\/refund/);
  });

  it('rejects path traversal attempts', async () => {
    const attempts = [
      '/../package.json',
      '/%2e%2e/server/server.mjs',
      '/%2E%2E/package.json',
      '/assets/../../package.json',
      '/..\\package.json',
    ];

    for (const attempt of attempts) {
      const res = await rawRequest(port, attempt);
      assert.ok(
        res.statusCode === 400 || res.statusCode === 403 || res.statusCode === 404,
        `expected rejection for ${attempt}, got ${res.statusCode}`,
      );
      assert.doesNotMatch(res.body, /"name":\s*"nullmarklabs"/);
      assert.doesNotMatch(res.body, /createAppServer/);
    }
  });

  it('returns 404 for unknown assets and routes', async () => {
    const missingAsset = await rawRequest(port, '/assets/nonexistent-chunk.js');
    assert.equal(missingAsset.statusCode, 404);

    const missingRoute = await rawRequest(port, '/does-not-exist');
    assert.equal(missingRoute.statusCode, 404);
  });

  it('sets immutable cache header on /assets/* and gzips compressible responses', async () => {
    const assetsDir = path.join(DIST_DIR, 'assets');
    const files = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
    const jsAsset = files.find((file) => file.endsWith('.js'));
    assert.ok(jsAsset, 'expected at least one built JS asset in dist/assets');

    const res = await rawRequest(port, `/assets/${jsAsset}`, {
      headers: { 'Accept-Encoding': 'gzip' },
    });
    assert.equal(res.statusCode, 200);
    assert.equal(res.headers['cache-control'], 'public, max-age=31536000, immutable');
    assert.equal(res.headers['content-encoding'], 'gzip');
    const inflated = zlib.gunzipSync(res.bodyBuffer).toString('utf8');
    assert.ok(inflated.length > 0);
  });

  it('rejects unsupported HTTP methods with 405', async () => {
    const res = await rawRequest(port, '/health', { method: 'POST' });
    assert.equal(res.statusCode, 405);
    assert.equal(res.headers.allow, 'GET, HEAD');
  });
});
