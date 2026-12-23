import { motion } from 'framer-motion';
import { LEADERSHIP_ITEMS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedLeadership } from '../i18n/content';

export function EducationLeadership() {
  const { lang, t } = useLanguage();

  return (
    <section id="leadership" className="border-b border-slate-200/80 bg-transparent py-12 dark:border-slate-800/50 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-3 sm:gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl lg:text-4xl">
              {t.leadership.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-3 sm:text-base">
              {t.leadership.summary}
            </p>
          </div>
          <span className="font-mono text-[11px] text-slate-500 sm:text-xs sm:whitespace-nowrap shrink-0">
            BEM FTI · PKKMB · PKM-PM · KKN 24
          </span>
        </div>

        {/* 2x2 bento leadership cards */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-10 sm:gap-4 md:grid-cols-2">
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
                <span className="font-mono text-blue-600 tabular-nums dark:text-blue-400">{item.period}</span>
              </div>

              <h3 className="mt-2.5 font-display text-base font-semibold leading-snug text-slate-900 dark:text-slate-100 sm:mt-3 sm:text-lg">
                {item.organization}
              </h3>
              <p className="mt-1 text-[13px] font-medium text-indigo-600 dark:text-indigo-300 sm:text-sm">
                {item.role}
              </p>

              <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300 sm:mt-4 sm:text-sm">
                {item.highlights.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
