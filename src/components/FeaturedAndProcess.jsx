import { useState } from 'react';
import { ArrowUpRight, Layers, Workflow } from 'lucide-react';
import { FEATURED_SYSTEMS, PROCESS_STEPS } from '../data/siteContent';

export function FeaturedSystems({ onOpenQuote }) {
  const [selectedId, setSelectedId] = useState(FEATURED_SYSTEMS[0].id);
  const active = FEATURED_SYSTEMS.find((s) => s.id === selectedId) || FEATURED_SYSTEMS[0];

  return (
    <section
      id="featured"
      className="w-full pe-grid-light py-16 sm:py-20 md:py-24 border-b border-[#013366]/15 scroll-mt-24"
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

        <div className="grid grid-cols-1 md:grid-cols-12 border-2 border-[#013366] bg-white shadow-[0.75rem_0.75rem_0_rgba(1,51,102,0.12)]">
          {/* Left selector tabs + copy */}
          <div className="md:col-span-5 flex flex-col border-b md:border-b-0 md:border-r-2 border-[#013366]">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-1 divide-y divide-x sm:divide-x-0 divide-[#013366]/15 border-b border-[#013366]">
              {FEATURED_SYSTEMS.map((sys, idx) => {
                const isCurr = sys.id === active.id;
                return (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => setSelectedId(sys.id)}
                    className={`p-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isCurr
                        ? 'bg-[#013366] text-white border-l-4 border-l-[#C90B17]'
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
                <span className="inline-block px-2.5 py-1 bg-[#FCEDEE] text-[#C90B17] border border-[#C90B17]/30 font-mono text-[0.625rem] font-bold uppercase tracking-widest">
                  {active.code}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#013366] leading-tight mt-3">
                  {active.title}
                </h3>
                <p className="text-sm text-[#013366]/80 leading-relaxed mt-3">
                  {active.description}
                </p>

                <div className="grid grid-cols-2 border border-[#013366]/20 mt-6">
                  {active.metrics.map((m, i) => (
                    <div
                      key={m.label}
                      className={`p-3 ${i % 2 === 0 ? 'border-r border-[#013366]/15' : ''} ${
                        i < 2 ? 'border-b border-[#013366]/15' : ''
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
                  className="h-11 px-5 border border-[#013366] text-[#013366] hover:bg-[#013366] hover:text-white font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center transition-colors"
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
            <div className="flex items-center justify-between font-mono text-[0.625rem] uppercase tracking-widest text-[#013366]/60 border-b border-[#013366]/15 pb-3">
              <span>Dual Configuration · Isometric Render Study</span>
              <span className="text-[#C90B17] font-bold">PE-Stamped Ready</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 items-center">
              <div className="pe-brackets border border-[#013366]/15 bg-white p-4 aspect-square flex items-center justify-center relative">
                <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-[#013366] text-white font-mono text-[0.5625rem] font-bold uppercase">
                  Config A · Primary
                </span>
                <img
                  src={active.primaryImage}
                  alt={`${active.title} primary`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="pe-brackets border border-[#013366]/15 bg-white p-4 aspect-square flex items-center justify-center relative">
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
  return (
    <section
      id="process"
      className="w-full bg-white py-8 sm:py-10 md:py-12 border-b border-[#013366]/15 scroll-mt-24"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b-2 border-[#013366]">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-[#C90B17]">
              <Workflow className="w-4 h-4" />
              From Sketch To Cast-Ready Pour
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-[#013366] mt-1.5 leading-none">
              Drawn · Stamped · <span className="text-[#C90B17]">Cast</span>
            </h2>
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-[#013366]/70">
            4-Stage Standardized Execution Pipeline
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 border border-[#013366]/20 divide-y md:divide-y-0 md:divide-x divide-[#013366]/20">
          {PROCESS_STEPS.map((st, idx) => (
            <div
              key={st.num}
              className="group p-5 sm:p-6 bg-white hover:bg-[#F0F4F8] transition-colors flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`font-display text-5xl font-bold leading-none ${
                      idx % 2 === 1 ? 'text-[#C90B17]' : 'text-[#013366]'
                    }`}
                  >
                    {st.num}
                  </span>
                  <span className="px-2 py-1 bg-[#013366] text-white font-mono text-[0.625rem] font-bold uppercase tracking-wider">
                    {st.turnaround}
                  </span>
                </div>

                <div className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] text-[#C90B17] mt-5">
                  {st.phase}
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-[#013366] mt-1.5 leading-snug">
                  {st.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#013366]/75 leading-relaxed mt-2.5">
                  {st.description}
                </p>
              </div>

              <div className="mt-4 pt-2.5 border-t border-[#013366]/15 font-mono text-[0.625rem] uppercase">
                <span className="text-[#013366]/55 block">Deliverable</span>
                <span className="font-bold text-[#013366] mt-0.5 block">{st.deliverable}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
