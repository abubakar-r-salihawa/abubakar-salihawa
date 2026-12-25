import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Copy,
  FileText,
  Mail,
  MessageSquare,
  Phone,
  Printer,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { Certification, Education, Experience, Project } from '../types';
import { MagneticButton } from './MagneticButton';
import { SalneraMark } from './SalneraLogo';

export interface ContactAndResumeProps {
  email: string;
  phones: string[];
  whatsappUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  isResumeOpen: boolean;
  onOpenResume: () => void;
  onCloseResume: () => void;
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
  skills: {
    technical: { name: string; level: number; category: string }[];
    stack: string[];
    soft: string[];
  };
  projects: Project[];
}

const INQUIRY_TYPES = [
  'AI/ML Project',
  'Data Engineering',
  'Full-Stack Web App',
  'Marine/Automation Role',
  'Consulting',
] as const;

function GitHubIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
    </svg>
  );
}

export function ContactAndResume({
  email,
  phones,
  whatsappUrl,
  githubUrl,
  linkedinUrl,
  isResumeOpen,
  onOpenResume,
  onCloseResume,
  experiences,
  education,
  certifications,
  skills,
  projects,
}: ContactAndResumeProps) {
  const shouldReduceMotion = useReducedMotion();

  // Inquiry form state
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [timeline, setTimeline] = useState('');
  const [brief, setBrief] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Resume modal keyboard & scroll lock
  useEffect(() => {
    if (!isResumeOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseResume();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isResumeOpen, onCloseResume]);

  const validateForm = () => {
    if (!name.trim()) {
      setFormError('Please enter your name or organization.');
      return false;
    }
    if (!senderEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return false;
    }
    if (brief.trim().length < 10) {
      setFormError('Please include a brief overview (at least 10 characters).');
      return false;
    }
    setFormError(null);
    return true;
  };

  const buildFormattedBrief = () => {
    return [
      `Portfolio Inquiry — ${inquiryType}`,
      `From: ${name.trim()} (${senderEmail.trim()})`,
      `Timeline / Budget: ${timeline.trim() || 'Flexible / To discuss'}`,
      ``,
      `Brief:`,
      brief.trim(),
    ].join('\n');
  };

  const handleSendEmail = () => {
    if (!validateForm()) return;
    const subject = encodeURIComponent(`[Abubakar Salihawa] ${inquiryType} — ${name.trim()}`);
    const body = encodeURIComponent(buildFormattedBrief());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const handleSendWhatsApp = () => {
    if (!validateForm()) return;
    const base = whatsappUrl.replace(/\/$/, '');
    const text = encodeURIComponent(buildFormattedBrief());
    window.open(`${base}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleCopyBrief = async () => {
    if (!validateForm()) return;
    try {
      await navigator.clipboard.writeText(buildFormattedBrief());
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      setFormError('Clipboard access blocked. Please use Email or WhatsApp.');
    }
  };

  const handleCopyDirectEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore
    }
  };

  const topProjects = projects.filter((p) => p.featured).slice(0, 5);

  return (
    <>
      <section
        id="contact"
        className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto no-print"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-600/20 dark:border-cyan-400/20 text-cyan-800 dark:text-cyan-300 font-mono text-xs uppercase tracking-[0.18em] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Initiate Collaboration</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Let&apos;s Engineer Something Enduring
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            Available for AI/ML engineering roles, Data Science contracts,
            full-stack product builds, and Marine/Automation engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Smart Interactive Inquiry Form */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                    Project &amp; Role Inquiry Console
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Zero-friction dispatch via Email, WhatsApp, or clipboard brief.
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 font-mono text-[10px] uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                  Instant Dispatch
                </span>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Name / Organization *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Sarah Chen · Acme Labs"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Your Email *
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                    Inquiry Type
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TYPES.map((type) => {
                      const active = inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setInquiryType(type)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 border border-cyan-500/50 dark:border-cyan-400/50'
                              : 'bg-slate-100 dark:bg-slate-900/75 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-timeline"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                  >
                    Timeline / Budget (Optional)
                  </label>
                  <input
                    id="inquiry-timeline"
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder="e.g., Full-time immediate / 4-week sprint / $2k–$5k"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-brief"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                  >
                    Project / Role Brief *
                  </label>
                  <textarea
                    id="inquiry-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share your goals, technical stack, role scope, or target deliverables..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none resize-y"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="text-xs text-rose-700 dark:text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3.5 py-2"
                  >
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <MagneticButton
                    variant="primary"
                    size="md"
                    onClick={handleSendEmail}
                  >
                    <Send className="w-4 h-4" />
                    <span>Send via Email</span>
                  </MagneticButton>

                  <MagneticButton
                    variant="secondary"
                    size="md"
                    onClick={handleSendWhatsApp}
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Send via WhatsApp</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-cyan-800 dark:hover:text-cyan-200 transition-colors cursor-pointer"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-700 dark:text-emerald-300">
                          Brief Copied!
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                        <span>Copy Formatted Brief</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Channels & Resume Trigger */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="glass-panel rounded-3xl p-6 space-y-5">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Direct Channels
              </h3>

              {/* Email Card */}
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/90 p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-700 dark:text-cyan-300 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Email
                    </span>
                    <span className="block text-xs sm:text-sm text-slate-800 dark:text-slate-200 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 truncate">
                      {email}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyDirectEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-cyan-300 shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Phone Numbers */}
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/90 p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-700 dark:text-emerald-300 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Phone &amp; WhatsApp
                  </span>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="text-xs sm:text-sm font-mono text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* GitHub & LinkedIn */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/90 hover:border-cyan-500/40 p-4 flex items-center gap-3 transition-colors group"
                >
                  <GitHubIcon className="w-5 h-5 text-slate-700 dark:text-slate-300 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 shrink-0" />
                  <div>
                    <span className="block text-xs font-semibold text-slate-900 dark:text-slate-200">
                      GitHub
                    </span>
                    <span className="block font-mono text-[10px] text-slate-500">
                      Repositories
                    </span>
                  </div>
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/90 hover:border-indigo-500/40 p-4 flex items-center gap-3 transition-colors group"
                >
                  <LinkedInIcon className="w-5 h-5 text-slate-700 dark:text-slate-300 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 shrink-0" />
                  <div>
                    <span className="block text-xs font-semibold text-slate-900 dark:text-slate-200">
                      LinkedIn
                    </span>
                    <span className="block font-mono text-[10px] text-slate-500">
                      Profile
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Interactive CV Trigger Card */}
            <div className="glass-panel rounded-3xl p-6 bg-gradient-to-br from-cyan-500/10 via-white to-indigo-500/10 dark:via-slate-900/70 border-cyan-500/25 dark:border-cyan-400/25">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">
                    Dossier &amp; Print Export
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">
                    Interactive Resume / CV
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    Inspect a structured, ATS-clean curriculum vitae with instant
                    PDF print export.
                  </p>
                </div>
                <FileText className="w-6 h-6 text-cyan-600 dark:text-cyan-400 shrink-0" />
              </div>

              <MagneticButton
                variant="secondary"
                size="md"
                onClick={onOpenResume}
                className="w-full"
              >
                <FileText className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>View Interactive CV</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Resume / CV Modal */}
      <AnimatePresence>
        {isResumeOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseResume}
            className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 overflow-y-auto print:static print:bg-white print:p-0"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Interactive Resume and Curriculum Vitae"
              initial={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, scale: 0.97, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 12 }
              }
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-3xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700/70 shadow-[0_24px_90px_rgba(15,23,42,0.3)] dark:shadow-[0_24px_90px_rgba(0,0,0,0.9)] overflow-hidden print:max-h-none print:rounded-none print:border-0 print:shadow-none print:bg-white print:text-slate-900"
            >
              {/* Modal Controls (hidden on print) */}
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/75 no-print">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  <span className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100">
                    Abubakar Rabiu Salihawa · Curriculum Vitae
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 dark:from-cyan-400 dark:to-indigo-500 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / Save as PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={onCloseResume}
                    aria-label="Close Resume Modal"
                    className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Resume Document Sheet */}
              <div className="overflow-y-auto px-6 sm:px-10 py-8 space-y-7 text-slate-800 dark:text-slate-200 print:overflow-visible print:px-0 print:py-2 print:text-slate-900">
                {/* CV Header with Portrait */}
                <header className="border-b border-slate-200 dark:border-slate-800 print:border-slate-300 pb-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src="/portrait-headshot.jpg"
                        alt="Abubakar Rabiu Salihawa"
                        className="w-16 h-20 rounded-xl object-cover object-top border border-slate-200 dark:border-slate-700 shadow-sm shrink-0"
                      />
                      <div>
                        <div className="inline-flex items-center gap-2 mb-1">
                          <SalneraMark className="w-4 h-4 shrink-0" />
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300 print:text-slate-700">
                            Abubakar Rabiu Salihawa · Portfolio
                          </span>
                        </div>
                        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 print:text-slate-950">
                          Abubakar Rabiu Salihawa
                        </h1>
                        <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300 print:text-slate-700 mt-1">
                          First-Class Marine Engineer · 9 Mo. Sea Service · Data &amp; AI Builder (SALNERA)
                        </p>
                      </div>
                    </div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400 print:text-slate-600 space-y-0.5 sm:text-right">
                      <div>{email}</div>
                      <div>{phones.join(' · ')}</div>
                      <div>Katsina, Nigeria · Open to Field &amp; Remote</div>
                    </div>
                  </div>
                </header>

                {/* Summary */}
                <section>
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400 print:text-slate-700 mb-2">
                    Executive Profile
                  </h2>
                  <p className="text-sm text-slate-700 dark:text-slate-300 print:text-slate-800 leading-relaxed">
                    First-Class Mechanical Engineering graduate (Marine Domain) with 9 months of supervised engine-room sea service aboard oil/chemical tanker MT ST ILHAAM, paired with a Professional Diploma in Artificial Intelligence. Experienced across STCW watchkeeping, industrial Delta HMI/PLC controls, financial reconciliation at A.A. Rano Nigeria Limited, Python ML pipelines (0.9664 ROC-AUC), and production Next.js/PostgreSQL platforms.
                  </p>
                </section>

                {/* Experience */}
                <section className="space-y-4">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400 print:text-slate-700">
                    Experience
                  </h2>
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100 print:text-slate-950">
                          {exp.role} — <span className="text-cyan-700 dark:text-cyan-300 print:text-slate-700">{exp.company}</span>
                        </h3>
                        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 print:text-slate-600">
                          {exp.startDate} – {exp.endDate} | {exp.location}
                        </span>
                      </div>
                      <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-slate-800">
                        {exp.description.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>

                {/* Key Projects */}
                <section className="space-y-3">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400 print:text-slate-700">
                    Selected Systems &amp; Engineering Projects
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {topProjects.map((proj) => (
                      <div
                        key={proj.id}
                        className="rounded-xl p-3.5 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 print:bg-slate-50 print:border-slate-300"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100 print:text-slate-950">
                            {proj.title}
                          </h3>
                          <span className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400 print:text-slate-600">
                            {proj.date}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 print:text-slate-700 mt-1 leading-relaxed">
                          {proj.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Education */}
                <section className="space-y-3">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400 print:text-slate-700">
                    Education
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {education.slice(0, 2).map((edu) => (
                      <div
                        key={edu.id}
                        className="rounded-xl p-3.5 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 print:bg-slate-50 print:border-slate-300"
                      >
                        <div className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100 print:text-slate-950">
                          {edu.degree} in {edu.field}
                        </div>
                        <div className="text-xs text-cyan-700 dark:text-cyan-300 print:text-slate-700">
                          {edu.institution}
                        </div>
                        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 print:text-slate-600 mt-0.5">
                          {edu.startDate} – {edu.endDate} · {edu.location}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Skills & Credentials Summary */}
                <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-200 dark:border-slate-800 print:border-slate-300">
                  <div>
                    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400 print:text-slate-700 mb-2">
                      Core Technical Stack
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-slate-800 leading-relaxed">
                      {skills.stack.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400 print:text-slate-700 mb-2">
                      Verified Certifications ({certifications.length})
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-slate-800 leading-relaxed">
                      STCW Maritime Safety &amp; Security (IMO / DGS 2026), Tanker Cargo Ops, Duke Oil &amp; Gas Markets, IBM Data Science &amp; SQL Series, Google Python, Microsoft &amp; LinkedIn Generative AI, HP Data Science.
                    </p>
                  </div>
                </section>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
