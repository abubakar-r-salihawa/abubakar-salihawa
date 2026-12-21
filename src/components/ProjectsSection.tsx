import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectsSectionProps {
  projects: Project[];
  selectedProject: Project | null;
  onSelectProject: (p: Project | null) => void;
  onOpenManager?: () => void;
}

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'data', label: 'Data & Finance' },
  { id: 'software', label: 'Full-Stack' },
  { id: 'marine', label: 'Marine & Hardware' },
];

const CATEGORY_LABELS: Record<Exclude<ProjectCategory, 'all'>, string> = {
  ai: 'AI & ML',
  data: 'Data & Finance',
  software: 'Full-Stack',
  marine: 'Marine & Hardware',
};

const STATUS_STYLES: Record<
  Project['status'],
  { label: string; badge: string; dot: string }
> = {
  live: {
    label: 'Live',
    badge: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-500/12 dark:text-emerald-300',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
  },
  research: {
    label: 'Research',
    badge: 'border-violet-500/35 bg-violet-500/10 text-violet-700 dark:border-violet-400/35 dark:bg-violet-500/12 dark:text-violet-300',
    dot: 'bg-violet-500 dark:bg-violet-400',
  },
  prototype: {
    label: 'Prototype',
    badge: 'border-cyan-600/35 bg-cyan-500/10 text-cyan-800 dark:border-cyan-400/35 dark:bg-cyan-500/12 dark:text-cyan-300',
    dot: 'bg-cyan-600 dark:bg-cyan-400',
  },
  completed: {
    label: 'Completed',
    badge: 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-600/60 dark:bg-slate-800/70 dark:text-slate-300',
    dot: 'bg-slate-500 dark:bg-slate-400',
  },
};

const SPOTLIGHT_COLOR: Record<Project['accentColor'], string> = {
  cyan: 'rgba(34, 211, 238, 0.14)',
  indigo: 'rgba(99, 102, 241, 0.16)',
  emerald: 'rgba(16, 185, 129, 0.14)',
  amber: 'rgba(245, 158, 11, 0.13)',
  violet: 'rgba(139, 92, 246, 0.16)',
};

