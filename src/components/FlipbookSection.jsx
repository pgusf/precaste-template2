import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  BookText,
  Box,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Eye,
  Grid2X2,
  List,
  Mail,
  MapPin,
  Maximize2,
  Minimize2,
  Pause,
  PenTool,
  Phone,
  Play,
  Printer,
  ShieldCheck,
  Truck,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BOOK_SECTIONS, buildCatalogBook, buildSpreadIndices } from '../data/catalogBook';
import { COMPANY } from '../data/siteContent';

const SECTION_TAB_LABELS = {
  'catch-basins': 'Catch basins',
  manholes: 'Manholes',
  septic: 'Septic',
  trench: 'Trenches',
  vaults: 'Vaults',
};

// Subtle synthesized paper-rustle sound (offline, zero audio assets needed)
function playPageFlipSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const duration = 0.19;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.18;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(650, ctx.currentTime + duration);
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
    noise.onended = () => ctx.close();
  } catch {
    // ignore if browser blocks audio
  }
}

function buildPaperStackShadow(layers, side) {
  const dir = side === 'left' ? -1 : 1;
  const activeLayers = Math.max(3, Math.min(6, layers || 4));
  const parts = [];
  for (let i = 1; i <= activeLayers; i++) {
    const offset = Number((dir * i * 0.11).toFixed(4));
    const color =
      i === activeLayers ? '#002561' : i % 2 === 0 ? '#FFFFFF' : '#D5DFE9';
    parts.push(`${offset}rem 0.04rem 0 ${color}`);
  }
  const boardEdge = Number((dir * (activeLayers * 0.11 + 0.12)).toFixed(4));
  parts.push(`${boardEdge}rem 0.12rem 0 rgba(0, 37, 97, 0.88)`);
  const dropX = Number((dir * 0.55).toFixed(4));
  parts.push(`${dropX}rem 1rem 1.85rem -0.35rem rgba(0, 37, 97, 0.18)`);
  parts.push(`0 0.25rem 0.65rem rgba(0, 37, 97, 0.08)`);
  return parts.join(', ');
}

function FrontCover({ onOpenBook, productCount, sectionCount, totalPages }) {
  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onOpenBook();
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpenBook()}
      aria-label="Open Precast Engineers 2026 Product Catalog"
      className="group relative w-full h-full min-h-[24rem] md:min-h-0 bg-white text-white flex flex-col justify-between cursor-pointer select-none overflow-hidden pe-corner-peel-right"
    >
      {/* Navy blueprint top zone + diagonal crimson slash band */}
      <div
        className="pointer-events-none absolute inset-0 bg-[#00317e]"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 45.5%, 0 67.5%)' }}
      >
        <div
          className="absolute inset-0 opacity-100"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.065) 1px, transparent 1px)',
            backgroundSize: '1.6rem 1.6rem',
          }}
        />
        {/* Faint engineering CAD manhole wireframe arc */}
        <svg
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
          className="absolute right-[-1.5rem] bottom-[26%] w-[14rem] h-[14rem] opacity-[0.12]"
        >
          <circle cx="120" cy="120" r="88" stroke="white" strokeWidth="1" />
          <circle cx="120" cy="120" r="66" stroke="white" strokeWidth="1" strokeDasharray="5 4" />
          <circle cx="120" cy="120" r="42" stroke="white" strokeWidth="1" />
          <line x1="120" y1="16" x2="120" y2="224" stroke="white" strokeWidth="0.75" />
          <line x1="16" y1="120" x2="224" y2="120" stroke="white" strokeWidth="0.75" />
          <path d="M56 172 L184 68" stroke="white" strokeWidth="0.75" />
        </svg>
      </div>

      {/* Crisp crimson diagonal stripe */}
      <div
        className="pointer-events-none absolute inset-0 bg-[#006EF1]"
        style={{ clipPath: 'polygon(0 67.5%, 100% 45.5%, 100% 47.7%, 0 69.7%)' }}
      />

      {/* Soft floor fade right behind product group */}
      <div
        className="pointer-events-none absolute left-[6%] right-[6%] bottom-[10%] h-[2.5rem]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,37,97,0.12) 0%, rgba(0,37,97,0.04) 48%, transparent 74%)',
        }}
      />

      {/* Subtle right spine crease gradient into center fold */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-7 z-40 bg-gradient-to-l from-[#002561]/16 via-[#002561]/5 to-transparent" />

      {/* Top cover header */}
      <div className="relative z-20 flex items-center justify-between gap-4 px-5 pt-4 sm:pt-4.5">
        <img
          src="/images/logo-light.png"
          alt="Precast Engineers"
          className="h-8 sm:h-9 w-auto object-contain"
        />
        <span className="text-[0.5625rem] sm:text-[0.625rem] font-semibold uppercase tracking-[0.15em] text-white/90 shrink-0">
          2026 Edition
        </span>
      </div>

      {/* Cover title block */}
      <div className="relative z-20 px-5 pt-3 sm:pt-4">
        <div className="text-[0.55rem] sm:text-[0.6rem] font-medium uppercase tracking-[0.18em] text-white/75">
          Product &amp; Engineering Catalog
        </div>
        <h3 className="text-[1.4rem] sm:text-[1.7rem] md:text-[1.85rem] font-bold uppercase tracking-[-0.02em] leading-[1.03] text-white mt-1">
          Precast Concrete
          <br />
          Systems Manual
        </h3>
      </div>

      {/* Four real transparent DOT precast renders floating across diagonal */}
      <div className="relative z-20 flex-1 w-full min-h-[10rem]">
        <img
          src="/images/flipbook-cover/mi-mh1-r1g.png"
          alt="Cone-top precast manhole MI-MH1-R1G"
          className="pointer-events-none absolute left-[44%] bottom-[27%] w-[20%] max-h-[82%] object-contain z-10 drop-shadow-[0_0.55rem_0.65rem_rgba(0,37,97,0.16)] transition-transform duration-300 group-hover:-translate-y-0.5"
        />
        <img
          src="/images/flipbook-cover/oh-cb6.png"
          alt="Grated catch basin OH-CB6"
          className="pointer-events-none absolute left-[6%] bottom-[8%] w-[28%] max-h-[78%] object-contain z-20 drop-shadow-[0_0.6rem_0.75rem_rgba(0,37,97,0.18)] transition-transform duration-300 group-hover:-translate-x-0.5"
        />
        <img
          src="/images/flipbook-cover/mi-mhb2-r4e.png"
          alt="Square-base manhole MI-MHB2-R4E"
          className="pointer-events-none absolute right-[5%] bottom-[10%] w-[29%] max-h-[82%] object-contain z-20 drop-shadow-[0_0.6rem_0.75rem_rgba(0,37,97,0.18)] transition-transform duration-300 group-hover:translate-x-0.5"
        />
        <img
          src="/images/flipbook-cover/tx-c2.png"
          alt="Slotted curb inlet TX-C2"
          className="pointer-events-none absolute left-[28%] bottom-[2%] w-[40%] max-h-[68%] object-contain z-30 drop-shadow-[0_0.65rem_0.85rem_rgba(0,37,97,0.2)] transition-transform duration-300 group-hover:translate-y-[-0.125rem]"
        />
      </div>

      {/* Bottom white KPI row */}
      <div className="relative z-30 flex items-center justify-between px-5 pb-3 pt-1.5 text-[#00317e]">
        <div className="flex items-center gap-1.5 text-[0.5625rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.08em]">
          <span className="text-[#006EF1] font-bold tabular-nums">{productCount}</span>
          <span className="text-[#00317e]/80">Models</span>
        </div>
        <span className="h-3.5 w-px bg-[#00317e]/14" aria-hidden="true" />
        <div className="flex items-center gap-1.5 text-[0.5625rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.08em]">
          <span className="text-[#006EF1] font-bold tabular-nums">{sectionCount}</span>
          <span className="text-[#00317e]/80">Product Lines</span>
        </div>
        <span className="h-3.5 w-px bg-[#00317e]/14" aria-hidden="true" />
        <div className="flex items-center gap-1.5 text-[0.5625rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.08em]">
          <span className="text-[#006EF1] font-bold tabular-nums">{totalPages}</span>
          <span className="text-[#00317e]/80">CAD Sheets</span>
        </div>
      </div>
    </div>
  );
}

