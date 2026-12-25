import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Mail, Shield, X } from 'lucide-react';
import { SalneraMark } from './SalneraLogo';

function GitHubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
    </svg>
  );
}

export interface LegalFooterProps {
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  onOpenManager?: () => void;
}

export function LegalFooter({
  githubUrl,
  linkedinUrl,
  email,
  onOpenManager,
}: LegalFooterProps) {
  const shouldReduceMotion = useReducedMotion();
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    if (!privacyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [privacyOpen]);

  return (
    <>
      <footer className="relative border-t border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-[#070B14]/90 py-12 px-4 sm:px-6 lg:px-8 no-print">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand & Tagline */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <SalneraMark className="w-7 h-7 shrink-0" />
              <span className="font-display text-lg font-bold tracking-[0.06em] text-slate-900 dark:text-slate-100">
                Abubakar Salihawa
              </span>
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-600/20 dark:border-cyan-400/20 font-mono text-[10px] uppercase tracking-widest text-cyan-800 dark:text-cyan-300">
                Portfolio
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Engineering intelligent systems from ocean telemetry to AI.
            </p>
            <p className="font-mono text-[11px] text-slate-500">
              © {new Date().getFullYear()} Abubakar Rabiu Salihawa · Founder of SALNERA. All rights reserved.
            </p>
          </div>

          {/* Links & Social */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abubakar Salihawa GitHub"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abubakar Salihawa LinkedIn"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:border-indigo-500/40 transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${email}`}
              aria-label="Email Abubakar Salihawa"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-300 hover:border-emerald-500/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <span className="h-5 w-px bg-slate-200 dark:bg-slate-800 hidden sm:inline-block" />

            {onOpenManager && (
              <button
                type="button"
                onClick={onOpenManager}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-cyan-800 dark:hover:text-cyan-200 transition-colors cursor-pointer"
              >
                <span>Studio CMS</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-cyan-800 dark:hover:text-cyan-200 transition-colors cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Privacy</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyOpen(false)}
            className="fixed inset-0 z-50 bg-slate-900/45 dark:bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 no-print"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="privacy-modal-title"
              initial={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700/70 shadow-[0_24px_80px_rgba(15,23,42,0.28)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  <h3
                    id="privacy-modal-title"
                    className="font-display font-bold text-base text-slate-900 dark:text-slate-100"
                  >
                    Privacy &amp; Telemetry Notice
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  aria-label="Close privacy modal"
                  className="p-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>
                  This portfolio operates with zero invasive tracking cookies or
                  third-party behavioral advertising scripts.
                </p>
                <div className="space-y-2 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <p>
                    <strong className="text-slate-900 dark:text-slate-100">Inquiry Form:</strong>{' '}
                    Entries in the Project &amp; Role Inquiry Console remain
                    strictly inside your browser until you explicitly choose to
                    dispatch them via your own Email client, WhatsApp, or
                    clipboard.
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-slate-100">External Links:</strong>{' '}
                    Outbound links to GitHub, LinkedIn, Vercel deployments, or
                    WhatsApp are governed by those platforms&apos; respective
                    privacy policies.
                  </p>
                </div>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Contact for privacy inquiries:{' '}
                  <a
                    href={`mailto:${email}`}
                    className="text-cyan-700 dark:text-cyan-300 hover:underline"
                  >
                    {email}
                  </a>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
