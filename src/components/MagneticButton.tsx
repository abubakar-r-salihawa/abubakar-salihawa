import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface MagneticBaseProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  strength?: number;
  className?: string;
  ariaLabel?: string;
}

type MagneticAsButton = MagneticBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof MagneticBaseProps> & {
    href?: undefined;
  };

type MagneticAsLink = MagneticBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof MagneticBaseProps> & {
    href: string;
  };

export type MagneticButtonProps = MagneticAsButton | MagneticAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white dark:from-cyan-400 dark:to-indigo-500 dark:text-slate-950 font-semibold shadow-[0_8px_24px_-6px_rgba(8,145,178,0.45)] hover:shadow-[0_12px_30px_-4px_rgba(8,145,178,0.6)] border border-cyan-400/30',
  secondary:
    'glass-panel text-slate-800 dark:text-slate-100 font-medium hover:text-cyan-700 dark:hover:text-cyan-200 hover:shadow-[0_10px_24px_-8px_rgba(99,102,241,0.3)]',
  ghost:
    'bg-transparent text-slate-700 dark:text-slate-300 font-medium border border-slate-300/80 dark:border-slate-800/80 hover:border-cyan-500/45 dark:hover:border-cyan-400/35 hover:bg-cyan-500/5 hover:text-cyan-700 dark:hover:text-cyan-200',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs gap-1.5 rounded-lg',
  md: 'px-5 py-2.5 text-sm gap-2 rounded-xl',
  lg: 'px-6 py-3.5 text-sm sm:text-base gap-2.5 rounded-xl',
};

export function MagneticButton({
  children,
  variant = 'primary',
  size = 'md',
  strength = 0.28,
  className = '',
  ariaLabel,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 320, damping: 22, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;
    x.set(deltaX);
    y.set(deltaY);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const sharedClasses = `relative inline-flex items-center justify-center select-none cursor-pointer transition-colors duration-200 overflow-hidden group ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const innerContent = (
    <>
      {variant !== 'ghost' && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ${
            hovered ? 'opacity-100' : ''
          } ${
            variant === 'primary'
              ? 'bg-gradient-to-r from-white/25 via-transparent to-white/10'
              : 'bg-gradient-to-r from-cyan-400/10 via-indigo-500/10 to-transparent'
          }`}
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      className="inline-block"
    >
      {'href' in rest && rest.href !== undefined ? (
        <a
          aria-label={ariaLabel}
          className={sharedClasses}
          {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={(rest as React.ButtonHTMLAttributes<HTMLButtonElement>).type ?? 'button'}
          aria-label={ariaLabel}
          className={sharedClasses}
          {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