function BackCover({ onOpenQuote, onJumpToPage }) {
  return (
    <div className="relative w-full h-full min-h-[24rem] md:min-h-0 bg-[#002054] text-white flex flex-col justify-between p-4 sm:p-5 overflow-hidden pe-corner-peel-left">
      <div className="relative z-10 flex items-center justify-between pb-3">
        <span className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.25em] text-[#006EF1]">
          Back Cover · Engineering Desk
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onJumpToPage(1);
          }}
          className="font-mono text-[0.625rem] uppercase tracking-wider text-white/80 hover:text-white underline cursor-pointer"
        >
          Back to Front Cover
        </button>
      </div>

      <div className="relative z-10 my-auto space-y-4 py-3">
        <img
          src="/images/logo-light.png"
          alt="Precast Engineers"
          className="h-12 sm:h-[3.5rem] w-auto object-contain"
        />
        <p className="text-xs sm:text-sm text-white/80 leading-snug max-w-sm">
          Dedicated to empowering precast concrete producers across the United States and Canada with PE-stamped engineering, production shop drawings, and modular foundry systems.
        </p>

        <div className="space-y-1.5 font-mono text-xs pt-3">
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-[#006EF1] shrink-0" />
            <span>{COMPANY.email}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-[#006EF1] shrink-0" />
            <span>{COMPANY.phone}</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-[#006EF1] shrink-0" />
            <span>{COMPANY.address}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenQuote(null);
          }}
          className="h-10 px-5 bg-[#006EF1] hover:bg-white text-white hover:text-[#00317e] font-mono text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          Request Custom Quotation
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="relative z-10 pt-3 flex items-center justify-between font-mono text-[0.625rem] text-white/60 uppercase">
        <span>© 2026 Precast Engineers™</span>
        <span>Click Left To Turn Back</span>
      </div>
    </div>
  );
}

function CharterPage({ productCount }) {
  const rows = [
    { icon: BookOpen, label: 'Standards', value: 'ASTM C478, C857, C858, C913, C1227, C1433' },
    { icon: Truck, label: 'Highway loads', value: 'AASHTO LRFD HL-93, HS-20, H-10' },
    { icon: Box, label: 'Concrete strength', value: '4,500–5,500 psi min. at 28 days' },
    { icon: PenTool, label: 'Drawing formats', value: 'AutoCAD DWG, signed PDF, Revit BIM, STEP' },
    { icon: ShieldCheck, label: 'PE stamping', value: 'All 50 U.S. states and Canadian provinces' },
  ];

  return (
    <div className="relative w-full h-full min-h-[24rem] md:min-h-0 bg-white text-[#00317e] flex flex-col justify-between p-4 sm:p-5 md:px-6 md:py-4 overflow-hidden">
      {/* Subtle left spine shade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#002561]/14 via-[#002561]/4 to-transparent" />

      {/* Subtle resting dog-ear page curl bottom-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-6 h-6 bg-[linear-gradient(135deg,#ffffff_46%,#d9e3ee_50%,#eef3f8_100%)] shadow-[-0.125rem_-0.125rem_0.375rem_rgba(0,37,97,0.12)]"
      />

      <div className="relative z-10">
        {/* Eyebrow row */}
        <div className="flex items-center justify-between gap-3 text-[0.55rem] sm:text-[0.6rem] font-semibold uppercase tracking-[0.16em]">
          <span className="inline-flex items-center gap-2 text-[#006EF1]">
            <span className="w-4 h-[0.125rem] bg-[#006EF1] inline-block" aria-hidden="true" />
            Engineering Overview
          </span>
          <span className="text-[#00317e]/50 tabular-nums">PE-2026 &nbsp;/&nbsp; REV 04</span>
        </div>

        {/* Title */}
        <h3 className="text-[1.4rem] sm:text-[1.6rem] md:text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.06] text-[#00317e] mt-3 sm:mt-4">
          Engineering support
          <br />
          for precasters
        </h3>

        <p className="text-[0.6875rem] sm:text-[0.75rem] text-[#00317e]/65 leading-[1.48] mt-2 max-w-[26rem]">
          This catalog covers {productCount} precast assemblies across five product lines. We tailor drawings and calculations to project loads, state DOT requirements and soil conditions. Contact us for project pricing.
        </p>

        {/* Design Criteria table */}
        <div className="mt-3.5 sm:mt-4 border border-[#00317e]/10">
          <div className="bg-[#002561] px-3 py-1.5 flex items-center justify-between gap-2 text-[0.55rem] sm:text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-white">
            <span>Design Criteria</span>
            <span>Specifications</span>
          </div>
          <div className="divide-y divide-[#00317e]/8">
            {rows.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-white px-3.5 py-2 sm:py-2.5 flex items-center justify-between gap-3 text-[0.6875rem] sm:text-[0.75rem]"
              >
                <span className="inline-flex items-center gap-2 text-[#00317e]/65 shrink-0">
                  <Icon className="w-3.5 h-3.5 text-[#00317e]/45 shrink-0" strokeWidth={1.75} />
                  {label}
                </span>
                <span className="font-semibold text-[#00317e] text-right leading-snug">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 pt-2.5 mt-2 border-t border-[#00317e]/8 flex items-center justify-between text-[0.55rem] sm:text-[0.6rem] font-semibold uppercase tracking-[0.14em]">
        <span className="text-[#00317e]/65">Precast Engineers</span>
        <span className="text-[#006EF1] font-bold tabular-nums pr-4">02</span>
      </div>
    </div>
  );
}

function TocPage({ page, onJumpToPage, rfqPageNo }) {
  return (
    <div className="w-full h-full min-h-[24rem] md:min-h-0 bg-white text-[#00317e] flex flex-col justify-between p-4 sm:p-5 overflow-hidden">
      <div>
        <div className="flex items-center justify-between pb-2.5 font-mono text-[0.625rem] uppercase tracking-[0.2em]">
          <span className="font-bold text-[#006EF1]">Catalog Index</span>
          <span>Contents</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight mt-2.5">
          Table of <span className="text-[#006EF1]">Contents</span>
        </h3>
        <p className="text-[0.6875rem] text-[#00317e]/70 mt-0.5">
          Select any line to jump straight there — or click the page corner to flip ahead.
        </p>

        <div className="mt-3">
          {page.entries.map((ent) => (
            <button
              key={ent.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onJumpToPage(ent.startPage);
              }}
              className="group w-full px-3 py-2 flex items-center justify-between gap-3 text-left bg-white hover:bg-[#00317e] hover:text-white transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-1.5 py-0.5 bg-[#006EF1] text-white font-mono text-[0.6875rem] font-bold shrink-0">
                  {ent.num}
                </span>
                <div className="min-w-0">
                  <div className="font-display text-xs sm:text-sm font-bold uppercase truncate">
                    {ent.title}
                  </div>
                  <div className="font-mono text-[0.5625rem] text-[#00317e]/65 group-hover:text-white/75 truncate">
                    {ent.standard} · {ent.count} sheets
                  </div>
                </div>
              </div>
              <div className="font-mono text-[0.6875rem] font-bold shrink-0 flex items-center gap-1.5">
                <span className="text-[#00317e]/55 group-hover:text-white/70">
                  p.{ent.startPage}–{ent.endPage}
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-[#006EF1] group-hover:text-white" />
              </div>
            </button>
          ))}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onJumpToPage(rfqPageNo);
            }}
            className="group w-full px-3 py-2 flex items-center justify-between gap-3 text-left bg-[#F0F4F8] hover:bg-[#006EF1] hover:text-white transition-colors cursor-pointer"
          >
            <div className="font-display text-xs font-bold uppercase">
              Engineering &amp; Quotation Request Guide
            </div>
            <span className="font-mono text-[0.6875rem] font-bold">p.{rfqPageNo}</span>
          </button>
        </div>
      </div>

      <div className="pt-2.5 flex items-center justify-between font-mono text-[0.625rem] uppercase text-[#00317e]/65">
        <span>2026 Master Catalog</span>
        <span className="font-bold text-[#00317e]">Page 03</span>
      </div>
    </div>
  );
}

