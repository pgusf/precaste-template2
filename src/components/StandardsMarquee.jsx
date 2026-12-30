import { useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';

const ASSOCIATION_LOGOS = Array.from({ length: 28 }, (_, i) => ({
  id: i + 1,
  src: `/images/associations/${i + 1}.jpg`,
  alt: `Precast Concrete Industry Association ${i + 1}`,
}));

const CORE_CODES_LINE = 'ASTM C478 · C857  ·  AASHTO HL-93 / HS-20  ·  ACI 318  ·  CSA A23.4';

export default function StandardsMarquee() {
  const [reverse, setReverse] = useState(false);
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="standards"
      className="w-full bg-white py-5 sm:py-6 overflow-hidden border-b border-[#00317e]/10"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        <div className="bg-white border border-[#00317e]/12 rounded-[0.375rem] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* LEFT COLUMN: Clean Headline + Short Copy */}
            <div className="md:col-span-4 p-5 sm:p-6 flex flex-col justify-between gap-4 border-b border-[#00317e]/10 md:border-b-0 md:border-r md:border-r-[#00317e]/10">
              <div>
                <div className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-[#006EF1] border-l border-[#006EF1] pl-3">
                  Trusted Nationwide
                </div>

                <h2 className="font-sans text-2xl sm:text-[2rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#00317e] mt-3">
                  Complying to <span className="text-[#006EF1]">Every</span>
                  <br />
                  Standard.
                </h2>

                <p className="text-[0.875rem] font-normal text-[#4E6178] leading-[1.58] mt-3 max-w-[38ch]">
                  Engineered and drawn to ASTM, AASHTO HS20-44, HL-93, and state DOT requirements for safety and long-term performance.
                </p>
              </div>

              <div>
                <a
                  href="#engineering-drawings"
                  className="group inline-flex items-center gap-2 h-10 px-4 rounded-[0.25rem] border border-[#00317e]/15 bg-[#F4F8FC] hover:bg-[#00317e] hover:border-[#00317e] text-[#00317e] hover:text-white font-sans text-sm font-medium transition-colors"
                >
                  Inspect drawings
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* CENTER COLUMN: Uncluttered Auto-Scrolling Association Logos (Zero Dots) */}
            <div className="md:col-span-6 p-5 sm:p-6 flex flex-col justify-center gap-4 min-w-0 border-b border-[#00317e]/10 md:border-b-0 md:border-r md:border-r-[#00317e]/10">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setReverse(false);
                    setPaused(false);
                  }}
                  aria-label="Scroll logos left"
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                    !reverse && !paused
                      ? 'bg-[#00317e] border-[#00317e] text-white'
                      : 'bg-white border-[#00317e]/15 text-[#00317e] hover:border-[#00317e]/40'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>

                <span className="font-sans text-xs font-medium text-[#4E6178]">
                  Industry Standards · 28 Associations
                </span>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? 'Resume auto scroll' : 'Pause auto scroll'}
                    className="w-8 h-8 rounded-full border border-[#00317e]/15 flex items-center justify-center bg-[#F4F8FC] text-[#00317e] hover:bg-[#00317e] hover:border-[#00317e] hover:text-white transition-colors cursor-pointer"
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
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                      reverse && !paused
                        ? 'bg-[#006EF1] border-[#006EF1] text-white'
                        : 'bg-white border-[#00317e]/15 text-[#00317e] hover:border-[#006EF1]/40'
                    }`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="std-marquee-wrap relative w-full overflow-hidden py-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent" />

                <div
                  className={`std-marquee-track flex w-max items-center gap-3 ${
                    reverse ? 'std-marquee-track--right' : ''
                  } ${paused ? 'std-marquee-track--paused' : ''}`}
                >
                  {[...ASSOCIATION_LOGOS, ...ASSOCIATION_LOGOS].map((logo, idx) => (
                    <div
                      key={`${logo.id}-${idx}`}
                      className="flex h-[5rem] w-[9.5rem] shrink-0 items-center justify-center bg-white border border-[#00317e]/10 rounded-[0.25rem] px-3.5 py-2"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        loading="eager"
                        decoding="async"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center font-sans text-xs font-normal text-[#6B7E93]">
                {CORE_CODES_LINE}
              </div>
            </div>

            {/* RIGHT COLUMN: Clean 3-Stat Vertical Rail */}
            <div className="md:col-span-2 grid grid-cols-3 md:grid-cols-1 divide-x divide-[#00317e]/10 md:divide-x-0 md:divide-y bg-[#F4F8FC]">
              {[
                { val: '50+', label: 'States & Projects', red: false },
                { val: '100%', label: 'Standards Compliance', red: true },
                { val: '0', label: 'Quality Compromises', red: false },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 sm:p-5 md:px-6 flex flex-col justify-center text-center md:text-left"
                >
                  <div
                    className={`font-display text-2xl sm:text-[1.875rem] font-bold leading-none ${
                      stat.red ? 'text-[#006EF1]' : 'text-[#00317e]'
                    }`}
                  >
                    {stat.val}
                  </div>
                  <div className="font-sans text-xs font-normal text-[#4E6178] mt-1 leading-snug">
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
