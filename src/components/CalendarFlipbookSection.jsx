import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  CornerRightUp,
  Download,
  LayoutGrid,
  Maximize2,
  Minimize2,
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

const LEFT_COILS = [20, 44, 68, 92, 116];
const RIGHT_COILS = [204, 228, 252, 276, 300];

// Positioned absolutely over top edge of the sheet so it can NEVER stretch wider than the page
function LockedSpiralOverlay() {
  return (
    <svg
      viewBox="0 0 320 42"
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-[1.95rem] left-0 right-0 z-30 w-full h-auto block overflow-visible"
    >
      <defs>
        <linearGradient id="peCoilSteel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C8A99" />
          <stop offset="35%" stopColor="#EEF2F6" />
          <stop offset="70%" stopColor="#A6B2C0" />
          <stop offset="100%" stopColor="#566373" />
        </linearGradient>
        <linearGradient id="peHangerMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5F7FA" />
          <stop offset="50%" stopColor="#A7B3C1" />
          <stop offset="100%" stopColor="#5B6978" />
        </linearGradient>
        <radialGradient id="pePushPin" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#5CA8FF" />
          <stop offset="48%" stopColor="#006EF1" />
          <stop offset="100%" stopColor="#004194" />
        </radialGradient>
        <filter id="peCoilShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="1.8" stdDeviation="1.4" floodColor="#00173d" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* Center hanger wire shadow */}
      <path
        d="M 134 33 L 134 25 C 134 10, 186 10, 186 25 L 186 33"
        fill="none"
        stroke="rgba(0,23,61,0.14)"
        strokeWidth="3.2"
        strokeLinecap="round"
        transform="translate(0,2)"
      />
      {/* Brushed-steel hanger arch */}
      <path
        d="M 134 33 L 134 25 C 134 10, 186 10, 186 25 L 186 33"
        fill="none"
        stroke="url(#peHangerMetal)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Anchor eyelets */}
      <rect x="130" y="31" width="8" height="4.5" rx="2" fill="#2A3544" opacity="0.9" />
      <rect x="182" y="31" width="8" height="4.5" rx="2" fill="#2A3544" opacity="0.9" />

      {/* Glossy red push-pin */}
      <circle cx="160" cy="8.5" r="5.5" fill="url(#pePushPin)" filter="url(#peCoilShadow)" />
      <circle cx="158.2" cy="6.8" r="1.4" fill="rgba(255,255,255,0.6)" />

      {/* Left & Right split twin-loop wire coils punching into top margin holes */}
      {[...LEFT_COILS, ...RIGHT_COILS].map((x) => (
        <g key={x}>
          <rect x={x - 5} y="34" width="3.6" height="5.5" rx="1.6" fill="#263140" opacity="0.9" />
          <rect x={x + 1.4} y="34" width="3.6" height="5.5" rx="1.6" fill="#263140" opacity="0.9" />
          <path
            d={`M ${x - 3.2} 37 L ${x - 3.2} 22.5 C ${x - 3.2} 17, ${x + 0.3} 17, ${x + 0.3} 22.5 L ${x + 0.3} 37`}
            fill="none"
            stroke="url(#peCoilSteel)"
            strokeWidth="1.9"
            strokeLinecap="round"
            filter="url(#peCoilShadow)"
          />
          <path
            d={`M ${x + 0.3} 37 L ${x + 0.3} 22.5 C ${x + 0.3} 17, ${x + 3.2} 17, ${x + 3.2} 22.5 L ${x + 3.2} 37`}
            fill="none"
            stroke="url(#peCoilSteel)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

export default function CalendarFlipbookSection({ onOpenQuote }) {
  const [page, setPage] = useState(2); // Matches reference 02 Product categories
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [flipState, setFlipState] = useState({ dir: null, key: 0, ghostPage: null });

  const activeChapter = CALENDAR_CHAPTERS.find((c) => c.page === page) || CALENDAR_CHAPTERS[0];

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
      setZoom(1);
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

  const scrubPct = ((page - 1) / (TOTAL_SHEETS - 1)) * 100;

  return (
    <section
      id="calendar-flipbook"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      aria-label="Precast Engineering Product Catalog"
      className={`w-full font-sans bg-white border-y border-[#00317e]/10 scroll-mt-16 focus:outline-none ${
        isFullscreen ? 'fixed inset-0 z-[200] overflow-y-auto bg-white' : ''
      }`}
    >
      <div
        className={`max-w-[90rem] mx-auto flex flex-col md:flex-row items-stretch ${
          isFullscreen ? 'min-h-screen' : 'md:h-[69vh] md:min-h-[33rem]'
        }`}
      >
        {/* LEFT PANEL (39%): Crisp White Contents Directory */}
        <div className="w-full md:w-[39%] bg-white md:border-r md:border-[#00317e]/10 px-5 sm:px-8 md:pl-[5.5rem] md:pr-7 py-3 flex flex-col justify-between min-h-0">
          <div className="shrink-0">
            <h2 className="font-sans text-[1.5rem] sm:text-[1.7rem] font-bold tracking-[-0.03em] leading-[1.04] text-[#00317e]">
              Precast Engineering
              <br />
              <span className="text-[#006EF1]">Product Catalog</span>
            </h2>

            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#00317e]">
                <BookOpen className="w-3.5 h-3.5 text-[#00317e]" />
                Contents
              </span>
              <span className="text-[0.6875rem] font-medium text-[#6B7E93]">
                {TOTAL_SHEETS} sheets
              </span>
            </div>
          </div>

          {/* 01–15 Single-Column Index with Solid Navy Active Bar */}
          <div className="mt-2 flex-1 min-h-0 flex flex-col border-y border-[#00317e]/10 divide-y divide-[#00317e]/10">
            {CALENDAR_CHAPTERS.map((ch) => {
              const active = ch.page === page;
              return (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => goToPage(ch.page)}
                  className={`group w-full flex-1 min-h-0 flex items-center justify-between gap-3 px-3 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#002561] text-white shadow-[inset_0.25rem_0_0_#006EF1]'
                      : 'bg-white text-[#00317e] hover:bg-[#F4F8FC]'
                  }`}
                >
                  <span className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`text-[0.6875rem] tabular-nums shrink-0 w-4 ${
                        active ? 'text-white/85 font-semibold' : 'text-[#6B7E93] font-medium'
                      }`}
                    >
                      {ch.num}
                    </span>
                    <span
                      className={`text-[0.78rem] truncate transition-colors ${
                        active
                          ? 'text-white font-bold'
                          : 'text-[#00317e] font-semibold group-hover:text-[#006EF1]'
                      }`}
                    >
                      {ch.name}
                    </span>
                  </span>
                  {active && <ArrowRight className="w-3.5 h-3.5 text-white shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Bottom Actions */}
          <div className="mt-2.5 shrink-0 flex flex-wrap items-center gap-2.5">
            <a
              href={CATALOG_PDF}
              download="precast-engineering-product-catalogue.pdf"
              className="inline-flex items-center gap-2 h-8 px-4 rounded-[0.2rem] bg-[#006EF1] hover:bg-[#0054BC] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 stroke-[2]" />
              Download PDF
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
              className="inline-flex items-center gap-2 h-8 px-4 rounded-[0.2rem] border border-[#00317e]/18 bg-white hover:border-[#00317e] text-[#00317e] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Request a quote
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* RIGHT PANEL (61%): Larger Hanging Spiral Catalog Stage + Side Arrows + Bottom Bar */}
        <div
          className="w-full md:w-[61%] px-5 sm:px-8 md:pl-6 md:pr-10 pt-6 pb-1.5 flex flex-col justify-between min-h-0 overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse 65% 60% at 48% 45%, #F8FAFC 0%, #EEF3F8 100%)',
          }}
        >
          <div className="relative flex-1 min-h-0 flex items-center justify-center gap-6 sm:gap-8">
            {/* Explicitly ratio-locked A4 sheet container so SVG binding NEVER stretches wider */}
            <div className="pe-cal-stage relative w-full max-w-[23rem] md:w-auto md:max-w-full md:h-full aspect-[1550/2131] flex flex-col pb-2.5">
              {/* Spiral rings & push-pin anchored strictly to sheet top edge */}
              <LockedSpiralOverlay />

              {/* Layered bottom paper stack matching exact sheet width */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[0.3rem] bottom-0 h-3 rounded-b-[0.35rem] bg-[#E2E8F0] border border-[#00317e]/12 shadow-[0_0.6rem_1.35rem_rgba(1,24,51,0.2)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[0.15rem] bottom-[0.14rem] h-3 rounded-b-[0.3rem] bg-[#F1F5F9] border border-[#00317e]/10"
              />

              {/* Active Catalog Sheet */}
              <div className="pe-cal-stack pe-cal-front-sheet relative z-10 w-full flex-1 min-h-0 bg-white border border-[#00317e]/14 rounded-[0.15rem] pt-3 overflow-hidden">
                <button
                  type="button"
                  onClick={() => (zoom > 1 ? setZoom(1) : nextPage())}
                  title={zoom > 1 ? 'Click to reset zoom' : 'Click sheet to flip up'}
                  className={`block w-full h-full bg-white p-0 focus:outline-none ${
                    zoom > 1 ? 'cursor-zoom-out' : 'cursor-pointer'
                  }`}
                >
                  <img
                    src={sheetSrc(page)}
                    alt={`${activeChapter.name} — Sheet ${page}`}
                    style={{ transform: `scale(${zoom})` }}
                    className="w-full h-full object-contain object-top bg-white block transition-transform duration-300"
                  />
                </button>

                {/* Subtle bottom-right dog-ear page-curl accent */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 w-6 h-6 bg-[linear-gradient(135deg,transparent_48%,rgba(1,24,51,0.12)_50%,#F1F5F9_54%,#FFFFFF_100%)] shadow-[-0.1rem_-0.1rem_0.25rem_rgba(1,24,51,0.1)]"
                />

                {/* Shadow sweep on flip */}
                {flipState.dir === 'next' && (
                  <div
                    key={`shadow-${flipState.key}`}
                    aria-hidden="true"
                    className="pe-cal-shadow-sweep pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#00173d]/35 via-[#00173d]/10 to-transparent"
                  />
                )}

                {/* 3D Turning Leaf */}
                {flipState.dir && flipState.ghostPage && (
                  <div
                    key={`leaf-${flipState.key}`}
                    onAnimationEnd={() => setFlipState((s) => ({ ...s, dir: null }))}
                    className={`pointer-events-none absolute inset-0 z-20 bg-white pt-3 overflow-hidden ${
                      flipState.dir === 'next' ? 'pe-cal-leaf-next' : 'pe-cal-leaf-prev'
                    }`}
                  >
                    <img
                      src={sheetSrc(flipState.ghostPage)}
                      alt=""
                      className="w-full h-full object-contain object-top bg-white block"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right-Side "Flip up" + Navy ^ / White v Buttons */}
            <div className="hidden sm:flex flex-col items-center gap-2 shrink-0 select-none">
              <button
                type="button"
                onClick={nextPage}
                className="flex flex-col items-center gap-0.5 text-[#00317e] hover:text-[#006EF1] transition-colors cursor-pointer mb-1"
              >
                <CornerRightUp className="w-4 h-4 stroke-[2]" />
                <span className="text-[0.6875rem] font-semibold tracking-[-0.01em] whitespace-nowrap">
                  Flip up
                </span>
              </button>

              <button
                type="button"
                onClick={prevPage}
                aria-label="Previous sheet"
                className="w-8 h-8 rounded-[0.25rem] bg-[#002561] hover:bg-[#006EF1] text-white flex items-center justify-center transition-colors shadow-[0_0.15rem_0.4rem_rgba(0,37,97,0.2)] cursor-pointer"
              >
                <ChevronUp className="w-4 h-4 stroke-[2.2]" />
              </button>
              <button
                type="button"
                onClick={nextPage}
                aria-label="Next sheet"
                className="w-8 h-8 rounded-[0.25rem] border border-[#00317e]/18 bg-white hover:border-[#00317e] text-[#00317e] flex items-center justify-center transition-colors shadow-[0_0.1rem_0.3rem_rgba(0,49,126,0.06)] cursor-pointer"
              >
                <ChevronDown className="w-4 h-4 stroke-[2.2]" />
              </button>
            </div>
          </div>

          {/* Crisp Bottom Toolbar */}
          <div className="mt-2 pt-2 shrink-0 border-t border-[#00317e]/10 flex items-center gap-3 text-[#00317e]">
            <button
              type="button"
              onClick={() => setShowPicker(true)}
              aria-label="Open sheet picker"
              title="All 15 sheets"
              className="shrink-0 text-[#00317e] hover:text-[#006EF1] transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

            <span aria-hidden="true" className="h-4 w-[1px] bg-[#00317e]/15 shrink-0" />

            <span className="shrink-0 font-sans text-xs tabular-nums whitespace-nowrap">
              <strong className="font-bold text-[#00317e]">
                {String(page).padStart(2, '0')}
              </strong>
              <span className="text-[#6B7E93] mx-1">/</span>
              <span className="text-[#6B7E93]">{TOTAL_SHEETS}</span>
            </span>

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
              <div className="w-full h-[0.2rem] bg-[#DCE4EE] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#006EF1] transition-[width] duration-150"
                  style={{ width: `${scrubPct}%` }}
                />
              </div>
              <span
                style={{ left: `${scrubPct}%` }}
                className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#006EF1] shadow-[0_0_0_2px_#ffffff,0_0.1rem_0.3rem_rgba(0,110,241,0.45)]"
              />
            </div>

            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              aria-label="Zoom out"
              disabled={zoom <= 1}
              className="shrink-0 text-[#00317e] hover:text-[#006EF1] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.75, Number((z + 0.25).toFixed(2))))}
              aria-label="Zoom in"
              disabled={zoom >= 1.75}
              className="shrink-0 text-[#00317e] hover:text-[#006EF1] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            <span aria-hidden="true" className="hidden sm:block h-4 w-[1px] bg-[#00317e]/15 shrink-0" />

            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen catalog'}
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00317e] hover:text-[#006EF1] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span className="hidden sm:inline">{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 15-Sheet Quick Thumbnail Picker Modal */}
      {showPicker && (
        <div
          className="fixed inset-0 z-[180] bg-[#00173d]/65 backdrop-blur-[0.125rem] flex items-center justify-center p-4"
          onClick={() => setShowPicker(false)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-[0.375rem] border border-[#00317e]/12 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#00317e]/10 flex items-center justify-between">
              <span className="font-sans text-sm font-semibold text-[#00317e]">
                All 15 Catalog Sheets
              </span>
              <button
                type="button"
                onClick={() => setShowPicker(false)}
                aria-label="Close sheet picker"
                className="w-7 h-7 rounded-[0.2rem] text-[#5B6E82] hover:text-[#00317e] hover:bg-[#F4F8FC] flex items-center justify-center cursor-pointer"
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
                      active ? 'border-[#006EF1]' : 'border-[#00317e]/12 hover:border-[#00317e]/40'
                    }`}
                  >
                    <img
                      src={sheetSrc(ch.page)}
                      alt={ch.name}
                      className="aspect-[1550/2131] w-full object-contain bg-white"
                    />
                    <div
                      className={`px-2 py-1 font-sans text-[0.625rem] truncate ${
                        active ? 'bg-[#006EF1] text-white font-semibold' : 'text-[#00317e]'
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
