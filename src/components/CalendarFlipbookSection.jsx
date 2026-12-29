import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Download,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

const TOTAL_SHEETS = 15;
const CATALOG_PDF = '/catalogs/peg-product-catalogue.pdf';
const sheetSrc = (page) => `/images/flipbook-peg/page-${String(page).padStart(3, '0')}.png`;

const CALENDAR_CHAPTERS = [
  { num: '01', name: 'Cover', page: 1 },
  { num: '02', name: 'Product categories', page: 2 },
  { num: '03', name: 'Box culverts', page: 3 },
  { num: '04', name: 'Utility vaults', page: 4 },
  { num: '05', name: 'Trenching systems', page: 5 },
  { num: '06', name: 'Manholes & risers', page: 6 },
  { num: '07', name: 'Retaining walls', page: 7 },
  { num: '08', name: 'Custom molds', page: 8 },
  { num: '09', name: '3-side interlock', page: 9 },
  { num: '10', name: '45° interlock', page: 10 },
  { num: '11', name: 'Chamfer trench', page: 11 },
  { num: '12', name: 'Shop drawings & CAD', page: 12 },
  { num: '13', name: 'Concrete pipe', page: 13 },
  { num: '14', name: 'Structural engineering', page: 14 },
  { num: '15', name: 'Services & contact', page: 15 },
];

