import { useState } from 'react';
import {
  ArrowUpRight,
  Box,
  Check,
  Cog,
  Compass,
  FileCheck2,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { CAPABILITY_TABS, SERVICES_PILLARS } from '../data/siteContent';

const PILLAR_ICONS = [ShieldCheck, Compass, Box, Cog, FileCheck2, Layers];

export default function ServicesSection({ onOpenQuote }) {
  const [activeTab, setActiveTab] = useState(CAPABILITY_TABS[0].id);
  const currentTab = CAPABILITY_TABS.find((t) => t.id === activeTab) || CAPABILITY_TABS[0];

  return (
    <section
      id="services"
      className="w-full pe-grid-dark text-white py-16 sm:py-20 md:py-24 border-b border-white/15 scroll-mt-24"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/20">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-[#C90B17]">
              <Cog className="w-4 h-4" />
              One-Desk Engineering &amp; Drafting
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white mt-2 leading-none">
              Services &amp; <span className="bg-[#C90B17] px-2 inline-block">Capabilities</span>
            </h2>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl mt-3 leading-relaxed">
              Structural engineering, shop drawing detailing, 3D BIM modelling, and automated plant-floor exports — unified under a single accountable desk for precasters across North America.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuote(null)}
            className="shrink-0 h-11 px-6 bg-[#C90B17] hover:bg-white text-white hover:text-[#013366] font-mono text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors cursor-pointer self-start md:self-auto"
          >
            Book Engineering Review
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 6 Pillars Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/20">
          {SERVICES_PILLARS.map((svc, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={svc.code}
                className="group relative p-6 sm:p-7 bg-[#002247]/80 hover:bg-[#001833] border-b border-r border-white/15 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 bg-[#C90B17] text-white flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] text-white/65">
                        {svc.code}
                      </span>
                    </div>
                    <span className="font-display text-3xl font-bold text-white/15 group-hover:text-[#C90B17] transition-colors leading-none">
                      {svc.num}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold uppercase text-white mt-5 tracking-wide">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed mt-2.5">
                    {svc.summary}
                  </p>
                </div>

                <ul className="mt-5 pt-4 border-t border-white/10 space-y-2">
                  {svc.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 font-mono text-[0.6875rem] text-white/85">
                      <Check className="w-3.5 h-3.5 text-[#C90B17] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Operating Stack Directory Tabs */}
        <div className="mt-12 border border-white/25 bg-[#001833]">
          <div className="flex flex-wrap border-b border-white/20">
            {CAPABILITY_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-[10rem] px-5 py-3.5 font-mono text-[0.6875rem] font-bold uppercase tracking-wider border-r border-white/15 last:border-r-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C90B17] text-white'
                      : 'bg-[#002247] text-white/70 hover:text-white hover:bg-[#013366]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {currentTab.items.map((item, idx) => (
              <div
                key={item}
                className="flex items-center gap-3 px-3.5 py-3 bg-[#013366]/65 border border-white/15 hover:border-[#C90B17] transition-colors"
              >
                <span className="font-mono text-[0.625rem] font-bold text-[#C90B17]">
                  0{idx + 1}
                </span>
                <span className="text-xs sm:text-[0.8125rem] font-semibold text-white">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
