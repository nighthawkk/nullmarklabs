export interface NullmarkMarkProps {
  size?: number;
  reticle?: boolean;
  className?: string;
}

/**
 * Official NULLMARK emblem — Concept 02 (Zero Calibration Reticle).
 * Renders the tick-free bold slashed-null mark at compact sizes (<= 24px)
 * or includes the 4 cardinal crosshair calibration ticks when `reticle` is true.
 */
export function NullmarkMark({
  size = 20,
  reticle = false,
  className,
}: NullmarkMarkProps) {
  if (reticle) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        className={className ? `nm-nullmark-mark ${className}` : 'nm-nullmark-mark'}
        aria-hidden="true"
        focusable="false"
      >
        <rect x="31.2" y="5" width="1.6" height="6" fill="currentColor" />
        <rect x="31.2" y="53" width="1.6" height="6" fill="currentColor" />
        <rect x="5" y="31.2" width="6" height="1.6" fill="currentColor" />
        <rect x="53" y="31.2" width="6" height="1.6" fill="currentColor" />
        <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="4.4" />
        <line x1="17" y1="47" x2="47" y2="17" stroke="var(--nm-accent, #FF4D00)" strokeWidth="4" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className ? `nm-nullmark-mark ${className}` : 'nm-nullmark-mark'}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="16" cy="16" r="9.5" stroke="currentColor" strokeWidth="3.2" />
      <line x1="6.5" y1="25.5" x2="25.5" y2="6.5" stroke="var(--nm-accent, #FF4D00)" strokeWidth="3" />
    </svg>
  );
}

export interface NullmarkWordmarkProps {
  size?: number;
  reticle?: boolean;
  showLabs?: boolean;
}

/**
 * Official NULLMARK horizontal wordmark lockup — Concept 06 (∅ NULLMARK.).
 */
export function NullmarkWordmark({
  size = 20,
  reticle = false,
  showLabs = false,
}: NullmarkWordmarkProps) {
  return (
    <span className="nm-wordmark-lockup">
      <NullmarkMark size={size} reticle={reticle} />
      <span className="nm-wordmark-text">
        {showLabs ? 'NULLMARK LABS' : 'NULLMARK'}
        <span className="nm-brand-dot" aria-hidden="true" />
      </span>
    </span>
  );
}
