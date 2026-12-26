import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Clock,
  Code2,
  Copy,
  FileCheck2,
  FileDown,
  FolderKanban,
  Mail,
  Moon,
  Navigation,
  Search,
  Sun,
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
} from '../content/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getLocalizedCredential,
  getLocalizedLeadership,
  getLocalizedProject,
  getLocalizedSkillGroup,
} from '../i18n/content';
import { useTheme } from '../theme/ThemeContext';

type CommandGroup = 'Quick Actions' | 'Projects' | 'Credentials' | 'Capabilities & Leadership';

interface CommandEntry {
  id: string;
  group: CommandGroup;
  title: string;
  subtitle: string;
  keywords: string;
  icon: 'nav' | 'project' | 'cert' | 'award' | 'skill' | 'lead' | 'mail' | 'copy' | 'cv' | 'theme-auto' | 'theme-light' | 'theme-dark';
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
  const { lang, t } = useLanguage();
  const { isDaytime, setMode } = useTheme();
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
        title: t.command.navAboutTitle,
        subtitle: t.command.navAboutSub,
        keywords: 'about skills stack database engineering product keahlian teknologi',
        icon: 'nav',
        onSelect: () => jumpTo('#about'),
      },
      {
        id: 'nav-education',
        group: 'Quick Actions',
        title: t.command.navEducationTitle,
        subtitle: t.command.navEducationSub,
        keywords: 'education unmer malang data analysis overview pendidikan s1 sistem informasi',
        icon: 'nav',
        onSelect: () => jumpTo('#education'),
      },
      {
        id: 'nav-leadership',
        group: 'Quick Actions',
        title: t.command.navLeadershipTitle,
        subtitle: t.command.navLeadershipSub,
        keywords: 'leadership campus bem fti pkkmb pkm kkn organisasi kepemimpinan',
        icon: 'nav',
        onSelect: () => jumpTo('#leadership'),
      },
      {
        id: 'nav-projects',
        group: 'Quick Actions',
        title: t.command.navProjectsTitle,
        subtitle: `${t.command.navProjectsSubPrefix} ${PROJECTS.length} ${t.projects.worksSuffix}`,
        keywords: 'projects portfolio web mobile ux research proyek karya',
        icon: 'nav',
        onSelect: () => jumpTo('#projects'),
      },
      {
        id: 'nav-credentials',
        group: 'Quick Actions',
        title: t.command.navCredentialsTitle,
        subtitle: t.command.navCredentialsSub,
        keywords: 'credentials certificates awards huawei pkkmb 3cc sertifikat penghargaan',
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
        id: 'action-theme-auto',
        group: 'Quick Actions',
        title: t.theme.autoLabel,
        subtitle: isDaytime ? t.theme.autoDaySub : t.theme.autoNightSub,
        keywords: 'theme auto time local clock daylight night dark light mode gelap terang otomatis',
        icon: 'theme-auto',
        onSelect: () => {
          setMode('auto');
          onClose();
        },
      },
      {
        id: 'action-theme-light',
        group: 'Quick Actions',
        title: t.theme.lightLabel,
        subtitle: t.theme.lightSub,
        keywords: 'theme light sun day bright mode terang siang',
        icon: 'theme-light',
        onSelect: () => {
          setMode('light');
          onClose();
        },
      },
      {
        id: 'action-theme-dark',
        group: 'Quick Actions',
        title: t.theme.darkLabel,
        subtitle: t.theme.darkSub,
        keywords: 'theme dark moon night mode gelap malam',
        icon: 'theme-dark',
        onSelect: () => {
          setMode('dark');
          onClose();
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

    const projectEntries: CommandEntry[] = PROJECTS.map((rawProject) => {
      const project = getLocalizedProject(rawProject, lang);
      return {
        id: `proj-${project.id}`,
        group: 'Projects',
        title: project.title,
        subtitle: `${t.projects.categories[project.category]} · ${project.tech.slice(0, 3).join(', ')}`,
        keywords: `${rawProject.title} ${project.title} ${project.subtitle} ${project.category} ${project.tech.join(' ')} ${project.summary}`,
        icon: 'project',
        onSelect: () => {
          onClose();
          onSelectProject(rawProject);
        },
      };
    });

    const certEntries: CommandEntry[] = CERTIFICATIONS.map((rawItem) => {
      const item = getLocalizedCredential(rawItem, lang);
      return {
        id: `cert-${item.id}`,
        group: 'Credentials',
        title: item.title,
        subtitle: `${item.issuer} · ${item.referenceCode}`,
        keywords: `${rawItem.title} ${item.title} ${item.issuer} ${item.referenceCode} ${item.categoryLabel}`,
        icon: 'cert',
        onSelect: () => {
          onClose();
          onSelectCredential(rawItem);
        },
      };
    });

    const awardEntries: CommandEntry[] = AWARDS.map((rawItem) => {
      const item = getLocalizedCredential(rawItem, lang);
      return {
        id: `award-${item.id}`,
        group: 'Credentials',
        title: item.title,
        subtitle: `${item.issuer} · ${item.referenceCode}`,
        keywords: `${rawItem.title} ${item.title} ${item.issuer} ${item.referenceCode} ${item.categoryLabel}`,
        icon: 'award',
        onSelect: () => {
          onClose();
          onSelectCredential(rawItem);
        },
      };
    });

    const skillEntries: CommandEntry[] = SKILL_GROUPS.map((rawGroup) => {
      const group = getLocalizedSkillGroup(rawGroup, lang);
      return {
        id: `skill-${group.id}`,
        group: 'Capabilities & Leadership',
        title: group.title,
        subtitle: group.skills.join(' · '),
        keywords: `${rawGroup.title} ${group.title} ${group.skills.join(' ')} ${group.description}`,
        icon: 'skill',
        onSelect: () => jumpTo('#about'),
      };
    });

    const leadershipEntries: CommandEntry[] = LEADERSHIP_ITEMS.map((rawItem) => {
      const item = getLocalizedLeadership(rawItem, lang);
      return {
        id: `lead-${item.id}`,
        group: 'Capabilities & Leadership',
        title: item.organization,
        subtitle: `${item.role} · ${item.period}`,
        keywords: `${rawItem.organization} ${item.organization} ${item.role} ${item.scope} ${item.highlights.join(' ')}`,
        icon: 'lead',
        onSelect: () => jumpTo('#leadership'),
      };
    });

    return [...actions, ...projectEntries, ...certEntries, ...awardEntries, ...skillEntries, ...leadershipEntries];
  }, [copiedNotice, isDaytime, lang, onClose, onOpenContact, onOpenResume, onSelectCredential, onSelectProject, setMode, t.command, t.projects.categories, t.projects.worksSuffix, t.theme]);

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
        return <Copy className="h-4 w-4 text-slate-600 dark:text-slate-300" aria-hidden="true" />;
      case 'cv':
        return <FileDown className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />;
      case 'theme-auto':
        return <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-300" aria-hidden="true" />;
      case 'theme-light':
        return <Sun className="h-4 w-4 text-amber-500" aria-hidden="true" />;
      case 'theme-dark':
        return <Moon className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />;
      default:
        return <Navigation className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />;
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
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 px-3 pt-16 backdrop-blur-sm dark:bg-[#040712]/78 sm:px-6 sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-2xl shadow-slate-900/15 backdrop-blur-xl dark:border-slate-700/80 dark:bg-[#0b1122]/96 dark:shadow-blue-950/35"
          >
            {/* Search input row */}
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800/90 sm:px-5">
              <Search className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.command.placeholder}
                className="w-full bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500 sm:text-sm"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:border-slate-400 hover:text-slate-900 cursor-pointer dark:border-slate-700/70 dark:text-slate-400 dark:hover:border-slate-500 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results list */}
            <div className="max-h-[62vh] overflow-y-auto p-2 sm:max-h-[420px] sm:p-2.5">
              {grouped.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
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
                                ? 'bg-blue-500/10 text-slate-950 ring-1 ring-inset ring-blue-500/30 dark:bg-blue-500/15 dark:text-white dark:ring-blue-500/35'
                                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60'
                            }`}
                          >
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#050814]">
                              {renderIcon(item.icon)}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-medium">{item.title}</div>
                              <div className="truncate text-xs text-slate-500 dark:text-slate-400">{item.subtitle}</div>
                            </div>
                            <ArrowRight
                              className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                                isSelected ? 'text-blue-600 opacity-100 dark:text-blue-300' : 'opacity-0'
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
            <div className="hidden items-center justify-between border-t border-slate-200 bg-slate-50/90 px-4 py-2 font-mono text-[10px] text-slate-500 dark:border-slate-800/90 dark:bg-[#070d1d]/80 sm:flex">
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
