import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  Layers,
  PencilRuler,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { FEATURED_SYSTEMS } from '../data/siteContent';

const CLEAN_PROCESS_STEPS = [
  {
    num: '01',
    time: '24–48 HOURS',
    title: 'Site & scope review',
    desc: 'We review your plans, site data, pipe elevations and DOT requirements.',
    deliverable: 'Quote and compliance matrix',
    Icon: ClipboardCheck,
    highlight: false,
  },
  {
    num: '02',
    time: '3–5 DAYS',
    title: 'Shop drawings & BIM',
    desc: 'We model the unit, mark lifting points and prepare rebar schedules.',
    deliverable: 'Shop drawings and 3D views',
    Icon: PencilRuler,
    highlight: false,
  },
  {
    num: '03',
    time: 'ALL 50 STATES',
    title: 'PE review & seal',
    desc: 'An engineer checks traffic loads, soil pressure, uplift and lifting stresses.',
    deliverable: 'Signed calculations and PE seal',
    Icon: ShieldCheck,
    highlight: true,
  },
  {
    num: '04',
    time: 'READY TO CAST',
    title: 'Production support',
    desc: 'Your plant receives numbered sheets. We handle questions and revisions.',
    deliverable: 'Final drawings and 3D files',
    Icon: Truck,
    highlight: false,
  },
];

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
            <div className="inline-flex items-center gap-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-[#006EF1]">
              <Layers className="w-4 h-4" />
              Core Infrastructure Assemblies
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-[#00317e] mt-2 leading-none">
              Featured <span className="text-[#006EF1]">Systems Deck</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#00317e]/75 max-w-md">
            Select an assembly family to inspect its dual studio configurations, load envelope, and structural code baseline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 bg-white shadow-[0_0.5rem_1.75rem_rgba(0,49,126,0.08)]">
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
 ? 'bg-[#00317e] text-white '
 : 'bg-[#F0F4F8] text-[#00317e] hover:bg-white'
 }`}
                  >
                    <div>
                      <div
                        className={`font-mono text-[0.5625rem] uppercase tracking-[0.2em] ${
 isCurr ? 'text-[#006EF1] font-bold' : 'text-[#00317e]/55'
 }`}
                      >
                        0{idx + 1} · {sys.code.split('·')[0].trim()}
                      </div>
                      <div className="font-display text-sm sm:text-base font-bold uppercase mt-0.5">
                        {sys.tab}
                      </div>
                    </div>
                    <ArrowUpRight className={`w-4 h-4 shrink-0 ${isCurr ? 'text-[#006EF1]' : 'opacity-30'}`} />
                  </button>
                );
              })}
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div>
                <span className="inline-block px-2.5 py-1 bg-[#EBF3FF] text-[#006EF1] font-mono text-[0.625rem] font-bold uppercase tracking-widest">
                  {active.code}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#00317e] leading-tight mt-3">
                  {active.title}
                </h3>
                <p className="text-sm text-[#00317e]/80 leading-relaxed mt-3">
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
                      <div className="font-mono text-[0.5625rem] uppercase text-[#00317e]/60">{m.label}</div>
                      <div className="font-display text-base font-bold text-[#00317e] mt-0.5">{m.value}</div>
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
                  className="h-11 px-6 bg-[#006EF1] hover:bg-[#0054BC] text-white font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  Quote This Series
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href="#catalog"
                  className="h-11 px-5 text-[#00317e] hover:bg-[#00317e] hover:text-white font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center transition-colors"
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
            <div className="flex items-center justify-between font-mono text-[0.625rem] uppercase tracking-widest text-[#00317e]/60 pb-3">
              <span>Dual Configuration · Isometric Render Study</span>
              <span className="text-[#006EF1] font-bold">PE-Stamped Ready</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 items-center">
              <div className="pe-brackets bg-white p-4 aspect-square flex items-center justify-center relative">
                <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-[#00317e] text-white font-mono text-[0.5625rem] font-bold uppercase">
                  Config A · Primary
                </span>
                <img
                  src={active.primaryImage}
                  alt={`${active.title} primary`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="pe-brackets bg-white p-4 aspect-square flex items-center justify-center relative">
                <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-[#006EF1] text-white font-mono text-[0.5625rem] font-bold uppercase">
                  Config B · Variant
                </span>
                <img
                  src={active.secondaryImage}
                  alt={`${active.title} variant`}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="bg-[#00317e] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.6875rem]">
              <span className="uppercase tracking-wider text-white/85">
                Formats: <strong className="text-white">AutoCAD DWG · Signed PDF · Revit BIM · 1600px Render</strong>
              </span>
              <span className="text-[#006EF1] font-bold uppercase">ASTM / AASHTO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProcessWorkflow({ onOpenQuote }) {
  return (
    <section
      id="process"
      aria-label="Drawn, Stamped, Cast — 4-Step Engineering Process"
      className="w-full font-sans bg-white py-5 sm:py-6 border-b border-[#00317e]/10 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-sans text-[2rem] sm:text-[2.35rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#00317e]">
              Drawn · Stamped · <span className="text-[#006EF1]">Cast</span>
            </h2>
            <p className="mt-2 font-sans text-[0.9rem] font-normal text-[#4E6178]">
              From your first sketch to the final production drawings.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote?.(null)}
            className="w-fit inline-flex items-center gap-2.5 h-10 px-5 rounded-[0.25rem] bg-[#006EF1] hover:bg-[#0054BC] text-white font-sans text-sm font-medium transition-colors cursor-pointer"
          >
            Start a project
            <ArrowRight className="w-4 h-4 stroke-[1.75]" />
          </button>
        </div>

        {/* Clean 4-Column Frameless Process Row */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-7">
          {CLEAN_PROCESS_STEPS.map(({ num, time, title, desc, deliverable, Icon, highlight }, idx) => (
            <div key={num} className="flex flex-col justify-between">
              <div>
                {/* Icon + Step # + Turnaround + Connecting Arrow */}
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-6 h-6 shrink-0 stroke-[1.6] ${
                      highlight ? 'text-[#00317e]' : 'text-[#00317e]'
                    }`}
                  />
                  <span
                    className={`font-sans text-xs tabular-nums ${
                      highlight ? 'text-[#006EF1] font-semibold' : 'text-[#6B7E93] font-medium'
                    }`}
                  >
                    {num}
                  </span>
                  <span
                    className={`font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.08em] whitespace-nowrap ${
                      highlight ? 'text-[#006EF1]' : 'text-[#00317e]'
                    }`}
                  >
                    {time}
                  </span>
                  {idx < CLEAN_PROCESS_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden md:flex items-center flex-1 min-w-[1.5rem] ml-1"
                    >
                      <span className="h-[1px] flex-1 bg-[#00317e]/18" />
                      <ArrowRight className="w-3 h-3 -ml-1 text-[#00317e]/25 shrink-0" />
                    </span>
                  )}
                </div>

                {/* Title & Copy */}
                <h3
                  className={`mt-5 font-sans text-[1.125rem] font-bold tracking-[-0.02em] leading-snug ${
                    highlight ? 'text-[#006EF1]' : 'text-[#00317e]'
                  }`}
                >
                  {title}
                </h3>
                <p className="mt-2 font-sans text-[0.8125rem] font-normal text-[#4E6178] leading-[1.58]">
                  {desc}
                </p>
              </div>

              {/* Minimal Hairline Deliverable Footer */}
              <div className="mt-6 pt-3.5 border-t border-[#00317e]/10 flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#006EF1] shrink-0 stroke-[2.2]" />
                <span className="font-sans text-[0.8125rem] font-semibold text-[#00317e]">
                  {deliverable}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
