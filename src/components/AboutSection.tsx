import { motion } from 'framer-motion';
import { Cloud, Code2, Database, Layers } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedSkillGroup } from '../i18n/content';
import { getTechMatchCounts, normalizeTechLabel } from '../utils/techFilter';

interface AboutSectionProps {
  selectedTech: string | null;
  onSelectTech: (tech: string) => void;
}

const GROUP_ICONS: Record<string, typeof Database> = {
  data: Database,
  engineering: Code2,
  product: Layers,
  cloud: Cloud,
};

const CORE_SKILLS = new Set([
  'PostgreSQL',
  'MySQL',
  'TypeScript',
  'Python',
  'Data Analysis & BI Fundamentals',
  'Figma (html.to.design)',
  'Critical Path Method (CPM)',
  'Vercel',
  'Git / GitHub',
]);

export function AboutSection({ selectedTech, onSelectTech }: AboutSectionProps) {
  const { lang, t } = useLanguage();
  const normalizedSelected = selectedTech ? normalizeTechLabel(selectedTech) : null;

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-transparent py-14 dark:border-slate-800/50 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-3 sm:gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase dark:text-blue-400">
              {t.about.tag}
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl lg:text-4xl">
              {t.about.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-3 sm:text-base">
              {t.about.summary}
            </p>
          </div>
          <span className="text-[11px] font-medium text-blue-600 dark:text-blue-400 sm:text-xs sm:whitespace-nowrap shrink-0">
            {t.techFilter.clickHint}
          </span>
        </div>

        {/* 2-column Skills Matrix matching the clean divider + interactive chip layout */}
        <div className="mt-9 grid grid-cols-1 gap-x-10 gap-y-8 sm:mt-12 md:grid-cols-2 lg:gap-x-14 lg:gap-y-10">
          {SKILL_GROUPS.map((rawGroup, idx) => {
            const group = getLocalizedSkillGroup(rawGroup, lang);
            const Icon = GROUP_ICONS[group.id] || Layers;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.3,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col"
              >
                {/* Category header with icon + horizontal hairline rule */}
                <div className="flex items-center gap-3">
                  <Icon
                    className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <h3 className="font-mono text-xs font-medium tracking-wider text-slate-800 uppercase whitespace-nowrap shrink-0 dark:text-slate-200 sm:text-[13px]">
                    {group.title}
                  </h3>
                  <div
                    aria-hidden="true"
                    className="h-px flex-1 bg-slate-200 dark:bg-slate-800/90"
                  />
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0 dark:text-slate-500">
                    {group.skills.length}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-[13px]">
                  {group.description}
                </p>

                {/* Interactive technology chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const isSelected = normalizedSelected === normalizeTechLabel(skill);
                    const isCore = CORE_SKILLS.has(skill);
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
                        className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs leading-none transition-all duration-150 cursor-pointer sm:text-[13px] ${
                          isSelected
                            ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-sm shadow-blue-600/30 dark:border-blue-400 dark:bg-blue-500'
                            : isCore
                              ? 'border-blue-300/90 bg-blue-50/70 text-blue-700 hover:border-blue-500 hover:bg-blue-100/80 dark:border-blue-500/40 dark:bg-[#0d1630]/80 dark:text-blue-400 dark:hover:border-blue-400 dark:hover:bg-blue-500/15 dark:hover:text-blue-300'
                              : 'border-slate-200/90 bg-white/85 text-slate-700 hover:border-slate-400 hover:text-slate-950 dark:border-slate-700/80 dark:bg-[#0b1122]/85 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white'
                        }`}
                      >
                        {(isCore || isSelected) && (
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isSelected ? 'bg-white' : 'bg-blue-600 dark:bg-blue-400'
                            }`}
                          />
                        )}
                        <span className="whitespace-nowrap">{skill}</span>
                        {hasMatches && (
                          <span
                            className={`rounded px-1 py-0.5 text-[10px] tabular-nums ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : isCore
                                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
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
