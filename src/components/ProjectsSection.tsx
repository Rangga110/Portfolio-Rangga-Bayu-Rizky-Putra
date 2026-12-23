import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import {
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { useLanguage } from '../i18n/LanguageContext';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="border-b border-slate-800/50 bg-transparent py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header + functional filter tabs */}
        <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl lg:text-4xl">
              {t.projects.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:mt-3 sm:text-base">
              {t.projects.summary}
            </p>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#0b1122]/80 p-1 backdrop-blur-md"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative min-h-[34px] rounded-lg px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer sm:min-h-[38px] sm:px-3.5 sm:text-sm ${
                    isActive
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  {t.projects.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result count metadata */}
        <div className="mt-4 font-mono text-[11px] text-slate-500 tabular-nums sm:mt-5 sm:text-xs">
          {t.projects.showingPrefix} {filteredProjects.length} {t.projects.showingOf} {PROJECTS.length} {t.projects.worksSuffix}
          {activeCategory !== 'All' && ` · ${t.projects.categories[activeCategory]}`}
        </div>

        {/* Project Bento Grid */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isHeroSpan = activeCategory === 'All' && index === 0;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0b1122]/82 backdrop-blur-md transition-colors duration-200 hover:border-blue-500/40 ${
                    isHeroSpan ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  {/* Visual frame — clickable for lightbox detail */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open details for ${project.title}`}
                    className={`block w-full overflow-hidden border-b border-slate-800/80 text-left cursor-pointer ${
                      isHeroSpan ? 'aspect-[16/9] md:aspect-[21/10]' : 'aspect-[16/10]'
                    }`}
                  >
                    <ProjectVisual project={project} className="h-full w-full" />
                  </button>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <div className="flex items-center justify-between gap-3 text-[11px] text-slate-400 sm:text-xs">
                      <span>{t.projects.categories[project.category]}</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-slate-50 sm:mt-2.5 sm:text-xl">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left transition-colors hover:text-blue-400 cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-1 text-xs font-medium text-indigo-300">
                      {project.subtitle}
                    </p>

                    <p className="mt-2.5 text-[13px] leading-relaxed text-slate-300 sm:mt-3 sm:text-sm">
                      {project.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-[13px] leading-snug text-slate-400 sm:mt-4 sm:text-sm">
                      {project.impact.slice(0, 2).map((point) => (
                        <li key={point} className="flex gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400/80" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Footer: monospace metadata + actions */}
                    <div className="mt-auto pt-4 sm:pt-5">
                      <div className="border-t border-slate-800 pt-3.5 font-mono text-[10.5px] leading-relaxed text-slate-400 sm:pt-4 sm:text-[11px]">
                        {project.tech.map((item, i) => (
                          <span key={item}>
                            {item}
                            {i < project.tech.length - 1 && (
                              <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                            )}
                          </span>
                        ))}
                      </div>

                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 sm:mt-4">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex min-h-[36px] items-center text-[13px] font-medium text-slate-200 transition-colors hover:text-blue-400 cursor-pointer sm:text-sm"
                        >
                          {t.projects.viewDetails}
                        </button>

                        <div className="flex items-center gap-3">
                          <a
                            href={project.repoUrl || PROFILE.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1 text-[12px] font-medium text-slate-400 transition-colors hover:text-slate-100 sm:text-[13px]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            {project.repoUrl ? t.projects.githubRepo : t.projects.githubProfile}
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-blue-400 transition-colors hover:text-blue-300 sm:text-sm"
                            >
                              {t.projects.liveSite}
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
