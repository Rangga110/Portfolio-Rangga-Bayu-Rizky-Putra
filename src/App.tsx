import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ConstellationBackdrop } from './components/ConstellationBackdrop';
import { CommandPalette } from './components/CommandPalette';
import { ScrollChrome } from './components/ScrollChrome';
import { TechMarquee } from './components/TechMarquee';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { EducationLeadership } from './components/EducationLeadership';
import { ProjectsSection } from './components/ProjectsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { Footer } from './components/Footer';
import {
  AdminInboxModal,
  ContactDrawer,
  CredentialModal,
  ProjectModal,
} from './components/Modals';
import { ResumeModal } from './components/ResumeModal';
import { LanguageProvider } from './i18n/LanguageContext';
import { CredentialItem, ProjectItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCredential, setSelectedCredential] = useState<CredentialItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen overflow-x-clip bg-[#050814] text-slate-100">
          <ScrollChrome />

          {/* Global fixed background: grid + ambient blue/violet glows + interactive constellation */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050814]"
          >
            <div className="absolute inset-0 bg-editorial-grid opacity-85" />
            <div className="absolute -left-24 top-12 h-[480px] w-[480px] rounded-full bg-blue-600/14 blur-[130px]" />
            <div className="absolute right-[-60px] top-[18%] h-[520px] w-[520px] rounded-full bg-violet-600/14 blur-[140px]" />
            <div className="absolute bottom-[-80px] left-[32%] h-[420px] w-[420px] rounded-full bg-indigo-600/10 blur-[140px]" />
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
              />
              <TechMarquee />
              <AboutSection />
              <EducationLeadership />
              <ProjectsSection onSelectProject={setSelectedProject} />
              <CredentialsSection onSelectCredential={setSelectedCredential} />
            </main>

            <Footer
              onOpenInbox={() => setInboxOpen(true)}
              onOpenResume={() => setResumeOpen(true)}
            />
          </div>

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
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
