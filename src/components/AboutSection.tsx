import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="border-b border-slate-800/50 bg-transparent py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-3 sm:gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl lg:text-4xl">
              {t.about.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:mt-3 sm:text-base">
              {t.about.summary}
            </p>
          </div>
          <span className="font-mono text-[11px] text-slate-500 sm:text-xs sm:whitespace-nowrap shrink-0">
            {t.about.tag}
          </span>
        </div>

        {/* 4-card bento capability matrix */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, idx) => (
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
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0b1122]/80 p-4 backdrop-blur-md transition-colors hover:border-blue-500/40 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-blue-400 tabular-nums sm:text-xs">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                    {group.skills.length} {t.about.itemsSuffix}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-base font-semibold text-slate-100 sm:mt-3 sm:text-lg">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:mt-2">
                  {group.description}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-800 pt-3.5 font-mono text-[11px] leading-relaxed text-slate-200 sm:mt-5 sm:pt-4 sm:text-xs">
                {group.skills.map((skill, sIdx) => (
                  <span key={skill}>
                    {skill}
                    {sIdx < group.skills.length - 1 && (
                      <span className="mx-1.5 text-slate-600" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
