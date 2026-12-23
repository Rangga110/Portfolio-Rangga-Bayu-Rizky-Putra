import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Check, Copy, Database, FileCode2, FileJson2, RotateCcw } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { AnimatedTerminal, TerminalLine } from './AnimatedTerminal';

type CodeTabId = 'sql' | 'python' | 'schema';

interface CodeToken {
  text: string;
  cls?: string;
}

interface CodeTab {
  id: CodeTabId;
  fileName: string;
  icon: typeof Database;
  lines: CodeToken[][];
  raw: string;
}

const CODE_TABS: CodeTab[] = [
  {
    id: 'sql',
    fileName: 'analytics/bandulan_summary.sql',
    icon: Database,
    raw: `-- Monthly summary of verified religious incentive records.
SELECT
  DATE_TRUNC('month', recorded_at) AS report_month,
  category,
  COUNT(*)                          AS total_recipients,
  COUNT(*) FILTER (WHERE verified)  AS verified_count,
  ROUND(
    100.0 * COUNT(*) FILTER (WHERE verified) / COUNT(*),
    1
  )                                 AS verification_pct
FROM incentive_records
WHERE district = 'Kelurahan Bandulan'
GROUP BY report_month, category
ORDER BY report_month DESC, total_recipients DESC;`,
    lines: [
      [{ text: '-- Monthly summary of verified religious incentive records.', cls: 'text-slate-500' }],
      [{ text: 'SELECT', cls: 'text-blue-400' }],
      [
        { text: '  ' },
        { text: "DATE_TRUNC", cls: 'text-sky-300' },
        { text: '(' },
        { text: "'month'", cls: 'text-emerald-300' },
        { text: ', recorded_at) ' },
        { text: 'AS', cls: 'text-blue-400' },
        { text: ' report_month,' },
      ],
      [{ text: '  category,' }],
      [
        { text: '  ' },
        { text: 'COUNT', cls: 'text-sky-300' },
        { text: '(*)                          ' },
        { text: 'AS', cls: 'text-blue-400' },
        { text: ' total_recipients,' },
      ],
      [
        { text: '  ' },
        { text: 'COUNT', cls: 'text-sky-300' },
        { text: '(*) ' },
        { text: 'FILTER', cls: 'text-blue-400' },
        { text: ' (' },
        { text: 'WHERE', cls: 'text-blue-400' },
        { text: ' verified)  ' },
        { text: 'AS', cls: 'text-blue-400' },
        { text: ' verified_count,' },
      ],
      [
        { text: '  ' },
        { text: 'ROUND', cls: 'text-sky-300' },
        { text: '(' },
      ],
      [
        { text: '    ' },
        { text: '100.0', cls: 'text-amber-300' },
        { text: ' * ' },
        { text: 'COUNT', cls: 'text-sky-300' },
        { text: '(*) ' },
        { text: 'FILTER', cls: 'text-blue-400' },
        { text: ' (' },
        { text: 'WHERE', cls: 'text-blue-400' },
        { text: ' verified) / ' },
        { text: 'COUNT', cls: 'text-sky-300' },
        { text: '(*),' },
      ],
      [
        { text: '    ' },
        { text: '1', cls: 'text-amber-300' },
      ],
      [
        { text: '  )                                 ' },
        { text: 'AS', cls: 'text-blue-400' },
        { text: ' verification_pct' },
      ],
      [
        { text: 'FROM', cls: 'text-blue-400' },
        { text: ' incentive_records' },
      ],
      [
        { text: 'WHERE', cls: 'text-blue-400' },
        { text: ' district = ' },
        { text: "'Kelurahan Bandulan'", cls: 'text-emerald-300' },
      ],
      [
        { text: 'GROUP BY', cls: 'text-blue-400' },
        { text: ' report_month, category' },
      ],
      [
        { text: 'ORDER BY', cls: 'text-blue-400' },
        { text: ' report_month ' },
        { text: 'DESC', cls: 'text-blue-400' },
        { text: ', total_recipients ' },
        { text: 'DESC', cls: 'text-blue-400' },
        { text: ';' },
      ],
    ],
  },
  {
    id: 'python',
    fileName: 'algorithms/undo_redo.py',
    icon: FileCode2,
    raw: `# Linked-list-backed stack for deterministic Undo/Redo.
class Node:
    def __init__(self, value: str, prev=None):
        self.value = value
        self.prev = prev

class HistoryStack:
    def __init__(self):
        self.top = None

    def push(self, value: str) -> None:
        self.top = Node(value, prev=self.top)

    def pop(self) -> str | None:
        if self.top is None:
            return None
        value = self.top.value
        self.top = self.top.prev
        return value`,
    lines: [
      [{ text: '# Linked-list-backed stack for deterministic Undo/Redo.', cls: 'text-slate-500' }],
      [
        { text: 'class ', cls: 'text-blue-400' },
        { text: 'Node', cls: 'text-sky-300' },
        { text: ':' },
      ],
      [
        { text: '    ' },
        { text: 'def ', cls: 'text-blue-400' },
        { text: '__init__', cls: 'text-sky-300' },
        { text: '(self, value: ' },
        { text: 'str', cls: 'text-emerald-300' },
        { text: ', prev=' },
        { text: 'None', cls: 'text-amber-300' },
        { text: '):' },
      ],
      [{ text: '        self.value = value' }],
      [{ text: '        self.prev = prev' }],
      [{ text: '' }],
      [
        { text: 'class ', cls: 'text-blue-400' },
        { text: 'HistoryStack', cls: 'text-sky-300' },
        { text: ':' },
      ],
      [
        { text: '    ' },
        { text: 'def ', cls: 'text-blue-400' },
        { text: '__init__', cls: 'text-sky-300' },
        { text: '(self):' },
      ],
      [
        { text: '        self.top = ' },
        { text: 'None', cls: 'text-amber-300' },
      ],
      [{ text: '' }],
      [
        { text: '    ' },
        { text: 'def ', cls: 'text-blue-400' },
        { text: 'push', cls: 'text-sky-300' },
        { text: '(self, value: ' },
        { text: 'str', cls: 'text-emerald-300' },
        { text: ') -> ' },
        { text: 'None', cls: 'text-amber-300' },
        { text: ':' },
      ],
      [
        { text: '        self.top = ' },
        { text: 'Node', cls: 'text-sky-300' },
        { text: '(value, prev=self.top)' },
      ],
      [{ text: '' }],
      [
        { text: '    ' },
        { text: 'def ', cls: 'text-blue-400' },
        { text: 'pop', cls: 'text-sky-300' },
        { text: '(self) -> ' },
        { text: 'str | None', cls: 'text-emerald-300' },
        { text: ':' },
      ],
      [
        { text: '        ' },
        { text: 'if ', cls: 'text-blue-400' },
        { text: 'self.top ' },
        { text: 'is None', cls: 'text-blue-400' },
        { text: ':' },
      ],
      [
        { text: '            ' },
        { text: 'return None', cls: 'text-blue-400' },
      ],
      [{ text: '        value = self.top.value' }],
      [{ text: '        self.top = self.top.prev' }],
      [
        { text: '        ' },
        { text: 'return ', cls: 'text-blue-400' },
        { text: 'value' },
      ],
    ],
  },
  {
    id: 'schema',
    fileName: 'types/admin_record.ts',
    icon: FileJson2,
    raw: `// Typed contract for municipal beneficiary records.
export type VerificationStatus = 'pending' | 'verified' | 'returned';

export interface BeneficiaryRecord {
  readonly id: string;
  fullName: string;
  neighborhoodRw: string;
  category: 'religious_educator' | 'caretaker' | 'community_lead';
  status: VerificationStatus;
  recordedAt: string; // ISO-8601
}

export function isVerified(record: BeneficiaryRecord): boolean {
  return record.status === 'verified';
}`,
    lines: [
      [{ text: '// Typed contract for municipal beneficiary records.', cls: 'text-slate-500' }],
      [
        { text: 'export type ', cls: 'text-blue-400' },
        { text: 'VerificationStatus', cls: 'text-sky-300' },
        { text: ' = ' },
        { text: "'pending'", cls: 'text-emerald-300' },
        { text: ' | ' },
        { text: "'verified'", cls: 'text-emerald-300' },
        { text: ' | ' },
        { text: "'returned'", cls: 'text-emerald-300' },
        { text: ';' },
      ],
      [{ text: '' }],
      [
        { text: 'export interface ', cls: 'text-blue-400' },
        { text: 'BeneficiaryRecord', cls: 'text-sky-300' },
        { text: ' {' },
      ],
      [
        { text: '  ' },
        { text: 'readonly ', cls: 'text-blue-400' },
        { text: 'id: ' },
        { text: 'string', cls: 'text-emerald-300' },
        { text: ';' },
      ],
      [
        { text: '  fullName: ' },
        { text: 'string', cls: 'text-emerald-300' },
        { text: ';' },
      ],
      [
        { text: '  neighborhoodRw: ' },
        { text: 'string', cls: 'text-emerald-300' },
        { text: ';' },
      ],
      [
        { text: '  category: ' },
        { text: "'religious_educator'", cls: 'text-emerald-300' },
        { text: ' | ' },
        { text: "'caretaker'", cls: 'text-emerald-300' },
        { text: ' | ' },
        { text: "'community_lead'", cls: 'text-emerald-300' },
        { text: ';' },
      ],
      [
        { text: '  status: ' },
        { text: 'VerificationStatus', cls: 'text-sky-300' },
        { text: ';' },
      ],
      [
        { text: '  recordedAt: ' },
        { text: 'string', cls: 'text-emerald-300' },
        { text: '; ' },
        { text: '// ISO-8601', cls: 'text-slate-500' },
      ],
      [{ text: '}' }],
      [{ text: '' }],
      [
        { text: 'export function ', cls: 'text-blue-400' },
        { text: 'isVerified', cls: 'text-sky-300' },
        { text: '(record: ' },
        { text: 'BeneficiaryRecord', cls: 'text-sky-300' },
        { text: '): ' },
        { text: 'boolean', cls: 'text-emerald-300' },
        { text: ' {' },
      ],
      [
        { text: '  ' },
        { text: 'return ', cls: 'text-blue-400' },
        { text: 'record.status === ' },
        { text: "'verified'", cls: 'text-emerald-300' },
        { text: ';' },
      ],
      [{ text: '}' }],
    ],
  },
];

