import { useState } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { CAPABILITY_TABS, SERVICES_PILLARS } from '../data/siteContent';

function PillarIcon({ code }) {
  switch (code) {
    case 'ENG-PE50':
      return (
        <svg viewBox="0 0 24 24" className="w-[1.35rem] h-[1.35rem] shrink-0" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3L4.5 6.2v5.4c0 4.8 3.2 8.2 7.5 9.4 4.3-1.2 7.5-4.6 7.5-9.4V6.2L12 3z" stroke="#013366" />
          <path d="M8.8 12.1l2.2 2.2 4.3-4.3" stroke="#C90B17" />
        </svg>
      );
    case 'CAD-SHP':
      return (
        <svg viewBox="0 0 24 24" className="w-[1.35rem] h-[1.35rem] shrink-0" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 19.5V4.5l15 15h-15z" stroke="#013366" />
          <path d="M8.2 15.8v-4.2l4.2 4.2H8.2z" stroke="#C90B17" />
        </svg>
      );
    case 'BIM-400':
      return (
        <svg viewBox="0 0 24 24" className="w-[1.35rem] h-[1.35rem] shrink-0" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l8 4.4v9.2L12 21l-8-4.4V7.4L12 3z" stroke="#013366" />
          <path d="M4 7.4L12 12l8-4.6M12 12v9" stroke="#013366" />
          <path d="M10.4 7.4l1.2 1.2 2.4-2.2" stroke="#C90B17" />
        </svg>
      );
    case 'CAM-MES':
      return (
        <svg viewBox="0 0 24 24" className="w-[1.35rem] h-[1.35rem] shrink-0" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8 12 3.5z" stroke="#013366" />
          <path d="M3.5 12l8.5 4.5 8.5-4.5" stroke="#013366" />
          <path d="M3.5 16l8.5 4.5 8.5-4.5" stroke="#C90B17" />
        </svg>
      );
    case 'SPC-DOT':
      return (
        <svg viewBox="0 0 24 24" className="w-[1.35rem] h-[1.35rem] shrink-0" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 5.5h5.5a2.5 2.5 0 012.5 2.5v11.5a2 2 0 00-2-2H4v-12zM20 5.5h-5.5A2.5 2.5 0 0012 8v11.5a2 2 0 012-2h6v-12z" stroke="#013366" />
          <path d="M6.8 9.2h2.4M6.8 12.2h2.4" stroke="#013366" />
          <path d="M14.3 11.4l1.3 1.3 2.3-2.5" stroke="#C90B17" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-[1.35rem] h-[1.35rem] shrink-0" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="12" rx="1.5" stroke="#013366" />
          <path d="M8.5 20h7M12 16.5V20" stroke="#013366" />
          <path d="M10.5 8.2l4.2 2.3-4.2 2.3V8.2z" stroke="#C90B17" />
        </svg>
      );
  }
}

export default function ServicesSection({ onOpenQuote }) {
  const [activeTab, setActiveTab] = useState(CAPABILITY_TABS[0].id);
  const currentTab = CAPABILITY_TABS.find((t) => t.id === activeTab) || CAPABILITY_TABS[0];

  return (
    <section
      id="services"
      aria-label="Services and Capabilities"
      className="w-full font-sans bg-[#F4F7FB] text-[#013366] py-8 sm:py-9 border-y border-[#013366]/8 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
          <div>
            <h2 className="font-sans text-[2rem] sm:text-[2.35rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#013366]">
              Services &amp; <span className="text-[#C90B17]">Capabilities</span>
            </h2>
            <p className="mt-2.5 font-sans text-[0.9rem] font-normal text-[#4E6178] leading-snug">
              Structural engineering, drafting and production support for North American precasters.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote(null)}
            className="shrink-0 h-10 px-5 rounded-[0.2rem] bg-[#C90B17] hover:bg-[#9F0812] text-white font-sans text-[0.8125rem] font-medium inline-flex items-center gap-2.5 transition-colors cursor-pointer self-start md:mt-2"
          >
            Book an engineering review
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 6 Frameless Service Pillars — 3×2 hairline grid */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border-b border-[#013366]/10">
          {SERVICES_PILLARS.map((svc, idx) => (
            <button
              key={svc.code}
              type="button"
              onClick={() => onOpenQuote(null)}
              className={`group text-left py-8 border-t border-[#013366]/10 flex flex-col justify-start transition-colors cursor-pointer ${
                idx % 2 === 1 ? 'sm:pr-0' : 'sm:pr-8'
              } ${idx % 3 === 2 ? 'md:pr-0' : 'md:pr-10'}`}
            >
              <div className="w-full flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <PillarIcon code={svc.code} />
                  <span className="font-sans text-[0.6875rem] font-medium tracking-[0.06em] uppercase text-[#6B7E93] tabular-nums">
                    {svc.code}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#013366]/70 group-hover:text-[#C90B17] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </div>

              <h3 className="mt-5 font-sans text-[1.125rem] font-bold tracking-[-0.02em] leading-snug text-[#013366] group-hover:text-[#C90B17] transition-colors">
                {svc.title}
              </h3>

              <p className="mt-2 font-sans text-[0.84rem] font-normal text-[#4E6178] leading-[1.55] max-w-[23rem]">
                {svc.summary}
              </p>
            </button>
          ))}
        </div>

        {/* Clean Operating Stack Tabs */}
        <div className="mt-9 flex items-center gap-x-8 sm:gap-x-10 overflow-x-auto border-b border-[#013366]/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CAPABILITY_TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3.5 font-sans text-[0.875rem] whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'text-[#C90B17] font-semibold'
                    : 'text-[#4E6178] hover:text-[#013366] font-normal'
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[1px] h-[0.125rem] bg-[#C90B17]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Frameless 4×2 Capability List */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-4">
          {currentTab.items.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onOpenQuote(null)}
              className="group text-left inline-flex items-center gap-2 font-sans text-[0.875rem] font-normal text-[#013366] hover:text-[#C90B17] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5 text-[#C90B17] shrink-0 transition-transform group-hover:translate-x-0.5" />
              <span>{item}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
