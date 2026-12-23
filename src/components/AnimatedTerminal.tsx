import { ReactNode, useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export interface TerminalLine {
  kind: 'cmd' | 'out' | 'kv' | 'ok' | 'link';
  prompt?: string;
  text: string;
  href?: string;
  tone?: 'default' | 'blue' | 'green' | 'muted';
}

interface AnimatedTerminalProps {
  title: string;
  lines: TerminalLine[];
  replayLabel: string;
  showPromptEnd?: boolean;
  className?: string;
  renderFooterLine?: ReactNode;
}

export function AnimatedTerminal({
  title,
  lines,
  replayLabel,
  showPromptEnd = true,
  className = '',
}: AnimatedTerminalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  const [runKey, setRunKey] = useState(0);
  const [visibleLines, setVisibleLines] = useState(prefersReduced ? lines.length : 0);
  const [typedChars, setTypedChars] = useState(0);
  const [isDone, setIsDone] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (!inView && runKey === 0) return;

    if (prefersReduced) {
      setVisibleLines(lines.length);
      setIsDone(true);
      return;
    }

    let cancelled = false;
    let timerId: number | undefined;

    setVisibleLines(0);
    setTypedChars(0);
    setIsDone(false);

    const stepLine = (lineIdx: number) => {
      if (cancelled) return;
      if (lineIdx >= lines.length) {
        setVisibleLines(lines.length);
        setIsDone(true);
        return;
      }

      const line = lines[lineIdx];
      setVisibleLines(lineIdx + 1);

      if (line.kind === 'cmd') {
        let charIdx = 0;
        const typeChar = () => {
          if (cancelled) return;
          charIdx += 1;
          setTypedChars(charIdx);
          if (charIdx < line.text.length) {
            timerId = window.setTimeout(typeChar, 24);
          } else {
            timerId = window.setTimeout(() => stepLine(lineIdx + 1), 190);
          }
        };
        setTypedChars(0);
        timerId = window.setTimeout(typeChar, 90);
      } else {
        setTypedChars(line.text.length);
        timerId = window.setTimeout(() => stepLine(lineIdx + 1), line.kind === 'ok' ? 160 : 120);
      }
    };

    timerId = window.setTimeout(() => stepLine(0), 180);

    return () => {
      cancelled = true;
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [inView, lines, prefersReduced, runKey]);

  const handleReplay = () => {
    setRunKey((k) => k + 1);
  };

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden rounded-2xl border border-slate-300/90 bg-[#0b1120] text-slate-200 shadow-lg shadow-slate-900/10 dark:border-slate-800/90 dark:bg-[#090f1d] dark:shadow-black/30 ${className}`}
    >
      {/* Window header bar */}
      <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#0e1526] px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/70" />
          </div>
          <span className="ml-2 font-mono text-[11px] text-slate-400 sm:text-xs">{title}</span>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          aria-label={replayLabel}
          title={replayLabel}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[10.5px] text-slate-400 transition-colors hover:bg-slate-800/80 hover:text-slate-100 cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span className="hidden sm:inline">{replayLabel}</span>
        </button>
      </div>

      {/* Terminal body */}
      <div className="space-y-2 p-5 font-mono text-[12px] leading-relaxed sm:p-6 sm:text-[13px]">
        {lines.slice(0, visibleLines).map((line, idx) => {
          const isActiveCmd =
            !isDone && idx === visibleLines - 1 && line.kind === 'cmd';
          const displayText = isActiveCmd ? line.text.slice(0, typedChars) : line.text;

          if (line.kind === 'cmd') {
            return (
              <div key={`${idx}-${line.text}`} className="flex flex-wrap items-baseline gap-2">
                <span className="text-violet-400 select-none" aria-hidden="true">
                  →
                </span>
                <span className="text-sky-400 select-none" aria-hidden="true">
                  {line.prompt || '~'}
                </span>
                <span className="text-slate-100 break-words">
                  {displayText}
                  {isActiveCmd && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-[1.05em] w-[7px] translate-y-[2px] bg-blue-400 align-baseline animate-pulse"
                    />
                  )}
                </span>
              </div>
            );
          }

          if (line.kind === 'ok') {
            return (
              <div key={`${idx}-${line.text}`} className="flex items-start gap-2 text-emerald-400">
                <span aria-hidden="true">✓</span>
                <span>{displayText}</span>
              </div>
            );
          }

          if (line.kind === 'kv') {
            return (
              <div key={`${idx}-${line.text}`} className="text-blue-400 break-words">
                {displayText}
              </div>
            );
          }

          if (line.kind === 'link' && line.href) {
            return (
              <div key={`${idx}-${line.text}`} className="flex flex-wrap items-baseline gap-2 pt-1">
                <span className="text-violet-400 select-none" aria-hidden="true">
                  →
                </span>
                <span className="text-sky-400 select-none" aria-hidden="true">
                  ~
                </span>
                <a
                  href={line.href}
                  className="text-slate-100 underline decoration-slate-500 underline-offset-4 transition-colors hover:text-blue-300 hover:decoration-blue-400 break-all"
                >
                  {displayText} ↗
                </a>
              </div>
            );
          }

          return (
            <div
              key={`${idx}-${line.text}`}
              className={
                line.tone === 'muted'
                  ? 'text-slate-400'
                  : line.tone === 'blue'
                    ? 'text-blue-300'
                    : 'text-slate-300'
              }
            >
              {displayText}
            </div>
          );
        })}

        {showPromptEnd && isDone && (
          <div className="flex items-center gap-2 pt-1" aria-hidden="true">
            <span className="text-violet-400">→</span>
            <span className="text-sky-400">~</span>
            <span className="inline-block h-[1.05em] w-[7px] bg-blue-400/90 animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
}
