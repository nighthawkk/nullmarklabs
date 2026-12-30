import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { DIGITAL_PRODUCTS } from '../data/products';
import { STUDIO } from '../data/studio';

export type LegalRoute = '/privacy' | '/terms' | '/refund' | '/contact';

interface LegalPageProps {
  route: LegalRoute;
  onNavigate: (path: string) => void;
}

const EFFECTIVE_DATE = 'December 30, 2026';

const LEGAL_TABS: { route: LegalRoute; label: string }[] = [
  { route: '/privacy', label: 'Privacy Policy' },
  { route: '/terms', label: 'Terms of Service' },
  { route: '/refund', label: 'Refund Policy' },
  { route: '/contact', label: 'Contact & Support' },
];

const ROUTE_META: Record<LegalRoute, { title: string; eyebrow: string; description: string }> = {
  '/privacy': {
    title: 'Privacy Policy',
    eyebrow: 'Legal / Privacy',
    description:
      'Nullmark Labs is built around local-first software architecture. Client documents, recordings, and CSV data stay on your device.',
  },
  '/terms': {
    title: 'Terms of Service',
    eyebrow: 'Legal / Terms',
    description:
      'Terms governing one-time software licenses, acceptable use, intellectual property, and billing through Paddle Billing.',
  },
  '/refund': {
    title: 'Refund Policy',
    eyebrow: 'Legal / Refunds',
    description:
      'Every commercial product sold by Nullmark Labs includes a straightforward 30-day money-back guarantee.',
  },
  '/contact': {
    title: 'Contact & Support',
    eyebrow: 'Support / Direct',
    description:
      'Direct founder support, license recovery, refund requests, and security inquiries for Nullmark Labs products.',
  },
};