export function SystemsShowcaseSection() {
  const { lang, t } = useLanguage();
  const [activeTabId, setActiveTabId] = useState<CodeTabId>('sql');
  const [copied, setCopied] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const codeBoxRef = useRef<HTMLDivElement>(null);
  const codeInView = useInView(codeBoxRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  const activeTab = useMemo(
    () => CODE_TABS.find((tab) => tab.id === activeTabId) || CODE_TABS[0],
    [activeTabId]
  );

  // Precompute cumulative character counts per line for crisp token-preserving typing
  const { lineLengths, totalChars } = useMemo(() => {
    const lengths = activeTab.lines.map((tokens) =>
      tokens.reduce((sum, tok) => sum + tok.text.length, 0)
    );
    const total = lengths.reduce((sum, n) => sum + n + 1, 0); // +1 for newline pause
    return { lineLengths: lengths, totalChars: total };
  }, [activeTab]);

  const [typedCount, setTypedCount] = useState<number>(prefersReduced ? totalChars : 0);

  useEffect(() => {
    if (prefersReduced) {
      setTypedCount(totalChars);
      return;
    }
    if (!codeInView && replayKey === 0) {
      return;
    }

    setTypedCount(0);
    let current = 0;
    const step = 3; // smooth, brisk code typing (~2–3 seconds total per tab)
    const interval = window.setInterval(() => {
      current += step;
      if (current >= totalChars) {
        setTypedCount(totalChars);
        window.clearInterval(interval);
      } else {
        setTypedCount(current);
      }
    }, 20);

    return () => window.clearInterval(interval);
  }, [activeTabId, codeInView, prefersReduced, replayKey, totalChars]);

  const isTyping = !prefersReduced && typedCount < totalChars;

  const shellLines = useMemo<TerminalLine[]>(
    () =>
      lang === 'id'
        ? [
            { kind: 'cmd', text: 'whoami' },
            { kind: 'out', text: 'rangga-bayu — S1 Sistem Informasi · Data Analysis' },
            { kind: 'cmd', text: 'cat stack.toml' },
            { kind: 'kv', text: 'data   = ["PostgreSQL", "MySQL", "SQL Server"]' },
            { kind: 'kv', text: 'apps   = ["TypeScript", "Laravel 12", "Python"]' },
            { kind: 'kv', text: 'mobile = ["Kotlin", "Jetpack Compose", "Flutter"]' },
            { kind: 'cmd', text: './status --peminatan data-analysis' },
            { kind: 'ok', text: '10 proyek terdokumentasi · 1 sistem web aktif' },
            { kind: 'ok', text: '6 dokumen terverifikasi · siap magang & entry-level' },
          ]
        : [
            { kind: 'cmd', text: 'whoami' },
            { kind: 'out', text: 'rangga-bayu — B.Sc. Information Systems · Data Analysis' },
            { kind: 'cmd', text: 'cat stack.toml' },
            { kind: 'kv', text: 'data   = ["PostgreSQL", "MySQL", "SQL Server"]' },
            { kind: 'kv', text: 'apps   = ["TypeScript", "Laravel 12", "Python"]' },
            { kind: 'kv', text: 'mobile = ["Kotlin", "Jetpack Compose", "Flutter"]' },
            { kind: 'cmd', text: './status --track data-analysis' },
            { kind: 'ok', text: '10 documented projects · 1 live deployment' },
            { kind: 'ok', text: '6 verified records · open to internships & roles' },
          ],
    [lang]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleReplayCode = () => {
    setReplayKey((k) => k + 1);
  };

  // Compute remaining chars per line while preserving syntax-highlighting spans
  let cursorBudget = typedCount;
  let activeCursorLine = -1;

  const renderedLines = activeTab.lines.map((tokens, lineIdx) => {
    const lineLen = lineLengths[lineIdx];
    if (cursorBudget <= 0) {
      return { visibleTokens: [] as CodeToken[], showCursor: lineIdx === 0 && typedCount === 0, lineIdx };
    }
    if (cursorBudget >= lineLen + 1) {
      cursorBudget -= lineLen + 1;
      return { visibleTokens: tokens, showCursor: false, lineIdx };
    }
    // Partial line currently being typed
    const visibleTokens: CodeToken[] = [];
    let remaining = cursorBudget;
    for (const tok of tokens) {
      if (remaining <= 0) break;
      if (tok.text.length <= remaining) {
        visibleTokens.push(tok);
        remaining -= tok.text.length;
      } else {
        visibleTokens.push({ text: tok.text.slice(0, remaining), cls: tok.cls });
        remaining = 0;
      }
    }
    cursorBudget = 0;
    activeCursorLine = lineIdx;
    return { visibleTokens, showCursor: true, lineIdx };
  });

  if (activeCursorLine === -1 && !isTyping && renderedLines.length > 0) {
    renderedLines[renderedLines.length - 1].showCursor = true;
  }

  return (
    <section
      id="code-showcase"
      className="border-b border-slate-200/80 bg-transparent py-14 dark:border-slate-800/50 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Part 1: Tabbed Code Showcase */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {t.showcase.codeKicker}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl lg:text-4xl">
            {t.showcase.codeTitle}
          </h2>
        </div>

        <div
          ref={codeBoxRef}
          className="mt-8 overflow-hidden rounded-2xl border border-slate-300/90 bg-[#0b1120] shadow-xl shadow-slate-900/10 dark:border-slate-800/90 dark:bg-[#090f1d] dark:shadow-black/35"
        >
          {/* Code window tabs bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-[#0e1526] px-2 sm:px-4">
            <div role="tablist" aria-label="Code examples" className="flex items-center gap-1 overflow-x-auto">
              {CODE_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTabId(tab.id);
                      setCopied(false);
                      setReplayKey((k) => k + 1);
                    }}
                    className={`relative inline-flex min-h-[46px] items-center gap-2 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer sm:px-4 sm:text-[13px] ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.showcase.tabs[tab.id]}</span>
                    {isActive && (
                      <motion.span
                        layoutId="codeTabUnderline"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-blue-500"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 py-2 pr-2 sm:pr-0">
              <span className="hidden font-mono text-[11px] text-slate-400 md:inline">
                {activeTab.fileName}
              </span>
              <button
                type="button"
                onClick={handleReplayCode}
                aria-label={t.showcase.replay}
                title={t.showcase.replay}
                className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-900/70 px-2 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-blue-500/60 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">{t.showcase.replay}</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-blue-500/60 hover:text-white cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                    {t.showcase.copiedCode}
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    {t.showcase.copyCode}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Code body */}
          <div className="overflow-x-auto p-4 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.pre
                key={activeTab.id}
                role="tabpanel"
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-[12px] leading-6 text-slate-200 sm:text-[13px] sm:leading-7"
              >
                <code>
                  {renderedLines.map(({ visibleTokens, showCursor, lineIdx }) => (
                    <div key={lineIdx} className="flex min-h-[1.5rem] sm:min-h-[1.75rem]">
                      <span
                        aria-hidden="true"
                        className="mr-5 w-6 shrink-0 text-right text-slate-600 select-none tabular-nums"
                      >
                        {lineIdx + 1}
                      </span>
                      <span className="whitespace-pre">
                        {visibleTokens.length === 0 ? ' ' : visibleTokens.map((tok, i) => (
                          <span key={i} className={tok.cls || undefined}>
                            {tok.text}
                          </span>
                        ))}
                        {showCursor && (
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-block h-[1.05em] w-[7px] translate-y-[2px] bg-blue-400 align-baseline animate-pulse"
                          />
                        )}
                      </span>
                    </div>
                  ))}
                </code>
              </motion.pre>
            </AnimatePresence>
          </div>
        </div>

        {/* Part 2: Animated Terminal Text Box ("In the shell") */}
        <div className="mt-14 sm:mt-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase dark:text-blue-400">
              {t.showcase.shellKicker}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl lg:text-4xl">
              {t.showcase.shellTitle}
            </h3>
          </div>

          <div className="mt-7 mx-auto max-w-3xl sm:mt-10">
            <AnimatedTerminal
              title="zsh — ~/rangga-portfolio"
              lines={shellLines}
              replayLabel={t.showcase.replay}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
