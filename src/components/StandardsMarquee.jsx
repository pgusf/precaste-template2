import { useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, ShieldCheck } from 'lucide-react';

const ASSOCIATION_LOGOS = Array.from({ length: 28 }, (_, i) => ({
  id: i + 1,
  src: `/images/associations/${i + 1}.jpg`,
  alt: `Precast Concrete Industry Association ${i + 1}`,
}));

const CORE_CODES = ['ASTM C478 · C857', 'AASHTO HL-93 · HS-20', 'ACI 318', 'CSA A23.4', '50-STATE PE'];

export default function StandardsMarquee() {
  const [reverse, setReverse] = useState(false);
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="standards"
      className="w-full pe-grid-white py-7 sm:py-9 overflow-hidden border-b border-[#013366]/8"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Clean upgraded 3-column band with ultra-thin 1px hairlines */}
        <div className="relative bg-white border border-[#013366]/10 rounded-[0.375rem] shadow-[0_0.5rem_1.5rem_rgba(1,51,102,0.045)] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* LEFT COLUMN: Editorial Headline + Copy + CTA */}
            <div className="md:col-span-4 p-5 sm:p-6 md:p-7 flex flex-col justify-between gap-4 border-b border-[#013366]/8 md:border-b-0 md:border-r md:border-r-[#013366]/8">
              <div>
                <div className="pe-eyebrow-light">
                  Trusted Nationwide
                </div>

                <h2 className="font-display text-2xl sm:text-[2rem] md:text-[2.25rem] font-bold uppercase tracking-tight leading-[0.98] text-[#013366] mt-3">
                  Complying to{' '}
                  <span className="text-[#C90B17]">Every</span>
                  <br />
                  Standard.
                </h2>

                <p className="text-xs sm:text-[0.8125rem] text-[#013366]/75 leading-relaxed mt-3 max-w-sm">
                  Our precast structures and drawings are designed to meet rigorous ASTM, AASHTO HS20-44, HL-93, and state DOT standards — supporting safety, durability, and long-term performance.
                </p>
              </div>

              <div className="pt-1">
                <a
                  href="#specs"
                  className="group inline-flex items-center gap-2 px-4 py-2 rounded-[0.25rem] border border-[#013366]/15 bg-[#F4F8FC] hover:bg-[#C90B17] hover:border-[#C90B17] text-[#013366] hover:text-white font-mono text-[0.625rem] font-bold uppercase tracking-[0.15em] transition-colors"
                >
                  View All Certifications
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* CENTER COLUMN: Smooth Continuous Auto-Scroll Association Logo Marquee (No Dots) */}
            <div className="md:col-span-6 p-5 sm:p-6 md:p-7 flex flex-col justify-center gap-4 min-w-0 border-b border-[#013366]/8 md:border-b-0 md:border-r md:border-r-[#013366]/8">
              {/* Top Controls */}
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setReverse(false);
                    setPaused(false);
                  }}
                  aria-label="Scroll logos left"
                  className={`w-8 h-8 rounded-[0.25rem] border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                    !reverse && !paused
                      ? 'bg-[#C90B17] border-[#C90B17] text-white'
                      : 'bg-white border-[#013366]/12 text-[#013366] hover:border-[#C90B17]/40 hover:text-[#C90B17]'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2 font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] text-[#013366]/70">
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      paused ? 'bg-[#013366]/35' : 'bg-[#C90B17] animate-pulse'
                    }`}
                  />
                  <span>Industry Standards</span>
                  <span className="hidden sm:inline text-[#013366]/30">·</span>
                  <span className="hidden sm:inline text-[#013366]/55">28 Bodies</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? 'Resume auto scroll' : 'Pause auto scroll'}
                    className="w-8 h-8 rounded-[0.25rem] border border-[#013366]/12 flex items-center justify-center bg-[#F4F8FC] text-[#013366] hover:bg-[#013366] hover:border-[#013366] hover:text-white transition-colors cursor-pointer"
                  >
                    {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setReverse(true);
                      setPaused(false);
                    }}
                    aria-label="Scroll logos right"
                    className={`w-8 h-8 rounded-[0.25rem] border flex items-center justify-center transition-colors cursor-pointer ${
                      reverse && !paused
                        ? 'bg-[#013366] border-[#013366] text-white'
                        : 'bg-white border-[#013366]/12 text-[#013366] hover:border-[#C90B17]/40 hover:text-[#C90B17]'
                    }`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Seamless Auto-Scrolling Logo Strip with Edge Fades (Hover Pauses) */}
              <div className="std-marquee-wrap relative w-full overflow-hidden py-1.5">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-12 bg-gradient-to-r from-white to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-12 bg-gradient-to-l from-white to-transparent" />

                <div
                  className={`std-marquee-track flex w-max items-center gap-3 ${
                    reverse ? 'std-marquee-track--right' : ''
                  } ${paused ? 'std-marquee-track--paused' : ''}`}
                >
                  {[...ASSOCIATION_LOGOS, ...ASSOCIATION_LOGOS].map((logo, idx) => (
                    <a
                      key={`${logo.id}-${idx}`}
                      href="#specs"
                      className="group flex h-[5.25rem] w-[9.75rem] shrink-0 items-center justify-center bg-white border border-[#013366]/10 hover:border-[#C90B17]/35 rounded-[0.25rem] px-3.5 py-2.5 transition-all hover:-translate-y-0.5 hover:shadow-[0_0.25rem_0.75rem_rgba(1,51,102,0.09)]"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        loading="eager"
                        decoding="async"
                        className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                      />
                    </a>
                  ))}
                </div>
              </div>

              {/* Upgraded bottom tagline + slim governing-code pills (zero slider dots) */}
              <div className="flex flex-col items-center gap-2.5">
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {CORE_CODES.map((code, i) => (
                    <span
                      key={code}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[0.25rem] border font-mono text-[0.5625rem] font-bold uppercase tracking-wider ${
                        i % 2 === 1
                          ? 'bg-[#FCEDEE] border-[#C90B17]/15 text-[#C90B17]'
                          : 'bg-[#F4F8FC] border-[#013366]/10 text-[#013366]'
                      }`}
                    >
                      <ShieldCheck className="w-2.5 h-2.5 shrink-0" />
                      {code}
                    </span>
                  ))}
                </div>

                <div className="inline-flex items-center gap-2.5 font-mono text-[0.625rem] font-bold uppercase tracking-[0.22em] text-[#013366]/65">
                  Global Standards. Local Impact.
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Clean Stacked 3-Metric KPI Rail */}
            <div className="md:col-span-2 grid grid-cols-3 md:grid-cols-1 divide-x divide-[#013366]/8 md:divide-x-0 md:divide-y bg-[#F4F8FC]/65">
              {[
                { val: '50+', label: 'States & Projects', red: false },
                { val: '100%', label: 'Standards Compliance', red: true },
                { val: '0', label: 'Compromises on Quality', red: false },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 sm:p-5 md:px-6 flex flex-col justify-center text-center md:text-left"
                >
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <div
                      className={`font-display text-2xl sm:text-3xl font-bold leading-none ${
                        stat.red ? 'text-[#C90B17]' : 'text-[#013366]'
                      }`}
                    >
                      {stat.val}
                    </div>
                  </div>
                  <div className="font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-[#013366]/65 mt-1.5 leading-snug">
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
