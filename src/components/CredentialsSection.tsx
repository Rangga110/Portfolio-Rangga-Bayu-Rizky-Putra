import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, BookOpen, Check, Copy, FileCheck2, Sparkles, X } from 'lucide-react';
import {
  AWARDS,
  CERTIFICATIONS,
  CredentialItem,
} from '../content/portfolio';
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
  const [isJournalOpen, setIsJournalOpen] = useState(false);
  const [copiedSk, setCopiedSk] = useState(false);

  useEffect(() => {
    if (!isJournalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsJournalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isJournalOpen]);

  const handleCopySk = async () => {
    try {
      await navigator.clipboard.writeText(journal.skNumber);
      setCopiedSk(true);
      window.setTimeout(() => setCopiedSk(false), 2000);
    } catch {
      setCopiedSk(false);
    }
  };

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
                    {item.image && (
                      <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100/90 p-2 select-none dark:border-slate-800/80 dark:bg-slate-900/60">
                        <img
                          src={item.image}
                          alt={`${item.title} — ${item.issuer}`}
                          loading="lazy"
                          draggable={false}
                          onContextMenu={(e) => e.preventDefault()}
                          className="h-full w-full rounded-md object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}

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
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              {journal.image && (
                <button
                  type="button"
                  onClick={() => setIsJournalOpen(true)}
                  aria-label={`${t.credentials.viewAccreditation}: ${journal.name}`}
                  className="group relative aspect-[3/2] w-32 shrink-0 overflow-hidden rounded-lg border border-slate-200/90 bg-white p-1 select-none transition-colors hover:border-blue-500/60 cursor-pointer dark:border-slate-700/80 dark:bg-slate-900/70 dark:hover:border-blue-400/60 sm:w-28"
                >
                  <img
                    src={journal.image}
                    alt={`${journal.name} (${journal.fullName}) accreditation certificate`}
                    loading="lazy"
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    className="h-full w-full rounded object-contain transition-transform duration-200 group-hover:scale-[1.04]"
                  />
                </button>
              )}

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
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800/80 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-slate-600 tabular-nums dark:text-slate-300 sm:text-xs lg:flex-col lg:items-end">
                <span>SK {journal.skNumber}</span>
                <span className="text-slate-500 dark:text-slate-400">E-ISSN {journal.eIssn}</span>
              </div>
              {journal.image && (
                <button
                  type="button"
                  onClick={() => setIsJournalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/60 hover:text-blue-700 cursor-pointer dark:border-slate-700 dark:bg-[#0b1122] dark:text-slate-200 dark:hover:border-blue-400/60 dark:hover:text-blue-300"
                >
                  {t.credentials.viewAccreditation}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Journal Accreditation Reference Lightbox */}
      <AnimatePresence>
        {isJournalOpen && journal.image && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="journal-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm dark:bg-[#060a14]/85 sm:p-6"
            onClick={() => setIsJournalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0b1122]"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-6 sm:py-4">
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
                  {t.credentials.pubRefTitle}
                  <span className="mx-1.5 text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                  {t.credentials.pubRefNotPersonal}
                </div>
                <button
                  type="button"
                  onClick={() => setIsJournalOpen(false)}
                  aria-label={t.modals.close}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700/80 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-4 sm:p-6 lg:p-8">
                <h3
                  id="journal-modal-title"
                  className="font-display text-xl font-semibold leading-snug text-slate-900 dark:text-slate-50 sm:text-2xl"
                >
                  {journal.name} — {journal.fullName}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-cyan-700 dark:text-cyan-200/90 sm:text-sm">
                  {journal.accreditation} · {journal.publisher}
                </p>

                <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-slate-100/90 p-2 select-none dark:border-slate-700/80 dark:bg-slate-900/60">
                  <img
                    src={journal.image}
                    alt={`${journal.name} (${journal.fullName}) accreditation certificate`}
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    className="mx-auto max-h-[60vh] w-full rounded object-contain"
                  />
                </div>

                <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-[#050814] sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">
                        SK · E-ISSN {journal.eIssn}
                      </div>
                      <div className="mt-1 font-mono text-xs font-medium text-cyan-700 break-all tabular-nums dark:text-cyan-300 sm:text-sm">
                        {journal.skNumber}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopySk}
                      className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-600/50 hover:text-cyan-700 cursor-pointer dark:border-slate-700 dark:bg-transparent dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                    >
                      {copiedSk ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          {t.modals.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                          {t.modals.copyCode}
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-3.5 border-t border-slate-200 pt-3 text-xs leading-relaxed text-amber-700 dark:border-slate-800/80 dark:text-amber-200/90">
                    {t.credentials.notePrefix}: {journal.disclaimer}
                  </p>
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {t.credentials.watermarkNote}
                  </p>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setIsJournalOpen(false)}
                    className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"
                  >
                    {t.modals.close}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
