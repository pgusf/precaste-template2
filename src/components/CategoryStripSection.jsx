import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';

const REFERENCE_CATEGORIES = [
  {
    id: 'manholes',
    name: 'Manholes',
    image: '/images/categories/sanitary-ring.webp',
    targetCategory: 'manholes',
    cropStyle: { height: '90%', width: 'auto', maxWidth: 'none', transform: 'translateX(33%)' },
  },
  {
    id: 'catch-basins',
    name: 'Catch Basins',
    image: '/images/categories/catch-basin.webp',
    targetCategory: 'catch-basins',
  },
  {
    id: 'septic-tanks',
    name: 'Septic Tanks',
    image: '/images/categories/septic-tank.webp',
    targetCategory: 'septic',
    cropStyle: { height: '90%', width: 'auto', maxWidth: 'none', transform: 'translateX(35%)' },
  },
  {
    id: 'grease-traps',
    name: 'Grease Traps',
    image: '/images/categories/septic-tank.webp',
    targetCategory: 'septic',
    cropStyle: { height: '90%', width: 'auto', maxWidth: 'none', transform: 'translateX(-33%)' },
  },
  {
    id: 'leaching-galleys',
    name: 'Leaching Galleys',
    image: '/images/categories/leaching-galley.webp',
    targetCategory: 'trench',
    cropStyle: { height: '86%', width: 'auto', maxWidth: 'none', transform: 'translateX(-27%)' },
  },
  {
    id: 'solid-rings',
    name: 'Solid Rings',
    image: '/images/categories/solid-ring.webp',
    targetCategory: 'manholes',
    cropStyle: { height: '86%', width: 'auto', maxWidth: 'none', transform: 'translateX(30%)' },
  },
  {
    id: 'distribution-boxes',
    name: 'Distribution Boxes',
    image: '/images/categories/distribution-box.webp',
    targetCategory: 'vaults',
  },
  {
    id: 'dry-wells',
    name: 'Dry Wells',
    image: '/images/categories/storm-ring.webp',
    targetCategory: 'catch-basins',
    cropStyle: { height: '84%', width: 'auto', maxWidth: 'none', transform: 'translateX(-29%)' },
  },
  {
    id: 'domes',
    name: 'Domes',
    image: '/images/categories/high-dome.webp',
    targetCategory: 'manholes',
    cropStyle: { height: '82%', width: 'auto', maxWidth: 'none', transform: 'translateX(30.5%)' },
  },
  {
    id: 'curb-stops',
    name: 'Curb Stops',
    image: '/images/categories/curb-stop.webp',
    targetCategory: 'trench',
  },
  {
    id: 'circular-slabs',
    name: 'Circular Slabs',
    image: '/images/categories/precast-slab.webp',
    targetCategory: 'vaults',
    cropStyle: { height: '66%', width: 'auto', maxWidth: 'none', transform: 'translateX(-26.5%)' },
  },
  {
    id: 'retaining-blocks',
    name: 'Retaining Blocks',
    image: '/images/categories/stone-block.png',
    targetCategory: 'vaults',
  },
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const PAGE_SIZE = 6;

const STATE_OPTIONS = [
  { id: 'ALL', label: 'All states' },
  { id: 'IN', label: 'Indiana' },
  { id: 'IL', label: 'Illinois' },
  { id: 'OH', label: 'Ohio' },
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
  states: STATE_AVAILABILITY[p.code] || ['IN', 'IL', 'OH'],
}));

const AVAILABLE_LETTERS = new Set(ENRICHED_PRODUCTS.map((p) => p.firstLetter));

function getShortSpec(product) {
  return `${product.code} · ${product.loadRating}`;
}

