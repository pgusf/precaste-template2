import { useMemo, useState } from 'react';
import { ArrowUpRight, BookMarked, FileText, ShieldCheck } from 'lucide-react';
import { BULLETINS, SPEC_WIZARD_ENTRIES } from '../data/siteContent';

export function KpiBanner() {
  const stats = [
    { val: '50+', label: 'US States & Canadian Provinces' },
    { val: '24', label: 'Standard 3D Assembly Units' },
    { val: '5,000+', label: 'PSI Design Concrete Baseline' },
    { val: '100%', label: 'Precaster-Ready Shop Submittals' },
  ];

  return (
    <section className="w-full pe-grid-red text-white border-y border-white/15">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-2 md:grid-cols-4 md:divide-x md:divide-white/20">
        {stats.map((s) => (
          <div key={s.label} className="px-3 sm:px-5 py-3.5 sm:py-4 text-center">
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-none">
              {s.val}
            </div>
            <div className="font-mono text-[0.5625rem] sm:text-[0.625rem] uppercase tracking-[0.18em] text-white/90 mt-1">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const FAMILY_THUMBS = {
  'Catch Basins': '/images/products/heavy-duty-double-grate.jpg',
  Manholes: '/images/products/multi-riser-manhole-stack.jpg',
  'Septic Tanks': '/images/products/septic-tank-triple-riser.jpg',
  Trenches: '/images/products/double-pipe-collector.jpg',
  Vaults: '/images/products/stacked-storm-vault.jpg',
};

export function SpecWizard({ activeRegion }) {
  const [regionFilter, setRegionFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [selectedKey, setSelectedKey] = useState(`${SPEC_WIZARD_ENTRIES[0].region}-${SPEC_WIZARD_ENTRIES[0].code}`);

  const types = ['ALL', 'Catch Basins', 'Manholes', 'Septic Tanks', 'Trenches', 'Vaults'];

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
      className="w-full bg-white py-7 sm:py-9 md:py-10 scroll-mt-16 border-b border-[#013366]/8"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3.5 border-b border-[#013366]/10">
          <div>
            <div className="pe-eyebrow-light">
              <ShieldCheck className="w-3.5 h-3.5" />
              SpecWizard · Code Cross-Reference
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-[#013366] mt-1 leading-none">
              Standards &amp; <span className="text-[#C90B17]">Compliance Matrix</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#013366]/80 max-w-2xl mt-1.5">
              Active region context: <strong className="text-[#013366]">{activeRegion.label} ({activeRegion.standards})</strong>. Select or hover any row to preview the matched precast assembly and code scope.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 p-1 bg-[#F4F8FC] border border-[#013366]/10 rounded-[0.375rem] self-start md:self-auto">
            {['ALL', 'US', 'CA', 'EU'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setRegionFilter(code)}
                className={`px-3 py-1.5 rounded-[0.25rem] font-mono text-[0.625rem] font-bold uppercase transition-colors cursor-pointer ${
                  regionFilter === code
                    ? 'bg-[#C90B17] text-white shadow-sm'
                    : 'text-[#013366] hover:bg-white'
                }`}
              >
                {code === 'ALL' ? 'All Codes' : code}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Family Filter Chips with mini product renders */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {types.map((t) => {
            const active = typeFilter === t;
            const thumb = FAMILY_THUMBS[t];
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[0.25rem] border font-mono text-[0.625rem] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#013366] border-[#013366] text-white shadow-sm'
                    : 'bg-white border-[#013366]/12 text-[#013366] hover:border-[#C90B17]/40 hover:text-[#C90B17]'
                }`}
              >
                {thumb ? (
                  <span className="w-5 h-5 rounded-[0.1875rem] bg-white p-0.5 flex items-center justify-center shrink-0 border border-[#013366]/8">
                    <img
                      src={thumb}
                      alt={t}
                      className="max-h-full max-w-full object-contain pe-render-clean"
                    />
                  </span>
                ) : (
                  <ShieldCheck className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#C90B17]' : 'text-[#013366]/60'}`} />
                )}
                <span>{t === 'ALL' ? 'All Families' : t}</span>
              </button>
            );
          })}
        </div>

        {/* Upgraded Split: Visual Compliance Matrix Table + Live Preview Showcase */}
        <div className="mt-3.5 grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
          {/* LEFT: Compact Visual Matrix Table */}
          <div className="md:col-span-8 rounded-[0.375rem] border border-[#013366]/10 shadow-[0_0.375rem_1.25rem_rgba(1,51,102,0.04)] overflow-x-auto bg-white">
            <table className="w-full min-w-[38rem] text-left border-collapse">
              <thead>
                <tr className="bg-[#013366] text-white font-mono text-[0.5625rem] uppercase tracking-wider">
                  <th className="py-2 px-2.5">Assembly &amp; Region</th>
                  <th className="py-2 px-2.5">Governing Code</th>
                  <th className="py-2 px-2.5">Load Class</th>
                  <th className="py-2 px-2.5">Mix</th>
                  <th className="py-2 px-2.5">Design Scope</th>
                </tr>
              </thead>
              <tbody className="text-[0.6875rem] divide-y divide-[#013366]/8">
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-[#013366]/70 font-mono">
                      No matching specification records for this filter combination.
                    </td>
                  </tr>
                ) : (
                  rows.map((r, i) => {
                    const rowKey = `${r.region}-${r.code}`;
                    const isSelected = rowKey === `${activeEntry.region}-${activeEntry.code}`;
                    return (
                      <tr
                        key={rowKey}
                        onClick={() => setSelectedKey(rowKey)}
                        onMouseEnter={() => setSelectedKey(rowKey)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#FCEDEE]/55'
                            : i % 2 === 0
                              ? 'bg-white hover:bg-[#F4F8FC]'
                              : 'bg-[#F4F8FC]/45 hover:bg-[#F4F8FC]'
                        }`}
                      >
                        <td className="py-1.5 px-2.5">
                          <div className="flex items-center gap-2 min-w-[9.5rem]">
                            <div className="w-9 h-9 rounded-[0.25rem] bg-white border border-[#013366]/10 p-0.5 flex items-center justify-center shrink-0">
                              <img
                                src={r.image}
                                alt={r.title}
                                className="max-h-full max-w-full object-contain pe-render-clean"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`px-1.5 py-0.5 rounded-[0.1875rem] font-mono text-[0.5rem] font-bold leading-none text-white ${
                                    isSelected ? 'bg-[#C90B17]' : 'bg-[#013366]'
                                  }`}
                                >
                                  {r.region}
                                </span>
                                <span className="font-display text-xs font-bold uppercase text-[#013366] truncate">
                                  {r.type}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-1.5 px-2.5 font-mono text-[0.625rem] font-bold text-[#C90B17] whitespace-nowrap">
                          {r.code}
                        </td>
                        <td className="py-1.5 px-2.5 font-mono text-[0.625rem] text-[#013366] whitespace-nowrap">
                          {r.load}
                        </td>
                        <td className="py-1.5 px-2.5 font-mono text-[0.625rem] text-[#013366] whitespace-nowrap">
                          {r.psi}
                        </td>
                        <td className="py-1.5 px-2.5 text-[0.625rem] text-[#013366]/80 leading-snug max-w-[14rem]">
                          <div className="line-clamp-2">{r.note}</div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* RIGHT: Live Visual Assembly Preview Card */}
          <div className="md:col-span-4 rounded-[0.375rem] border border-[#013366]/10 bg-[#F4F8FC]/65 shadow-[0_0.375rem_1.25rem_rgba(1,51,102,0.04)] overflow-hidden flex flex-col justify-between">
            <div>
              {/* Top Image Stage */}
              <div className="relative bg-white p-4 aspect-[16/10] max-h-[13.5rem] w-full border-b border-[#013366]/8 flex items-center justify-center">
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[0.1875rem] bg-[#013366] text-white font-mono text-[0.5625rem] font-bold uppercase">
                  {activeEntry.region} · {activeEntry.type}
                </span>
                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-[0.1875rem] bg-[#C90B17] text-white font-mono text-[0.5625rem] font-bold uppercase">
                  {activeEntry.load}
                </span>
                <img
                  key={`${activeEntry.region}-${activeEntry.code}`}
                  src={activeEntry.image}
                  alt={activeEntry.title}
                  className="max-h-full max-w-full object-contain pe-render-clean spread-enter"
                />
              </div>

              {/* Spec Summary */}
              <div className="p-4 space-y-2.5">
                <div>
                  <div className="font-mono text-[0.625rem] font-bold uppercase tracking-wider text-[#C90B17]">
                    {activeEntry.code}
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold uppercase text-[#013366] leading-tight mt-0.5">
                    {activeEntry.title}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <div className="bg-white border border-[#013366]/8 rounded-[0.25rem] px-2.5 py-1.5">
                    <div className="font-mono text-[0.5rem] uppercase text-[#013366]/55">Load Class</div>
                    <div className="font-mono text-[0.6875rem] font-bold text-[#013366] mt-0.5">
                      {activeEntry.load}
                    </div>
                  </div>
                  <div className="bg-white border border-[#013366]/8 rounded-[0.25rem] px-2.5 py-1.5">
                    <div className="font-mono text-[0.5rem] uppercase text-[#013366]/55">Concrete Mix</div>
                    <div className="font-mono text-[0.6875rem] font-bold text-[#013366] mt-0.5">
                      {activeEntry.psi}
                    </div>
                  </div>
                </div>

                <p className="text-[0.6875rem] text-[#013366]/80 leading-relaxed">
                  {activeEntry.note}
                </p>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="px-4 py-2.5 bg-white border-t border-[#013366]/8 flex items-center justify-between gap-2">
              <span className="font-mono text-[0.5625rem] uppercase text-[#013366]/60">
                {rows.length} / {SPEC_WIZARD_ENTRIES.length} Profiles
              </span>
              <a
                href="#catalog"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[0.25rem] bg-[#013366] hover:bg-[#C90B17] text-white font-mono text-[0.5625rem] font-bold uppercase tracking-wider transition-colors"
              >
                Inspect Unit
                <ArrowUpRight className="w-3 h-3" />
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
      className="w-full pe-grid-light py-7 sm:py-9 md:py-10 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3.5 border-b border-[#013366]/10">
          <div>
            <div className="pe-eyebrow-light">
              <BookMarked className="w-3.5 h-3.5" />
              Precast Knowledge Vault
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-[#013366] mt-1 leading-none">
              Technical <span className="text-[#C90B17]">Bulletins</span>
            </h2>
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-[#013366]/70">
            Engineering Guidance &amp; DOT Field Notes
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {BULLETINS.map((b) => (
            <article
              key={b.id}
              onClick={() => onReadBulletin(b)}
              className="group bg-white border border-[#013366]/10 hover:border-[#C90B17]/35 rounded-[0.375rem] shadow-[0_0.25rem_0.875rem_rgba(1,51,102,0.04)] hover:shadow-[0_0.625rem_1.75rem_rgba(1,51,102,0.1)] hover:-translate-y-0.5 transition-all flex flex-col cursor-pointer overflow-hidden"
            >
              <div className="aspect-[16/9] max-h-[9rem] bg-white p-2.5 border-b border-[#013366]/8 flex items-center justify-center relative">
                <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-[0.1875rem] bg-[#C90B17] text-white font-mono text-[0.5625rem] font-bold uppercase">
                  {b.category}
                </span>
                <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded-[0.1875rem] bg-[#013366] text-white font-mono text-[0.5625rem] font-bold uppercase">
                  {b.code}
                </span>
                <img
                  src={b.image}
                  alt={b.title}
                  className="max-h-full max-w-full object-contain pe-render-clean transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3 flex flex-col flex-1">
                <div className="flex items-center gap-1.5 font-mono text-[0.5625rem] text-[#013366]/60 uppercase">
                  <FileText className="w-3 h-3 text-[#C90B17]" />
                  <span>{b.date}</span>
                  <span>·</span>
                  <span>{b.readTime}</span>
                </div>
                <h3 className="font-display text-sm sm:text-[0.9375rem] font-bold uppercase text-[#013366] group-hover:text-[#C90B17] transition-colors leading-snug mt-1">
                  {b.title}
                </h3>
                <p className="text-[0.6875rem] text-[#013366]/75 leading-snug mt-1 flex-1 line-clamp-2">
                  {b.excerpt}
                </p>
                <div className="mt-2 pt-2 border-t border-[#013366]/8 inline-flex items-center gap-1 font-mono text-[0.625rem] font-bold uppercase text-[#C90B17]">
                  Read Technical Bulletin
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
