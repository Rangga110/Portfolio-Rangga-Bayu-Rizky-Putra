import { motion } from 'framer-motion';
import {
  BarChart3,
  CalendarClock,
  ClipboardCheck,
  FileText,
  GitBranch,
  Handshake,
  Network,
  Users,
} from 'lucide-react';
import { LEADERSHIP_ITEMS } from '../content/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedLeadership } from '../i18n/content';

const PILLAR_ICONS: Record<string, typeof BarChart3> = {
  analysis: BarChart3,
  systems: Network,
  cpm: CalendarClock,
  mentorship: Users,
  stakeholders: Handshake,
  requirements: ClipboardCheck,
  documentation: FileText,
  decisions: GitBranch,
};

export function EducationLeadership() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="leadership"
      className="border-b border-slate-200/80 bg-transparent py-14 dark:border-slate-800/50 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Part 1: 4x2 Execution & Leadership Pillars Grid */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {t.leadership.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl lg:text-4xl">
            {t.leadership.pillarsTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-3 sm:text-base">
            {t.leadership.pillarsSummary}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {t.leadership.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.id] || Network;
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.28,
                  delay: idx * 0.035,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-2xl border border-slate-200/90 bg-white/85 p-5 shadow-sm shadow-slate-900/[0.04] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/45 dark:border-slate-800/80 dark:bg-[#0b1122]/85 dark:shadow-none dark:hover:border-blue-500/45"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-200/80 bg-blue-50 text-blue-600 transition-colors group-hover:border-blue-400/70 group-hover:bg-blue-100/80 dark:border-blue-500/30 dark:bg-blue-500/12 dark:text-blue-400 dark:group-hover:border-blue-400/55 dark:group-hover:bg-blue-500/20">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold leading-snug text-slate-900 dark:text-slate-100">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.desc}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Part 2: Verified Campus & Community Organizations (2x2) */}
        <div className="mt-14 border-t border-slate-200/80 pt-12 dark:border-slate-800/60 sm:mt-16 sm:pt-14">
          <div className="flex flex-col justify-between gap-3 sm:gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-2xl lg:text-3xl">
                {t.leadership.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                {t.leadership.summary}
              </p>
            </div>
            <span className="font-mono text-[11px] text-slate-500 sm:text-xs sm:whitespace-nowrap shrink-0">
              BEM FTI · PKKMB · PKM-PM · KKN 24
            </span>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-8 sm:gap-4 md:grid-cols-2">
            {LEADERSHIP_ITEMS.map((rawItem, idx) => {
              const item = getLocalizedLeadership(rawItem, lang);
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col rounded-2xl border border-slate-200/90 bg-white/85 p-4 shadow-sm shadow-slate-900/[0.04] backdrop-blur-md transition-colors hover:border-blue-500/45 dark:border-slate-800/80 dark:bg-[#0b1122]/80 dark:shadow-none dark:hover:border-blue-500/40 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
                    <span className="text-slate-500 dark:text-slate-400">{item.scope}</span>
                    <span className="font-mono text-blue-600 tabular-nums dark:text-blue-400">
                      {item.period}
                    </span>
                  </div>

                  <h4 className="mt-2.5 font-display text-base font-semibold leading-snug text-slate-900 dark:text-slate-100 sm:mt-3 sm:text-lg">
                    {item.organization}
                  </h4>
                  <p className="mt-1 text-[13px] font-medium text-indigo-600 dark:text-indigo-300 sm:text-sm">
                    {item.role}
                  </p>

                  <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300 sm:mt-4 sm:text-sm">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
