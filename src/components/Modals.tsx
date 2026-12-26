import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Trash2,
  X,
} from 'lucide-react';
import { CredentialItem, PROFILE, ProjectItem } from '../content/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getLocalizedCredential,
  getLocalizedProfile,
  getLocalizedProject,
} from '../i18n/content';

interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  emailDelivered: boolean;
}

function useModalEffects(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project: rawProject, onClose }: ProjectModalProps) {
  const { lang, t } = useLanguage();
  const project = rawProject ? getLocalizedProject(rawProject, lang) : null;
  useModalEffects(Boolean(project), onClose);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm dark:bg-[#060a14]/85 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0b1122] sm:max-h-[90vh]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-6 sm:py-4">
              <div className="text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">
                {t.projects.categories[project.category]}
                <span className="mx-1.5 text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700/80 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto">
              <div className="aspect-[16/9] w-full border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#080d1d]">
                <ProjectVisual project={project} className="h-full w-full" />
              </div>

              <div className="p-4 sm:p-6 lg:p-8">
                <h2
                  id="project-modal-title"
                  className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50 sm:text-2xl lg:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-300/90 sm:text-sm">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:mt-4 sm:text-base">
                  {project.summary}
                </p>

                <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800 sm:mt-6 sm:pt-5">
                  <h3 className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.modals.executionImpact}
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-[13px] leading-relaxed text-slate-700 dark:text-slate-200 sm:mt-3 sm:text-sm">
                    {project.impact.map((point) => (
                      <li key={point} className="flex gap-2.5 sm:gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800 sm:mt-6 sm:pt-5">
                  <h3 className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.modals.stackMethods}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] leading-relaxed text-slate-700 dark:text-slate-200 sm:text-xs">
                    {project.tech.map((techItem, i) => (
                      <span key={techItem}>
                        {techItem}
                        {i < project.tech.length - 1 && (
                          <span className="mx-1.5 text-slate-400 dark:text-slate-600 sm:mx-2" aria-hidden="true">·</span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      {project.liveLabel || t.modals.visitLive}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.repoUrl || PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-blue-500/60 hover:text-slate-950 dark:border-slate-700 dark:bg-[#050814] dark:text-slate-200 dark:hover:border-blue-400/60 dark:hover:text-white"
                  >
                    <Github className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                    {project.repoUrl ? t.modals.sourceCode : t.modals.viewGithub}
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700/80 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
                  >
                    {t.modals.closePreview}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CredentialModalProps {
  credential: CredentialItem | null;
  onClose: () => void;
}

export function CredentialModal({ credential: rawCredential, onClose }: CredentialModalProps) {
  const { lang, t } = useLanguage();
  const credential = rawCredential ? getLocalizedCredential(rawCredential, lang) : null;
  useModalEffects(Boolean(credential), onClose);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = async () => {
    if (!credential) return;
    try {
      await navigator.clipboard.writeText(credential.referenceCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <AnimatePresence>
      {credential && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="credential-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm dark:bg-[#060a14]/85 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0b1122]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-6 sm:py-4">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
                {credential.type === 'certification'
                  ? t.modals.certRecord
                  : t.modals.awardRecord}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close credential preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700/80 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6 lg:p-8">
              <div className="text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">
                {credential.categoryLabel}
                <span className="mx-1.5 text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{credential.year}</span>
              </div>
              <h2
                id="credential-modal-title"
                className="mt-2 font-display text-xl font-semibold leading-snug text-slate-900 dark:text-slate-50 sm:text-2xl"
              >
                {credential.title}
              </h2>
              <p className="mt-1 text-[13px] font-medium text-cyan-700 dark:text-cyan-200/90 sm:text-sm">
                {credential.issuer}
              </p>

              {credential.image && (
                <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-slate-100/90 p-2 select-none dark:border-slate-700/80 dark:bg-slate-900/60">
                  <img
                    src={credential.image}
                    alt={`${credential.title} certificate preview`}
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    className="mx-auto max-h-[60vh] w-full rounded object-contain"
                  />
                </div>
              )}

              <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-[#050814] sm:mt-6 sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800/80 sm:pb-4">
                  <div className="flex min-w-0 items-center gap-2 text-[11px] font-medium text-slate-700 dark:text-slate-300 sm:gap-2.5 sm:text-xs">
                    <FileText className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
                    <span className="truncate">{t.modals.holderPrefix}: {PROFILE.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0 dark:text-slate-400">
                    {credential.year}
                  </span>
                </div>

                <div className="mt-3.5 flex flex-col gap-3 sm:mt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">{t.modals.docNumber}</div>
                    <div className="mt-1 font-mono text-xs font-medium text-cyan-700 break-all tabular-nums dark:text-cyan-300 sm:text-sm">
                      {credential.referenceCode}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-600/50 hover:text-cyan-700 cursor-pointer dark:border-slate-700 dark:bg-transparent dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        {t.modals.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                        {t.modals.copyCode}
                      </>
                    )}
                  </button>
                </div>

                {credential.note && (
                  <p className="mt-4 border-t border-slate-200 pt-3 text-xs leading-relaxed text-amber-700 dark:border-slate-800/80 dark:text-amber-200/90">
                    {t.credentials.notePrefix}: {credential.note}
                  </p>
                )}

                <p className="mt-4 border-t border-slate-200 pt-3 text-[11px] leading-relaxed text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                  {credential.image ? t.credentials.watermarkNote : t.credentials.scanPlaceholder}
                </p>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {credential.summary}
              </p>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  {t.modals.close}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactDrawer({ isOpen, onClose }: ContactDrawerProps) {
  const { lang, t } = useLanguage();
  const profile = getLocalizedProfile(lang);
  useModalEffects(isOpen, onClose);
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const openedAtRef = useRef<number>(Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<{ id: string; emailDelivered: boolean } | null>(null);

  useEffect(() => {
    if (isOpen) {
      openedAtRef.current = Date.now();
    }
  }, [isOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
          website,
          elapsedMs: Date.now() - openedAtRef.current,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        emailDelivered?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || t.modals.errorSend);
        return;
      }

      setResult({ id: data.id || '', emailDelivered: Boolean(data.emailDelivered) });
    } catch {
      setErrorMsg(t.modals.errorUnreachable);
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${senderName || 'Recruiter'}`
  )}&body=${encodeURIComponent(
    `${message}\n\n— ${senderName}\n${senderEmail}`
  )}`;

  const handleReset = () => {
    setResult(null);
    setErrorMsg(null);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
    setWebsite('');
    openedAtRef.current = Date.now();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-sm dark:bg-[#060a14]/75"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#080d1d]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 dark:border-slate-800 sm:px-6 sm:py-5">
              <h2
                id="contact-drawer-title"
                className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50 sm:text-xl"
              >
                {t.modals.contactTitle}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700/80 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 p-4 sm:space-y-7 sm:p-6">
              <div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {t.modals.contactIntro}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{profile.location}</p>
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-[#050814]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mail className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
                    <span className="truncate font-mono text-xs text-slate-800 dark:text-slate-200">
                      {PROFILE.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-cyan-700 transition-colors hover:text-cyan-800 cursor-pointer dark:text-cyan-400 dark:hover:text-cyan-300"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        {t.modals.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.modals.copy}
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-slate-800 dark:bg-[#050814] dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white"
                  >
                    <Linkedin className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-slate-800 dark:bg-[#050814] dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white"
                  >
                    <Github className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                    GitHub
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
                {result ? (
                  <div className="rounded-lg border border-emerald-500/40 bg-emerald-50 p-5 dark:border-emerald-500/35 dark:bg-emerald-500/10">
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {t.modals.messageSent}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                      {t.modals.messageSavedNote}
                      {result.emailDelivered
                        ? t.modals.emailDispatchedNote
                        : t.modals.followUpNote}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[40px] items-center rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
                      >
                        {t.modals.sendAnother}
                      </button>
                      <a
                        href={mailtoHref}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500"
                      >
                        {t.modals.emailDirectly}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-lg border border-rose-500/40 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 dark:bg-rose-500/10 dark:text-rose-200"
                      >
                        {errorMsg}
                      </div>
                    )}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                        {t.modals.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder={t.modals.namePlaceholder}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#050814] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                        {t.modals.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={160}
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder={t.modals.emailPlaceholder}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#050814] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                        {t.modals.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        minLength={10}
                        maxLength={2000}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.modals.messagePlaceholder}
                        className="mt-1.5 w-full resize-none rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#050814] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 sm:text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          {t.modals.sending}
                        </>
                      ) : (
                        t.modals.sendMessage
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface AdminInboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminInboxModal({ isOpen, onClose }: AdminInboxModalProps) {
  const { lang, t } = useLanguage();
  useModalEffects(isOpen, onClose);
  // Session token lives strictly in React memory (never persisted to localStorage)
  const [token, setToken] = useState<string | null>(null);
  const [needsSetup, setNeedsSetup] = useState<boolean>(false);
  const [setupLocked, setSetupLocked] = useState<boolean>(false);
  const [statusLoading, setStatusLoading] = useState<boolean>(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [inquiries, setInquiries] = useState<StoredInquiry[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);

  const loadInquiries = useCallback(async (activeToken: string) => {
    setInquiriesLoading(true);
    try {
      const res = await fetch('/api/admin/inquiries', {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      if (res.status === 401) {
        setToken(null);
        setAuthError(t.admin.sessionExpired);
        return;
      }
      const data = (await res.json()) as { inquiries?: StoredInquiry[] };
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
    } catch {
      setAuthError(t.admin.loadError);
    } finally {
      setInquiriesLoading(false);
    }
  }, [t.admin.loadError, t.admin.sessionExpired]);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const checkStatus = async () => {
      setStatusLoading(true);
      setAuthError(null);
      try {
        const res = await fetch('/api/admin/status');
        const data = (await res.json()) as { needsSetup?: boolean; setupLocked?: boolean };
        if (active) {
          setNeedsSetup(Boolean(data.needsSetup));
          setSetupLocked(Boolean(data.setupLocked));
        }
      } catch {
        if (active) setAuthError(t.admin.unreachable);
      } finally {
        if (active) setStatusLoading(false);
      }
    };
    void checkStatus();
    return () => {
      active = false;
    };
  }, [isOpen, t.admin.unreachable]);

  useEffect(() => {
    if (isOpen && token) {
      void loadInquiries(token);
    }
  }, [isOpen, token, loadInquiries]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);

    const endpoint = needsSetup ? '/api/admin/setup' : '/api/admin/login';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || t.admin.authFailed);
        return;
      }
      setNeedsSetup(false);
      setSetupLocked(false);
      setPassword('');
      setToken(data.token);
    } catch {
      setAuthError(t.admin.networkError);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      setAuthError(t.admin.removeError);
    }
  };

  const handleSignOut = async () => {
    const activeToken = token;
    setToken(null);
    setInquiries([]);
    setPassword('');
    setAuthError(null);
    if (activeToken) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${activeToken}` },
        });
      } catch {
        // Token cleared locally even if network fails
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="owner-inbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm dark:bg-[#060a14]/85 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0b1122] sm:max-h-[85vh]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <Lock className="h-4 w-4 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
                <span id="owner-inbox-title">{t.admin.title}</span>
              </div>
              <div className="flex items-center gap-2">
                {token && (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-300 px-3 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.admin.signOut}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.modals.close}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer dark:border-slate-700/80 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {statusLoading ? (
                <div className="flex items-center justify-center py-12 text-sm text-slate-500 dark:text-slate-400">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  {t.admin.checkingStatus}
                </div>
              ) : setupLocked ? (
                <div className="mx-auto max-w-sm space-y-3 py-8 text-center">
                  <Lock className="mx-auto h-7 w-7 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {t.admin.setupLockedTitle}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {t.admin.setupLockedDesc}
                  </p>
                </div>
              ) : !token ? (
                <form onSubmit={handleAuthSubmit} className="mx-auto max-w-sm space-y-4 py-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                      {needsSetup ? t.admin.setupTitle : t.admin.signInTitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {needsSetup ? t.admin.setupDesc : t.admin.signInDesc}
                    </p>
                  </div>

                  {authError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-500/40 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 dark:bg-rose-500/10 dark:text-rose-200"
                    >
                      {authError}
                    </div>
                  )}

                  <div>
                    <label htmlFor="owner-password" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      {t.admin.passwordLabel}
                    </label>
                    <input
                      id="owner-password"
                      type="password"
                      required
                      minLength={needsSetup ? 12 : 1}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={needsSetup ? t.admin.setupPlaceholder : t.admin.signInPlaceholder}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#050814] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={authSubmitting}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                  >
                    {authSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        {needsSetup ? t.admin.saving : t.admin.signingIn}
                      </>
                    ) : needsSetup ? (
                      t.admin.saveAndOpen
                    ) : (
                      t.admin.unlockInbox
                    )}
                  </button>
                </form>
              ) : inquiriesLoading ? (
                <div className="flex items-center justify-center py-12 text-sm text-slate-500 dark:text-slate-400">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  {t.admin.loadingMessages}
                </div>
              ) : inquiries.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{t.admin.emptyTitle}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {t.admin.emptyDesc}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    {inquiries.length}{' '}
                    {inquiries.length === 1 ? t.admin.storedSingular : t.admin.storedPlural}
                  </div>
                  {inquiries.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#050814]"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h4 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                            {item.name}
                          </h4>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                            <a
                              href={`mailto:${item.email}`}
                              className="font-mono text-cyan-700 hover:underline dark:text-cyan-300"
                            >
                              {item.email}
                            </a>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {new Date(item.createdAt).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label={`Delete message from ${item.name}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:border-rose-500/40 hover:text-rose-600 cursor-pointer dark:border-slate-800 dark:text-slate-400 dark:hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                        {item.message}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
