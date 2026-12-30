import type { ElementType } from 'react';

export interface SplitHeadlineProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  ariaLabel?: string;
  italicLastLine?: boolean;
}

/**
 * Renders clip-masked display headline lines for staggered GSAP yPercent reveals.
 * The heading carries the accessible full label while visual split spans stay aria-hidden.
 */
export function SplitHeadline({
  lines,
  as = 'h1',
  className,
  ariaLabel,
  italicLastLine = false,
}: SplitHeadlineProps) {
  const Tag = as as ElementType;
  const fullLabel = ariaLabel ?? lines.join(' ');

  return (
    <Tag className={className} aria-label={fullLabel}>
      {lines.map((line, idx) => {
        const isLastItalic = italicLastLine && idx === lines.length - 1;
        return (
          <span
            key={`${idx}-${line}`}
            className="nm-split-mask"
            aria-hidden="true"
            style={{
              display: 'block',
              overflow: 'hidden',
              paddingBottom: isLastItalic ? '0.14em' : '0.08em',
              marginBottom: isLastItalic ? '-0.14em' : '-0.08em',
            }}
          >
            <span
              className={`nm-split-line${isLastItalic ? ' nm-serif-accent nm-split-serif' : ''}`}
              style={{
                display: 'block',
              }}
            >
              {line}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
