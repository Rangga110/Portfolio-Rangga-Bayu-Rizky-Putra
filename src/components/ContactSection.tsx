import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { PROFILE } from '../content/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { AnimatedTerminal, TerminalLine } from './AnimatedTerminal';

interface ContactSectionProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export function ContactSection({ onOpenContact, onOpenResume }: ContactSectionProps) {
  const { lang, t } = useLanguage();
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

  const terminalLines = useMemo<TerminalLine[]>(
    () =>
      lang === 'id'
        ? [
            { kind: 'cmd', text: './connect --track "Data Analysis"' },
            { kind: 'out', text: '→ memeriksa ketersediaan...', tone: 'muted' },
            { kind: 'ok', text: 'status: terbuka untuk magang & entry-level' },
            { kind: 'ok', text: 'lokasi: Malang, Jawa Timur (remote / onsite)' },
            { kind: 'out', text: '→ jalur utama: email, LinkedIn, formulir pesan', tone: 'muted' },
            { kind: 'link', text: `mail ${PROFILE.email}`, href: `mailto:${PROFILE.email}` },
          ]
        : [
            { kind: 'cmd', text: './connect --track "Data Analysis"' },
            { kind: 'out', text: '→ resolving availability...', tone: 'muted' },
            { kind: 'ok', text: 'status: open to internships & entry-level roles' },
            { kind: 'ok', text: 'location: Malang, East Java (remote / onsite)' },
            { kind: 'out', text: '→ preferred: email, LinkedIn, message form', tone: 'muted' },
            { kind: 'link', text: `mail ${PROFILE.email}`, href: `mailto:${PROFILE.email}` },
          ],
    [lang]
  );

  return (
    <section
      id="contact"
      className="border-b border-slate-200/80 bg-transparent py-14 dark:border-slate-800/50 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {t.contactSection.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl lg:text-4xl">
            {t.contactSection.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-3 sm:text-base">
            {t.contactSection.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 lg:grid-cols-2 lg:gap-6 lg:items-stretch">
          {/* Left card: direct actions + 2x2 real contact tiles */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-5 shadow-sm shadow-slate-900/[0.04] backdrop-blur-md dark:border-slate-800/85 dark:bg-[#0b1122]/85 dark:shadow-none sm:p-7">
            <div>
              <div className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {t.contactSection.emailLabel}
              </div>
              <div className="mt-1.5 font-display text-lg font-semibold text-slate-900 break-all dark:text-slate-50 sm:text-xl">
                {PROFILE.email}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800 whitespace-nowrap transition-colors hover:border-blue-500/60 hover:text-blue-700 cursor-pointer dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-400/60 dark:hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      {t.contactSection.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                      {t.contactSection.copyEmail}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8] cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t.contactSection.downloadCv}
                </button>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3.5 transition-colors hover:border-blue-500/50 dark:border-slate-800 dark:bg-[#0f1629]/80 dark:hover:border-blue-400/50"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors group-hover:text-blue-600 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:text-blue-400">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Email
                  </div>
                  <div className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {t.contactSection.emailTileSub}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3.5 transition-colors hover:border-blue-500/50 dark:border-slate-800 dark:bg-[#0f1629]/80 dark:hover:border-blue-400/50"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors group-hover:text-blue-600 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:text-blue-400">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    LinkedIn
                  </div>
                  <div className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {t.contactSection.linkedinTileSub}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3.5 transition-colors hover:border-blue-500/50 dark:border-slate-800 dark:bg-[#0f1629]/80 dark:hover:border-blue-400/50"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors group-hover:text-blue-600 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:text-blue-400">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    GitHub
                  </div>
                  <div className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {t.contactSection.githubTileSub}
                  </div>
                </div>
              </a>

              <button
                type="button"
                onClick={onOpenContact}
                className="group flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3.5 text-left transition-colors hover:border-blue-500/50 cursor-pointer dark:border-slate-800 dark:bg-[#0f1629]/80 dark:hover:border-blue-400/50"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors group-hover:text-blue-600 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:text-blue-400">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {t.contactSection.openFormTitle}
                  </div>
                  <div className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {t.contactSection.openFormSub}
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Right card: Animated contact.sh terminal text box */}
          <AnimatedTerminal
            title="contact.sh"
            lines={terminalLines}
            replayLabel={t.showcase.replay}
            showPromptEnd={false}
            className="flex flex-col"
          />
        </div>
      </div>
    </section>
  );
}
