import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Command, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { ThemeMode } from '../types';
import { MagneticButton } from './MagneticButton';
import { SalneraLogo } from './SalneraLogo';

export interface NavbarProps {
  onOpenPalette: () => void;
  onOpenResume: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Experience', href: '#experience' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenPalette, onOpenResume, theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMac, setIsMac] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      setIsMac(/Mac|iPod|iPhone|iPad/i.test(navigator.platform || navigator.userAgent));
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none no-print">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-panel shadow-[0_14px_40px_-14px_rgba(15,23,42,0.16)] dark:shadow-[0_14px_40px_-14px_rgba(0,0,0,0.8)]'
            : 'bg-white/60 dark:bg-transparent backdrop-blur-md lg:backdrop-blur-none border border-slate-200/60 dark:border-transparent'
        }`}
      >
        <div className="flex items-center justify-between h-16 px-4 sm:px-6">
          {/* Brand */}
          <a
            href="#"
            className="flex items-center group focus-visible:rounded-lg"
            aria-label="Abubakar Salihawa Home"
          >
            <SalneraLogo />
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3.5 py-2 text-xs font-medium tracking-wide text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 rounded-lg hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.05] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Daylight Light mode' : 'Switch to Midnight Dark mode'}
              title={theme === 'dark' ? 'Switch to Daylight Mode' : 'Switch to Midnight Mode'}
              className="p-2 rounded-xl bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/70 hover:border-cyan-500/50 text-slate-700 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open Command Palette"
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/70 hover:border-cyan-500/50 text-xs text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-200 transition-colors cursor-pointer"
            >
              <Command className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span className="hidden md:inline">Quick Jump</span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {isMac ? '⌘K' : 'Ctrl+K'}
              </kbd>
            </button>

            <span className="hidden sm:inline-block">
              <MagneticButton
                variant="secondary"
                size="sm"
                onClick={onOpenResume}
              >
                <FileText className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>Resume / CV</span>
              </MagneticButton>
            </span>

            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open Command Palette"
              className="sm:hidden p-2 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-600 cursor-pointer"
            >
              <Command className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Menu"
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-cyan-500/40 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto fixed inset-0 z-50 lg:hidden bg-[#F5F8FC]/95 dark:bg-[#070B14]/95 backdrop-blur-xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-slate-200 dark:border-slate-800/70">
              <SalneraLogo compact showSubtext={false} />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={theme === 'dark' ? 'Switch to Daylight Light mode' : 'Switch to Midnight Dark mode'}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-300" /> : <Moon className="w-5 h-5 text-indigo-600" />}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close Menu"
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-cyan-500/40 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between gap-8">
              <div className="space-y-2">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    className="flex items-center justify-between py-3.5 px-3 rounded-xl text-2xl font-display font-medium text-slate-800 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-300 hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.04] transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-600">0{idx + 1}</span>
                  </motion.a>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-slate-200 dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-sm cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Interactive Resume / CV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPalette();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl glass-panel text-slate-800 dark:text-slate-200 text-sm cursor-pointer"
                >
                  <Command className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  <span>Command Palette</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
