import { useId } from 'react';

interface SalneraMarkProps {
  className?: string;
}

/**
 * Bespoke SALNERA brand emblem uniting Marine Engineering (compass-hex hull aperture
 * & hydrodynamic wave crest) with AI/Telemetry (central neural beacon & orbital nodes).
 * Uses React useId() so multiple instances never collide on SVG gradient IDs.
 */
export function SalneraMark({ className = 'w-8 h-8' }: SalneraMarkProps) {
  const uid = useId().replace(/:/g, '');
  const hullGradId = `salnera-hull-${uid}`;
  const waveGradId = `salnera-wave-${uid}`;
  const coreGlowId = `salnera-core-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={hullGradId} x1="4" y1="3" x2="36" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="55%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient id={waveGradId} x1="11" y1="10" x2="29" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="50%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#818CF8" />
        </linearGradient>
        <radialGradient id={coreGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer precision compass-hex frame */}
      <polygon
        points="20,2.5 35,11.2 35,28.8 20,37.5 5,28.8 5,11.2"
        className="fill-slate-950 dark:fill-[#070B14]"
        stroke={`url(#${hullGradId})`}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />

      {/* Subtle inner telemetry ring */}
      <circle
        cx="20"
        cy="20"
        r="12"
        stroke={`url(#${hullGradId})`}
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="2.5 2.5"
      />

      {/* Ambient neural core glow */}
      <circle cx="20" cy="20" r="9.5" fill={`url(#${coreGlowId})`} />

      {/* Cardinal compass ticks (N / S) */}
      <path
        d="M20 5.5V8M20 32V34.5"
        stroke="#22D3EE"
        strokeOpacity="0.55"
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      {/* Fluid S-wave hydrodynamic & neural vector crest */}
      <path
        d="M26.5 13.5C24.5 11.2 20.5 10.6 17.1 12.1C13.8 13.6 13.2 17.3 16.5 19.1L23.5 20.9C26.8 22.7 26.2 26.4 22.9 27.9C19.5 29.4 15.5 28.8 13.5 26.5"
        stroke={`url(#${waveGradId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Neural endpoint nodes */}
      <circle cx="26.5" cy="13.5" r="1.6" fill="#67E8F9" />
      <circle cx="13.5" cy="26.5" r="1.6" fill="#818CF8" />

      {/* Central telemetry beacon */}
      <circle cx="20" cy="20" r="2.2" fill="#F8FAFC" />
      <circle cx="20" cy="20" r="0.95" fill="#06B6D4" />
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
          className={`font-display font-bold tracking-[0.15em] text-slate-900 dark:text-slate-100 ${
            compact ? 'text-base' : 'text-base sm:text-lg'
          }`}
        >
          SALNERA
        </span>
        {showSubtext && (
          <span className="font-mono text-[9px] tracking-[0.22em] text-cyan-700 dark:text-cyan-400/90 uppercase mt-0.5">
            Spatial Lab
          </span>
        )}
      </div>
    </div>
  );
}
