import { AnimatePresence, motion } from 'framer-motion';
import { Award, FolderKanban, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedTechLabel } from '../i18n/content';
import { getTechMatchCounts } from '../utils/techFilter';

interface TechFilterBarProps {
  selectedTech: string | null;
  onClear: () => void;
}

export function TechFilterBar({ selectedTech, onClear }: TechFilterBarProps) {
  const { lang, t } = useLanguage();
  const counts = selectedTech ? getTechMatchCounts(selectedTech) : null;

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {selectedTech && counts && (
        <motion.div
          role="region"
          aria-label="Active technology filter"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 left-4 right-16 z-30 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-blue-500/40 bg-white/95 px-3 py-2 text-xs shadow-xl shadow-slate-900/15 backdrop-blur-md dark:border-blue-400/40 dark:bg-[#0b1328]/92 dark:text-slate-100 dark:shadow-blue-950/45 sm:bottom-7 sm:left-1/2 sm:right-auto sm:flex-nowrap sm:-translate-x-1/2 sm:gap-3 sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white dark:bg-blue-500">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="truncate font-mono text-[11px] font-semibold text-slate-900 dark:text-slate-50 sm:text-xs">
              {getLocalizedTechLabel(selectedTech, lang)}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => jumpTo('projects')}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 whitespace-nowrap transition-colors hover:border-blue-500/60 hover:text-blue-700 cursor-pointer dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-blue-400/60 dark:hover:text-blue-200 sm:px-2.5 sm:text-xs"
            >
              <FolderKanban className="h-3 w-3 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>{t.techFilter.jumpProjects}</span>
              <span className="font-mono text-[10px] tabular-nums opacity-80">
                {counts.projects}
              </span>
            </button>

            <button
              type="button"
              onClick={() => jumpTo('credentials')}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 whitespace-nowrap transition-colors hover:border-indigo-500/60 hover:text-indigo-700 cursor-pointer dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-indigo-400/60 dark:hover:text-indigo-200 sm:px-2.5 sm:text-xs"
            >
              <Award className="h-3 w-3 shrink-0 text-indigo-600 dark:text-indigo-300" aria-hidden="true" />
              <span>{t.techFilter.jumpCredentials}</span>
              <span className="font-mono text-[10px] tabular-nums opacity-80">
                {counts.credentials}
              </span>
            </button>

            <button
              type="button"
              onClick={onClear}
              aria-label={t.techFilter.clear}
              title={t.techFilter.clear}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-slate-500 dark:hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
