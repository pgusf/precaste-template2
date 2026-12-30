import { useState } from 'react';
import { ArrowUpRight, Maximize2, X, ZoomIn } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';

const JUNCTION_IMG = encodeURI('/new-data/WhatsApp Image 2026-12-29 at 8.39.21 PM.jpeg');

const DETAIL_VIEWS = [
  {
    id: 'cover',
    num: '01',
    label: 'Access Cover',
    caption: 'Heavy-duty circular cast-iron frame & lid seated on eccentric cone neck.',
    origin: '55% 15%',
    scale: 2.75,
  },
  {
    id: 'chamber',
    num: '02',
    label: 'Sloped Chamber',
    caption: 'Reinforced concrete saddle block encasing the mainline trunk barrel.',
    origin: '35% 48%',
    scale: 2.45,
  },
  {
    id: 'pipe',
    num: '03',
    label: 'Pipe Opening',
    caption: 'Precision-cast large-diameter mainline pipe opening with joint bell.',
    origin: '60% 72%',
    scale: 2.15,
  },
];

export default function JunctionSpotlightSection({ onViewProduct }) {
  const [lightboxView, setLightboxView] = useState(null);
  const product = PRODUCTS.find((p) => p.code === 'MI-MHB1-R2D') || null;
  const activeDetail = DETAIL_VIEWS.find((d) => d.id === lightboxView) || null;

  return (
    <section
      id="junction-spotlight"
      aria-label="Product Spotlight — Junction Manhole"
      className="w-full font-sans bg-white border-b border-[#00317e]/10 py-4 sm:py-[1.125rem] scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-stretch">
          {/* LEFT: Light-Gray Stage with Faint Grid & Bottom-Right FULL ASSEMBLY Tag */}
          <div className="md:col-span-5">
            <div
              onClick={() => setLightboxView('full')}
              className="relative h-full min-h-[14.5rem] bg-[#F3F5F8] border border-[#00317e]/8 flex items-center justify-center p-3 overflow-hidden cursor-zoom-in group"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(0,49,126,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,49,126,0.045) 1px, transparent 1px)',
                backgroundSize: '2.25rem 2.25rem',
                backgroundPosition: 'bottom center',
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxView('full');
                }}
                aria-label="Enlarge Junction Manhole render"
                className="absolute top-3.5 left-3.5 z-10 w-8 h-8 rounded-[0.15rem] bg-white/90 hover:bg-white border border-[#00317e]/12 text-[#00317e] hover:text-[#006EF1] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>

              <img
                src={JUNCTION_IMG}
                alt="Junction Manhole (Michigan DOT Base Type 1, R-2-D)"
                className="max-h-[13.5rem] w-auto object-contain pe-render-clean transition-transform duration-300 group-hover:scale-[1.03]"
              />

              <span className="pointer-events-none absolute bottom-3 right-3.5 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-[#5B6E82]">
                Full Assembly
              </span>
            </div>
          </div>

          {/* RIGHT: Header + View Product Button + 3 Horizontal Detail Strip Rows */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-2 border-b border-[#00317e]/10">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#006EF1] shrink-0" />
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#00317e]">
                    Product Spotlight
                  </span>
                </div>

                <h2 className="mt-1 font-sans text-[1.9rem] sm:text-[2.25rem] font-bold uppercase tracking-[-0.025em] leading-[1.06] text-[#00317e]">
                  Junction <span className="text-[#006EF1]">Manhole</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => product && onViewProduct?.(product)}
                className="h-9 px-4 rounded-[0.2rem] bg-[#006EF1] hover:bg-[#0054BC] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
              >
                <span>View product</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
              </button>
            </div>

            <div className="mt-2.5 space-y-2">
              {DETAIL_VIEWS.map((view) => (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => setLightboxView(view.id)}
                  className="group w-full grid grid-cols-12 items-center border border-[#00317e]/10 bg-white hover:border-[#006EF1]/40 transition-colors cursor-pointer text-left overflow-hidden"
                >
                  <div className="col-span-4 h-[3.65rem] bg-[#F3F5F8] overflow-hidden flex items-center justify-center">
                    <img
                      src={JUNCTION_IMG}
                      alt={view.label}
                      style={{
                        transformOrigin: view.origin,
                        transform: `scale(${view.scale})`,
                      }}
                      className="w-full h-full object-contain pe-render-clean transition-transform duration-300"
                    />
                  </div>

                  <div className="col-span-6 px-4 flex items-center gap-3 min-w-0">
                    <span className="text-[0.6875rem] font-semibold text-[#006EF1] tabular-nums shrink-0">
                      {view.num}
                    </span>
                    <span className="text-[0.95rem] sm:text-[1.05rem] font-bold uppercase tracking-[-0.015em] text-[#00317e] group-hover:text-[#006EF1] truncate transition-colors">
                      {view.label}
                    </span>
                  </div>

                  <div className="col-span-2 flex justify-end pr-4">
                    <span className="w-8 h-8 rounded-[0.15rem] border border-[#00317e]/15 group-hover:border-[#006EF1] text-[#00317e] group-hover:text-[#006EF1] flex items-center justify-center transition-colors">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Detail / Full Render Lightbox */}
      {lightboxView && (
        <div
          className="fixed inset-0 z-[190] bg-[#00173d]/80 backdrop-blur-[0.125rem] flex items-center justify-center p-4"
          onClick={() => setLightboxView(null)}
        >
          <div
            className="w-full max-w-3xl bg-white rounded-[0.375rem] border border-[#00317e]/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 bg-[#002561] text-white flex items-center justify-between gap-3">
              <span className="text-sm font-semibold">
                MI-MHB1-R2D · Junction Manhole {activeDetail ? `— ${activeDetail.label}` : ''}
              </span>
              <button
                type="button"
                onClick={() => setLightboxView(null)}
                aria-label="Close spotlight preview"
                className="w-7 h-7 rounded-[0.2rem] bg-white/10 hover:bg-[#006EF1] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="aspect-[16/10] max-h-[58vh] w-full bg-[#F3F5F8] rounded-[0.2rem] overflow-hidden flex items-center justify-center p-4">
                <img
                  src={JUNCTION_IMG}
                  alt={activeDetail ? activeDetail.label : 'Junction Manhole'}
                  style={
                    activeDetail
                      ? {
                          transformOrigin: activeDetail.origin,
                          transform: `scale(${Math.min(activeDetail.scale, 2.25)})`,
                        }
                      : undefined
                  }
                  className="max-h-full max-w-full object-contain pe-render-clean transition-transform duration-300"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLightboxView('full')}
                    className={`h-8 px-3 rounded-[0.2rem] border font-semibold transition-colors cursor-pointer ${
                      lightboxView === 'full'
                        ? 'bg-[#002561] border-[#002561] text-white'
                        : 'bg-white border-[#00317e]/15 text-[#00317e] hover:bg-[#F4F8FC]'
                    }`}
                  >
                    Full view
                  </button>
                  {DETAIL_VIEWS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setLightboxView(v.id)}
                      className={`h-8 px-3 rounded-[0.2rem] border font-semibold transition-colors cursor-pointer ${
                        lightboxView === v.id
                          ? 'bg-[#002561] border-[#002561] text-white'
                          : 'bg-white border-[#00317e]/15 text-[#00317e] hover:bg-[#F4F8FC]'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>

                {activeDetail && <span className="text-[#4E6178]">{activeDetail.caption}</span>}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
