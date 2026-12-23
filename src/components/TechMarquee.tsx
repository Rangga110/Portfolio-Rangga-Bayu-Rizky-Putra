import { EDUCATION, SKILL_GROUPS } from '../data/portfolio';

const MARQUEE_ITEMS = [
  ...SKILL_GROUPS.flatMap((group) => group.skills),
  ...EDUCATION.coursework,
];

export function TechMarquee() {
  return (
    <div
      aria-label="Core technologies and coursework ticker"
      className="marquee-wrapper relative overflow-hidden border-b border-slate-800/50 bg-[#050814]/40 py-4 backdrop-blur-sm sm:py-5"
    >
      {/* Edge fade masks so running cards blend cleanly into the constellation canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#050814] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#050814] to-transparent sm:w-28"
      />

      <div className="animate-marquee flex items-center gap-2.5 sm:gap-3">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            aria-hidden={idx >= MARQUEE_ITEMS.length}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-800/80 bg-[#0b1122]/80 px-3 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-md transition-colors hover:border-blue-500/45 hover:text-white sm:px-3.5 sm:py-2 sm:text-xs"
          >
            <span className="h-1 w-1 rounded-full bg-blue-400/80" aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
