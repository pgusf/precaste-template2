import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  FileCheck2,
  Monitor,
  Pause,
  PenTool,
  Play,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

const HIGHLIGHTS = [
  {
    id: 'submittals',
    eyebrow: 'Streamlined Documentation',
    badge: 'PE Stamped',
    title: 'Powerful Submittals',
    desc: 'Upgrade from basic drafting to complete calculation packages, structural load logic, and PE-stamped sheets engineered for rapid agency approval.',
    icon: FileCheck2,
    href: '#engineering-drawings',
  },
  {
    id: 'illustrations',
    eyebrow: 'Multi-Dimensional Clarity',
    badge: 'Shop Drawings',
    title: 'Precision Illustrations',
    desc: 'Eliminate site-level confusion with specified-tolerance shop drawings, vertical and horizontal catalogs, and mold component detailing.',
    icon: PenTool,
    href: '#calendar-flipbook',
  },
  {
    id: 'standards',
    eyebrow: 'Always Code-Compliant',
    badge: 'ASTM & AASHTO',
    title: 'Dynamic Standards',
    desc: 'Drafting protocols stay synchronized with ASTM, AASHTO HL-93 / HS-20, ACI 318, and state-specific DOT master specifications.',
    icon: BookOpenCheck,
    href: '#specs',
  },
];

const MINI_PRODUCTS = [
  { code: 'MH-EC48', name: 'Manhole Stack', img: '/images/products/multi-riser-manhole-stack.jpg' },
  { code: 'CB-TG26', name: 'Curb Inlet', img: '/images/products/combo-curb-gutter-inlet.jpg' },
  { code: 'ST-2000', name: 'Septic Tank', img: '/images/products/septic-tank-triple-riser.jpg' },
  { code: 'UV-SV2T', name: 'Storm Vault', img: '/images/products/stacked-storm-vault.jpg' },
];

const MINI_CATEGORIES = [
  { name: 'Manholes', img: '/images/categories/sanitary-ring.webp' },
  { name: 'Basins', img: '/images/categories/catch-basin.webp' },
  { name: 'Septic', img: '/images/categories/septic-tank.webp' },
  { name: 'Vaults', img: '/images/categories/distribution-box.webp' },
  { name: 'Rings', img: '/images/categories/solid-ring.webp' },
  { name: 'Domes', img: '/images/categories/high-dome.webp' },
];

