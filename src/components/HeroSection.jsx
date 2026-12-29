import { FileText } from 'lucide-react';

export default function HeroSection({ onOpenQuote }) {
  return (
    <section
      id="hero"
      aria-label="Precast Engineers — Precast Concrete Engineering and Formwork"
      className="relative w-full font-sans bg-white border-b border-[#013366]/10 overflow-hidden"
    >
      {/* Right-side deep navy blueprint panel (31.5% wide on desktop, straddled by the catch basin) */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-[31.5%] bg-[#013366]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '2.5rem 2.5rem',
        }}
      />

      {/* Full-width aligned hero frame */}
      <div className="relative z-10 max-w-[90rem] mx-auto px-5 sm:px-8 md:pl-[5.5rem] md:pr-12 py-8 sm:py-10 md:py-0 md:h-[29.5rem] flex flex-col md:flex-row md:items-center">
        {/* LEFT: Clean, confident white-ground typography (3 exact lines matching mockup) */}
        <div className="relative z-20 w-full md:w-[56%] space-y-4">
          <h1 className="font-sans text-[2.25rem] sm:text-[2.9rem] md:text-[3.4rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#013366]">
            <span className="text-[#C90B17] md:whitespace-nowrap">Precast Concrete</span>
            <br />
            Engineering &amp;
            <br />
            Formwork
          </h1>

          <p className="font-sans text-[0.9375rem] md:text-[1rem] font-normal text-[#4E6178] leading-[1.55] max-w-[29rem]">
            PE-stamped drawings and steel mold designs for catch basins, manholes, septic tanks, and utility vaults.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-1">
            <button
              type="button"
              onClick={() => onOpenQuote?.(null)}
              className="inline-flex items-center justify-center h-[2.75rem] px-6 rounded-[0.25rem] bg-[#C90B17] hover:bg-[#9F0812] text-white font-sans text-sm font-medium transition-colors shadow-[0_0.375rem_1rem_rgba(201,11,23,0.2)] cursor-pointer"
            >
              Request a quote
            </button>

            <a
              href="#engineering-drawings"
              className="inline-flex items-center gap-2 text-[#013366] hover:text-[#C90B17] font-sans text-sm font-medium transition-colors"
            >
              <FileText className="w-4 h-4 stroke-[1.75]" />
              Explore drawings
            </a>
          </div>
        </div>

        {/* RIGHT: Floating transparent catch basin cutout pulled closer to text, straddling white/navy seam */}
        <div className="relative mt-8 md:mt-0 w-full flex justify-center md:block md:static">
          <div className="relative w-[15rem] sm:w-[17rem] md:w-[18.75rem] aspect-[1031/1490] md:absolute md:left-[65.5%] md:top-[52%] md:-translate-x-1/2 md:-translate-y-1/2">
            {/* Soft grounded studio shadow drifting left across white background */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute -left-24 bottom-[4%] w-[115%] h-[16%] rounded-full bg-[#013366]/[0.14] blur-[1.5rem] -rotate-[8deg]"
            />

            <img
              src="/images/hero-catch-basin.png"
              alt="Precast concrete raised curved-grate catch basin"
              className="relative z-10 w-full h-full object-contain select-none"
            />

            {/* Precision CAD callout leader lines (anchored directly to product coords so they never drift) */}
            <svg
              viewBox="0 0 155 144.5"
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute top-0 left-0 z-20 h-full w-[155%] overflow-visible"
            >
              {/* INLET GRATE elbow line (extends right onto navy panel) */}
              <polyline
                points="56,22 72,13 144,13"
                fill="none"
                stroke="rgba(255,255,255,0.72)"
                strokeWidth="0.45"
              />
              <circle cx="56" cy="22" r="2.2" fill="#C90B17" stroke="#FFFFFF" strokeWidth="1" />
              <text
                x="144"
                y="9.6"
                textAnchor="end"
                fill="#FFFFFF"
                fontSize="4.1"
                fontWeight="600"
                fontFamily="Inter, system-ui, sans-serif"
                letterSpacing="0.55"
              >
                INLET GRATE
              </text>

              {/* OUTLET PIPE elbow line (extends left onto white canvas) */}
              <polyline
                points="15,112 -2,126 -42,126"
                fill="none"
                stroke="rgba(1,51,102,0.55)"
                strokeWidth="0.45"
              />
              <circle cx="15" cy="112" r="2.2" fill="#C90B17" stroke="#FFFFFF" strokeWidth="1" />
              <text
                x="-42"
                y="122.8"
                textAnchor="start"
                fill="#013366"
                fontSize="4.1"
                fontWeight="600"
                fontFamily="Inter, system-ui, sans-serif"
                letterSpacing="0.55"
              >
                OUTLET PIPE
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
