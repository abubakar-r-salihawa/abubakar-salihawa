import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { Education, Experience } from '../types';

export interface ExperienceEducationProps {
  experiences: Experience[];
  education: Education[];
}

export function ExperienceEducation({
  experiences,
  education,
}: ExperienceEducationProps) {
  const shouldReduceMotion = useReducedMotion();
  const [mobileTab, setMobileTab] = useState<'experience' | 'education'>('experience');

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 dark:border-indigo-400/25 text-indigo-700 dark:text-indigo-300 font-mono text-xs uppercase tracking-[0.18em] mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Trajectory &amp; Foundations</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Experience &amp; Education
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
          Nine months of supervised tanker engine-room sea service aboard MT ST ILHAAM, financial data reconciliation at A.A. Rano, and AI/full-stack product leadership at SALNERA.
        </p>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="flex lg:hidden p-1 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 mb-8 shadow-sm">
        <button
          type="button"
          onClick={() => setMobileTab('experience')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            mobileTab === 'experience'
              ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border border-cyan-500/30 dark:border-cyan-400/30'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Experience ({experiences.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('education')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            mobileTab === 'education'
              ? 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 dark:border-indigo-400/30'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Education ({education.length})</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Experience Column */}
        <div
          className={`lg:col-span-7 ${
            mobileTab === 'experience' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/25 dark:border-cyan-400/25 flex items-center justify-center text-cyan-700 dark:text-cyan-300">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Engineering &amp; Studio Experience
              </h3>
              <p className="font-mono text-[11px] text-slate-500 uppercase tracking-wider">
                Chronological Operational Log
              </p>
            </div>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-6">
            {/* Animated Spine */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{ originY: 0 }}
              className="absolute left-2 sm:left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500 via-indigo-500/60 to-slate-200 dark:to-slate-800"
            />

            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative glass-panel rounded-2xl p-6 transition-colors hover:border-cyan-500/35 dark:hover:border-cyan-400/35"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] sm:-left-[27px] top-7 w-3.5 h-3.5 rounded-full border-2 ${
                    exp.current
                      ? 'bg-cyan-500 dark:bg-cyan-400 border-white dark:border-slate-950 shadow-[0_0_14px_rgba(34,211,238,0.85)]'
                      : 'bg-white dark:bg-slate-900 border-indigo-500 dark:border-indigo-400'
                  }`}
                />

                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                        {exp.role}
                      </h4>
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-mono text-[10px] uppercase tracking-wider">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300 mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-500 dark:text-slate-400 font-mono">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                      {exp.startDate} — {exp.endDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-500">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {exp.description.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400/80 mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 dark:border-slate-800/80">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div
          className={`lg:col-span-5 ${
            mobileTab === 'education' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/25 dark:border-indigo-400/25 flex items-center justify-center text-indigo-700 dark:text-indigo-300">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Academic Credentials
              </h3>
              <p className="font-mono text-[11px] text-slate-500 uppercase tracking-wider">
                Degrees &amp; Formal Training
              </p>
            </div>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-5">
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{ originY: 0 }}
              className="absolute left-2 sm:left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-indigo-500 via-violet-500/50 to-slate-200 dark:to-slate-800"
            />

            {education.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative glass-panel rounded-2xl p-5 sm:p-6 transition-colors hover:border-indigo-500/35 dark:hover:border-indigo-400/35"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[27px] top-6 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-indigo-500 dark:border-indigo-400"
                />

                <div className="flex items-center justify-between gap-2 text-xs font-mono text-indigo-700 dark:text-indigo-300 mb-1.5">
                  <span>
                    {edu.startDate} — {edu.endDate}
                  </span>
                  <span className="text-slate-500">{edu.location}</span>
                </div>

                <h4 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  {edu.degree}
                </h4>
                <p className="text-sm text-cyan-700 dark:text-cyan-300/90 font-medium">
                  {edu.field}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 mb-3">
                  {edu.institution}
                </p>

                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="space-y-1.5 pt-3 border-t border-slate-200 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {edu.achievements.map((ach) => (
                      <li key={ach} className="flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-indigo-500 dark:bg-indigo-400 mt-1.5 shrink-0" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