function DesktopSiteReel() {
  return (
    <div className="w-full bg-white text-[#013366] select-none">
      {/* Mini Header */}
      <div className="bg-[#013366] text-white px-4 py-1.5 flex items-center justify-between text-[0.45rem] font-mono uppercase tracking-wider">
        <span>precastengineers.org</span>
        <span>US · CA · 50-State PE</span>
      </div>
      <div className="bg-white border-b border-[#013366]/10 px-4 py-2 flex items-center justify-between">
        <img src="/images/logo.png" alt="Precast Engineers" className="h-4 w-auto object-contain" />
        <div className="flex items-center gap-2 font-display text-[0.45rem] font-bold uppercase text-[#013366]">
          <span>Catalog</span>
          <span>Drawings</span>
          <span>Flipbook</span>
          <span className="px-2 py-0.5 rounded-[0.125rem] bg-[#C90B17] text-white">Quote</span>
        </div>
      </div>

      {/* Mini Hero with Real Looping 3D Video */}
      <div className="bg-[#013366] text-white px-4 py-3.5 grid grid-cols-12 gap-3 items-center">
        <div className="col-span-5 space-y-1.5">
          <span className="inline-block px-1.5 py-0.5 bg-white/10 font-mono text-[0.38rem] uppercase tracking-widest rounded-[0.125rem]">
            50-State PE Desk
          </span>
          <div className="font-display text-sm font-bold uppercase leading-[0.95]">
            Engineered
            <span className="block bg-[#C90B17] px-1.5 py-0.5 w-fit my-0.5 rounded-[0.125rem]">
              Precast
            </span>
            Built To Spec.
          </div>
          <div className="text-[0.42rem] text-white/75 leading-snug">
            Stamped drawings, steel molds &amp; 3D catalogs from one desk.
          </div>
        </div>
        <div className="col-span-7 bg-white rounded-[0.2rem] overflow-hidden border border-white/20 shadow-md">
          <div className="bg-[#001833] text-white px-2 py-1 font-mono text-[0.38rem] uppercase flex justify-between">
            <span>E24 · 3D Motion</span>
            <span className="text-[#C90B17]">LIVE</span>
          </div>
          <video
            src="/video/peg/e24-v1.mp4"
            poster="/images/peg-posters/e24-v1.webp"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full aspect-[16/9] object-contain bg-white"
          />
        </div>
      </div>

      {/* Mini Round Categories Row */}
      <div className="bg-[#F4F8FC] border-b border-[#013366]/8 px-4 py-2.5">
        <div className="font-mono text-[0.4rem] font-bold uppercase tracking-widest text-[#C90B17] mb-1.5">
          Product Categories
        </div>
        <div className="grid grid-cols-6 gap-2">
          {MINI_CATEGORIES.map((c) => (
            <div key={c.name} className="flex flex-col items-center text-center">
              <div className="w-9 h-9 rounded-full bg-white border border-[#013366]/12 p-1 flex items-center justify-center overflow-hidden shadow-xs">
                <img src={c.img} alt={c.name} className="w-full h-full object-contain" />
              </div>
              <span className="mt-1 font-display text-[0.38rem] font-bold uppercase text-[#013366]">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Engineering Drawing CAD Showcase */}
      <div className="bg-white px-4 py-3 grid grid-cols-12 gap-3 items-center border-b border-[#013366]/8">
        <div className="col-span-4 space-y-1">
          <div className="font-mono text-[0.38rem] font-bold uppercase text-[#C90B17]">
            Drawing Desk
          </div>
          <div className="font-display text-xs font-bold uppercase leading-tight text-[#013366]">
            Catch Basin &amp; Manhole CAD
          </div>
          <div className="text-[0.4rem] text-[#013366]/70">
            ASTM C478 · HL-93 stamped sheets with exploded parts.
          </div>
        </div>
        <div className="col-span-8 rounded-[0.2rem] overflow-hidden border border-[#013366]/12 bg-[#EDF4FB]">
          <div className="bg-[#013366] text-white px-2 py-0.5 flex justify-between font-mono text-[0.36rem] uppercase font-bold">
            <span className="text-[#C90B17] bg-white px-1 rounded-[0.1rem]">Catch Basin</span>
            <span>Manhole</span>
            <span>Drainage</span>
            <span>Drop Inlet</span>
          </div>
          <img
            src="/images/drawings/peg-template-4-blue.webp"
            alt="Catch Basin CAD Drawing"
            className="w-full aspect-[16/10] object-contain bg-white p-1"
          />
        </div>
      </div>

      {/* Mini Product Systems Grid */}
      <div className="bg-[#F4F8FC] px-4 py-3 border-b border-[#013366]/8">
        <div className="flex items-center justify-between mb-2">
          <span className="font-display text-[0.65rem] font-bold uppercase text-[#013366]">
            Master Product Catalog · 24 Units
          </span>
          <span className="font-mono text-[0.38rem] text-[#C90B17] font-bold uppercase">
            Quote Only
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {MINI_PRODUCTS.map((p) => (
            <div
              key={p.code}
              className="bg-white rounded-[0.2rem] border border-[#013366]/10 p-1.5 text-center"
            >
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-11 object-contain pe-render-clean"
              />
              <div className="font-mono text-[0.36rem] text-[#C90B17] font-bold mt-1">
                {p.code}
              </div>
              <div className="font-display text-[0.42rem] font-bold uppercase text-[#013366] truncate">
                {p.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Vertical Catalog + Trench Video Strip */}
      <div className="bg-[#002247] text-white px-4 py-3 grid grid-cols-12 gap-3 items-center">
        <div className="col-span-5 rounded-[0.2rem] overflow-hidden bg-white p-1">
          <img
            src="/images/flipbook-peg/page-001.png"
            alt="Product Catalogue Cover"
            className="w-full aspect-[8.5/11] object-contain"
          />
        </div>
        <div className="col-span-7 space-y-2">
          <div className="font-mono text-[0.38rem] text-[#C90B17] font-bold uppercase tracking-widest">
            15-Sheet Catalog + 3D Video
          </div>
          <div className="font-display text-xs font-bold uppercase leading-tight">
            12&apos; Interlocking Trench Channel
          </div>
          <video
            src="/video/peg/trench-12ft-black-grate.mp4"
            poster="/images/peg-posters/trench-12ft-black-grate.webp"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full aspect-[16/9] object-contain bg-white rounded-[0.2rem]"
          />
          <div className="flex items-center gap-1.5 font-mono text-[0.38rem] uppercase text-white/75">
            <ShieldCheck className="w-2.5 h-2.5 text-[#C90B17]" />
            <span>ASTM C1433 · HL-93 Commercial</span>
          </div>
        </div>
      </div>

      {/* Mini Footer Strip */}
      <div className="bg-[#013366] text-white/80 px-4 py-2 flex items-center justify-between font-mono text-[0.38rem] uppercase border-t border-white/10">
        <span>© Precast Engineers™</span>
        <span>ASTM · AASHTO · ACI · CSA</span>
      </div>
    </div>
  );
}

function MobileSiteReel() {
  return (
    <div className="w-full bg-white text-[#013366] select-none">
      {/* Mobile Brand Bar */}
      <div className="bg-[#013366] text-white px-2.5 pt-4 pb-1.5 flex items-center justify-between">
        <img src="/images/logo-light.png" alt="Precast Engineers" className="h-3 w-auto object-contain" />
        <span className="px-1.5 py-0.5 bg-[#C90B17] rounded-[0.1rem] font-mono text-[0.32rem] font-bold uppercase">
          RFQ
        </span>
      </div>

      {/* Mobile Hero Video Card */}
      <div className="bg-[#013366] text-white px-2.5 pb-2.5 space-y-1.5">
        <div className="font-display text-[0.65rem] font-bold uppercase leading-[0.95]">
          Engineered <span className="text-[#C90B17] bg-white px-1 rounded-[0.1rem]">Precast</span>
        </div>
        <div className="bg-white rounded-[0.2rem] overflow-hidden p-0.5">
          <video
            src="/video/peg/h812-mh.mp4"
            poster="/images/peg-posters/h812-mh.webp"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full aspect-[4/3] object-contain bg-white"
          />
        </div>
      </div>

      {/* Mobile Round Categories */}
      <div className="bg-[#F4F8FC] px-2 py-2 border-b border-[#013366]/8">
        <div className="grid grid-cols-3 gap-1.5">
          {MINI_CATEGORIES.slice(0, 3).map((c) => (
            <div key={c.name} className="flex flex-col items-center">
              <div className="w-7 h-7 rounded-full bg-white border border-[#013366]/12 p-0.5 flex items-center justify-center overflow-hidden">
                <img src={c.img} alt={c.name} className="w-full h-full object-contain" />
              </div>
              <span className="mt-0.5 font-display text-[0.32rem] font-bold uppercase text-[#013366]">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile CAD Drawing Sheet */}
      <div className="px-2 py-2 border-b border-[#013366]/8">
        <div className="font-mono text-[0.3rem] font-bold uppercase text-[#C90B17] mb-1">
          PE-MH-24 · CAD Sheet
        </div>
        <img
          src="/images/drawings/temp-04.webp"
          alt="Manhole CAD Drawing"
          className="w-full aspect-[4/3] object-contain rounded-[0.15rem] border border-[#013366]/12 bg-white p-0.5"
        />
      </div>

      {/* Mobile Product Grid */}
      <div className="bg-[#F4F8FC] px-2 py-2 grid grid-cols-2 gap-1.5">
        {MINI_PRODUCTS.map((p) => (
          <div key={p.code} className="bg-white rounded-[0.15rem] border border-[#013366]/10 p-1 text-center">
            <img src={p.img} alt={p.name} className="w-full h-7 object-contain pe-render-clean" />
            <div className="font-mono text-[0.28rem] text-[#C90B17] font-bold">{p.code}</div>
            <div className="font-display text-[0.3rem] font-bold uppercase text-[#013366] truncate">
              {p.name}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Catalog Cover */}
      <div className="bg-[#002247] px-2.5 py-2 text-center space-y-1">
        <div className="font-mono text-[0.3rem] text-white/75 uppercase">Vertical Catalog</div>
        <img
          src="/images/flipbook-peg/page-003.png"
          alt="Catalog Sheet"
          className="w-full aspect-[8.5/11] object-contain bg-white rounded-[0.15rem] p-0.5"
        />
      </div>
    </div>
  );
}

export default function DeviceShowcaseSection({ onOpenQuote }) {
  const [viewMode, setViewMode] = useState('both'); // 'both' | 'desktop' | 'mobile'
  const [playing, setPlaying] = useState(true);
  const [activeCard, setActiveCard] = useState(0);

  return (
    <section
      id="device-showcase"
      aria-label="Silver MacBook and iPhone Auto-Scrolling Showcase"
      className="relative w-full pe-hero-blueprint text-white border-b border-white/10 py-9 sm:py-11 md:py-12 overflow-hidden scroll-mt-16"
    >
      <div className="relative z-10 max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Top Heading Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="pe-eyebrow-dark">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C90B17] animate-pulse" />
              Production Acceleration · Multi-Device Reel
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-bold uppercase tracking-tight leading-[0.98]">
              Upgrade Your{' '}
              <span className="text-[#C90B17] bg-white px-2.5 py-0.5 rounded-[0.25rem] inline-block">
                Precast Drawings.
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xl">
              Stop losing time on revisions. Preview our complete engineering suite, looping 3D product videos, CAD sheets, and digital catalogs scrolling automatically on silver iMac PC and iPhone.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote?.(null)}
            className="shrink-0 h-10 px-5 rounded-[0.25rem] bg-white hover:bg-[#C90B17] text-[#013366] hover:text-white font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors cursor-pointer shadow-[0_0.5rem_1.5rem_rgba(0,18,41,0.3)]"
          >
            Request Sample Drawings
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Main Split: 3 Feature Cards + Silver MacBook & Silver iPhone Stage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7 items-center">
          {/* LEFT: 3 Compact White Feature Cards */}
          <div className="md:col-span-5 space-y-3">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              const isCurr = idx === activeCard;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setActiveCard(idx)}
                  onClick={() => setActiveCard(idx)}
                  className={`group block w-full text-left rounded-[0.375rem] bg-white p-4 sm:p-5 border transition-all duration-200 shadow-[0_0.5rem_1.5rem_rgba(0,18,41,0.22)] hover:-translate-y-0.5 ${
                    isCurr
                      ? 'border-[#C90B17]/70 ring-1 ring-[#C90B17]/20'
                      : 'border-white/80 hover:border-[#C90B17]/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-[0.375rem] shrink-0 flex items-center justify-center border transition-colors ${
                          isCurr
                            ? 'bg-[#C90B17] border-[#C90B17] text-white'
                            : 'bg-[#F4F8FC] border-[#013366]/10 text-[#013366] group-hover:bg-[#013366] group-hover:text-white'
                        }`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[0.5625rem] font-bold uppercase tracking-[0.16em] text-[#C90B17]">
                          {item.eyebrow}
                        </div>
                        <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-tight text-[#013366] leading-tight mt-0.5">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <span className="shrink-0 px-2 py-0.5 rounded-[0.1875rem] border border-[#013366]/12 bg-[#F4F8FC] font-mono text-[0.5rem] font-bold uppercase tracking-wider text-[#013366]">
                      {item.badge}
                    </span>
                  </div>

                  <p className="text-xs text-[#013366]/75 leading-relaxed mt-2.5">
                    {item.desc}
                  </p>

                  <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-[#013366]/8 font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-[#013366]/60 group-hover:text-[#C90B17] transition-colors">
                    <span>Explore Section</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              );
            })}
          </div>

          {/* RIGHT: Brushed Silver MacBook Pro + Silver Titanium iPhone Stage */}
          <div className="md:col-span-7">
            <div className="rounded-[0.5rem] border border-white/14 bg-[#001833]/65 shadow-[0_1.25rem_3rem_rgba(0,18,41,0.45)] overflow-hidden">
              {/* Control Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/10 bg-[#001833]/85 font-mono text-[0.5625rem]">
                <div className="flex items-center gap-2 text-white/85 uppercase tracking-wider font-bold">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      playing ? 'bg-[#C90B17] animate-pulse' : 'bg-white/40'
                    }`}
                  />
                  <span>{playing ? 'Continuous Auto-Scroll' : 'Paused'}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <div className="inline-flex rounded-[0.1875rem] border border-white/12 overflow-hidden">
                    {[
                      { id: 'both', label: 'Both' },
                      { id: 'desktop', label: 'Silver iMac' },
                      { id: 'mobile', label: 'Silver iPhone' },
                    ].map(({ id, label }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setViewMode(id)}
                        className={`px-2 py-1 font-bold uppercase cursor-pointer transition-colors ${
                          viewMode === id
                            ? 'bg-[#C90B17] text-white'
                            : 'bg-white/[0.04] text-white/65 hover:text-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? 'Pause auto-scroll reel' : 'Play auto-scroll reel'}
                    className="h-6 px-2 rounded-[0.1875rem] border border-white/12 bg-white/[0.05] hover:bg-[#C90B17] text-white inline-flex items-center gap-1 uppercase font-bold cursor-pointer transition-colors"
                  >
                    {playing ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
                    {playing ? 'Pause' : 'Play'}
                  </button>
                </div>
              </div>

              {/* Silver Hardware Stage Canvas (hover NEVER pauses auto-scroll) */}
              <div className="relative px-4 sm:px-6 pt-7 pb-6 flex items-end justify-center min-h-[26rem] sm:min-h-[29rem]">
                {/* Soft reflective aluminum floor glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 bottom-5 h-12 rounded-full bg-white/[0.1] blur-2xl"
                />

                {/* SILVER APPLE iMAC DESKTOP PC (All-in-One Brushed Aluminum) */}
                <div
                  className={`relative flex flex-col items-center transition-all duration-300 ${
                    viewMode === 'mobile'
                      ? 'hidden'
                      : viewMode === 'desktop'
                        ? 'w-full max-w-[36rem]'
                        : 'w-full sm:w-[82%] sm:-translate-x-8'
                  }`}
                >
                  {/* All-in-One Silver Display Enclosure */}
                  <div
                    className="relative w-full rounded-[0.75rem] p-[0.52rem] sm:p-[0.62rem] pb-0 border border-white/75 shadow-[0_1.6rem_3rem_rgba(0,12,28,0.58),inset_0_1px_0_rgba(255,255,255,0.9)] overflow-hidden"
                    style={{
                      background:
                        'linear-gradient(155deg, #f5f8fc 0%, #dbe2ea 50%, #eef2f7 100%)',
                    }}
                  >
                    {/* Centered FaceTime camera dot in top aluminum bezel */}
                    <div className="pointer-events-none absolute top-[0.22rem] sm:top-[0.28rem] left-1/2 -translate-x-1/2 z-20 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#36414f] ring-1 ring-white/55" />
                    </div>

                    {/* Subtle diagonal display glass reflection */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/[0.07] to-transparent"
                    />

                    {/* Crisp 16:10 Screen with Uninterrupted Auto-Scrolling Reel */}
                    <div className="relative aspect-[16/10] w-full rounded-[0.18rem] overflow-hidden bg-white border border-[#95a2b2]/50 shadow-inner">
                      <div
                        className={`pe-device-reel ${playing ? '' : 'pe-device-reel--paused'}`}
                      >
                        <DesktopSiteReel />
                        <DesktopSiteReel />
                      </div>
                    </div>

                    {/* Iconic Brushed Silver iMac Bottom Chin */}
                    <div
                      className="relative h-9 sm:h-11 flex items-center justify-center border-t border-white/65"
                      style={{
                        background:
                          'linear-gradient(180deg, #e7edf4 0%, #cfd8e3 58%, #bdc8d5 100%)',
                      }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="w-4 h-4 sm:w-5 sm:h-5 text-[#2b3440]/85 drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]"
                        fill="currentColor"
                      >
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.97 1.07.08 2.16-.54 2.83-1.34z" />
                      </svg>
                    </div>
                  </div>

                  {/* Tapered Brushed Aluminum Pedestal Stand Neck */}
                  <div
                    className="relative w-[22%] h-10 sm:h-12"
                    style={{
                      background:
                        'linear-gradient(180deg, #8c98a6 0%, #c8d2de 24%, #eef2f7 68%, #b9c4d2 100%)',
                      clipPath: 'polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)',
                      boxShadow: 'inset 0 6px 10px -4px rgba(0,18,41,0.38)',
                    }}
                  />

                  {/* Curved Brushed Silver Desktop Stand Foot */}
                  <div
                    className="relative w-[38%] h-2.5 sm:h-3 rounded-t-[0.25rem] rounded-b-[0.125rem] border-t border-white/90 shadow-[0_0.65rem_1.4rem_rgba(0,10,24,0.62)]"
                    style={{
                      background:
                        'linear-gradient(180deg, #f7f9fc 0%, #d7e0ea 55%, #9aa6b5 100%)',
                    }}
                  />
                  {/* Soft desk contact shadow beneath foot */}
                  <div
                    aria-hidden="true"
                    className="w-[46%] h-2 -mt-0.5 rounded-full bg-[#000b18]/55 blur-[0.25rem]"
                  />
                </div>

                {/* SILVER TITANIUM IPHONE (Natural Silver Bezel & Buttons) */}
                <div
                  className={`transition-all duration-300 ${
                    viewMode === 'desktop'
                      ? 'hidden'
                      : viewMode === 'mobile'
                        ? 'relative w-[13.5rem] sm:w-[15rem]'
                        : 'hidden sm:block absolute right-3.5 bottom-5 z-20 w-[9.25rem] md:w-[10.25rem]'
                  }`}
                >
                  {/* Brushed Silver Titanium Outer Frame */}
                  <div
                    className="relative rounded-[1.55rem] p-[0.34rem] border border-white/75 shadow-[0_1.5rem_2.75rem_rgba(0,8,20,0.68),inset_0_1px_0_rgba(255,255,255,0.9)]"
                    style={{
                      background:
                        'linear-gradient(145deg, #f5f8fc 0%, #c6cfd9 48%, #e6ebf1 100%)',
                    }}
                  >
                    {/* Silver side hardware buttons */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[2.5px] top-12 w-[2.5px] h-5 rounded-l bg-gradient-to-b from-[#eef2f7] to-[#a2aebc]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -left-[2.5px] top-20 w-[2.5px] h-8 rounded-l bg-gradient-to-b from-[#eef2f7] to-[#a2aebc]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -right-[2.5px] top-16 w-[2.5px] h-10 rounded-r bg-gradient-to-b from-[#eef2f7] to-[#a2aebc]"
                    />

                    {/* Subtle dark inner glass rim + Dynamic Island */}
                    <div className="relative aspect-[390/844] w-full rounded-[1.22rem] overflow-hidden bg-white border border-[#96a3b3]/50">
                      <div className="pointer-events-none absolute top-[0.38rem] left-1/2 -translate-x-1/2 z-20 w-9 h-2 rounded-full bg-[#1a2028]" />

                      <div
                        className={`pe-device-reel--phone ${playing ? '' : 'pe-device-reel--paused'}`}
                      >
                        <MobileSiteReel />
                        <MobileSiteReel />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage Footer Info */}
              <div className="px-4 py-2 border-t border-white/10 bg-[#001833]/85 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.5625rem] uppercase tracking-wider text-white/65">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Monitor className="w-3 h-3 text-[#C90B17]" />
                    Silver iMac PC Reel
                  </span>
                  <span className="hidden sm:inline text-white/25">|</span>
                  <span className="hidden sm:inline-flex items-center gap-1">
                    <Smartphone className="w-3 h-3 text-[#C90B17]" />
                    Silver iPhone Reel
                  </span>
                </div>
                <span>Continuous Loop · Always Scrolling</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
