import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../content/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { getTechMatchCounts, normalizeTechLabel } from '../utils/techFilter';
import { TechStackConvergence } from './TechStackConvergence';

interface AboutSectionProps {
  selectedTech: string | null;
  onSelectTech: (tech: string) => void;
}

// Skills featured directly as the 12 orbital nodes in TechStackConvergence
const CONVERGENCE_SKILL_KEYS = new Set([
  'PostgreSQL',
  'TypeScript',
  'Python',
  'Java',
  'HTML',
  'Laravel 12',
  'Figma (html.to.design)',
  'Kotlin (Jetpack Compose)',
  'Flutter',
  'Docker',
  'Git / GitHub',
  'VS Code',
]);

const ADDITIONAL_SKILLS = SKILL_GROUPS.flatMap((group) => group.skills).filter(
  (skill) => !CONVERGENCE_SKILL_KEYS.has(skill)
);

export function AboutSection({ selectedTech, onSelectTech }: AboutSectionProps) {
  const { t } = useLanguage();
  const normalizedSelected = selectedTech ? normalizeTechLabel(selectedTech) : null;

  return (
    <section
      id="about"
      className="relative border-b border-slate-200/80 bg-transparent py-14 dark:border-slate-800/50 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Centered architectural heading matching the convergence centerpiece */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {t.about.tag}
          </p>
          <h2
            className="mt-2.5 font-display font-bold tracking-tight text-slate-900 dark:text-slate-50"
            style={{ fontSize: 'clamp(2rem, 4.4vw, 3.25rem)' }}
          >
            {t.about.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[56ch] text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {t.about.summary}
          </p>
        </motion.div>

        {/* Interactive orbital Tech Stack Convergence hub */}
        <TechStackConvergence
          selectedTech={selectedTech}
          onSelectTech={onSelectTech}
          caption={t.about.convergenceCaption}
          projectsLabel={t.techFilter.projectsLabel}
          credentialsLabel={t.techFilter.credentialsLabel}
        />

        {/* Compact interactive row for remaining verified tools & methodologies */}
        <div className="mx-auto mt-10 max-w-4xl border-t border-slate-200/80 pt-7 dark:border-slate-800/70 sm:mt-12 sm:pt-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {t.about.moreToolsLabel}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2.5">
              {ADDITIONAL_SKILLS.map((skill) => {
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
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs whitespace-nowrap transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-sm shadow-blue-600/25 dark:border-blue-400 dark:bg-blue-500'
                        : 'border-slate-200/90 bg-white/80 text-slate-700 hover:border-blue-500/60 hover:text-blue-700 dark:border-slate-800 dark:bg-[#0b1122]/80 dark:text-slate-300 dark:hover:border-blue-400/60 dark:hover:text-blue-300'
                    }`}
                  >
                    <span>{skill}</span>
                    {hasMatches && (
                      <span
                        className={`text-[10px] tabular-nums ${
                          isSelected
                            ? 'text-blue-100'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {counts.total}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
