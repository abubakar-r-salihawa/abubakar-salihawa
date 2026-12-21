import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  FolderGit2,
  Mail,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Project } from '../types';

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onSelectProject: (p: Project) => void;
  onOpenResume: () => void;
}

interface QuickActionItem {
  id: string;
  label: string;
  subtitle: string;
  group: 'Navigation' | 'Actions' | 'External';
  keywords: string[];
  icon: React.ReactNode;
  perform: () => void;
}

const CONTACT_EMAIL = 'abubakarrabiusalihawa@gmail.com';
const GITHUB_URL = 'https://github.com/abubakar-r-salihawa';
const LINKEDIN_URL = 'https://www.linkedin.com/in/abubakar-rabiu-salihawa-540150324/';

export function CommandPalette({
  isOpen,
  onClose,
  projects,
  onSelectProject,
  onOpenResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const jumpTo = (hash: string) => {
    onClose();
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    } else {
      window.location.hash = hash;
    }
  };

  const quickActions: QuickActionItem[] = useMemo(
    () => [
      {
        id: 'jump-work',
        label: 'Jump to Work',
        subtitle: 'Explore shipped systems & case studies',
        group: 'Navigation',
        keywords: ['work', 'projects', 'bento', 'portfolio'],
        icon: <Compass className="w-4 h-4 text-cyan-400" />,
        perform: () => jumpTo('#work'),
      },
      {
        id: 'jump-capabilities',
        label: 'Jump to Capabilities',
        subtitle: 'Core engineering pillars & technical stack',
        group: 'Navigation',
        keywords: ['skills', 'capabilities', 'expertise', 'stack'],
        icon: <Sparkles className="w-4 h-4 text-indigo-400" />,
        perform: () => jumpTo('#capabilities'),
      },
      {
        id: 'jump-experience',
        label: 'Jump to Experience',
        subtitle: 'Career timeline & education',
        group: 'Navigation',
        keywords: ['experience', 'education', 'timeline', 'career'],
        icon: <Briefcase className="w-4 h-4 text-cyan-400" />,
        perform: () => jumpTo('#experience'),
      },
      {
        id: 'jump-credentials',
        label: 'Jump to Credentials',
        subtitle: '32 verified maritime, Duke Oil & Gas, IBM, Google & AI certs',
        group: 'Navigation',
        keywords: ['credentials', 'certifications', 'stcw', 'ibm', 'google'],
        icon: <Award className="w-4 h-4 text-emerald-400" />,
        perform: () => jumpTo('#credentials'),
      },
      {
        id: 'open-resume',
        label: 'Open Resume / CV',
        subtitle: 'View & print dynamic interactive CV',
        group: 'Actions',
        keywords: ['resume', 'cv', 'pdf', 'print'],
        icon: <FileText className="w-4 h-4 text-cyan-400" />,
        perform: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'start-project',
        label: 'Start a Project',
        subtitle: 'Open inquiry composer & direct contact channels',
        group: 'Actions',
        keywords: ['contact', 'hire', 'project', 'collaborate', 'email'],
        icon: <Mail className="w-4 h-4 text-indigo-400" />,
        perform: () => jumpTo('#contact'),
      },
      {
        id: 'copy-email',
        label: copiedEmail ? 'Email Copied!' : 'Copy Email',
        subtitle: CONTACT_EMAIL,
        group: 'Actions',
        keywords: ['copy', 'email', 'gmail', 'contact'],
        icon: copiedEmail ? (
          <Check className="w-4 h-4 text-emerald-400" />
        ) : (
          <Copy className="w-4 h-4 text-slate-300" />
        ),
        perform: async () => {
          try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            window.location.href = `mailto:${CONTACT_EMAIL}`;
          }
        },
      },
      {
        id: 'visit-github',
        label: 'Visit GitHub',
        subtitle: 'github.com/abubakar-r-salihawa',
        group: 'External',
        keywords: ['github', 'code', 'repos', 'open source'],
        icon: <FolderGit2 className="w-4 h-4 text-slate-300" />,
        perform: () => {
          window.open(GITHUB_URL, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'visit-linkedin',
        label: 'Visit LinkedIn',
        subtitle: 'Connect on LinkedIn',
        group: 'External',
        keywords: ['linkedin', 'profile', 'network'],
        icon: <ExternalLink className="w-4 h-4 text-cyan-400" />,
        perform: () => {
          window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [copiedEmail, onClose, onOpenResume]
  );

  const filteredActions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return quickActions;
    return quickActions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
    );
  }, [query, quickActions]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects.slice(0, 5);
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.subtitle && p.subtitle.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
    );
  }, [query, projects]);

  const combinedItems = useMemo(() => {
    const actionEntries = filteredActions.map((a) => ({ type: 'action' as const, item: a }));
    const projectEntries = filteredProjects.map((p) => ({ type: 'project' as const, item: p }));
    return [...actionEntries, ...projectEntries];
  }, [filteredActions, filteredProjects]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => inputRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (combinedItems.length ? (prev + 1) % combinedItems.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          combinedItems.length ? (prev - 1 + combinedItems.length) % combinedItems.length : 0
        );
      } else if (e.key === 'Enter' && combinedItems[activeIndex]) {
        e.preventDefault();
        const entry = combinedItems[activeIndex];
        if (entry.type === 'action') {
          entry.item.perform();
        } else {
          onSelectProject(entry.item);
          onClose();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, combinedItems, activeIndex, onSelectProject]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[70] flex items-start justify-center pt-[10vh] px-4 bg-slate-900/45 dark:bg-[#05070B]/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700/80 shadow-[0_32px_96px_-16px_rgba(15,23,42,0.3)] dark:shadow-[0_32px_96px_-16px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800/90 bg-slate-50/80 dark:bg-[#070B12]/90">
              <Search className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, technologies, sections, or actions..."
                aria-label="Search command palette"
                className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Command Palette"
                className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-white/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-2.5 space-y-4">
              {combinedItems.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">
                  No matching commands or projects for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <>
                  {filteredActions.length > 0 && (
                    <div>
                      <div className="px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-slate-400 dark:text-slate-500">
                        Quick Commands
                      </div>
                      <div className="space-y-1">
                        {filteredActions.map((action, idx) => {
                          const isActive = activeIndex === idx;
                          return (
                            <button
                              key={action.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(idx)}
                              onClick={() => action.perform()}
                              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-cyan-500/10 border border-cyan-500/30 text-slate-900 dark:text-slate-100'
                                  : 'border border-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shrink-0">
                                  {action.icon}
                                </span>
                                <div className="min-w-0">
                                  <div className="text-sm font-medium truncate">{action.label}</div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{action.subtitle}</div>
                                </div>
                              </div>
                              <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 uppercase shrink-0">
                                {action.group}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {filteredProjects.length > 0 && (
                    <div>
                      <div className="px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-slate-400 dark:text-slate-500">
                        Projects ({filteredProjects.length})
                      </div>
                      <div className="space-y-1">
                        {filteredProjects.map((project, pIdx) => {
                          const globalIdx = filteredActions.length + pIdx;
                          const isActive = activeIndex === globalIdx;
                          return (
                            <button
                              key={project.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(globalIdx)}
                              onClick={() => {
                                onSelectProject(project);
                                onClose();
                              }}
                              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-cyan-500/10 border border-cyan-500/30 text-slate-900 dark:text-slate-100'
                                  : 'border border-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium truncate">{project.title}</span>
                                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-cyan-700 dark:text-cyan-300 uppercase">
                                    {project.category}
                                  </span>
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                  {project.subtitle || project.description}
                                </div>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#06090F] text-[11px] font-mono text-slate-500">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
              </div>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
