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
      className="w-full pe-grid-dark text-white py-6 sm:py-8 md:py-9 border-b border-white/15 scroll-mt-24"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-white/20">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-[#C90B17]">
              <Cog className="w-4 h-4" />
              One-Desk Engineering &amp; Drafting
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-white mt-1 leading-none">
              Services &amp; <span className="bg-[#C90B17] px-2 inline-block">Capabilities</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/80 max-w-2xl mt-1.5 leading-snug">
              Structural engineering, shop drawing detailing, 3D BIM modelling, and automated plant-floor exports — unified under a single accountable desk for precasters across North America.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuote(null)}
            className="shrink-0 h-10 px-5 bg-[#C90B17] hover:bg-white text-white hover:text-[#013366] font-mono text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors cursor-pointer self-start md:self-auto"
          >
            Book Engineering Review
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 6 Pillars Grid */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/20">
          {SERVICES_PILLARS.map((svc, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={svc.code}
                className="group relative p-4 sm:p-5 bg-[#002247]/80 hover:bg-[#001833] border-b border-r border-white/15 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 bg-[#C90B17] text-white flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] text-white/65">
                        {svc.code}
                      </span>
                    </div>
                    <span className="font-display text-2xl font-bold text-white/15 group-hover:text-[#C90B17] transition-colors leading-none">
                      {svc.num}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold uppercase text-white mt-3 tracking-wide leading-snug">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-white/75 leading-snug mt-1.5 line-clamp-2">
                    {svc.summary}
                  </p>
                </div>

                <ul className="mt-3 pt-2.5 border-t border-white/10 space-y-1">
                  {svc.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 font-mono text-[0.625rem] text-white/85">
                      <Check className="w-3 h-3 text-[#C90B17] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Operating Stack Directory Tabs */}
        <div className="mt-5 border border-white/25 bg-[#001833]">
          <div className="flex flex-wrap border-b border-white/20">
            {CAPABILITY_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-[10rem] px-4 py-2.5 font-mono text-[0.6875rem] font-bold uppercase tracking-wider border-r border-white/15 last:border-r-0 transition-colors cursor-pointer ${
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

          <div className="p-3.5 sm:p-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {currentTab.items.map((item, idx) => (
              <div
                key={item}
                className="flex items-center gap-2.5 px-3 py-2 bg-[#013366]/65 border border-white/15 hover:border-[#C90B17] transition-colors"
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
