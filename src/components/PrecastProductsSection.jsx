import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  ZoomIn,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';

const CATALOG_ITEMS = [
  {
    num: '01',
    code: 'TX-C2',
    label: 'Slotted Curb Inlet',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.49 PM (1).jpeg'),
    details: [
      { label: 'Curb opening', px: 64, py: 47, width: 145 },
      { label: 'Access cover', px: 55, py: 26, width: 140 },
    ],
  },
  {
    num: '02',
    code: 'OH-CB6',
    label: 'Grated Catch Basin',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.48 PM (2).jpeg'),
    details: [
      { label: 'Slotted grate', px: 46, py: 17, width: 120 },
      { label: 'Side outlet', px: 63, py: 71, width: 142 },
    ],
  },
  {
    num: '03',
    code: 'OH-SDCB7',
    label: 'Beehive Yard Drain',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.49 PM.jpeg'),
    details: [
      { label: 'Dome grate', px: 50, py: 14, width: 132 },
      { label: 'Lateral stubs', px: 50, py: 67, width: 120 },
    ],
  },
];

export default function PrecastProductsSection({ onViewProduct }) {
  const [activeIdx, setActiveIdx] = useState(0);

  const total = CATALOG_ITEMS.length;
  const activeItem = CATALOG_ITEMS[activeIdx];
  const activeProduct = PRODUCTS.find((p) => p.code === activeItem.code) || null;

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  const handleOpenProduct = (code = activeItem.code) => {
    const prod = PRODUCTS.find((p) => p.code === code) || activeProduct;
    if (prod && onViewProduct) onViewProduct(prod);
  };

  return (
    <section
      id="precast-products"
      aria-label="New in the Catalog — Stormwater Collection"
      className="w-full font-sans bg-white border-b border-[#00317e]/10 py-4 sm:py-[1.125rem] scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#006EF1] shrink-0" />
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#00317e]">
                Stormwater Collection
              </span>
            </div>

            <h2 className="mt-1 font-sans text-[1.9rem] sm:text-[2.25rem] font-bold uppercase tracking-[-0.025em] leading-[1.06] text-[#00317e]">
              New in the <span className="text-[#006EF1]">Catalog</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold tabular-nums mr-1">
              <span className="text-[#006EF1]">{String(activeIdx + 1).padStart(2, '0')}</span>
              <span className="text-[#7E8FA2] mx-1">/</span>
              <span className="text-[#5B6E82]">{String(total).padStart(2, '0')}</span>
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous catalog product"
              className="w-8 h-8 rounded-[0.15rem] border border-[#00317e]/18 bg-white hover:border-[#00317e] text-[#00317e] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next catalog product"
              className="w-8 h-8 rounded-[0.15rem] border border-[#002561] bg-[#002561] hover:bg-[#006EF1] hover:border-[#006EF1] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 3-Column Master Grid: Selector List | Large CAD Stage | 2 Zoomed Detail Cards */}
        <div className="mt-2.5 grid grid-cols-1 md:grid-cols-12 md:h-[19.5rem] gap-3 items-stretch">
          {/* LEFT: 3-Row Product Selector List */}
          <div className="md:col-span-4 border border-[#00317e]/12 bg-white divide-y divide-[#00317e]/10 flex flex-col min-h-0">
            {CATALOG_ITEMS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex-1 min-h-0 flex items-center justify-between gap-3 px-4 py-2 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#002561] text-white shadow-[inset_0.25rem_0_0_#006EF1]'
                      : 'bg-white text-[#00317e] hover:bg-[#F4F8FC]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`text-[0.6875rem] font-semibold tabular-nums shrink-0 ${
                        active ? 'text-white/80' : 'text-[#6B7E93]'
                      }`}
                    >
                      {item.num}
                    </span>

                    <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-[0.125rem] bg-white p-0.5">
                      <img
                        src={item.image}
                        alt={item.label}
                        className="max-w-full max-h-full object-contain pe-render-clean"
                      />
                    </div>

                    <span
                      className={`text-[0.875rem] font-bold tracking-[-0.015em] truncate ${
                        active ? 'text-white' : 'text-[#00317e] group-hover:text-[#006EF1]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                      active ? 'text-white' : 'text-[#00317e]/65 group-hover:text-[#006EF1]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* CENTER: Large Light-Gray Drafting Stage with Subtle Ruler Ticks */}
          <div
            onClick={() => handleOpenProduct(activeItem.code)}
            title="Click to inspect full product specs"
            className="md:col-span-5 relative bg-[#F3F5F8] border border-[#00317e]/8 min-h-[16rem] md:min-h-0 md:h-full flex items-center justify-center p-2 cursor-pointer group overflow-hidden"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, rgba(0,49,126,0.12) 0 1px, transparent 1px 16px), repeating-linear-gradient(to bottom, rgba(0,49,126,0.12) 0 1px, transparent 1px 16px)',
              backgroundSize: '100% 8px, 8px 100%',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'top left, top left',
            }}
          >
            <img
              key={activeItem.code}
              src={activeItem.image}
              alt={activeItem.label}
              className="w-[94%] h-[94%] object-contain pe-render-clean scale-[1.12] transition-transform duration-300 group-hover:scale-[1.16]"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenProduct(activeItem.code);
              }}
              aria-label={`Inspect ${activeItem.label}`}
              className="absolute bottom-3.5 right-3.5 w-8 h-8 rounded-[0.15rem] bg-white/90 hover:bg-white border border-[#00317e]/12 text-[#00317e] hover:text-[#006EF1] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* RIGHT: 2 Stacked Zoomed Detail Cards */}
          <div className="md:col-span-3 flex flex-col gap-2 min-h-0">
            {activeItem.details.map((detail) => (
              <button
                key={detail.label}
                type="button"
                onClick={() => handleOpenProduct(activeItem.code)}
                className="group flex-1 min-h-0 flex flex-col justify-between text-left cursor-pointer focus:outline-none"
              >
                <div className="relative w-full flex-1 min-h-[6.5rem] md:min-h-0 bg-[#F3F5F8] border border-[#00317e]/8 overflow-hidden">
                  <img
                    src={activeItem.image}
                    alt={`${activeItem.label} — ${detail.label}`}
                    style={{
                      width: `${detail.width}%`,
                      aspectRatio: '1 / 1',
                      left: '50%',
                      top: '50%',
                      transform: `translate(-${detail.px}%, -${detail.py}%)`,
                    }}
                    className="absolute max-w-none object-contain pe-render-clean transition-transform duration-300"
                  />
                </div>
                <div className="shrink-0 pt-1 flex items-center justify-between gap-2 border-b border-[#00317e]/10 pb-0.5">
                  <span className="text-xs font-bold text-[#00317e] group-hover:text-[#006EF1] transition-colors truncate">
                    {detail.label}
                  </span>
                  <ZoomIn className="w-3.5 h-3.5 text-[#00317e]/65 group-hover:text-[#006EF1] shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
