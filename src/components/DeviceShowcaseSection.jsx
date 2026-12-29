import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileCheck2,
  Monitor,
  MonitorSmartphone,
  Pause,
  Play,
  Ruler,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

const HIGHLIGHTS = [
  {
    id: 'submittals',
    title: 'PE-stamped submittals',
    desc: 'Drawings and load calculations for agency review.',
    icon: FileCheck2,
    href: '#engineering-drawings',
  },
  {
    id: 'shop-drawings',
    title: 'Shop drawings',
    desc: 'Dimensions, tolerances and mold details for production.',
    icon: Ruler,
    href: '#calendar-flipbook',
  },
  {
    id: 'standards',
    title: 'Design standards',
    desc: 'ASTM, AASHTO, ACI 318 and state DOT requirements.',
    icon: BookOpen,
    href: '#standards',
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
    <div className="w-full bg-white text-[#013366] select-none font-sans">
      {/* Mini Header */}
      <div className="bg-[#013366] text-white px-4 py-1.5 flex items-center justify-between text-[0.42rem] uppercase tracking-wider">
        <span>precastengineers.org</span>
        <span>US · CA · 50-State PE</span>
      </div>
      <div className="bg-white border-b border-[#013366]/10 px-4 py-2 flex items-center justify-between">
        <img src="/images/logo.png" alt="Precast Engineers" className="h-4 w-auto object-contain" />
        <div className="flex items-center gap-2 text-[0.44rem] font-semibold uppercase text-[#013366]">
          <span>Catalog</span>
          <span>Drawings</span>
          <span>Flipbook</span>
          <span className="px-2 py-0.5 rounded-[0.125rem] bg-[#C90B17] text-white">Quote</span>
        </div>
      </div>

      {/* Mini Engineering Drawing CAD Showcase */}
      <div className="bg-white px-4 py-3 grid grid-cols-12 gap-3 items-center border-b border-[#013366]/8">
        <div className="col-span-4 space-y-1">
          <div className="text-[0.38rem] font-semibold uppercase text-[#C90B17]">
            Drawing Desk
          </div>
          <div className="text-[0.7rem] font-bold uppercase leading-tight text-[#013366]">
            Catch Basin &amp; Manhole CAD
          </div>
          <div className="text-[0.4rem] text-[#5B6E82]">
            ASTM C478 · HL-93 stamped sheets with exploded parts.
          </div>
        </div>
        <div className="col-span-8 rounded-[0.2rem] overflow-hidden border border-[#013366]/12 bg-[#F4F7FB]">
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
          <span className="text-[0.58rem] font-bold uppercase text-[#013366]">
            Master Product Catalog · 24 Units
          </span>
          <span className="text-[0.38rem] text-[#C90B17] font-semibold uppercase">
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
              <div className="text-[0.36rem] text-[#C90B17] font-semibold mt-1">
                {p.code}
              </div>
              <div className="text-[0.4rem] font-semibold uppercase text-[#013366] truncate">
                {p.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Hero Video Strip */}
      <div className="bg-[#013366] text-white px-4 py-3 grid grid-cols-12 gap-3 items-center">
        <div className="col-span-5 space-y-1.5">
          <div className="text-[0.38rem] font-medium uppercase tracking-widest text-white/70">
            50-State PE Desk
          </div>
          <div className="text-[0.78rem] font-bold leading-tight">
            Precast Concrete Engineering
          </div>
          <div className="text-[0.42rem] text-white/75 leading-snug">
            Stamped drawings, steel molds &amp; 3D catalogs from one desk.
          </div>
        </div>
        <div className="col-span-7 bg-white rounded-[0.2rem] overflow-hidden border border-white/20">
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
      <div className="bg-white border-b border-[#013366]/8 px-4 py-2.5">
        <div className="grid grid-cols-6 gap-2">
          {MINI_CATEGORIES.map((c) => (
            <div key={c.name} className="flex flex-col items-center text-center">
              <div className="w-9 h-9 bg-white flex items-center justify-center overflow-hidden p-0.5">
                <img src={c.img} alt={c.name} className="w-full h-full object-contain" />
              </div>
              <span className="mt-1 text-[0.38rem] font-semibold text-[#013366]">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Vertical Catalog + Trench Video Strip */}
      <div className="bg-[#F4F8FC] px-4 py-3 grid grid-cols-12 gap-3 items-center">
        <div className="col-span-5 rounded-[0.2rem] overflow-hidden bg-white border border-[#013366]/10 p-1">
          <img
            src="/images/flipbook-peg/page-001.png"
            alt="Product Catalogue Cover"
            className="w-full aspect-[8.5/11] object-contain"
          />
        </div>
        <div className="col-span-7 space-y-2">
          <div className="text-[0.38rem] text-[#C90B17] font-semibold uppercase tracking-widest">
            15-Sheet Catalog + 3D Video
          </div>
          <div className="text-[0.7rem] font-bold text-[#013366] leading-tight">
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
            className="w-full aspect-[16/9] object-contain bg-white rounded-[0.2rem] border border-[#013366]/10"
          />
          <div className="flex items-center gap-1.5 text-[0.38rem] uppercase text-[#5B6E82]">
            <ShieldCheck className="w-2.5 h-2.5 text-[#C90B17]" />
            <span>ASTM C1433 · HL-93 Commercial</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileSiteReel() {
  return (
    <div className="w-full bg-white text-[#013366] select-none font-sans">
      {/* Mobile Brand Bar */}
      <div className="bg-[#013366] text-white px-2.5 pt-4 pb-1.5 flex items-center justify-between">
        <img src="/images/logo-light.png" alt="Precast Engineers" className="h-3 w-auto object-contain" />
        <span className="px-1.5 py-0.5 bg-[#C90B17] rounded-[0.1rem] text-[0.32rem] font-semibold uppercase">
          RFQ
        </span>
      </div>

      {/* Mobile Categories */}
      <div className="bg-[#F4F8FC] px-2 py-2 border-b border-[#013366]/8">
        <div className="grid grid-cols-3 gap-1.5">
          {MINI_CATEGORIES.slice(0, 3).map((c) => (
            <div key={c.name} className="flex flex-col items-center">
              <div className="w-7 h-7 bg-white rounded-full border border-[#013366]/10 p-0.5 flex items-center justify-center overflow-hidden">
                <img src={c.img} alt={c.name} className="w-full h-full object-contain" />
              </div>
              <span className="mt-0.5 text-[0.3rem] font-semibold text-[#013366]">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile CAD Drawing Sheet */}
      <div className="px-2 py-2 border-b border-[#013366]/8">
        <div className="text-[0.3rem] font-semibold uppercase text-[#C90B17] mb-1">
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
            <div className="text-[0.28rem] text-[#C90B17] font-semibold">{p.code}</div>
            <div className="text-[0.3rem] font-semibold uppercase text-[#013366] truncate">
              {p.name}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Video Card */}
      <div className="bg-[#013366] px-2 py-2 space-y-1">
        <div className="text-[0.3rem] text-white/75 uppercase">H812 Duct Bank</div>
        <div className="bg-white rounded-[0.15rem] overflow-hidden p-0.5">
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

      {/* Mobile Catalog Cover */}
      <div className="bg-white px-2.5 py-2 text-center space-y-1">
        <div className="text-[0.3rem] text-[#5B6E82] uppercase">Vertical Catalog</div>
        <img
          src="/images/flipbook-peg/page-003.png"
          alt="Catalog Sheet"
          className="w-full aspect-[8.5/11] object-contain bg-white rounded-[0.15rem] border border-[#013366]/10 p-0.5"
        />
      </div>
    </div>
  );
}

export default function DeviceShowcaseSection({ onOpenQuote }) {
  const [viewMode, setViewMode] = useState('both'); // 'both' | 'desktop' | 'mobile'
  const [playing, setPlaying] = useState(true);

  return (
    <section
      id="device-showcase"
      aria-label="Upgrade Your Precast Drawings — Desktop and Mobile Preview"
      className="relative w-full font-sans bg-white border-y border-[#013366]/10 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* LEFT PANEL: Crisp White Editorial Overview (never clips at any viewport height) */}
        <div className="md:col-span-5 bg-white px-5 sm:px-8 md:pl-[5.5rem] md:pr-10 py-8 sm:py-9 md:py-10 flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[#C90B17] shrink-0" />
            <span className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#013366]">
              Engineering Library
            </span>
          </div>

          <h2 className="mt-3.5 font-sans text-[2.15rem] sm:text-[2.6rem] md:text-[2.85rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#013366]">
            Upgrade Your
            <br />
            <span className="text-[#C90B17]">Precast Drawings</span>
          </h2>

          <p className="mt-3 font-sans text-[0.9rem] font-normal text-[#4E6178] leading-[1.55] max-w-[25rem]">
            Review CAD sheets, 3D product videos and digital catalogs on your desktop or phone.
          </p>

          {/* 3 Clean Hairline-Divided Rows */}
          <div className="mt-5 divide-y divide-[#013366]/10 border-t border-b border-[#013366]/10 max-w-[26rem]">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className="group flex items-center justify-between gap-3 py-3 transition-colors hover:text-[#C90B17]"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <Icon className="w-4 h-4 text-[#013366] group-hover:text-[#C90B17] shrink-0 mt-0.5 stroke-[1.65] transition-colors" />
                    <div className="min-w-0">
                      <div className="font-sans text-[0.875rem] font-semibold text-[#013366] group-hover:text-[#C90B17] transition-colors">
                        {item.title}
                      </div>
                      <div className="font-sans text-[0.75rem] font-normal text-[#5B6E82] mt-0.5 leading-snug">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#013366]/60 group-hover:text-[#C90B17] shrink-0 transition-colors" />
                </a>
              );
            })}
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onOpenQuote?.(null)}
              className="inline-flex items-center gap-2.5 h-[2.65rem] px-5 rounded-[0.25rem] bg-[#C90B17] hover:bg-[#9F0812] text-white font-sans text-sm font-medium transition-colors cursor-pointer"
            >
              Request sample drawings
              <ArrowRight className="w-4 h-4 stroke-[1.75]" />
            </button>
          </div>
        </div>

        {/* RIGHT PANEL: Airy Light-Gray Studio with Floating Silver iMac & Silver iPhone */}
        <div className="md:col-span-7 flex flex-col justify-between bg-[#F3F6FA] md:border-l md:border-[#013366]/8 px-5 sm:px-8 md:px-10 pt-8 pb-5">
          {/* Hardware Stage (continuous auto-scroll even when hovered) */}
          <div className="relative flex-1 flex items-center justify-center min-h-[20rem] sm:min-h-[22rem] pb-3">
            {/* SILVER APPLE iMAC DESKTOP PC */}
            <div
              className={`relative flex flex-col items-center transition-all duration-300 ${
                viewMode === 'mobile'
                  ? 'hidden'
                  : viewMode === 'desktop'
                    ? 'w-full max-w-[32rem]'
                    : 'w-full sm:w-[76%] sm:-translate-x-8'
              }`}
            >
              {/* All-in-One Silver Display Enclosure */}
              <div
                className="relative w-full rounded-[0.7rem] p-[0.45rem] sm:p-[0.55rem] pb-0 border border-[#cfd7e2] shadow-[0_1.35rem_2.6rem_rgba(1,51,102,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] overflow-hidden"
                style={{
                  background:
                    'linear-gradient(155deg, #f7f9fc 0%, #dce3ec 50%, #eef2f7 100%)',
                }}
              >
                {/* Camera dot */}
                <div className="pointer-events-none absolute top-[0.2rem] sm:top-[0.24rem] left-1/2 -translate-x-1/2 z-20">
                  <span className="block w-1.5 h-1.5 rounded-full bg-[#36414f]" />
                </div>

                {/* Crisp 16:10 Screen with Uninterrupted Auto-Scrolling Reel */}
                <div className="relative aspect-[16/10] w-full rounded-[0.18rem] overflow-hidden bg-white border border-[#b4bfd0]/70">
                  <div className={`pe-device-reel ${playing ? '' : 'pe-device-reel--paused'}`}>
                    <DesktopSiteReel />
                    <DesktopSiteReel />
                  </div>
                </div>

                {/* Brushed Silver iMac Chin with Apple Symbol */}
                <div
                  className="relative h-8 sm:h-9 flex items-center justify-center border-t border-white/75"
                  style={{
                    background:
                      'linear-gradient(180deg, #e9eef4 0%, #d4dce6 58%, #c2ccd9 100%)',
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="w-4 h-4 sm:w-[1.125rem] sm:h-[1.125rem] text-[#2b3440]/85 drop-shadow-[0_1px_0_rgba(255,255,255,0.7)]"
                    fill="currentColor"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.97 1.07.08 2.16-.54 2.83-1.34z" />
                  </svg>
                </div>
              </div>

              {/* Tapered Silver Stand Neck */}
              <div
                className="relative w-[22%] h-8 sm:h-10"
                style={{
                  background:
                    'linear-gradient(180deg, #9aa6b5 0%, #cfd8e3 28%, #f1f5f9 72%, #c3cdd9 100%)',
                  clipPath: 'polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)',
                }}
              />

              {/* Curved Silver Foot */}
              <div
                className="relative w-[38%] h-2.5 rounded-t-[0.25rem] rounded-b-[0.125rem] border-t border-white/95 shadow-[0_0.55rem_1.2rem_rgba(1,51,102,0.18)]"
                style={{
                  background:
                    'linear-gradient(180deg, #f8fafd 0%, #dce4ee 55%, #a7b2c0 100%)',
                }}
              />
            </div>

            {/* SILVER TITANIUM IPHONE (foreground overlap on bottom-right) */}
            <div
              className={`transition-all duration-300 ${
                viewMode === 'desktop'
                  ? 'hidden'
                  : viewMode === 'mobile'
                    ? 'relative w-[12rem] sm:w-[13.5rem]'
                    : 'hidden sm:block absolute right-2 bottom-2 z-20 w-[8.25rem] md:w-[9.25rem]'
              }`}
            >
              <div
                className="relative rounded-[1.5rem] p-[0.34rem] border border-[#cfd7e2] shadow-[0_1.25rem_2.5rem_rgba(1,51,102,0.22),inset_0_1px_0_rgba(255,255,255,0.95)]"
                style={{
                  background:
                    'linear-gradient(145deg, #f7f9fc 0%, #cbd3de 48%, #edf1f6 100%)',
                }}
              >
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

                <div className="relative aspect-[390/844] w-full rounded-[1.2rem] overflow-hidden bg-white border border-[#b4bfd0]/70">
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

          {/* Minimal Bottom Control Bar (exact match to light mockup) */}
          <div className="mt-5 pt-3.5 border-t border-[#013366]/12 flex items-center justify-between gap-4">
            <div className="flex items-center gap-5 sm:gap-7">
              {[
                { id: 'both', label: 'Both', Icon: MonitorSmartphone },
                { id: 'desktop', label: 'Desktop', Icon: Monitor },
                { id: 'mobile', label: 'Mobile', Icon: Smartphone },
              ].map(({ id, label, Icon }) => {
                const active = viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewMode(id)}
                    className={`relative pb-1 inline-flex items-center gap-1.5 font-sans text-xs sm:text-[0.8125rem] transition-colors cursor-pointer ${
                      active
                        ? 'text-[#013366] font-semibold'
                        : 'text-[#5B6E82] hover:text-[#013366] font-normal'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                    {active && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-[0.125rem] bg-[#C90B17]" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-[0.8125rem] font-medium text-[#013366] hover:text-[#C90B17] transition-colors cursor-pointer"
            >
              {playing ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  Pause preview
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Play preview
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