const ACCENT_BORDER_HOVER: Record<Project['accentColor'], string> = {
  cyan: 'hover:border-cyan-400/40',
  indigo: 'hover:border-indigo-400/40',
  emerald: 'hover:border-emerald-400/40',
  amber: 'hover:border-amber-400/40',
  violet: 'hover:border-violet-400/40',
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  selectedProject,
  onSelectProject,
  onOpenManager,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      all: projects.length,
      ai: 0,
      data: 0,
      software: 0,
      marine: 0,
    };
    for (const p of projects) {
      counts[p.category] += 1;
    }
    return counts;
  }, [projects]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="work"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-600/25 dark:border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs tracking-wider text-cyan-800 dark:text-cyan-300 uppercase">
              <Layers className="h-3.5 w-3.5" />
              Selected Systems &amp; Case Studies
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl lg:text-5xl">
              Flagship Engineering{' '}
              <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 dark:from-cyan-300 dark:via-sky-300 dark:to-indigo-400 bg-clip-text text-transparent">
                Bento Showcase
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Production platforms, leak-free ML benchmarks, quantum calibration research, and marine-industrial control systems — each built with measurable telemetry.
            </p>
          </div>

          {/* Animated Category Filter Tabs + Manage Projects */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter projects by engineering domain"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1220]/90 p-1.5 backdrop-blur-xl shadow-sm"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm cursor-pointer ${
                      isActive
                        ? 'text-white dark:text-slate-950'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projects-category-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 30 }
                        }
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-300 dark:to-sky-400 shadow-[0_6px_18px_rgba(8,145,178,0.28)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{tab.label}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? 'text-white/85 dark:text-slate-900/80' : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {categoryCounts[tab.id]}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {onOpenManager && (
              <button
                type="button"
                onClick={onOpenManager}
                title="Add projects or update project pictures"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0B1220]/90 px-3.5 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors cursor-pointer shadow-sm"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>Manage Projects</span>
              </button>
            )}
          </div>
        </div>

        {/* Responsive Bento Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:grid-flow-dense"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isAll = activeCategory === 'all';
              const spanClass =
                isAll && project.bentoSpan === 'wide'
                  ? 'lg:col-span-2'
                  : isAll && project.bentoSpan === 'tall'
                  ? 'lg:row-span-2'
                  : '';

              const statusMeta = STATUS_STYLES[project.status];
              const visibleTech = project.technologies.slice(0, 4);
              const extraTechCount =
                project.technologies.length - visibleTech.length;

              return (
                <motion.article
                  key={project.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  onMouseMove={handleMouseMove}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open case study for ${project.title}`}
                  className={`group glass-panel relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all duration-300 ${ACCENT_BORDER_HOVER[project.accentColor]} hover:-translate-y-0.5 hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)] dark:hover:shadow-[0_18px_45px_rgba(2,6,23,0.7)] ${spanClass}`}
                  style={
                    {
                      '--mx': '50%',
                      '--my': '50%',
                    } as React.CSSProperties
                  }
                >
                  {/* Cursor-Tracking Radial Spotlight */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(420px circle at var(--mx) var(--my), ${SPOTLIGHT_COLOR[project.accentColor]}, transparent 65%)`,
                    }}
                  />

                  <div className="relative z-10 flex flex-1 flex-col">
                    {/* Top Row: Category + Status Pill */}
                    <div className="mb-3.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                        {CATEGORY_LABELS[project.category]}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${statusMeta.badge}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${statusMeta.dot} ${
                            project.status === 'live' && !prefersReducedMotion
                              ? 'animate-pulse'
                              : ''
                          }`}
                        />
                        {statusMeta.label}
                      </span>
                    </div>

                    {/* Interactive HUD Visual Preview */}
                    <ProjectVisual
                      type={project.visualType}
                      accentColor={project.accentColor}
                      imageUrl={project.imageUrl}
                      gallery={project.gallery}
                      title={project.title}
                      compact={!(isAll && project.bentoSpan === 'tall')}
                    />

                    {/* Title & Subtitle */}
                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50 transition-colors group-hover:text-cyan-700 dark:group-hover:text-cyan-200 sm:text-xl">
                          {project.title}
                        </h3>
                        {project.subtitle && (
                          <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                            {project.subtitle}
                          </p>
                        )}
                      </div>
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/80 text-slate-500 dark:text-slate-400 transition-all group-hover:border-cyan-500/40 group-hover:bg-cyan-500/10 group-hover:text-cyan-700 dark:group-hover:text-cyan-300">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                      {project.description}
                    </p>

                    {/* Metric Chips */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.metrics.slice(0, 3).map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-lg border border-slate-200 dark:border-slate-800/90 bg-slate-50 dark:bg-[#0B1220]/90 px-2.5 py-1.5"
                          >
                            <div className="font-mono text-[9px] tracking-wider text-slate-500 uppercase">
                              {metric.label}
                            </div>
                            <div className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Stack Pills Footer */}
                  <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 dark:border-slate-800/70 pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {visibleTech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 dark:border-slate-800/90 bg-slate-100/80 dark:bg-slate-900/70 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {extraTechCount > 0 && (
                        <span className="rounded-md border border-slate-200 dark:border-slate-800/80 bg-slate-100/60 dark:bg-slate-900/50 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          +{extraTechCount}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => onSelectProject(null)}
      />
    </section>
  );
};

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 dark:bg-[#030509]/80 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 0.97, y: 8 }
            }
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-white dark:bg-[#0B1220] p-5 shadow-[0_28px_80px_rgba(15,23,42,0.28)] dark:shadow-[0_28px_80px_rgba(0,0,0,0.85)] sm:p-7"
          >
            {/* Top Header */}
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${STATUS_STYLES[project.status].badge}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${STATUS_STYLES[project.status].dot}`}
                    />
                    {STATUS_STYLES[project.status].label}
                  </span>
                  <span className="rounded-full border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                    {CATEGORY_LABELS[project.category]}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3 w-3" />
                    {project.date}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {project.subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Large Interactive ProjectVisual */}
            <ProjectVisual
              type={project.visualType}
              accentColor={project.accentColor}
              imageUrl={project.imageUrl}
              gallery={project.gallery}
              title={project.title}
              compact={false}
            />

            {/* Measured Metrics Grid */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-200 dark:border-slate-800/90 bg-slate-50 dark:bg-[#0E1729] p-3.5"
                  >
                    <div className="font-mono text-[10px] tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                      {metric.label}
                    </div>
                    <div className="mt-1 font-display text-lg font-semibold text-cyan-700 dark:text-cyan-300">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Overview */}
            <div className="mt-6">
              <h4 className="mb-2 flex items-center gap-2 font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                System Overview
              </h4>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                {project.longDescription}
              </p>
            </div>

            {/* Key Engineering Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="mt-6">
                <h4 className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                  <Cpu className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800/70 bg-slate-50 dark:bg-slate-900/40 px-3.5 py-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Full Technology Tags */}
            <div className="mt-6">
              <h4 className="mb-2.5 font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-700 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Links (Only rendered when URL exists) */}
            {(project.demoUrl || project.githubUrl) && (
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200 dark:border-slate-800/80 pt-5">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 dark:from-cyan-400 dark:to-sky-400 px-4 py-2.5 text-sm font-semibold text-white dark:text-slate-950 shadow-md transition-transform hover:-translate-y-0.5"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 dark:hover:text-cyan-200"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                    GitHub Repository
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
