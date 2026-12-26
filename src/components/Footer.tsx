import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../content/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onOpenInbox: () => void;
  onOpenResume: () => void;
}

export function Footer({ onOpenInbox, onOpenResume }: FooterProps) {
  const { t } = useLanguage();

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#leadership', label: t.nav.leadership },
    { href: '#projects', label: t.nav.projects },
    { href: '#code-showcase', label: t.footer.navCode },
    { href: '#credentials', label: t.nav.credentials },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-transparent pt-12 pb-10 sm:pt-16 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="space-y-4 lg:col-span-6">
            <div className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white/90 p-1 shadow-xs dark:border-slate-700/80 dark:bg-[#0f1629]">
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
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Rangga Bayu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-[#0b1122] dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:text-blue-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-[#0b1122] dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:text-blue-400"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-[#0b1122] dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:text-blue-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigate column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {t.footer.navigateHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-slate-600 break-all transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="text-slate-600 transition-colors hover:text-blue-600 cursor-pointer dark:text-slate-300 dark:hover:text-blue-400"
                >
                  {t.footer.downloadCv}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenInbox}
                  className="text-slate-500 transition-colors hover:text-slate-900 cursor-pointer dark:text-slate-400 dark:hover:text-slate-100"
                >
                  {t.footer.ownerInbox}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-12 flex flex-col gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 dark:border-slate-800/70 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {PROFILE.name}. {t.footer.rights}
          </p>
          <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {t.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
