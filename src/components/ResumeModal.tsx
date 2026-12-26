import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileDown, Printer, X } from 'lucide-react';
import {
  AWARDS,
  CERTIFICATIONS,
  LEADERSHIP_ITEMS,
  PROJECTS,
  SKILL_GROUPS,
} from '../content/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getLocalizedCredential,
  getLocalizedLeadership,
  getLocalizedProfile,
  getLocalizedProject,
  getLocalizedSkillGroup,
} from '../i18n/content';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { lang, t } = useLanguage();
  const profile = getLocalizedProfile(lang);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="resume-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm dark:bg-[#040712]/85 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="resume-modal-shell flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0b1122]"
          >
            {/* Modal Toolbar (hidden when printing) */}
            <div className="print-hide flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <h2
                  id="resume-modal-title"
                  className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 sm:text-lg"
                >
                  {t.resume.title}
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">{t.resume.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8] cursor-pointer sm:px-4 sm:text-sm"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.resume.printPdf}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.modals.close}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700/80 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable ATS White Paper Sheet */}
            <div className="resume-scroll-area flex-1 overflow-y-auto bg-slate-100 p-3 dark:bg-slate-900/60 sm:p-6">
              <div className="printable-resume mx-auto max-w-[820px] rounded-lg bg-white p-6 text-slate-900 shadow-lg sm:p-10">
                {/* Header */}
                <header className="border-b-2 border-slate-900 pb-4">
                  <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {profile.name}
                  </h1>
                  <p className="mt-1 text-xs font-semibold text-blue-700 sm:text-sm">
                    {profile.roleHeadline}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600 sm:text-xs">
                    <span>{profile.education.location}</span>
                    <span>·</span>
                    <span>{profile.email}</span>
                    <span>·</span>
                    <span>linkedin.com/in/rangga-bayu-r-403ab6392</span>
                    <span>·</span>
                    <span>github.com/Rangga110</span>
                  </div>
                </header>

                {/* Summary */}
                <section className="mt-5">
                  <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                    {t.resume.sectionSummary}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                    {t.resume.summaryText}
                  </p>
                </section>

                {/* Education */}
                <section className="mt-5">
                  <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                    {t.resume.sectionEducation}
                  </h3>
                  <div className="mt-2 flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                    <div className="text-xs font-bold text-slate-900 sm:text-[13px]">
                      {profile.education.institution}
                    </div>
                    <div className="font-mono text-[11px] text-slate-600">
                      {profile.education.nimDisplay} · {profile.education.location}
                    </div>
                  </div>
                  <div className="text-xs text-slate-700">
                    {profile.education.degree} — {profile.education.track}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-600">
                    {t.hero.courseworkPrefix}: {profile.education.courseworkDisplay.join(', ')}
                  </div>
                </section>

                {/* Skills */}
                <section className="mt-5">
                  <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                    {t.resume.sectionSkills}
                  </h3>
                  <div className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
                    {SKILL_GROUPS.map((rawGroup) => {
                      const group = getLocalizedSkillGroup(rawGroup, lang);
                      return (
                        <div key={group.id}>
                          <span className="font-semibold text-slate-900">{group.title}:</span>{' '}
                          {group.skills.join(', ')}
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Selected Projects */}
                <section className="mt-5">
                  <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                    {t.resume.sectionProjects} ({PROJECTS.length})
                  </h3>
                  <div className="mt-2.5 space-y-2.5">
                    {PROJECTS.slice(0, 6).map((rawProject) => {
                      const project = getLocalizedProject(rawProject, lang);
                      return (
                        <div key={project.id} className="break-inside-avoid">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                            <span className="text-xs font-bold text-slate-900">
                              {project.title}
                              {project.liveUrl && (
                                <span className="ml-1.5 font-normal text-blue-700">
                                  ({lang === 'id' ? 'Aktif' : 'Live'})
                                </span>
                              )}
                            </span>
                            <span className="font-mono text-[10.5px] text-slate-600">
                              {project.tech.join(' · ')} ({project.year})
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11.5px] leading-snug text-slate-700">
                            {project.summary}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Leadership */}
                <section className="mt-5">
                  <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                    {t.resume.sectionLeadership}
                  </h3>
                  <div className="mt-2 space-y-2">
                    {LEADERSHIP_ITEMS.map((rawItem) => {
                      const item = getLocalizedLeadership(rawItem, lang);
                      return (
                        <div key={item.id} className="break-inside-avoid">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                            <span className="text-xs font-bold text-slate-900">
                              {item.organization} — <span className="font-medium text-slate-700">{item.role}</span>
                            </span>
                            <span className="font-mono text-[10.5px] text-slate-600">{item.period}</span>
                          </div>
                          <p className="mt-0.5 text-[11.5px] text-slate-700">
                            {item.highlights[0]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Certifications & Awards */}
                <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="break-inside-avoid">
                    <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                      {t.resume.sectionCredentials}
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-[11px] text-slate-700">
                      {CERTIFICATIONS.map((rawC) => {
                        const c = getLocalizedCredential(rawC, lang);
                        return (
                          <li key={c.id}>
                            <span className="font-semibold text-slate-900">{c.title}</span> — {c.issuer} ({c.year})
                            <div className="font-mono text-[10px] text-slate-500">{c.referenceCode}</div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="break-inside-avoid">
                    <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
                      {t.resume.sectionAwards}
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-[11px] text-slate-700">
                      {AWARDS.map((rawA) => {
                        const a = getLocalizedCredential(rawA, lang);
                        return (
                          <li key={a.id}>
                            <span className="font-semibold text-slate-900">{a.title}</span> — {a.issuer} ({a.year})
                            <div className="font-mono text-[10px] text-slate-500">{a.referenceCode}</div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </section>
              </div>
            </div>

            {/* Subtle footer hint (hidden when printing) */}
            <div className="print-hide flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-2.5 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:px-6">
              <span className="inline-flex items-center gap-1.5">
                <FileDown className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                {t.resume.printHint}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="text-slate-700 hover:text-slate-950 cursor-pointer dark:text-slate-300 dark:hover:text-white"
              >
                {t.modals.close}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
