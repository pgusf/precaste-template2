import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  X,
} from 'lucide-react';

const VAULT_SYSTEMS = [
  {
    id: 'e24-v1',
    code: 'E24',
    eyebrow: 'Precast Utility Vaults',
    name: 'E24 Utility Vault',
    desc: 'A precast concrete chamber for underground power and telecom connections, with conduit knockouts and a gasketed joint.',
    video: '/video/peg/e24-v1.mp4',
    poster: '/images/peg-posters/e24-v1.webp',
    standard: 'ASTM C858',
    loadRating: 'HS-20 / HS-25',
    concrete: '5,000 psi wet-cast',
    callouts: [
      { label: 'Access cover', dot: [54, 15], elbow: [68, 7], tailX: 112, align: 'right' },
      { label: 'Cable raceways', dot: [35, 45], elbow: [22, 41], tailX: -12, align: 'left' },
      { label: 'Pipe knockout', dot: [62, 52], elbow: [78, 52], tailX: 112, align: 'right' },
      { label: 'Gasketed joint', dot: [36, 62], elbow: [21, 69], tailX: -12, align: 'left' },
    ],
  },
  {
    id: 'h812-mh',
    code: 'H812-MH',
    eyebrow: 'Heavy Highway Corridor',
    name: 'H812 Duct Bank Vault',
    desc: 'A heavy-duty multi-conduit duct bank vault engineered for arterial crossings, substation feeds, and fiber trunk corridors.',
    video: '/video/peg/h812-mh.mp4',
    poster: '/images/peg-posters/h812-mh.webp',
    standard: 'ASTM C858 / C857',
    loadRating: 'HL-93 highway',
    concrete: '5,500 psi reinforced',
    callouts: [
      { label: 'Manhole lid', dot: [51, 20], elbow: [66, 12], tailX: 112, align: 'right' },
      { label: 'Duct bank ports', dot: [29, 53], elbow: [16, 46], tailX: -12, align: 'left' },
      { label: 'Access opening', dot: [51, 38], elbow: [68, 34], tailX: 112, align: 'right' },
      { label: 'Conduit sleeves', dot: [39, 68], elbow: [22, 74], tailX: -12, align: 'left' },
    ],
  },
  {
    id: 'mh-72-drop',
    code: 'MH-72D',
    eyebrow: 'Sanitary & Storm Stack',
    name: '72" Drop Manhole',
    desc: 'A large-diameter reinforced sanitary manhole assembly featuring dual internal drop bowls, eccentric opening, and sealed joints.',
    video: '/video/peg/mh-72-drop.mp4',
    poster: '/images/peg-posters/mh-72-drop.webp',
    standard: 'ASTM C478',
    loadRating: 'HS-20 traffic',
    concrete: '5,000 psi sulfate-res.',
    callouts: [
      { label: 'Access opening', dot: [42, 18], elbow: [26, 14], tailX: -12, align: 'left' },
      { label: 'Drop port', dot: [64, 52], elbow: [78, 46], tailX: 112, align: 'right' },
      { label: 'Joint seam', dot: [38, 66], elbow: [22, 66], tailX: -12, align: 'left' },
      { label: 'Lower invert', dot: [62, 83], elbow: [78, 83], tailX: 112, align: 'right' },
    ],
  },
  {
    id: 'st-2000-gal',
    code: 'ST-2000',
    eyebrow: 'Watertight Containment',
    name: '2,000 Gal Septic Tank',
    desc: 'A low-permeability dual-compartment septic and interceptor vessel with baffle wall, inspection risers, and vacuum-test seal.',
    video: '/video/peg/st-2000-gal.mp4',
    poster: '/images/peg-posters/st-2000-gal.webp',
    standard: 'ASTM C1227',
    loadRating: 'H-10 / HS-20 opt.',
    concrete: '5,000 psi watertight',
    callouts: [
      { label: 'Inspection risers', dot: [60, 23], elbow: [76, 16], tailX: 112, align: 'right' },
      { label: 'Baffle chamber', dot: [37, 36], elbow: [20, 32], tailX: -12, align: 'left' },
      { label: 'Inlet port', dot: [34, 52], elbow: [18, 56], tailX: -12, align: 'left' },
      { label: 'Monolithic wall', dot: [64, 68], elbow: [80, 68], tailX: 112, align: 'right' },
    ],
  },
  {
    id: 'trench-12ft-black-grate',
    code: 'TR-12B',
    eyebrow: 'Linear Surface Drainage',
    name: "12' Trench Channel",
    desc: 'A continuous 12-foot modular precast drainage channel fitted with heavy-duty cast-iron slotted grates for freight yards.',
    video: '/video/peg/trench-12ft-black-grate.mp4',
    poster: '/images/peg-posters/trench-12ft-black-grate.webp',
    standard: 'ASTM C1433',
    loadRating: 'HL-93 commercial',
    concrete: '5,500 psi low-slump',
    callouts: [
      { label: 'Cast-iron grate', dot: [28, 30], elbow: [14, 22], tailX: -12, align: 'left' },
      { label: 'Interlock joint', dot: [42, 46], elbow: [52, 24], tailX: 112, align: 'right' },
      { label: 'Flow channel', dot: [64, 62], elbow: [78, 72], tailX: 112, align: 'right' },
    ],
  },
  {
    id: 'db-6-box',
    code: 'DB-6',
    eyebrow: 'Flow Distribution',
    name: 'DB-6 Distribution Box',
    desc: 'A six-outlet equal-flow distribution chamber engineered for septic leach fields, stormwater splitters, and municipal sites.',
    video: '/video/peg/db-6-box.mp4',
    poster: '/images/peg-posters/db-6-box.webp',
    standard: 'ASTM C1227 / C913',
    loadRating: 'H-10 utility',
    concrete: '4,500–5,000 psi',
    callouts: [
      { label: 'Lifting inserts', dot: [58, 22], elbow: [76, 16], tailX: 112, align: 'right' },
      { label: 'Access port', dot: [49, 28], elbow: [30, 20], tailX: -12, align: 'left' },
      { label: 'Outlet knockout', dot: [68, 46], elbow: [82, 46], tailX: 112, align: 'right' },
      { label: 'Reinforced base', dot: [32, 68], elbow: [16, 72], tailX: -12, align: 'left' },
    ],
  },
];