export default function CalendarFlipbookSection({ onOpenQuote }) {
  const [page, setPage] = useState(1);
  const [autoplay, setAutoplay] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [flipState, setFlipState] = useState({ dir: null, key: 0, ghostPage: null });

  const activeChapter = CALENDAR_CHAPTERS.find((c) => c.page === page) || CALENDAR_CHAPTERS[0];

  // Preload adjacent catalog sheets for flicker-free flips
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
    if (!autoplay) return undefined;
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
    } else if (e.key === 'Escape') {
      if (showPicker) setShowPicker(false);
      else if (isFullscreen) setIsFullscreen(false);
    }
  };

  const leftCol = CALENDAR_CHAPTERS.slice(0, 8);
  const rightCol = CALENDAR_CHAPTERS.slice(8);
  const scrubPct = ((page - 1) / (TOTAL_SHEETS - 1)) * 100;

  return (
    <section
      id="calendar-flipbook"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      aria-label="Precast Engineering Product Catalog — Vertical Spiral Calendar"
      className={`w-full font-sans bg-white border-y border-[#013366]/10 scroll-mt-16 focus:outline-none ${
        isFullscreen ? 'fixed inset-0 z-[200] overflow-y-auto bg-white' : ''
      }`}
    >
      <div className="max-w-[90rem] mx-auto grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* LEFT PANEL: Airy Light-Blue Spiral Calendar Stage */}
        <div className="md:col-span-6 relative flex flex-col justify-between bg-[#F1F5FA] md:border-r md:border-[#013366]/8 px-5 sm:px-8 md:px-10 py-8 sm:py-9">
          {/* Calendar + vertical ^ / v controls */}
          <div className="relative flex-1 flex items-center justify-center pt-3 pb-2">
            {/* Minimal side vertical navigation arrows */}
            <div className="hidden sm:flex flex-col items-center gap-2.5 absolute left-0 top-1/2 -translate-y-1/2 z-20">
              <button
                type="button"
                onClick={prevPage}
                aria-label="Previous sheet"
                className="w-7 h-7 flex items-center justify-center text-[#013366]/65 hover:text-[#013366] transition-colors cursor-pointer"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <span className="w-4 h-[1px] bg-[#013366]/15" />
              <button
                type="button"
                onClick={nextPage}
                aria-label="Next sheet"
                className="w-7 h-7 flex items-center justify-center text-[#013366]/65 hover:text-[#013366] transition-colors cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Realistic Vertical Wall-Calendar Flipbook */}
            <div className="pe-cal-stage relative flex w-full max-w-[23rem] sm:max-w-[25.5rem] md:max-w-[26.5rem] flex-col items-center">
              <div className="pe-cal-hanger -mb-1" aria-hidden="true" />
              <div
                className="pe-cal-rings relative z-20 w-full shadow-[0_0.2rem_0.65rem_rgba(1,51,102,0.18)]"
                aria-hidden="true"
              />

              <div className="relative w-full bg-white border border-[#013366]/10 rounded-b-[0.25rem] shadow-[0_1rem_2.25rem_-0.5rem_rgba(1,51,102,0.22),0.1875rem_0.1875rem_0_#ffffff,0.25rem_0.25rem_0_rgba(1,51,102,0.08)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => (zoomed ? setZoomed(false) : nextPage())}
                  title={zoomed ? 'Click to reset zoom' : 'Click sheet to flip upward'}
                  className={`block w-full bg-white focus:outline-none ${
                    zoomed ? 'cursor-zoom-out' : 'cursor-pointer'
                  }`}
                >
                  <img
                    src={sheetSrc(page)}
                    alt={`${activeChapter.name} — Sheet ${page}`}
                    className={`aspect-[8.5/11] w-full bg-white object-contain transition-transform duration-300 ${
                      zoomed ? 'scale-140' : 'scale-100'
                    }`}
                  />
                </button>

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

          {/* Minimal Bottom Toolbar matching screenshot */}
          <div className="mt-5 flex items-center gap-3 sm:gap-4 text-[#013366]">
            <button
              type="button"
              onClick={() => setShowPicker(true)}
              aria-label="Open sheet picker"
              title="All 15 sheets"
              className="shrink-0 text-[#013366]/80 hover:text-[#C90B17] transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

            <span className="shrink-0 font-sans text-xs tabular-nums whitespace-nowrap">
              <strong className="font-bold text-[#013366]">
                {String(page).padStart(2, '0')}
              </strong>
              <span className="text-[#6B7E93] mx-1">/</span>
              <span className="text-[#6B7E93]">{TOTAL_SHEETS}</span>
            </span>

            {/* Thin Scrubber Track */}
            <div
              role="slider"
              aria-label="Scrub catalog sheets"
              aria-valuemin={1}
              aria-valuemax={TOTAL_SHEETS}
              aria-valuenow={page}
              tabIndex={0}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                const target = Math.round(1 + ratio * (TOTAL_SHEETS - 1));
                goToPage(target);
              }}
              className="relative flex-1 h-4 flex items-center cursor-pointer"
            >
              <div className="w-full h-[0.125rem] bg-[#013366]/14 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C90B17] transition-[width] duration-150"
                  style={{ width: `${scrubPct}%` }}
                />
              </div>
              <span
                style={{ left: `${scrubPct}%` }}
                className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#C90B17] ring-2 ring-[#F1F5FA]"
              />
            </div>

            <button
              type="button"
              onClick={() => setAutoplay((a) => !a)}
              className={`shrink-0 inline-flex items-center gap-1 font-sans text-xs font-medium transition-colors cursor-pointer ${
                autoplay ? 'text-[#C90B17]' : 'text-[#013366]/80 hover:text-[#013366]'
              }`}
            >
              {autoplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{autoplay ? 'Stop' : 'Auto'}</span>
            </button>

            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              className="shrink-0 text-[#013366]/80 hover:text-[#013366] transition-colors cursor-pointer"
            >
              {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen catalog'}
              className="shrink-0 text-[#013366]/80 hover:text-[#013366] transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* RIGHT PANEL: Clean White 2-Column Catalog Index */}
        <div className="md:col-span-6 bg-white px-5 sm:px-8 md:pl-[4rem] md:pr-[5.5rem] py-10 md:py-12 flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[#C90B17] shrink-0" />
            <span className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#013366]">
              Edition 01 / Vertical Catalog
            </span>
          </div>

          <h2 className="mt-4 font-sans text-[2.25rem] sm:text-[2.75rem] md:text-[3rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#013366]">
            Precast Engineering
            <br />
            <span className="text-[#C90B17]">Product Catalog</span>
          </h2>

          <p className="mt-3.5 font-sans text-[0.9rem] font-normal text-[#5B6E82]">
            15 spiral-bound sheets · 8.5 × 11 in · Flip up to turn the page.
          </p>

          {/* Clean 2-Column Numbered Index (01–08 / 09–15) */}
          <div className="mt-7 border-y border-[#013366]/10 py-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2.5">
            <div className="space-y-2.5">
              {leftCol.map((ch) => {
                const active = ch.page === page;
                return (
                  <button
                    key={ch.num}
                    type="button"
                    onClick={() => goToPage(ch.page)}
                    className="group w-full flex items-center justify-between gap-3 py-0.5 text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`font-sans text-xs tabular-nums shrink-0 ${
                          active ? 'text-[#C90B17] font-semibold' : 'text-[#6B7E93] font-normal'
                        }`}
                      >
                        {ch.num}
                      </span>
                      <span
                        className={`font-sans text-[0.875rem] truncate transition-colors ${
                          active
                            ? 'text-[#C90B17] font-semibold'
                            : 'text-[#013366] font-normal group-hover:text-[#C90B17]'
                        }`}
                      >
                        {ch.name}
                      </span>
                    </span>
                    {active && <ArrowRight className="w-3.5 h-3.5 text-[#C90B17] shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              {rightCol.map((ch) => {
                const active = ch.page === page;
                return (
                  <button
                    key={ch.num}
                    type="button"
                    onClick={() => goToPage(ch.page)}
                    className="group w-full flex items-center justify-between gap-3 py-0.5 text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`font-sans text-xs tabular-nums shrink-0 ${
                          active ? 'text-[#C90B17] font-semibold' : 'text-[#6B7E93] font-normal'
                        }`}
                      >
                        {ch.num}
                      </span>
                      <span
                        className={`font-sans text-[0.875rem] truncate transition-colors ${
                          active
                            ? 'text-[#C90B17] font-semibold'
                            : 'text-[#013366] font-normal group-hover:text-[#C90B17]'
                        }`}
                      >
                        {ch.name}
                      </span>
                    </span>
                    {active && <ArrowRight className="w-3.5 h-3.5 text-[#C90B17] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <a
              href={CATALOG_PDF}
              download="precast-engineering-product-catalogue.pdf"
              className="inline-flex items-center gap-2.5 h-[2.75rem] px-6 rounded-[0.25rem] bg-[#C90B17] hover:bg-[#9F0812] text-white font-sans text-sm font-medium transition-colors"
            >
              Download PDF
              <Download className="w-4 h-4 stroke-[1.75]" />
            </a>

            <button
              type="button"
              onClick={() =>
                onOpenQuote?.({
                  code: `CAT-P${String(page).padStart(2, '0')}`,
                  name: `${activeChapter.name} (Product Catalog)`,
                  categoryLabel: 'Catalog Sheet',
                })
              }
              className="inline-flex items-center gap-1.5 text-[#013366] hover:text-[#C90B17] font-sans text-sm font-semibold transition-colors cursor-pointer"
            >
              Request a quote
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 15-Sheet Quick Thumbnail Picker Modal */}
      {showPicker && (
        <div
          className="fixed inset-0 z-[180] bg-[#001833]/65 backdrop-blur-[0.125rem] flex items-center justify-center p-4"
          onClick={() => setShowPicker(false)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-[0.375rem] border border-[#013366]/12 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#013366]/10 flex items-center justify-between">
              <span className="font-sans text-sm font-semibold text-[#013366]">
                All 15 Catalog Sheets
              </span>
              <button
                type="button"
                onClick={() => setShowPicker(false)}
                aria-label="Close sheet picker"
                className="w-7 h-7 rounded-[0.2rem] text-[#5B6E82] hover:text-[#013366] hover:bg-[#F4F8FC] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 grid grid-cols-3 sm:grid-cols-5 gap-3 bg-[#F4F8FC] max-h-[75vh] overflow-y-auto">
              {CALENDAR_CHAPTERS.map((ch) => {
                const active = ch.page === page;
                return (
                  <button
                    key={ch.page}
                    type="button"
                    onClick={() => {
                      goToPage(ch.page);
                      setShowPicker(false);
                    }}
                    className={`text-left rounded-[0.2rem] bg-white border overflow-hidden transition-all cursor-pointer ${
                      active ? 'border-[#C90B17]' : 'border-[#013366]/12 hover:border-[#013366]/40'
                    }`}
                  >
                    <img
                      src={sheetSrc(ch.page)}
                      alt={ch.name}
                      className="aspect-[8.5/11] w-full object-contain bg-white"
                    />
                    <div
                      className={`px-2 py-1 font-sans text-[0.625rem] truncate ${
                        active ? 'bg-[#C90B17] text-white font-semibold' : 'text-[#013366]'
                      }`}
                    >
                      {ch.num} · {ch.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
