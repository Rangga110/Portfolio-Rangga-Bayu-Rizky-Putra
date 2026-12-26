import { PointerEvent, useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import {
  AWARDS,
  CERTIFICATIONS,
  EDUCATION,
  LEADERSHIP_ITEMS,
  PROFILE,
  PROJECTS,
} from '../content/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProfile } from '../i18n/content';
import { normalizeTechLabel } from '../utils/techFilter';

const HERO_COURSEWORK_SHORT = [
  { key: 'cpm' as const, target: 'IT Project Management (CPM)' },
  { key: 'isAnalysis' as const, target: 'Information Systems Analysis' },
  { key: 'databases' as const, target: 'Database Systems' },
  { key: 'uiux' as const, target: 'UI/UX Design' },
];

function useReducedMotionPref(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

function TypedRoleText({ items }: { items: string[] }) {
  const reduced = useReducedMotionPref();
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(items[0] || '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setIndex(0);
    setDeleting(false);
    setDisplay(items[0] || '');
  }, [items]);

  useEffect(() => {
    if (reduced || items.length <= 1) {
      setDisplay(items[0] || '');
      return;
    }

    const current = items[index] || '';
    let delay = deleting ? 28 : 52;

    if (!deleting && display === current) {
      delay = 1900;
    } else if (deleting && display === '') {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % items.length);
      return;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && display === current) {
        setDeleting(true);
      } else if (deleting) {
        setDisplay(current.slice(0, Math.max(0, display.length - 1)));
      } else {
        setDisplay(current.slice(0, display.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, display, index, items, reduced]);

  return (
    <span className="inline-flex items-center">
      <span>{display}</span>
      <span
        aria-hidden="true"
        className="animate-caret ml-1 inline-block h-[1.05em] w-[2px] rounded-full bg-indigo-400 align-middle"
      />
    </span>
  );
}

const DIGIT_REEL = Array.from({ length: 20 }, (_, i) => i % 10);

function AnimatedStatNumber({
  value,
  delay = 0,
  className = '',
  active,
  replayKey,
}: {
  value: number;
  delay?: number;
  className?: string;
  active: boolean;
  replayKey: number;
}) {
  const reduced = useReducedMotionPref();

  if (reduced) {
    return (
      <div className={`font-mono text-lg font-semibold tabular-nums sm:text-xl ${className}`}>
        {value}
      </div>
    );
  }

  const digits = String(value)
    .split('')
    .map((ch) => Number(ch));

  return (
    <div
      className={`inline-flex h-[1.35em] items-center overflow-hidden font-mono text-lg font-semibold tabular-nums leading-none [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] sm:text-xl ${className}`}
      aria-label={String(value)}
    >
      {digits.map((digit, idx) => {
        const isTrailingZero = digits.length > 1 && idx === digits.length - 1 && digit === 0;
        const targetIndex = isTrailingZero ? 10 : digit;
        const digitDuration = isTrailingZero
          ? 1.55
          : 0.95 + Math.min(targetIndex, 9) * 0.065;
        const digitDelay = delay / 1000 + idx * 0.09;

        return (
          <span
            key={`${replayKey}-${idx}`}
            aria-hidden="true"
            className="relative inline-block h-[1.35em] w-[1.05ch] overflow-hidden"
          >
            <motion.span
              initial={{ y: '0%' }}
              animate={{ y: active ? `-${targetIndex * 5}%` : '0%' }}
              transition={{
                duration: digitDuration,
                delay: digitDelay,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col will-change-transform"
            >
              {DIGIT_REEL.map((n, reelIdx) => (
                <span
                  key={reelIdx}
                  className="flex h-[1.35em] shrink-0 items-center justify-center leading-none"
                >
                  {n}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </div>
  );
}

function InteractivePortraitCard({
  imgError,
  onImgError,
  statuses,
  availabilityCaption,
}: {
  imgError: boolean;
  onImgError: () => void;
  statuses: string[];
  availabilityCaption: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 240, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);
  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);

  const imgX = useTransform(smoothX, [0, 1], [10, -10]);
  const imgY = useTransform(smoothY, [0, 1], [10, -10]);

  const badgeX = useTransform(smoothX, [0, 1], [-8, 8]);
  const badgeY = useTransform(smoothY, [0, 1], [-6, 6]);

  const [statusIdx, setStatusIdx] = useState(0);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches || statuses.length <= 1) return;
    const timer = window.setInterval(() => {
      setStatusIdx((prev) => (prev + 1) % statuses.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [statuses]);

  const glareX = useTransform(smoothX, [0, 1], [0, 100]);
  const glareY = useTransform(smoothY, [0, 1], [0, 100]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(96, 165, 250, 0.24), rgba(167, 139, 250, 0.1) 30%, transparent 65%)`;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    mouseX.set(px);
    mouseY.set(py);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      style={{ perspective: 1100 }}
      className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px] md:ml-auto md:mr-0 md:max-w-none md:w-[320px] lg:w-[430px] xl:w-[460px]"
    >
      {/* Soft ambient blue-violet halo behind the portrait frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-2xl bg-gradient-to-br from-blue-400/20 via-indigo-400/12 to-violet-400/20 blur-xl dark:from-blue-600/20 dark:via-indigo-500/12 dark:to-violet-600/20 sm:-inset-5 sm:rounded-3xl sm:blur-2xl"
      />

      {/* Floating interactive terminal tag overlapping top-right edge */}
      <motion.div
        style={{ x: badgeX, y: badgeY }}
        initial={{ opacity: 0, y: -10, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -right-2 top-4 z-20 rounded-lg border border-slate-200/90 bg-white/95 px-2.5 py-1.5 font-mono text-[10.5px] text-slate-900 shadow-lg shadow-slate-900/10 backdrop-blur-md dark:border-slate-600/70 dark:bg-[#070d1f]/92 dark:text-slate-100 dark:shadow-xl dark:shadow-blue-950/40 sm:-right-4 sm:top-6 sm:px-3 sm:text-xs"
      >
        <span className="mr-1.5 text-blue-600 dark:text-blue-400" aria-hidden="true">$</span>
        <motion.span
          key={statuses[statusIdx % statuses.length]}
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="inline-block"
        >
          {statuses[statusIdx % statuses.length]}
        </motion.span>
        <span
          aria-hidden="true"
          className="animate-caret ml-1 inline-block h-[0.95em] w-[5px] bg-blue-600/90 align-middle dark:bg-blue-400/90"
        />
      </motion.div>

      <motion.div
        ref={cardRef}
        drag
        dragSnapToOrigin
        dragElastic={0.42}
        dragMomentum={false}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileDrag={{
          scale: 1.03,
          zIndex: 30,
          boxShadow: '0 32px 64px -16px rgba(37, 99, 235, 0.38)',
        }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative z-10 aspect-[1/1.05] w-full cursor-grab select-none touch-none overflow-hidden rounded-lg border border-slate-300/90 bg-slate-200 shadow-xl shadow-slate-900/12 transition-colors duration-200 hover:border-blue-500/60 active:cursor-grabbing dark:border-slate-600/50 dark:bg-[#0b1122] dark:shadow-2xl dark:hover:border-blue-400/55 sm:aspect-[1/1.08]"
        aria-label="Interactive draggable portrait of Rangga Bayu Rizky Putra"
      >
        {!imgError ? (
          <motion.img
            src={PROFILE.heroImage}
            alt="Portrait of Rangga Bayu Rizky Putra"
            draggable={false}
            onError={onImgError}
            style={{ x: imgX, y: imgY, scale: 1.12 }}
            className="pointer-events-none h-full w-full object-cover object-[50%_54%] sm:object-[50%_58%]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-slate-200 to-slate-100 p-4 dark:from-[#121e3a] dark:to-[#050814] sm:p-6">
            <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400 sm:text-xs">Information Systems</span>
            <span className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-slate-100 sm:text-2xl">
              Data &amp; Systems Builder
            </span>
          </div>
        )}

        {/* Dynamic radial specular sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: glareBackground }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute inset-0 mix-blend-screen"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent dark:from-[#050814]/80"
        />

        {/* Bottom-left frosted availability caption matching reference placement */}
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-center rounded-md border border-white/30 bg-white/85 px-2.5 py-1.5 text-[10.5px] leading-snug backdrop-blur-md dark:border-slate-500/40 dark:bg-[#070d1f]/75 sm:bottom-3.5 sm:left-3.5 sm:right-auto sm:justify-start sm:px-3.5 sm:py-2 sm:text-xs">
          <span className="font-medium text-slate-900 dark:text-slate-100">{availabilityCaption}</span>
        </div>
      </motion.div>
    </div>
  );
}

interface HeroProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
  selectedTech: string | null;
  onSelectTech: (tech: string) => void;
}

export function Hero({
  onOpenContact,
  onOpenResume,
  selectedTech,
  onSelectTech,
}: HeroProps) {
  const { lang, t } = useLanguage();
  const profile = getLocalizedProfile(lang);
  const normalizedSelected = selectedTech ? normalizeTechLabel(selectedTech) : null;
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showScrollCue, setShowScrollCue] = useState(true);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.25 });
  const [statsReplayKey, setStatsReplayKey] = useState(0);

  const selectedWorksCount = PROJECTS.length;
  const liveDeploymentsCount = PROJECTS.filter((p) => Boolean(p.liveUrl)).length;
  const verifiedRecordsCount = CERTIFICATIONS.length + AWARDS.length;
  const activeRolesCount = LEADERSHIP_ITEMS.length;

  useEffect(() => {
    const onScroll = () => {
      setShowScrollCue(window.scrollY < 90);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="top"
      className="relative border-b border-slate-200/80 bg-transparent dark:border-slate-800/50"
    >
      {/* Main full-height open editorial Hero matching reference proportions */}
      <div className="relative mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-7xl flex-col justify-between px-4 pb-6 pt-5 sm:min-h-[calc(100vh-4rem)] sm:px-6 sm:pb-8 sm:pt-12 lg:px-10 lg:pt-16">
        <div className="grid flex-1 grid-cols-1 items-center gap-6 sm:gap-8 md:grid-cols-12 md:gap-6 lg:gap-8">
          {/* Left column: Open editorial typography (below portrait on mobile only, left from 768px+) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 md:order-1 md:col-span-6 lg:col-span-6 xl:col-span-7"
          >
            <p className="font-mono text-[11px] leading-relaxed tracking-wide text-slate-500 dark:text-slate-400 sm:text-xs">
              {t.hero.eyebrowFirst}
              <span className="mx-1.5 text-slate-400 dark:text-slate-600 sm:mx-2" aria-hidden="true">·</span>
              {t.hero.eyebrowMiddle}
              <span className="mx-1.5 text-slate-400 dark:text-slate-600 sm:mx-2" aria-hidden="true">·</span>
              {profile.location}
            </p>

            <h1
              className="mt-3.5 font-display font-bold tracking-tight leading-[1.04] sm:mt-5"
              style={{ fontSize: 'clamp(2.15rem, 5.2vw, 4.75rem)' }}
            >
              <span className="block text-slate-900 dark:text-slate-50">Rangga Bayu</span>
              <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-blue-500 dark:via-indigo-400 dark:to-violet-500">
                Rizky Putra
              </span>
            </h1>

            <p className="mt-3 min-h-[1.75rem] text-base font-medium text-blue-600 dark:text-blue-400 sm:mt-4 sm:text-lg lg:text-xl">
              <TypedRoleText items={t.hero.typedRoles} />
            </p>

            <p className="mt-3.5 max-w-[54ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-5 sm:text-base">
              {t.hero.valueProp}
            </p>

            {/* Primary CTA row */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] sm:min-h-[44px] sm:flex-none sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                {t.hero.viewProjects}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300/90 bg-white/85 px-4 py-2 text-[13px] font-medium text-slate-800 whitespace-nowrap shrink-0 shadow-xs backdrop-blur-sm transition-colors duration-150 hover:border-blue-500/60 hover:text-slate-950 cursor-pointer dark:border-slate-700/80 dark:bg-[#0b1122]/75 dark:text-slate-100 dark:shadow-none dark:hover:border-blue-400/60 dark:hover:text-white sm:min-h-[44px] sm:flex-none sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <FileDown className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                {t.hero.downloadCv}
              </button>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300/90 bg-white/85 px-4 py-2 text-[13px] font-medium text-slate-800 whitespace-nowrap shrink-0 shadow-xs backdrop-blur-sm transition-colors duration-150 hover:border-blue-500/60 hover:text-slate-950 cursor-pointer dark:border-slate-700/80 dark:bg-[#0b1122]/75 dark:text-slate-100 dark:shadow-none dark:hover:border-blue-400/60 dark:hover:text-white sm:min-h-[44px] sm:flex-none sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <Mail className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                {t.hero.contactMe}
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] items-center gap-1.5 px-2 py-2 text-[13px] font-medium text-slate-600 whitespace-nowrap shrink-0 transition-colors hover:text-blue-600 cursor-pointer dark:text-slate-300 dark:hover:text-blue-300 sm:min-h-[44px] sm:px-3 sm:text-sm"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    {t.hero.copied}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                    {t.hero.copyEmail}
                  </>
                )}
              </button>
            </div>

            {/* Compact square social icon buttons */}
            <div className="mt-5 flex items-center gap-2 sm:mt-7 sm:gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                title="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/85 bg-white/85 text-slate-600 shadow-xs backdrop-blur-sm transition-colors hover:border-blue-500/55 hover:text-slate-950 dark:border-slate-800/90 dark:bg-[#0b1122]/75 dark:text-slate-300 dark:shadow-none dark:hover:border-blue-500/50 dark:hover:text-white sm:h-10 sm:w-10"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/85 bg-white/85 text-slate-600 shadow-xs backdrop-blur-sm transition-colors hover:border-blue-500/55 hover:text-slate-950 dark:border-slate-800/90 dark:bg-[#0b1122]/75 dark:text-slate-300 dark:shadow-none dark:hover:border-blue-500/50 dark:hover:text-white sm:h-10 sm:w-10"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/85 bg-white/85 text-slate-600 shadow-xs backdrop-blur-sm transition-colors hover:border-blue-500/55 hover:text-slate-950 dark:border-slate-800/90 dark:bg-[#0b1122]/75 dark:text-slate-300 dark:shadow-none dark:hover:border-blue-500/50 dark:hover:text-white sm:h-10 sm:w-10"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right column: Square-tall portrait (above name on mobile only, flush-right from 768px+) */}
          <div className="order-1 flex justify-center md:order-2 md:col-span-6 md:justify-end xl:col-span-5">
            <InteractivePortraitCard
              imgError={imgError}
              onImgError={() => setImgError(true)}
              statuses={t.hero.terminalStatuses}
              availabilityCaption={t.hero.availabilityCaption}
            />
          </div>
        </div>

        {/* Animated "Scroll to Explore" cue at bottom center */}
        <motion.div
          animate={{ opacity: showScrollCue ? 1 : 0, y: showScrollCue ? 0 : 8 }}
          transition={{ duration: 0.25 }}
          className={`mt-6 flex justify-center sm:mt-8 lg:mt-10 ${
            showScrollCue ? '' : 'pointer-events-none'
          }`}
        >
          <a
            href="#overview"
            className="group inline-flex flex-col items-center gap-1 text-[10px] font-medium tracking-[0.2em] text-slate-500 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300 sm:gap-1.5 sm:text-[11px] sm:tracking-[0.22em]"
          >
            <span>{t.hero.scrollCue}</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center text-slate-500 group-hover:text-blue-600 dark:text-slate-400 dark:group-hover:text-blue-300"
            >
              <ArrowDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </div>

      {/* Snapshot Bento Strip right beneath the opening Hero fold (translucent over global canvas) */}
      <div id="overview" className="relative border-t border-slate-200/80 bg-transparent dark:border-slate-800/50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-4 py-7 sm:gap-4 sm:px-6 sm:py-10 md:grid-cols-2 lg:grid-cols-12 lg:px-10">
          {/* Education & Academic Track Card */}
          <motion.div
            id="education"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-4 shadow-sm shadow-slate-900/[0.04] backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b1122]/80 dark:shadow-none sm:p-6 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>{t.hero.educationLabel}</span>
                <span className="font-mono text-[11px] text-blue-600 tabular-nums dark:text-blue-400 sm:text-xs">
                  {t.hero.activeTrack}
                </span>
              </div>
              <h2 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-slate-50 sm:text-lg">
                {EDUCATION.institution}
              </h2>
              <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-300 sm:text-sm">{t.hero.degreeLabel}</p>
            </div>
            <p className="mt-3.5 border-t border-slate-200 pt-3 font-mono text-[11px] leading-relaxed text-slate-500 tabular-nums dark:border-slate-800/80 dark:text-slate-400 sm:mt-4 sm:text-xs">
              {profile.education.faculty} · {profile.education.nimDisplay}
            </p>
          </motion.div>

          {/* Working Principle Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-4 shadow-sm shadow-slate-900/[0.04] backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b1122]/80 dark:shadow-none sm:p-6 lg:col-span-4"
          >
            <div>
              <div className="text-xs font-medium text-indigo-600 dark:text-indigo-300">{t.hero.workingPrincipleLabel}</div>
              <p className="mt-2 font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-xl">
                &ldquo;{t.hero.workingPrincipleMotto}&rdquo;
              </p>
            </div>
            <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-3 sm:text-sm">
              {t.hero.workingPrincipleDesc}
            </p>
          </motion.div>

          {/* Portfolio Summary Counts (strictly derived from verified records) */}
          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-4 shadow-sm shadow-slate-900/[0.04] backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b1122]/80 dark:shadow-none sm:p-6 md:col-span-2 lg:col-span-3"
          >
            <div
              onClick={() => setStatsReplayKey((prev) => prev + 1)}
              className="grid cursor-pointer grid-cols-2 gap-x-4 gap-y-3 select-none"
              title={
                lang === 'id'
                  ? 'Klik untuk putar ulang animasi angka'
                  : 'Click to replay counter animation'
              }
            >
              <div>
                <AnimatedStatNumber
                  value={selectedWorksCount}
                  delay={60}
                  active={statsInView}
                  replayKey={statsReplayKey}
                  className="text-slate-900 dark:text-slate-50"
                />
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{t.hero.selectedWorks}</div>
              </div>
              <div>
                <AnimatedStatNumber
                  value={liveDeploymentsCount}
                  delay={260}
                  active={statsInView}
                  replayKey={statsReplayKey}
                  className="text-emerald-600 dark:text-emerald-400"
                />
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{t.hero.liveDeployments}</div>
              </div>
              <div>
                <AnimatedStatNumber
                  value={verifiedRecordsCount}
                  delay={180}
                  active={statsInView}
                  replayKey={statsReplayKey}
                  className="text-blue-600 dark:text-blue-400"
                />
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{t.hero.verifiedRecords}</div>
              </div>
              <div>
                <AnimatedStatNumber
                  value={activeRolesCount}
                  delay={340}
                  active={statsInView}
                  replayKey={statsReplayKey}
                  className="text-indigo-600 dark:text-indigo-300"
                />
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{t.hero.activeRoles}</div>
              </div>
            </div>
            <div className="mt-3.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 border-t border-slate-200 pt-3 text-[11px] leading-relaxed text-slate-500 dark:border-slate-800/80 dark:text-slate-400 sm:text-xs">
              <span>{t.hero.courseworkPrefix}:</span>
              {HERO_COURSEWORK_SHORT.map((item) => {
                const isSelected = normalizedSelected === normalizeTechLabel(item.target);
                return (
                  <button
                    key={item.target}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectTech(item.target)}
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10.5px] transition-colors cursor-pointer sm:text-[11px] ${
                      isSelected
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-blue-500/20 dark:hover:text-blue-200'
                    }`}
                  >
                    {t.hero.courseworkChips[item.key]}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
