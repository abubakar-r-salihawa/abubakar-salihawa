import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Code2,
  Copy,
  X,
} from 'lucide-react';
import { BlogPost } from '../types';

export interface InsightsSectionProps {
  posts: BlogPost[];
}

const ACCENT_STYLES: Record<
  BlogPost['accentColor'],
  {
    badge: string;
    border: string;
    glow: string;
    link: string;
  }
> = {
  cyan: {
    badge: 'bg-cyan-500/10 text-cyan-700 border-cyan-500/25 dark:bg-cyan-400/10 dark:text-cyan-300 dark:border-cyan-400/25',
    border: 'hover:border-cyan-500/45 dark:hover:border-cyan-400/45',
    glow: 'from-cyan-500/10 via-transparent to-transparent',
    link: 'text-cyan-700 group-hover:text-cyan-800 dark:text-cyan-300 dark:group-hover:text-cyan-200',
  },
  indigo: {
    badge: 'bg-indigo-500/10 text-indigo-700 border-indigo-500/25 dark:bg-indigo-400/10 dark:text-indigo-300 dark:border-indigo-400/25',
    border: 'hover:border-indigo-500/45 dark:hover:border-indigo-400/45',
    glow: 'from-indigo-500/10 via-transparent to-transparent',
    link: 'text-indigo-700 group-hover:text-indigo-800 dark:text-indigo-300 dark:group-hover:text-indigo-200',
  },
  emerald: {
    badge: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:bg-emerald-400/10 dark:text-emerald-300 dark:border-emerald-400/25',
    border: 'hover:border-emerald-500/45 dark:hover:border-emerald-400/45',
    glow: 'from-emerald-500/10 via-transparent to-transparent',
    link: 'text-emerald-700 group-hover:text-emerald-800 dark:text-emerald-300 dark:group-hover:text-emerald-200',
  },
};

export function InsightsSection({ posts }: InsightsSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  );

  const filteredPosts = useMemo(
    () =>
      selectedCategory === 'All'
        ? posts
        : posts.filter((p) => p.category === selectedCategory),
    [posts, selectedCategory]
  );

  useEffect(() => {
    if (!activePost) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePost(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePost]);

  const handleCopySnippet = async (code: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="insights"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-600/20 dark:border-cyan-400/20 text-cyan-800 dark:text-cyan-300 font-mono text-xs uppercase tracking-[0.18em] mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Engineering Notes &amp; Lab Briefings</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Technical Insights
          </h2>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 border border-cyan-500/45 dark:border-cyan-400/45'
                    : 'bg-white dark:bg-slate-900/75 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Article Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredPosts.map((post, idx) => {
          const style = ACCENT_STYLES[post.accentColor];
          return (
            <motion.article
              key={post.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={() => setActivePost(post)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActivePost(post);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Read article: ${post.title}`}
              className={`group glass-panel rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden cursor-pointer transition-all ${style.border}`}
            >
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-br ${style.glow} pointer-events-none opacity-75`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono ${style.badge}`}
                  >
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    <Clock className="w-3 h-3" />
                    {post.readTime} min read
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug mb-3 group-hover:text-cyan-700 dark:group-hover:text-cyan-200 transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800/80 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-medium ${style.link}`}
                >
                  <span>Read Briefing</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 bg-slate-900/45 dark:bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto no-print"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="blog-modal-title"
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
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-3xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700/70 shadow-[0_24px_80px_rgba(15,23,42,0.28)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800/90 bg-slate-50 dark:bg-slate-950/60">
                <div className="flex items-center gap-3 flex-wrap">
                  <span
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono ${
                      ACCENT_STYLES[activePost.accentColor].badge
                    }`}
                  >
                    {activePost.category}
                  </span>
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                    {activePost.date}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    · {activePost.readTime} min read
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  aria-label="Close article reader"
                  className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 hover:border-cyan-500/40 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto px-6 sm:px-8 py-7 space-y-6">
                <div>
                  <h3
                    id="blog-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 leading-tight mb-3"
                  >
                    {activePost.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activePost.excerpt}
                  </p>
                </div>

                <div className="space-y-7 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                  {activePost.sections.map((sec, idx) => (
                    <section key={sec.heading} className="space-y-3">
                      <h4 className="font-display text-lg font-semibold text-cyan-800 dark:text-cyan-200">
                        {sec.heading}
                      </h4>
                      <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                        {sec.body}
                      </p>

                      {sec.codeSnippet && (
                        <div className="rounded-2xl border border-slate-800 bg-[#080E1B] overflow-hidden mt-3 shadow-sm">
                          <div className="flex items-center justify-between px-4 py-2 bg-slate-900/80 border-b border-slate-800">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                              <span>python</span>
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopySnippet(sec.codeSnippet!, idx)
                              }
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 hover:text-cyan-300 cursor-pointer"
                            >
                              {copiedIndex === idx ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  <span className="text-emerald-300">
                                    Copied
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono text-cyan-100/90">
                            <code>{sec.codeSnippet}</code>
                          </pre>
                        </div>
                      )}
                    </section>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
