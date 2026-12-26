import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Eye,
  Grid3X3,
  Mail,
  MapPin,
  Maximize2,
  Minimize2,
  Pause,
  Phone,
  Play,
  Printer,
  ShieldCheck,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BOOK_SECTIONS, buildCatalogBook, buildSpreadIndices } from '../data/catalogBook';
import { COMPANY } from '../data/siteContent';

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
  if (layers <= 0) {
    return side === 'left'
      ? '-0.75rem 1.125rem 2.125rem rgba(0,24,51,0.45)'
      : '0.75rem 1.125rem 2.125rem rgba(0,24,51,0.45)';
  }
  const dir = side === 'left' ? -1 : 1;
  const parts = [];
  for (let i = 1; i <= layers; i++) {
    const offset = Number((dir * i * 0.125).toFixed(4));
    const color = i === layers ? '#013366' : i % 2 === 0 ? '#FFFFFF' : '#DCE5EF';
    parts.push(`${offset}rem 0 0 ${color}`);
  }
  const dropX = Number((dir * (layers * 0.125 + 0.625)).toFixed(4));
  parts.push(`${dropX}rem 1.375rem 2.625rem rgba(0, 24, 51, 0.5)`);
  return parts.join(', ');
}

function FrontCover({ onOpenBook }) {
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
      className="group relative w-full h-full min-h-[26.5rem] sm:min-h-[27.5rem] bg-[#013366] text-white flex flex-col justify-between p-5 sm:p-6 cursor-pointer select-none overflow-hidden pe-book-cover-shadow pe-corner-peel-right border-l-[1rem] border-l-[#C90B17]"
    >
      {/* Subtle architectural CAD grid on hardcover */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '2.25rem 2.25rem',
        }}
      />
      {/* Embossed red spine highlight */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#001833]/50 to-transparent" />

      {/* Top cover header */}
      <div className="relative z-10 flex items-start justify-between gap-4 border-b border-white/25 pb-3">
        <img
          src="/images/logo-light.png"
          alt="Precast Engineers"
          className="h-9 sm:h-10 w-auto object-contain"
        />
        <span className="px-2.5 py-1 bg-[#C90B17] text-white font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] shrink-0">
          2026 ED.
        </span>
      </div>

      {/* Title & Hero render plate */}
      <div className="relative z-10 my-3 flex-1 flex flex-col justify-center">
        <div className="font-mono text-[0.625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.28em] text-[#C90B17] bg-white px-2.5 py-1 w-fit">
          Master Product &amp; Engineering Catalog
        </div>
        <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight leading-[0.95] mt-2.5">
          Precast Concrete
          <br />
          <span className="text-white/85">Systems Manual</span>
        </h3>
        <p className="font-mono text-[0.6875rem] sm:text-xs text-white/75 uppercase tracking-wider mt-2">
          Catch Basins · Manholes · Septic · Trenches · Vaults
        </p>

        <div className="mt-4 bg-white p-3.5 sm:p-4 border-2 border-white flex items-center justify-between gap-4 shadow-[0.5rem_0.5rem_0_rgba(201,11,23,0.9)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <div className="space-y-1 text-[#013366]">
            <div className="font-mono text-[0.625rem] font-bold uppercase tracking-widest text-[#C90B17]">
              34 Pages · 24 Models
            </div>
            <div className="font-display text-base font-bold uppercase leading-tight">
              Specs &amp; CAD Drawing Sheets
            </div>
            <div className="font-mono text-[0.625rem] text-[#013366]/70 uppercase">
              Click Anywhere To Turn Page →
            </div>
          </div>
          <img
            src="/images/products/multi-riser-manhole-stack.jpg"
            alt="Precast Manhole Stack"
            className="w-20 h-20 sm:w-24 sm:h-24 object-contain pe-render-clean shrink-0"
          />
        </div>
      </div>

      {/* Bottom cover bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 pt-3 border-t border-white/25">
        <span className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-white/70">
          ASTM · AASHTO · ACI · CSA
        </span>
        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C90B17] group-hover:bg-white text-white group-hover:text-[#013366] font-mono text-[0.6875rem] font-bold uppercase tracking-wider transition-colors">
          Click To Open
          <ChevronRight className="w-4 h-4" />
        </span>
      </div>
    </div>
  );
}

function BackCover({ onOpenQuote, onJumpToPage }) {
  return (
    <div className="relative w-full h-full min-h-[26.5rem] sm:min-h-[27.5rem] bg-[#002247] text-white flex flex-col justify-between p-5 sm:p-6 overflow-hidden pe-book-cover-shadow pe-corner-peel-left border-r-[1rem] border-r-[#C90B17]">
      <div className="relative z-10 flex items-center justify-between border-b border-white/20 pb-3">
        <span className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.25em] text-[#C90B17]">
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
          className="h-10 sm:h-11 w-auto object-contain"
        />
        <p className="text-xs sm:text-sm text-white/80 leading-snug max-w-sm">
          Dedicated to empowering precast concrete producers across the United States and Canada with PE-stamped engineering, production shop drawings, and modular foundry systems.
        </p>

        <div className="space-y-1.5 font-mono text-xs border-t border-white/15 pt-3">
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-[#C90B17] shrink-0" />
            <span>{COMPANY.email}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-[#C90B17] shrink-0" />
            <span>{COMPANY.phone}</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-[#C90B17] shrink-0" />
            <span>{COMPANY.address}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenQuote(null);
          }}
          className="h-10 px-5 bg-[#C90B17] hover:bg-white text-white hover:text-[#013366] font-mono text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          Request Custom Quotation
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="relative z-10 pt-3 border-t border-white/20 flex items-center justify-between font-mono text-[0.625rem] text-white/60 uppercase">
        <span>© 2026 Precast Engineers™</span>
        <span>Click Left To Turn Back</span>
      </div>
    </div>
  );
}

function CharterPage() {
  return (
    <div className="w-full h-full min-h-[26.5rem] sm:min-h-[27.5rem] bg-[#F0F4F8] text-[#013366] flex flex-col justify-between p-5 sm:p-6 border border-[#013366]/15">
      <div>
        <div className="flex items-center justify-between pb-2.5 border-b-2 border-[#013366] font-mono text-[0.625rem] uppercase tracking-[0.2em]">
          <span className="font-bold text-[#C90B17]">Inside Cover · Notice</span>
          <span>PE-2026 · REV 04</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight mt-3 leading-tight">
          Empowering Precasters With One-Desk Engineering
        </h3>
        <p className="text-xs text-[#013366]/80 leading-snug mt-2">
          This 2026 technical catalog documents our 24 core precast concrete assemblies across five infrastructure product lines. All drawings and calculations are issued custom to project site loads, state DOT rules, and soil conditions — no static pricing is listed.
        </p>

        <div className="mt-3.5 space-y-1.5">
          {[
            ['Design Standards', 'ASTM C478 · C857 · C858 · C913 · C1227 · C1433'],
            ['Highway Loadings', 'AASHTO LRFD HL-93 · HS-20 · H-10'],
            ['Concrete Baseline', '4,500 – 5,500 PSI min. @ 28 days'],
            ['Drawing Formats', 'AutoCAD DWG · Signed PDF · Revit BIM · STEP'],
            ['PE Stamping Scope', 'All 50 US States & Canadian Provinces'],
          ].map(([k, v]) => (
            <div
              key={k}
              className="bg-white border border-[#013366]/15 px-3 py-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 font-mono text-[0.625rem]"
            >
              <span className="text-[#013366]/65 uppercase text-[0.5625rem]">{k}</span>
              <span className="font-bold text-[#013366] sm:text-right">{v}</span>
            </div>
          ))}
        </div>

        <div className="mt-3 p-2.5 bg-[#013366] text-white font-mono text-[0.625rem] flex items-center justify-between gap-2">
          <span className="uppercase tracking-wider">Tip: Click any page to turn it</span>
          <span className="text-[#C90B17] font-bold">← PREV | NEXT →</span>
        </div>
      </div>

      <div className="pt-2.5 border-t border-[#013366]/20 flex items-center justify-between font-mono text-[0.625rem] uppercase text-[#013366]/65">
        <span>Precast Engineers™ Manual</span>
        <span className="font-bold text-[#013366]">Page 02</span>
      </div>
    </div>
  );
}

function TocPage({ page, onJumpToPage }) {
  return (
    <div className="w-full h-full min-h-[26.5rem] sm:min-h-[27.5rem] bg-white text-[#013366] flex flex-col justify-between p-5 sm:p-6 border border-[#013366]/15">
      <div>
        <div className="flex items-center justify-between pb-2.5 border-b-2 border-[#013366] font-mono text-[0.625rem] uppercase tracking-[0.2em]">
          <span className="font-bold text-[#C90B17]">Catalog Index</span>
          <span>Contents</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight mt-2.5">
          Table of <span className="text-[#C90B17]">Contents</span>
        </h3>
        <p className="text-[0.6875rem] text-[#013366]/70 mt-0.5">
          Select any line to jump straight there — or click the page corner to flip ahead.
        </p>

        <div className="mt-3 border border-[#013366]/20 divide-y divide-[#013366]/15">
          {page.entries.map((ent) => (
            <button
              key={ent.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onJumpToPage(ent.startPage);
              }}
              className="group w-full px-3 py-2 flex items-center justify-between gap-3 text-left bg-white hover:bg-[#013366] hover:text-white transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-1.5 py-0.5 bg-[#C90B17] text-white font-mono text-[0.6875rem] font-bold shrink-0">
                  {ent.num}
                </span>
                <div className="min-w-0">
                  <div className="font-display text-xs sm:text-sm font-bold uppercase truncate">
                    {ent.title}
                  </div>
                  <div className="font-mono text-[0.5625rem] text-[#013366]/65 group-hover:text-white/75 truncate">
                    {ent.standard} · {ent.count} sheets
                  </div>
                </div>
              </div>
              <div className="font-mono text-[0.6875rem] font-bold shrink-0 flex items-center gap-1.5">
                <span className="text-[#013366]/55 group-hover:text-white/70">
                  p.{ent.startPage}–{ent.endPage}
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-[#C90B17] group-hover:text-white" />
              </div>
            </button>
          ))}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onJumpToPage(33);
            }}
            className="group w-full px-3 py-2 flex items-center justify-between gap-3 text-left bg-[#F0F4F8] hover:bg-[#C90B17] hover:text-white transition-colors cursor-pointer"
          >
            <div className="font-display text-xs font-bold uppercase">
              Engineering &amp; Quotation Request Guide
            </div>
            <span className="font-mono text-[0.6875rem] font-bold">p.33</span>
          </button>
        </div>
      </div>

      <div className="pt-2.5 border-t border-[#013366]/20 flex items-center justify-between font-mono text-[0.625rem] uppercase text-[#013366]/65">
        <span>2026 Master Catalog</span>
        <span className="font-bold text-[#013366]">Page 03</span>
      </div>
    </div>
  );
}

function SectionCoverPage({ page }) {
  const { section, unitCount, pageNo } = page;
  return (
    <div className="relative w-full h-full min-h-[26.5rem] sm:min-h-[27.5rem] bg-[#013366] text-white flex flex-col justify-between p-5 sm:p-6 overflow-hidden border border-[#013366]">
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-2 bg-[#C90B17]" />
      <div className="pointer-events-none absolute -right-4 -bottom-6 font-display text-[7.5rem] sm:text-[9rem] font-bold leading-none text-white/[0.06] select-none">
        {section.num}
      </div>

      <div className="relative z-10 flex items-center justify-between pb-2.5 border-b border-white/25 font-mono text-[0.625rem] uppercase tracking-[0.2em]">
        <span className="font-bold text-[#C90B17] bg-white px-2 py-0.5">Section {section.num}</span>
        <span>{unitCount} Product Sheets</span>
      </div>

      <div className="relative z-10 my-3 flex-1 flex flex-col justify-center">
        <div className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-white/75">
          {section.standard}
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-none mt-1.5">
          {section.title}
        </h3>
        <p className="text-xs text-white/80 leading-snug mt-2 max-w-md line-clamp-2">
          {section.description}
        </p>

        <div className="mt-3 bg-white p-2.5 flex items-center justify-center aspect-[16/8] max-h-[11rem] border-l-4 border-l-[#C90B17]">
          <img
            src={section.heroImage}
            alt={section.title}
            className="max-h-full max-w-full object-contain pe-render-clean"
          />
        </div>

        <div className="grid grid-cols-3 gap-1.5 mt-3">
          {section.highlights.map((h) => (
            <div
              key={h}
              className="px-2 py-1.5 bg-[#002247] border border-white/20 font-mono text-[0.5625rem] uppercase text-center font-bold flex items-center justify-center gap-1"
            >
              <Check className="w-3 h-3 text-[#C90B17] shrink-0" />
              <span className="leading-tight">{h}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 pt-3 border-t border-white/20 flex items-center justify-between font-mono text-[0.625rem] uppercase text-white/65">
        <span>Section Divider</span>
        <span className="font-bold text-white">Page {String(pageNo).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

function ProductDrawingSheet({ page, onOpenQuote, onViewProduct }) {
  const { product, dwgNo, sectionNum, sectionTitle, pageNo } = page;
  return (
    <div className="w-full h-full min-h-[26.5rem] sm:min-h-[27.5rem] bg-white text-[#013366] flex flex-col justify-between p-3 sm:p-4 border border-[#013366]/20">
      {/* Outer CAD drawing frame border */}
      <div className="flex-1 flex flex-col justify-between border-2 border-[#013366]/80 p-3 relative">
        {/* Blueprint micro corner ticks */}
        <span className="pointer-events-none absolute -top-1 -left-1 w-2.5 h-2.5 bg-[#C90B17]" />
        <span className="pointer-events-none absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[#013366]" />

        {/* Running title header */}
        <div>
          <div className="flex items-start justify-between gap-2 pb-2 border-b-2 border-[#013366]">
            <div className="min-w-0">
              <div className="font-mono text-[0.5625rem] font-bold uppercase tracking-[0.2em] text-[#C90B17]">
                SEC {sectionNum} · {sectionTitle}
              </div>
              <h4 className="font-display text-base sm:text-lg font-bold uppercase leading-tight mt-0.5 truncate">
                {product.name}
              </h4>
            </div>
            <div className="text-right shrink-0 font-mono">
              <span className="block px-2 py-0.5 bg-[#013366] text-white text-[0.625rem] font-bold uppercase">
                {product.code}
              </span>
              <span className="block text-[0.5625rem] text-[#013366]/65 mt-0.5 font-bold">{dwgNo}</span>
            </div>
          </div>

          {/* Drawing viewport with crisp CAD callouts */}
          <div className="relative my-2 bg-white border border-dashed border-[#013366]/25 p-2 aspect-[16/8] max-h-[10.5rem] w-full flex items-center justify-center">
            <span className="absolute top-1.5 left-2 px-1.5 py-0.5 bg-[#C90B17] text-white font-mono text-[0.5625rem] font-bold uppercase">
              {product.loadRating}
            </span>
            <span className="absolute top-1.5 right-2 px-1.5 py-0.5 bg-[#F0F4F8] border border-[#013366]/20 font-mono text-[0.5rem] font-bold uppercase text-[#013366]">
              ISO 3D · REV 04
            </span>
            <img
              src={product.image}
              alt={product.name}
              className="max-h-full max-w-full object-contain pe-render-clean"
            />
            <span className="absolute bottom-1.5 left-2 font-mono text-[0.5rem] font-bold uppercase text-[#013366]/65">
              DIM: {product.dimensions}
            </span>
            <span className="absolute bottom-1.5 right-2 font-mono text-[0.5rem] font-bold uppercase text-[#C90B17]">
              50-STATE PE READY
            </span>
          </div>

          <p className="text-[0.6875rem] sm:text-xs text-[#013366]/80 leading-relaxed line-clamp-2">
            {product.summary}
          </p>
        </div>

        {/* Authentic CAD Title-Block Spec Table (ZERO prices!) */}
        <div className="mt-3 space-y-2.5">
          <div className="border border-[#013366]/30 grid grid-cols-2 text-[0.625rem] font-mono">
            {[
              ['Governing Code', product.standard],
              ['Concrete Mix', product.strength],
              ['Wall Thickness', product.wallThickness],
              ['Pipe Ports', product.pipeRange],
            ].map(([k, v], i) => (
              <div
                key={k}
                className={`px-2.5 py-1.5 ${i % 2 === 0 ? 'border-r border-[#013366]/20' : ''} ${
                  i < 2 ? 'border-b border-[#013366]/20' : ''
                } ${i === 0 || i === 3 ? 'bg-[#F0F4F8]' : 'bg-white'}`}
              >
                <span className="block text-[0.5rem] uppercase text-[#013366]/55">{k}</span>
                <span className="font-bold text-[#013366] truncate block">{v}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#013366]/25">
            <span className="font-mono text-[0.5625rem] uppercase text-[#013366]/65 truncate">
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
                  className="inline-flex items-center gap-1 px-2 py-1.5 bg-white border border-[#013366] hover:bg-[#013366] text-[#013366] hover:text-white font-mono text-[0.5625rem] font-bold uppercase tracking-wider transition-colors cursor-pointer"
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
                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#C90B17] hover:bg-[#013366] text-white font-mono text-[0.5625rem] font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request Quote
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Running page footer */}
      <div className="pt-2 flex items-center justify-between font-mono text-[0.5625rem] uppercase text-[#013366]/60">
        <span>Precast Engineers™ · {dwgNo}</span>
        <span className="font-bold text-[#013366]">Page {String(pageNo).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

function QuoteGuidePage({ pageNo, onOpenQuote }) {
  return (
    <div className="w-full h-full min-h-[26.5rem] sm:min-h-[27.5rem] bg-[#F0F4F8] text-[#013366] flex flex-col justify-between p-5 sm:p-6 border border-[#013366]/15">
      <div>
        <div className="flex items-center justify-between pb-2.5 border-b-2 border-[#013366] font-mono text-[0.625rem] uppercase tracking-[0.2em]">
          <span className="font-bold text-[#C90B17]">Ordering &amp; Submittals</span>
          <span>RFQ Guide</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase leading-tight mt-3">
          Request Stamped Drawings &amp; Custom Quotes
        </h3>
        <p className="text-xs text-[#013366]/80 mt-1.5 leading-snug">
          We quote each precast package directly against your project plans, soil report, pipe inverts, and DOT specification — no guesswork pricing.
        </p>

        <div className="mt-3 space-y-1.5">
          {[
            ['01', 'Select Model Code', 'Reference any sheet code (e.g., CB-HD24, MH-EC48, ST-1500-2B) from this catalog.'],
            ['02', 'Share Project Scope', 'Include state DOT jurisdiction, quantity, burial depth, and pipe stub sizes.'],
            ['03', 'Receive Proposal', 'Written quotation & engineering schedule delivered within 24 business hours.'],
            ['04', 'PE-Stamped Release', 'Final DWG, PDF shop sheets, rebar schedules, and stamped calcs ready for pour.'],
          ].map(([n, t, d]) => (
            <div key={n} className="bg-white border border-[#013366]/15 p-2 flex items-start gap-2.5">
              <span className="w-6 h-6 bg-[#013366] text-white font-mono text-[0.6875rem] font-bold flex items-center justify-center shrink-0">
                {n}
              </span>
              <div>
                <div className="font-display text-xs font-bold uppercase">{t}</div>
                <div className="text-[0.625rem] text-[#013366]/75 leading-snug mt-0.5">{d}</div>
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
          className="mt-3 w-full h-9 bg-[#C90B17] hover:bg-[#013366] text-white font-mono text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4" />
          Open Quotation Form
        </button>
      </div>

      <div className="pt-3 border-t border-[#013366]/20 flex items-center justify-between font-mono text-[0.625rem] uppercase text-[#013366]/65">
        <span>Precast Engineers™</span>
        <span className="font-bold text-[#013366]">Page {String(pageNo).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

export default function FlipbookSection({ onOpenQuote, onViewProduct }) {
  const { pages, sectionStartPages } = useMemo(() => buildCatalogBook(), []);
  const spreads = useMemo(() => buildSpreadIndices(pages.length), [pages.length]);

  const [viewMode, setViewMode] = useState('spread'); // 'spread' | 'single'
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [singleIdx, setSingleIdx] = useState(0);
  const [showThumbs, setShowThumbs] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [autoplay, setAutoplay] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pageInput, setPageInput] = useState('1');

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
        return <FrontCover onOpenBook={() => jumpToPage(2)} />;
      case 'charter':
        return <CharterPage />;
      case 'toc':
        return <TocPage page={page} onJumpToPage={jumpToPage} />;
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

  return (
    <section
      id="flipbook"
      ref={containerRef}
      className={`w-full pe-grid-dark text-white border-b-4 border-[#C90B17] scroll-mt-24 ${
        isFullscreen ? 'fixed inset-0 z-[200] overflow-y-auto py-3' : 'py-6 sm:py-8 md:py-9'
      }`}
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Heading + Quick Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-white/20">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-[#C90B17]">
              <BookOpen className="w-4 h-4" />
              Interactive 3D Master Product Catalog
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight leading-none mt-1">
              Precast Catalog <span className="bg-[#C90B17] px-2 inline-block">Flipbook</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/80 mt-1 max-w-2xl">
              Click directly on the <strong className="text-white">right page</strong> to turn forward, the <strong className="text-white">left page</strong> to turn back, or swipe and scrub through all 34 CAD drawing pages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenQuote(activeProductForQuote)}
              className="h-10 px-4 bg-[#C90B17] hover:bg-white text-white hover:text-[#013366] font-mono text-[0.6875rem] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {activeProductForQuote ? `Quote ${activeProductForQuote.code}` : 'Request Quotation'}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="h-10 px-3.5 bg-[#002247] hover:bg-white/15 border border-white/25 font-mono text-[0.6875rem] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
          </div>
        </div>

        {/* Binder Section Bookmark Tabs */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[
            { id: 'cover', label: 'Cover', page: 1 },
            { id: 'index', label: 'Index', page: 3 },
            ...BOOK_SECTIONS.map((s) => ({
              id: s.id,
              label: `${s.num} · ${s.short}`,
              page: sectionStartPages[s.id],
            })),
            { id: 'contact', label: 'RFQ / Contact', page: 33 },
          ].map((tab) => {
            const active = activeSectionId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => jumpToPage(tab.page)}
                className={`px-2.5 py-1.5 font-mono text-[0.625rem] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#013366] border-white border-b-[0.1875rem] border-b-[#C90B17]'
                    : 'bg-[#002247] text-white/75 border-white/20 hover:border-[#C90B17] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* MAIN 3D HARDCOVER BOOK DESK STAGE */}
        <div
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          className="relative mt-3 bg-[#001833] border-2 border-white/25 px-3 sm:px-8 md:px-12 py-4 sm:py-5 overflow-hidden"
        >
          {/* Floating Left Edge Arrow */}
          <button
            type="button"
            disabled={!canPrev}
            onClick={goPrev}
            aria-label="Previous page"
            className={`hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-16 items-center justify-center border border-white/30 transition-colors ${
              canPrev
                ? 'bg-[#013366] hover:bg-[#C90B17] text-white cursor-pointer'
                : 'bg-[#002247]/40 text-white/25 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Floating Right Edge Arrow */}
          <button
            type="button"
            disabled={!canNext}
            onClick={goNext}
            aria-label="Next page"
            className={`hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-16 items-center justify-center border border-white/30 transition-colors ${
              canNext
                ? 'bg-[#013366] hover:bg-[#C90B17] text-white cursor-pointer'
                : 'bg-[#002247]/40 text-white/25 cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Top subtle interaction hint pill */}
          <div className="mb-2 flex items-center justify-between font-mono text-[0.625rem] uppercase tracking-[0.18em] text-white/60">
            <span>{canPrev ? '← Click Left Page: Prev' : 'Start of Catalog'}</span>
            <span className="hidden md:inline text-white/80 font-bold">
              {isSoloPage ? (currentPageNo === 1 ? 'Front Hardcover' : 'Back Hardcover') : `Spread: Pages ${activeIndices[0] + 1}–${activeIndices[1] + 1}`}
            </span>
            <span>{canNext ? 'Click Right Page: Next →' : 'End of Catalog'}</span>
          </div>

          {/* 3D Perspective Book Wrapper */}
          <div className="pe-book-stage flex justify-center overflow-x-auto pb-2">
            <div
              style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
              className={`relative transition-transform duration-200 ${
                turnAnim?.mode === 'cover' ? 'pe-cover-enter' : ''
              } ${
                isSoloPage
                  ? 'w-full max-w-[33.125rem]'
                  : 'w-full max-w-[70rem] grid grid-cols-1 md:grid-cols-2'
              }`}
            >
              {isSoloPage ? (
                <div
                  onClick={(e) => {
                    if (viewMode === 'single') handleSinglePageClick(e);
                    else if (currentPageNo === 1) goNext();
                    else goPrev();
                  }}
                  className={`relative ${canNext || canPrev ? 'cursor-pointer' : ''} ${
                    currentPageNo === pages.length ? 'pe-corner-peel-left' : 'pe-corner-peel-right'
                  }`}
                >
                  {renderPage(pages[activeIndices[0]])}

                  {/* Single-page turning leaf overlay */}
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
                  {/* Center hardcover spine hinge shadow */}
                  <div className="hidden md:flex flex-col justify-between py-6 pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[0.875rem] z-20 bg-gradient-to-r from-[#013366]/10 via-[#013366]/35 to-[#013366]/10">
                    {[0, 1, 2, 3].map((r) => (
                      <span key={r} className="w-full h-[0.125rem] bg-[#013366]/20" />
                    ))}
                  </div>

                  {/* LEFT PAGE — Click turns PREVIOUS */}
                  <div
                    onClick={goPrev}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && goPrev()}
                    aria-label={`Page ${activeIndices[0] + 1} — click to turn to previous page`}
                    style={{ boxShadow: buildPaperStackShadow(leftStackLayers, 'left') }}
                    className={`group relative select-none ${
                      canPrev ? 'cursor-pointer pe-corner-peel-left' : 'cursor-default'
                    }`}
                  >
                    {renderPage(pages[activeIndices[0]])}
                    {canPrev && (
                      <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute top-3 left-1/2 -translate-x-1/2 z-30 px-2.5 py-1 bg-[#013366]/92 text-white font-mono text-[0.5625rem] font-bold uppercase tracking-widest">
                        ← Turn Back
                      </span>
                    )}
                  </div>

                  {/* RIGHT PAGE — Click turns NEXT */}
                  <div
                    onClick={goNext}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && goNext()}
                    aria-label={`Page ${activeIndices[1] + 1} — click to turn to next page`}
                    style={{ boxShadow: buildPaperStackShadow(rightStackLayers, 'right') }}
                    className={`group relative select-none ${
                      canNext ? 'cursor-pointer pe-corner-peel-right' : 'cursor-default'
                    }`}
                  >
                    {renderPage(pages[activeIndices[1]])}
                    {canNext && (
                      <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute top-3 left-1/2 -translate-x-1/2 z-30 px-2.5 py-1 bg-[#C90B17]/95 text-white font-mono text-[0.5625rem] font-bold uppercase tracking-widest">
                        Turn Next →
                      </span>
                    )}
                  </div>

                  {/* REALISTIC 3D HINGED TURNING LEAF OVERLAY (Desktop 2-Page Spreads) */}
                  {turnAnim?.mode === 'spread' && (
                    <>
                      <div className="hidden md:block pointer-events-none absolute inset-0 bg-[#001833] z-30 pe-shadow-sweep" />
                      <div
                        key={`leaf-${turnAnim.dir}-${turnAnim.frontIdx}-${turnAnim.backIdx}`}
                        className={`hidden md:block pe-turning-leaf ${
                          turnAnim.dir === 'next' ? 'pe-turning-leaf--next' : 'pe-turning-leaf--prev'
                        }`}
                      >
                        <div className="pe-leaf-face border border-[#013366]/20">
                          {renderPage(pages[turnAnim.frontIdx])}
                        </div>
                        <div className="pe-leaf-face pe-leaf-face--back border border-[#013366]/20">
                          {renderPage(pages[turnAnim.backIdx])}
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Interactive Page Scrubber Slider */}
          <div className="mt-3 flex items-center gap-3">
            <span className="font-mono text-[0.625rem] font-bold text-white/65 shrink-0">01</span>
            <input
              type="range"
              min={1}
              max={pages.length}
              value={currentPageNo}
              onChange={(e) => jumpToPage(Number(e.target.value))}
              aria-label="Scrub catalog pages"
              className="flex-1 h-1.5 accent-[#C90B17] cursor-pointer"
            />
            <span className="font-mono text-[0.625rem] font-bold text-white/65 shrink-0">
              {pages.length}
            </span>
          </div>
        </div>

        {/* BOTTOM INDUSTRIAL FLIPBOOK TOOLBAR */}
        <div className="bg-[#002247] border-x-2 border-b-2 border-white/25 px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-3">
          {/* Pagination controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!canPrev}
              onClick={() => jumpToPage(1)}
              aria-label="First page"
              className="w-9 h-9 flex items-center justify-center bg-[#013366] border border-white/20 hover:bg-[#C90B17] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!canPrev}
              onClick={goPrev}
              aria-label="Previous spread"
              className="h-9 px-3 flex items-center gap-1 bg-[#013366] border border-white/20 hover:bg-[#C90B17] disabled:opacity-35 font-mono text-[0.6875rem] font-bold uppercase cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            <form onSubmit={handleInputSubmit} className="flex items-center gap-1.5 px-2 font-mono text-xs">
              <span className="text-white/60 uppercase text-[0.625rem]">Page</span>
              <input
                type="number"
                min={1}
                max={pages.length}
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                aria-label="Go to page number"
                className="w-12 h-8 text-center bg-white text-[#013366] font-bold border border-white focus:border-[#C90B17] focus:outline-none"
              />
              <span className="text-white/75">/ {pages.length}</span>
            </form>

            <button
              type="button"
              disabled={!canNext}
              onClick={goNext}
              aria-label="Next spread"
              className="h-9 px-3 flex items-center gap-1 bg-[#C90B17] hover:bg-white hover:text-[#013366] disabled:opacity-35 font-mono text-[0.6875rem] font-bold uppercase cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!canNext}
              onClick={() => jumpToPage(pages.length)}
              aria-label="Last page"
              className="w-9 h-9 flex items-center justify-center bg-[#013366] border border-white/20 hover:bg-[#C90B17] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right tools */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowThumbs((v) => !v)}
              className={`h-9 px-3 flex items-center gap-1.5 border font-mono text-[0.625rem] font-bold uppercase cursor-pointer transition-colors ${
                showThumbs
                  ? 'bg-[#C90B17] border-[#C90B17] text-white'
                  : 'bg-[#013366] border-white/20 hover:border-white text-white'
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5" />
              Pages
            </button>

            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'spread' ? 'single' : 'spread'))}
              className="hidden md:inline-flex h-9 px-3 items-center bg-[#013366] border border-white/20 hover:border-white font-mono text-[0.625rem] font-bold uppercase cursor-pointer"
            >
              {viewMode === 'spread' ? '2-Page Spread' : 'Single Page'}
            </button>

            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              aria-label={soundOn ? 'Mute page flip sound' : 'Enable page flip sound'}
              title={soundOn ? 'Page flip sound ON' : 'Page flip sound OFF'}
              className={`w-9 h-9 flex items-center justify-center border cursor-pointer transition-colors ${
                soundOn
                  ? 'bg-[#013366] border-white/20 hover:bg-[#C90B17]'
                  : 'bg-[#001833] border-white/15 text-white/45 hover:text-white'
              }`}
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <div className="hidden sm:flex items-center border border-white/20 bg-[#013366]">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.1).toFixed(1))))}
                aria-label="Zoom out"
                className="w-8 h-9 flex items-center justify-center hover:bg-[#C90B17] cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 font-mono text-[0.625rem] font-bold">{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.1).toFixed(1))))}
                aria-label="Zoom in"
                className="w-8 h-9 flex items-center justify-center hover:bg-[#C90B17] cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setAutoplay((a) => !a)}
              aria-label={autoplay ? 'Pause autoplay' : 'Start autoplay'}
              className={`h-9 px-3 flex items-center gap-1.5 border font-mono text-[0.625rem] font-bold uppercase cursor-pointer transition-colors ${
                autoplay ? 'bg-[#C90B17] border-[#C90B17]' : 'bg-[#013366] border-white/20 hover:border-white'
              }`}
            >
              {autoplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{autoplay ? 'Stop' : 'Auto'}</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen catalog'}
              className="w-9 h-9 flex items-center justify-center bg-[#013366] border border-white/20 hover:bg-[#C90B17] cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Collapsible Thumbnail Sheet Strip */}
        {showThumbs && (
          <div className="bg-[#001833] border-x-2 border-b-2 border-white/25 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] text-white/75">
                All {pages.length} Catalog Pages — Click to Jump
              </span>
              <button
                type="button"
                onClick={() => setShowThumbs(false)}
                className="text-white/60 hover:text-white cursor-pointer"
                aria-label="Close thumbnails"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-2 max-h-[16.25rem] overflow-y-auto pr-1">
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
                    className={`flex flex-col border transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#C90B17] bg-[#C90B17]'
                        : 'border-white/20 bg-white hover:border-[#C90B17]'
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
                        <span className="font-mono text-[0.5625rem] font-bold text-[#013366]">TOC</span>
                      )}
                    </div>
                    <div
                      className={`px-1 py-0.5 font-mono text-[0.5rem] font-bold uppercase text-center truncate w-full ${
                        isActive ? 'bg-[#C90B17] text-white' : 'bg-[#002247] text-white/80'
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
    </section>
  );
}
