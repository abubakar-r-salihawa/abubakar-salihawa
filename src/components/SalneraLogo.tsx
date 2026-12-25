import { useId } from 'react';

interface SalneraMarkProps {
  className?: string;
}

/**
 * SALNERA Brand Mark — Interlocking Dual-Blade "S" Nexus.
 * Two precision-chamfered ribbons in 180° rotational symmetry converge across a
 * 2px negative-space channel, symbolizing the fusion of Marine/Physical Engineering
 * and Applied AI & Financial/Data Systems.
 */
export function SalneraMark({ className = 'w-8 h-8' }: SalneraMarkProps) {
  const uid = useId().replace(/:/g, '');
  const upperGradId = `salnera-upper-${uid}`;
  const lowerGradId = `salnera-lower-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={upperGradId} x1="7" y1="5.5" x2="31.5" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={lowerGradId} x1="8.5" y1="21" x2="33" y2="34.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>

      {/* Upper precision ribbon */}
      <path
        d="M31.5 5.5H14.5C9.8 5.5 7 8.4 7 13.1C7 17.1 9.6 19 14.2 19H25.5L28.5 14.6H15C13.1 14.6 12.1 13.9 12.1 12.6C12.1 11.2 13.1 10 15 10H28.8L31.5 5.5Z"
        fill={`url(#${upperGradId})`}
      />

      {/* Lower precision ribbon (180° rotational symmetry) */}
      <path
        d="M8.5 34.5H25.5C30.2 34.5 33 31.6 33 26.9C33 22.9 30.4 21 25.8 21H14.5L11.5 25.4H25C26.9 25.4 27.9 26.1 27.9 27.4C27.9 28.8 26.9 30 25 30H11.2L8.5 34.5Z"
        fill={`url(#${lowerGradId})`}
      />
    </svg>
  );
}

interface SalneraLogoProps {
  showSubtext?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Full SALNERA horizontal lockup combining SalneraMark with display wordmark.
 */
export function SalneraLogo({
  showSubtext = true,
  compact = false,
  className = '',
}: SalneraLogoProps) {
  return (
    <div className={`inline-flex items-center ${compact ? 'gap-2.5' : 'gap-3'} ${className}`}>
      <SalneraMark
        className={
          compact
            ? 'w-7 h-7 shrink-0'
            : 'w-8 h-8 sm:w-9 sm:h-9 shrink-0 transition-transform duration-300 group-hover:scale-105'
        }
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.16em] text-slate-900 dark:text-slate-100 ${
            compact ? 'text-base' : 'text-base sm:text-lg'
          }`}
        >
          SALNERA
        </span>
        {showSubtext && (
          <span className="font-mono text-[9px] tracking-[0.22em] text-cyan-700 dark:text-cyan-400/90 uppercase mt-0.5">
            AI &amp; Systems
          </span>
        )}
      </div>
    </div>
  );
}
