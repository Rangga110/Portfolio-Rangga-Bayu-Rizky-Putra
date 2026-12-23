import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Code2,
  Copy,
  FileCheck2,
  FileDown,
  FolderKanban,
  Mail,
  Navigation,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  AWARDS,
  CERTIFICATIONS,
  CredentialItem,
  LEADERSHIP_ITEMS,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILL_GROUPS,
} from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

type CommandGroup = 'Quick Actions' | 'Projects' | 'Credentials' | 'Capabilities & Leadership';

interface CommandEntry {
  id: string;
  group: CommandGroup;
  title: string;
  subtitle: string;
  keywords: string;
  icon: 'nav' | 'project' | 'cert' | 'award' | 'skill' | 'lead' | 'mail' | 'copy' | 'cv';
  onSelect: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectCredential: (credential: CredentialItem) => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
  onSelectCredential,
  onOpenContact,
  onOpenResume,
}: CommandPaletteProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const jumpTo = (hash: string) => {
    onClose();
    window.setTimeout(() => {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const entries = useMemo<CommandEntry[]>(() => {
    const actions: CommandEntry[] = [
      {
        id: 'nav-about',
        group: 'Quick Actions',
        title: 'Capabilities & Stack',
        subtitle: 'Jump to technical skills and tools',
        keywords: 'about skills stack database engineering product',
        icon: 'nav',
        onSelect: () => jumpTo('#about'),
      },
      {
        id: 'nav-education',
        group: 'Quick Actions',
        title: 'Education & Overview',
        subtitle: 'UNMER Malang · S1 Sistem Informasi · Class 5F',
        keywords: 'education unmer malang nim 24083000132 overview',
        icon: 'nav',
        onSelect: () => jumpTo('#education'),
      },
      {
        id: 'nav-leadership',
        group: 'Quick Actions',
        title: 'Leadership & Community',
        subtitle: 'BEM FTI, PKKMB, PKM-PM, KKN 24',
        keywords: 'leadership campus bem fti pkkmb pkm kkn',
        icon: 'nav',
        onSelect: () => jumpTo('#leadership'),
      },
      {
        id: 'nav-projects',
        group: 'Quick Actions',
        title: 'Selected Projects',
        subtitle: `Explore all ${PROJECTS.length} works`,
        keywords: 'projects portfolio web mobile ux research',
        icon: 'nav',
        onSelect: () => jumpTo('#projects'),
      },
      {
        id: 'nav-credentials',
        group: 'Quick Actions',
        title: 'Credentials',
        subtitle: 'Certificates, awards & committee records',
        keywords: 'credentials certificates awards huawei pkkmb 3cc',
        icon: 'nav',
        onSelect: () => jumpTo('#credentials'),
      },
      {
        id: 'action-cv',
        group: 'Quick Actions',
        title: t.command.openCv,
        subtitle: t.command.openCvSub,
        keywords: 'cv resume pdf download print curriculum vitae ats',
        icon: 'cv',
        onSelect: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-contact',
        group: 'Quick Actions',
        title: t.command.openContact,
        subtitle: `${t.command.openContactSub} ${PROFILE.email}`,
        keywords: 'contact email message hire internship',
        icon: 'mail',
        onSelect: () => {
          onClose();
          onOpenContact();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Quick Actions',
        title: copiedNotice ? t.command.copiedEmail : t.command.copyEmail,
        subtitle: PROFILE.email,
        keywords: 'copy email address clipboard',
        icon: 'copy',
        onSelect: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopiedNotice(true);
          window.setTimeout(() => {
            setCopiedNotice(false);
            onClose();
          }, 600);
        },
      },
    ];

    const projectEntries: CommandEntry[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      title: project.title,
      subtitle: `${project.category} · ${project.tech.slice(0, 3).join(', ')}`,
      keywords: `${project.title} ${project.subtitle} ${project.category} ${project.tech.join(' ')} ${project.summary}`,
      icon: 'project',
      onSelect: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const certEntries: CommandEntry[] = CERTIFICATIONS.map((item) => ({
      id: `cert-${item.id}`,
      group: 'Credentials',
      title: item.title,
      subtitle: `${item.issuer} · ${item.referenceCode}`,
      keywords: `${item.title} ${item.issuer} ${item.referenceCode} ${item.categoryLabel}`,
      icon: 'cert',
      onSelect: () => {
        onClose();
        onSelectCredential(item);
      },
    }));

    const awardEntries: CommandEntry[] = AWARDS.map((item) => ({
      id: `award-${item.id}`,
      group: 'Credentials',
      title: item.title,
      subtitle: `${item.issuer} · ${item.referenceCode}`,
      keywords: `${item.title} ${item.issuer} ${item.referenceCode} ${item.categoryLabel}`,
      icon: 'award',
      onSelect: () => {
        onClose();
        onSelectCredential(item);
      },
    }));

    const skillEntries: CommandEntry[] = SKILL_GROUPS.map((group) => ({
      id: `skill-${group.id}`,
      group: 'Capabilities & Leadership',
      title: group.title,
      subtitle: group.skills.join(' · '),
      keywords: `${group.title} ${group.skills.join(' ')} ${group.description}`,
      icon: 'skill',
      onSelect: () => jumpTo('#about'),
    }));

    const leadershipEntries: CommandEntry[] = LEADERSHIP_ITEMS.map((item) => ({
      id: `lead-${item.id}`,
      group: 'Capabilities & Leadership',
      title: item.organization,
      subtitle: `${item.role} · ${item.period}`,
      keywords: `${item.organization} ${item.role} ${item.scope} ${item.highlights.join(' ')}`,
      icon: 'lead',
      onSelect: () => jumpTo('#leadership'),
    }));

    return [...actions, ...projectEntries, ...certEntries, ...awardEntries, ...skillEntries, ...leadershipEntries];
  }, [copiedNotice, onClose, onOpenContact, onOpenResume, onSelectCredential, onSelectProject, t.command]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 12);
    return entries.filter((item) =>
      `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase().includes(q)
    );
  }, [entries, query]);

  const grouped = useMemo(() => {
    const order: CommandGroup[] = [
      'Quick Actions',
      'Projects',
      'Credentials',
      'Capabilities & Leadership',
    ];
    return order
      .map((group) => ({
        group,
        items: filtered.filter((item) => item.group === group),
      }))
      .filter((section) => section.items.length > 0);
  }, [filtered]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setActiveIndex(0);
      setCopiedNotice(false);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, isOpen, onClose]);

  const renderIcon = (icon: CommandEntry['icon']) => {
    switch (icon) {
      case 'project':
        return <FolderKanban className="h-4 w-4 text-blue-400" aria-hidden="true" />;
      case 'cert':
        return <FileCheck2 className="h-4 w-4 text-cyan-400" aria-hidden="true" />;
      case 'award':
        return <Award className="h-4 w-4 text-indigo-300" aria-hidden="true" />;
      case 'skill':
        return <Code2 className="h-4 w-4 text-blue-300" aria-hidden="true" />;
      case 'lead':
        return <Users className="h-4 w-4 text-indigo-300" aria-hidden="true" />;
      case 'mail':
        return <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />;
      case 'copy':
        return <Copy className="h-4 w-4 text-slate-300" aria-hidden="true" />;
      case 'cv':
        return <FileDown className="h-4 w-4 text-emerald-400" aria-hidden="true" />;
      default:
        return <Navigation className="h-4 w-4 text-slate-400" aria-hidden="true" />;
    }
  };

  const groupLabels: Record<CommandGroup, string> = {
    'Quick Actions': t.command.groupActions,
    Projects: t.command.groupProjects,
    Credentials: t.command.groupCredentials,
    'Capabilities & Leadership': t.command.groupCapabilities,
  };

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick search portfolio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#040712]/78 px-3 pt-16 backdrop-blur-sm sm:px-6 sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1122]/96 shadow-2xl shadow-blue-950/35 backdrop-blur-xl"
          >
            {/* Search input row */}
            <div className="flex items-center gap-3 border-b border-slate-800/90 px-4 py-3 sm:px-5">
              <Search className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.command.placeholder}
                className="w-full bg-transparent text-base text-slate-100 placeholder:text-slate-500 focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-700/70 text-slate-400 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results list */}
            <div className="max-h-[62vh] overflow-y-auto p-2 sm:max-h-[420px] sm:p-2.5">
              {grouped.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-slate-400">
                  {t.command.noResults} &ldquo;{query}&rdquo;.
                </div>
              ) : (
                grouped.map(({ group, items }) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <div className="px-3 pb-1.5 pt-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      {groupLabels[group]}
                    </div>
                    <div className="space-y-0.5">
                      {items.map((item) => {
                        runningIndex += 1;
                        const currentIndex = runningIndex;
                        const isSelected = currentIndex === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(currentIndex)}
                            onClick={item.onSelect}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-blue-500/15 text-white ring-1 ring-inset ring-blue-500/35'
                                : 'text-slate-200 hover:bg-slate-800/60'
                            }`}
                          >
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#050814]">
                              {renderIcon(item.icon)}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-medium">{item.title}</div>
                              <div className="truncate text-xs text-slate-400">{item.subtitle}</div>
                            </div>
                            <ArrowRight
                              className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                                isSelected ? 'text-blue-300 opacity-100' : 'opacity-0'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Subtle keyboard legend footer */}
            <div className="hidden items-center justify-between border-t border-slate-800/90 bg-[#070d1d]/80 px-4 py-2 font-mono text-[10px] text-slate-500 sm:flex">
              <div className="flex items-center gap-3">
                <span>↑↓ {t.command.navHint}</span>
                <span>↵ {t.command.selectHint}</span>
                <span>esc {t.command.closeHint}</span>
              </div>
              <span>{filtered.length} {t.command.itemsSuffix}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
