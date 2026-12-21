import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Anchor,
  Award,
  Building2,
  ChevronDown,
  ChevronUp,
  Cpu,
  ExternalLink,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { Certification } from '../types';

export interface CredentialVaultProps {
  certifications: Certification[];
}

type IssuerFilter =
  | 'All'
  | 'Maritime & IMO'
  | 'IBM'
  | 'Microsoft & LinkedIn'
  | 'Google & HP'
  | 'Engineering & AI';

const ISSUER_GROUPS: IssuerFilter[] = [
  'All',
  'Maritime & IMO',
  'IBM',
  'Microsoft & LinkedIn',
  'Google & HP',
  'Engineering & AI',
];

function getIssuerStyle(group: Certification['issuerGroup']) {
  switch (group) {
    case 'Maritime & IMO':
      return {
        icon: Anchor,
        badge: 'bg-cyan-500/10 text-cyan-700 border-cyan-500/25 dark:bg-cyan-400/10 dark:text-cyan-300 dark:border-cyan-400/25',
        accent: 'hover:border-cyan-500/40 dark:hover:border-cyan-400/40',
      };
    case 'IBM':
      return {
        icon: Cpu,
        badge: 'bg-indigo-500/10 text-indigo-700 border-indigo-500/25 dark:bg-indigo-400/10 dark:text-indigo-300 dark:border-indigo-400/25',
        accent: 'hover:border-indigo-500/40 dark:hover:border-indigo-400/40',
      };
    case 'Microsoft & LinkedIn':
      return {
        icon: Building2,
        badge: 'bg-sky-500/10 text-sky-700 border-sky-500/25 dark:bg-sky-400/10 dark:text-sky-300 dark:border-sky-400/25',
        accent: 'hover:border-sky-500/40 dark:hover:border-sky-400/40',
      };
    case 'Google & HP':
      return {
        icon: Award,
        badge: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:bg-emerald-400/10 dark:text-emerald-300 dark:border-emerald-400/25',
        accent: 'hover:border-emerald-500/40 dark:hover:border-emerald-400/40',
      };
    case 'Engineering & AI':
      return {
        icon: Wrench,
        badge: 'bg-violet-500/10 text-violet-700 border-violet-500/25 dark:bg-violet-400/10 dark:text-violet-300 dark:border-violet-400/25',
        accent: 'hover:border-violet-500/40 dark:hover:border-violet-400/40',
      };
  }
}

export function CredentialVault({ certifications }: CredentialVaultProps) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedGroup, setSelectedGroup] = useState<IssuerFilter>('All');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const counts = useMemo(() => {
    const map: Record<IssuerFilter, number> = {
      All: certifications.length,
      'Maritime & IMO': 0,
      IBM: 0,
      'Microsoft & LinkedIn': 0,
      'Google & HP': 0,
      'Engineering & AI': 0,
    };
    for (const cert of certifications) {
      map[cert.issuerGroup] = (map[cert.issuerGroup] ?? 0) + 1;
    }
    return map;
  }, [certifications]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return certifications.filter((c) => {
      const matchesGroup =
        selectedGroup === 'All' || c.issuerGroup === selectedGroup;
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.date.toLowerCase().includes(q);
      return matchesGroup && matchesQuery;
    });
  }, [certifications, selectedGroup, query]);

  const isDefaultAllView = selectedGroup === 'All' && query.trim() === '';
  const visibleCerts =
    isDefaultAllView && !expanded ? filtered.slice(0, 9) : filtered;

  return (
    <section
      id="credentials"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 dark:border-emerald-400/25 text-emerald-700 dark:text-emerald-300 font-mono text-xs uppercase tracking-[0.18em] mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Credential Vault</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {certifications.length} Certifications &amp; Licenses
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
          STCW Maritime Safety, Tanker Cargo Operations &amp; Duke Oil &amp; Gas alongside Data Science, Generative AI, and Industrial Automation credentials from IBM, Google, Microsoft, and HP.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-panel rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Group Pills */}
          <div className="flex flex-wrap gap-2">
            {ISSUER_GROUPS.map((group) => {
              const active = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => {
                    setSelectedGroup(group);
                    setExpanded(false);
                  }}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 border border-cyan-500/45 dark:border-cyan-400/45'
                      : 'bg-slate-100 dark:bg-slate-900/75 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span>{group}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                      active
                        ? 'bg-cyan-500/20 text-cyan-800 dark:text-cyan-200'
                        : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {counts[group]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search credential or issuer..."
              aria-label="Search credentials"
              className="w-full pl-10 pr-9 py-2 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-500/50 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid */}
      {visibleCerts.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center">
          <Sparkles className="w-8 h-8 text-slate-400 dark:text-slate-500 mx-auto mb-3" />
          <p className="text-slate-700 dark:text-slate-300 font-medium">
            No credentials matched &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedGroup('All');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-cyan-700 dark:text-cyan-300 hover:border-cyan-500/40 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleCerts.map((cert, idx) => {
            const style = getIssuerStyle(cert.issuerGroup);
            const Icon = style.icon;
            return (
              <motion.article
                key={cert.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.25) }}
                className={`glass-panel rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors ${style.accent}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono ${style.badge}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{cert.issuerGroup}</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 shrink-0">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {cert.name}
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-400">
                  <span className="truncate">{cert.issuer}</span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-cyan-700 dark:text-cyan-400 hover:underline shrink-0"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Show All / Collapse Toggle */}
      {isDefaultAllView && filtered.length > 9 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-panel text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-300 hover:border-cyan-500/40 transition-colors cursor-pointer"
          >
            {expanded ? (
              <>
                <ChevronUp className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>Collapse Vault (Showing all {filtered.length})</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>
                  Show All {filtered.length} Credentials (+{filtered.length - 9}{' '}
                  more)
                </span>
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
