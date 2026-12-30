import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';

const REFERENCE_CATEGORIES = [
  {
    id: 'catch-basins',
    name: 'Catch Basins',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.48 PM (2).jpeg'),
    targetCategory: 'catch-basins',
  },
  {
    id: 'manholes',
    name: 'Manholes',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 9.46.26 PM.jpeg'),
    targetCategory: 'manholes',
  },
  {
    id: 'curb-inlets',
    name: 'Curb Inlets',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.49 PM (1).jpeg'),
    targetCategory: 'catch-basins',
    targetCodes: ['TX-C2', 'TX-C2-TR', 'CB-TG26', 'CB-FG28', 'CB-VCI18'],
  },
  {
    id: 'manhole-bases',
    name: 'Manhole Bases',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-29 at 4.41.51 PM.jpeg'),
    targetCategory: 'manholes',
    targetCodes: ['MI-MHB2-R4E', 'MI-MHB1-R2D', 'OH-MH3-48'],
  },
  {
    id: 'tee-manholes',
    name: 'Tee Manholes',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-29 at 4.41.51 PM (1).jpeg'),
    targetCategory: 'manholes',
    targetCodes: ['OH-MH4', 'OH-MH4-TR', 'MI-MHT-R3B'],
  },
  {
    id: 'ditch-basins',
    name: 'Ditch Basins',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.49 PM.jpeg'),
    targetCategory: 'catch-basins',
    targetCodes: ['OH-SDCB7', 'OH-SDCB9'],
  },
  {
    id: 'stacked-basins',
    name: 'Stacked Basins',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.48 PM (1).jpeg'),
    targetCategory: 'catch-basins',
    targetCodes: ['OH-CB23', 'CB-EG30', 'CB-RG42'],
  },
  {
    id: 'flat-slab-mh',
    name: 'Flat Slab MH',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 10.00.16 PM.jpeg'),
    targetCategory: 'manholes',
    targetCodes: ['OH-MH3-FS', 'MI-MH-FS', 'OH-MH3-48'],
  },
  {
    id: 'double-grates',
    name: 'Double Grates',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.48 PM.jpeg'),
    targetCategory: 'catch-basins',
    targetCodes: ['OH-CB3', 'CB-HD24', 'CB-DG2'],
  },
  {
    id: 'flush-grates',
    name: 'Flush Grates',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.48 PM (3).jpeg'),
    targetCategory: 'catch-basins',
    targetCodes: ['OH-CB5', 'CB-FG28', 'CB-MG24'],
  },
  {
    id: 'saddle-bases',
    name: 'Saddle Bases',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-29 at 8.39.21 PM.jpeg'),
    targetCategory: 'manholes',
    targetCodes: ['MI-MHB1-R2D', 'MI-MHB2-R4E', 'MI-MH1-R1G'],
  },
  {
    id: 'cutaway-views',
    name: 'Cutaway Views',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.29.49 PM (2).jpeg'),
    targetCategory: 'catch-basins',
    targetCodes: ['TX-C2-TR', 'OH-MH4-TR'],
  },
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const PAGE_SIZE = 6;

const STATE_OPTIONS = [
  { id: 'ALL', label: 'All states' },
  { id: 'OH', label: 'Ohio' },
  { id: 'MI', label: 'Michigan' },
  { id: 'TX', label: 'Texas' },
  { id: 'IN', label: 'Indiana' },
  { id: 'IL', label: 'Illinois' },
];

// Regional DOT specification coverage for filtering catalog products by state
const STATE_AVAILABILITY = {
  'MH-EC48': ['IN', 'IL', 'OH'],
  'MH-EC26': ['IN', 'OH'],
  'MH-HR36': ['IN', 'IL'],
  'CB-TG26': ['IN', 'IL', 'OH'],
  'CB-HD24': ['IN', 'OH'],
  'CB-CT90': ['IN', 'IL'],
  'CB-EG30': ['IN'],
  'CB-FG28': ['IL', 'OH'],
  'CB-BP32': ['IN', 'IL', 'OH'],
  'CB-DP34': ['IN', 'OH'],
  'CB-RG42': ['IN', 'IL'],
  'CB-MG24': ['IL', 'OH'],
  'CB-YD24': ['IN', 'IL'],
  'CB-CG30': ['IN', 'OH'],
  'CB-VCI18': ['IN'],
  'ST-2000-3R': ['IN', 'IL', 'OH'],
  'ST-1500-2B': ['IN', 'OH'],
  'ST-1500-EF': ['IN', 'IL'],
  'ST-1000-PR': ['IL', 'OH'],
  'TR-DP20': ['IN', 'IL', 'OH'],
  'CB-DG2': ['IN', 'OH'],
  'TR-NR12': ['IN', 'IL'],
  'UV-JH36': ['IN', 'IL', 'OH'],
  'UV-SV2T': ['IN', 'OH'],
};

const ENRICHED_PRODUCTS = PRODUCTS.map((p) => ({
  ...p,
  firstLetter: p.name.trim().charAt(0).toUpperCase(),
  states: p.state ? [p.state] : STATE_AVAILABILITY[p.code] || ['IN', 'IL', 'OH'],
}));

const AVAILABLE_LETTERS = new Set(ENRICHED_PRODUCTS.map((p) => p.firstLetter));

export default function CategoryStripSection({
  onSelectCategory,
  onViewProduct,
}) {
  const [catPage, setCatPage] = useState(0);
  const [lockedLetter, setLockedLetter] = useState('C');
  const [hoverLetter, setHoverLetter] = useState(null);
  const [selectedState, setSelectedState] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllRows, setShowAllRows] = useState(false);

  const activeLetter = hoverLetter || lockedLetter;

  const totalCats = REFERENCE_CATEGORIES.length;
  const maxCatPage = Math.max(0, Math.ceil(totalCats / PAGE_SIZE) - 1);
  const catStart = catPage * PAGE_SIZE;
  const visibleCats = REFERENCE_CATEGORIES.slice(catStart, catStart + PAGE_SIZE);
  const rangeLabel = `${catStart + 1}–${Math.min(catStart + PAGE_SIZE, totalCats)} of ${totalCats}`;

  // Filter by letter, category, and typed name query (before state facet counts)
  const preStateMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ENRICHED_PRODUCTS.filter((p) => {
      if (selectedCategory) {
        if (selectedCategory.targetCodes) {
          if (!selectedCategory.targetCodes.includes(p.code)) return false;
        } else if (p.category !== selectedCategory.targetCategory) {
          return false;
        }
      }
      if (!selectedCategory && activeLetter !== 'ALL' && p.firstLetter !== activeLetter) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.code.toLowerCase().includes(q) &&
        !p.categoryLabel.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeLetter, selectedCategory, searchQuery]);

  // Dynamic counts per state option
  const stateCounts = useMemo(() => {
    const counts = { ALL: preStateMatches.length, OH: 0, MI: 0, TX: 0, IN: 0, IL: 0 };
    for (const p of preStateMatches) {
      for (const st of p.states) {
        if (counts[st] !== undefined) counts[st] += 1;
      }
    }
    return counts;
  }, [preStateMatches]);

  // Final displayed list after state filter
  const filteredProducts = useMemo(() => {
    if (selectedState === 'ALL') return preStateMatches;
    return preStateMatches.filter((p) => p.states.includes(selectedState));
  }, [preStateMatches, selectedState]);

  const shouldClamp = !showAllRows && filteredProducts.length > 10;
  const displayedProducts = shouldClamp ? filteredProducts.slice(0, 10) : filteredProducts;

  const headingLabel = (() => {
    if (selectedCategory) return selectedCategory.name;
    if (searchQuery.trim()) return `Results for "${searchQuery.trim()}"`;
    if (activeLetter === 'ALL') return 'All precast products';
    return `Products starting with ${activeLetter}`;
  })();

  const handleReset = () => {
    setLockedLetter('ALL');
    setHoverLetter(null);
    setSelectedState('ALL');
    setSelectedCategory(null);
    setSearchQuery('');
    setShowAllRows(false);
  };

  const handleCategoryClick = (cat) => {
    if (selectedCategory?.id === cat.id) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(cat);
      setLockedLetter('ALL');
      setHoverLetter(null);
      setShowAllRows(false);
      if (onSelectCategory) onSelectCategory(cat.targetCategory);
    }
  };

  const handleLetterClick = (letter) => {
    setSelectedCategory(null);
    setLockedLetter(letter);
    setShowAllRows(false);
  };

  return (
    <section
      id="categories"
      aria-label="Product Categories"
      className="w-full font-sans bg-[#F4F7FB] border-y border-[#00317e]/10 py-4 sm:py-5 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        {/* Main Split: Left Stacked Filter Cards | Right Categories + Compact 5-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
          {/* LEFT SIDEBAR: Separate rounded dark navy A–Z card + white state filter card */}
          <aside className="md:col-span-3 flex flex-col gap-2">
            {/* Dark navy A–Z picker with crisp white tiles */}
            <div className="rounded-[0.5rem] bg-[#002561] text-white p-2.5 shadow-[0_0.35rem_1rem_rgba(0,37,97,0.12)]">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[0.875rem] font-bold tracking-[-0.01em] text-white">
                  Browse by letter
                </h3>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-[0.7rem] font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              <div
                className="mt-1.5 grid grid-cols-7 gap-1"
                onMouseLeave={() => setHoverLetter(null)}
              >
                {ALPHABET.map((letter) => {
                  const hasItems = AVAILABLE_LETTERS.has(letter);
                  const isActive = !selectedCategory && activeLetter === letter;
                  return (
                    <button
                      key={letter}
                      type="button"
                      disabled={!hasItems}
                      aria-pressed={isActive}
                      onMouseEnter={() => {
                        if (hasItems) setHoverLetter(letter);
                      }}
                      onClick={() => handleLetterClick(letter)}
                      className={`h-[1.35rem] rounded-[0.2rem] text-[0.68rem] font-bold transition-all tabular-nums ${
                        isActive
                          ? 'bg-[#006EF1] text-white shadow-[0_0.15rem_0.5rem_rgba(0,110,241,0.4)] cursor-pointer'
                          : hasItems
                          ? 'bg-white text-[#002561] hover:bg-[#F0F6FF] hover:text-[#006EF1] cursor-pointer'
                          : 'bg-white/40 text-[#002561]/55 cursor-default'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}

                <button
                  type="button"
                  aria-pressed={!selectedCategory && activeLetter === 'ALL'}
                  onMouseEnter={() => setHoverLetter('ALL')}
                  onClick={() => handleLetterClick('ALL')}
                  className={`col-span-2 h-[1.35rem] rounded-[0.2rem] text-[0.68rem] font-bold transition-colors cursor-pointer ${
                    !selectedCategory && activeLetter === 'ALL'
                      ? 'bg-[#006EF1] text-white'
                      : 'bg-white text-[#002561] hover:bg-[#F0F6FF] hover:text-[#006EF1]'
                  }`}
                >
                  All
                </button>
              </div>
            </div>

            {/* Separate White State Filter Card */}
            <div className="rounded-[0.5rem] border border-[#00317e]/10 bg-white p-2.5">
              <h3 className="text-[0.85rem] font-bold text-[#00317e]">Filter by state</h3>

              <div className="mt-1 divide-y divide-[#00317e]/8">
                {STATE_OPTIONS.map((st) => {
                  const isActive = selectedState === st.id;
                  const count = stateCounts[st.id] ?? 0;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedState(st.id)}
                      className="w-full py-1 flex items-center justify-between gap-3 text-left group cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? 'border-[#006EF1]'
                              : 'border-[#00317e]/30 group-hover:border-[#00317e]/60'
                          }`}
                        >
                          {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#006EF1]" />}
                        </span>
                        <span
                          className={`text-[0.8125rem] transition-colors ${
                            isActive
                              ? 'font-semibold text-[#00317e]'
                              : 'font-normal text-[#4E6178] group-hover:text-[#00317e]'
                          }`}
                        >
                          {st.label}
                        </span>
                      </span>

                      <span
                        className={`text-xs tabular-nums ${
                          isActive
                            ? 'font-bold text-[#006EF1]'
                            : 'font-medium text-[#6B7E93]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* RIGHT WORKSPACE: Browse categories strip + Compact 5-column product cards */}
          <div className="md:col-span-9 flex flex-col gap-2 min-w-0">
            {/* Top Category Strip Card */}
            <div className="rounded-[0.5rem] border border-[#00317e]/10 bg-white px-4 py-2">
              <div className="flex items-center justify-between gap-3 mb-1">
                <h3 className="text-[0.875rem] font-bold tracking-[-0.01em] text-[#00317e]">
                  Browse categories
                </h3>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#6B7E93] tabular-nums mr-0.5">
                    {rangeLabel}
                  </span>
                  <button
                    type="button"
                    disabled={catPage === 0}
                    onClick={() => setCatPage((p) => Math.max(0, p - 1))}
                    aria-label="Previous categories"
                    className="w-7 h-7 rounded-[0.2rem] border border-[#00317e]/15 bg-white hover:border-[#00317e]/40 disabled:opacity-35 text-[#00317e] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={catPage >= maxCatPage}
                    onClick={() => setCatPage((p) => Math.min(maxCatPage, p + 1))}
                    aria-label="Next categories"
                    className="w-7 h-7 rounded-[0.2rem] border border-[#00317e]/15 bg-white hover:border-[#00317e]/40 disabled:opacity-35 text-[#00317e] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-y-4">
                {visibleCats.map((item, idx) => {
                  const isRowEnd = (idx + 1) % PAGE_SIZE === 0;
                  const isLast = idx === visibleCats.length - 1;
                  const showDivider = !isRowEnd && !isLast;
                  const isSelected = selectedCategory?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleCategoryClick(item)}
                      className={`group relative flex flex-col items-center text-center px-2 py-0.5 cursor-pointer focus:outline-none ${
                        showDivider ? 'md:border-r md:border-[#00317e]/10' : ''
                      }`}
                    >
                      <div className="w-[3.75rem] h-[2.85rem] p-0.5 overflow-hidden flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="eager"
                          decoding="async"
                          className={`max-w-full max-h-full object-contain pe-render-clean transition-transform duration-300 group-hover:scale-105 ${
                            item.id === 'curb-inlets' ? 'scale-[1.18]' : ''
                          }`}
                        />
                      </div>
                      <span
                        className={`mt-1 text-[0.7rem] leading-tight transition-colors ${
                          isSelected
                            ? 'font-bold text-[#006EF1]'
                            : 'font-semibold text-[#00317e] group-hover:text-[#006EF1]'
                        }`}
                      >
                        {item.name}
                      </span>
                      {isSelected && (
                        <span className="mt-1 h-[2px] w-7 bg-[#006EF1] rounded-full" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filtered Products Header + Name Filter + Live Count */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <h3 className="text-[1.1rem] font-bold tracking-[-0.02em] text-[#00317e] truncate">
                  {headingLabel}
                </h3>
                {selectedCategory && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(null)}
                    className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-[#006EF1] hover:underline cursor-pointer shrink-0"
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#6B7E93] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (e.target.value.trim()) {
                        setLockedLetter('ALL');
                        setHoverLetter(null);
                      }
                    }}
                    placeholder="Filter by name..."
                    aria-label="Filter products by name"
                    className="h-8 w-40 sm:w-44 pl-8 pr-7 rounded-[0.2rem] border border-[#00317e]/14 bg-white text-xs text-[#00317e] placeholder:text-[#7E8FA2] focus:outline-none focus:border-[#00317e] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear name filter"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6B7E93] hover:text-[#00317e] cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <span className="text-xs font-medium text-[#5B6E82] tabular-nums whitespace-nowrap">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                </span>
              </div>
            </div>

            {/* Compact 5-Column Vertical Product Cards */}
            {displayedProducts.length === 0 ? (
              <div className="rounded-[0.5rem] border border-[#00317e]/10 bg-white p-8 flex flex-col items-center justify-center text-center">
                <p className="text-sm font-medium text-[#00317e]">
                  No products match this filter combination.
                </p>
                <p className="text-xs text-[#5B6E82] mt-1">
                  Try switching to All states or clearing the letter and name filters.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 h-8 px-4 rounded-[0.2rem] bg-[#002561] hover:bg-[#006EF1] text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {displayedProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => onViewProduct?.(product)}
                    title={`${product.name} (${product.code}) — Click for specs & quote`}
                    className="group h-full rounded-[0.45rem] border border-[#00317e]/10 hover:border-[#006EF1]/45 bg-white px-2 py-1.5 flex flex-col items-center justify-between text-center transition-all hover:shadow-[0_0.3rem_1rem_rgba(0,49,126,0.08)] hover:-translate-y-0.5 cursor-pointer"
                  >
                    <div className="w-full h-[3.9rem] flex items-center justify-center p-0.5">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-w-[3.75rem] max-h-[3.25rem] w-auto h-auto object-contain pe-render-clean transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <span className="mt-1 min-h-[1.55rem] flex items-start justify-center text-[0.66rem] font-bold leading-[1.18] text-[#00317e] group-hover:text-[#006EF1] line-clamp-2 transition-colors">
                      {product.name}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Expand toggle when more than 10 products match */}
            {filteredProducts.length > 10 && (
              <div className="flex justify-center pt-0.5">
                <button
                  type="button"
                  onClick={() => setShowAllRows((v) => !v)}
                  className="h-7 px-3.5 rounded-[0.2rem] border border-[#00317e]/18 bg-white hover:border-[#00317e] text-[0.72rem] font-semibold text-[#00317e] transition-colors cursor-pointer"
                >
                  {showAllRows ? 'Show fewer products' : `Show all ${filteredProducts.length} products`}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
