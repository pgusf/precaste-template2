import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, LayoutGrid } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';

const FEATURED_CODES = ['CB-TG26', 'MH-EC48', 'ST-2000-3R', 'UV-JH36'];

const TABS = [
  { id: 'featured', label: 'Featured' },
  { id: 'catch-basins', label: 'Catch basins' },
  { id: 'manholes', label: 'Manholes' },
  { id: 'septic', label: 'Septic tanks' },
  { id: 'vaults', label: 'Utility vaults' },
  { id: 'trench', label: 'Trenches' },
];

export default function PrecastProductsSection({ onViewProduct }) {
  const [activeTab, setActiveTab] = useState('featured');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    if (showAll) return PRODUCTS;
    if (activeTab === 'featured') {
      return FEATURED_CODES.map((code) => PRODUCTS.find((p) => p.code === code)).filter(Boolean);
    }
    return PRODUCTS.filter((p) => p.category === activeTab);
  }, [activeTab, showAll]);

  const handleTab = (id) => {
    setActiveTab(id);
    setShowAll(false);
  };

  return (
    <section
      id="precast-products"
      aria-label="Precast Products"
      className="w-full font-sans bg-white border-b border-[#013366]/10 py-6 sm:py-7 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-sans text-[2rem] sm:text-[2.35rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#013366]">
            Precast <span className="text-[#C90B17]">Products</span>
          </h2>

          <a
            href="#flipbook"
            className="w-fit inline-flex items-center gap-2 h-10 px-5 rounded-[0.25rem] bg-[#C90B17] hover:bg-[#9F0812] text-white font-sans text-sm font-medium transition-colors"
          >
            View full catalog
            <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
          </a>
        </div>

        {/* Clean Horizontal Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#013366]/10">
          <div className="flex items-center gap-x-6 sm:gap-x-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TABS.map((tab) => {
              const active = !showAll && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTab(tab.id)}
                  className={`relative pb-3 font-sans text-[0.8125rem] sm:text-[0.875rem] whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'text-[#C90B17] font-semibold'
                      : 'text-[#5B6E82] hover:text-[#013366] font-normal'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[1px] h-[0.125rem] bg-[#C90B17]" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className={`pb-3 inline-flex items-center gap-1.5 font-sans text-[0.8125rem] sm:text-[0.875rem] whitespace-nowrap transition-colors cursor-pointer ${
              showAll
                ? 'text-[#C90B17] font-semibold'
                : 'text-[#013366] hover:text-[#C90B17] font-medium'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>{showAll ? 'Show featured' : `All ${PRODUCTS.length} products`}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${showAll ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* Clean 4-Column Frameless Product Showcase (uses real PRODUCTS data) */}
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {filtered.map((product, idx) => {
            const isRowEnd4 = (idx + 1) % 4 === 0;
            const isLast = idx === filtered.length - 1;
            const totalRows = Math.ceil(filtered.length / 4);
            const currentRow = Math.floor(idx / 4) + 1;
            const showBottomRule = currentRow < totalRows;
            const showRightRule = !isRowEnd4 && !isLast;

            return (
              <article
                key={product.id}
                onClick={() => onViewProduct?.(product)}
                className={`group flex flex-col justify-between py-7 cursor-pointer transition-colors ${
                  idx % 4 === 0 ? 'md:pr-7' : isRowEnd4 ? 'md:pl-7' : 'md:px-7'
                } ${showRightRule ? 'md:border-r md:border-[#013366]/10' : ''} ${
                  showBottomRule ? 'border-b border-[#013366]/10' : ''
                }`}
              >
                <div>
                  <div className="h-[12.5rem] sm:h-[13.5rem] w-full flex items-center justify-center p-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading={idx < 4 ? 'eager' : 'lazy'}
                      className="max-h-full max-w-full object-contain pe-render-clean transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-3 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-[#C90B17]">
                    {product.code}
                  </div>

                  <h3 className="mt-1 font-sans text-[1.2rem] sm:text-[1.25rem] font-bold tracking-[-0.02em] leading-snug text-[#013366] group-hover:text-[#C90B17] transition-colors line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="mt-1.5 font-sans text-[0.8125rem] font-normal text-[#4E6178] leading-[1.55] line-clamp-2">
                    {product.summary}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewProduct?.(product);
                    }}
                    className="inline-flex items-center gap-1.5 font-sans text-[0.8125rem] font-semibold text-[#013366] group-hover:text-[#C90B17] transition-colors cursor-pointer"
                  >
                    View details
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
