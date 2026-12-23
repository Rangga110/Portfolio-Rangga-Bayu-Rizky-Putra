import { useState } from 'react';
import { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

function CpmDiagram() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#080d1d] bg-editorial-grid p-3.5 sm:p-6">
      <svg
        viewBox="0 0 480 220"
        className="h-full w-full max-w-[440px]"
        role="img"
        aria-label="Critical Path Method dependency network diagram"
      >
        <defs>
          <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
          </marker>
          <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399" />
          </marker>
        </defs>
        {/* Non-critical branch */}
        <path d="M 76 110 C 120 110, 130 165, 174 165" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow-muted)" />
        <path d="M 246 165 L 304 165" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow-muted)" />
        <path d="M 358 165 C 388 165, 392 126, 408 118" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow-muted)" />

        {/* Critical path */}
        <path d="M 76 110 C 120 110, 130 58, 174 58" fill="none" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrow-accent)" />
        <path d="M 246 58 L 298 58" fill="none" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrow-accent)" />
        <path d="M 366 58 C 390 58, 394 94, 408 102" fill="none" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrow-accent)" />

        {/* Nodes */}
        <g>
          <rect x="18" y="88" width="58" height="44" rx="6" fill="#131e36" stroke="#34d399" strokeWidth="1.5" />
          <text x="47" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="JetBrains Mono, monospace">A</text>
          <text x="47" y="122" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono, monospace">Req · 4d</text>
        </g>
        <g>
          <rect x="176" y="36" width="70" height="44" rx="6" fill="#131e36" stroke="#34d399" strokeWidth="1.5" />
          <text x="211" y="56" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="JetBrains Mono, monospace">B</text>
          <text x="211" y="70" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="JetBrains Mono, monospace">Schema · 7d</text>
        </g>
        <g>
          <rect x="300" y="36" width="66" height="44" rx="6" fill="#131e36" stroke="#34d399" strokeWidth="1.5" />
          <text x="333" y="56" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="JetBrains Mono, monospace">C</text>
          <text x="333" y="70" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="JetBrains Mono, monospace">Build · 9d</text>
        </g>
        <g>
          <rect x="176" y="143" width="70" height="44" rx="6" fill="#111a2e" stroke="#334155" strokeWidth="1.25" />
          <text x="211" y="163" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono, monospace">D</text>
          <text x="211" y="177" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono, monospace">Docs · 3d</text>
        </g>
        <g>
          <rect x="306" y="143" width="52" height="44" rx="6" fill="#111a2e" stroke="#334155" strokeWidth="1.25" />
          <text x="332" y="163" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono, monospace">E</text>
          <text x="332" y="177" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono, monospace">QA · 4d</text>
        </g>
        <g>
          <rect x="410" y="88" width="54" height="44" rx="6" fill="#131e36" stroke="#34d399" strokeWidth="1.5" />
          <text x="437" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="JetBrains Mono, monospace">F</text>
          <text x="437" y="122" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="JetBrains Mono, monospace">Go-Live</text>
        </g>

        <text x="24" y="206" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono, monospace">Illustrative dependency flow · Zero-slack path highlighted</text>
      </svg>
    </div>
  );
}

