import { useEffect, useState } from 'react';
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
    id: 'oh-mh4',
    code: 'OH-MH4',
    eyebrow: 'Ohio DOT · Page 59',
    name: 'Manhole No. 4',
    desc: 'Large-diameter horizontal trunk pipe tee manhole assembly detailed to Ohio DOT Page 59 with stacked vertical riser shaft and internal ladder steps.',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-29 at 4.41.51 PM (1).jpeg'),
    standard: 'ODOT Page 59',
    loadRating: 'HL-93 highway',
    concrete: '5,000 psi reinforced',
    callouts: [
      { label: 'Cast-iron frame & lid', dot: [53, 8], elbow: [70, 7], tailX: 112, align: 'right' },
      { label: 'Stacked riser shaft', dot: [56, 30], elbow: [24, 28], tailX: -12, align: 'left' },
      { label: 'Internal ladder steps', dot: [61, 66], elbow: [82, 66], tailX: 112, align: 'right' },
      { label: 'Mainline trunk pipe', dot: [35, 68], elbow: [16, 68], tailX: -12, align: 'left' },
    ],
  },
  {
    id: 'mi-mhb1-r2d',
    code: 'MI-MHB1-R2D',
    eyebrow: 'Michigan DOT · Page 30',
    name: 'Manhole Base Type 1',
    desc: 'Michigan DOT R-2-D saddle base encasing a large-bore trunk pipe below a stepped eccentric cone manhole access shaft.',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-29 at 8.39.21 PM.jpeg'),
    standard: 'MDOT R-2-D',
    loadRating: 'HL-93 traffic',
    concrete: '5,500 psi structural',
    callouts: [
      { label: 'Access frame & lid', dot: [54, 10], elbow: [70, 9], tailX: 112, align: 'right' },
      { label: 'Eccentric cone riser', dot: [58, 28], elbow: [78, 26], tailX: 112, align: 'right' },
      { label: 'Encased saddle block', dot: [34, 52], elbow: [16, 50], tailX: -12, align: 'left' },
      { label: 'Trunk pipe opening', dot: [61, 78], elbow: [82, 78], tailX: 112, align: 'right' },
    ],
  },
  {
    id: 'tx-c2',
    code: 'TX-C2',
    eyebrow: 'Texas DOT Standard',
    name: "3'×3' Inlet Type C2",
    desc: "Texas DOT 3'×3' concrete curb inlet pairing an extended slotted intake wing with a bolted circular inspection lid.",
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.49 PM (1).jpeg'),
    standard: 'TxDOT Type C2',
    loadRating: 'HL-93 highway',
    concrete: '5,000 psi wet-cast',
    callouts: [
      { label: 'Circular access lid', dot: [55, 26], elbow: [72, 17], tailX: 112, align: 'right' },
      { label: 'Slotted curb throat', dot: [26, 28], elbow: [12, 18], tailX: -12, align: 'left' },
      { label: 'Extended intake wing', dot: [84, 57], elbow: [94, 57], tailX: 112, align: 'right' },
      { label: "3'×3' chamber box", dot: [42, 69], elbow: [20, 69], tailX: -12, align: 'left' },
    ],
  },
  {
    id: 'tx-c2-tr',
    code: 'TX-C2-TR',
    eyebrow: 'Texas DOT Cutaway',
    name: "Inlet Type C2 (Cutaway)",
    desc: "Transparent structural cutaway of the Texas DOT 3'×3' Type C2 curb inlet revealing internal chamber walls and pipe knockout zones.",
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.49 PM (2).jpeg'),
    standard: 'TxDOT Type C2',
    loadRating: 'HL-93 highway',
    concrete: '5,000 psi wet-cast',
    callouts: [
      { label: 'Circular access lid', dot: [55, 26], elbow: [72, 17], tailX: 112, align: 'right' },
      { label: 'Slotted curb throat', dot: [26, 28], elbow: [12, 18], tailX: -12, align: 'left' },
      { label: 'Extended intake wing', dot: [84, 57], elbow: [94, 57], tailX: 112, align: 'right' },
      { label: 'Internal wall & steps', dot: [46, 68], elbow: [18, 68], tailX: -12, align: 'left' },
    ],
  },
  {
    id: 'oh-sdcb7',
    code: 'OH-SDCB7',
    eyebrow: 'Ohio DOT · Page 17',
    name: 'Side Ditch Basin No. 7',
    desc: 'Cylindrical Ohio DOT Side Ditch Catch Basin No. 7 with stepped riser barrel, opposing side pipe stubs, and slotted dome grate.',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.49 PM.jpeg'),
    standard: 'ODOT Page 17',
    loadRating: 'HS-20 traffic',
    concrete: '5,000 psi wet-cast',
    callouts: [
      { label: 'Circular dome grate', dot: [50, 12], elbow: [68, 10], tailX: 112, align: 'right' },
      { label: 'Upper riser barrel', dot: [45, 34], elbow: [24, 32], tailX: -12, align: 'left' },
      { label: 'Stepped collar seat', dot: [60, 50], elbow: [78, 48], tailX: 112, align: 'right' },
      { label: 'Lateral pipe stub', dot: [42, 70], elbow: [22, 70], tailX: -12, align: 'left' },
    ],
  },
  {
    id: 'oh-cb6',
    code: 'OH-CB6',
    eyebrow: 'Ohio DOT · Page 16',
    name: 'Catch Basin Type No. 6',
    desc: 'Heavy-duty Ohio DOT Type No. 6 storm catch basin fitted with a ribbed cast-iron slotted grate frame and monolithic side outlet.',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.48 PM (2).jpeg'),
    standard: 'ODOT Page 16',
    loadRating: 'HL-93 highway',
    concrete: '5,000 psi reinforced',
    callouts: [
      { label: 'Slotted bar grate', dot: [46, 13], elbow: [68, 9], tailX: 112, align: 'right' },
      { label: 'Ribbed cast frame', dot: [27, 25], elbow: [14, 21], tailX: -12, align: 'left' },
      { label: 'Side pipe outlet', dot: [65, 70], elbow: [82, 68], tailX: 112, align: 'right' },
      { label: 'Reinforced box wall', dot: [27, 68], elbow: [13, 68], tailX: -12, align: 'left' },
    ],
  },
];

