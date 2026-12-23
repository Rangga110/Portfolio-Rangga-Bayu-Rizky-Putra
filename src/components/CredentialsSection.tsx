import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, BookOpen, FileCheck2, Sparkles, X } from 'lucide-react';
import {
  AWARDS,
  CERTIFICATIONS,
  CredentialItem,
} from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getLocalizedCredential,
  getLocalizedJournal,
  getLocalizedTechLabel,
} from '../i18n/content';
import { getRelatedCredentialIds } from '../utils/techFilter';

interface CredentialsSectionProps {
  onSelectCredential: (item: CredentialItem) => void;
  selectedTech: string | null;
  onClearTech: () => void;
}

type CredentialTab = 'certifications' | 'awards';

export function CredentialsSection({
  onSelectCredential,
  selectedTech,
  onClearTech,
}: CredentialsSectionProps) {
  const { lang, t } = useLanguage();
  const journal = getLocalizedJournal(lang);
  const [activeTab, setActiveTab] = useState<CredentialTab>('certifications');

  const relatedCredentialIds = useMemo(
    () => getRelatedCredentialIds(selectedTech),
    [selectedTech]
  );

  const matchedCertCount = useMemo(
    () => CERTIFICATIONS.filter((c) => relatedCredentialIds.has(c.id)).length,
    [relatedCredentialIds]
  );

  const matchedAwardCount = useMemo(
    () => AWARDS.filter((a) => relatedCredentialIds.has(a.id)).length,
    [relatedCredentialIds]
  );

  // Auto-switch to the tab that holds matches if the current tab has none
  useEffect(() => {
    if (!selectedTech) return;
    if (matchedCertCount > 0 && matchedAwardCount === 0) {
      setActiveTab('certifications');
    } else if (matchedAwardCount > 0 && matchedCertCount === 0) {
      setActiveTab('awards');
    }
  }, [matchedAwardCount, matchedCertCount, selectedTech]);

  const activeItems = activeTab === 'certifications' ? CERTIFICATIONS : AWARDS;
  const activeTabMatchCount =
    activeTab === 'certifications' ? matchedCertCount : matchedAwardCount;

  return (
    <section id="credentials" className="border-b border-slate-200/80 bg-transparent py-12 dark:border-slate-800/50 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl lg:text-4xl">
              {t.credentials.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-3 sm:text-base">
              {t.credentials.summary}
            </p>
          </div>

          {/* Strictly separated interactive tabs */}
          <div
            role="tablist"
            aria-label="Credential categories"
            className="grid w-full grid-cols-2 items-center gap-1 rounded-xl border border-slate-200/90 bg-white/85 p-1 shadow-xs backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b1122]/80 dark:shadow-none sm:flex sm:w-auto"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'certifications'}
              onClick={() => setActiveTab('certifications')}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer sm:gap-2 sm:px-3.5 sm:text-sm ${
                activeTab === 'certifications'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
              }`}
            >
              <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">{t.credentials.certShort}</span>
              <span className="hidden sm:inline">{t.credentials.certFull}</span>
              <span className="font-mono text-[10px] opacity-80 tabular-nums sm:text-[11px]">
                ({CERTIFICATIONS.length})
              </span>
              {selectedTech && matchedCertCount > 0 && (
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold tabular-nums ${
                    activeTab === 'certifications'
                      ? 'bg-white/25 text-white'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-500/25 dark:text-blue-200'
                  }`}
                >
                  {matchedCertCount}
                </span>
              )}
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'awards'}
              onClick={() => setActiveTab('awards')}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer sm:gap-2 sm:px-3.5 sm:text-sm ${
                activeTab === 'awards'
                  ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
              }`}
            >
              <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">{t.credentials.awardShort}</span>
              <span className="hidden sm:inline">{t.credentials.awardFull}</span>
              <span className="font-mono text-[10px] opacity-80 tabular-nums sm:text-[11px]">
                ({AWARDS.length})
              </span>
              {selectedTech && matchedAwardCount > 0 && (
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold tabular-nums ${
                    activeTab === 'awards'
                      ? 'bg-white/25 text-white'
                      : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/25 dark:text-indigo-200'
                  }`}
                >
                  {matchedAwardCount}
                </span>
              )}
            </button>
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
              className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-500/35 bg-indigo-50/90 px-3.5 py-2.5 text-xs text-slate-800 backdrop-blur-md dark:border-indigo-400/35 dark:bg-indigo-950/45 dark:text-slate-100 sm:mt-5 sm:px-4 sm:py-3 sm:text-sm"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-300" aria-hidden="true" />
                <span>
                  {t.techFilter.filteringBy}:{' '}
                  <strong className="font-mono font-semibold text-indigo-700 dark:text-indigo-300">
                    {getLocalizedTechLabel(selectedTech, lang)}
                  </strong>
                </span>
                <span className="font-mono text-[11px] text-slate-600 tabular-nums dark:text-slate-300">
                  · {matchedCertCount} {t.techFilter.certsLabel} · {matchedAwardCount}{' '}
                  {t.techFilter.awardsLabel}
                </span>
                {activeTabMatchCount === 0 && (
                  <span className="text-[11px] text-slate-600 dark:text-slate-400">
                    — {t.techFilter.noCredMatchesNote}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClearTech}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300/90 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700 dark:bg-[#0b1122]/85 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white sm:text-xs"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                {t.techFilter.clear}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Credential Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:gap-4 md:grid-cols-3"
          >
            {activeItems.map((rawItem) => {
              const item = getLocalizedCredential(rawItem, lang);
              const isCert = item.type === 'certification';
              const isHighlighted =
                selectedTech !== null && relatedCredentialIds.has(item.id);
              const isDimmed = selectedTech !== null && !isHighlighted;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCredential(rawItem)}
                  className={`group flex h-full flex-col justify-between rounded-2xl border p-4 text-left backdrop-blur-md transition-all duration-200 cursor-pointer sm:p-6 ${
                    isHighlighted
                      ? isCert
                        ? 'border-blue-500 bg-white/95 shadow-lg shadow-blue-600/15 ring-2 ring-blue-500/30 dark:border-blue-400 dark:bg-[#0d152a]/92 dark:shadow-blue-950/40 dark:ring-blue-400/30'
                        : 'border-indigo-500 bg-white/95 shadow-lg shadow-indigo-600/15 ring-2 ring-indigo-500/30 dark:border-indigo-400 dark:bg-[#12162e]/92 dark:shadow-indigo-950/40 dark:ring-indigo-400/30'
                      : isDimmed
                        ? 'border-slate-200/75 bg-white/70 opacity-45 shadow-none hover:opacity-85 dark:border-slate-800/60 dark:bg-[#0b1122]/60'
                        : isCert
                          ? 'border-slate-200/90 bg-white/85 shadow-sm shadow-slate-900/[0.04] hover:border-blue-500/50 dark:border-slate-800/80 dark:bg-[#0b1122]/80 dark:shadow-none dark:hover:border-blue-500/45'
                          : 'border-slate-200/90 bg-white/85 shadow-sm shadow-slate-900/[0.04] hover:border-indigo-500/50 dark:border-slate-800/80 dark:bg-[#0b1122]/80 dark:shadow-none dark:hover:border-indigo-400/45'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">
                        <span>{item.categoryLabel}</span>
                        <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.year}</span>
                        {isHighlighted && (
                          <span
                            className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wide text-white ${
                              isCert ? 'bg-[#2563EB]' : 'bg-indigo-600 dark:bg-indigo-500'
                            }`}
                          >
                            <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                            {t.techFilter.relatedBadge}
                          </span>
                        )}
                      </div>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-colors dark:text-slate-500 ${
                          isCert
                            ? 'group-hover:text-blue-600 dark:group-hover:text-blue-400'
                            : 'group-hover:text-indigo-600 dark:group-hover:text-indigo-300'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <h3
                      className={`mt-2.5 font-display text-base font-semibold leading-snug text-slate-900 transition-colors dark:text-slate-100 sm:mt-3 sm:text-lg ${
                        isCert
                          ? 'group-hover:text-blue-700 dark:group-hover:text-blue-300'
                          : 'group-hover:text-indigo-700 dark:group-hover:text-indigo-200'
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-300 sm:mt-1.5 sm:text-sm">{item.issuer}</p>

                    {item.note && (
                      <p className="mt-2 text-[11px] leading-relaxed text-amber-700 dark:text-amber-200/85 sm:mt-2.5 sm:text-xs">
                        {t.credentials.notePrefix}: {item.note}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800 sm:mt-6 sm:pt-3.5">
                    <div className="font-mono text-[10.5px] text-slate-600 break-all tabular-nums dark:text-slate-300 sm:text-[11px]">
                      {item.referenceCode}
                    </div>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Compact Publication / Accreditation Context — clearly NOT a personal certificate */}
        <aside
          aria-label="Publication accreditation reference"
          className="mt-6 rounded-2xl border border-slate-200/90 bg-slate-50/90 p-4 backdrop-blur-md dark:border-slate-800/75 dark:bg-[#080d1d]/80 sm:mt-8 sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <div>
                <div className="text-[11px] font-medium leading-relaxed text-slate-500 dark:text-slate-400 sm:text-xs">
                  {t.credentials.pubRefTitle}
                  <span className="mx-1.5 text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                  {t.credentials.pubRefNotPersonal}
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-700 dark:text-slate-200 sm:text-sm">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{journal.name}</span>{' '}
                  ({journal.fullName}) — {journal.accreditation}, {journal.publisher} ({journal.validity}).
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200 pt-3 font-mono text-[11px] text-slate-600 tabular-nums dark:border-slate-800/80 dark:text-slate-300 sm:text-xs lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
              <span>SK {journal.skNumber}</span>
              <span className="text-slate-500 dark:text-slate-400">E-ISSN {journal.eIssn}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
