import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { ConstellationBackdrop } from './components/ConstellationBackdrop';
import { CommandPalette } from './components/CommandPalette';
import { ScrollChrome } from './components/ScrollChrome';
import { TechMarquee } from './components/TechMarquee';
import { TechFilterBar } from './components/TechFilterBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { EducationLeadership } from './components/EducationLeadership';
import { ProjectsSection } from './components/ProjectsSection';
import { SystemsShowcaseSection } from './components/SystemsShowcaseSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  AdminInboxModal,
  ContactDrawer,
  CredentialModal,
  ProjectModal,
} from './components/Modals';
import { ResumeModal } from './components/ResumeModal';
import { LanguageProvider } from './i18n/LanguageContext';
import { ThemeProvider } from './theme/ThemeContext';
import { CredentialItem, ProjectItem } from './content/portfolio';
import { normalizeTechLabel } from './utils/techFilter';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCredential, setSelectedCredential] = useState<CredentialItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const handleSelectTech = (tech: string) => {
    const normalized = normalizeTechLabel(tech);
    setSelectedTech((prev) =>
      prev && normalizeTechLabel(prev) === normalized ? null : normalized
    );
  };

  useEffect(() => {
    const hasOverlayOpen =
      Boolean(selectedProject) ||
      Boolean(selectedCredential) ||
      contactOpen ||
      inboxOpen ||
      searchOpen ||
      resumeOpen;

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape' && !hasOverlayOpen && selectedTech) {
        setSelectedTech(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    contactOpen,
    inboxOpen,
    resumeOpen,
    searchOpen,
    selectedCredential,
    selectedProject,
    selectedTech,
  ]);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <MotionConfig reducedMotion="user">
          <div className="relative min-h-screen overflow-x-clip bg-[#f6f8fc] text-slate-900 transition-colors duration-300 dark:bg-[#050814] dark:text-slate-100">
            <ScrollChrome />

            {/* Global fixed background: grid + ambient blue/violet glows + interactive constellation */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#f6f8fc] transition-colors duration-300 dark:bg-[#050814]"
            >
              <div className="absolute inset-0 bg-editorial-grid opacity-90 dark:opacity-85" />
              <div className="absolute -left-24 top-12 h-[480px] w-[480px] rounded-full bg-blue-400/14 blur-[130px] dark:bg-blue-600/14" />
              <div className="absolute right-[-60px] top-[18%] h-[520px] w-[520px] rounded-full bg-violet-400/12 blur-[140px] dark:bg-violet-600/14" />
              <div className="absolute bottom-[-80px] left-[32%] h-[420px] w-[420px] rounded-full bg-indigo-400/12 blur-[140px] dark:bg-indigo-600/10" />
              <ConstellationBackdrop />
            </div>

          {/* Foreground content layered cleanly above global backdrop */}
          <div className="relative z-10">
            <Navbar
              onOpenContact={() => setContactOpen(true)}
              onOpenSearch={() => setSearchOpen(true)}
              onOpenResume={() => setResumeOpen(true)}
            />

            <main>
              <Hero
                onOpenContact={() => setContactOpen(true)}
                onOpenResume={() => setResumeOpen(true)}
                selectedTech={selectedTech}
                onSelectTech={handleSelectTech}
              />
              <TechMarquee
                selectedTech={selectedTech}
                onSelectTech={handleSelectTech}
              />
              <AboutSection
                selectedTech={selectedTech}
                onSelectTech={handleSelectTech}
              />
              <EducationLeadership />
              <ProjectsSection
                onSelectProject={setSelectedProject}
                selectedTech={selectedTech}
                onSelectTech={handleSelectTech}
                onClearTech={() => setSelectedTech(null)}
              />
              <SystemsShowcaseSection />
              <CredentialsSection
                onSelectCredential={setSelectedCredential}
                selectedTech={selectedTech}
                onClearTech={() => setSelectedTech(null)}
              />
              <ContactSection
                onOpenContact={() => setContactOpen(true)}
                onOpenResume={() => setResumeOpen(true)}
              />
            </main>

            <Footer
              onOpenInbox={() => setInboxOpen(true)}
              onOpenResume={() => setResumeOpen(true)}
            />
          </div>

          <TechFilterBar
            selectedTech={selectedTech}
            onClear={() => setSelectedTech(null)}
          />

          <CommandPalette
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelectProject={setSelectedProject}
            onSelectCredential={setSelectedCredential}
            onOpenContact={() => setContactOpen(true)}
            onOpenResume={() => setResumeOpen(true)}
          />
          <ResumeModal
            isOpen={resumeOpen}
            onClose={() => setResumeOpen(false)}
          />
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
          <CredentialModal
            credential={selectedCredential}
            onClose={() => setSelectedCredential(null)}
          />
          <ContactDrawer
            isOpen={contactOpen}
            onClose={() => setContactOpen(false)}
          />
          <AdminInboxModal
            isOpen={inboxOpen}
            onClose={() => setInboxOpen(false)}
          />
          <Analytics />
        </div>
      </MotionConfig>
    </LanguageProvider>
    </ThemeProvider>
  );
}
