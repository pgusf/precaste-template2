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
    <section className="w-full pe-grid-red text-white border-y-4 border-[#013366]">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/25">
        {stats.map((s) => (
          <div key={s.label} className="px-4 sm:px-6 py-5 sm:py-6 text-center">
            <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-none">
              {s.val}
            </div>
            <div className="font-mono text-[0.625rem] sm:text-xs uppercase tracking-[0.18em] text-white/90 mt-2">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SpecWizard({ activeRegion }) {
  const [regionFilter, setRegionFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');

  const types = ['ALL', 'Catch Basins', 'Manholes', 'Septic Tanks', 'Trenches', 'Vaults'];

  const rows = useMemo(() => {
    return SPEC_WIZARD_ENTRIES.filter((entry) => {
      if (regionFilter !== 'ALL' && entry.region !== regionFilter) return false;
      if (typeFilter !== 'ALL' && entry.type !== typeFilter) return false;
      return true;
    });
  }, [regionFilter, typeFilter]);

  return (
    <section
      id="specs"
      className="w-full bg-white py-7 sm:py-9 md:py-10 border-b border-[#013366]/15 scroll-mt-24"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b-2 border-[#013366]">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-[#C90B17]">
              <ShieldCheck className="w-4 h-4" />
              SpecWizard · Code Cross-Reference
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-[#013366] mt-1 leading-none">
              Standards &amp; <span className="text-[#C90B17]">Compliance Matrix</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#013366]/80 max-w-2xl mt-1.5">
              Active region context: <strong className="text-[#013366]">{activeRegion.label} ({activeRegion.standards})</strong>. Filter applicable structural codes by jurisdiction and product family.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['ALL', 'US', 'CA', 'EU'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setRegionFilter(code)}
                className={`px-3.5 py-2 font-mono text-[0.6875rem] font-bold uppercase border transition-colors cursor-pointer ${
                  regionFilter === code
                    ? 'bg-[#C90B17] text-white border-[#C90B17]'
                    : 'bg-[#F0F4F8] text-[#013366] border-[#013366]/20 hover:border-[#013366]'
                }`}
              >
                {code === 'ALL' ? 'All Codes' : code}
              </button>
            ))}
          </div>
        </div>

        {/* Type chips */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 font-mono text-[0.625rem] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                typeFilter === t
                  ? 'bg-[#013366] text-white border-[#013366]'
                  : 'bg-white text-[#013366] border-[#013366]/20 hover:border-[#C90B17]'
              }`}
            >
              {t === 'ALL' ? 'All Families' : t}
            </button>
          ))}
        </div>

        {/* Spec Cards Table */}
        <div className="mt-4 border border-[#013366]/20 overflow-x-auto">
          <table className="w-full min-w-[47.5rem] text-left border-collapse">
            <thead>
              <tr className="bg-[#013366] text-white font-mono text-[0.625rem] uppercase tracking-wider">
                <th className="py-2 px-3 border-r border-white/15">Region</th>
                <th className="py-2 px-3 border-r border-white/15">Structure Family</th>
                <th className="py-2 px-3 border-r border-white/15">Governing Code</th>
                <th className="py-2 px-3 border-r border-white/15">Load Class</th>
                <th className="py-2 px-3 border-r border-white/15">Concrete Mix</th>
                <th className="py-2 px-3">Design Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#013366]/15 text-[0.6875rem]">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-[#013366]/70 font-mono">
                    No matching specification records for this filter combination.
                  </td>
                </tr>
              ) : (
                rows.map((r, i) => (
                  <tr
                    key={`${r.region}-${r.code}`}
                    className={i % 2 === 0 ? 'bg-white hover:bg-[#F0F4F8]' : 'bg-[#F0F4F8]/60 hover:bg-[#F0F4F8]'}
                  >
                    <td className="py-2 px-3 border-r border-[#013366]/10 font-mono font-bold">
                      <span className="px-2 py-0.5 bg-[#013366] text-white text-[0.625rem]">{r.region}</span>
                    </td>
                    <td className="py-2 px-3 border-r border-[#013366]/10 font-display font-bold uppercase text-[#013366]">
                      {r.type}
                    </td>
                    <td className="py-2 px-3 border-r border-[#013366]/10 font-mono font-bold text-[#C90B17]">
                      {r.code}
                    </td>
                    <td className="py-2 px-3 border-r border-[#013366]/10 font-mono text-[#013366]">
                      {r.load}
                    </td>
                    <td className="py-2 px-3 border-r border-[#013366]/10 font-mono text-[#013366]">
                      {r.psi}
                    </td>
                    <td className="py-2 px-3 text-[#013366]/80 leading-snug max-w-md">
                      {r.note}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function BulletinsSection({ onReadBulletin }) {
  return (
    <section
      id="bulletins"
      className="w-full pe-grid-light py-7 sm:py-9 md:py-10 border-b border-[#013366]/15 scroll-mt-24"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b-2 border-[#013366]">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-[#C90B17]">
              <BookMarked className="w-4 h-4" />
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

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
          {BULLETINS.map((b) => (
            <article
              key={b.id}
              onClick={() => onReadBulletin(b)}
              className="group bg-white border border-[#013366]/20 hover:border-[#013366] hover:shadow-[0.5rem_0.5rem_0_rgba(1,51,102,0.12)] transition-all flex flex-col cursor-pointer"
            >
              <div className="aspect-[16/9] max-h-[12.5rem] bg-white p-3.5 border-b border-[#013366]/15 flex items-center justify-center relative">
                <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#C90B17] text-white font-mono text-[0.625rem] font-bold uppercase">
                  {b.category}
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 bg-[#013366] text-white font-mono text-[0.625rem] font-bold uppercase">
                  {b.code}
                </span>
                <img
                  src={b.image}
                  alt={b.title}
                  className="max-h-full max-w-full object-contain pe-render-clean transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4 flex flex-col flex-1">
                <div className="flex items-center gap-2 font-mono text-[0.625rem] text-[#013366]/60 uppercase">
                  <FileText className="w-3.5 h-3.5 text-[#C90B17]" />
                  <span>{b.date}</span>
                  <span>·</span>
                  <span>{b.readTime}</span>
                </div>
                <h3 className="font-display text-base font-bold uppercase text-[#013366] group-hover:text-[#C90B17] transition-colors leading-snug mt-1.5">
                  {b.title}
                </h3>
                <p className="text-xs text-[#013366]/75 leading-snug mt-1.5 flex-1 line-clamp-3">
                  {b.excerpt}
                </p>
                <div className="mt-3 pt-2.5 border-t border-[#013366]/15 inline-flex items-center gap-1.5 font-mono text-[0.6875rem] font-bold uppercase text-[#C90B17]">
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
