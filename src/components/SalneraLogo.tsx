import { useId } from 'react';

interface SalneraMarkProps {
  className?: string;
}

/**
 * Personal geometric "AS" monogram for Abubakar Rabiu Salihawa's portfolio.
 * Intentionally distinct from SALNERA's corporate Sovereign Seal emblem.
 */
export function SalneraMark({ className = 'w-8 h-8' }: SalneraMarkProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `as-mono-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${gradId})`} />
      {/* Sculpted geometric "A" */}
      <path
        d="M11 29L18.5 11H21.5L29 29"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.2 23H25.8"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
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
 * Personal portfolio horizontal lockup for Abubakar Salihawa.
 */
export function SalneraLogo({
  showSubtext = true,
  compact = false,
  className = '',
}: SalneraLogoProps) {
  return (
    <div className={`inline-flex items-center ${compact ? 'gap-2.5' : 'gap-2.5 sm:gap-3'} ${className}`}>
      <SalneraMark
        className={
          compact
            ? 'w-7 h-7 shrink-0'
            : 'w-8 h-8 shrink-0 transition-transform duration-300 group-hover:scale-105'
        }
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.06em] text-slate-900 dark:text-slate-100 whitespace-nowrap ${
            compact ? 'text-sm' : 'text-sm sm:text-[15px]'
          }`}
        >
          Abubakar Salihawa
        </span>
        {showSubtext && (
          <span className="font-mono text-[9px] tracking-[0.18em] text-cyan-700 dark:text-cyan-400/90 uppercase mt-0.5">
            Marine · Data · AI
          </span>
        )}
      </div>
    </div>
  );
}