export default function CategoryStripSection({
  onSelectCategory,
  onViewProduct,
  onOpenQuote,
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
      if (selectedCategory && p.category !== selectedCategory.targetCategory) return false;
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
    const counts = { ALL: preStateMatches.length, IN: 0, IL: 0, OH: 0 };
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

  const isUnfilteredAll =
    !selectedCategory && activeLetter === 'ALL' && !searchQuery.trim() && !showAllRows;
  const displayedProducts = isUnfilteredAll ? filteredProducts.slice(0, 6) : filteredProducts;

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
      className="w-full font-sans bg-[#F4F7FB] border-b border-[#013366]/10 py-6 sm:py-8 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h2 className="font-sans text-[2rem] sm:text-[2.25rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#013366]">
              Product <span className="text-[#C90B17]">Categories</span>
            </h2>
            <p className="mt-1.5 font-sans text-[0.875rem] font-normal text-[#4E6178]">
              Hover over a letter to preview products, or click to keep your selection.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote?.(null)}
            className="w-fit inline-flex items-center gap-2 h-10 px-5 rounded-[0.2rem] bg-[#C90B17] hover:bg-[#9F0812] text-white font-sans text-[0.8125rem] font-semibold transition-colors cursor-pointer shrink-0"
          >
            <span>Request a quote</span>
            <ArrowUpRight className="w-4 h-4 stroke-[1.8]" />
          </button>
        </div>

        {/* Main Split: Left A–Z + State Sidebar | Right Categories + Matching Products */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* LEFT PANEL: Browse by letter (navy) + Filter by state (white) */}
          <aside className="md:col-span-4 rounded-[0.3rem] border border-[#013366]/10 overflow-hidden bg-white flex flex-col">
            {/* Dark navy A–Z picker */}
            <div className="bg-[#01264D] text-white p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[0.95rem] font-bold tracking-[-0.01em] text-white">
                  Browse by letter
                </h3>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <div
                className="mt-4 grid grid-cols-7 gap-1.5"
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
                      className={`h-9 rounded-[0.2rem] border text-xs font-semibold transition-all tabular-nums ${
                        isActive
                          ? 'bg-[#C90B17] border-[#C90B17] text-white shadow-[0_0.2rem_0.65rem_rgba(201,11,23,0.35)] cursor-pointer'
                          : hasItems
                          ? 'bg-white/[0.04] border-white/25 text-white hover:bg-white/[0.14] hover:border-white/50 cursor-pointer'
                          : 'bg-transparent border-white/10 text-white/28 cursor-default'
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
                  className={`col-span-2 h-9 rounded-[0.2rem] border text-xs font-semibold transition-colors cursor-pointer ${
                    !selectedCategory && activeLetter === 'ALL'
                      ? 'bg-[#C90B17] border-[#C90B17] text-white'
                      : 'bg-white/[0.04] border-white/25 text-white hover:bg-white/[0.14] hover:border-white/50'
                  }`}
                >
                  All
                </button>
              </div>
            </div>

            {/* White State / Region Filter */}
            <div className="bg-white p-5 flex-1">
              <h3 className="text-[0.875rem] font-bold text-[#013366]">Filter by state</h3>

              <div className="mt-3 divide-y divide-[#013366]/8">
                {STATE_OPTIONS.map((st) => {
                  const isActive = selectedState === st.id;
                  const count = stateCounts[st.id] ?? 0;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedState(st.id)}
                      className="w-full py-2.5 flex items-center justify-between gap-3 text-left group cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? 'border-[#C90B17]'
                              : 'border-[#013366]/30 group-hover:border-[#013366]/60'
                          }`}
                        >
                          {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#C90B17]" />}
                        </span>
                        <span
                          className={`text-[0.84rem] transition-colors ${
                            isActive
                              ? 'font-semibold text-[#013366]'
                              : 'font-normal text-[#4E6178] group-hover:text-[#013366]'
                          }`}
                        >
                          {st.label}
                        </span>
                      </span>

                      <span
                        className={`text-xs tabular-nums ${
                          isActive
                            ? 'font-bold text-[#C90B17]'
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

          {/* RIGHT WORKSPACE: Browse categories strip + Filtered product cards */}
          <div className="md:col-span-8 flex flex-col gap-5 min-w-0">
            {/* Top Category Strip Card */}
            <div className="rounded-[0.3rem] border border-[#013366]/10 bg-white px-5 py-4">
              <div className="flex items-center justify-between gap-3 mb-3">
                <h3 className="text-[0.95rem] font-bold tracking-[-0.01em] text-[#013366]">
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
                    className="w-7 h-7 rounded-[0.2rem] border border-[#013366]/15 bg-white hover:border-[#013366]/40 disabled:opacity-35 text-[#013366] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={catPage >= maxCatPage}
                    onClick={() => setCatPage((p) => Math.min(maxCatPage, p + 1))}
                    aria-label="Next categories"
                    className="w-7 h-7 rounded-[0.2rem] border border-[#013366]/15 bg-white hover:border-[#013366]/40 disabled:opacity-35 text-[#013366] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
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
                      className={`group relative flex flex-col items-center text-center px-2 py-1.5 cursor-pointer focus:outline-none ${
                        showDivider ? 'md:border-r md:border-[#013366]/10' : ''
                      }`}
                    >
                      <div className="w-[4.25rem] h-[4.25rem] overflow-hidden flex items-center justify-center">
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
                      <span
                        className={`mt-2 text-[0.75rem] leading-tight transition-colors ${
                          isSelected
                            ? 'font-bold text-[#C90B17]'
                            : 'font-semibold text-[#013366] group-hover:text-[#C90B17]'
                        }`}
                      >
                        {item.name}
                      </span>
                      {isSelected && (
                        <span className="mt-1 h-[2px] w-7 bg-[#C90B17] rounded-full" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filtered Products Header + Name Filter + Live Count */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <h3 className="text-[1.1rem] font-bold tracking-[-0.02em] text-[#013366] truncate">
                  {headingLabel}
                </h3>
                {selectedCategory && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(null)}
                    className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-[#C90B17] hover:underline cursor-pointer shrink-0"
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
                    className="h-8 w-40 sm:w-44 pl-8 pr-7 rounded-[0.2rem] border border-[#013366]/14 bg-white text-xs text-[#013366] placeholder:text-[#7E8FA2] focus:outline-none focus:border-[#013366] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear name filter"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6B7E93] hover:text-[#013366] cursor-pointer"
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

            {/* 3-Column Horizontal Product Cards */}
            {displayedProducts.length === 0 ? (
              <div className="flex-1 rounded-[0.3rem] border border-[#013366]/10 bg-white p-8 flex flex-col items-center justify-center text-center">
                <p className="text-sm font-medium text-[#013366]">
                  No products match this filter combination.
                </p>
                <p className="text-xs text-[#5B6E82] mt-1">
                  Try switching to All states or clearing the letter and name filters.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 h-8 px-4 rounded-[0.2rem] bg-[#01264D] hover:bg-[#C90B17] text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                {displayedProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group rounded-[0.3rem] border border-[#013366]/10 hover:border-[#C90B17]/35 bg-white p-3.5 flex items-center gap-3 transition-all hover:shadow-[0_0.375rem_1.25rem_rgba(1,51,102,0.08)]"
                  >
                    <button
                      type="button"
                      onClick={() => onViewProduct?.(product)}
                      className="w-[4.25rem] h-[4.25rem] shrink-0 flex items-center justify-center bg-white cursor-pointer"
                      aria-label={`Preview ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-w-full max-h-full object-contain pe-render-clean transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>

                    <div className="min-w-0 flex-1 flex flex-col justify-between">
                      <div>
                        <button
                          type="button"
                          onClick={() => onViewProduct?.(product)}
                          className="text-left text-[0.8125rem] font-bold text-[#013366] group-hover:text-[#C90B17] leading-[1.25] line-clamp-2 transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <div className="mt-0.5 text-[0.6875rem] text-[#5B6E82] truncate">
                          {getShortSpec(product)}
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center gap-3 text-[0.72rem] font-semibold">
                        <button
                          type="button"
                          onClick={() => onViewProduct?.(product)}
                          className="inline-flex items-center gap-1 text-[#013366] hover:text-[#C90B17] transition-colors cursor-pointer"
                        >
                          <span>Preview</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenQuote?.(product)}
                          className="inline-flex items-center gap-0.5 text-[#C90B17] hover:text-[#9F0812] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3 stroke-[2.5]" />
                          <span>Quote</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Expand toggle when viewing unfiltered All */}
            {!selectedCategory && activeLetter === 'ALL' && !searchQuery.trim() && filteredProducts.length > 6 && (
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => setShowAllRows((v) => !v)}
                  className="h-8 px-4 rounded-[0.2rem] border border-[#013366]/18 bg-white hover:border-[#013366] text-xs font-semibold text-[#013366] transition-colors cursor-pointer"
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
