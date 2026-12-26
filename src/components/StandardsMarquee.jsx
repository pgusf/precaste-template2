import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

const CERTIFICATIONS = [
  {
    code: 'PCI',
    accent: 'blue',
    title: 'PCI',
    subtitle: 'Precast / Prestressed Concrete Institute',
    tag: 'PLANT & DESIGN',
  },
  {
    code: 'NPCA',
    accent: 'red',
    title: 'NPCA',
    subtitle: 'National Precast Concrete Assoc.',
    tag: 'CERTIFIED QA',
  },
  {
    code: 'ASTM',
    accent: 'blue',
    title: 'ASTM',
    subtitle: 'C478 · C857 · C1227 · C1433',
    tag: 'MATERIAL CODE',
  },
  {
    code: 'AASHTO',
    accent: 'red',
    title: 'AASHTO',
    subtitle: 'HS20-44 & LRFD HL-93 Loading',
    tag: 'HIGHWAY SPEC',
  },
  {
    code: 'ACI',
    accent: 'blue',
    title: 'ACI 318',
    subtitle: 'Structural Concrete Building Code',
    tag: 'ENGINEERING',
  },
  {
    code: 'CSA',
    accent: 'red',
    title: 'CSA A23.4',
    subtitle: 'Canadian Precast Concrete Code',
    tag: 'CANADA SPEC',
  },
  {
    code: 'PTAV',
    accent: 'blue',
    title: 'PTAV',
    subtitle: 'Precast Tank Association of VA',
    tag: 'SEPTIC & TANK',
  },
  {
    code: 'PCSA',
    accent: 'red',
    title: 'PCSA',
    subtitle: 'Precast Concrete Structures Assoc.',
    tag: 'INDUSTRY BODY',
  },
  {
    code: 'PE-50',
    accent: 'blue',
    title: '50-STATE PE',
    subtitle: 'Licensed Professional Eng. Seals',
    tag: 'STAMPED DOCS',
  },
  {
    code: 'DOT',
    accent: 'red',
    title: 'STATE DOT',
    subtitle: 'Highway & Municipal Approvals',
    tag: 'INFRASTRUCTURE',
  },
];

