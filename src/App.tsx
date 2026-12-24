import { Suspense, lazy, useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import {
  blogPosts,
  certifications,
  education,
  experiences,
  expertise,
  profile,
  projects as defaultProjects,
  skills,
  stats,
} from './data';
import { Project, ThemeMode } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Navbar } from './components/Navbar';
import { SpatialHero } from './components/SpatialHero';
import { ExpertiseAndStats } from './components/ExpertiseAndStats';

const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const ProjectManagerModal = lazy(() =>
  import('./components/ProjectManagerModal').then((m) => ({
    default: m.ProjectManagerModal,
  }))
);
const ExperienceEducation = lazy(() =>
  import('./components/ExperienceEducation').then((m) => ({
    default: m.ExperienceEducation,
  }))
);
const CredentialVault = lazy(() =>
  import('./components/CredentialVault').then((m) => ({
    default: m.CredentialVault,
  }))
);
const InsightsSection = lazy(() =>
  import('./components/InsightsSection').then((m) => ({
    default: m.InsightsSection,
  }))
);
const ContactAndResume = lazy(() =>
  import('./components/ContactAndResume').then((m) => ({
    default: m.ContactAndResume,
  }))
);
const LegalFooter = lazy(() =>
  import('./components/LegalFooter').then((m) => ({ default: m.LegalFooter }))
);

export function App() {
  const shouldReduceMotion = useReducedMotion();
  const [projects, setProjects] = useLocalStorage<Project[]>(
    'salnera-projects-v2',
    defaultProjects
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('salnera-theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('salnera-theme', theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F5F8FC] text-slate-900 dark:bg-[#070B14] dark:text-slate-100 spatial-noise overflow-x-clip transition-colors duration-300">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] origin-left bg-gradient-to-r from-cyan-500 via-indigo-500 to-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.65)] no-print"
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
      />

      {/* Floating Glass Navbar */}
      <Navbar
        onOpenPalette={() => setIsPaletteOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      {/* Lazy-Loaded Modals */}
      <Suspense fallback={null}>
        {isPaletteOpen && (
          <CommandPalette
            isOpen={isPaletteOpen}
            onClose={() => setIsPaletteOpen(false)}
            projects={projects}
            onSelectProject={(project) => setSelectedProject(project)}
            onOpenResume={() => setIsResumeOpen(true)}
          />
        )}
        {isManagerOpen && (
          <ProjectManagerModal
            isOpen={isManagerOpen}
            onClose={() => setIsManagerOpen(false)}
            projects={projects}
            onSaveProjects={setProjects}
            onResetDefaults={() => setProjects(defaultProjects)}
          />
        )}
      </Suspense>

      {/* Main Content */}
      <main>
        <SpatialHero
          onOpenPalette={() => setIsPaletteOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <ExpertiseAndStats
          stats={stats}
          expertise={expertise}
          skills={skills}
        />

        <Suspense fallback={<div className="py-24" />}>
          <ProjectsSection
            projects={projects}
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
            onOpenManager={() => setIsManagerOpen(true)}
          />

          <ExperienceEducation
            experiences={experiences}
            education={education}
          />

          <CredentialVault certifications={certifications} />

          <InsightsSection posts={blogPosts} />

          <ContactAndResume
            email={profile.email}
            phones={profile.phones}
            whatsappUrl={profile.whatsappUrl}
            githubUrl={profile.githubUrl}
            linkedinUrl={profile.linkedinUrl}
            isResumeOpen={isResumeOpen}
            onOpenResume={() => setIsResumeOpen(true)}
            onCloseResume={() => setIsResumeOpen(false)}
            experiences={experiences}
            education={education}
            certifications={certifications}
            skills={skills}
            projects={projects}
          />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <LegalFooter
          githubUrl={profile.githubUrl}
          linkedinUrl={profile.linkedinUrl}
          email={profile.email}
          onOpenManager={() => setIsManagerOpen(true)}
        />
      </Suspense>
    </div>
  );
}

export default App;
