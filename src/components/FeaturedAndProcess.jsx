import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Compass,
  Layers,
  PackageCheck,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { FEATURED_SYSTEMS, PROCESS_STEPS } from '../data/siteContent';

const STEP_ICONS = [ClipboardList, Compass, ShieldCheck, PackageCheck];

export function FeaturedSystems({ onOpenQuote }) {
  const [selectedId, setSelectedId] = useState(FEATURED_SYSTEMS[0].id);
  const active = FEATURED_SYSTEMS.find((s) => s.id === selectedId) || FEATURED_SYSTEMS[0];

  return (
    <section
      id="featured"
      className="w-full pe-grid-light py-16 sm:py-20 md:py-24 scroll-mt-24"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-[#C90B17]">
              <Layers className="w-4 h-4" />
              Core Infrastructure Assemblies
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-[#013366] mt-2 leading-none">
              Featured <span className="text-[#C90B17]">Systems Deck</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#013366]/75 max-w-md">
            Select an assembly family to inspect its dual studio configurations, load envelope, and structural code baseline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 bg-white shadow-[0_0.5rem_1.75rem_rgba(1,51,102,0.08)]">
          {/* Left selector tabs + copy */}
          <div className="md:col-span-5 flex flex-col">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-1">
              {FEATURED_SYSTEMS.map((sys, idx) => {
                const isCurr = sys.id === active.id;
                return (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => setSelectedId(sys.id)}
                    className={`p-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 ${
 isCurr
 ? 'bg-[#013366] text-white '
 : 'bg-[#F0F4F8] text-[#013366] hover:bg-white'
 }`}
                  >
                    <div>
                      <div
                        className={`font-mono text-[0.5625rem] uppercase tracking-[0.2em] ${
 isCurr ? 'text-[#C90B17] font-bold' : 'text-[#013366]/55'
 }`}
                      >
                        0{idx + 1} · {sys.code.split('·')[0].trim()}
                      </div>
                      <div className="font-display text-sm sm:text-base font-bold uppercase mt-0.5">
                        {sys.tab}
                      </div>
                    </div>
                    <ArrowUpRight className={`w-4 h-4 shrink-0 ${isCurr ? 'text-[#C90B17]' : 'opacity-30'}`} />
                  </button>
                );
              })}
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div>
                <span className="inline-block px-2.5 py-1 bg-[#FCEDEE] text-[#C90B17] font-mono text-[0.625rem] font-bold uppercase tracking-widest">
                  {active.code}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#013366] leading-tight mt-3">
                  {active.title}
                </h3>
                <p className="text-sm text-[#013366]/80 leading-relaxed mt-3">
                  {active.description}
                </p>

                <div className="grid grid-cols-2 mt-6">
                  {active.metrics.map((m, i) => (
                    <div
                      key={m.label}
                      className={`p-3 ${i % 2 === 0 ? ' ' : ''} ${
 i < 2 ? ' ' : ''
 } bg-[#F0F4F8]/60`}
                    >
                      <div className="font-mono text-[0.5625rem] uppercase text-[#013366]/60">{m.label}</div>
                      <div className="font-display text-base font-bold text-[#013366] mt-0.5">{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote({ name: active.title, code: active.code, categoryLabel: active.tab })
                  }
                  className="h-11 px-6 bg-[#C90B17] hover:bg-[#9F0812] text-white font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  Quote This Series
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href="#catalog"
                  className="h-11 px-5 text-[#013366] hover:bg-[#013366] hover:text-white font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center transition-colors"
                >
                  View All Units
                </a>
              </div>
            </div>
          </div>

          {/* Right dual studio render showcase */}
          <div
            key={active.id}
            className="md:col-span-7 bg-white p-5 sm:p-8 flex flex-col justify-between gap-5 spread-enter"
          >
            <div className="flex items-center justify-between font-mono text-[0.625rem] uppercase tracking-widest text-[#013366]/60 pb-3">
              <span>Dual Configuration · Isometric Render Study</span>
              <span className="text-[#C90B17] font-bold">PE-Stamped Ready</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 items-center">
              <div className="pe-brackets bg-white p-4 aspect-square flex items-center justify-center relative">
                <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-[#013366] text-white font-mono text-[0.5625rem] font-bold uppercase">
                  Config A · Primary
                </span>
                <img
                  src={active.primaryImage}
                  alt={`${active.title} primary`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="pe-brackets bg-white p-4 aspect-square flex items-center justify-center relative">
                <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-[#C90B17] text-white font-mono text-[0.5625rem] font-bold uppercase">
                  Config B · Variant
                </span>
                <img
                  src={active.secondaryImage}
                  alt={`${active.title} variant`}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="bg-[#013366] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.6875rem]">
              <span className="uppercase tracking-wider text-white/85">
                Formats: <strong className="text-white">AutoCAD DWG · Signed PDF · Revit BIM · 1600px Render</strong>
              </span>
              <span className="text-[#C90B17] font-bold uppercase">ASTM / AASHTO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProcessWorkflow() {
  const [activeIdx, setActiveIdx] = useState(0);
  const progressPct = (activeIdx / Math.max(1, PROCESS_STEPS.length - 1)) * 100;

  return (
    <section
      id="process"
      className="w-full pe-grid-white py-7 sm:py-8 md:py-9 scroll-mt-16 border-b border-[#013366]/8"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5 pb-3.5 border-b border-[#013366]/10">
          <div>
            <div className="pe-eyebrow-light">
              <Workflow className="w-3.5 h-3.5" />
              From Sketch To Cast-Ready Pour
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#013366] mt-1 leading-none">
              Drawn · Stamped · <span className="text-[#C90B17]">Cast</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 self-start md:self-auto px-2.5 py-1 rounded-[0.25rem] border border-[#013366]/10 bg-[#F4F8FC] font-mono text-[0.625rem] font-bold uppercase tracking-wider text-[#013366]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C90B17]" />
            4-Stage Pipeline · 24 Hrs → Cast-Ready
          </div>
        </div>

        {/* Connected Horizontal Stepper Rail (Desktop >= 768px) */}
        <div className="hidden md:block relative mt-4 mb-2">
          <div className="grid grid-cols-4 gap-3 relative">
            {/* Whisper-thin 1px connecting rail */}
            <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-[12.5%] right-[12.5%] h-[1px] bg-[#DCE5EF]">
              <div
                className="h-full bg-[#C90B17]/80 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {PROCESS_STEPS.map((st, idx) => {
              const isActive = idx === activeIdx;
              const isDone = idx <= activeIdx;
              return (
                <div key={st.num} className="relative flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    aria-label={`Stage ${st.num}: ${st.phase}`}
                    className={`relative z-10 w-6 h-6 rounded-[0.25rem] border font-mono text-[0.625rem] font-bold flex items-center justify-center transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#C90B17] border-[#C90B17] text-white scale-110 shadow-[0_0_0_0.1875rem_#FCEDEE]'
                        : isDone
                          ? 'bg-[#013366] border-[#013366] text-white'
                          : 'bg-white border-[#013366]/20 text-[#013366] hover:border-[#C90B17]/50'
                    }`}
                  >
                    {st.num}
                  </button>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ChevronRight
                      className={`pointer-events-none absolute left-[calc(100%+0.375rem)] -translate-x-1/2 w-3.5 h-3.5 z-10 bg-white ${
                        idx < activeIdx ? 'text-[#C90B17]' : 'text-[#013366]/35'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact 4-Box Pipeline Grid */}
        <div className="mt-3 md:mt-0 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {PROCESS_STEPS.map((st, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            const isActive = idx === activeIdx;
            return (
              <div
                key={st.num}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`group p-3.5 rounded-[0.375rem] border transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                  isActive
                    ? 'bg-white border-[#C90B17]/40 -translate-y-0.5 shadow-[0_0.5rem_1.5rem_rgba(1,51,102,0.09)]'
                    : 'bg-[#FAFCFF] border-[#013366]/10 hover:bg-white hover:border-[#013366]/25 hover:-translate-y-0.5 hover:shadow-[0_0.5rem_1.25rem_rgba(1,51,102,0.06)]'
                }`}
              >
                <div>
                  {/* Micro top bar: icon + mobile step number + turnaround pill */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-7 h-7 rounded-[0.25rem] flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-[#C90B17] text-white'
                            : 'bg-[#013366] text-white group-hover:bg-[#C90B17]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-display text-sm font-bold text-[#013366] leading-none">
                        {st.num}
                      </span>
                    </div>
                    <span className="px-1.5 py-0.5 rounded-[0.1875rem] bg-[#013366] text-white font-mono text-[0.5625rem] font-bold uppercase tracking-wider shrink-0">
                      {st.turnaround}
                    </span>
                  </div>

                  {/* Phase + concise title */}
                  <div className="font-mono text-[0.5625rem] font-bold uppercase tracking-[0.18em] text-[#C90B17] mt-2.5">
                    {st.phase}
                  </div>
                  <h3 className="font-display text-sm sm:text-[0.9375rem] font-bold uppercase text-[#013366] mt-0.5 leading-snug">
                    {st.title}
                  </h3>
                  <p className="text-[0.6875rem] text-[#013366]/75 leading-snug mt-1.5 line-clamp-3">
                    {st.description}
                  </p>
                </div>

                {/* Small deliverable chip */}
                <div className="mt-3 px-2 py-1.5 rounded-[0.25rem] border border-[#013366]/8 bg-[#F4F8FC] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-[#C90B17] shrink-0" />
                  <span className="font-mono text-[0.5625rem] font-bold uppercase text-[#013366] truncate">
                    {st.deliverable}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slim Output Summary Strip */}
        <div className="mt-3 rounded-[0.375rem] bg-[#013366] text-white px-4 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.625rem]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 uppercase tracking-wider text-white/85">
            {['AutoCAD DWG', 'Revit BIM', '50-State PE Seal', 'Pour-Ready Releases'].map((tag, i) => (
              <span key={tag} className="inline-flex items-center gap-2">
                {i > 0 && <span className="text-[#C90B17] font-bold">·</span>}
                <span>{tag}</span>
              </span>
            ))}
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 text-white hover:text-[#FCEDEE] font-bold uppercase tracking-wider shrink-0 transition-colors"
          >
            Start Stage 01 Intake
            <ArrowRight className="w-3 h-3 text-[#C90B17]" />
          </a>
        </div>
      </div>
    </section>
  );
}
