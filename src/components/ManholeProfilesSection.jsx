import { useState } from 'react';
import { ArrowUpRight, Columns2, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';

const PROFILES = [
  {
    num: '01',
    code: 'OH-MH3-FS',
    label: 'Flat-Top Manhole',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-28 at 10.00.16 PM.jpeg'),
    topShort: 'Flat slab',
    baseShort: 'Round',
    topType: 'Flat slab top w/ cast frame',
    baseType: '48" circular barrel base',
    standard: 'Ohio DOT · Page 58',
    loadRating: 'HL-93 / HS-20',
    concrete: '5,000 psi reinforced',
    ports: '12"–24" side stub-out',
  },
  {
    num: '02',
    code: 'MI-MH1-R1G',
    label: 'Cone-Top Manhole',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-29 at 8.39.23 PM.jpeg'),
    topShort: 'Tapered cone',
    baseShort: 'Round',
    topType: 'Eccentric cone transition',
    baseType: 'Circular modular barrel',
    standard: 'Michigan DOT · R-1-G (p.18)',
    loadRating: 'HL-93 / HS-20',
    concrete: '5,000 psi air-entrained',
    ports: '8"–18" lower pipe stub',
  },
  {
    num: '03',
    code: 'MI-MHB2-R4E',
    label: 'Square-Base Manhole',
    image: encodeURI('/new-data/WhatsApp Image 2026-12-29 at 4.41.51 PM.jpeg'),
    topShort: 'Tapered cone',
    baseShort: 'Square',
    topType: 'Eccentric cone access shaft',
    baseType: 'Heavy square junction box',
    standard: 'Michigan DOT · R-4-E (p.34)',
    loadRating: 'HL-93 traffic',
    concrete: '5,500 psi structural',
    ports: 'Dual orthogonal mains',
  },
];

export default function ManholeProfilesSection({ onViewProduct, onOpenQuote }) {
  const [compareOpen, setCompareOpen] = useState(false);

  const items = PROFILES.map((item) => ({
    ...item,
    product: PRODUCTS.find((p) => p.code === item.code) || null,
  }));

  const handleOpen = (item) => {
    if (item.product && onViewProduct) {
      onViewProduct(item.product);
    }
  };

  return (
    <section
      id="manhole-profiles"
      aria-label="Manhole Profiles"
      className="w-full font-sans bg-white border-b border-[#00317e]/10 py-7 sm:py-8 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#006EF1] shrink-0" />
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#00317e]">
                Precast Structures
              </span>
            </div>

            <h2 className="mt-1 font-sans text-[1.9rem] sm:text-[2.25rem] font-bold uppercase tracking-[-0.025em] leading-[1.06] text-[#00317e]">
              Manhole <span className="text-[#006EF1]">Profiles</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="h-9 px-4 rounded-[0.2rem] bg-[#006EF1] hover:bg-[#0054BC] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
          >
            <span>Compare profiles</span>
            <Columns2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Crisp Architectural Matrix Table with Solid Navy Left Column */}
        <div className="mt-4 border border-[#00317e]/12 bg-white overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse table-fixed">
            <tbody>
              {/* Header + Assembly Row */}
              <tr>
                <td className="w-[16%] bg-[#002561] text-white align-top p-4 border-r border-white/10">
                  <div className="text-xs font-bold uppercase tracking-[0.06em]">Profile</div>
                  <div
                    aria-hidden="true"
                    className="mt-2 h-2 w-full opacity-25"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(-45deg, #FFFFFF 0 1px, transparent 1px 5px)',
                    }}
                  />
                  <div className="mt-16 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-white/65">
                    Assembly
                  </div>
                </td>

                {items.map((item, idx) => (
                  <td
                    key={item.code}
                    onClick={() => handleOpen(item)}
                    className={`w-[28%] align-top p-0 cursor-pointer group hover:bg-[#F7FAFD] transition-colors ${
                      idx > 0 ? 'border-l border-[#00317e]/10' : ''
                    }`}
                  >
                    <div className="px-4 py-3 flex items-center justify-between gap-2 border-b border-[#00317e]/8">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[0.6875rem] font-semibold text-[#006EF1] tabular-nums shrink-0">
                          {item.num}
                        </span>
                        <span className="text-[0.875rem] font-bold text-[#00317e] group-hover:text-[#006EF1] truncate transition-colors">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#00317e]/65 group-hover:text-[#006EF1] shrink-0" />
                    </div>

                    <div className="h-[12.5rem] p-4 flex items-center justify-center bg-gradient-to-b from-white via-[#F9FBFD] to-[#F3F6FA]">
                      <img
                        src={item.image}
                        alt={item.label}
                        className="max-h-full max-w-full object-contain pe-render-clean transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                  </td>
                ))}
              </tr>

              {/* TOP Row */}
              <tr className="border-t border-[#00317e]/10">
                <th className="bg-[#002561] text-white text-left px-4 py-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] border-t border-white/12">
                  Top
                </th>
                {items.map((item, idx) => (
                  <td
                    key={`${item.code}-top`}
                    onClick={() => handleOpen(item)}
                    className={`py-2.5 px-4 text-center text-xs font-semibold text-[#00317e] cursor-pointer ${
                      idx > 0 ? 'border-l border-[#00317e]/10' : ''
                    }`}
                  >
                    {item.topShort}
                  </td>
                ))}
              </tr>

              {/* BASE Row */}
              <tr className="border-t border-[#00317e]/10">
                <th className="bg-[#002561] text-white text-left px-4 py-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] border-t border-white/12">
                  Base
                </th>
                {items.map((item, idx) => (
                  <td
                    key={`${item.code}-base`}
                    onClick={() => handleOpen(item)}
                    className={`py-2.5 px-4 text-center text-xs font-semibold text-[#00317e] cursor-pointer ${
                      idx > 0 ? 'border-l border-[#00317e]/10' : ''
                    }`}
                  >
                    {item.baseShort}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Side-by-Side Profile Comparison Modal */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-[190] bg-[#00173d]/75 backdrop-blur-[0.125rem] flex items-center justify-center p-4"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-[0.375rem] border border-[#00317e]/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#002561] text-white flex items-center justify-between">
              <span className="text-sm font-semibold">Compare Manhole Profiles</span>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
                className="w-7 h-7 rounded-[0.2rem] bg-white/10 hover:bg-[#006EF1] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#00317e]/12">
                    <th className="py-2 pr-4 font-semibold text-[#5B6E82] w-[22%]">Specification</th>
                    {items.map((item) => (
                      <th key={item.code} className="py-2 px-3 text-center w-[26%]">
                        <div className="h-24 flex items-center justify-center mb-2">
                          <img
                            src={item.image}
                            alt={item.label}
                            className="max-h-full max-w-full object-contain pe-render-clean"
                          />
                        </div>
                        <div className="text-[0.8125rem] font-bold text-[#00317e]">{item.label}</div>
                        <div className="text-[0.6875rem] font-medium text-[#006EF1]">{item.code}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#00317e]/10 text-[#00317e]">
                  {[
                    ['Top section', 'topType'],
                    ['Base geometry', 'baseType'],
                    ['DOT standard', 'standard'],
                    ['Load rating', 'loadRating'],
                    ['Concrete mix', 'concrete'],
                    ['Pipe ports', 'ports'],
                  ].map(([label, key]) => (
                    <tr key={key}>
                      <td className="py-2.5 pr-4 font-medium text-[#5B6E82]">{label}</td>
                      {items.map((item) => (
                        <td key={item.code} className="py-2.5 px-3 text-center font-medium">
                          {item[key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="mt-4 pt-3.5 border-t border-[#00317e]/10 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setCompareOpen(false);
                    onOpenQuote?.({
                      code: 'MH-PROFILES',
                      name: 'Manhole Profiles Package (Flat / Cone / Square-Base)',
                      categoryLabel: 'Manholes & Cones',
                    });
                  }}
                  className="h-9 px-5 rounded-[0.2rem] bg-[#006EF1] hover:bg-[#0054BC] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Request profile quote</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
