import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Download,
  Edit3,
  ImagePlus,
  Lock,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { Project, ProjectCategory, ProjectVisualType } from '../types';

export interface ProjectManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onSaveProjects: (projects: Project[]) => void;
  onResetDefaults: () => void;
}

const STUDIO_PASSCODE = 'salnera2024';

const VISUAL_TYPES: { id: ProjectVisualType; label: string }[] = [
  { id: 'ecocycle', label: 'EcoCycle Network HUD' },
  { id: 'ai-guardian', label: 'Corridor Route HUD' },
  { id: 'fraud-ml', label: 'ROC-AUC / ML Curve HUD' },
  { id: 'quantum', label: 'Quantum Drift Wave HUD' },
  { id: 'finsuite', label: 'FinSuite Ledger HUD' },
  { id: 'zarahs', label: 'Commerce Storefront HUD' },
  { id: 'sounding', label: 'Marine Vessel Tank HUD' },
  { id: 'delta-hmi', label: 'Substation HMI HUD' },
  { id: 'otto-robot', label: 'Robotics Sensor HUD' },
  { id: 'case-studies', label: 'Regression Plot HUD' },
  { id: 'eda-retail', label: 'Statistical EDA HUD' },
  { id: 'smart-iot', label: 'ESP32 IoT Mesh HUD' },
  { id: 'mediasniffer', label: 'FastAPI Stream HUD' },
  { id: 'elastic-strings', label: 'Harmonic Physics HUD' },
];

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        const maxDim = 960;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/webp', 0.84));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function ProjectManagerModal({
  isOpen,
  onClose,
  projects,
  onSaveProjects,
  onResetDefaults,
}: ProjectManagerModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('salnera-studio-unlocked') === '1';
    } catch {
      return false;
    }
  });
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState(false);

  const [editing, setEditing] = useState<Project | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Form fields
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<Exclude<ProjectCategory, 'all'>>('ai');
  const [status, setStatus] = useState<Project['status']>('completed');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [technologies, setTechnologies] = useState('');
  const [metricsText, setMetricsText] = useState('');
  const [gallery, setGallery] = useState<string[]>([]);
  const [urlDraft, setUrlDraft] = useState('');
  const [visualType, setVisualType] = useState<ProjectVisualType>('ecocycle');
  const [accentColor, setAccentColor] = useState<Project['accentColor']>('cyan');
  const [bentoSpan, setBentoSpan] = useState<'wide' | 'tall' | 'standard'>('standard');
  const [demoUrl, setDemoUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [featured, setFeatured] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const openEditor = (proj: Project | null) => {
    setUploadError(null);
    if (proj) {
      setEditing(proj);
      setIsCreating(false);
      setTitle(proj.title);
      setSubtitle(proj.subtitle || '');
      setCategory(proj.category);
      setStatus(proj.status);
      setDate(proj.date);
      setDescription(proj.description);
      setLongDescription(proj.longDescription);
      setTechnologies(proj.technologies.join(', '));
      setMetricsText(
        (proj.metrics || []).map((m) => `${m.label}: ${m.value}`).join('\n')
      );
      const existingImgs = Array.from(
        new Set([
          ...(proj.imageUrl ? [proj.imageUrl] : []),
          ...(proj.gallery || []),
        ])
      );
      setGallery(existingImgs);
      setUrlDraft('');
      setVisualType(proj.visualType);
      setAccentColor(proj.accentColor);
      setBentoSpan(proj.bentoSpan || 'standard');
      setDemoUrl(proj.demoUrl || '');
      setGithubUrl(proj.githubUrl || '');
      setFeatured(proj.featured);
    } else {
      setEditing(null);
      setIsCreating(true);
      setTitle('');
      setSubtitle('');
      setCategory('ai');
      setStatus('completed');
      setDate(new Date().toISOString().slice(0, 7));
      setDescription('');
      setLongDescription('');
      setTechnologies('Python, React, TypeScript');
      setMetricsText('Status: Production\nStack: Modern');
      setGallery([]);
      setUrlDraft('');
      setVisualType('ecocycle');
      setAccentColor('cyan');
      setBentoSpan('standard');
      setDemoUrl('');
      setGithubUrl('');
      setFeatured(true);
    }
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === STUDIO_PASSCODE) {
      setUnlocked(true);
      setAuthError(false);
      setPasscode('');
      try {
        sessionStorage.setItem('salnera-studio-unlocked', '1');
      } catch {
        // ignore
      }
    } else {
      setAuthError(true);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadError(null);
    try {
      const dataUrls = await Promise.all(files.map((f) => compressImageFile(f)));
      setGallery((prev) => Array.from(new Set([...prev, ...dataUrls])));
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Could not process one or more image files.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const handleAddUrl = () => {
    const trimmed = urlDraft.trim();
    if (!trimmed) return;
    setGallery((prev) => Array.from(new Set([...prev, trimmed])));
    setUrlDraft('');
  };

  const handleSetCover = (idx: number) => {
    setGallery((prev) => {
      if (idx <= 0 || idx >= prev.length) return prev;
      const picked = prev[idx];
      return [picked, ...prev.filter((_, i) => i !== idx)];
    });
  };

  const handleRemoveImage = (idx: number) => {
    setGallery((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    const techList = technologies
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const parsedMetrics = metricsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const idx = line.indexOf(':');
        if (idx === -1) return { label: 'Metric', value: line };
        return {
          label: line.slice(0, idx).trim(),
          value: line.slice(idx + 1).trim(),
        };
      });

    const nextProject: Project = {
      id:
        editing?.id ||
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') ||
        `project-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || undefined,
      category,
      status,
      date: date.trim() || new Date().toISOString().slice(0, 7),
      description: description.trim(),
      longDescription: longDescription.trim() || description.trim(),
      metrics: parsedMetrics.length > 0 ? parsedMetrics : undefined,
      technologies: techList.length > 0 ? techList : ['Engineering'],
      visualType,
      imageUrl: gallery[0] || undefined,
      gallery: gallery.length > 0 ? gallery : undefined,
      accentColor,
      bentoSpan,
      demoUrl: demoUrl.trim() || undefined,
      githubUrl: githubUrl.trim() || undefined,
      featured,
      highlights: editing?.highlights,
    };

    if (editing) {
      onSaveProjects(
        projects.map((p) => (p.id === editing.id ? nextProject : p))
      );
    } else {
      onSaveProjects([nextProject, ...projects]);
    }
    setEditing(null);
    setIsCreating(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Remove this project from your portfolio view?')) {
      onSaveProjects(projects.filter((p) => p.id !== id));
    }
  };

  const handleExportJson = async () => {
    const json = JSON.stringify(projects, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'salnera-projects.json';
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-slate-900/55 dark:bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto no-print"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="SALNERA Project and Media Manager"
            initial={
              shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 12 }
            }
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700/70 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70">
              <div className="flex items-center gap-2.5">
                <ImagePlus className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                    Studio Project &amp; Media Manager
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Upload or swap project pictures and add new projects anytime
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Project Manager"
                className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {!unlocked ? (
                <form
                  onSubmit={handleUnlock}
                  className="max-w-sm mx-auto py-8 space-y-4 text-center"
                >
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center mx-auto text-cyan-700 dark:text-cyan-300">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      Unlock Studio Manager
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Enter your studio passcode to add projects or change project images.
                    </p>
                  </div>
                  <input
                    type="password"
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      setAuthError(false);
                    }}
                    placeholder="Enter studio passcode"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:border-cyan-500/50 focus:outline-none"
                  />
                  {authError && (
                    <p className="text-xs text-rose-600 dark:text-rose-400">
                      Incorrect passcode.
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-sm font-semibold cursor-pointer"
                  >
                    Unlock Manager
                  </button>
                </form>
              ) : editing || isCreating ? (
                <form onSubmit={handleSaveForm} className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      {editing ? `Edit: ${editing.title}` : 'Add New Project'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(null);
                        setIsCreating(false);
                      }}
                      className="text-xs font-mono text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                    >
                      ← Back to List
                    </button>
                  </div>

                  {/* Multi-Image Upload / Gallery Manager */}
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                          Project Pictures ({gallery.length})
                        </span>
                        <p className="text-[11px] text-slate-500">
                          Select one or multiple photos at once; first image is the Bento card cover.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 border border-cyan-500/35 text-xs font-medium text-cyan-800 dark:text-cyan-200 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload Picture(s)</span>
                        </button>
                        {gallery.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setGallery([])}
                            className="px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 hover:text-rose-600 cursor-pointer"
                          >
                            Clear All
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={urlDraft}
                        onChange={(e) => setUrlDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddUrl();
                          }
                        }}
                        placeholder="Or paste an image URL (https://... or /projects/pic.jpg) and click Add"
                        className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:border-cyan-500/50 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddUrl}
                        className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-500/40 cursor-pointer"
                      >
                        Add URL
                      </button>
                    </div>

                    {uploadError && (
                      <p className="text-xs text-rose-600 dark:text-rose-400">
                        {uploadError}
                      </p>
                    )}

                    {gallery.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                        {gallery.map((img, idx) => (
                          <div
                            key={`${img.slice(0, 40)}-${idx}`}
                            className="group relative h-28 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900"
                          >
                            <img
                              src={img}
                              alt={`Project upload ${idx + 1}`}
                              className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-x-1.5 top-1.5 flex items-center justify-between gap-1">
                              {idx === 0 ? (
                                <span className="rounded-md bg-cyan-500/90 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-slate-950">
                                  COVER
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleSetCover(idx)}
                                  className="rounded-md bg-black/75 px-1.5 py-0.5 font-mono text-[9px] text-white hover:bg-cyan-500 hover:text-slate-950 cursor-pointer"
                                >
                                  Set Cover
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleRemoveImage(idx)}
                                aria-label={`Remove image ${idx + 1}`}
                                className="rounded-md bg-black/75 p-1 text-slate-200 hover:text-rose-400 cursor-pointer"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                        Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                        Subtitle
                      </label>
                      <input
                        type="text"
                        value={subtitle}
                        onChange={(e) => setSubtitle(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) =>
                          setCategory(e.target.value as Exclude<ProjectCategory, 'all'>)
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100"
                      >
                        <option value="ai">AI &amp; ML</option>
                        <option value="data">Data &amp; Finance</option>
                        <option value="software">Full-Stack</option>
                        <option value="marine">Marine &amp; Hardware</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                        Status
                      </label>
                      <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as Project['status'])}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100"
                      >
                        <option value="live">Live</option>
                        <option value="completed">Completed</option>
                        <option value="research">Research</option>
                        <option value="prototype">Prototype</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                        Date (YYYY-MM)
                      </label>
                      <input
                        type="text"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                        HUD Fallback
                      </label>
                      <select
                        value={visualType}
                        onChange={(e) =>
                          setVisualType(e.target.value as ProjectVisualType)
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100"
                      >
                        {VISUAL_TYPES.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                      Short Description *
                    </label>
                    <input
                      type="text"
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                      Full Case Study Overview
                    </label>
                    <textarea
                      rows={3}
                      value={longDescription}
                      onChange={(e) => setLongDescription(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                        Technologies (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={technologies}
                        onChange={(e) => setTechnologies(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                        Metrics (Label: Value per line)
                      </label>
                      <textarea
                        rows={2}
                        value={metricsText}
                        onChange={(e) => setMetricsText(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                        Live Demo URL
                      </label>
                      <input
                        type="url"
                        value={demoUrl}
                        onChange={(e) => setDemoUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                        GitHub URL
                      </label>
                      <input
                        type="url"
                        value={githubUrl}
                        onChange={(e) => setGithubUrl(e.target.value)}
                        placeholder="https://github.com/..."
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                          Accent
                        </label>
                        <select
                          value={accentColor}
                          onChange={(e) =>
                            setAccentColor(e.target.value as Project['accentColor'])
                          }
                          className="w-full px-2 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100"
                        >
                          <option value="cyan">Cyan</option>
                          <option value="indigo">Indigo</option>
                          <option value="emerald">Emerald</option>
                          <option value="amber">Amber</option>
                          <option value="violet">Violet</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                          Span
                        </label>
                        <select
                          value={bentoSpan}
                          onChange={(e) =>
                            setBentoSpan(
                              e.target.value as 'wide' | 'tall' | 'standard'
                            )
                          }
                          className="w-full px-2 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100"
                        >
                          <option value="standard">Standard</option>
                          <option value="wide">Wide</option>
                          <option value="tall">Tall</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                    <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={featured}
                        onChange={(e) => setFeatured(e.target.checked)}
                        className="rounded border-slate-300"
                      />
                      <span>Include in Interactive CV Featured List</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(null);
                          setIsCreating(false);
                        }}
                        className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        Save Project
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  {/* Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openEditor(null)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Project</span>
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleExportJson}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-cyan-500/40 cursor-pointer"
                      >
                        {copiedJson ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span>Copied JSON</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                            <span>Export JSON</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (
                            window.confirm(
                              'Reset all projects and custom images back to repository defaults?'
                            )
                          ) {
                            onResetDefaults();
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Tip: Changes save instantly in this browser. To publish new projects or uploaded images permanently for all visitors, click <strong>Export JSON</strong> and update <code className="font-mono">src/data/index.ts</code>.
                  </p>

                  {/* Project List */}
                  <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                    {projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="flex items-center justify-between gap-4 p-3.5 sm:p-4 bg-white dark:bg-slate-950/40 hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="w-14 h-11 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#070D19] flex items-center justify-center shrink-0">
                            {proj.imageUrl ? (
                              <img
                                src={proj.imageUrl}
                                alt={proj.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="font-mono text-[9px] text-cyan-400">
                                HUD
                              </span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                              {proj.title}
                            </div>
                            <div className="font-mono text-[11px] text-slate-500 truncate">
                              {proj.category.toUpperCase()} · {proj.date} ·{' '}
                              {proj.imageUrl ? 'Custom Image' : 'Telemetry HUD'}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditor(proj)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 hover:border-cyan-500/40 hover:text-cyan-700 dark:hover:text-cyan-300 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Edit / Photo</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(proj.id)}
                            aria-label={`Delete ${proj.title}`}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-500 hover:border-rose-500/40 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
