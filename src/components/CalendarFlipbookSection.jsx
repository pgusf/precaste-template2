import { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Download,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

const TOTAL_SHEETS = 15;
const CATALOG_PDF = '/catalogs/peg-product-catalogue.pdf';
const sheetSrc = (page) => `/images/flipbook-peg/page-${String(page).padStart(3, '0')}.png`;

const CALENDAR_CHAPTERS = [
  { num: '00', name: 'Cover', page: 1, desc: 'Official Precast Engineering Group Product Catalogue cover edition.' },
  { num: '01', name: 'Product Categories', page: 2, desc: 'Overview of box culverts, vaults, trenches, manholes, and tunnels.' },
  { num: '02', name: 'Box Culverts', page: 3, desc: 'Highway-grade precast box culverts & wildlife/utility corridor spans.' },
  { num: '03', name: 'Utility Vaults', page: 4, desc: 'Power, telecom, and underground junction vault assemblies.' },
  { num: '04', name: 'Trenching Systems', page: 5, desc: 'Interlocking drainage channels with heavy-duty grate seats.' },
  { num: '05', name: 'Manholes & Risers', page: 6, desc: 'Modular sanitary & stormwater manhole stacks and eccentric cones.' },
  { num: '06', name: 'Retaining Walls', page: 7, desc: 'Structural precast gravity and segmental retaining wall systems.' },
  { num: '07', name: 'Custom Molds', page: 8, desc: 'Engineered steel formwork & custom-profile casting molds.' },
  { num: '08', name: '3-Side Interlock', page: 9, desc: 'Three-side interlocking modular concrete block geometry.' },
  { num: '09', name: '45° Interlock', page: 10, desc: 'Angled 45-degree mitered trench & wall interlock details.' },
  { num: '10', name: 'Chamfer Trench', page: 11, desc: 'Chamfered industrial drainage channel section & load data.' },
  { num: '11', name: 'Shop Drawings & CAD', page: 12, desc: 'AutoCAD DWG, BIM LOD 400, and rebar detailing deliverables.' },
  { num: '12', name: 'Concrete Pipe', page: 13, desc: 'Reinforced concrete pipe sizing & watertight joint profiles.' },
  { num: '13', name: 'Structural Eng.', page: 14, desc: '50-state PE stamping, load rating, and calculation scope.' },
  { num: '14', name: 'Services & Contact', page: 15, desc: 'Direct engineering desk, support workflow, and quote intake.' },
];

export default function CalendarFlipbookSection({ onOpenQuote }) {
  const [page, setPage] = useState(1);
  const [autoplay, setAutoplay] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [flipState, setFlipState] = useState({ dir: null, key: 0, ghostPage: null });

  const activeChapter = CALENDAR_CHAPTERS.find((c) => c.page === page) || CALENDAR_CHAPTERS[0];

  // Preload adjacent catalog sheets for smooth, flicker-free vertical flips
  useEffect(() => {
    [page - 1, page + 1, page + 2].forEach((p) => {
      if (p >= 1 && p <= TOTAL_SHEETS) {
        const img = new Image();
        img.src = sheetSrc(p);
      }
    });
  }, [page]);

  const goToPage = useCallback(
    (target, forcedDir = null) => {
      const clamped = Math.max(1, Math.min(TOTAL_SHEETS, target));
      if (clamped === page) return;
      const dir = forcedDir || (clamped > page ? 'next' : 'prev');
      setFlipState((prev) => ({
        dir,
        key: prev.key + 1,
        ghostPage: dir === 'next' ? page : clamped,
      }));
      setZoomed(false);
      setPage(clamped);
    },
    [page]
  );

  const prevPage = useCallback(
    () => goToPage(page <= 1 ? TOTAL_SHEETS : page - 1, 'prev'),
    [page, goToPage]
  );
  const nextPage = useCallback(
    () => goToPage(page >= TOTAL_SHEETS ? 1 : page + 1, 'next'),
    [page, goToPage]
  );

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => {
      setPage((curr) => {
        const nxt = curr >= TOTAL_SHEETS ? 1 : curr + 1;
        setFlipState((prev) => ({ dir: 'next', key: prev.key + 1, ghostPage: curr }));
        return nxt;
      });
    }, 4200);
    return () => clearInterval(t);
  }, [autoplay]);

  const handleKeyDown = (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      nextPage();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      prevPage();
    } else if (e.key === 'Escape' && isFullscreen) {
      setIsFullscreen(false);
    }
  };

  return (
    <section
      id="calendar-flipbook"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className={`w-full pe-grid-light text-[#013366] border-b border-[#013366]/10 scroll-mt-16 focus:outline-none ${
        isFullscreen ? 'fixed inset-0 z-[200] overflow-y-auto py-5 bg-[#F4F8FC]' : 'py-7 sm:py-9 md:py-10'
      }`}
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3.5 pb-3.5 border-b border-[#013366]/10">
          <div>
            <div className="pe-eyebrow-light">
              <CalendarDays className="w-3.5 h-3.5" />
              Edition 01 · Vertical Calendar Catalog
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight leading-none mt-1">
              Precast Engineering <span className="text-[#C90B17]">Product Catalogue</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#013366]/75 mt-1 max-w-2xl">
              Spiral-bound vertical wall-calendar flipbook — click any sheet or use <strong className="text-[#013366]">Up / Down</strong> arrows to flip each 8.5×11 specification page upward over the top binder rings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="flex items-center gap-3 px-3 py-1.5 rounded-[0.25rem] border border-[#013366]/10 bg-white font-mono text-[0.625rem]">
              <div>
                <span className="font-bold text-[#013366] text-xs">{TOTAL_SHEETS}</span>{' '}
                <span className="uppercase text-[#013366]/55">Sheets</span>
              </div>
              <span className="w-[1px] h-3.5 bg-[#013366]/12" />
              <div>
                <span className="font-bold text-[#C90B17] text-xs">8.5×11</span>{' '}
                <span className="uppercase text-[#013366]/55">Vertical</span>
              </div>
            </div>
            <a
              href={CATALOG_PDF}
              download="precast-engineering-product-catalogue.pdf"
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-[0.25rem] bg-[#013366] hover:bg-[#C90B17] text-white font-mono text-[0.625rem] font-bold uppercase tracking-wider transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
          </div>
        </div>

        {/* 3-Column Calendar Studio */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* LEFT: 15-Chapter Index Rail */}
          <div className="md:col-span-3 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {CALENDAR_CHAPTERS.map((ch) => {
              const active = ch.page === page;
              return (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => goToPage(ch.page)}
                  className={`flex items-center justify-between gap-2 shrink-0 px-2.5 py-1.5 rounded-[0.25rem] border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#013366] border-[#013366] text-white shadow-sm md:translate-x-1'
                      : 'bg-white border-[#013366]/10 text-[#013366] hover:border-[#C90B17]/40 hover:bg-[#FCEDEE]/30'
                  }`}
                >
                  <span className="font-display text-[0.6875rem] font-bold uppercase tracking-wide truncate">
                    {ch.name}
                  </span>
                  <span
                    className={`shrink-0 px-1.5 py-0.5 rounded-[0.1875rem] font-mono text-[0.5625rem] font-bold ${
                      active ? 'bg-[#C90B17] text-white' : 'bg-[#F4F8FC] text-[#013366]'
                    }`}
                  >
                    {ch.num}
                  </span>
                </button>
              );
            })}
          </div>

          {/* CENTER: Realistic Vertical Wall-Calendar Flip Stage */}
          <div className="md:col-span-6 flex flex-col items-center">
            <div className="pe-cal-stage relative flex w-full max-w-[26.5rem] flex-col items-center">
              {/* Top hanger hook */}
              <div className="pe-cal-hanger -mb-1" aria-hidden="true" />
              {/* Spiral metal rings bar */}
              <div className="pe-cal-rings relative z-20 w-full shadow-[0_0.25rem_0.75rem_rgba(0,24,51,0.22)]" aria-hidden="true" />

              {/* Flipping vertical sheet */}
              <div className="relative w-full bg-white border border-[#013366]/12 rounded-b-[0.375rem] shadow-[0_1.25rem_2.75rem_-0.75rem_rgba(0,24,51,0.28)] overflow-hidden">
                {autoplay && (
                  <div className="h-[0.125rem] w-full bg-[#013366]/10 overflow-hidden">
                    <div
                      key={`cal-prog-${page}`}
                      className="hero-step-timer h-full bg-[#C90B17]"
                      style={{ animationDuration: '4200ms' }}
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => (zoomed ? setZoomed(false) : nextPage())}
                  title={zoomed ? 'Click to reset zoom' : 'Click page to flip upward to next sheet'}
                  className={`block w-full bg-white focus:outline-none ${
                    zoomed ? 'cursor-zoom-out' : 'cursor-pointer'
                  }`}
                >
                  <img
                    src={sheetSrc(page)}
                    alt={`${activeChapter.name} — Page ${page}`}
                    className={`aspect-[8.5/11] w-full bg-white object-contain transition-transform duration-300 ${
                      zoomed ? 'scale-140' : 'scale-100'
                    }`}
                  />
                </button>

                {/* Animated upward/downward turning leaf */}
                {flipState.dir && flipState.ghostPage && (
                  <div
                    key={`leaf-${flipState.key}`}
                    onAnimationEnd={() => setFlipState((s) => ({ ...s, dir: null }))}
                    className={`pointer-events-none absolute inset-0 z-10 bg-white overflow-hidden ${
                      flipState.dir === 'next' ? 'pe-cal-leaf-next' : 'pe-cal-leaf-prev'
                    }`}
                  >
                    <img
                      src={sheetSrc(flipState.ghostPage)}
                      alt=""
                      className="aspect-[8.5/11] w-full object-contain bg-white"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Active Sheet Info & Vertical Controls */}
          <div className="md:col-span-3 space-y-3">
            <div className="bg-white border border-[#013366]/10 rounded-[0.375rem] p-4 shadow-[0_0.375rem_1.25rem_rgba(1,51,102,0.04)] space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#013366]/8">
                <span className="px-2 py-0.5 rounded-[0.1875rem] bg-[#C90B17] text-white font-mono text-[0.5625rem] font-bold uppercase">
                  Sheet {String(page).padStart(2, '0')} / {TOTAL_SHEETS}
                </span>
                <span className="font-mono text-[0.5625rem] uppercase text-[#013366]/55 font-bold">
                  CH {activeChapter.num}
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold uppercase text-[#013366] leading-tight">
                  {activeChapter.name}
                </h3>
                <p className="text-[0.6875rem] text-[#013366]/75 leading-relaxed mt-1">
                  {activeChapter.desc}
                </p>
              </div>

              {/* Vertical Flip Controls */}
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={prevPage}
                  className="h-9 px-3 rounded-[0.25rem] border border-[#013366]/15 bg-[#F4F8FC] hover:bg-[#013366] hover:border-[#013366] text-[#013366] hover:text-white font-mono text-[0.625rem] font-bold uppercase inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                  Prev Sheet
                </button>
                <button
                  type="button"
                  onClick={nextPage}
                  className="h-9 px-3 rounded-[0.25rem] bg-[#C90B17] hover:bg-[#013366] text-white font-mono text-[0.625rem] font-bold uppercase inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  Flip Up
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Utility tools */}
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setAutoplay((a) => !a)}
                  className={`h-8 rounded-[0.25rem] border font-mono text-[0.5625rem] font-bold uppercase inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                    autoplay
                      ? 'bg-[#C90B17] border-[#C90B17] text-white'
                      : 'bg-white border-[#013366]/12 text-[#013366] hover:border-[#013366]/35'
                  }`}
                >
                  {autoplay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {autoplay ? 'Stop' : 'Auto'}
                </button>
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="h-8 rounded-[0.25rem] border border-[#013366]/12 bg-white hover:border-[#013366]/35 text-[#013366] font-mono text-[0.5625rem] font-bold uppercase inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  {zoomed ? <ZoomOut className="w-3 h-3" /> : <ZoomIn className="w-3 h-3" />}
                  {zoomed ? '100%' : 'Zoom'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsFullscreen((f) => !f)}
                  className="h-8 rounded-[0.25rem] border border-[#013366]/12 bg-white hover:border-[#013366]/35 text-[#013366] font-mono text-[0.5625rem] font-bold uppercase inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                  {isFullscreen ? 'Exit' : 'Full'}
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenQuote({
                    code: `CAT-P${String(page).padStart(2, '0')}`,
                    name: `${activeChapter.name} (Product Catalogue)`,
                    categoryLabel: 'Catalogue Sheet',
                  })
                }
                className="w-full h-9 rounded-[0.25rem] bg-[#013366] hover:bg-[#C90B17] text-white font-mono text-[0.625rem] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Request Sheet Quote
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Compact quick-jump thumbnails */}
            <div className="bg-white border border-[#013366]/10 rounded-[0.375rem] p-3">
              <div className="font-mono text-[0.5625rem] font-bold uppercase tracking-[0.18em] text-[#013366]/55 mb-2">
                Quick Sheet Picker
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {CALENDAR_CHAPTERS.map((ch) => {
                  const active = ch.page === page;
                  return (
                    <button
                      key={ch.page}
                      type="button"
                      onClick={() => goToPage(ch.page)}
                      title={`${ch.num} · ${ch.name}`}
                      className={`relative aspect-[8.5/11] rounded-[0.1875rem] border overflow-hidden cursor-pointer transition-all ${
                        active
                          ? 'border-[#C90B17] shadow-sm scale-105'
                          : 'border-[#013366]/10 opacity-75 hover:opacity-100 hover:border-[#013366]/35'
                      }`}
                    >
                      <img
                        src={sheetSrc(ch.page)}
                        alt={ch.name}
                        className="w-full h-full object-cover object-top bg-white"
                      />
                      <span
                        className={`absolute bottom-0 inset-x-0 text-[0.45rem] font-mono font-bold text-center leading-tight ${
                          active ? 'bg-[#C90B17] text-white' : 'bg-[#013366]/80 text-white'
                        }`}
                      >
                        {ch.page}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
