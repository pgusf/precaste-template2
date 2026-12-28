import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Compass,
  Pause,
  Play,
  RotateCcw,
  Truck,
} from 'lucide-react';
import { COMPANY, HERO_MODES } from '../data/siteContent';

const WORKFLOW_MODES = [
  {
    code: '01',
    word: 'Engineered.',
    label: 'DESIGN & PE',
    sublabel: '50-State Stamped',
    icon: Compass,
    defaultDeck: 0,
  },
  {
    code: '02',
    word: 'Cast.',
    label: 'STEEL MOLDS',
    sublabel: '5,000+ PSI Wet-Cast',
    icon: Box,
    defaultDeck: 1,
  },
  {
    code: '03',
    word: 'Delivered.',
    label: 'FIELD READY',
    sublabel: 'DOT Compliant',
    icon: Truck,
    defaultDeck: 2,
  },
];

export default function HeroSection({ onOpenQuote, liteMode = false }) {
  const [workflowIdx, setWorkflowIdx] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [stageMode, setStageMode] = useState('3d'); // '3d' | 'spec'
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentSec, setCurrentSec] = useState(0);
  const videoRef = useRef(null);

  const active = HERO_MODES[activeIndex];

  const selectSlide = (idx) => {
    setActiveIndex(idx);
    setWorkflowIdx(idx % WORKFLOW_MODES.length);
    setProgress(0);
    setCurrentSec(0);
  };

  const next = () => selectSlide((activeIndex + 1) % HERO_MODES.length);
  const prev = () => selectSlide((activeIndex - 1 + HERO_MODES.length) % HERO_MODES.length);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || stageMode !== '3d') return;
    vid.currentTime = 0;
    setProgress(0);
    setCurrentSec(0);
    if (!paused) {
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      vid.pause();
    }
  }, [activeIndex, stageMode]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || stageMode !== '3d') return;
    if (paused) {
      vid.pause();
    } else {
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  }, [paused, stageMode]);

  const handleTimeUpdate = (e) => {
    const vid = e.currentTarget;
    if (!vid.duration || Number.isNaN(vid.duration)) return;
    setProgress(Math.min(100, (vid.currentTime / vid.duration) * 100));
    setCurrentSec(vid.currentTime);
  };

  const handleReplay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    setProgress(0);
    setCurrentSec(0);
    setPaused(false);
    const p = vid.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  };

  return (
    <section
      id="hero"
      aria-label="Precast Engineers Interactive Formwork & Engineering Showcase"
      className="relative w-full pe-hero-blueprint text-white overflow-hidden border-b border-white/10"
    >
      {/* Subtle diagonal square-tile drafting corner accents & CAD snap dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-90"
        style={{
          backgroundImage:
            'radial-gradient(circle at 0 0, rgba(255,255,255,0.22) 1px, transparent 1.5px)',
          backgroundSize: '9rem 9rem',
          maskImage: 'radial-gradient(ellipse 92% 88% at 52% 48%, #000 38%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 92% 88% at 52% 48%, #000 38%, transparent 100%)',
        }}
      />

      {/* Left-edge architectural precast box-culvert / catch-basin wireframe + dimension lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 560 440"
        className="pointer-events-none absolute -left-16 bottom-0 z-0 h-[28rem] w-[35rem] text-white/[0.085] pe-bp-float-slow"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        {/* Framing square blueprint box */}
        <rect x="34" y="54" width="160" height="160" strokeDasharray="3 5" strokeOpacity="0.45" />
        <rect x="46" y="66" width="136" height="136" strokeOpacity="0.22" />

        {/* Isometric Precast Catch Basin / Box Culvert */}
        <polygon points="150,150 285,108 380,156 245,198" strokeOpacity="0.9" />
        <polygon points="150,150 245,198 245,326 150,278" strokeOpacity="0.9" />
        <polygon points="245,198 380,156 380,284 245,326" strokeOpacity="0.9" />
        {/* Inner opening (top grate cutout) */}
        <polygon points="184,152 280,122 346,154 250,184" strokeOpacity="0.55" />
        {/* Slotted grate bars */}
        <line x1="205" y1="145" x2="271" y2="177" strokeOpacity="0.38" />
        <line x1="227" y1="138" x2="293" y2="170" strokeOpacity="0.38" />
        <line x1="249" y1="131" x2="315" y2="163" strokeOpacity="0.38" />
        <line x1="269" y1="125" x2="335" y2="157" strokeOpacity="0.38" />
        {/* Hidden interior dashed corners */}
        <line x1="285" y1="108" x2="285" y2="236" strokeDasharray="4 4" strokeOpacity="0.4" />
        <line x1="150" y1="278" x2="285" y2="236" strokeDasharray="4 4" strokeOpacity="0.4" />
        <line x1="285" y1="236" x2="380" y2="284" strokeDasharray="4 4" strokeOpacity="0.4" />
        {/* Precast pipe knockout ellipse on right face */}
        <ellipse cx="312" cy="236" rx="26" ry="33" transform="skewY(-17) translate(0, 96)" strokeOpacity="0.7" />
        <ellipse cx="312" cy="236" rx="17" ry="22" transform="skewY(-17) translate(0, 96)" strokeDasharray="3 3" strokeOpacity="0.45" />
        {/* Dimension lines & snap nodes */}
        <line x1="150" y1="350" x2="245" y2="398" strokeOpacity="0.45" />
        <line x1="150" y1="336" x2="150" y2="358" strokeOpacity="0.45" />
        <line x1="245" y1="384" x2="245" y2="406" strokeOpacity="0.45" />
        <line x1="245" y1="398" x2="380" y2="356" strokeOpacity="0.45" />
        <line x1="380" y1="342" x2="380" y2="364" strokeOpacity="0.45" />
        <circle cx="150" cy="150" r="3" fill="#C90B17" stroke="none" fillOpacity="0.65" />
        <circle cx="245" cy="198" r="3" fill="#C90B17" stroke="none" fillOpacity="0.55" />
        <circle cx="380" cy="156" r="2.5" fill="currentColor" stroke="none" fillOpacity="0.5" />
        {/* Tiny CAD callout label */}
        <text x="160" y="388" fill="currentColor" stroke="none" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2" opacity="0.7">
          48&quot; × 36&quot; CB
        </text>
        <text x="292" y="392" fill="currentColor" stroke="none" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2" opacity="0.7">
          6&quot; WALL · HL-93
        </text>
      </svg>

      {/* Center-top precast manhole concentric section + coordinate crosshair */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        className="pointer-events-none hidden md:block absolute left-[34%] -top-12 z-0 h-[23rem] w-[23rem] text-white/[0.07] pe-bp-float"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <circle cx="180" cy="180" r="142" strokeOpacity="0.45" />
        <circle cx="180" cy="180" r="118" strokeDasharray="5 5" strokeOpacity="0.55" />
        <circle cx="180" cy="180" r="88" strokeOpacity="0.6" />
        <circle cx="180" cy="180" r="52" strokeOpacity="0.75" />
        {/* Eccentric cone ring offset */}
        <circle cx="198" cy="168" r="28" stroke="#C90B17" strokeOpacity="0.38" />
        {/* Square bolt flange framing */}
        <rect x="64" y="64" width="232" height="232" strokeOpacity="0.22" />
        <rect x="92" y="92" width="176" height="176" strokeDasharray="2 6" strokeOpacity="0.3" />
        {/* Centerline crosshair axes */}
        <line x1="18" y1="180" x2="342" y2="180" strokeDasharray="10 5 2 5" strokeOpacity="0.5" />
        <line x1="180" y1="18" x2="180" y2="342" strokeDasharray="10 5 2 5" strokeOpacity="0.5" />
        {/* Corner snap brackets */}
        <path d="M52 72 V52 H72" strokeOpacity="0.65" />
        <path d="M288 52 H308 V72" strokeOpacity="0.65" />
        <path d="M308 288 V308 H288" strokeOpacity="0.65" />
        <path d="M72 308 H52 V288" strokeOpacity="0.65" />
        <text x="192" y="84" fill="currentColor" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2" opacity="0.75">
          ∅ 48&quot; ID · ASTM C478
        </text>
      </svg>

      {/* Right-edge floating square CAD boxes & datum ruler ticks */}
      <svg
        aria-hidden="true"
        viewBox="0 0 340 420"
        className="pointer-events-none hidden md:block absolute -right-8 top-10 z-0 h-[28rem] w-[22rem] text-white/[0.08]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        {/* Layered interlocking precast square modules */}
        <rect x="130" y="28" width="110" height="110" strokeOpacity="0.45" />
        <rect x="150" y="48" width="110" height="110" strokeDasharray="3 4" strokeOpacity="0.32" />
        <rect x="196" y="186" width="84" height="84" strokeOpacity="0.4" />
        <rect x="210" y="200" width="56" height="56" stroke="#C90B17" strokeOpacity="0.28" />
        {/* Diagonal bracing cross */}
        <line x1="130" y1="28" x2="240" y2="138" strokeOpacity="0.2" />
        <line x1="240" y1="28" x2="130" y2="138" strokeOpacity="0.2" />
        {/* Far-right elevation datum scale ticks */}
        <line x1="308" y1="20" x2="308" y2="390" strokeOpacity="0.45" />
        <path
          d="M298 40 H308 M302 60 H308 M302 80 H308 M302 100 H308 M294 120 H308 M302 140 H308 M302 160 H308 M302 180 H308 M294 200 H308 M302 220 H308 M302 240 H308 M302 260 H308 M294 280 H308 M302 300 H308 M302 320 H308 M302 340 H308 M298 360 H308"
          strokeOpacity="0.55"
        />
        {/* Bottom-right precast step/retaining block corner motif */}
        <polygon points="158,332 230,308 282,334 210,358" strokeOpacity="0.65" />
        <polygon points="158,332 210,358 210,398 158,372" strokeOpacity="0.65" />
        <polygon points="210,358 282,334 282,374 210,398" strokeOpacity="0.65" />
        <circle cx="240" cy="138" r="2.5" fill="#C90B17" stroke="none" fillOpacity="0.65" />
        <circle cx="196" cy="186" r="2.5" fill="currentColor" stroke="none" fillOpacity="0.55" />
      </svg>

      {/* Ultra-subtle floating square outline accents (crisp geometric depth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-[41%] bottom-6 z-0 w-16 h-16 rounded-[0.1875rem] border border-white/[0.08]"
      >
        <div className="absolute -top-[1px] -left-[1px] w-2.5 h-2.5 border-t border-l border-[#C90B17]/60" />
        <div className="absolute -bottom-[1px] -right-[1px] w-2.5 h-2.5 border-b border-r border-white/35" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-10 top-14 z-0 w-10 h-10 rounded-[0.125rem] border border-white/[0.08] rotate-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute right-[44%] top-[24%] z-0 w-2 h-2 rounded-full bg-[#C90B17]/70 animate-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-[24%] top-[16%] z-0 w-1.5 h-1.5 rounded-full bg-white/35"
      />

      {/* Top Slim Plant Telemetry Strip */}
      <div className="relative z-10 border-b border-white/10 bg-[#001833]/75">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 py-1.5 flex items-center justify-between gap-4 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-white/75">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-white font-bold shrink-0">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inset-0 bg-[#C90B17] rounded-full animate-ping opacity-80" />
                <span className="relative w-1.5 h-1.5 bg-[#C90B17] rounded-full" />
              </span>
              {COMPANY.name}
            </span>
            <span className="hidden sm:inline text-white/25">|</span>
            <span className="hidden sm:inline truncate">{COMPANY.address}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline text-white/65">ASTM C478 · C857 · HL-93</span>
            <span className="px-2 py-0.5 rounded-[0.1875rem] border border-[#C90B17]/40 bg-[#C90B17]/15 text-white font-bold">
              Active · 2026 Spec
            </span>
          </div>
        </div>
      </div>

      {/* Asymmetric Split Showcase (astro20.vercel.app layout rhythm in PE brand palette) */}
      <div className="relative z-10 max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-9">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
          {/* LEFT: Commanding Copy + 3-Stage Workflow Card */}
          <div className="md:col-span-5 space-y-4">
            <div className="pe-eyebrow-dark">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C90B17]" />
              50-State PE Desk · US &amp; Canada
            </div>

            <h1 className="font-display text-[2.3rem] sm:text-5xl md:text-[3.35rem] font-bold uppercase tracking-tight leading-[0.94]">
              <span className="block">Engineered</span>
              <span className="inline-block my-1 bg-[#C90B17] text-white px-3 py-0.5 rounded-[0.25rem] shadow-[0_0.5rem_1.5rem_rgba(201,11,23,0.3)]">
                Precast
              </span>
              <span className="block">Built To Spec.</span>
            </h1>

            {/* 3-word workflow selector */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight">
              {WORKFLOW_MODES.map((m, idx) => {
                const isCurr = idx === workflowIdx;
                return (
                  <button
                    key={m.code}
                    type="button"
                    onClick={() => selectSlide(m.defaultDeck)}
                    className={`relative pb-1 transition-colors cursor-pointer ${
                      isCurr ? 'text-white' : 'text-white/35 hover:text-white/75'
                    }`}
                  >
                    {m.word}
                    {isCurr && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#C90B17]" />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-lg">
              Precision-engineered catch basins, manholes, septic tanks, vaults, and steel formwork — backed by 50-state PE-stamped drawings and interactive 3D catalogs from one desk.
            </p>

            {/* Compact 3-Step Workflow Card */}
            <div className="rounded-[0.375rem] border border-white/12 bg-[#001833]/80 overflow-hidden">
              <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 font-mono text-[0.5625rem] uppercase tracking-[0.18em]">
                <span className="inline-flex items-center gap-1.5 text-white font-bold">
                  <span className={`w-1.5 h-1.5 rounded-full bg-[#C90B17] ${paused ? '' : 'animate-pulse'}`} />
                  Engineering Workflow
                </span>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[0.1875rem] border border-white/12 bg-white/[0.04] hover:bg-[#C90B17] text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  {paused ? <Play className="w-2.5 h-2.5" /> : <Pause className="w-2.5 h-2.5" />}
                  {paused ? 'Hold' : 'Auto'}
                </button>
              </div>
              <div className="grid grid-cols-3 divide-x divide-white/10">
                {WORKFLOW_MODES.map((m, idx) => {
                  const Icon = m.icon;
                  const isCurr = idx === workflowIdx;
                  return (
                    <button
                      key={m.code}
                      type="button"
                      onClick={() => selectSlide(m.defaultDeck)}
                      className={`p-2.5 text-left transition-colors cursor-pointer ${
                        isCurr
                          ? 'bg-[#C90B17] text-white'
                          : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-bold leading-none">{m.code}</span>
                        <Icon className="w-3.5 h-3.5 opacity-80" />
                      </div>
                      <div className="font-mono text-[0.5rem] font-bold uppercase tracking-wider mt-1.5">
                        {m.label}
                      </div>
                      <div className="text-[0.5625rem] opacity-75 truncate">{m.sublabel}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => onOpenQuote(null)}
                className="group inline-flex items-center gap-1.5 h-9 px-4 rounded-[0.25rem] bg-[#C90B17] hover:bg-white text-white hover:text-[#013366] font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer shadow-[0_0.375rem_1.25rem_rgba(201,11,23,0.28)]"
              >
                Request Quotation
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href="#calendar-flipbook"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[0.25rem] border border-white/20 bg-white/[0.08] hover:bg-white hover:text-[#013366] text-white font-mono text-[0.625rem] font-bold uppercase tracking-[0.12em] transition-colors"
              >
                <CalendarDays className="w-3.5 h-3.5" />
                Vertical Catalog
              </a>
              <a
                href="#flipbook"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[0.25rem] border border-white/15 bg-transparent hover:bg-white/10 text-white font-mono text-[0.625rem] font-bold uppercase tracking-[0.12em] transition-colors"
              >
                2-Page Flipbook
              </a>
            </div>
          </div>

          {/* RIGHT: Live 3D Steel Mold & Spec Stage */}
          <div className="md:col-span-7 space-y-2.5">
            <div className="rounded-[0.375rem] border border-white/12 bg-[#001833] shadow-[0_1rem_2.75rem_rgba(0,18,41,0.38)] overflow-hidden">
              {/* Top Stage Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-[#001833] border-b border-white/10 font-mono text-[0.5625rem]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`w-1.5 h-1.5 rounded-full bg-[#C90B17] shrink-0 ${paused ? '' : 'animate-pulse'}`} />
                  <span className="text-white font-bold uppercase tracking-wider truncate">
                    {active.code}
                  </span>
                  <span className="hidden sm:inline px-1.5 py-0.5 rounded-[0.1875rem] bg-[#013366] text-white/80 uppercase">
                    {active.resolution}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {/* 3D Motion / Spec Render Toggle */}
                  <div className="inline-flex rounded-[0.1875rem] border border-white/12 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setStageMode('3d')}
                      className={`px-2 py-1 uppercase font-bold cursor-pointer transition-colors ${
                        stageMode === '3d' ? 'bg-[#C90B17] text-white' : 'bg-[#013366]/60 text-white/65 hover:text-white'
                      }`}
                    >
                      3D Motion
                    </button>
                    <button
                      type="button"
                      onClick={() => setStageMode('spec')}
                      className={`px-2 py-1 uppercase font-bold cursor-pointer transition-colors ${
                        stageMode === 'spec' ? 'bg-[#C90B17] text-white' : 'bg-[#013366]/60 text-white/65 hover:text-white'
                      }`}
                    >
                      Render
                    </button>
                  </div>

                  <span className="hidden sm:inline text-white/65 font-bold">
                    {currentSec.toFixed(1)}s / {active.duration}
                  </span>

                  <div className="flex items-center rounded-[0.1875rem] border border-white/12 overflow-hidden divide-x divide-white/10">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous animation"
                      className="p-1.5 hover:bg-[#C90B17] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaused((p) => !p)}
                      aria-label={paused ? 'Play animation' : 'Pause animation'}
                      className="p-1.5 hover:bg-[#C90B17] transition-colors cursor-pointer"
                    >
                      {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={handleReplay}
                      aria-label="Replay animation"
                      className="p-1.5 hover:bg-[#C90B17] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next animation"
                      className="p-1.5 hover:bg-[#C90B17] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Main Stage Viewport */}
              <div className="relative bg-white aspect-[16/9] max-h-[21.5rem] w-full flex items-center justify-center overflow-hidden">
                <div className="pointer-events-none absolute top-3 left-3 z-10 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-[0.1875rem] font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-white bg-[#013366]">
                    {active.sheet}
                  </span>
                  <span className="hidden sm:inline px-2 py-0.5 rounded-[0.1875rem] font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-[#013366] bg-[#F4F8FC] border border-[#013366]/10">
                    {stageMode === '3d' ? '3D CAD Motion' : 'Isometric Render'}
                  </span>
                </div>
                <span className="pointer-events-none absolute top-3 right-3 z-10 px-2 py-0.5 rounded-[0.1875rem] font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-white bg-[#C90B17]">
                  {active.load}
                </span>

                {stageMode === '3d' && !liteMode ? (
                  <video
                    key={active.video}
                    ref={videoRef}
                    src={active.video}
                    poster={active.poster}
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    onTimeUpdate={handleTimeUpdate}
                    onEnded={next}
                    onClick={() => setPaused((p) => !p)}
                    className="w-full h-full object-contain cursor-pointer"
                  />
                ) : (
                  <img
                    src={active.poster}
                    alt={active.label}
                    className="max-h-[85%] max-w-[85%] object-contain pe-render-clean spread-enter"
                  />
                )}

                <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-[0.1875rem] font-mono text-[0.5625rem] font-bold uppercase text-[#013366] bg-[#F4F8FC]/95 border border-[#013366]/10">
                    MIX: {active.psi}
                  </span>
                  <span className="px-2 py-0.5 rounded-[0.1875rem] font-mono text-[0.5625rem] font-bold uppercase text-white bg-[#013366]">
                    {active.label}
                  </span>
                </div>

                {/* Subtle hairline playback progress */}
                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[0.125rem] bg-[#013366]/10 z-20">
                  <div
                    className="h-full bg-[#C90B17] transition-[width] duration-100 ease-linear"
                    style={{ width: `${stageMode === '3d' ? progress : 100}%` }}
                  />
                </div>
              </div>

              {/* Caption Footer */}
              <div className="px-3.5 py-2 bg-[#001833] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="text-[0.6875rem] text-white/80 leading-snug max-w-lg line-clamp-2">
                  {active.description}
                </p>
                <a
                  href="#catalog"
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-[0.25rem] bg-white hover:bg-[#C90B17] text-[#013366] hover:text-white font-mono text-[0.5625rem] font-bold uppercase tracking-wider transition-colors"
                >
                  Inspect Specs
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Bottom 3-Clip Selector Cards */}
            <div className="grid grid-cols-3 gap-2">
              {HERO_MODES.map((m, idx) => {
                const isCurr = idx === activeIndex;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => selectSlide(idx)}
                    className={`flex items-center gap-2 p-2 rounded-[0.25rem] border text-left transition-all cursor-pointer ${
                      isCurr
                        ? 'bg-[#002247] border-[#C90B17]/70 shadow-sm'
                        : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-[0.1875rem] bg-white p-0.5 shrink-0 flex items-center justify-center">
                      <img
                        src={m.poster}
                        alt={m.shortLabel}
                        className="max-h-full max-w-full object-contain pe-render-clean"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className={`font-mono text-[0.5rem] font-bold uppercase ${isCurr ? 'text-[#C90B17]' : 'text-white/50'}`}>
                        0{idx + 1} · {m.duration}
                      </div>
                      <div className={`font-display text-[0.6875rem] font-bold uppercase truncate ${isCurr ? 'text-white' : 'text-white/75'}`}>
                        {m.shortLabel}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Preload other MP4 clips quietly (skip inside embedded device previews) */}
      {!liteMode && (
        <div className="hidden" aria-hidden="true">
          {HERO_MODES.map((m, i) =>
            i !== activeIndex ? <video key={m.id} src={m.video} preload="metadata" muted /> : null
          )}
        </div>
      )}
    </section>
  );
}
