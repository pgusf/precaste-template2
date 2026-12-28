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
      className="w-full pe-grid-dark text-white py-7 sm:py-8 md:py-9 scroll-mt-16 border-b border-white/10"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3.5 border-b border-white/10">
          <div>
            <div className="pe-eyebrow-dark">
              <Cog className="w-3.5 h-3.5" />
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
            className="shrink-0 h-9 px-4 rounded-[0.25rem] bg-[#C90B17] hover:bg-white text-white hover:text-[#013366] font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 transition-colors cursor-pointer self-start md:self-auto"
          >
            Book Engineering Review
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 6 Pillars Grid — compact separated cards */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {SERVICES_PILLARS.map((svc, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={svc.code}
                className="group relative p-3.5 bg-white/[0.045] hover:bg-white/[0.08] border border-white/10 hover:border-[#C90B17]/45 rounded-[0.375rem] transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/8">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-[0.25rem] bg-[#C90B17] text-white flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-mono text-[0.5625rem] font-bold uppercase tracking-[0.18em] text-white/65">
                        {svc.code}
                      </span>
                    </div>
                    <span className="font-display text-lg font-bold text-white/25 group-hover:text-[#C90B17] transition-colors leading-none">
                      {svc.num}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold uppercase text-white mt-2 tracking-wide leading-snug">
                    {svc.title}
                  </h3>
                  <p className="text-[0.6875rem] text-white/75 leading-snug mt-1 line-clamp-2">
                    {svc.summary}
                  </p>
                </div>

                <ul className="mt-2.5 pt-2 border-t border-white/8 space-y-0.5">
                  {svc.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-1.5 font-mono text-[0.5625rem] text-white/85">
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
        <div className="mt-4 rounded-[0.375rem] border border-white/12 bg-[#001833]/75 overflow-hidden">
          <div className="flex flex-wrap border-b border-white/10 md:divide-x md:divide-white/10">
            {CAPABILITY_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-[8rem] px-3 py-2 font-mono text-[0.625rem] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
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

          <div className="p-2.5 sm:p-3 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {currentTab.items.map((item, idx) => (
              <div
                key={item}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-[0.25rem] border border-white/8 bg-[#013366]/60 hover:border-white/25 transition-colors"
              >
                <span className="font-mono text-[0.5625rem] font-bold text-[#C90B17]">
                  0{idx + 1}
                </span>
                <span className="text-[0.6875rem] font-semibold text-white truncate">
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
