import { FormEvent, useCallback, useEffect, useState } from 'react';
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
import { CredentialItem, PROFILE, ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { useLanguage } from '../i18n/LanguageContext';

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

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useLanguage();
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a14]/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-700/80 bg-[#0b1122] shadow-2xl sm:max-h-[90vh]"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-6 sm:py-4">
              <div className="text-[11px] text-slate-400 sm:text-xs">
                {project.category}
                <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-700/80 text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto">
              <div className="aspect-[16/9] w-full border-b border-slate-800 bg-[#080d1d]">
                <ProjectVisual project={project} className="h-full w-full" />
              </div>

              <div className="p-4 sm:p-6 lg:p-8">
                <h2
                  id="project-modal-title"
                  className="font-display text-xl font-semibold text-slate-50 sm:text-2xl lg:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1.5 text-xs font-medium text-cyan-300/90 sm:text-sm">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-base">
                  {project.summary}
                </p>

                <div className="mt-5 border-t border-slate-800 pt-4 sm:mt-6 sm:pt-5">
                  <h3 className="text-xs font-medium text-slate-400">
                    {t.modals.executionImpact}
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-[13px] leading-relaxed text-slate-200 sm:mt-3 sm:text-sm">
                    {project.impact.map((point) => (
                      <li key={point} className="flex gap-2.5 sm:gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-slate-800 pt-4 sm:mt-6 sm:pt-5">
                  <h3 className="text-xs font-medium text-slate-400">
                    {t.modals.stackMethods}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] leading-relaxed text-slate-200 sm:text-xs">
                    {project.tech.map((techItem, i) => (
                      <span key={techItem}>
                        {techItem}
                        {i < project.tech.length - 1 && (
                          <span className="mx-1.5 text-slate-600 sm:mx-2" aria-hidden="true">·</span>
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
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#050814] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/60 hover:text-white"
                  >
                    <Github className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    {project.repoUrl ? t.modals.sourceCode : t.modals.viewGithub}
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-slate-700/80 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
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

export function CredentialModal({ credential, onClose }: CredentialModalProps) {
  const { t } = useLanguage();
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a14]/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl border border-slate-700/80 bg-[#0b1122] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-6 sm:py-4">
              <div className="text-[11px] font-medium text-slate-400 sm:text-xs">
                {credential.type === 'certification'
                  ? t.modals.certRecord
                  : t.modals.awardRecord}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close credential preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-700/80 text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6 lg:p-8">
              <div className="text-[11px] text-slate-400 sm:text-xs">
                {credential.categoryLabel}
                <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{credential.year}</span>
              </div>
              <h2
                id="credential-modal-title"
                className="mt-2 font-display text-xl font-semibold leading-snug text-slate-50 sm:text-2xl"
              >
                {credential.title}
              </h2>
              <p className="mt-1 text-[13px] font-medium text-cyan-200/90 sm:text-sm">
                {credential.issuer}
              </p>

              {credential.image && (
                <div className="mt-5 overflow-hidden rounded-lg border border-slate-700/80 bg-[#050814]">
                  <img
                    src={credential.image}
                    alt={`${credential.title} certificate preview`}
                    className="h-auto w-full object-contain"
                  />
                </div>
              )}

              <div className="mt-5 rounded-lg border border-slate-700/80 bg-[#050814] p-4 sm:mt-6 sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 pb-3 sm:pb-4">
                  <div className="flex min-w-0 items-center gap-2 text-[11px] font-medium text-slate-300 sm:gap-2.5 sm:text-xs">
                    <FileText className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span className="truncate">{t.modals.holderPrefix}: {PROFILE.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                    {credential.year}
                  </span>
                </div>

                <div className="mt-3.5 flex flex-col gap-3 sm:mt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-400 sm:text-xs">{t.modals.docNumber}</div>
                    <div className="mt-1 font-mono text-xs font-medium text-cyan-300 break-all tabular-nums sm:text-sm">
                      {credential.referenceCode}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        {t.modals.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {t.modals.copyCode}
                      </>
                    )}
                  </button>
                </div>

                {credential.note && (
                  <p className="mt-4 border-t border-slate-800/80 pt-3 text-xs leading-relaxed text-amber-200/90">
                    {t.credentials.notePrefix}: {credential.note}
                  </p>
                )}

                {!credential.image && (
                  <p className="mt-4 border-t border-slate-800/80 pt-3 text-[11px] leading-relaxed text-slate-400">
                    {t.credentials.scanPlaceholder}
                  </p>
                )}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {credential.summary}
              </p>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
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
  const { t } = useLanguage();
  useModalEffects(isOpen, onClose);
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<{ id: string; emailDelivered: boolean } | null>(null);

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
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        emailDelivered?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not send your message. Please try again.');
        return;
      }

      setResult({ id: data.id || '', emailDelivered: Boolean(data.emailDelivered) });
    } catch {
      setErrorMsg('Server is currently unreachable. You can send an email directly below.');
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
          className="fixed inset-0 z-50 flex justify-end bg-[#060a14]/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-slate-800 bg-[#080d1d] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-4 sm:px-6 sm:py-5">
              <h2
                id="contact-drawer-title"
                className="font-display text-lg font-semibold text-slate-50 sm:text-xl"
              >
                {t.modals.contactTitle}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-700/80 text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 p-4 sm:space-y-7 sm:p-6">
              <div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {t.modals.contactIntro}
                </p>
                <p className="mt-2 text-xs text-slate-400">{PROFILE.location}</p>
              </div>

              <div className="space-y-3 border-t border-slate-800 pt-5">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#050814] px-4 py-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mail className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span className="truncate font-mono text-xs text-slate-200">
                      {PROFILE.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-cyan-400 transition-colors hover:text-cyan-300 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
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
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-800 bg-[#050814] px-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-800 bg-[#050814] px-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white"
                  >
                    <Github className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    GitHub
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-5">
                {result ? (
                  <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {t.modals.messageSent}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-200">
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
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500"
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
                        className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
                      >
                        {errorMsg}
                      </div>
                    )}
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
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
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#050814] px-3.5 py-2.5 text-base text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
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
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#050814] px-3.5 py-2.5 text-base text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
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
                        className="mt-1.5 w-full resize-none rounded-lg border border-slate-700 bg-[#050814] px-3.5 py-2.5 text-base text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none sm:text-sm"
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
  useModalEffects(isOpen, onClose);
  // Session token lives strictly in React memory (never persisted to localStorage)
  const [token, setToken] = useState<string | null>(null);
  const [needsSetup, setNeedsSetup] = useState<boolean>(false);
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
        setAuthError('Session expired. Please sign in again.');
        return;
      }
      const data = (await res.json()) as { inquiries?: StoredInquiry[] };
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
    } catch {
      setAuthError('Unable to load inbox messages.');
    } finally {
      setInquiriesLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const checkStatus = async () => {
      setStatusLoading(true);
      setAuthError(null);
      try {
        const res = await fetch('/api/admin/status');
        const data = (await res.json()) as { needsSetup?: boolean };
        if (active) setNeedsSetup(Boolean(data.needsSetup));
      } catch {
        if (active) setAuthError('Unable to reach server.');
      } finally {
        if (active) setStatusLoading(false);
      }
    };
    void checkStatus();
    return () => {
      active = false;
    };
  }, [isOpen]);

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
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setNeedsSetup(false);
      setPassword('');
      setToken(data.token);
    } catch {
      setAuthError('Network error while contacting server.');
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
      setAuthError('Could not remove message.');
    }
  };

  const handleSignOut = () => {
    setToken(null);
    setInquiries([]);
    setPassword('');
    setAuthError(null);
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a14]/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-700/80 bg-[#0b1122] shadow-2xl sm:max-h-[85vh]"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
                <Lock className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span id="owner-inbox-title">Owner Inbox</span>
              </div>
              <div className="flex items-center gap-2">
                {token && (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-700 px-3 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    Sign Out
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close owner inbox"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-700/80 text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {statusLoading ? (
                <div className="flex items-center justify-center py-12 text-sm text-slate-400">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Checking server status...
                </div>
              ) : !token ? (
                <form onSubmit={handleAuthSubmit} className="mx-auto max-w-sm space-y-4 py-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-50">
                      {needsSetup ? 'Set Owner Password' : 'Owner Sign In'}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {needsSetup
                        ? 'First-run setup: create a private password (at least 8 characters) to lock and access messages submitted via the portfolio Contact form. You can also configure ADMIN_PASSCODE in your server environment.'
                        : 'Enter your owner password to view inquiries saved on the server.'}
                    </p>
                  </div>

                  {authError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
                    >
                      {authError}
                    </div>
                  )}

                  <div>
                    <label htmlFor="owner-password" className="block text-xs font-medium text-slate-300">
                      Password
                    </label>
                    <input
                      id="owner-password"
                      type="password"
                      required
                      minLength={needsSetup ? 8 : 1}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={needsSetup ? 'Choose at least 8 characters' : 'Enter password'}
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#050814] px-3.5 py-2.5 text-base text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none sm:text-sm"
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
                        {needsSetup ? 'Saving...' : 'Signing In...'}
                      </>
                    ) : needsSetup ? (
                      'Save Password & Open Inbox'
                    ) : (
                      'Unlock Inbox'
                    )}
                  </button>
                </form>
              ) : inquiriesLoading ? (
                <div className="flex items-center justify-center py-12 text-sm text-slate-400">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Loading messages...
                </div>
              ) : inquiries.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-medium text-slate-200">No inquiries yet</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Messages submitted through the Contact drawer will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-xs text-slate-400 tabular-nums">
                    {inquiries.length} {inquiries.length === 1 ? 'message' : 'messages'} stored
                  </div>
                  {inquiries.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-lg border border-slate-800 bg-[#050814] p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h4 className="font-display text-base font-semibold text-slate-100">
                            {item.name}
                          </h4>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-400">
                            <a
                              href={`mailto:${item.email}`}
                              className="font-mono text-cyan-300 hover:underline"
                            >
                              {item.email}
                            </a>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {new Date(item.createdAt).toLocaleString()}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label={`Delete message from ${item.name}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-800 text-slate-400 transition-colors hover:border-rose-500/40 hover:text-rose-300 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-200">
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
