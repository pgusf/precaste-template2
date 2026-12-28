import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, LayoutGrid, SlidersHorizontal } from 'lucide-react';

const REFERENCE_CATEGORIES = [
  {
    id: 'manholes',
    name: 'Manholes',
    spec: 'AR 42–105',
    image: '/images/categories/sanitary-ring.webp',
    targetCategory: 'manholes',
    // Paired diagram: isolate left sanitary ring
    cropStyle: { height: '90%', width: 'auto', maxWidth: 'none', transform: 'translateX(33%)' },
  },
  {
    id: 'catch-basins',
    name: 'Catch Basins',
    spec: '12"–84" Sq',
    image: '/images/categories/catch-basin.webp',
    targetCategory: 'catch-basins',
  },
  {
    id: 'septic-tanks',
    name: 'Septic Tanks',
    spec: '1K–2.5K Gal',
    image: '/images/categories/septic-tank.webp',
    targetCategory: 'septic',
    // Paired diagram: isolate left rectangular septic tank
    cropStyle: { height: '90%', width: 'auto', maxWidth: 'none', transform: 'translateX(35%)' },
  },
  {
    id: 'grease-traps',
    name: 'Grease Traps',
    spec: '1K–2.5K Gal',
    image: '/images/categories/septic-tank.webp',
    targetCategory: 'septic',
    // Paired diagram: isolate right cylindrical trap
    cropStyle: { height: '90%', width: 'auto', maxWidth: 'none', transform: 'translateX(-33%)' },
  },
  {
    id: 'leaching-galleys',
    name: 'Leaching Galleys',
    spec: "1'–4' Depth",
    image: '/images/categories/leaching-galley.webp',
    targetCategory: 'trench',
    // Paired diagram: isolate right deep galley
    cropStyle: { height: '86%', width: 'auto', maxWidth: 'none', transform: 'translateX(-27%)' },
  },
  {
    id: 'solid-rings',
    name: 'Solid Rings',
    spec: "4'×2'–12'×5'",
    image: '/images/categories/solid-ring.webp',
    targetCategory: 'manholes',
    // Paired diagram: isolate left solid ring
    cropStyle: { height: '86%', width: 'auto', maxWidth: 'none', transform: 'translateX(30%)' },
  },
  {
    id: 'distribution-boxes',
    name: 'Distribution Boxes',
    spec: "5'×7' D-Box",
    image: '/images/categories/distribution-box.webp',
    targetCategory: 'vaults',
  },
  {
    id: 'dry-wells',
    name: 'Dry Wells',
    spec: "8'×3'–12'×5'",
    image: '/images/categories/storm-ring.webp',
    targetCategory: 'catch-basins',
    // Paired diagram: isolate right perforated storm ring
    cropStyle: { height: '84%', width: 'auto', maxWidth: 'none', transform: 'translateX(-29%)' },
  },
  {
    id: 'domes',
    name: 'Domes',
    spec: "6'–12' HS-20",
    image: '/images/categories/high-dome.webp',
    targetCategory: 'manholes',
    // Paired diagram: isolate left high dome
    cropStyle: { height: '82%', width: 'auto', maxWidth: 'none', transform: 'translateX(30.5%)' },
  },
  {
    id: 'curb-stops',
    name: 'Curb Stops',
    spec: '6\'×4"–5.5"',
    image: '/images/categories/curb-stop.webp',
    targetCategory: 'trench',
  },
  {
    id: 'circular-slabs',
    name: 'Circular Slabs',
    spec: "4'–12' Solid",
    image: '/images/categories/precast-slab.webp',
    targetCategory: 'vaults',
    // Paired diagram: isolate right dual-opening circular slab
    cropStyle: { height: '66%', width: 'auto', maxWidth: 'none', transform: 'translateX(-26.5%)' },
  },
  {
    id: 'retaining-blocks',
    name: 'Retaining Blocks',
    spec: 'Interlock',
    image: '/images/categories/stone-block.png',
    targetCategory: 'vaults',
  },
];

