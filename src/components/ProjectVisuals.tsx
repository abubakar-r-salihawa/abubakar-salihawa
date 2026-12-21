import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Project, ProjectVisualType } from '../types';

interface ProjectVisualProps {
  type: ProjectVisualType;
  accentColor: Project['accentColor'];
  imageUrl?: string;
  gallery?: string[];
  title?: string;
  compact?: boolean;
}

const ACCENT_TOKENS: Record<
  Project['accentColor'],
  {
    stroke: string;
    strokeMuted: string;
    fillSoft: string;
    text: string;
    badgeBg: string;
    badgeBorder: string;
    glow: string;
  }
> = {
  cyan: {
    stroke: '#22D3EE',
    strokeMuted: 'rgba(34, 211, 238, 0.25)',
    fillSoft: 'rgba(34, 211, 238, 0.12)',
    text: 'text-cyan-300',
    badgeBg: 'bg-cyan-500/10',
    badgeBorder: 'border-cyan-400/30',
    glow: 'rgba(34, 211, 238, 0.22)',
  },
  indigo: {
    stroke: '#818CF8',
    strokeMuted: 'rgba(129, 140, 248, 0.25)',
    fillSoft: 'rgba(99, 102, 241, 0.14)',
    text: 'text-indigo-300',
    badgeBg: 'bg-indigo-500/10',
    badgeBorder: 'border-indigo-400/30',
    glow: 'rgba(99, 102, 241, 0.22)',
  },
  emerald: {
    stroke: '#34D399',
    strokeMuted: 'rgba(52, 211, 153, 0.25)',
    fillSoft: 'rgba(16, 185, 129, 0.12)',
    text: 'text-emerald-300',
    badgeBg: 'bg-emerald-500/10',
    badgeBorder: 'border-emerald-400/30',
    glow: 'rgba(16, 185, 129, 0.22)',
  },
  amber: {
    stroke: '#FBBF24',
    strokeMuted: 'rgba(251, 191, 36, 0.25)',
    fillSoft: 'rgba(245, 158, 11, 0.12)',
    text: 'text-amber-300',
    badgeBg: 'bg-amber-500/10',
    badgeBorder: 'border-amber-400/30',
    glow: 'rgba(245, 158, 11, 0.2)',
  },
  violet: {
    stroke: '#A78BFA',
    strokeMuted: 'rgba(167, 139, 250, 0.25)',
    fillSoft: 'rgba(139, 92, 246, 0.14)',
    text: 'text-violet-300',
    badgeBg: 'bg-violet-500/10',
    badgeBorder: 'border-violet-400/30',
    glow: 'rgba(139, 92, 246, 0.22)',
  },
};

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  type,
  accentColor,
  imageUrl,
  gallery,
  title,
  compact = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const token = ACCENT_TOKENS[accentColor];

  const allImages = useMemo(() => {
    const raw = [
      ...(imageUrl && imageUrl.trim() ? [imageUrl.trim()] : []),
      ...(gallery || []).map((u) => u.trim()).filter(Boolean),
    ];
    return Array.from(new Set(raw)).filter((u) => !failedUrls[u]);
  }, [imageUrl, gallery, failedUrls]);

  useEffect(() => {
    setActiveSlide(0);
  }, [imageUrl, gallery]);

  const safeIndex = allImages.length > 0 ? Math.min(activeSlide, allImages.length - 1) : 0;
  const currentImg = allImages[safeIndex];
  const showCustomImage = Boolean(currentImg);

  return (
    <div className="space-y-2.5">
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-[#070D19] shadow-inner select-none ${
          compact ? 'h-52 sm:h-56' : 'h-64 sm:h-80'
        }`}
      >
        {showCustomImage ? (
          <>
            <img
              src={currentImg}
              alt={`${title || type} preview ${safeIndex + 1}`}
              onError={() =>
                setFailedUrls((prev) => ({ ...prev, [currentImg]: true }))
              }
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060911]/85 via-transparent to-[#060911]/55"
            />
            <div className="pointer-events-none absolute inset-x-3 top-2.5 z-10 flex items-center justify-between font-mono text-[10px] tracking-wider text-slate-200">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#060911]/75 px-2.5 py-0.5 backdrop-blur-md border border-white/10">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: token.stroke }}
                />
                SYS://{type.toUpperCase()}
              </span>
              <span className="rounded-full bg-[#060911]/75 px-2 py-0.5 text-slate-300 backdrop-blur-md border border-white/10">
                {allImages.length > 1
                  ? `${safeIndex + 1} / ${allImages.length}`
                  : 'PREVIEW'}
              </span>
            </div>

            {/* Carousel Arrows in Full Case Study Modal */}
            {!compact && allImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlide((prev) =>
                      (prev - 1 + allImages.length) % allImages.length
                    );
                  }}
                  aria-label="Previous project image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#060911]/75 border border-white/15 text-white hover:border-cyan-400/60 hover:text-cyan-300 backdrop-blur-md cursor-pointer transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlide((prev) => (prev + 1) % allImages.length);
                  }}
                  aria-label="Next project image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#060911]/75 border border-white/15 text-white hover:border-cyan-400/60 hover:text-cyan-300 backdrop-blur-md cursor-pointer transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </>
        ) : (
          <>
            {/* Subtle HUD Grid & Radial Glow */}
            <div
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 35%, ${token.glow}, transparent 68%)`,
              }}
            />

            {/* Top Corner HUD Frame */}
            <div className="pointer-events-none absolute inset-x-3 top-2.5 z-10 flex items-center justify-between font-mono text-[10px] tracking-wider text-slate-400">
              <span className="flex items-center gap-1.5">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: token.stroke }}
                />
                SYS://{type.toUpperCase()}
              </span>
              <span className="text-slate-500">TELEMETRY_HUD</span>
            </div>

            {/* Visual Body */}
            <div className="relative z-[1] h-full w-full pt-7">
              {renderVisual(type, token, Boolean(prefersReducedMotion), compact)}
            </div>
          </>
        )}
      </div>

      {/* Thumbnail Strip when viewing multiple images in Case Study Modal */}
      {!compact && allImages.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {allImages.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all cursor-pointer ${
                idx === safeIndex
                  ? 'border-cyan-400 ring-2 ring-cyan-400/30'
                  : 'border-slate-300 dark:border-slate-800 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`${title || type} thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

function renderVisual(
  type: ProjectVisualType,
  token: (typeof ACCENT_TOKENS)['cyan'],
  reduced: boolean,
  compact: boolean
) {
  switch (type) {
    case 'ecocycle':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3 gap-1">
          <svg viewBox="0 0 320 96" className="min-h-0 flex-1 w-full overflow-visible">
            {/* Corridor dashed logistics routes */}
            <path
              d="M 28 76 Q 95 20, 160 54 T 292 34"
              fill="none"
              stroke={token.strokeMuted}
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <motion.path
              d="M 28 76 Q 95 20, 160 54 T 292 34"
              fill="none"
              stroke={token.stroke}
              strokeWidth="2"
              strokeLinecap="round"
              initial={reduced ? undefined : { pathLength: 0.25, opacity: 0.6 }}
              animate={reduced ? undefined : { pathLength: [0.25, 1, 0.25], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <path
              d="M 48 30 C 108 32, 120 88, 200 84 C 242 82, 268 58, 292 34"
              fill="none"
              stroke="rgba(148,163,184,0.2)"
              strokeWidth="1.2"
            />
            {/* Verified Nodes */}
            {[
              { x: 28, y: 76, label: 'NODE_01' },
              { x: 160, y: 54, label: 'HUB_CENTRAL' },
              { x: 292, y: 34, label: 'RECYCLER_OK' },
            ].map((node, i) => (
              <g key={node.label}>
                {!reduced && (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="10"
                    fill={token.fillSoft}
                    animate={{ r: [7, 13, 7], opacity: [0.7, 0.15, 0.7] }}
                    transition={{ duration: 2.4, delay: i * 0.5, repeat: Infinity }}
                  />
                )}
                <circle cx={node.x} cy={node.y} r="4" fill="#060911" stroke={token.stroke} strokeWidth="2" />
                <text
                  x={node.x}
                  y={node.y + 15}
                  textAnchor={i === 0 ? 'start' : i === 2 ? 'end' : 'middle'}
                  className="fill-slate-400 font-mono text-[8px]"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
          <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
            <div className="rounded-lg border border-slate-800/80 bg-slate-900/60 px-2 py-1">
              <div className="text-[8px] text-slate-500">RECOVERY</div>
              <div className={token.text}>14.8 t/wk</div>
            </div>
            <div className="rounded-lg border border-slate-800/80 bg-slate-900/60 px-2 py-1">
              <div className="text-[8px] text-slate-500">VERIFIED</div>
              <div className="text-slate-200">98.4%</div>
            </div>
            <div className="rounded-lg border border-slate-800/80 bg-slate-900/60 px-2 py-1">
              <div className="text-[8px] text-slate-500">LEDGER</div>
              <div className="text-emerald-300">SYNCED</div>
            </div>
          </div>
        </div>
      );

    case 'ai-guardian':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <svg viewBox="0 0 320 120" className="h-full w-full">
            {/* Tactical contour lines */}
            <path d="M 10 95 Q 85 75 160 88 T 310 68" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
            <path d="M 10 35 Q 110 18 190 40 T 310 25" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
            {/* Katsina -> Funtua -> Zaria corridor */}
            <path
              d="M 40 30 L 145 64 L 278 92"
              fill="none"
              stroke={token.stroke}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M 40 30 Q 158 22 278 92"
              fill="none"
              stroke="rgba(148,163,184,0.35)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            {/* Hazard alert pulse near Funtua segment */}
            {!reduced && (
              <motion.circle
                cx="198"
                cy="75"
                r="14"
                fill="rgba(244, 63, 94, 0.22)"
                stroke="rgba(244, 63, 94, 0.65)"
                strokeWidth="1"
                animate={{ r: [6, 18, 6], opacity: [0.9, 0.1, 0.9] }}
                transition={{ duration: 2.1, repeat: Infinity }}
              />
            )}
            <circle cx="198" cy="75" r="3.5" fill="#F43F5E" />
            <text x="206" y="72" className="fill-rose-300 font-mono text-[8px]">
              ALERT_REVIEWED
            </text>

            {/* Waypoints */}
            {[
              { x: 40, y: 30, name: 'KATSINA' },
              { x: 145, y: 64, name: 'FUNTUA' },
              { x: 278, y: 92, name: 'ZARIA' },
            ].map((wp) => (
              <g key={wp.name}>
                <circle cx={wp.x} cy={wp.y} r="4.5" fill="#060911" stroke={token.stroke} strokeWidth="2" />
                <text x={wp.x + 7} y={wp.y - 6} className="fill-slate-200 font-mono text-[8.5px] font-semibold">
                  {wp.name}
                </text>
              </g>
            ))}
          </svg>
          <div className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-900/65 px-2.5 py-1.5 font-mono text-[10px]">
            <span className="text-slate-400">CORRIDOR_RISK: <strong className={token.text}>MODERATE</strong></span>
            <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-[9px] text-rose-300">1 VERIFIED</span>
          </div>
        </div>
      );

    case 'fraud-ml':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <div className="grid h-full grid-cols-12 items-center gap-2">
            <svg viewBox="0 0 180 110" className="col-span-7 h-full w-full">
              {/* Axes */}
              <line x1="20" y1="95" x2="168" y2="95" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
              <line x1="20" y1="12" x2="20" y2="95" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
              {/* Diagonal random baseline */}
              <line x1="20" y1="95" x2="165" y2="15" stroke="rgba(148,163,184,0.2)" strokeDasharray="3 3" strokeWidth="1" />
              {/* ROC Curve */}
              <motion.path
                d="M 20 95 Q 24 22 65 18 T 165 15"
                fill="none"
                stroke={token.stroke}
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={reduced ? undefined : { pathLength: 0 }}
                animate={reduced ? undefined : { pathLength: 1 }}
                transition={{ duration: 1.6, ease: 'easeOut' }}
              />
              <path
                d="M 20 95 Q 24 22 65 18 T 165 15 L 165 95 Z"
                fill={token.fillSoft}
              />
              <text x="86" y="54" className="fill-slate-200 font-mono text-[9px] font-semibold">
                AUC 0.966
              </text>
              <text x="86" y="66" className="fill-slate-400 font-mono text-[8px]">
                PREC 94.7%
              </text>
            </svg>

            {/* Anomaly Matrix */}
            <div className="col-span-5 flex flex-col gap-1.5 font-mono text-[9px]">
              <div className="text-[8px] text-slate-400">ANOMALY MATRIX</div>
              <div className="grid grid-cols-2 gap-1">
                <div className="rounded border border-emerald-500/30 bg-emerald-500/10 p-1.5 text-center">
                  <div className="text-[7px] text-slate-400">TN</div>
                  <div className="text-emerald-300">56,858</div>
                </div>
                <div className="rounded border border-slate-700/70 bg-slate-900/70 p-1.5 text-center">
                  <div className="text-[7px] text-slate-400">FP</div>
                  <div className="text-slate-300">4</div>
                </div>
                <div className="rounded border border-slate-700/70 bg-slate-900/70 p-1.5 text-center">
                  <div className="text-[7px] text-slate-400">FN</div>
                  <div className="text-amber-300">23</div>
                </div>
                <div className="rounded border border-indigo-400/40 bg-indigo-500/15 p-1.5 text-center">
                  <div className="text-[7px] text-slate-400">TP</div>
                  <div className="text-indigo-300">72</div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>FOLD-ISOLATED SMOTE</span>
            <span className={token.text}>284,807 TX</span>
          </div>
        </div>
      );

    case 'quantum':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <div className="grid h-full grid-cols-12 items-center gap-2">
            {/* Bloch Sphere Wireframe */}
            <svg viewBox="0 0 110 110" className="col-span-4 h-full w-full">
              <circle cx="55" cy="55" r="38" fill="none" stroke={token.strokeMuted} strokeWidth="1.2" />
              <ellipse cx="55" cy="55" rx="38" ry="13" fill="none" stroke="rgba(148,163,184,0.25)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="55" y1="12" x2="55" y2="98" stroke="rgba(148,163,184,0.25)" strokeWidth="1" />
              <motion.line
                x1="55"
                y1="55"
                x2="78"
                y2="28"
                stroke={token.stroke}
                strokeWidth="2"
                strokeLinecap="round"
                animate={reduced ? undefined : { x2: [78, 68, 78], y2: [28, 34, 28] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <circle cx="55" cy="55" r="2.5" fill={token.stroke} />
              <text x="51" y="10" className="fill-slate-400 font-mono text-[8px]">|0⟩</text>
              <text x="51" y="106" className="fill-slate-400 font-mono text-[8px]">|1⟩</text>
            </svg>

            {/* Drift calibration waveform */}
            <svg viewBox="0 0 200 100" className="col-span-8 h-full w-full">
              <path
                d="M 8 52 Q 35 16, 62 52 T 116 52 T 170 52 T 195 52"
                fill="none"
                stroke="rgba(148,163,184,0.22)"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <motion.path
                d="M 8 52 Q 35 20, 62 52 T 116 50 T 170 52 T 195 48"
                fill="none"
                stroke={token.stroke}
                strokeWidth="2.2"
                animate={
                  reduced
                    ? undefined
                    : {
                        d: [
                          'M 8 52 Q 35 20, 62 52 T 116 50 T 170 52 T 195 48',
                          'M 8 52 Q 35 30, 62 52 T 116 54 T 170 50 T 195 52',
                          'M 8 52 Q 35 20, 62 52 T 116 50 T 170 52 T 195 48',
                        ],
                      }
                }
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <rect x="74" y="14" width="52" height="16" rx="4" fill={token.fillSoft} stroke={token.strokeMuted} />
              <text x="100" y="25" textAnchor="middle" className="fill-violet-200 font-mono text-[7.5px]">
                OCPD PRIOR
              </text>
            </svg>
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>DRIFT + LEAKAGE RESILIENT</span>
            <span className={token.text}>OPEN_QUANTUM</span>
          </div>
        </div>
      );

    case 'finsuite':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3 font-mono">
          <div className="space-y-1.5 pt-1">
            {[
              { id: 'TX-8841', label: 'BANK_FEED ↔ GL_104', status: 'MATCHED', val: '₦420,500' },
              { id: 'TX-8842', label: 'PAYE_STATUTORY_BAND', status: 'VERIFIED', val: '19% / 21%' },
              { id: 'TX-8843', label: 'SPLIT_SETTLEMENT_Δ', status: 'RESOLVED', val: '₦0.00' },
            ].map((row, idx) => (
              <motion.div
                key={row.id}
                initial={reduced ? undefined : { opacity: 0.7, x: -4 }}
                animate={reduced ? undefined : { opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.12 }}
                className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-900/65 px-2.5 py-1.5 text-[10px]"
              >
                <div className="flex items-center gap-2">
                  <span className="text-slate-500">{row.id}</span>
                  <span className="text-slate-200">{row.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">{row.val}</span>
                  <span className={`rounded px-1.5 py-0.5 text-[8px] ${token.badgeBg} ${token.text}`}>
                    {row.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[9px] text-slate-400">
            <span>CRA + PENSION + NHF</span>
            <span className={token.text}>RECONCILED 100%</span>
          </div>
        </div>
      );

    case 'zarahs':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <div className="grid h-full grid-cols-12 items-center gap-2.5 pt-1">
            {/* Storefront Spatial Card */}
            <div className="col-span-8 flex h-full flex-col justify-between rounded-lg border border-slate-800/80 bg-slate-900/60 p-2.5">
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="text-slate-300">ZARAH_CART_API</span>
                <span className={token.text}>RLS ACTIVE</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-10 rounded border border-slate-800 bg-gradient-to-br from-amber-500/15 to-slate-900/80 p-1.5"
                  >
                    <div className="h-2 w-8 rounded-full bg-amber-400/30" />
                    <div className="mt-1.5 h-1.5 w-5 rounded-full bg-slate-700" />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
                <span>EDGE CHECKOUT</span>
                <span className="text-emerald-300">200 OK</span>
              </div>
            </div>

            {/* Capacitor Mobile Sync Badge */}
            <div className="col-span-4 flex h-full flex-col items-center justify-center rounded-lg border border-amber-400/25 bg-amber-500/5 p-2 text-center font-mono">
              <div className="mb-1.5 flex h-9 w-6 flex-col items-center justify-between rounded-md border border-amber-400/50 bg-[#060911] p-1">
                <div className="h-0.5 w-2 rounded-full bg-slate-600" />
                <motion.div
                  className="h-2 w-2 rounded-full bg-amber-400"
                  animate={reduced ? undefined : { scale: [1, 1.35, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="h-0.5 w-2.5 rounded-full bg-slate-700" />
              </div>
              <div className="text-[8px] text-amber-300">CAPACITOR</div>
              <div className="text-[7px] text-slate-400">iOS + ANDROID</div>
            </div>
          </div>
        </div>
      );

    case 'sounding':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <svg viewBox="0 0 320 112" className="h-full w-full">
            {/* Tank cross-section */}
            <path
              d="M 28 24 L 152 24 L 142 90 L 38 90 Z"
              fill="rgba(15,23,42,0.75)"
              stroke="rgba(148,163,184,0.35)"
              strokeWidth="1.5"
            />
            {/* Tilted fluid surface (trim/list) */}
            <motion.path
              d="M 32 54 L 148 44 L 142 90 L 38 90 Z"
              fill={token.fillSoft}
              stroke={token.stroke}
              strokeWidth="1.5"
              animate={
                reduced
                  ? undefined
                  : {
                      d: [
                        'M 32 54 L 148 44 L 142 90 L 38 90 Z',
                        'M 32 48 L 148 52 L 142 90 L 38 90 Z',
                        'M 32 54 L 148 44 L 142 90 L 38 90 Z',
                      ],
                    }
              }
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Sounding rod */}
            <line x1="90" y1="14" x2="90" y2="90" stroke="#F8FAFC" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="90" cy="49" r="3" fill={token.stroke} />
            <text x="90" y="104" textAnchor="middle" className="fill-slate-400 font-mono text-[8px]">
              TANK CROSS-SECTION
            </text>

            {/* Calibration curve on right */}
            <line x1="184" y1="90" x2="298" y2="90" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
            <line x1="184" y1="22" x2="184" y2="90" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
            <path d="M 184 90 Q 220 78, 250 48 T 296 24" fill="none" stroke={token.stroke} strokeWidth="2" />
            <circle cx="246" cy="52" r="3" fill="#060911" stroke={token.stroke} strokeWidth="1.5" />
            <text x="242" y="104" textAnchor="middle" className="fill-slate-400 font-mono text-[8px]">
              TRIM/LIST CURVE
            </text>
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>TRIM: -1.4m · HEEL: +2.0°</span>
            <span className={token.text}>412.6 m³</span>
          </div>
        </div>
      );

    case 'delta-hmi':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <svg viewBox="0 0 320 110" className="h-full w-full">
            {/* Mains & Gen nodes */}
            <rect x="20" y="20" width="76" height="32" rx="6" fill="rgba(15,23,42,0.85)" stroke="rgba(148,163,184,0.35)" />
            <text x="58" y="34" textAnchor="middle" className="fill-slate-400 font-mono text-[7.5px]">MAINS_GRID</text>
            <text x="58" y="45" textAnchor="middle" className="fill-slate-300 font-mono text-[8.5px]">0.0 kV</text>

            <rect x="224" y="20" width="76" height="32" rx="6" fill={token.fillSoft} stroke={token.stroke} />
            <text x="262" y="34" textAnchor="middle" className="fill-amber-200 font-mono text-[7.5px]">GEN_SET_01</text>
            <text x="262" y="45" textAnchor="middle" className="fill-amber-300 font-mono text-[8.5px]">415V · 50Hz</text>

            {/* Interlock Busbar */}
            <line x1="96" y1="36" x2="144" y2="36" stroke="rgba(148,163,184,0.3)" strokeWidth="2" />
            <line x1="176" y1="36" x2="224" y2="36" stroke={token.stroke} strokeWidth="2" />
            {/* Interlock diamond */}
            <polygon points="160,22 174,36 160,50 146,36" fill="#060911" stroke={token.stroke} strokeWidth="1.5" />
            <text x="160" y="39" textAnchor="middle" className="fill-amber-300 font-mono text-[7px]">ATS</text>

            {/* Load Bus */}
            <line x1="160" y1="50" x2="160" y2="74" stroke={token.stroke} strokeWidth="2" />
            <rect x="106" y="74" width="108" height="24" rx="5" fill="rgba(15,23,42,0.85)" stroke={token.strokeMuted} />
            <text x="160" y="89" textAnchor="middle" className="fill-slate-200 font-mono text-[8px]">SUBSTATION LOAD BUS</text>
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>PLC INTERLOCK: SAFE</span>
            <span className={token.text}>GEN_ACTIVE</span>
          </div>
        </div>
      );

    case 'otto-robot':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <svg viewBox="0 0 320 112" className="h-full w-full">
            {/* Radar rings */}
            <circle cx="160" cy="88" r="24" fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
            <circle cx="160" cy="88" r="48" fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="1" />
            <circle cx="160" cy="88" r="72" fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="1" strokeDasharray="3 3" />

            {/* Ultrasonic sensor cone */}
            <motion.path
              d="M 160 88 L 112 22 A 78 78 0 0 1 208 22 Z"
              fill={token.fillSoft}
              stroke={token.strokeMuted}
              strokeWidth="1"
              animate={reduced ? undefined : { opacity: [0.45, 0.85, 0.45] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            {/* Ping arcs */}
            {!reduced && (
              <motion.path
                d="M 134 52 A 42 42 0 0 1 186 52"
                fill="none"
                stroke={token.stroke}
                strokeWidth="2"
                animate={{ scale: [0.7, 1.35], opacity: [0.9, 0] }}
                style={{ transformOrigin: '160px 88px' }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
            )}
            {/* Obstacle blip */}
            <circle cx="182" cy="40" r="4" fill="#F43F5E" />
            <text x="190" y="39" className="fill-rose-300 font-mono text-[8px]">OBJ 28cm</text>
            {/* Otto origin */}
            <rect x="148" y="80" width="24" height="16" rx="4" fill="#060911" stroke={token.stroke} strokeWidth="1.5" />
            <circle cx="155" cy="88" r="2" fill={token.stroke} />
            <circle cx="165" cy="88" r="2" fill={token.stroke} />
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>BIPEDAL GAIT: REROUTE_L</span>
            <span className={token.text}>HC-SR04 OK</span>
          </div>
        </div>
      );

    case 'robotic-arm':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <svg viewBox="0 0 320 112" className="h-full w-full">
            <path d="M 60 92 A 95 95 0 0 1 255 68" fill="none" stroke={token.strokeMuted} strokeWidth="1.2" strokeDasharray="4 4" />
            <rect x="58" y="86" width="44" height="14" rx="3" fill="rgba(15,23,42,0.9)" stroke="rgba(148,163,184,0.4)" />
            <motion.g
              animate={reduced ? undefined : { rotate: [-6, 8, -6] }}
              style={{ transformOrigin: '80px 86px' }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <line x1="80" y1="86" x2="148" y2="42" stroke={token.stroke} strokeWidth="4" strokeLinecap="round" />
              <circle cx="148" cy="42" r="5" fill="#060911" stroke={token.stroke} strokeWidth="2" />
              <line x1="148" y1="42" x2="222" y2="54" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
              <circle cx="222" cy="54" r="4" fill={token.stroke} />
            </motion.g>
            <circle cx="80" cy="86" r="5.5" fill="#060911" stroke={token.stroke} strokeWidth="2" />
            <text x="152" y="28" className="fill-slate-300 font-mono text-[8px]">θ₁=42° · θ₂=118°</text>
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>4-DOF KINEMATICS</span>
            <span className={token.text}>SERVO SYNC</span>
          </div>
        </div>
      );

    case 'case-studies':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <svg viewBox="0 0 320 110" className="h-full w-full">
            <line x1="28" y1="92" x2="296" y2="92" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
            <line x1="28" y1="16" x2="28" y2="92" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
            {/* Regression line */}
            <motion.line
              x1="34"
              y1="86"
              x2="286"
              y2="20"
              stroke={token.stroke}
              strokeWidth="2"
              initial={reduced ? undefined : { pathLength: 0 }}
              animate={reduced ? undefined : { pathLength: 1 }}
              transition={{ duration: 1.2 }}
            />
            {/* Scatter points */}
            {[
              [48, 82], [68, 74], [86, 76], [108, 63], [128, 60],
              [148, 52], [170, 50], [192, 41], [216, 38], [240, 30], [266, 26],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="3" fill={token.stroke} fillOpacity="0.8" />
            ))}
            <rect x="40" y="18" width="94" height="26" rx="5" fill="rgba(15,23,42,0.85)" stroke={token.strokeMuted} />
            <text x="87" y="29" textAnchor="middle" className="fill-emerald-300 font-mono text-[8.5px] font-semibold">
              R² = 0.94
            </text>
            <text x="87" y="39" textAnchor="middle" className="fill-slate-400 font-mono text-[7.5px]">
              RMSE = 2,800
            </text>
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>CAR & TECH VALUATION</span>
            <span className={token.text}>RESIDUALS_OK</span>
          </div>
        </div>
      );

    case 'eda-retail':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <svg viewBox="0 0 320 110" className="h-full w-full">
            {/* Histogram bars */}
            {[18, 34, 58, 72, 64, 42, 26, 14, 9].map((h, i) => (
              <rect
                key={i}
                x={28 + i * 28}
                y={88 - h}
                width="18"
                height={h}
                rx="2"
                fill={i === 3 || i === 4 ? token.stroke : token.fillSoft}
                stroke={token.strokeMuted}
                strokeWidth="1"
              />
            ))}
            {/* IQR Boxplot overlay at top */}
            <line x1="65" y1="16" x2="235" y2="16" stroke="rgba(148,163,184,0.45)" strokeWidth="1.2" />
            <rect x="105" y="10" width="78" height="12" rx="2" fill="rgba(15,23,42,0.9)" stroke={token.stroke} strokeWidth="1.4" />
            <line x1="142" y1="10" x2="142" y2="22" stroke={token.stroke} strokeWidth="2" />
            <circle cx="268" cy="16" r="2.5" fill="#FBBF24" />
            <text x="275" y="19" className="fill-amber-300 font-mono text-[7.5px]">IQR</text>
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>N = 1,200 ORDERS</span>
            <span className={token.text}>IMPUTED + RFM</span>
          </div>
        </div>
      );

    case 'mediasniffer':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <svg viewBox="0 0 320 105" className="min-h-0 flex-1 w-full">
            {/* Stream manifest blocks */}
            <rect x="20" y="18" width="90" height="68" rx="6" fill="rgba(15,23,42,0.85)" stroke={token.strokeMuted} strokeWidth="1.2" />
            <text x="65" y="34" textAnchor="middle" className="fill-cyan-300 font-mono text-[8px]">HLS_MANIFEST</text>
            <line x1="34" y1="45" x2="96" y2="45" stroke="rgba(148,163,184,0.35)" strokeWidth="2" />
            <line x1="34" y1="56" x2="88" y2="56" stroke="rgba(148,163,184,0.25)" strokeWidth="2" />
            <line x1="34" y1="67" x2="92" y2="67" stroke={token.stroke} strokeWidth="2" />
            {/* Pipeline arrows */}
            <path d="M 114 52 L 154 52" stroke={token.stroke} strokeWidth="1.8" strokeDasharray="3 3" />
            <rect x="158" y="24" width="66" height="56" rx="6" fill="rgba(15,23,42,0.9)" stroke={token.stroke} strokeWidth="1.5" />
            <text x="191" y="47" textAnchor="middle" className="fill-slate-100 font-mono text-[8px] font-semibold">FastAPI</text>
            <text x="191" y="60" textAnchor="middle" className="fill-cyan-300 font-mono text-[7px]">1080p · AAC</text>
            {/* Output chunk stream */}
            <path d="M 228 52 L 260 52" stroke={token.stroke} strokeWidth="1.8" />
            <rect x="262" y="30" width="42" height="44" rx="6" fill={token.fillSoft} stroke={token.stroke} strokeWidth="1.4" />
            <text x="283" y="55" textAnchor="middle" className="fill-emerald-300 font-mono text-[8px]">98%</text>
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>REST API · CLI PIPELINE</span>
            <span className={token.text}>STREAM_DETECTED</span>
          </div>
        </div>
      );

    case 'elastic-strings':
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <svg viewBox="0 0 320 105" className="min-h-0 flex-1 w-full">
            {/* Anchor posts */}
            <circle cx="28" cy="54" r="4.5" fill="#060911" stroke={token.stroke} strokeWidth="2" />
            <circle cx="292" cy="54" r="4.5" fill="#060911" stroke={token.stroke} strokeWidth="2" />
            {/* Equilibrium baseline */}
            <line x1="28" y1="54" x2="292" y2="54" stroke="rgba(148,163,184,0.22)" strokeWidth="1" strokeDasharray="4 4" />
            {/* Harmonic waveforms */}
            <path d="M 28 54 Q 94 14, 160 54 T 292 54" fill="none" stroke="rgba(129,140,248,0.35)" strokeWidth="1.5" />
            <motion.path
              d="M 28 54 Q 94 92, 160 54 T 292 54"
              fill="none"
              stroke={token.stroke}
              strokeWidth="2.4"
              animate={reduced ? undefined : { opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="104" cy="70" r="5" fill={token.fillSoft} stroke={token.stroke} strokeWidth="1.6" />
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>SPRING-MASS HARMONICS</span>
            <span className={token.text}>60 FPS GESTURE</span>
          </div>
        </div>
      );

    case 'smart-iot':
    default:
      return (
        <div className="flex h-full flex-col justify-between px-3.5 pb-3">
          <svg viewBox="0 0 320 110" className="h-full w-full">
            {/* Mesh links */}
            <line x1="160" y1="54" x2="62" y2="30" stroke={token.strokeMuted} strokeWidth="1.5" />
            <line x1="160" y1="54" x2="62" y2="82" stroke={token.strokeMuted} strokeWidth="1.5" />
            <line x1="160" y1="54" x2="258" y2="54" stroke={token.stroke} strokeWidth="1.8" />
            {/* Central ESP32 Hub */}
            <rect x="128" y="38" width="64" height="32" rx="6" fill="#060911" stroke={token.stroke} strokeWidth="1.8" />
            <text x="160" y="53" textAnchor="middle" className="fill-violet-200 font-mono text-[8.5px] font-semibold">
              ESP32_CORE
            </text>
            <text x="160" y="63" textAnchor="middle" className="fill-slate-400 font-mono text-[7px]">
              Wi-Fi · BLE
            </text>
            {/* Peripheral nodes */}
            {[
              { x: 62, y: 30, label: 'RELAY_CH4' },
              { x: 62, y: 82, label: 'SOIL_VALVE' },
              { x: 258, y: 54, label: 'ARM_SERVO' },
            ].map((node, i) => (
              <g key={node.label}>
                {!reduced && (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="8"
                    fill={token.fillSoft}
                    animate={{ r: [6, 11, 6], opacity: [0.7, 0.2, 0.7] }}
                    transition={{ duration: 2.3, delay: i * 0.4, repeat: Infinity }}
                  />
                )}
                <circle cx={node.x} cy={node.y} r="4" fill="#060911" stroke={token.stroke} strokeWidth="1.8" />
                <text x={node.x} y={node.y + 15} textAnchor="middle" className="fill-slate-300 font-mono text-[7.5px]">
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>3 EMBEDDED SYSTEMS</span>
            <span className={token.text}>{compact ? 'TELEMETRY_LIVE' : 'CLOSED-LOOP ACTIVE'}</span>
          </div>
        </div>
      );
  }
}