function SectionCoverPage({ page }) {
  const { section, unitCount, pageNo } = page;
  return (
    <div className="relative w-full h-full min-h-[24rem] md:min-h-0 bg-[#00317e] text-white flex flex-col justify-between p-4 sm:p-5 overflow-hidden">
      <div className="pointer-events-none absolute -right-4 -bottom-6 font-display text-[7.5rem] sm:text-[9rem] font-bold leading-none text-white/[0.06] select-none">
        {section.num}
      </div>

      <div className="relative z-10 shrink-0 flex items-center justify-between pb-2.5 font-mono text-[0.625rem] uppercase tracking-[0.2em]">
        <span className="font-bold text-[#006EF1] bg-white px-2 py-0.5">Section {section.num}</span>
        <span>{unitCount} Product Sheets</span>
      </div>

      <div className="relative z-10 my-2 flex-1 min-h-0 flex flex-col justify-center overflow-hidden">
        <div className="shrink-0 font-mono text-[0.625rem] uppercase tracking-[0.22em] text-white/75">
          {section.standard}
        </div>
        <h3 className="shrink-0 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-none mt-1.5">
          {section.title}
        </h3>
        <p className="shrink-0 text-xs text-white/80 leading-snug mt-2 max-w-md line-clamp-2">
          {section.description}
        </p>

        <div className="mt-3 bg-white p-3 flex-1 min-h-0 max-h-[13.5rem] flex items-center justify-center overflow-hidden">
          <img
            src={section.heroImage}
            alt={section.title}
            className="max-h-full max-w-full w-auto h-full object-contain pe-render-clean"
          />
        </div>

        <div className="shrink-0 grid grid-cols-3 gap-1.5 mt-3">
          {section.highlights.map((h) => (
            <div
              key={h}
              className="px-2 py-1.5 bg-[#002054] font-mono text-[0.5625rem] uppercase text-center font-bold flex items-center justify-center gap-1"
            >
              <Check className="w-3 h-3 text-[#006EF1] shrink-0" />
              <span className="leading-tight">{h}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 shrink-0 pt-2.5 flex items-center justify-between font-mono text-[0.625rem] uppercase text-white/65">
        <span>Section Divider</span>
        <span className="font-bold text-white">Page {String(pageNo).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

function ProductDrawingSheet({ page, onOpenQuote, onViewProduct }) {
  const { product, dwgNo, sectionNum, sectionTitle, pageNo } = page;
  return (
    <div className="w-full h-full min-h-[24rem] md:min-h-0 bg-white text-[#00317e] flex flex-col justify-between p-2.5 sm:p-3 overflow-hidden">
      {/* Subtle 1px CAD drawing frame */}
      <div className="flex-1 min-h-0 flex flex-col gap-2 border border-[#00317e]/12 rounded-[0.25rem] p-2.5 sm:p-3 relative overflow-hidden">
        {/* Running title header */}
        <div className="shrink-0 flex items-start justify-between gap-2 pb-2 border-b border-[#00317e]/10">
          <div className="min-w-0">
            <div className="font-mono text-[0.5625rem] font-bold uppercase tracking-[0.2em] text-[#006EF1]">
              SEC {sectionNum} · {sectionTitle}
            </div>
            <h4 className="font-display text-base sm:text-lg font-bold uppercase leading-tight mt-0.5 truncate">
              {product.name}
            </h4>
          </div>
          <div className="text-right shrink-0 font-mono">
            <span className="block px-2 py-0.5 bg-[#00317e] text-white text-[0.625rem] font-bold uppercase">
              {product.code}
            </span>
            <span className="block text-[0.5625rem] text-[#00317e]/65 mt-0.5 font-bold">{dwgNo}</span>
          </div>
        </div>

        {/* Drawing viewport with crisp CAD callouts */}
        <div className="relative bg-[#FAFCFF] border border-[#00317e]/8 rounded-[0.25rem] p-2 flex-1 min-h-0 max-h-[15.5rem] w-full flex items-center justify-center overflow-hidden">
          <span className="absolute top-1.5 left-2 px-1.5 py-0.5 bg-[#006EF1] text-white font-mono text-[0.5625rem] font-bold uppercase z-10">
            {product.loadRating}
          </span>
          <span className="absolute top-1.5 right-2 px-1.5 py-0.5 bg-[#F0F4F8] font-mono text-[0.5rem] font-bold uppercase text-[#00317e] z-10">
            ISO 3D · REV 04
          </span>
          <img
            src={product.image}
            alt={product.name}
            className="max-h-full max-w-full w-auto h-full object-contain pe-render-clean"
          />
          <span className="absolute bottom-1.5 left-2 font-mono text-[0.5rem] font-bold uppercase text-[#00317e]/65 z-10">
            DIM: {product.dimensions}
          </span>
          <span className="absolute bottom-1.5 right-2 font-mono text-[0.5rem] font-bold uppercase text-[#006EF1] z-10">
            50-STATE PE READY
          </span>
        </div>

        <p className="shrink-0 text-[0.6875rem] sm:text-xs text-[#00317e]/80 leading-[1.42] line-clamp-2">
          {product.summary}
        </p>

        {/* Authentic CAD Title-Block Spec Table (ZERO prices!) */}
        <div className="shrink-0 space-y-2">
          <div className="grid grid-cols-2 border border-[#00317e]/10 rounded-[0.25rem] overflow-hidden text-[0.625rem] font-mono">
            {[
              ['Governing Code', product.standard],
              ['Concrete Mix', product.strength],
              ['Wall Thickness', product.wallThickness],
              ['Pipe Ports', product.pipeRange],
            ].map(([k, v], i) => (
              <div
                key={k}
                className={`px-2.5 py-1.5 ${i % 2 === 0 ? 'border-r border-[#00317e]/8' : ''} ${
                  i < 2 ? 'border-b border-[#00317e]/8' : ''
                } ${i === 0 || i === 3 ? 'bg-[#F4F8FC]' : 'bg-white'}`}
              >
                <span className="block text-[0.5rem] uppercase text-[#00317e]/55">{k}</span>
                <span className="font-bold text-[#00317e] truncate block">{v}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#00317e]/8">
            <span className="font-mono text-[0.5625rem] uppercase text-[#00317e]/65 truncate">
              {product.drawingFormat} · No Public Price
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              {onViewProduct && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewProduct(product);
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1.5 rounded-[0.25rem] border border-[#00317e]/15 bg-white hover:bg-[#00317e] hover:border-[#00317e] text-[#00317e] hover:text-white font-mono text-[0.5625rem] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Eye className="w-3 h-3" />
                  Spec
                </button>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenQuote(product);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[0.25rem] bg-[#006EF1] hover:bg-[#00317e] text-white font-mono text-[0.5625rem] font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request Quote
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Running page footer */}
      <div className="shrink-0 pt-2 flex items-center justify-between font-mono text-[0.5625rem] uppercase text-[#00317e]/60">
        <span>Precast Engineers™ · {dwgNo}</span>
        <span className="font-bold text-[#00317e]">Page {String(pageNo).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

function QuoteGuidePage({ pageNo, onOpenQuote }) {
  return (
    <div className="w-full h-full min-h-[24rem] md:min-h-0 bg-[#F4F7FB] text-[#00317e] flex flex-col justify-between p-4 sm:p-5 overflow-hidden">
      <div>
        <div className="flex items-center justify-between pb-2.5 font-mono text-[0.625rem] uppercase tracking-[0.2em]">
          <span className="font-bold text-[#006EF1]">Ordering &amp; Submittals</span>
          <span>RFQ Guide</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase leading-tight mt-3">
          Request Stamped Drawings &amp; Custom Quotes
        </h3>
        <p className="text-xs text-[#00317e]/80 mt-1.5 leading-snug">
          We quote each precast package directly against your project plans, soil report, pipe inverts, and DOT specification — no guesswork pricing.
        </p>

        <div className="mt-3 space-y-1.5">
          {[
            ['01', 'Select Model Code', 'Reference any sheet code (e.g., CB-HD24, MH-EC48, ST-1500-2B) from this catalog.'],
            ['02', 'Share Project Scope', 'Include state DOT jurisdiction, quantity, burial depth, and pipe stub sizes.'],
            ['03', 'Receive Proposal', 'Written quotation & engineering schedule delivered within 24 business hours.'],
            ['04', 'PE-Stamped Release', 'Final DWG, PDF shop sheets, rebar schedules, and stamped calcs ready for pour.'],
          ].map(([n, t, d]) => (
            <div key={n} className="bg-white p-2 flex items-start gap-2.5">
              <span className="w-6 h-6 bg-[#00317e] text-white font-mono text-[0.6875rem] font-bold flex items-center justify-center shrink-0">
                {n}
              </span>
              <div>
                <div className="font-display text-xs font-bold uppercase">{t}</div>
                <div className="text-[0.625rem] text-[#00317e]/75 leading-snug mt-0.5">{d}</div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenQuote(null);
          }}
          className="mt-3 w-full h-9 bg-[#006EF1] hover:bg-[#00317e] text-white font-mono text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4" />
          Open Quotation Form
        </button>
      </div>

      <div className="pt-3 flex items-center justify-between font-mono text-[0.625rem] uppercase text-[#00317e]/65">
        <span>Precast Engineers™</span>
        <span className="font-bold text-[#00317e]">Page {String(pageNo).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

export default function FlipbookSection({ onOpenQuote, onViewProduct }) {
  const { pages, sectionStartPages } = useMemo(() => buildCatalogBook(), []);
  const spreads = useMemo(() => buildSpreadIndices(pages.length), [pages.length]);
  const productCount = useMemo(
    () => pages.filter((p) => p.kind === 'product').length,
    [pages]
  );
  const rfqPageNo = pages.length - 1;

  const [viewMode, setViewMode] = useState('spread'); // 'spread' | 'single'
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [singleIdx, setSingleIdx] = useState(0);
  const [showThumbs, setShowThumbs] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [autoplay, setAutoplay] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pageInput, setPageInput] = useState('1');
  const [isEditingInput, setIsEditingInput] = useState(false);

  // Realistic 3D turning leaf state
  // { dir: 'next' | 'prev', frontIdx: number, backIdx: number } | null
  const [turnAnim, setTurnAnim] = useState(null);
  const animTimerRef = useRef(null);
  const dragStartXRef = useRef(null);
  const containerRef = useRef(null);
  const sectionInViewRef = useRef(false);

  const activeIndices = viewMode === 'spread' ? spreads[spreadIdx] : [singleIdx];
  const isSoloPage = activeIndices.length === 1;
  const currentPageIdx = activeIndices[0];
  const currentPageNo = currentPageIdx + 1;
  const activeSectionId = pages[activeIndices[0]]?.sectionId;

  const canPrev = viewMode === 'spread' ? spreadIdx > 0 : singleIdx > 0;
  const canNext =
    viewMode === 'spread' ? spreadIdx < spreads.length - 1 : singleIdx < pages.length - 1;

  // Dynamic stacked page counts (thick on right at start, thick on left at end)
  const leftStackLayers = Math.min(6, Math.ceil((currentPageIdx / pages.length) * 6));
  const rightStackLayers = Math.min(
    6,
    Math.ceil(((pages.length - 1 - activeIndices[activeIndices.length - 1]) / pages.length) * 6)
  );

  useEffect(() => {
    setPageInput(String(currentPageNo));
  }, [currentPageNo]);

  // Responsive single page on mobile (< 768px); 2-page spread on all larger screens (>= 768px)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const applyMode = (isMobile) => {
      setViewMode(isMobile ? 'single' : 'spread');
    };
    applyMode(mq.matches);
    const onChange = (e) => applyMode(e.matches);
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  // Track visibility so arrow keys turn pages when user is looking at catalog
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        sectionInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Cleanup flip timer
  useEffect(() => {
    return () => {
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
    };
  }, []);

  const triggerTurn = useCallback(
    (dir, targetSpreadOrSingle) => {
      if (turnAnim) return;
      if (soundOn) playPageFlipSound();

      if (viewMode === 'spread') {
        const nextSpreadIdx = targetSpreadOrSingle;
        if (nextSpreadIdx === spreadIdx || nextSpreadIdx < 0 || nextSpreadIdx >= spreads.length) return;

        const currPair = spreads[spreadIdx];
        const destPair = spreads[nextSpreadIdx];

        // When moving between 2-page spreads, animate a real hinged leaf sweeping across the spine!
        if (currPair.length === 2 && destPair.length === 2) {
          const frontIdx = dir === 'next' ? currPair[1] : currPair[0];
          const backIdx = dir === 'next' ? destPair[0] : destPair[1];
          setTurnAnim({ dir, mode: 'spread', frontIdx, backIdx });
          setSpreadIdx(nextSpreadIdx);
          animTimerRef.current = setTimeout(() => setTurnAnim(null), 640);
        } else {
          // Cover open / back cover close transition
          setTurnAnim({ dir, mode: 'cover' });
          setSpreadIdx(nextSpreadIdx);
          animTimerRef.current = setTimeout(() => setTurnAnim(null), 420);
        }
        setSingleIdx(destPair[0]);
      } else {
        const nextIdx = targetSpreadOrSingle;
        if (nextIdx === singleIdx || nextIdx < 0 || nextIdx >= pages.length) return;
        setTurnAnim({ dir, mode: 'single', frontIdx: singleIdx, backIdx: nextIdx });
        setSingleIdx(nextIdx);
        const sp = spreads.findIndex((pair) => pair.includes(nextIdx));
        if (sp >= 0) setSpreadIdx(sp);
        animTimerRef.current = setTimeout(() => setTurnAnim(null), 540);
      }
    },
    [turnAnim, soundOn, viewMode, spreadIdx, singleIdx, spreads, pages.length]
  );

  const goPrev = useCallback(() => {
    if (!canPrev) return;
    if (viewMode === 'spread') triggerTurn('prev', spreadIdx - 1);
    else triggerTurn('prev', singleIdx - 1);
  }, [canPrev, viewMode, spreadIdx, singleIdx, triggerTurn]);

  const goNext = useCallback(() => {
    if (!canNext) return;
    if (viewMode === 'spread') triggerTurn('next', spreadIdx + 1);
    else triggerTurn('next', singleIdx + 1);
  }, [canNext, viewMode, spreadIdx, singleIdx, triggerTurn]);

  const jumpToPage = useCallback(
    (pageNo) => {
      const clamped = Math.max(1, Math.min(pages.length, Number(pageNo) || 1));
      const targetIdx = clamped - 1;
      const dir = targetIdx >= currentPageIdx ? 'next' : 'prev';
      if (viewMode === 'spread') {
        const sp = spreads.findIndex((pair) => pair.includes(targetIdx));
        if (sp >= 0) triggerTurn(dir, sp);
      } else {
        triggerTurn(dir, targetIdx);
      }
    },
    [pages.length, currentPageIdx, viewMode, spreads, triggerTurn]
  );

  // Autoplay page flipper
  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => {
      if (viewMode === 'spread') {
        const nxt = (spreadIdx + 1) % spreads.length;
        triggerTurn('next', nxt);
      } else {
        const nxt = (singleIdx + 1) % pages.length;
        triggerTurn('next', nxt);
      }
    }, 4500);
    return () => clearInterval(t);
  }, [autoplay, viewMode, spreadIdx, singleIdx, spreads.length, pages.length, triggerTurn]);

  // Keyboard arrow turning whenever catalog is visible or fullscreen
  useEffect(() => {
    const onKey = (e) => {
      if (!sectionInViewRef.current && !isFullscreen) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isFullscreen, goNext, goPrev]);

  // Fullscreen sync
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) await containerRef.current.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      // ignore
    }
  };

  // Drag / swipe handler on book stage
  const onPointerDown = (e) => {
    dragStartXRef.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(dx) > 60) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  // Handle direct click on single page (left 35% = prev, right 65% = next!)
  const handleSinglePageClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    if (relX < 0.35 && canPrev) goPrev();
    else if (canNext) goNext();
  };

  const activeProductForQuote =
    activeIndices.map((idx) => pages[idx]?.product).find(Boolean) || null;

  const renderPage = (page) => {
    if (!page) return null;
    switch (page.kind) {
      case 'cover':
        return (
          <FrontCover
            onOpenBook={() => (viewMode === 'spread' ? goNext() : jumpToPage(2))}
            productCount={productCount}
            sectionCount={BOOK_SECTIONS.length}
            totalPages={pages.length}
          />
        );
      case 'charter':
        return <CharterPage productCount={productCount} />;
      case 'toc':
        return <TocPage page={page} onJumpToPage={jumpToPage} rfqPageNo={rfqPageNo} />;
      case 'section-cover':
        return <SectionCoverPage page={page} />;
      case 'product':
        return (
          <ProductDrawingSheet
            page={page}
            onOpenQuote={onOpenQuote}
            onViewProduct={onViewProduct}
          />
        );
      case 'quote-guide':
        return <QuoteGuidePage pageNo={page.pageNo} onOpenQuote={onOpenQuote} />;
      case 'back-cover':
        return <BackCover onOpenQuote={onOpenQuote} onJumpToPage={jumpToPage} />;
      default:
        return null;
    }
  };

  const handleInputSubmit = (e) => {
    e.preventDefault();
    jumpToPage(pageInput);
  };

  const rangeProgress = pages.length > 1 ? ((currentPageNo - 1) / (pages.length - 1)) * 100 : 0;
  const pageReadout = isSoloPage
    ? String(currentPageNo)
    : `${activeIndices[0] + 1}–${activeIndices[activeIndices.length - 1] + 1}`;

  return (
    <section
      id="flipbook"
      ref={containerRef}
      className={`w-full bg-white text-[#00317e] border-b border-[#00317e]/10 scroll-mt-16 flex flex-col ${
        isFullscreen
          ? 'fixed inset-0 z-[200] h-screen py-4 overflow-hidden'
          : 'py-5 sm:py-6 md:py-5 md:h-[90vh] md:min-h-[40rem] md:overflow-hidden'
      }`}
    >
      <div className="relative w-full max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem] flex-1 min-h-0 flex flex-col">
        {/* Top editorial heading + actions */}
        <div className="shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#00317e]/10">
          <div>
            <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.15rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#00317e]">
              Precast Catalog <span className="text-[#006EF1]">Flipbook</span>
            </h2>
            <p className="text-[0.75rem] sm:text-[0.8125rem] text-[#00317e]/62 mt-0.5">
              Click the right page to go forward, the left to go back, or swipe.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="h-9 px-3.5 rounded-[0.25rem] border border-[#00317e]/18 bg-white hover:bg-[#F4F7FB] text-[#00317e] text-[0.75rem] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#00317e]/80" />
              Print
            </button>
            <button
              type="button"
              onClick={() => onOpenQuote(activeProductForQuote)}
              className="h-9 px-4 rounded-[0.25rem] bg-[#006EF1] hover:bg-[#0054BC] text-white text-[0.75rem] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              Request a quote
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile compact horizontal menu strip */}
        <div className="md:hidden shrink-0 pt-2.5 pb-2 border-b border-[#00317e]/10 flex items-center gap-4 overflow-x-auto">
          {[
            { id: 'cover', label: 'Cover', page: 1 },
            { id: 'index', label: 'Index', page: 3 },
            ...BOOK_SECTIONS.map((s) => ({
              id: s.id,
              label: `${s.num} ${SECTION_TAB_LABELS[s.id] || s.short}`,
              page: sectionStartPages[s.id],
            })),
            { id: 'contact', label: 'RFQ & contact', page: rfqPageNo },
          ].map((tab) => {
            const active = activeSectionId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => jumpToPage(tab.page)}
                className={`relative pb-1.5 text-[0.75rem] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#006EF1]' : 'text-[#00317e]/75'
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute left-0 right-0 bottom-0 h-[0.125rem] bg-[#006EF1]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Main Body: Side Contents Menu + Taller Open Book Stage */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-4 md:gap-6 mt-3 sm:mt-4">
          {/* Desktop Side Menu */}
          <aside className="hidden md:flex w-[12.75rem] shrink-0 flex-col justify-between border-r border-[#00317e]/10 pr-4 py-1">
            <div>
              <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-[#00317e]/10 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#00317e]/65">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" strokeWidth={1.8} />
                  Contents
                </span>
                <span className="tabular-nums text-[#00317e]/45">{pages.length} pp</span>
              </div>

              <nav aria-label="Catalog sections" className="space-y-0.5">
                {[
                  { id: 'cover', label: 'Cover', page: 1, icon: BookText },
                  { id: 'index', label: 'Index', page: 3, icon: List },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeSectionId === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => jumpToPage(tab.page)}
                      className={`w-full px-2.5 py-2 flex items-center justify-between gap-2 text-left text-[0.75rem] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#002561] text-white border-l-[0.2rem] border-[#006EF1]'
                          : 'text-[#00317e]/82 hover:bg-[#F4F7FB] hover:text-[#00317e] border-l-[0.2rem] border-transparent'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                        <span className="truncate">{tab.label}</span>
                      </span>
                      <span
                        className={`text-[0.625rem] tabular-nums shrink-0 ${
                          active ? 'text-white/75' : 'text-[#00317e]/40'
                        }`}
                      >
                        p.{tab.page}
                      </span>
                    </button>
                  );
                })}

                <div className="my-2 border-t border-[#00317e]/8" aria-hidden="true" />

                {BOOK_SECTIONS.map((s) => {
                  const active = activeSectionId === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => jumpToPage(sectionStartPages[s.id])}
                      className={`w-full px-2.5 py-2 flex items-center justify-between gap-2 text-left text-[0.75rem] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#002561] text-white border-l-[0.2rem] border-[#006EF1]'
                          : 'text-[#00317e]/82 hover:bg-[#F4F7FB] hover:text-[#00317e] border-l-[0.2rem] border-transparent'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <span
                          className={`text-[0.625rem] tabular-nums shrink-0 ${
                            active ? 'text-white/80' : 'text-[#00317e]/42'
                          }`}
                        >
                          {s.num}
                        </span>
                        <span className="truncate">{SECTION_TAB_LABELS[s.id] || s.short}</span>
                      </span>
                      <span
                        className={`text-[0.625rem] tabular-nums shrink-0 ${
                          active ? 'text-white/75' : 'text-[#00317e]/40'
                        }`}
                      >
                        p.{sectionStartPages[s.id]}
                      </span>
                    </button>
                  );
                })}

                <div className="my-2 border-t border-[#00317e]/8" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => jumpToPage(rfqPageNo)}
                  className={`w-full px-2.5 py-2 flex items-center justify-between gap-2 text-left text-[0.75rem] font-semibold transition-colors cursor-pointer ${
                    activeSectionId === 'contact'
                      ? 'bg-[#002561] text-white border-l-[0.2rem] border-[#006EF1]'
                      : 'text-[#00317e]/82 hover:bg-[#F4F7FB] hover:text-[#00317e] border-l-[0.2rem] border-transparent'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Mail className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                    <span className="truncate">RFQ &amp; contact</span>
                  </span>
                  <span
                    className={`text-[0.625rem] tabular-nums shrink-0 ${
                      activeSectionId === 'contact' ? 'text-white/75' : 'text-[#00317e]/40'
                    }`}
                  >
                    p.{rfqPageNo}
                  </span>
                </button>
              </nav>
            </div>

            <div className="pt-3 border-t border-[#00317e]/8 text-[0.625rem] text-[#00317e]/55 leading-relaxed px-2">
              Use <span className="font-semibold text-[#00317e]">←</span> /{' '}
              <span className="font-semibold text-[#00317e]">→</span> keys or click page edges to turn sheets.
            </div>
          </aside>

          {/* Right Column: Book Stage + Scrubber + Toolbar */}
          <div className="relative flex-1 min-w-0 min-h-0 flex flex-col">
            {/* Open White Book Stage */}
            <div
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              className="relative flex-1 min-h-0 px-0 sm:px-10 md:px-11 flex items-center justify-center"
            >
          {/* Floating Left Arrow */}
          <button
            type="button"
            disabled={!canPrev}
            onClick={goPrev}
            aria-label="Previous page"
            className={`hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-30 w-9 h-9 md:w-10 md:h-10 rounded-[0.2rem] border items-center justify-center transition-colors ${
              canPrev
                ? 'bg-white border-[#00317e]/18 text-[#00317e] hover:border-[#002561] hover:bg-[#F4F7FB] cursor-pointer'
                : 'bg-white border-[#00317e]/12 text-[#00317e]/30 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Floating Right Arrow */}
          <button
            type="button"
            disabled={!canNext}
            onClick={goNext}
            aria-label="Next page"
            className={`hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-30 w-9 h-9 md:w-10 md:h-10 rounded-[0.2rem] items-center justify-center transition-colors ${
              canNext
                ? 'bg-[#002561] hover:bg-[#006EF1] text-white cursor-pointer'
                : 'bg-[#002561]/25 text-white/60 cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* 3D Perspective Book Wrapper */}
          <div className="pe-book-stage w-full h-full min-h-0 flex items-center justify-center py-1">
            <div
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
              className={`relative transition-transform duration-200 md:h-full ${
                turnAnim?.mode === 'cover' ? 'pe-cover-enter' : ''
              } ${
                isSoloPage
                  ? 'w-full max-w-[30rem]'
                  : 'w-full max-w-[60rem] grid grid-cols-1 md:grid-cols-2 border-b-[0.1875rem] border-[#002561]/85'
              }`}
            >
              {isSoloPage ? (
                <div
                  onClick={(e) => {
                    if (viewMode === 'single') handleSinglePageClick(e);
                    else if (currentPageNo === 1) goNext();
                    else goPrev();
                  }}
                  style={{ boxShadow: buildPaperStackShadow(4, 'right') }}
                  className={`relative ${canNext || canPrev ? 'cursor-pointer' : ''} ${
                    currentPageNo === pages.length ? 'pe-corner-peel-left' : 'pe-corner-peel-right'
                  }`}
                >
                  {renderPage(pages[activeIndices[0]])}

                  {turnAnim?.mode === 'single' && (
                    <div
                      key={`single-${turnAnim.frontIdx}-${turnAnim.backIdx}`}
                      className={`pe-turning-leaf ${
                        turnAnim.dir === 'next'
                          ? 'pe-turning-leaf--single-next'
                          : 'pe-turning-leaf--single-prev'
                      }`}
                    >
                      <div className="pe-leaf-face">{renderPage(pages[turnAnim.frontIdx])}</div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Center book spine hinge crease */}
                  <div className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.25rem] z-30 bg-gradient-to-r from-transparent via-[#002561]/22 to-transparent" />
                  <div className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-px z-30 bg-[#002561]/28" />

                  {/* LEFT PAGE — Click turns PREVIOUS */}
                  <div
                    onClick={goPrev}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && goPrev()}
                    aria-label={`Page ${activeIndices[0] + 1} — click to turn to previous page`}
                    style={{ boxShadow: buildPaperStackShadow(leftStackLayers, 'left') }}
                    className={`group relative select-none md:h-full min-h-0 ${
                      canPrev ? 'cursor-pointer pe-corner-peel-left' : 'cursor-default'
                    }`}
                  >
                    {renderPage(pages[activeIndices[0]])}
                  </div>

                  {/* RIGHT PAGE — Click turns NEXT */}
                  <div
                    onClick={goNext}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && goNext()}
                    aria-label={`Page ${activeIndices[1] + 1} — click to turn to next page`}
                    style={{ boxShadow: buildPaperStackShadow(rightStackLayers, 'right') }}
                    className={`group relative select-none md:h-full min-h-0 ${
                      canNext ? 'cursor-pointer pe-corner-peel-right' : 'cursor-default'
                    }`}
                  >
                    {renderPage(pages[activeIndices[1]])}
                  </div>

                  {/* REALISTIC 3D HINGED TURNING LEAF OVERLAY (Desktop 2-Page Spreads) */}
                  {turnAnim?.mode === 'spread' && (
                    <>
                      <div className="hidden md:block pointer-events-none absolute inset-0 bg-[#002561]/20 z-30 pe-shadow-sweep" />
                      <div
                        key={`leaf-${turnAnim.dir}-${turnAnim.frontIdx}-${turnAnim.backIdx}`}
                        className={`hidden md:block pe-turning-leaf ${
                          turnAnim.dir === 'next' ? 'pe-turning-leaf--next' : 'pe-turning-leaf--prev'
                        }`}
                      >
                        <div className="pe-leaf-face">
                          {renderPage(pages[turnAnim.frontIdx])}
                        </div>
                        <div className="pe-leaf-face pe-leaf-face--back">
                          {renderPage(pages[turnAnim.backIdx])}
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Light Editorial Page Scrubber */}
        <div className="shrink-0 mt-3 flex items-center gap-3.5">
          <span className="text-[0.6875rem] font-semibold text-[#00317e] tabular-nums shrink-0">
            01
          </span>
          <input
            type="range"
            min={1}
            max={pages.length}
            value={currentPageNo}
            onChange={(e) => jumpToPage(Number(e.target.value))}
            aria-label="Scrub catalog pages"
            style={{
              background: `linear-gradient(to right, #006EF1 ${rangeProgress}%, #DCE4EE ${rangeProgress}%)`,
            }}
            className="pe-flip-range flex-1 cursor-pointer"
          />
          <span className="text-[0.6875rem] font-semibold text-[#00317e]/65 tabular-nums shrink-0">
            {pages.length}
          </span>
        </div>

        {/* Clean White Minimal Toolbar */}
        <div className="shrink-0 mt-2 pt-2.5 border-t border-[#00317e]/10 flex flex-wrap items-center justify-between gap-3">
          {/* Left group */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowThumbs((v) => !v)}
              className={`h-8 inline-flex items-center gap-1.5 text-[0.75rem] font-semibold transition-colors cursor-pointer ${
                showThumbs ? 'text-[#006EF1]' : 'text-[#00317e] hover:text-[#006EF1]'
              }`}
            >
              <Grid2X2 className="w-3.5 h-3.5" strokeWidth={1.8} />
              Pages
            </button>

            <span className="hidden md:inline-block h-4 w-px bg-[#00317e]/12" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'spread' ? 'single' : 'spread'))}
              className="hidden md:inline-flex h-8 items-center gap-1.5 text-[0.75rem] font-semibold text-[#00317e] hover:text-[#006EF1] transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" strokeWidth={1.8} />
              {viewMode === 'spread' ? 'Two-page view' : 'Single-page view'}
              <ChevronDown className="w-3.5 h-3.5 text-[#00317e]/55" />
            </button>
          </div>

          {/* Center pagination controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!canPrev}
              onClick={() => jumpToPage(1)}
              aria-label="First page"
              className="w-8 h-8 inline-flex items-center justify-center rounded-[0.2rem] text-[#00317e] hover:bg-[#F4F7FB] disabled:text-[#00317e]/25 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!canPrev}
              onClick={goPrev}
              aria-label="Previous spread"
              className="w-8 h-8 inline-flex items-center justify-center rounded-[0.2rem] text-[#00317e] hover:bg-[#F4F7FB] disabled:text-[#00317e]/25 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <form onSubmit={handleInputSubmit} className="flex items-center gap-2 px-1 text-[0.75rem]">
              <input
                type="text"
                inputMode="numeric"
                value={isEditingInput ? pageInput : pageReadout}
                onFocus={() => {
                  setIsEditingInput(true);
                  setPageInput(String(currentPageNo));
                }}
                onBlur={() => {
                  setIsEditingInput(false);
                }}
                onChange={(e) => setPageInput(e.target.value)}
                aria-label="Go to page number"
                className="w-12 h-8 text-center rounded-[0.2rem] border border-[#00317e]/18 bg-white text-[#00317e] font-semibold tabular-nums focus:outline-none focus:border-[#002561]"
              />
              <span className="text-[#00317e]/55 tabular-nums whitespace-nowrap">
                of {pages.length}
              </span>
            </form>

            <button
              type="button"
              disabled={!canNext}
              onClick={goNext}
              aria-label="Next spread"
              className="w-8 h-8 inline-flex items-center justify-center rounded-[0.2rem] bg-[#002561] hover:bg-[#006EF1] text-white disabled:bg-[#002561]/25 cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!canNext}
              onClick={() => jumpToPage(pages.length)}
              aria-label="Last page"
              className="w-8 h-8 inline-flex items-center justify-center rounded-[0.2rem] text-[#00317e] hover:bg-[#F4F7FB] disabled:text-[#00317e]/25 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right tools */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.1).toFixed(1))))}
                aria-label="Zoom out"
                className="w-7 h-8 inline-flex items-center justify-center rounded-[0.2rem] text-[#00317e] hover:bg-[#F4F7FB] cursor-pointer transition-colors"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-1 text-[0.75rem] font-semibold text-[#00317e] tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.1).toFixed(1))))}
                aria-label="Zoom in"
                className="w-7 h-8 inline-flex items-center justify-center rounded-[0.2rem] text-[#00317e] hover:bg-[#F4F7FB] cursor-pointer transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <span className="hidden sm:inline-block h-4 w-px bg-[#00317e]/12" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              aria-label={soundOn ? 'Mute page flip sound' : 'Enable page flip sound'}
              title={soundOn ? 'Page flip sound ON' : 'Page flip sound OFF'}
              className={`w-8 h-8 inline-flex items-center justify-center rounded-[0.2rem] hover:bg-[#F4F7FB] cursor-pointer transition-colors ${
                soundOn ? 'text-[#00317e]' : 'text-[#00317e]/35'
              }`}
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <span className="hidden sm:inline-block h-4 w-px bg-[#00317e]/12" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setAutoplay((a) => !a)}
              aria-label={autoplay ? 'Pause autoplay' : 'Start autoplay'}
              className={`h-8 px-2 inline-flex items-center gap-1.5 rounded-[0.2rem] text-[0.75rem] font-semibold hover:bg-[#F4F7FB] cursor-pointer transition-colors ${
                autoplay ? 'text-[#006EF1]' : 'text-[#00317e]'
              }`}
            >
              {autoplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{autoplay ? 'Pause' : 'Auto-flip'}</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen catalog'}
              className="w-8 h-8 inline-flex items-center justify-center rounded-[0.2rem] text-[#00317e] hover:bg-[#F4F7FB] cursor-pointer transition-colors"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Collapsible Light Thumbnail Sheet Strip */}
        {showThumbs && (
          <div className="md:absolute md:left-0 md:right-0 md:bottom-[3.25rem] md:z-40 mt-3 md:mt-0 bg-[#F4F7FB] border border-[#00317e]/12 rounded-[0.25rem] p-4 shadow-[0_1rem_2.5rem_rgba(0,37,97,0.16)]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#00317e]/75">
                All {pages.length} Catalog Pages — Click to Jump
              </span>
              <button
                type="button"
                onClick={() => setShowThumbs(false)}
                className="text-[#00317e]/60 hover:text-[#006EF1] cursor-pointer"
                aria-label="Close thumbnails"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-10 gap-2 max-h-[16.25rem] overflow-y-auto pr-1">
              {pages.map((p, idx) => {
                const isActive = activeIndices.includes(idx);
                return (
                  <button
                    key={p.pageNo}
                    type="button"
                    onClick={() => {
                      jumpToPage(p.pageNo);
                      setShowThumbs(false);
                    }}
                    className={`flex flex-col rounded-[0.2rem] overflow-hidden border transition-colors cursor-pointer bg-white ${
                      isActive
                        ? 'border-[#006EF1] shadow-xs'
                        : 'border-[#00317e]/12 hover:border-[#002561]'
                    }`}
                  >
                    <div className="h-12 p-1 bg-white flex items-center justify-center">
                      {p.thumbImage ? (
                        <img
                          src={p.thumbImage}
                          alt={p.thumbLabel}
                          className="max-h-full max-w-full object-contain pe-render-clean"
                        />
                      ) : (
                        <span className="text-[0.5625rem] font-bold text-[#00317e]">TOC</span>
                      )}
                    </div>
                    <div
                      className={`px-1 py-0.5 text-[0.5rem] font-semibold uppercase text-center truncate w-full ${
                        isActive ? 'bg-[#006EF1] text-white' : 'bg-[#002561] text-white/90'
                      }`}
                    >
                      p.{p.pageNo} · {p.thumbLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
          </div>
        </div>
      </div>
    </section>
  );
}
