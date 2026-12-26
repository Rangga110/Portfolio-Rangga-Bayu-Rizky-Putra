import { useEffect, useState } from 'react';
import { Clock, FileDown, Github, Globe, Linkedin, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../content/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';

interface NavbarProps {
  onOpenContact: () => void;
  onOpenSearch: () => void;
  onOpenResume: () => void;
}

export function Navbar({ onOpenContact, onOpenSearch, onOpenResume }: NavbarProps) {
  const { lang, toggleLang, t } = useLanguage();
  const { mode, resolvedTheme, cycleMode } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const themeLabel =
    mode === 'auto'
      ? t.theme.autoShort
      : mode === 'light'
        ? t.theme.lightShort
        : t.theme.darkShort;

  const ThemeIcon = mode === 'auto' ? Clock : resolvedTheme === 'dark' ? Moon : Sun;
  const themeIconColor =
    mode === 'auto'
      ? 'text-indigo-500 dark:text-indigo-300'
      : resolvedTheme === 'dark'
        ? 'text-blue-400'
        : 'text-amber-500';

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#education', label: t.nav.education },
    { href: '#leadership', label: t.nav.leadership },
    { href: '#projects', label: t.nav.projects },
    { href: '#credentials', label: t.nav.credentials },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-slate-200/85 bg-[#f6f8fc]/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#050814]/90'
          : 'border-b border-transparent bg-[#f6f8fc]/70 backdrop-blur-sm dark:bg-[#050814]/65'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6 lg:px-10">
        {/* Zone 1: Personal crest logo mark */}
        <a
          href="#top"
          aria-label={PROFILE.name}
          title={PROFILE.name}
          className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-slate-300/85 bg-white/90 p-1 whitespace-nowrap shrink-0 shadow-xs transition-colors hover:border-blue-500/70 dark:border-slate-700/80 dark:bg-[#0b1122]/85 dark:shadow-none dark:hover:border-blue-400/70 sm:h-10 sm:w-10"
        >
          <img
            src="/assets/brand/crest-light.png"
            alt={PROFILE.name}
            draggable={false}
            className="block h-full w-full object-contain dark:hidden"
          />
          <img
            src="/assets/brand/crest-dark.png"
            alt={PROFILE.name}
            draggable={false}
            className="hidden h-full w-full object-contain dark:block"
          />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-blue-600 transition-transform duration-200 group-hover:scale-x-100 dark:bg-blue-500"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Quick search + theme cycle + language toggle + direct social links + primary action */}
        <div className="hidden md:flex items-center gap-1.5 lg:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Quick search (Command K)"
            title={`${t.nav.search} (⌘K)`}
            className="inline-flex h-9 w-9 items-center justify-center gap-2 rounded-lg border border-slate-300/85 bg-white/85 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-blue-500/55 hover:text-slate-950 cursor-pointer dark:border-slate-700/75 dark:bg-[#0b1122]/80 dark:text-slate-300 dark:hover:border-blue-400/55 dark:hover:text-white lg:w-auto lg:px-3"
          >
            <Search className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <span className="hidden lg:inline">{t.nav.search}</span>
            <kbd className="hidden rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:bg-[#050814] dark:text-slate-400 lg:inline-block">
              ⌘K
            </kbd>
          </button>
          <button
            type="button"
            onClick={cycleMode}
            aria-label={`${t.theme.toggleTitle}: ${themeLabel}`}
            title={`${t.theme.toggleTitle} (${themeLabel})`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300/85 bg-white/85 px-2.5 font-mono text-[11px] font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-blue-500/55 hover:text-slate-950 cursor-pointer dark:border-slate-700/75 dark:bg-[#0b1122]/80 dark:text-slate-200 dark:hover:border-blue-400/55 dark:hover:text-white"
          >
            <ThemeIcon className={`h-3.5 w-3.5 ${themeIconColor}`} aria-hidden="true" />
            <span className="hidden xl:inline">{themeLabel}</span>
          </button>
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'en' ? 'Switch language to Indonesian' : 'Switch language to English'}
            title={lang === 'en' ? 'Bahasa Indonesia' : 'English'}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300/85 bg-white/85 px-2.5 font-mono text-[11px] font-medium uppercase text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-blue-500/55 hover:text-slate-950 cursor-pointer dark:border-slate-700/75 dark:bg-[#0b1122]/80 dark:text-slate-200 dark:hover:border-blue-400/55 dark:hover:text-white"
          >
            <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>{lang.toUpperCase()}</span>
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] cursor-pointer"
          >
            {t.nav.contact}
          </button>
        </div>

        {/* Mobile actions: theme toggle + language toggle + search icon + menu trigger */}
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={cycleMode}
            aria-label={`${t.theme.toggleTitle}: ${themeLabel}`}
            title={`${t.theme.toggleTitle} (${themeLabel})`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/85 bg-white/85 text-slate-700 transition-colors hover:border-blue-500/55 hover:text-slate-950 dark:border-slate-800 dark:bg-[#0b1122]/70 dark:text-slate-200 dark:hover:border-blue-400/55 dark:hover:text-white"
          >
            <ThemeIcon className={`h-4 w-4 ${themeIconColor}`} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'en' ? 'Switch language to Indonesian' : 'Switch language to English'}
            className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-300/85 bg-white/85 px-2.5 font-mono text-[11px] font-medium uppercase text-slate-700 transition-colors hover:border-blue-500/55 hover:text-slate-950 dark:border-slate-800 dark:bg-[#0b1122]/70 dark:text-slate-200 dark:hover:border-blue-400/55 dark:hover:text-white"
          >
            <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>{lang.toUpperCase()}</span>
          </button>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open quick search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/85 bg-white/85 text-slate-700 transition-colors hover:border-blue-500/55 hover:text-slate-950 dark:border-slate-800 dark:bg-[#0b1122]/70 dark:text-slate-200 dark:hover:border-blue-400/55 dark:hover:text-white"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/85 bg-white/85 text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-slate-800 dark:bg-[#0b1122]/70 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-slate-200 bg-[#f6f8fc]/95 px-4 py-4 backdrop-blur-md dark:border-slate-800 dark:bg-[#050814]/95 sm:px-6 sm:py-5 md:hidden"
          >
            <div className="flex flex-col space-y-0.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[42px] items-center border-b border-slate-200/80 text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600 dark:border-slate-800/60 dark:text-slate-200 dark:hover:text-blue-400"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={cycleMode}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300/85 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/55 dark:border-slate-700/80 dark:bg-[#0b1122] dark:text-slate-200 dark:hover:border-blue-400/55"
              >
                <ThemeIcon className={`h-3.5 w-3.5 ${themeIconColor}`} aria-hidden="true" />
                <span>
                  {mode === 'auto'
                    ? `${t.theme.autoLabel} · ${resolvedTheme === 'dark' ? t.theme.darkShort : t.theme.lightShort}`
                    : mode === 'light'
                      ? t.theme.lightLabel
                      : t.theme.darkLabel}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                className="min-h-[42px] w-full rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                {t.nav.contact}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300/85 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-blue-500/55 hover:text-slate-950 dark:border-slate-700/80 dark:bg-[#0b1122] dark:text-slate-200 dark:hover:border-blue-400/55 dark:hover:text-white"
              >
                <FileDown className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                {t.hero.downloadCv}
              </button>
              <div className="flex items-center justify-center gap-6 pt-1 text-sm text-slate-600 dark:text-slate-300">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center hover:text-blue-600 dark:hover:text-blue-300"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center hover:text-blue-600 dark:hover:text-blue-300"
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
