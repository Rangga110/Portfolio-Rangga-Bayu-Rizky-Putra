import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Sparkles, X } from 'lucide-react';
import {
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../content/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProject, getLocalizedTechLabel } from '../i18n/content';
import {
  getRelatedCredentialIds,
  getRelatedProjectIds,
  isProjectTechMatched,
} from '../utils/techFilter';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  selectedTech: string | null;
  onSelectTech: (tech: string) => void;
  onClearTech: () => void;
}

export function ProjectsSection({
  onSelectProject,
  selectedTech,
  onSelectTech,
  onClearTech,
}: ProjectsSectionProps) {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  // Ensure all matching projects are visible whenever a technology filter is selected
  useEffect(() => {
    if (selectedTech) {
      setActiveCategory('All');
    }
  }, [selectedTech]);

  const relatedProjectIds = useMemo(
    () => getRelatedProjectIds(selectedTech),
    [selectedTech]
  );

  const relatedCredentialCount = useMemo(
    () => getRelatedCredentialIds(selectedTech).size,
    [selectedTech]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const visibleMatchedCount = useMemo(() => {
    if (!selectedTech) return 0;
    return filteredProjects.filter((p) => relatedProjectIds.has(p.id)).length;
  }, [filteredProjects, relatedProjectIds, selectedTech]);

  return (
    <section id="projects" className="border-b border-slate-200/80 bg-transparent py-12 dark:border-slate-800/50 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header + functional filter tabs */}
        <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl lg:text-4xl">
              {t.projects.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-3 sm:text-base">
              {t.projects.summary}
            </p>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/90 bg-white/85 p-1 shadow-xs backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b1122]/80 dark:shadow-none"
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
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
                  }`}
                >
                  {t.projects.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active technology highlight banner */}
        <AnimatePresence>
          {selectedTech && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-500/35 bg-blue-50/90 px-3.5 py-2.5 text-xs text-slate-800 backdrop-blur-md dark:border-blue-400/35 dark:bg-blue-950/45 dark:text-slate-100 sm:mt-5 sm:px-4 sm:py-3 sm:text-sm"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span>
                  {t.techFilter.filteringBy}:{' '}
                  <strong className="font-mono font-semibold text-blue-700 dark:text-blue-300">
                    {getLocalizedTechLabel(selectedTech, lang)}
                  </strong>
                </span>
                <span className="font-mono text-[11px] text-slate-600 tabular-nums dark:text-slate-300">
                  · {visibleMatchedCount} {t.techFilter.projectsLabel.toLowerCase()}
                  {relatedCredentialCount > 0 &&
                    ` · ${relatedCredentialCount} ${t.techFilter.credentialsLabel.toLowerCase()}`}
                </span>
                {visibleMatchedCount === 0 && (
                  <span className="text-[11px] text-slate-600 dark:text-slate-400">
                    — {t.techFilter.noMatchesNote}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {relatedCredentialCount > 0 && (
                  <a
                    href="#credentials"
                    className="inline-flex items-center gap-1 rounded-lg border border-blue-500/35 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-400/35 dark:bg-blue-500/15 dark:text-blue-200 dark:hover:bg-blue-500/25 sm:text-xs"
                  >
                    {t.techFilter.jumpCredentials} ({relatedCredentialCount})
                    <ArrowDown className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClearTech}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300/90 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700 dark:bg-[#0b1122]/85 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white sm:text-xs"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  {t.techFilter.clear}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result count metadata */}
        <div className="mt-4 font-mono text-[11px] text-slate-500 tabular-nums sm:mt-5 sm:text-xs">
          {t.projects.showingPrefix} {filteredProjects.length} {t.projects.showingOf} {PROJECTS.length} {t.projects.worksSuffix}
          {activeCategory !== 'All' && ` · ${t.projects.categories[activeCategory]}`}
        </div>

        {/* Project Bento Grid */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((rawProject, index) => {
              const project = getLocalizedProject(rawProject, lang);
              const isHeroSpan = activeCategory === 'All' && index === 0;
              const isHighlighted =
                selectedTech !== null && relatedProjectIds.has(project.id);
              const isDimmed = selectedTech !== null && !isHighlighted;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: isDimmed ? 0.42 : 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-200 ${
                    isHighlighted
                      ? 'border-blue-500 bg-white/95 shadow-lg shadow-blue-600/15 ring-2 ring-blue-500/30 dark:border-blue-400 dark:bg-[#0d152a]/92 dark:shadow-blue-950/40 dark:ring-blue-400/30'
                      : isDimmed
                        ? 'border-slate-200/80 bg-white/75 shadow-none hover:opacity-85 dark:border-slate-800/60 dark:bg-[#0b1122]/65'
                        : 'border-slate-200/90 bg-white/90 shadow-sm shadow-slate-900/[0.04] hover:border-blue-500/45 dark:border-slate-800/80 dark:bg-[#0b1122]/82 dark:shadow-none dark:hover:border-blue-500/40'
                  } ${isHeroSpan ? 'md:col-span-2 lg:col-span-2' : ''}`}
                >
                  {/* Visual frame — clickable for lightbox detail */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(rawProject)}
                    aria-label={project.title}
                    className={`relative block w-full overflow-hidden border-b border-slate-200/80 text-left cursor-pointer dark:border-slate-800/80 ${
                      isHeroSpan ? 'aspect-[16/9] md:aspect-[21/10]' : 'aspect-[16/10]'
                    }`}
                  >
                    <ProjectVisual project={project} className="h-full w-full" />
                    {isHighlighted && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-[#2563EB] px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-white shadow-md shadow-blue-900/25">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {t.techFilter.matchedBadge}
                      </span>
                    )}
                  </button>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <div className="flex items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">
                      <span>{t.projects.categories[project.category]}</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-slate-900 dark:text-slate-50 sm:mt-2.5 sm:text-xl">
                      <button
                        type="button"
                        onClick={() => onSelectProject(rawProject)}
                        className="text-left transition-colors hover:text-blue-600 cursor-pointer dark:hover:text-blue-400"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-1 text-xs font-medium text-indigo-600 dark:text-indigo-300">
                      {project.subtitle}
                    </p>

                    <p className="mt-2.5 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300 sm:mt-3 sm:text-sm">
                      {project.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-[13px] leading-snug text-slate-600 dark:text-slate-400 sm:mt-4 sm:text-sm">
                      {project.impact.slice(0, 2).map((point) => (
                        <li key={point} className="flex gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-600/80 dark:bg-blue-400/80" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Footer: interactive monospace tech tags + actions */}
                    <div className="mt-auto pt-4 sm:pt-5">
                      <div className="flex flex-wrap gap-1.5 border-t border-slate-200 pt-3.5 dark:border-slate-800 sm:pt-4">
                        {project.tech.map((item) => {
                          const isTechHit = isProjectTechMatched(item, selectedTech);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => onSelectTech(item)}
                              aria-pressed={isTechHit}
                              className={`rounded-md border px-2 py-0.5 font-mono text-[10.5px] transition-colors cursor-pointer sm:text-[11px] ${
                                isTechHit
                                  ? 'border-[#2563EB] bg-[#2563EB] font-medium text-white dark:border-blue-400 dark:bg-blue-500'
                                  : 'border-slate-200/85 bg-slate-50/80 text-slate-600 hover:border-blue-500/50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400 dark:hover:border-blue-400/50 dark:hover:text-blue-200'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 sm:mt-4">
                        <button
                          type="button"
                          onClick={() => onSelectProject(rawProject)}
                          className="inline-flex min-h-[36px] items-center text-[13px] font-medium text-slate-800 transition-colors hover:text-blue-600 cursor-pointer dark:text-slate-200 dark:hover:text-blue-400 sm:text-sm"
                        >
                          {t.projects.viewDetails}
                        </button>

                        <div className="flex items-center gap-3">
                          <a
                            href={project.repoUrl || PROFILE.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1 text-[12px] font-medium text-slate-500 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100 sm:text-[13px]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            {project.repoUrl ? t.projects.githubRepo : t.projects.githubProfile}
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 sm:text-sm"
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