export default function InfrastructureVaultShowcase({ onOpenQuote }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const active = VAULT_SYSTEMS[activeIdx];
  const total = VAULT_SYSTEMS.length;

  useEffect(() => {
    if (showGrid || previewOpen) return undefined;
    const timer = window.setTimeout(() => {
      setActiveIdx((i) => (i + 1) % total);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [activeIdx, showGrid, previewOpen, total]);

  const prevSystem = () => setActiveIdx((i) => (i - 1 + total) % total);
  const nextSystem = () => setActiveIdx((i) => (i + 1) % total);

  return (
    <section
      id="infrastructure-vaults"
      aria-label="Precast DOT Structures Showcase"
      className="relative w-full font-sans bg-white border-y border-[#00317e]/10 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* LEFT PANEL: Crisp White Editorial Details */}
        <div className="md:col-span-5 bg-white px-5 sm:px-8 md:pl-[5.5rem] md:pr-12 py-3 md:py-3.5 flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[#006EF1] shrink-0" />
            <span className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#00317e]">
              {active.eyebrow}
            </span>
          </div>

          <h2 className="mt-2 font-sans text-[1.75rem] sm:text-[2.05rem] md:text-[2.2rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#00317e]">
            {active.name}
          </h2>

          <p className="mt-1.5 font-sans text-[0.84rem] font-normal text-[#4E6178] leading-[1.45] max-w-[26rem]">
            {active.desc}
          </p>

          {/* Clean 3-row hairline specification table */}
          <div className="mt-2.5 border-y border-[#00317e]/10 divide-y divide-[#00317e]/10 max-w-[26rem]">
            {[
              ['Design standard', active.standard],
              ['Load rating', active.loadRating],
              ['Concrete', active.concrete],
            ].map(([label, val]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4 py-1.5 text-[0.8rem]"
              >
                <span className="font-sans font-normal text-[#5B6E82]">{label}</span>
                <span className="font-sans font-semibold text-[#00317e] text-right">{val}</span>
              </div>
            ))}
          </div>

          {/* Solid crimson CTA */}
          <div className="mt-3">
            <button
              type="button"
              onClick={() =>
                onOpenQuote?.({
                  code: active.code,
                  name: active.name,
                  categoryLabel: active.eyebrow,
                })
              }
              className="inline-flex items-center gap-2 h-[2.1rem] px-5 rounded-[0.2rem] bg-[#006EF1] hover:bg-[#0054BC] text-white font-sans text-[0.8rem] font-semibold transition-colors cursor-pointer"
            >
              View product details
              <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
            </button>
          </div>
        </div>

        {/* RIGHT PANEL: Airy Light Ice-Blue CAD Blueprint View */}
        <div
          className="md:col-span-7 relative flex flex-col justify-between bg-[#F4F7FB] md:border-l md:border-[#00317e]/8 px-5 sm:px-8 md:px-10 py-2.5"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(0,49,126,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,49,126,0.045) 1px, transparent 1px)',
            backgroundSize: '2.5rem 2.5rem',
          }}
        >
          {/* Top quiet header */}
          <div className="relative z-20 flex items-center justify-between">
            <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-[#5B6E82]">
              {active.code} <span className="mx-1.5 text-[#00317e]/25">/</span> Product view
            </span>

            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              aria-label={`Inspect ${active.name} full render`}
              title="Open full product render"
              className="w-8 h-8 rounded-[0.2rem] text-[#00317e]/75 hover:text-[#00317e] hover:bg-[#00317e]/5 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Centered Floating Latest Render + Pinpoint SVG Elbow Callout Lines */}
          <div className="relative flex-1 flex items-center justify-center my-0.5 min-h-[13.75rem] md:min-h-0">
            <div
              onClick={() => setPreviewOpen(true)}
              title="Click to inspect full render"
              className="relative w-[13.75rem] sm:w-[15.25rem] md:w-[17rem] aspect-square flex items-center justify-center cursor-zoom-in"
            >
              <img
                key={active.id}
                src={active.image}
                alt={active.name}
                className="w-full h-full object-contain pe-render-clean select-none"
              />

              {/* Crisp Elbow Callout Lines anchored directly to image coordinates */}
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
                        stroke="rgba(0,49,126,0.45)"
                        strokeWidth="0.34"
                      />
                      <circle
                        cx={c.dot[0]}
                        cy={c.dot[1]}
                        r="1.3"
                        fill="#006EF1"
                        stroke="#FFFFFF"
                        strokeWidth="0.55"
                      />
                      <text
                        x={isLeft ? c.tailX - 2 : c.tailX + 2}
                        y={c.elbow[1] + 0.95}
                        textAnchor={isLeft ? 'end' : 'start'}
                        fill="#00317e"
                        fontSize="3.2"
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

          {/* Bottom Navigation Bar */}
          <div className="relative z-20 flex items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevSystem}
                aria-label="Previous system"
                className="text-[#00317e]/75 hover:text-[#00317e] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-sans text-xs tabular-nums">
                <span className="font-bold text-[#00317e]">
                  {String(activeIdx + 1).padStart(2, '0')}
                </span>
                <span className="text-[#6B7E93] mx-1">/</span>
                <span className="text-[#6B7E93]">{String(total).padStart(2, '0')}</span>
              </span>
              <button
                type="button"
                onClick={nextSystem}
                aria-label="Next system"
                className="text-[#00317e]/75 hover:text-[#00317e] transition-colors cursor-pointer"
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
                    idx === activeIdx ? 'bg-[#006EF1]' : 'bg-[#00317e]/18 hover:bg-[#00317e]/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowGrid(true)}
              className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#00317e] hover:text-[#006EF1] transition-colors cursor-pointer"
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
          className="fixed inset-0 z-[180] bg-[#00173d]/65 backdrop-blur-[0.125rem] flex items-center justify-center p-4"
          onClick={() => setShowGrid(false)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-[0.375rem] border border-[#00317e]/12 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#00317e]/10 flex items-center justify-between">
              <span className="font-sans text-sm font-semibold text-[#00317e]">
                All Six DOT Precast Systems
              </span>
              <button
                type="button"
                onClick={() => setShowGrid(false)}
                aria-label="Close systems grid"
                className="w-7 h-7 rounded-[0.2rem] text-[#5B6E82] hover:text-[#00317e] hover:bg-[#F4F8FC] flex items-center justify-center cursor-pointer"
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
                  className={`text-left rounded-[0.25rem] bg-white border p-3 transition-all cursor-pointer hover:border-[#006EF1]/60 ${
                    idx === activeIdx ? 'border-[#006EF1]' : 'border-[#00317e]/10'
                  }`}
                >
                  <div className="aspect-[4/3] flex items-center justify-center p-2">
                    <img
                      src={sys.image}
                      alt={sys.name}
                      className="max-h-full max-w-full object-contain pe-render-clean"
                    />
                  </div>
                  <div className="mt-2 font-sans text-[0.6875rem] font-medium text-[#006EF1]">
                    {sys.code}
                  </div>
                  <div className="font-sans text-xs font-semibold text-[#00317e] truncate">
                    {sys.name}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen High-Res Render Lightbox */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-[180] bg-[#00173d]/80 backdrop-blur-[0.125rem] flex items-center justify-center p-4"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="w-full max-w-3xl bg-white rounded-[0.375rem] border border-[#00317e]/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 bg-[#002561] text-white flex items-center justify-between">
              <div className="font-sans text-sm font-medium">
                {active.code} · {active.name} ({active.eyebrow})
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close render preview"
                className="w-7 h-7 rounded-[0.2rem] bg-white/10 hover:bg-[#006EF1] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white p-6 flex flex-col items-center gap-4">
              <div className="max-h-[60vh] aspect-square w-full max-w-[26rem] flex items-center justify-center">
                <img
                  src={active.image}
                  alt={active.name}
                  className="max-h-full max-w-full object-contain pe-render-clean"
                />
              </div>
              <div className="w-full pt-3 border-t border-[#00317e]/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-4 text-[#4E6178]">
                  <span><strong className="text-[#00317e]">Std:</strong> {active.standard}</span>
                  <span><strong className="text-[#00317e]">Load:</strong> {active.loadRating}</span>
                  <span><strong className="text-[#00317e]">Mix:</strong> {active.concrete}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewOpen(false);
                    onOpenQuote?.({
                      code: active.code,
                      name: active.name,
                      categoryLabel: active.eyebrow,
                    });
                  }}
                  className="h-9 px-4 rounded-[0.2rem] bg-[#006EF1] hover:bg-[#0054BC] text-white font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Request quote
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