export function LegalPage({ route, onNavigate }: LegalPageProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const meta = ROUTE_META[route];
  const productsWithLegal = DIGITAL_PRODUCTS.filter((p) => Boolean(p.legal));

  useEffect(() => {
    document.title = `${meta.title} — ${STUDIO.name}`;
  }, [meta.title]);

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = window.setTimeout(() => setCopiedEmail(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copiedEmail]);

  const handleInternalClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string,
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO.supportEmail);
      setCopiedEmail(true);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <main className="nm-legal" aria-labelledby="legal-heading">
      <div className="nm-legal-wrap">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '28px',
          }}
        >
          <a
            href="/"
            onClick={(event) => handleInternalClick(event, '/')}
            className="nm-legal-back"
            style={{ marginBottom: 0 }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to {STUDIO.name}</span>
          </a>

          <nav
            aria-label="Legal and support pages"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}
          >
            {LEGAL_TABS.map((tab) => {
              const active = tab.route === route;
              return (
                <a
                  key={tab.route}
                  href={tab.route}
                  onClick={(event) => handleInternalClick(event, tab.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`nm-btn nm-btn-sm nm-btn-mono ${active ? 'nm-btn-primary' : 'nm-btn-ghost'}`}
                >
                  <span>{tab.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        <header className="nm-legal-header">
          <span className="nm-section-eyebrow">{meta.eyebrow}</span>
          <h1 id="legal-heading">{meta.title}</h1>
          <p>{meta.description}</p>
          <div className="nm-legal-meta">
            <span>
              Entity: <strong>{STUDIO.name}</strong>
            </span>
            <span>
              Effective: <strong>{EFFECTIVE_DATE}</strong>
            </span>
            <span>
              Merchant of Record: <strong>{STUDIO.merchantOfRecord}</strong>
            </span>
          </div>
        </header>

        <article className="nm-legal-body">
          {route === '/privacy' ? (
            <>
              <section>
                <h2>1. Local-First Data Architecture</h2>
                <p>
                  {STUDIO.name} builds local-first utilities and browser workspaces. When you use
                  our commercial tools (including VaultPDF, ShopShield, CursorFlow, LocalSOP,
                  PrintPack, and BidFast), your files, PDFs, screenshots, CSV statements, quotes,
                  and artwork are processed directly on your own device in browser memory,
                  IndexedDB, or your local desktop runtime.
                </p>
                <p>
                  Air-gapped application workspaces such as{' '}
                  <code>vaultpdf.nullmarklabs.com/app/</code> enforce strict Content Security Policy
                  rules (including <code>connect-src &apos;none&apos;</code>) so user documents
                  cannot be transmitted to external servers during processing.
                </p>
              </section>

              <section>
                <h2>2. Information Collected on This Website</h2>
                <p>
                  <code>nullmarklabs.com</code> does not run third-party advertising trackers,
                  cross-site cookies, or behavioral fingerprinting scripts. Standard web hosting
                  infrastructure (Google Cloud Run) processes temporary request metadata such as IP
                  address, requested path, timestamp, and user-agent string solely for uptime,
                  security, and abuse prevention.
                </p>
                <p>
                  Webfonts are loaded from Google Fonts (<code>fonts.googleapis.com</code> and{' '}
                  <code>fonts.gstatic.com</code>).
                </p>
              </section>

              <section>
                <h2>3. Billing &amp; License Issuance</h2>
                <p>
                  All commercial checkouts are handled by <strong>{STUDIO.merchantOfRecord}</strong>{' '}
                  acting as our authorized Merchant of Record. Payment card details, tax IDs, and
                  billing addresses are collected directly by Paddle under its own privacy policy
                  and never touch {STUDIO.name} servers.
                </p>
                <p>
                  After purchase, Paddle notifies our licensing service so an automated ECDSA P-256
                  signed license key can be delivered from <code>{STUDIO.licenseEmail}</code>. We
                  retain only the minimal transaction reference, purchased tier, and purchaser email
                  required for license delivery, seat verification, fraud prevention, and customer
                  support.
                </p>
              </section>

              <section>
                <h2>4. Support Communications</h2>
                <p>
                  When you email <code>{STUDIO.supportEmail}</code>, we use your message and email
                  address strictly to resolve your technical question, license lookup, or refund
                  request. We do not sell, rent, or share customer contact lists with third parties.
                </p>
              </section>

              <section>
                <h2>5. Your Privacy Rights &amp; Contact</h2>
                <p>
                  Depending on your jurisdiction (including GDPR, CCPA/CPRA, and India&apos;s DPDP
                  Act), you may request access to, correction of, or deletion of personal order
                  correspondence or support emails we hold. Because workspace files live locally on
                  your device, you can export or wipe them anytime inside the application or by
                  clearing browser storage.
                </p>
                <p>
                  Privacy inquiries:{' '}
                  <a href={`mailto:${STUDIO.supportEmail}`}>{STUDIO.supportEmail}</a>.
                </p>
              </section>
            </>
          ) : null}

          {route === '/terms' ? (
            <>
              <section>
                <h2>1. Agreement &amp; Studio Identity</h2>
                <p>
                  These Terms of Service govern your access to <code>nullmarklabs.com</code> and
                  commercial software published by <strong>{STUDIO.name}</strong>, an independent
                  software studio operated by {STUDIO.founder} ({STUDIO.handle}) in{' '}
                  {STUDIO.location}.
                </p>
                <p>{STUDIO.independenceNote}</p>
              </section>

              <section>
                <h2>2. One-Time License Grant</h2>
                <p>
                  Commercial products are sold primarily as <strong>one-time licenses</strong>{' '}
                  rather than recurring subscriptions. Upon completed payment, you receive a
                  non-exclusive, non-transferable license to install and use the purchased edition
                  on the number of devices, shops, or seats specified for your tier.
                </p>
                <p>
                  License keys are cryptographically signed (ECDSA P-256) and delivered from{' '}
                  <code>{STUDIO.licenseEmail}</code>. Commercial resale, sublicensing, or
                  redistribution of license keys or proprietary builds is prohibited.
                </p>
              </section>

              <section>
                <h2>3. Merchant of Record &amp; Taxes</h2>
                <p>
                  Our order process is conducted by our online reseller{' '}
                  <strong>{STUDIO.merchantOfRecord}</strong>. Paddle is the Merchant of Record for
                  all orders, provides customer payment receipts, handles applicable sales tax or
                  VAT, and processes refund payouts.
                </p>
              </section>

              <section>
                <h2>4. Refunds</h2>
                <p>
                  All one-time purchases are covered by our{' '}
                  <a
                    href="/refund"
                    onClick={(event) => handleInternalClick(event, '/refund')}
                  >
                    {STUDIO.guarantee}
                  </a>
                  . See the Refund Policy page for exact request instructions.
                </p>
              </section>

              <section>
                <h2>5. Open-Source Projects &amp; Security Research</h2>
                <p>
                  Public repositories linked from the Open Source Archive remain governed by their
                  respective repository licenses on GitHub. Security proof-of-concepts and research
                  writeups are provided strictly for authorized defensive research, auditing, and
                  educational use.
                </p>
              </section>

              <section>
                <h2>6. Disclaimers &amp; Limitation of Liability</h2>
                <p>
                  Software is provided &ldquo;as is&rdquo; without warranties of merchantability,
                  fitness for a particular purpose, or uninterrupted availability. Users remain
                  responsible for reviewing redacted documents, trademark assessments, tax/quote
                  calculations, and backups before relying on them in production, legal, or
                  commercial filings.
                </p>
                <p>
                  To the maximum extent permitted by applicable law, {STUDIO.name}&apos;s aggregate
                  liability arising from any product purchase is limited to the amount you actually
                  paid for that license.
                </p>
              </section>

              <section>
                <h2>7. Governing Law &amp; Product-Specific Terms</h2>
                <p>
                  These terms are governed by the laws of India, without limiting any mandatory
                  consumer protection rights applicable in your country of residence. Individual
                  products (such as VaultPDF and ShopShield) also publish product-specific policies
                  linked below.
                </p>
              </section>
            </>
          ) : null}

          {route === '/refund' ? (
            <>
              <section>
                <h2>1. 30-Day Money-Back Guarantee</h2>
                <p>
                  We stand behind our engineering. Every commercial software license purchased from{' '}
                  {STUDIO.name} includes a <strong>{STUDIO.guarantee}</strong> from the original
                  purchase date. If a product does not meet your requirements, contact us within 30
                  days for a full refund.
                </p>
              </section>

              <section>
                <h2>2. How to Request a Refund</h2>
                <p>
                  Email <a href={`mailto:${STUDIO.supportEmail}`}>{STUDIO.supportEmail}</a> (or
                  reply directly to your Paddle receipt) with:
                </p>
                <ul>
                  <li>
                    The product name (e.g., VaultPDF, ShopShield, CursorFlow, LocalSOP, PrintPack,
                    or BidFast)
                  </li>
                  <li>Your checkout email address or Paddle Order / Transaction ID</li>
                  <li>A brief optional note on what did not work so we can fix or improve it</li>
                </ul>
              </section>

              <section>
                <h2>3. Processing &amp; Payout Timing</h2>
                <p>
                  We acknowledge and initiate eligible refund requests within{' '}
                  <strong>{STUDIO.responseSla}</strong>. Refunds are issued directly through{' '}
                  <strong>{STUDIO.merchantOfRecord}</strong> back to your original payment method.
                  Depending on your card issuer or bank, funds typically appear within 5–10 business
                  days.
                </p>
              </section>

              <section>
                <h2>4. License Status After Refund</h2>
                <p>
                  Once a refund is completed, the associated license key and upgrade entitlements
                  are deactivated. You may keep any local backups or output files you already
                  generated from your own documents.
                </p>
              </section>
            </>
          ) : null}

          {route === '/contact' ? (
            <>
              <section>
                <h2>Direct Support &amp; Inquiries</h2>
                <p>
                  Support for all {STUDIO.name} products is handled directly by founder{' '}
                  {STUDIO.founder} ({STUDIO.handle}) — no outsourced ticket bots or multi-day
                  escalation queues.
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    padding: '22px 24px',
                    borderRadius: 'var(--nm-radius-md)',
                    border: '1px solid var(--nm-border)',
                    backgroundColor: 'var(--nm-surface)',
                    boxShadow: 'var(--nm-sheen)',
                    marginTop: '6px',
                  }}
                >
                  <span
                    className="nm-mono"
                    style={{ fontSize: '10px', letterSpacing: '0.1em', color: 'var(--nm-muted)' }}
                  >
                    PRIMARY SUPPORT EMAIL
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <a
                      href={`mailto:${STUDIO.supportEmail}`}
                      className="nm-mono"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '1.05rem',
                        color: 'var(--nm-ink)',
                        textDecoration: 'none',
                      }}
                    >
                      <Mail size={16} aria-hidden="true" style={{ color: 'var(--nm-accent)' }} />
                      <span>{STUDIO.supportEmail}</span>
                    </a>
                    <button
                      type="button"
                      className="nm-btn nm-btn-secondary nm-btn-sm nm-btn-mono"
                      onClick={handleCopyEmail}
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div
                    className="nm-mono"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '8px 20px',
                      paddingTop: '12px',
                      borderTop: '1px solid var(--nm-border)',
                      fontSize: '11px',
                      letterSpacing: '0.06em',
                      color: 'var(--nm-slate)',
                    }}
                  >
                    <span>RESPONSE SLA: {STUDIO.responseSla.toUpperCase()}</span>
                    <span>LOCATION: {STUDIO.location.toUpperCase()} (IST / UTC+5:30)</span>
                  </div>
                </div>
              </section>

              <section>
                <h2>Billing &amp; License Delivery</h2>
                <p>
                  Automated license emails are sent from <code>{STUDIO.licenseEmail}</code> after{' '}
                  {STUDIO.merchantOfRecord} confirms checkout. If you did not receive your key,
                  check spam/junk folders first and email <code>{STUDIO.supportEmail}</code> with
                  your Paddle receipt ID for an immediate resend.
                </p>
              </section>

              <section>
                <h2>What to Include for Fast Triage</h2>
                <ul>
                  <li>
                    <strong>Technical issues:</strong> Product name, browser/OS version, and exact
                    error text (never send sensitive client PDFs or private CSV files).
                  </li>
                  <li>
                    <strong>Refunds &amp; billing:</strong> Checkout email address and Paddle
                    transaction ID.
                  </li>
                  <li>
                    <strong>Security reports:</strong> Reproducible steps and affected component.
                  </li>
                </ul>
              </section>

              <section>
                <h2>Independence Statement</h2>
                <p>{STUDIO.independenceNote}</p>
              </section>
            </>
          ) : null}

          {productsWithLegal.length > 0 ? (
            <section aria-label="Product-specific legal policies">
              <h3>Product-Specific Policies</h3>
              <p>
                Individual commercial products maintain dedicated policy pages covering their exact
                runtime architecture, browser extensions, and license tiers.
              </p>
              <div className="nm-legal-products">
                {productsWithLegal.map((product) => {
                  const targetUrl =
                    route === '/privacy'
                      ? product.legal!.privacy
                      : route === '/terms'
                        ? product.legal!.terms
                        : route === '/refund'
                          ? product.legal!.refund
                          : product.legal!.contact;

                  return (
                    <a
                      key={product.id}
                      href={targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'none' }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: '12px',
                        }}
                      >
                        <span
                          className="nm-mono"
                          style={{
                            fontSize: '10px',
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: 'var(--nm-muted)',
                          }}
                        >
                          {product.category}
                        </span>
                        <ArrowUpRight
                          size={15}
                          aria-hidden="true"
                          style={{ color: 'var(--nm-accent)', flexShrink: 0 }}
                        />
                      </div>
                      <strong
                        style={{
                          fontFamily: 'var(--nm-font-display)',
                          fontSize: '1.1rem',
                          fontWeight: 500,
                          color: 'var(--nm-ink)',
                        }}
                      >
                        {product.name} — {meta.title}
                      </strong>
                      <span
                        className="nm-mono"
                        style={{ fontSize: '11px', color: 'var(--nm-slate)', wordBreak: 'break-all' }}
                      >
                        {targetUrl.replace(/^https?:\/\//, '')}
                      </span>
                    </a>
                  );
                })}
              </div>
            </section>
          ) : null}
        </article>
      </div>
    </main>
  );
}