export default function InfrastructureVaultShowcase({ onOpenQuote }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const active = VAULT_SYSTEMS[activeIdx];
  const total = VAULT_SYSTEMS.length;

  const prevSystem = () => setActiveIdx((i) => (i - 1 + total) % total);
  const nextSystem = () => setActiveIdx((i) => (i + 1) % total);

  return (
    <section
      id="infrastructure-vaults"
      aria-label="Precast Utility Vaults"
      className="relative w-full font-sans bg-white border-y border-[#013366]/10 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* LEFT PANEL: Crisp White Editorial Details (never clips at any height) */}
        <div className="md:col-span-5 bg-white px-5 sm:px-8 md:pl-[5.5rem] md:pr-12 py-7 md:py-8 flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[#C90B17] shrink-0" />
            <span className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#013366]">
              {active.eyebrow}
            </span>
          </div>

          <h2 className="mt-4 font-sans text-[2.25rem] sm:text-[2.75rem] md:text-[3rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#013366]">
            {active.name}
          </h2>

          <p className="mt-4 font-sans text-[0.9375rem] font-normal text-[#4E6178] leading-[1.6] max-w-[26rem]">
            {active.desc}
          </p>

          {/* Clean 3-row hairline specification table */}
          <div className="mt-7 border-y border-[#013366]/10 divide-y divide-[#013366]/10 max-w-[26rem]">
            {[
              ['Design standard', active.standard],
              ['Load rating', active.loadRating],
              ['Concrete', active.concrete],
            ].map(([label, val]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4 py-3 text-[0.875rem]"
              >
                <span className="font-sans font-normal text-[#5B6E82]">{label}</span>
                <span className="font-sans font-semibold text-[#013366] text-right">{val}</span>
              </div>
            ))}
          </div>

          {/* Solid crimson CTA */}
          <div className="mt-8">
            <button
              type="button"
              onClick={() =>
                onOpenQuote?.({
                  code: active.code,
                  name: active.name,
                  categoryLabel: active.eyebrow,
                })
              }
              className="inline-flex items-center gap-2 h-[2.75rem] px-6 rounded-[0.25rem] bg-[#C90B17] hover:bg-[#9F0812] text-white font-sans text-sm font-medium transition-colors cursor-pointer"
            >
              View product details
              <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
            </button>
          </div>
        </div>

        {/* RIGHT PANEL: Airy Light Ice-Blue CAD Blueprint View */}
        <div
          className="md:col-span-7 relative flex flex-col justify-between bg-[#F4F7FB] md:border-l md:border-[#013366]/8 px-5 sm:px-8 md:px-10 py-6"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(1,51,102,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(1,51,102,0.045) 1px, transparent 1px)',
            backgroundSize: '2.5rem 2.5rem',
          }}
        >
          {/* Top quiet header */}
          <div className="relative z-20 flex items-center justify-between">
            <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-[#5B6E82]">
              {active.code} <span className="mx-1.5 text-[#013366]/25">/</span> Product view
            </span>

            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              aria-label={`Play 3D video for ${active.name}`}
              title="Play 3D product video"
              className="w-8 h-8 rounded-[0.2rem] text-[#013366]/75 hover:text-[#013366] hover:bg-[#013366]/5 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Centered Floating Product Visual + SVG Elbow Callout Lines */}
          <div className="relative flex-1 flex items-center justify-center my-3 min-h-[20rem] md:min-h-0">
            <div
              onClick={() => setVideoOpen(true)}
              title="Click to watch 3D motion video"
              className="relative w-[19rem] sm:w-[22rem] md:w-[25rem] aspect-square flex items-center justify-center cursor-zoom-in"
            >
              <img
                src={active.poster}
                alt={active.name}
                className="w-full h-full object-contain mix-blend-multiply select-none"
              />

              {/* Crisp Elbow Callout Lines (anchored inside product frame) */}
              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-0 w-full h-full overflow-visible"
              >
                {active.callouts.map((c) => {
                  const isLeft = c.align === 'left';
                  return (
                    <g key={c.label}>
                      <polyline
                        points={`${c.dot[0]},${c.dot[1]} ${c.elbow[0]},${c.elbow[1]} ${c.tailX},${c.elbow[1]}`}
                        fill="none"
                        stroke="rgba(1,51,102,0.42)"
                        strokeWidth="0.32"
                      />
                      <circle
                        cx={c.dot[0]}
                        cy={c.dot[1]}
                        r="1.15"
                        fill="#C90B17"
                        stroke="#FFFFFF"
                        strokeWidth="0.5"
                      />
                      <text
                        x={isLeft ? c.tailX - 2 : c.tailX + 2}
                        y={c.elbow[1] + 0.9}
                        textAnchor={isLeft ? 'end' : 'start'}
                        fill="#013366"
                        fontSize="3.1"
                        fontWeight="500"
                        fontFamily="Inter, system-ui, sans-serif"
                      >
                        {c.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Bottom Navigation Bar (exact match: < 01 / 06 >  |  6 dashes  |  All six systems) */}
          <div className="relative z-20 flex items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevSystem}
                aria-label="Previous system"
                className="text-[#013366]/75 hover:text-[#013366] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-sans text-xs tabular-nums">
                <span className="font-bold text-[#013366]">
                  {String(activeIdx + 1).padStart(2, '0')}
                </span>
                <span className="text-[#6B7E93] mx-1">/</span>
                <span className="text-[#6B7E93]">{String(total).padStart(2, '0')}</span>
              </span>
              <button
                type="button"
                onClick={nextSystem}
                aria-label="Next system"
                className="text-[#013366]/75 hover:text-[#013366] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* 6 thin segment indicators */}
            <div className="hidden sm:flex items-center gap-1.5">
              {VAULT_SYSTEMS.map((sys, idx) => (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`View ${sys.name}`}
                  className={`h-[0.1875rem] w-6 rounded-full transition-colors cursor-pointer ${
                    idx === activeIdx ? 'bg-[#C90B17]' : 'bg-[#013366]/18 hover:bg-[#013366]/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowGrid(true)}
              className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#013366] hover:text-[#C90B17] transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              All six systems
            </button>
          </div>
        </div>
      </div>

      {/* Clean 3x2 System Picker Modal */}
      {showGrid && (
        <div
          className="fixed inset-0 z-[180] bg-[#001833]/65 backdrop-blur-[0.125rem] flex items-center justify-center p-4"
          onClick={() => setShowGrid(false)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-[0.375rem] border border-[#013366]/12 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#013366]/10 flex items-center justify-between">
              <span className="font-sans text-sm font-semibold text-[#013366]">
                All Six Precast Systems
              </span>
              <button
                type="button"
                onClick={() => setShowGrid(false)}
                aria-label="Close systems grid"
                className="w-7 h-7 rounded-[0.2rem] text-[#5B6E82] hover:text-[#013366] hover:bg-[#F4F8FC] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 grid grid-cols-2 sm:grid-cols-3 gap-4 bg-[#F4F8FC]">
              {VAULT_SYSTEMS.map((sys, idx) => (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setShowGrid(false);
                  }}
                  className={`text-left rounded-[0.25rem] bg-white border p-3 transition-all cursor-pointer hover:border-[#C90B17]/60 ${
                    idx === activeIdx ? 'border-[#C90B17]' : 'border-[#013366]/10'
                  }`}
                >
                  <div className="aspect-[4/3] flex items-center justify-center p-2">
                    <img
                      src={sys.poster}
                      alt={sys.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="mt-2 font-sans text-[0.6875rem] font-medium text-[#C90B17]">
                    {sys.code}
                  </div>
                  <div className="font-sans text-xs font-semibold text-[#013366] truncate">
                    {sys.name}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen 3D Video Modal (preserves real downloaded MP4 clips) */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-[180] bg-[#001833]/80 backdrop-blur-[0.125rem] flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-[0.375rem] border border-[#013366]/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 bg-[#013366] text-white flex items-center justify-between">
              <div className="font-sans text-sm font-medium">
                {active.code} · {active.name}
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video modal"
                className="w-7 h-7 rounded-[0.2rem] bg-white/10 hover:bg-[#C90B17] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white aspect-[16/10] w-full flex items-center justify-center">
              <video
                src={active.video}
                poster={active.poster}
                autoPlay
                loop
                controls
                muted
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
