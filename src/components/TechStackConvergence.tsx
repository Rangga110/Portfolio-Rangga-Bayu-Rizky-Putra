import { ReactNode, useState } from 'react';
import { motion } from 'framer-motion';
import { getTechMatchCounts, normalizeTechLabel } from '../utils/techFilter';

export interface ConvergenceNode {
  id: string;
  label: string;
  filterKey: string;
  side: 'left' | 'right';
  row: 0 | 1 | 2 | 3 | 4 | 5;
  desktopPos: string;
  mobilePos: string;
  desktopPath: string;
  mobilePath: string;
  pulseDur: string;
  pulseDelay: string;
  icon: ReactNode;
}

// 12 symmetrical orbital nodes (6 left + 6 right) converging to (500, 340) desktop / (200, 340) mobile
const CONVERGENCE_NODES: ConvergenceNode[] = [
  // Left column — Languages & Data
  {
    id: 'postgresql',
    label: 'PostgreSQL',
    filterKey: 'PostgreSQL',
    side: 'left',
    row: 0,
    desktopPos: 'left-[11%] top-[10.29%]',
    mobilePos: 'left-[15.5%] top-[10.29%]',
    desktopPath: 'M 110 70 C 300 32, 365 250, 500 340',
    mobilePath: 'M 62 70 C 138 30, 165 245, 200 340',
    pulseDur: '4.3s',
    pulseDelay: '0s',
    icon: (
      <svg viewBox="0 0 36 36" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
        <rect x="4" y="4" width="28" height="28" rx="8" fill="#336791" fillOpacity="0.14" />
        <ellipse cx="18" cy="11.5" rx="8.5" ry="3.4" fill="none" stroke="#336791" strokeWidth="2.1" className="dark:stroke-[#60a5fa]" />
        <path d="M9.5 11.5v6.5c0 1.9 3.8 3.4 8.5 3.4s8.5-1.5 8.5-3.4v-6.5" fill="none" stroke="#336791" strokeWidth="2.1" className="dark:stroke-[#60a5fa]" />
        <path d="M9.5 18v6.5c0 1.9 3.8 3.4 8.5 3.4s8.5-1.5 8.5-3.4V18" fill="none" stroke="#336791" strokeWidth="2.1" className="dark:stroke-[#60a5fa]" />
        <path d="M23 19.5c2.2 0.2 3.2 2.4 2.4 5.2" fill="none" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    filterKey: 'TypeScript',
    side: 'left',
    row: 1,
    desktopPos: 'left-[11%] top-[26.18%]',
    mobilePos: 'left-[15.5%] top-[26.18%]',
    desktopPath: 'M 110 178 C 285 138, 375 280, 500 340',
    mobilePath: 'M 62 178 C 134 148, 162 272, 200 340',
    pulseDur: '3.9s',
    pulseDelay: '0.4s',
    icon: (
      <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-end justify-end rounded-[5px] bg-[#3178C6] p-1 font-display text-[11px] sm:text-[12px] font-bold leading-none tracking-tight text-white shadow-xs">
        TS
      </div>
    ),
  },
  {
    id: 'python',
    label: 'Python',
    filterKey: 'Python',
    side: 'left',
    row: 2,
    desktopPos: 'left-[11%] top-[42.06%]',
    mobilePos: 'left-[15.5%] top-[42.06%]',
    desktopPath: 'M 110 286 C 265 268, 380 315, 500 340',
    mobilePath: 'M 62 286 C 122 275, 160 315, 200 340',
    pulseDur: '4.5s',
    pulseDelay: '1.1s',
    icon: (
      <svg viewBox="0 0 36 36" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
        <path
          d="M17.8 6c-4.9 0-4.6 2.1-4.6 2.1v2.2h4.7v.7h-6.6s-3.2-.4-3.2 4.6c0 5 2.8 4.8 2.8 4.8h1.7v-2.3s-.1-2.8 2.8-2.8h4.7s2.7 0 2.7-2.6V8.6S23.2 6 17.8 6zm-2.6 1.5a.9.9 0 110 1.8.9.9 0 010-1.8z"
          fill="#3776AB"
          className="dark:fill-[#60a5fa]"
        />
        <path
          d="M18.2 30c4.9 0 4.6-2.1 4.6-2.1v-2.2h-4.7V25h6.6s3.2.4 3.2-4.6c0-5-2.8-4.8-2.8-4.8h-1.7v2.3s.1 2.8-2.8 2.8h-4.7s-2.7 0-2.7 2.6v4.1s-.4 2.6 5 2.6zm2.6-1.5a.9.9 0 110-1.8.9.9 0 010 1.8z"
          fill="#EAB308"
          className="dark:fill-[#facc15]"
        />
      </svg>
    ),
  },
  {
    id: 'java',
    label: 'Java',
    filterKey: 'Java',
    side: 'left',
    row: 3,
    desktopPos: 'left-[11%] top-[57.94%]',
    mobilePos: 'left-[15.5%] top-[57.94%]',
    desktopPath: 'M 110 394 C 265 412, 380 365, 500 340',
    mobilePath: 'M 62 394 C 122 405, 160 365, 200 340',
    pulseDur: '4.2s',
    pulseDelay: '0.7s',
    icon: (
      <svg viewBox="0 0 36 36" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 6.5c1.8 2.1-2.2 3.8 0 6.5" stroke="#F89820" strokeWidth="1.9" />
        <path d="M20 5c2.2 2.5-2.4 4.4 0 7.5" stroke="#F89820" strokeWidth="1.9" />
        <path d="M10.5 16.5h12.5v5.5a5.5 5.5 0 01-5.5 5.5h-1.5a5.5 5.5 0 01-5.5-5.5v-5.5z" fill="#5382A1" fillOpacity="0.18" stroke="#5382A1" strokeWidth="2" className="dark:stroke-[#60a5fa]" />
        <path d="M23 18h2.2a2.5 2.5 0 010 5H23" stroke="#5382A1" strokeWidth="1.9" className="dark:stroke-[#60a5fa]" />
        <path d="M9.5 30.5h15" stroke="#F89820" strokeWidth="2.1" />
      </svg>
    ),
  },
  {
    id: 'html',
    label: 'HTML',
    filterKey: 'HTML',
    side: 'left',
    row: 4,
    desktopPos: 'left-[11%] top-[73.82%]',
    mobilePos: 'left-[15.5%] top-[73.82%]',
    desktopPath: 'M 110 502 C 285 542, 375 400, 500 340',
    mobilePath: 'M 62 502 C 134 532, 162 408, 200 340',
    pulseDur: '4.7s',
    pulseDelay: '1.4s',
    icon: (
      <svg viewBox="0 0 36 36" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
        <path d="M7.5 6h21l-1.9 21.4L18 30l-8.6-2.6L7.5 6z" fill="#E34F26" />
        <path d="M18 8h8.5l-1.6 17.8L18 27.9V8z" fill="#EF652A" />
        <path
          d="M18 13.5h-4.7l.3 3.2H18v3.1h-4.1l.3 3.1 3.8 1.1v3.3l-6.6-1.9-.5-5.6H14l.2 2.2 3.8 1.1V19.8h-7.3l-.8-9.4H18v3.1z"
          fill="#FFFFFF"
        />
        <path
          d="M18 13.5v-3.1h7.9l-.3 3.1H18zm0 3.2h7.3l-.7 8.7-6.6 1.9V24l3.8-1.1.3-3.1H18v-3.1z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
      </svg>
    ),
  },
  {
    id: 'laravel',
    label: 'Laravel 12',
    filterKey: 'Laravel 12',
    side: 'left',
    row: 5,
    desktopPos: 'left-[11%] top-[89.71%]',
    mobilePos: 'left-[15.5%] top-[89.71%]',
    desktopPath: 'M 110 610 C 300 648, 365 430, 500 340',
    mobilePath: 'M 62 610 C 138 650, 165 435, 200 340',
    pulseDur: '4.9s',
    pulseDelay: '0.5s',
    icon: (
      <svg viewBox="0 0 36 36" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" stroke="#FF2D20" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 11l5.5-3 5.5 3v7l5.5-3 4.5 2.6v6.8L18 30l-9-5.2V11z" />
        <path d="M9 11l5.5 3.1L20 11" />
        <path d="M14.5 14.1V21l5.5-3v6.5" />
        <path d="M20 18l5.5 3.1L30 17.6" />
        <path d="M18 30v-6.5l-9-5.1" />
      </svg>
    ),
  },

  // Right column — Design, Mobile & Delivery
  {
    id: 'figma',
    label: 'Figma',
    filterKey: 'Figma (html.to.design)',
    side: 'right',
    row: 0,
    desktopPos: 'left-[89%] top-[10.29%]',
    mobilePos: 'left-[84.5%] top-[10.29%]',
    desktopPath: 'M 890 70 C 700 32, 635 250, 500 340',
    mobilePath: 'M 338 70 C 262 30, 235 245, 200 340',
    pulseDur: '4.1s',
    pulseDelay: '0.2s',
    icon: (
      <svg viewBox="0 0 36 36" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
        <path d="M14.5 29a3.5 3.5 0 003.5-3.5V22h-3.5a3.5 3.5 0 000 7z" fill="#0ACF83" />
        <path d="M11 18.5a3.5 3.5 0 013.5-3.5H18v7h-3.5a3.5 3.5 0 01-3.5-3.5z" fill="#A259FF" />
        <path d="M11 11.5A3.5 3.5 0 0114.5 8H18v7h-3.5a3.5 3.5 0 01-3.5-3.5z" fill="#F24E1E" />
        <path d="M18 8h3.5a3.5 3.5 0 010 7H18V8z" fill="#FF7262" />
        <circle cx="21.5" cy="18.5" r="3.5" fill="#1ABCFE" />
      </svg>
    ),
  },
  {
    id: 'kotlin',
    label: 'Kotlin',
    filterKey: 'Kotlin (Jetpack Compose)',
    side: 'right',
    row: 1,
    desktopPos: 'left-[89%] top-[26.18%]',
    mobilePos: 'left-[84.5%] top-[26.18%]',
    desktopPath: 'M 890 178 C 715 138, 625 280, 500 340',
    mobilePath: 'M 338 178 C 266 148, 238 272, 200 340',
    pulseDur: '4.4s',
    pulseDelay: '0.9s',
    icon: (
      <svg viewBox="0 0 36 36" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
        <path d="M8 8h10L8 18V8z" fill="#6366F1" />
        <path d="M18 8h10L8 28V18L18 8z" fill="#7F52FF" />
        <path d="M18 18l10 10H8l10-10z" fill="#C026D3" fillOpacity="0.9" />
      </svg>
    ),
  },
  {
    id: 'flutter',
    label: 'Flutter',
    filterKey: 'Flutter',
    side: 'right',
    row: 2,
    desktopPos: 'left-[89%] top-[42.06%]',
    mobilePos: 'left-[84.5%] top-[42.06%]',
    desktopPath: 'M 890 286 C 735 268, 620 315, 500 340',
    mobilePath: 'M 338 286 C 278 275, 240 315, 200 340',
    pulseDur: '4.0s',
    pulseDelay: '1.3s',
    icon: (
      <svg viewBox="0 0 36 36" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
        <path d="M21.5 6L9 18.5l3.8 3.8L29.1 6h-7.6z" fill="#38BDF8" />
        <path d="M21.5 17.5L15 24l6.5 6.5h7.6l-6.5-6.5 6.5-6.5h-7.6z" fill="#0284C7" />
        <path d="M15 24l3.8-3.8 3.8 3.8-3.8 3.8L15 24z" fill="#0369A1" />
      </svg>
    ),
  },
  {
    id: 'docker',
    label: 'Docker',
    filterKey: 'Docker',
    side: 'right',
    row: 3,
    desktopPos: 'left-[89%] top-[57.94%]',
    mobilePos: 'left-[84.5%] top-[57.94%]',
    desktopPath: 'M 890 394 C 735 412, 620 365, 500 340',
    mobilePath: 'M 338 394 C 278 405, 240 365, 200 340',
    pulseDur: '4.6s',
    pulseDelay: '0.6s',
    icon: (
      <svg viewBox="0 0 36 36" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
        <g fill="#2496ED" className="dark:fill-[#38BDF8]">
          <rect x="8.5" y="14.5" width="3.5" height="3.2" rx="0.5" />
          <rect x="12.8" y="14.5" width="3.5" height="3.2" rx="0.5" />
          <rect x="17.1" y="14.5" width="3.5" height="3.2" rx="0.5" />
          <rect x="12.8" y="10.6" width="3.5" height="3.2" rx="0.5" />
          <rect x="17.1" y="10.6" width="3.5" height="3.2" rx="0.5" />
          <rect x="21.4" y="14.5" width="3.5" height="3.2" rx="0.5" />
          <path d="M5.5 19h20.8c1.1-.8 2.4-.9 3.6-.5-.3 1.4-.9 2.4-2.1 3-1.4 3.8-4.7 6.5-10.2 6.5-6.6 0-11.2-3.4-12.1-9z" />
        </g>
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'Git / GitHub',
    filterKey: 'Git / GitHub',
    side: 'right',
    row: 4,
    desktopPos: 'left-[89%] top-[73.82%]',
    mobilePos: 'left-[84.5%] top-[73.82%]',
    desktopPath: 'M 890 502 C 715 542, 625 400, 500 340',
    mobilePath: 'M 338 502 C 266 532, 238 408, 200 340',
    pulseDur: '4.7s',
    pulseDelay: '1.5s',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-slate-900 dark:fill-slate-100 sm:h-7 sm:w-7" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    id: 'vscode',
    label: 'VS Code',
    filterKey: 'VS Code',
    side: 'right',
    row: 5,
    desktopPos: 'left-[89%] top-[89.71%]',
    mobilePos: 'left-[84.5%] top-[89.71%]',
    desktopPath: 'M 890 610 C 700 648, 635 430, 500 340',
    mobilePath: 'M 338 610 C 262 650, 235 435, 200 340',
    pulseDur: '4.3s',
    pulseDelay: '0.8s',
    icon: (
      <svg viewBox="0 0 36 36" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
        <path d="M24.2 5.8l5 2.4v19.6l-5 2.4-10.4-9.5-5.6 4.2-2.2-1.2V12.3l2.2-1.2 5.6 4.2L24.2 5.8z" fill="#0065A9" />
        <path d="M24.2 5.8l5 2.4v19.6l-5 2.4V5.8z" fill="#1F9CF0" />
        <path d="M24.2 12.4v11.2L16.8 18l7.4-5.6z" fill="#070D1F" className="fill-white/90 dark:fill-[#0b1122]" />
      </svg>
    ),
  },
];

interface TechStackConvergenceProps {
  selectedTech: string | null;
  onSelectTech: (tech: string) => void;
  caption: string;
  projectsLabel: string;
  credentialsLabel: string;
}

function ConvergenceLayer({
  variant,
  selectedTech,
  hoveredId,
  setHoveredId,
  onSelectTech,
  projectsLabel,
  credentialsLabel,
}: {
  variant: 'desktop' | 'mobile';
  selectedTech: string | null;
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
  onSelectTech: (tech: string) => void;
  projectsLabel: string;
  credentialsLabel: string;
}) {
  const isDesktop = variant === 'desktop';
  const cx = isDesktop ? 500 : 200;
  const cy = 340;
  const viewBox = isDesktop ? '0 0 1000 680' : '0 0 400 680';
  const normalizedSelected = selectedTech ? normalizeTechLabel(selectedTech) : null;
  const anyActive = Boolean(hoveredId || normalizedSelected);

  return (
    <div
      className={
        isDesktop
          ? 'relative mx-auto hidden w-full max-w-5xl md:block md:aspect-[1000/680]'
          : 'relative mx-auto block w-full max-w-[420px] md:hidden aspect-[400/680]'
      }
    >
      {/* Background SVG orbital rings + converging Bézier paths + traveling pulses */}
      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`rb-hub-halo-${variant}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.28" />
            <stop offset="48%" stopColor="#2563EB" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient central radial glow */}
        <circle
          cx={cx}
          cy={cy}
          r={isDesktop ? 185 : 132}
          fill={`url(#rb-hub-halo-${variant})`}
        />

        {/* Subtle concentric solid orbital rings */}
        <circle
          cx={cx}
          cy={cy}
          r={isDesktop ? 86 : 62}
          fill="none"
          strokeWidth="1"
          className="stroke-slate-300/80 dark:stroke-indigo-300/20"
        />
        <circle
          cx={cx}
          cy={cy}
          r={isDesktop ? 118 : 84}
          fill="none"
          strokeWidth="1"
          className="stroke-slate-300/60 dark:stroke-blue-300/16"
        />
        <circle
          cx={cx}
          cy={cy}
          r={isDesktop ? 158 : 112}
          fill="none"
          strokeWidth="1"
          className="stroke-slate-200/75 dark:stroke-indigo-400/12"
        />

        {/* Outer dashed orbital ring rotating gently */}
        <circle
          cx={cx}
          cy={cy}
          r={isDesktop ? 138 : 98}
          fill="none"
          strokeWidth="1.15"
          strokeDasharray="4 7"
          className="animate-orbit-slow stroke-blue-500/35 dark:stroke-indigo-300/28"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />

        {/* Delicate converging curves + traveling pulse orbs */}
        {CONVERGENCE_NODES.map((node) => {
          const d = isDesktop ? node.desktopPath : node.mobilePath;
          const isSelected = normalizedSelected === normalizeTechLabel(node.filterKey);
          const isHovered = hoveredId === node.id;
          const isHighlighted = isSelected || isHovered;
          const isDimmed = anyActive && !isHighlighted;

          return (
            <g key={node.id}>
              <path
                d={d}
                fill="none"
                strokeLinecap="round"
                strokeWidth={isHighlighted ? 2.2 : 1.25}
                className={`transition-all duration-300 ${
                  isHighlighted
                    ? 'stroke-blue-600 dark:stroke-indigo-300'
                    : isDimmed
                      ? 'stroke-slate-300/45 dark:stroke-slate-700/45'
                      : 'stroke-slate-300/90 dark:stroke-slate-600/55'
                }`}
              />

              {isHighlighted && (
                <path
                  d={d}
                  fill="none"
                  strokeLinecap="round"
                  strokeWidth={6}
                  className="stroke-blue-500/20 dark:stroke-indigo-400/25"
                />
              )}

              <g className={isDimmed ? 'opacity-20' : isHighlighted ? 'opacity-100' : 'opacity-80'}>
                <circle
                  r={isHighlighted ? 6 : 4.2}
                  className="convergence-pulse fill-blue-500/28 dark:fill-indigo-300/30"
                >
                  <animateMotion
                    dur={isHighlighted ? '2.4s' : node.pulseDur}
                    begin={node.pulseDelay}
                    repeatCount="indefinite"
                    path={d}
                  />
                </circle>
                <circle
                  r={isHighlighted ? 2.8 : 2}
                  className="convergence-pulse fill-blue-600 dark:fill-slate-100"
                >
                  <animateMotion
                    dur={isHighlighted ? '2.4s' : node.pulseDur}
                    begin={node.pulseDelay}
                    repeatCount="indefinite"
                    path={d}
                  />
                </circle>
              </g>
            </g>
          );
        })}
      </svg>

      {/* Center Logo Crest Hub */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{ scale: anyActive ? 1.06 : 1 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex h-20 w-20 items-center justify-center rounded-full border border-slate-300/80 bg-white/75 shadow-xl shadow-blue-900/10 backdrop-blur-md dark:border-slate-600/50 dark:bg-[#070d1f]/85 dark:shadow-[0_0_48px_-8px_rgba(99,102,241,0.45)] sm:h-24 sm:w-24"
        >
          <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white to-slate-100 p-1.5 shadow-inner dark:border-slate-600/60 dark:from-[#121a33] dark:to-[#070c1b] sm:h-16 sm:w-16">
            <img
              src="/assets/brand/crest-light.png"
              alt="Rangga Bayu Rizky Putra crest logo"
              draggable={false}
              className="block h-full w-full object-contain dark:hidden"
            />
            <img
              src="/assets/brand/crest-dark.png"
              alt="Rangga Bayu Rizky Putra crest logo"
              draggable={false}
              className="hidden h-full w-full object-contain dark:block"
            />
          </div>
        </motion.div>
      </div>

      {/* 12 Interactive Circular Tech Nodes */}
      {CONVERGENCE_NODES.map((node, index) => {
        const isSelected = normalizedSelected === normalizeTechLabel(node.filterKey);
        const isHovered = hoveredId === node.id;
        const isHighlighted = isSelected || isHovered;
        const counts = getTechMatchCounts(node.filterKey);
        const hasMatches = counts.total > 0;
        const posClass = isDesktop ? node.desktopPos : node.mobilePos;

        return (
          <motion.button
            key={node.id}
            type="button"
            aria-pressed={isSelected}
            aria-label={`${node.label}${hasMatches ? ` — ${counts.projects} ${projectsLabel}, ${counts.credentials} ${credentialsLabel}` : ''}`}
            onClick={() => onSelectTech(node.filterKey)}
            onMouseEnter={() => setHoveredId(node.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(node.id)}
            onBlur={() => setHoveredId(null)}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.35,
              delay: 0.03 * index,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`group absolute z-10 -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none cursor-pointer ${posClass}`}
          >
            <span
              className={`relative flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 group-hover:scale-108 group-focus-visible:ring-2 group-focus-visible:ring-blue-500 sm:h-15 sm:w-15 ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/95 shadow-lg shadow-blue-600/25 dark:border-blue-400 dark:bg-[#101c3d] dark:shadow-[0_0_24px_-4px_rgba(96,165,250,0.45)]'
                  : isHovered
                    ? 'border-blue-500/70 bg-white shadow-md shadow-slate-900/10 dark:border-indigo-400/70 dark:bg-[#0f172e] dark:shadow-[0_0_20px_-6px_rgba(99,102,241,0.4)]'
                    : 'border-slate-300/85 bg-white/90 shadow-sm shadow-slate-900/[0.05] dark:border-slate-700/75 dark:bg-[#0b1122]/90 dark:shadow-none'
              }`}
            >
              {node.icon}
            </span>
            <span
              className={`pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 font-mono text-[10px] leading-none whitespace-nowrap transition-colors sm:mt-2 sm:text-xs ${
                isHighlighted
                  ? 'font-medium text-blue-700 dark:text-blue-300'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {node.label}
              {hasMatches && (
                <span className="ml-1 text-[9px] text-slate-400 tabular-nums dark:text-slate-500 sm:text-[10.5px]">
                  ·{counts.total}
                </span>
              )}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

export function TechStackConvergence({
  selectedTech,
  onSelectTech,
  caption,
  projectsLabel,
  credentialsLabel,
}: TechStackConvergenceProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="relative mt-6 sm:mt-8">
      <ConvergenceLayer
        variant="desktop"
        selectedTech={selectedTech}
        hoveredId={hoveredId}
        setHoveredId={setHoveredId}
        onSelectTech={onSelectTech}
        projectsLabel={projectsLabel}
        credentialsLabel={credentialsLabel}
      />
      <ConvergenceLayer
        variant="mobile"
        selectedTech={selectedTech}
        hoveredId={hoveredId}
        setHoveredId={setHoveredId}
        onSelectTech={onSelectTech}
        projectsLabel={projectsLabel}
        credentialsLabel={credentialsLabel}
      />

      {/* Quiet bottom convergence caption framed by hairline dividers */}
      <div className="mt-5 flex items-center justify-center gap-4 sm:mt-6">
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-r from-transparent to-blue-500/60 dark:to-indigo-400/60 sm:w-16"
        />
        <p className="font-mono text-[10.5px] font-medium tracking-[0.22em] text-slate-500 uppercase dark:text-slate-400 sm:text-xs">
          {caption}
        </p>
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-l from-transparent to-indigo-500/60 dark:to-blue-400/60 sm:w-16"
        />
      </div>
    </div>
  );
}
