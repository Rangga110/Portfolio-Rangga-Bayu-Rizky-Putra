import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedSkillGroup } from '../i18n/content';
import { getTechMatchCounts, normalizeTechLabel } from '../utils/techFilter';

interface AboutSectionProps {
  selectedTech: string | null;
  onSelectTech: (tech: string) => void;
}

export function AboutSection({ selectedTech, onSelectTech }: AboutSectionProps) {
  const { lang, t } = useLanguage();
  const normalizedSelected = selectedTech ? normalizeTechLabel(selectedTech) : null;

  return (
    <section id="about" className="border-b border-slate-200/80 bg-transparent py-12 dark:border-slate-800/50 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-3 sm:gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl lg:text-4xl">
              {t.about.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-3 sm:text-base">
              {t.about.summary}
            </p>
          </div>
          <div className="flex flex-col items-start gap-1 lg:items-end">
            <span className="font-mono text-[11px] text-slate-500 sm:text-xs sm:whitespace-nowrap shrink-0">
              {t.about.tag}
            </span>
            <span className="text-[11px] text-blue-600 dark:text-blue-400 sm:text-xs">
              {t.techFilter.clickHint}
            </span>
          </div>
        </div>

        {/* 4-card bento capability matrix */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {SKILL_GROUPS.map((rawGroup, idx) => {
            const group = getLocalizedSkillGroup(rawGroup, lang);
            const groupContainsSelected =
              normalizedSelected !== null &&
              group.skills.some((skill) => normalizeTechLabel(skill) === normalizedSelected);

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.3,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between rounded-2xl border p-4 backdrop-blur-md transition-all duration-200 sm:p-6 ${
                  groupContainsSelected
                    ? 'border-blue-500 bg-white/95 shadow-md shadow-blue-600/10 ring-1 ring-blue-500/25 dark:border-blue-400 dark:bg-[#0d152a]/90 dark:shadow-blue-950/30 dark:ring-blue-400/25'
                    : 'border-slate-200/90 bg-white/85 shadow-sm shadow-slate-900/[0.04] hover:border-blue-500/45 dark:border-slate-800/80 dark:bg-[#0b1122]/80 dark:shadow-none dark:hover:border-blue-500/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-blue-600 tabular-nums dark:text-blue-400 sm:text-xs">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                      {group.skills.length} {t.about.itemsSuffix}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-semibold text-slate-900 dark:text-slate-100 sm:mt-3 sm:text-lg">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-2">
                    {group.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200 pt-3.5 dark:border-slate-800 sm:mt-5 sm:pt-4">
                  {group.skills.map((skill) => {
                    const isSelected = normalizedSelected === normalizeTechLabel(skill);
                    const counts = getTechMatchCounts(skill);
                    const hasMatches = counts.total > 0;

                    return (
                      <button
                        key={skill}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onSelectTech(skill)}
                        title={
                          hasMatches
                            ? `${skill} — ${counts.projects} ${t.techFilter.projectsLabel}, ${counts.credentials} ${t.techFilter.credentialsLabel}`
                            : skill
                        }
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-left font-mono text-[10.5px] leading-snug transition-all duration-150 cursor-pointer sm:text-[11px] ${
                          isSelected
                            ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-sm shadow-blue-600/25 dark:border-blue-400 dark:bg-blue-500'
                            : hasMatches
                              ? 'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-500/60 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-blue-400/60 dark:hover:bg-blue-500/15 dark:hover:text-blue-200'
                              : 'border-slate-200/75 bg-transparent text-slate-500 hover:border-slate-400 hover:text-slate-800 dark:border-slate-800/80 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-slate-200'
                        }`}
                      >
                        <span>{skill}</span>
                        {hasMatches && (
                          <span
                            className={`rounded px-1 text-[9.5px] tabular-nums ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : 'bg-blue-100/80 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                            }`}
                          >
                            {counts.total}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
