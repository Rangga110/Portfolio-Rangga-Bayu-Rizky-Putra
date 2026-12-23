import { useState } from 'react';
import { Check, Copy, FileDown, Github, Inbox, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onOpenInbox: () => void;
  onOpenResume: () => void;
}

export function Footer({ onOpenInbox, onOpenResume }: FooterProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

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
    <footer className="bg-transparent py-9 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:gap-6 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="space-y-1">
          <div className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 sm:text-base">
            {PROFILE.name}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © 2026 {PROFILE.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[13px] text-slate-600 dark:text-slate-300 sm:gap-x-5 sm:gap-y-3 sm:text-sm">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors hover:text-blue-600 dark:hover:text-blue-300"
          >
            <Linkedin className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors hover:text-blue-600 dark:hover:text-blue-300"
          >
            <Github className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            GitHub
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 break-all transition-colors hover:text-blue-600 dark:hover:text-blue-300"
          >
            <Mail className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <span className="font-mono text-[11px] sm:text-xs">{PROFILE.email}</span>
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300/90 bg-white/75 px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-blue-500/50 hover:text-blue-700 cursor-pointer dark:border-slate-800 dark:bg-transparent dark:text-slate-200 dark:hover:border-blue-400/50 dark:hover:text-blue-300"
          >
            <FileDown className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            {t.footer.downloadCv}
          </button>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300/90 bg-white/75 px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-blue-500/50 hover:text-blue-700 cursor-pointer dark:border-slate-800 dark:bg-transparent dark:text-slate-200 dark:hover:border-blue-400/50 dark:hover:text-blue-300"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                {t.footer.copied}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                {t.footer.copyEmail}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onOpenInbox}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300/80 px-3 py-1.5 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 transition-colors hover:border-slate-400 hover:text-slate-900 cursor-pointer dark:border-slate-800/80 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-slate-100"
          >
            <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
            {t.footer.ownerInbox}
          </button>
        </div>
      </div>
    </footer>
  );
}
