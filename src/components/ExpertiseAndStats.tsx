import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Anchor,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Sparkles,
} from 'lucide-react';

export interface ExpertiseAndStatsProps {
  stats: { label: string; value: string; detail: string }[];
  expertise: {
    id: string;
    index: string;
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
    accent: string;
  }[];
  skills: {
    technical: { name: string; level: number; category: string }[];
    stack: string[];
    soft: string[];
  };
}

const ACCENT_MAP: Record<
  string,
  {
    border: string;
    badge: string;
    glow: string;
    text: string;
    bar: string;
  }
> = {
  cyan: {
    border: 'hover:border-cyan-500/45 dark:hover:border-cyan-400/45',
    badge: 'bg-cyan-500/10 text-cyan-700 border-cyan-500/25 dark:bg-cyan-400/10 dark:text-cyan-300 dark:border-cyan-400/25',
    glow: 'from-cyan-500/12 via-transparent to-transparent',
    text: 'text-cyan-700 dark:text-cyan-400',
    bar: 'from-cyan-500 to-cyan-600',
  },
  indigo: {
    border: 'hover:border-indigo-500/45 dark:hover:border-indigo-400/45',
    badge: 'bg-indigo-500/10 text-indigo-700 border-indigo-500/25 dark:bg-indigo-400/10 dark:text-indigo-300 dark:border-indigo-400/25',
    glow: 'from-indigo-500/12 via-transparent to-transparent',
    text: 'text-indigo-700 dark:text-indigo-400',
    bar: 'from-indigo-500 to-indigo-600',
  },
  emerald: {
    border: 'hover:border-emerald-500/45 dark:hover:border-emerald-400/45',
    badge: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:bg-emerald-400/10 dark:text-emerald-300 dark:border-emerald-400/25',
    glow: 'from-emerald-500/12 via-transparent to-transparent',
    text: 'text-emerald-700 dark:text-emerald-400',
    bar: 'from-emerald-500 to-emerald-600',
  },
  violet: {
    border: 'hover:border-violet-500/45 dark:hover:border-violet-400/45',
    badge: 'bg-violet-500/10 text-violet-700 border-violet-500/25 dark:bg-violet-400/10 dark:text-violet-300 dark:border-violet-400/25',
    glow: 'from-violet-500/12 via-transparent to-transparent',
    text: 'text-violet-700 dark:text-violet-400',
    bar: 'from-violet-500 to-violet-600',
  },
};

function getPillarIcon(id: string) {
  switch (id) {
    case 'ai-ml':
      return BrainCircuit;
    case 'data-eng':
      return Database;
    case 'fullstack-fintech':
      return Layers;
    case 'marine-mechatronics':
      return Anchor;
    default:
      return Cpu;
  }
}

export function ExpertiseAndStats({
  stats,
  expertise,
  skills,
}: ExpertiseAndStatsProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeStack, setActiveStack] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    ...Array.from(new Set(skills.technical.map((s) => s.category))),
  ];

  const filteredTechnical =
    selectedCategory === 'All'
      ? skills.technical
      : skills.technical.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="capabilities"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Telemetry Stat Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
        {stats.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="glass-panel rounded-2xl p-5 sm:p-6 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-400/10 to-transparent rounded-bl-full pointer-events-none" />
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                {item.label}
              </span>
              <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-cyan-400/80 shadow-[0_0_8px_rgba(34,211,238,0.65)]" />
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
              {item.value}
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {item.detail}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-600/20 dark:border-cyan-400/20 text-cyan-800 dark:text-cyan-300 font-mono text-xs uppercase tracking-[0.18em] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Four-Domain Engineering Matrix
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
          From STCW vessel watchkeeping and industrial PLC/HMI switchboards to
          leak-free ML ensembles and full-stack Next.js platforms.
        </p>
      </div>

      {/* 4-Column Bento Capability Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-16">
        {expertise.map((pillar, idx) => {
          const style = ACCENT_MAP[pillar.accent] ?? ACCENT_MAP.cyan;
          const Icon = getPillarIcon(pillar.id);

          return (
            <motion.article
              key={pillar.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`glass-panel rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden transition-colors duration-300 ${style.border}`}
            >
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-br ${style.glow} pointer-events-none opacity-80`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center ${style.badge}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold tracking-widest text-slate-400 dark:text-slate-500">
                    /{pillar.index}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                  {pillar.title}
                </h3>
                <p className={`font-mono text-[11px] mb-4 ${style.text}`}>
                  {pillar.subtitle}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {pillar.description}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap gap-1.5 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Technical Proficiency & Interactive Stack Cloud */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Proficiency Bars */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Technical Proficiency
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Production depth across AI/ML, Data, Web, and Marine Automation
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${
                      active
                        ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border border-cyan-500/40 dark:border-cyan-400/40'
                        : 'bg-slate-100 dark:bg-slate-900/70 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {filteredTechnical.map((skill, idx) => (
              <div key={skill.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {skill.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 hidden sm:inline">
                      {skill.category}
                    </span>
                    <span className="font-mono text-xs text-cyan-700 dark:text-cyan-300">
                      {skill.level}%
                    </span>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 overflow-hidden">
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? { width: `${skill.level}%` }
                        : { width: 0 }
                    }
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: idx * 0.05 }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 dark:from-cyan-400 dark:via-sky-400 dark:to-indigo-500 shadow-[0_0_12px_rgba(34,211,238,0.45)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Stack Cloud & Soft Skills */}
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Production Stack
              </h3>
              {activeStack && (
                <button
                  type="button"
                  onClick={() => setActiveStack(null)}
                  className="font-mono text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-5">
              Select any tool to highlight it within the active stack matrix.
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.stack.map((tech) => {
                const isSelected = activeStack === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() =>
                      setActiveStack(isSelected ? null : tech)
                    }
                    className={`px-3 py-1.5 rounded-xl font-mono text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 border border-cyan-500/60 dark:border-cyan-400/60 shadow-[0_0_16px_-2px_rgba(8,145,178,0.35)] scale-[1.03]'
                        : 'bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 hover:text-cyan-800 dark:hover:text-cyan-200'
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 mb-3">
              Engineering Leadership &amp; Execution
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {skills.soft.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 bg-slate-100/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/70 rounded-xl px-3 py-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