function DunhillDiagram() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#080d1d] bg-editorial-grid p-3.5 sm:p-6">
      <div className="w-full max-w-[380px]">
        <div className="mb-2.5 flex items-center justify-between text-[10px] font-mono text-slate-400 sm:mb-3 sm:text-[11px]">
          <span>IS / IT Evolution Matrix</span>
          <span className="text-cyan-400">Case Study</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {[
            { stage: '01', title: 'Manual Ops', active: false },
            { stage: '02', title: 'Data Silos', active: false },
            { stage: '03', title: 'Core IS Map', active: true },
            { stage: '04', title: 'Bottlenecks', active: false },
            { stage: '05', title: 'Process Gap', active: true },
            { stage: '06', title: 'Roadmap', active: true },
          ].map((cell) => (
            <div
              key={cell.stage}
              className={`rounded-md border p-2 sm:p-3 ${
                cell.active
                  ? 'border-cyan-400/40 bg-cyan-500/10'
                  : 'border-slate-800 bg-slate-900/60'
              }`}
            >
              <div className="font-mono text-[9px] text-slate-500 tabular-nums sm:text-[10px]">{cell.stage}</div>
              <div className="mt-0.5 text-[10.5px] font-medium leading-tight text-slate-200 sm:mt-1 sm:text-xs">{cell.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HikingDiagram() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#080d1d] bg-editorial-grid p-3.5 sm:p-6">
      <div className="flex items-center gap-2.5 sm:gap-4">
        {[
          { step: '01', label: 'Route', h: 'h-20 sm:h-24', accent: false },
          { step: '02', label: 'Quota', h: 'h-24 sm:h-28', accent: true },
          { step: '03', label: 'Permit', h: 'h-20 sm:h-24', accent: false },
        ].map((frame) => (
          <div
            key={frame.step}
            className={`flex w-20 flex-col justify-between rounded-lg border p-2 sm:w-24 sm:p-2.5 ${frame.h} ${
              frame.accent
                ? 'border-emerald-400/50 bg-[#131e36]'
                : 'border-slate-800 bg-slate-900/70'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-slate-500">{frame.step}</span>
              <span className={`h-1 w-5 rounded-full sm:w-6 ${frame.accent ? 'bg-emerald-400/70' : 'bg-slate-700'}`} />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded bg-slate-700/80" />
              <div className="h-1.5 w-2/3 rounded bg-slate-800" />
            </div>
            <span className="text-[10.5px] font-medium text-slate-200 sm:text-[11px]">{frame.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PosDiagram() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#080d1d] bg-editorial-grid p-3.5 sm:p-6">
      <div className="w-full max-w-[360px] rounded-lg border border-slate-800 bg-[#111a2e]/90 p-3 sm:p-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[10px] font-mono text-slate-400 sm:pb-2.5 sm:text-[11px]">
          <span>Mobile POS Flow</span>
          <span className="text-emerald-400">Heuristic Audit</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 sm:mt-3 sm:gap-2">
          {['Item Grid', 'Cart Check', 'Pay Confirm'].map((label, idx) => (
            <div
              key={label}
              className={`rounded border p-2 sm:p-2.5 ${
                idx === 2
                  ? 'border-emerald-400/40 bg-emerald-500/10'
                  : 'border-slate-800 bg-[#080d1d]'
              }`}
            >
              <div className="font-mono text-[9px] text-slate-500">0{idx + 1}</div>
              <div className="mt-1 text-[10px] font-medium leading-tight text-slate-200 sm:text-[11px]">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PythonStackDiagram() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#080d1d] bg-editorial-grid p-3.5 sm:p-6">
      <div className="w-full max-w-[390px] space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>Linked-List Stack Transitions</span>
          <span className="text-cyan-400">Python</span>
        </div>
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          {['Node A', 'Node B', 'Head'].map((node, i) => (
            <div key={node} className="flex flex-1 items-center gap-1 sm:gap-2">
              <div
                className={`flex-1 rounded-md border px-1.5 py-2 text-center font-mono text-[10px] sm:px-2.5 sm:text-[11px] ${
                  i === 2
                    ? 'border-emerald-400/50 bg-emerald-500/10 text-emerald-200'
                    : 'border-slate-700/80 bg-slate-900/70 text-slate-300'
                }`}
              >
                {node}
              </div>
              {i < 2 && <span className="font-mono text-[10px] text-slate-600 sm:text-xs">⇄</span>}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-slate-800/80 pt-2.5 font-mono text-[10px] text-slate-400 sm:pt-3 sm:text-[11px]">
          <span>Undo Stack</span>
          <span className="text-slate-600">·</span>
          <span>Redo Stack</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#0e1729] ${className}`}>
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/70 via-[#050814]/10 to-transparent"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0e1729] ${className}`}>
      {project.visualType === 'cpm' && <CpmDiagram />}
      {project.visualType === 'dunhill' && <DunhillDiagram />}
      {project.visualType === 'hiking' && <HikingDiagram />}
      {project.visualType === 'pos' && <PosDiagram />}
      {project.visualType === 'python' && <PythonStackDiagram />}
      {!project.visualType && (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#111a2e] to-[#0b1120] p-6 text-center">
          <span className="font-mono text-xs text-emerald-400">{project.category}</span>
          <span className="mt-2 font-display text-lg font-semibold text-slate-200">
            {project.title}
          </span>
        </div>
      )}
    </div>
  );
}
