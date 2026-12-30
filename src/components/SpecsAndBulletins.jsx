import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { BULLETINS, SPEC_WIZARD_ENTRIES } from '../data/siteContent';

export function KpiBanner() {
  const stats = [
    { val: '50+', label: 'U.S. states and Canadian provinces' },
    { val: '24', label: 'Standard 3D assemblies' },
    { val: '5,000+', label: 'Concrete design strength (psi)' },
    { val: '100%', label: 'Precaster-ready shop submittals' },
  ];

  return (
    <section
      aria-label="Key Engineering Metrics"
      className="w-full font-sans bg-[#0062D6] text-white"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem] py-5 sm:py-6 grid grid-cols-2 md:grid-cols-4 gap-y-4">
        {stats.map((s, idx) => (
          <div
            key={s.label}
            className={`px-3 sm:px-5 text-center flex flex-col items-center justify-center ${
              idx > 0 ? 'md:border-l md:border-white/25' : ''
            }`}
          >
            <div className="font-sans text-3xl sm:text-[2.5rem] md:text-[2.75rem] font-bold tracking-[-0.02em] leading-none text-white">
              {s.val}
            </div>
            <div className="font-sans text-xs sm:text-[0.8125rem] font-normal text-white/90 mt-2.5 leading-snug">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const REGION_NAMES = {
  US: 'UNITED STATES',
  CA: 'CANADA',
  EU: 'EUROPE',
};

export function SpecWizard() {
  const [regionFilter, setRegionFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [selectedKey, setSelectedKey] = useState(`${SPEC_WIZARD_ENTRIES[7].region}-${SPEC_WIZARD_ENTRIES[7].code}`);

  const types = [
    { id: 'ALL', label: 'All assemblies' },
    { id: 'Catch Basins', label: 'Catch basins' },
    { id: 'Manholes', label: 'Manholes' },
    { id: 'Septic Tanks', label: 'Septic tanks' },
    { id: 'Trenches', label: 'Trenches' },
    { id: 'Vaults', label: 'Vaults' },
  ];

  const rows = useMemo(() => {
    return SPEC_WIZARD_ENTRIES.filter((entry) => {
      if (regionFilter !== 'ALL' && entry.region !== regionFilter) return false;
      if (typeFilter !== 'ALL' && entry.type !== typeFilter) return false;
      return true;
    });
  }, [regionFilter, typeFilter]);

  const activeEntry =
    rows.find((r) => `${r.region}-${r.code}` === selectedKey) || rows[0] || SPEC_WIZARD_ENTRIES[0];

  return (
    <section
      id="specs"
      aria-label="Standards and Compliance Matrix"
      className="w-full font-sans bg-white py-5 sm:py-6 border-b border-[#00317e]/10 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        {/* Header Row + Region Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <h2 className="font-sans text-[2rem] sm:text-[2.35rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#00317e]">
              Standards &amp; <span className="text-[#006EF1]">Compliance Matrix</span>
            </h2>
            <p className="mt-2 font-sans text-[0.9rem] font-normal text-[#4E6178]">
              Select an assembly to review its design code, load class and concrete mix.
            </p>
          </div>

          <div className="self-start md:self-auto">
            <div className="font-sans text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-[#5B6E82] mb-1.5">
              Region
            </div>
            <div className="inline-flex rounded-[0.2rem] border border-[#00317e]/15 overflow-hidden divide-x divide-[#00317e]/12 bg-white">
              {[
                { id: 'ALL', label: 'All regions' },
                { id: 'US', label: 'US' },
                { id: 'CA', label: 'CA' },
                { id: 'EU', label: 'EU' },
              ].map((reg) => {
                const active = regionFilter === reg.id;
                return (
                  <button
                    key={reg.id}
                    type="button"
                    onClick={() => setRegionFilter(reg.id)}
                    className={`px-4 sm:px-5 h-9 font-sans text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#002561] text-white'
                        : 'bg-white text-[#00317e] hover:bg-[#F4F8FC]'
                    }`}
                  >
                    {reg.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean Horizontal Filter Tabs */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#00317e]/10">
          <div className="flex items-center gap-x-6 sm:gap-x-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {types.map((t) => {
              const active = typeFilter === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTypeFilter(t.id)}
                  className={`relative pb-3 font-sans text-[0.8125rem] sm:text-[0.875rem] whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'text-[#006EF1] font-semibold'
                      : 'text-[#5B6E82] hover:text-[#00317e] font-normal'
                  }`}
                >
                  {t.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[1px] h-[0.125rem] bg-[#006EF1]" />
                  )}
                </button>
              );
            })}
          </div>

          <span className="pb-3 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-[#5B6E82] tabular-nums">
            {rows.length} / {SPEC_WIZARD_ENTRIES.length} profiles
          </span>
        </div>

        {/* Split: Clean Compliance Table + Right Visual Preview Card */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: Crisp Executive Table */}
          <div className="md:col-span-9 overflow-x-auto bg-white">
            <table className="w-full min-w-[40rem] text-left border-collapse">
              <thead>
                <tr className="bg-[#002561] text-white font-sans text-[0.8125rem] font-semibold">
                  <th className="py-3.5 px-4">Region</th>
                  <th className="py-3.5 px-4">Assembly</th>
                  <th className="py-3.5 px-4">Governing code</th>
                  <th className="py-3.5 px-4">Load class</th>
                  <th className="py-3.5 px-4">Mix</th>
                  <th className="py-3.5 px-4">Design scope</th>
                </tr>
              </thead>
              <tbody className="text-[0.8125rem] divide-y divide-[#00317e]/10 border-b border-[#00317e]/10">
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-[#5B6E82]">
                      No matching specification records for this filter combination.
                    </td>
                  </tr>
                ) : (
                  rows.map((r) => {
                    const rowKey = `${r.region}-${r.code}`;
                    const isSelected = rowKey === `${activeEntry.region}-${activeEntry.code}`;
                    return (
                      <tr
                        key={rowKey}
                        onClick={() => setSelectedKey(rowKey)}
                        onMouseEnter={() => setSelectedKey(rowKey)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#F0F6FF] shadow-[inset_0.1875rem_0_0_#006EF1]'
                            : 'bg-white hover:bg-[#F4F8FC]'
                        }`}
                      >
                        <td
                          className={`py-3.5 px-4 text-xs font-medium whitespace-nowrap ${
                            isSelected ? 'text-[#006EF1]' : 'text-[#5B6E82]'
                          }`}
                        >
                          {r.region}
                        </td>
                        <td
                          className={`py-3.5 px-4 font-semibold whitespace-nowrap ${
                            isSelected ? 'text-[#006EF1]' : 'text-[#00317e]'
                          }`}
                        >
                          {r.assembly || r.type}
                        </td>
                        <td
                          className={`py-3.5 px-4 whitespace-nowrap ${
                            isSelected ? 'text-[#006EF1] font-semibold' : 'text-[#00317e] font-normal'
                          }`}
                        >
                          {r.code}
                        </td>
                        <td className="py-3.5 px-4 text-[#00317e] whitespace-nowrap">
                          {r.load}
                        </td>
                        <td className="py-3.5 px-4 text-[#00317e] whitespace-nowrap tabular-nums">
                          {r.psi}
                        </td>
                        <td className="py-3.5 px-4 text-[#4E6178] whitespace-nowrap">
                          {r.scope || r.note}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* RIGHT: Clean Vertical Preview Card */}
          <div className="md:col-span-3 flex flex-col rounded-[0.2rem] border border-[#00317e]/12 bg-white overflow-hidden">
            <div className="relative bg-white p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-sans text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-[#006EF1]">
                  {REGION_NAMES[activeEntry.region] || activeEntry.region} / {(activeEntry.assembly || activeEntry.type).toUpperCase()}
                </span>
                <a
                  href="#precast-products"
                  aria-label="Inspect unit in products"
                  className="text-[#00317e]/70 hover:text-[#006EF1] transition-colors shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="aspect-square max-h-[12.5rem] mx-auto flex items-center justify-center p-2">
                <img
                  key={`${activeEntry.region}-${activeEntry.code}`}
                  src={activeEntry.image}
                  alt={activeEntry.title}
                  className="max-h-full max-w-full object-contain pe-render-clean"
                />
              </div>
            </div>

            <div className="flex-1 flex flex-col bg-[#F4F7FB] border-t border-[#00317e]/8 p-5">
              <h3 className="font-sans text-[1.1rem] font-bold tracking-[-0.02em] leading-snug text-[#00317e]">
                {activeEntry.title}
              </h3>
              <div className="mt-1.5 font-sans text-xs font-medium text-[#006EF1]">
                {activeEntry.code}
              </div>

              <div className="mt-4 pt-3.5 border-t border-[#00317e]/10 grid grid-cols-2 gap-3">
                <div>
                  <div className="font-sans text-[0.6875rem] text-[#5B6E82]">Load class</div>
                  <div className="font-sans text-xs font-semibold text-[#00317e] mt-0.5">
                    {activeEntry.load}
                  </div>
                </div>
                <div className="pl-3 border-l border-[#00317e]/12">
                  <div className="font-sans text-[0.6875rem] text-[#5B6E82]">Concrete mix</div>
                  <div className="font-sans text-xs font-semibold text-[#00317e] mt-0.5">
                    {activeEntry.psi}
                  </div>
                </div>
              </div>

              <p className="mt-4 font-sans text-xs font-normal text-[#4E6178] leading-relaxed">
                {activeEntry.note}
              </p>

              <a
                href="#precast-products"
                className="mt-auto pt-4 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#00317e] hover:text-[#006EF1] transition-colors"
              >
                Inspect unit
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BulletinsSection({ onReadBulletin }) {
  return (
    <section
      id="bulletins"
      aria-label="Technical Bulletins"
      className="w-full font-sans bg-[#F4F7FB] text-[#00317e] py-5 sm:py-6 border-t border-[#00317e]/8 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-sans text-[2rem] sm:text-[2.35rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#00317e]">
              Technical <span className="text-[#006EF1]">Bulletins</span>
            </h2>
            <p className="mt-2.5 font-sans text-[0.9rem] font-normal text-[#4E6178] leading-snug">
              Engineering guidance and field notes for precast teams.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onReadBulletin(BULLETINS[0])}
            className="self-start sm:self-center inline-flex items-center gap-2 font-sans text-[0.875rem] font-semibold text-[#00317e] hover:text-[#006EF1] transition-colors cursor-pointer shrink-0"
          >
            All bulletins
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Column Frameless Editorial Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {BULLETINS.map((b) => (
            <article
              key={b.id}
              onClick={() => onReadBulletin(b)}
              className="group flex flex-col cursor-pointer"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#E6ECF3]">
                <img
                  src={b.image}
                  alt={b.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#006EF1]">
                  {b.category}
                </span>
                <span className="font-sans text-[0.6875rem] font-medium tracking-[0.04em] text-[#5B6E82] tabular-nums">
                  {b.code}
                </span>
              </div>

              <h3 className="mt-2.5 font-sans text-[1.125rem] sm:text-[1.1875rem] font-bold tracking-[-0.02em] leading-[1.28] text-[#00317e] group-hover:text-[#006EF1] transition-colors">
                {b.title}
              </h3>

              <p className="mt-2.5 font-sans text-[0.84rem] font-normal text-[#4E6178] leading-[1.55] flex-1">
                {b.excerpt}
              </p>

              <div className="mt-5 pt-3.5 border-t border-[#00317e]/10 flex items-center justify-between gap-3">
                <span className="font-sans text-xs font-normal text-[#5B6E82]">
                  {b.date} · {b.readTime}
                </span>
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#00317e] group-hover:text-[#006EF1] transition-colors">
                  Read bulletin
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
