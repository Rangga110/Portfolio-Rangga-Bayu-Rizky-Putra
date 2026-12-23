import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, BookOpen, FileCheck2 } from 'lucide-react';
import {
  AWARDS,
  CERTIFICATIONS,
  CredentialItem,
  JOURNAL_REFERENCE,
} from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

interface CredentialsSectionProps {
  onSelectCredential: (item: CredentialItem) => void;
}

type CredentialTab = 'certifications' | 'awards';

export function CredentialsSection({ onSelectCredential }: CredentialsSectionProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<CredentialTab>('certifications');
  const activeItems = activeTab === 'certifications' ? CERTIFICATIONS : AWARDS;

  return (
    <section id="credentials" className="border-b border-slate-800/50 bg-transparent py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl lg:text-4xl">
              {t.credentials.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:mt-3 sm:text-base">
              {t.credentials.summary}
            </p>
          </div>

          {/* Strictly separated interactive tabs */}
          <div
            role="tablist"
            aria-label="Credential categories"
            className="grid w-full grid-cols-2 items-center gap-1 rounded-xl border border-slate-800/80 bg-[#0b1122]/80 p-1 backdrop-blur-md sm:flex sm:w-auto"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'certifications'}
              onClick={() => setActiveTab('certifications')}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer sm:gap-2 sm:px-3.5 sm:text-sm ${
                activeTab === 'certifications'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">{t.credentials.certShort}</span>
              <span className="hidden sm:inline">{t.credentials.certFull}</span>
              <span className="font-mono text-[10px] opacity-80 tabular-nums sm:text-[11px]">
                ({CERTIFICATIONS.length})
              </span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'awards'}
              onClick={() => setActiveTab('awards')}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer sm:gap-2 sm:px-3.5 sm:text-sm ${
                activeTab === 'awards'
                  ? 'bg-indigo-500 text-white'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">{t.credentials.awardShort}</span>
              <span className="hidden sm:inline">{t.credentials.awardFull}</span>
              <span className="font-mono text-[10px] opacity-80 tabular-nums sm:text-[11px]">
                ({AWARDS.length})
              </span>
            </button>
          </div>
        </div>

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
            {activeItems.map((item) => {
              const isCert = item.type === 'certification';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCredential(item)}
                  className={`group flex h-full flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0b1122]/80 p-4 text-left backdrop-blur-md transition-colors duration-150 cursor-pointer sm:p-6 ${
                    isCert
                      ? 'hover:border-blue-500/45'
                      : 'hover:border-indigo-400/45'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-[11px] text-slate-400 sm:text-xs">
                        {item.categoryLabel}
                        <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.year}</span>
                      </div>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-colors ${
                          isCert
                            ? 'group-hover:text-blue-400'
                            : 'group-hover:text-indigo-300'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <h3
                      className={`mt-2.5 font-display text-base font-semibold leading-snug text-slate-100 transition-colors sm:mt-3 sm:text-lg ${
                        isCert
                          ? 'group-hover:text-blue-300'
                          : 'group-hover:text-indigo-200'
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-1 text-[13px] text-slate-300 sm:mt-1.5 sm:text-sm">{item.issuer}</p>

                    {item.note && (
                      <p className="mt-2 text-[11px] leading-relaxed text-amber-200/85 sm:mt-2.5 sm:text-xs">
                        {t.credentials.notePrefix}: {item.note}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 border-t border-slate-800 pt-3 sm:mt-6 sm:pt-3.5">
                    <div className="font-mono text-[10.5px] text-slate-300 break-all tabular-nums sm:text-[11px]">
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
          className="mt-6 rounded-2xl border border-slate-800/75 bg-[#080d1d]/80 p-4 backdrop-blur-md sm:mt-8 sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <div>
                <div className="text-[11px] font-medium leading-relaxed text-slate-400 sm:text-xs">
                  {t.credentials.pubRefTitle}
                  <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                  {t.credentials.pubRefNotPersonal}
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-200 sm:text-sm">
                  <span className="font-semibold text-slate-100">{JOURNAL_REFERENCE.name}</span>{' '}
                  ({JOURNAL_REFERENCE.fullName}) — {JOURNAL_REFERENCE.accreditation}, {JOURNAL_REFERENCE.publisher} ({JOURNAL_REFERENCE.validity}).
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-300 tabular-nums sm:text-xs lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
              <span>SK {JOURNAL_REFERENCE.skNumber}</span>
              <span className="text-slate-400">E-ISSN {JOURNAL_REFERENCE.eIssn}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