export default function CategoryStripSection({ onSelectCategory }) {
  const trackRef = useRef(null);
  const [showAll, setShowAll] = useState(false);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.5;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleSelect = (item) => {
    if (onSelectCategory) onSelectCategory(item.targetCategory);
    const catalog = document.getElementById('catalog');
    if (catalog) catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="categories"
      aria-label="Precast product categories"
      className="w-full bg-[#F4F8FC] border-b border-[#013366]/8 py-5 sm:py-6"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Compact header row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="pe-eyebrow-light">Product Categories</div>
            <h2 className="hidden sm:block font-display text-base md:text-lg font-bold uppercase tracking-tight text-[#013366] leading-none">
              Precast Concrete <span className="text-[#C90B17]">Systems</span>
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {!showAll && (
              <>
                <button
                  type="button"
                  onClick={() => scrollTrack(-1)}
                  aria-label="Scroll categories left"
                  className="w-7 h-7 rounded-full border border-[#013366]/14 bg-white hover:bg-[#013366] hover:border-[#013366] text-[#013366] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(1)}
                  aria-label="Scroll categories right"
                  className="w-7 h-7 rounded-full border border-[#013366]/14 bg-white hover:bg-[#C90B17] hover:border-[#C90B17] text-[#013366] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="h-7 px-2.5 rounded-[0.25rem] border border-[#013366]/12 bg-white hover:border-[#C90B17]/40 text-[#013366] hover:text-[#C90B17] font-mono text-[0.5625rem] font-bold uppercase tracking-wider inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              {showAll ? (
                <>
                  <SlidersHorizontal className="w-3 h-3" />
                  Row of 8
                </>
              ) : (
                <>
                  <LayoutGrid className="w-3 h-3" />
                  All {REFERENCE_CATEGORIES.length}
                </>
              )}
            </button>

            <a
              href="#catalog"
              className="hidden sm:inline-flex items-center gap-1 h-7 px-2.5 rounded-[0.25rem] bg-[#013366] hover:bg-[#C90B17] text-white font-mono text-[0.5625rem] font-bold uppercase tracking-wider transition-colors"
            >
              Catalog
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Circular category showcase: 8 crisp circles in one desktop row (scrollable to all 12) or expanded grid */}
        <div
          ref={trackRef}
          className={
            showAll
              ? 'grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-3 gap-y-5'
              : 'flex items-start gap-3 overflow-x-auto pb-1.5 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          }
        >
          {REFERENCE_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item)}
              className={`group flex flex-col items-center text-center cursor-pointer focus:outline-none ${
                showAll
                  ? 'w-full'
                  : 'shrink-0 snap-start w-[6.25rem] sm:w-[6.75rem] md:w-[calc((100%-5.25rem)/8)]'
              }`}
            >
              {/* Circular white studio frame with subtle 1px hairline */}
              <div className="relative w-[5.5rem] h-[5.5rem] sm:w-[6rem] sm:h-[6rem] md:w-[6.75rem] md:h-[6.75rem] rounded-full bg-white border border-[#013366]/12 group-hover:border-[#C90B17]/55 shadow-[0_0.375rem_1.125rem_rgba(1,51,102,0.06)] group-hover:shadow-[0_0.625rem_1.5rem_rgba(201,11,23,0.14)] transition-all duration-200 group-hover:-translate-y-0.5 flex items-center justify-center overflow-hidden p-2">
                <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="eager"
                    decoding="async"
                    style={item.cropStyle}
                    className={`transition-transform duration-300 group-hover:scale-105 ${
                      item.cropStyle ? 'shrink-0' : 'w-full h-full object-contain'
                    }`}
                  />
                </div>
              </div>

              <span className="mt-2 font-display text-[0.6875rem] md:text-[0.75rem] font-bold uppercase tracking-wide text-[#013366] group-hover:text-[#C90B17] leading-tight transition-colors line-clamp-2 max-w-[8rem]">
                {item.name}
              </span>
              <span className="mt-0.5 font-mono text-[0.5rem] md:text-[0.5625rem] uppercase tracking-wider text-[#013366]/55 truncate max-w-full">
                {item.spec}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