export default function StandardsMarquee() {
  const [startIdx, setStartIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const visibleCount = 3;
  const total = CERTIFICATIONS.length;

  const next = () => setStartIdx((i) => (i + 1) % total);
  const prev = () => setStartIdx((i) => (i - 1 + total) % total);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setStartIdx((i) => (i + 1) % total);
    }, 3600);
    return () => clearInterval(t);
  }, [paused, total]);

  const visibleItems = Array.from({ length: visibleCount }, (_, offset) => {
    return CERTIFICATIONS[(startIdx + offset) % total];
  });

  return (
    <section
      id="standards"
      className="w-full pe-grid-light py-12 sm:py-16 border-b border-[#013366]/15"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Clean architectural card matching reference layout — strictly in logo blue & red */}
        <div className="relative bg-white border border-[#013366]/15 border-t-[0.25rem] border-t-[#C90B17] shadow-[0.625rem_0.625rem_0_rgba(1,51,102,0.08)]">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* LEFT COLUMN: Eyebrow + Headline + Description + CTA */}
            <div className="md:col-span-4 p-7 sm:p-9 md:p-10 flex flex-col justify-between gap-6 border-b md:border-b-0 md:border-r border-[#013366]/12">
              <div>
                <div className="inline-flex items-center gap-2.5 font-mono text-[0.625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-[#013366]">
                  <span className="w-5 h-[0.125rem] bg-[#C90B17]" />
                  Trusted Nationwide
                </div>

                <h2 className="font-display text-3xl sm:text-[2.15rem] md:text-[2.4rem] font-bold uppercase tracking-tight leading-[0.98] text-[#013366] mt-4">
                  Complying to{' '}
                  <span className="text-[#C90B17]">Every</span>
                  <br />
                  Standard.
                </h2>

                <p className="text-xs sm:text-sm text-[#013366]/75 leading-relaxed mt-4 max-w-sm">
                  Our precast structures and drawings are designed to meet rigorous ASTM, AASHTO HS20-44, HL-93, and state DOT standards — supporting safety, durability, and long-term performance.
                </p>
              </div>

              <div>
                <a
                  href="#specs"
                  className="group inline-flex items-center gap-2.5 px-5 py-3 border border-[#013366] bg-white hover:bg-[#C90B17] hover:border-[#C90B17] text-[#013366] hover:text-white font-mono text-[0.6875rem] font-bold uppercase tracking-[0.16em] transition-colors"
                >
                  View All Certifications
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* CENTER COLUMN: Interactive Standards Carousel with Arrows */}
            <div
              className="md:col-span-6 p-7 sm:p-9 md:p-10 flex flex-col justify-between gap-7 border-b md:border-b-0 md:border-r border-[#013366]/12"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {/* Carousel Header & Controls */}
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous standard"
                  className="w-9 h-9 flex items-center justify-center border border-[#013366]/25 bg-white text-[#013366] hover:bg-[#013366] hover:border-[#013366] hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <div className="text-center">
                  <div className="font-mono text-[0.625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-[#013366]/70">
                    Industry Standards
                  </div>
                </div>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next standard"
                  className="w-9 h-9 flex items-center justify-center border border-[#013366]/25 bg-white text-[#013366] hover:bg-[#C90B17] hover:border-[#C90B17] hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* 3 Visible Emblem Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {visibleItems.map((item) => {
                  const isRed = item.accent === 'red';
                  return (
                    <a
                      key={item.code}
                      href="#specs"
                      className="group relative bg-white border border-[#013366]/18 hover:border-[#C90B17] p-5 flex flex-col items-center justify-center text-center min-h-[9.125rem] transition-all hover:-translate-y-0.5 hover:shadow-[0.375rem_0.375rem_0_rgba(1,51,102,0.1)] fade-slide-up"
                    >
                      <span
                        className={`absolute top-0 inset-x-0 h-[0.1875rem] ${
                          isRed ? 'bg-[#C90B17]' : 'bg-[#013366]'
                        }`}
                      />
                      <div
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 font-mono text-[0.5625rem] font-bold uppercase tracking-widest mb-2.5 ${
                          isRed
                            ? 'bg-[#FCEDEE] text-[#C90B17]'
                            : 'bg-[#F0F4F8] text-[#013366]'
                        }`}
                      >
                        <ShieldCheck className="w-3 h-3 shrink-0" />
                        {item.tag}
                      </div>
                      <div
                        className={`font-display text-2xl font-bold uppercase tracking-tight leading-none ${
                          isRed ? 'text-[#C90B17]' : 'text-[#013366]'
                        }`}
                      >
                        {item.title}
                      </div>
                      <div className="text-[0.6875rem] text-[#013366]/70 leading-snug mt-2">
                        {item.subtitle}
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Bottom tagline & progress bars */}
              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-1.5">
                  {CERTIFICATIONS.map((c, idx) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setStartIdx(idx)}
                      aria-label={`Show ${c.title}`}
                      className={`h-1.5 transition-all cursor-pointer ${
                        idx === startIdx
                          ? 'w-7 bg-[#C90B17]'
                          : 'w-2 bg-[#013366]/20 hover:bg-[#013366]/50'
                      }`}
                    />
                  ))}
                </div>
                <div className="inline-flex items-center gap-2.5 font-mono text-[0.625rem] font-bold uppercase tracking-[0.22em] text-[#013366]/75">
                  <span className="w-6 h-[0.125rem] bg-[#C90B17]" />
                  Global Standards. Local Impact.
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Stacked 3-Metric KPI Rail */}
            <div className="md:col-span-2 grid grid-cols-3 md:grid-cols-1 divide-x md:divide-x-0 md:divide-y divide-[#013366]/12 bg-[#F0F4F8]/55">
              {[
                { val: '50+', label: 'States & Projects', red: false },
                { val: '100%', label: 'Standards Compliance', red: true },
                { val: '0', label: 'Compromises on Quality', red: false },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 sm:p-6 md:px-7 flex flex-col justify-center text-center md:text-left"
                >
                  <div
                    className={`font-display text-3xl sm:text-4xl font-bold leading-none ${
                      stat.red ? 'text-[#C90B17]' : 'text-[#013366]'
                    }`}
                  >
                    {stat.val}
                  </div>
                  <div className="font-mono text-[0.5625rem] sm:text-[0.625rem] font-bold uppercase tracking-wider text-[#013366]/70 mt-1.5 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
