import { useId } from 'react';

/**
 * Tanya M monogram: a ticket-cut square whose "T" crossbar is cut from
 * diagonal mow stripes (the swath) and whose stem ends in a blade angle.
 */
export function Mark({ className = 'h-10 w-10', tone = 'ember' }) {
  const id = useId().replace(/:/g, '');
  const fill = tone === 'ember' ? '#F26A2E' : tone === 'ink' ? '#13201A' : '#F4EFE6';
  const ink = tone === 'ink' ? '#F4EFE6' : '#13201A';
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`bar-${id}`}>
          <rect x="13" y="14" width="38" height="10" />
        </clipPath>
      </defs>
      <path d="M10 0H54A10 10 0 0 0 64 10V54A10 10 0 0 0 54 64H10A10 10 0 0 0 0 54V10A10 10 0 0 0 10 0Z" fill={fill} />
      <g clipPath={`url(#bar-${id})`} fill={ink}>
        {[7, 16, 25, 34, 43].map((x) => (
          <path key={x} d={`M${x} 24 ${x + 6} 14H${x + 13}L${x + 7} 24Z`} />
        ))}
      </g>
      <path d="M27 27H37V45L27 51Z" fill={ink} />
    </svg>
  );
}

/** Full lockup: mark + wordmark. `stacked` puts the descriptor under the name. */
export default function Logo({ onInk = false, compact = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Mark className={compact ? 'h-9 w-9' : 'h-11 w-11'} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.45rem] font-extrabold tracking-[-0.03em] ${onInk ? 'text-bone' : 'text-ink'}`}>
          Tanya&nbsp;M
        </span>
        {!compact && (
          <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em] ${onInk ? 'text-caliche' : 'text-sage'}`}>
            Lawn care · LLC
          </span>
        )}
      </span>
    </span>
  );
}
