import { EDUCATION, SKILL_GROUPS } from '../content/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedTechLabel } from '../i18n/content';
import { getTechMatchCounts, normalizeTechLabel } from '../utils/techFilter';

const MARQUEE_ITEMS = [
  ...SKILL_GROUPS.flatMap((group) => group.skills),
  ...EDUCATION.coursework,
];

interface TechMarqueeProps {
  selectedTech: string | null;
  onSelectTech: (tech: string) => void;
}

export function TechMarquee({ selectedTech, onSelectTech }: TechMarqueeProps) {
  const { lang } = useLanguage();
  const normalizedSelected = selectedTech ? normalizeTechLabel(selectedTech) : null;

  return (
    <div
      aria-label="Core technologies and coursework ticker"
      className="marquee-wrapper relative overflow-hidden border-b border-slate-200/80 bg-[#f6f8fc]/55 py-4 backdrop-blur-sm transition-colors duration-300 dark:border-slate-800/50 dark:bg-[#050814]/40 sm:py-5"
    >
      {/* Edge fade masks so running cards blend cleanly into the constellation canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#f6f8fc] to-transparent dark:from-[#050814] sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#f6f8fc] to-transparent dark:from-[#050814] sm:w-28"
      />

      <div className="animate-marquee flex items-center gap-2.5 sm:gap-3">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => {
          const isDuplicate = idx >= MARQUEE_ITEMS.length;
          const isSelected = normalizedSelected === normalizeTechLabel(label);
          const counts = getTechMatchCounts(label);
          const hasMatches = counts.total > 0;
          const displayLabel = getLocalizedTechLabel(label, lang);

          return (
            <button
              key={`${label}-${idx}`}
              type="button"
              tabIndex={isDuplicate ? -1 : 0}
              aria-hidden={isDuplicate}
              aria-pressed={isSelected}
              onClick={() => onSelectTech(label)}
              title={
                hasMatches
                  ? `${displayLabel} (${counts.projects} · ${counts.credentials})`
                  : displayLabel
              }
              className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-[11px] backdrop-blur-md transition-all duration-150 cursor-pointer sm:px-3.5 sm:py-2 sm:text-xs ${
                isSelected
                  ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-md shadow-blue-600/25 ring-2 ring-blue-500/30 dark:border-blue-400 dark:bg-blue-500 dark:ring-blue-400/30'
                  : 'border-slate-200/90 bg-white/85 text-slate-700 shadow-xs hover:border-blue-500/60 hover:text-slate-950 dark:border-slate-800/80 dark:bg-[#0b1122]/80 dark:text-slate-200 dark:shadow-none dark:hover:border-blue-400/60 dark:hover:text-white'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  isSelected
                    ? 'bg-white'
                    : hasMatches
                      ? 'bg-blue-600/85 dark:bg-blue-400/90'
                      : 'bg-slate-400/70 dark:bg-slate-600'
                }`}
                aria-hidden="true"
              />
              <span>{displayLabel}</span>
              {hasMatches && (
                <span
                  className={`font-mono text-[10px] tabular-nums ${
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
  );
}
