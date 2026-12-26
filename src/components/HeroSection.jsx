import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY } from '../data/siteContent';

export default function HeroSection({ onOpenQuote }) {
  const [paused, setPaused] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (paused) {
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full pe-hero-shell flex flex-col justify-between bg-[#001833] text-white overflow-hidden pt-[7.75rem] sm:pt-[10.75rem] md:pt-[11.125rem] border-b-4 border-[#C90B17]"
    >
      {/* Full-length looping precast factory background video */}
      <video
        ref={videoRef}
        src="/video/hero-v1.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover object-center pe-hero-video"
      />

      {/* Subtle logo-blue filter veil — keeps video clear while boosting text contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(0,24,51,0.68) 0%, rgba(1,51,102,0.42) 52%, rgba(0,24,51,0.18) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(0,24,51,0.62) 0%, rgba(0,24,51,0.08) 40%, rgba(0,24,51,0.32) 100%)',
        }}
      />

      {/* Subtle architectural CAD framing hairlines */}
      <div className="pointer-events-none absolute inset-6 sm:inset-8 md:inset-10 top-[8.75rem] sm:top-[11.75rem] border border-white/12">
        <span className="absolute -top-[1px] -left-[1px] w-5 h-5 border-t-[0.1875rem] border-l-[0.1875rem] border-[#C90B17]" />
        <span className="absolute -top-[1px] -right-[1px] w-5 h-5 border-t-[0.1875rem] border-r-[0.1875rem] border-white/60" />
        <span className="absolute -bottom-[1px] -left-[1px] w-5 h-5 border-b-[0.1875rem] border-l-[0.1875rem] border-white/60" />
        <span className="absolute -bottom-[1px] -right-[1px] w-5 h-5 border-b-[0.1875rem] border-r-[0.1875rem] border-[#C90B17]" />
      </div>

      {/* Main Content Floating Directly Over Full-Length Video */}
      <div className="relative z-10 flex-1 flex items-center max-w-[90rem] w-full mx-auto px-6 sm:px-10 md:px-14 py-12 sm:py-16">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#013366]/85 backdrop-blur-[0.125rem] border border-white/30 font-mono text-[0.625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-white">
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 bg-[#C90B17] animate-ping" />
              <span className="relative w-2 h-2 bg-[#C90B17]" />
            </span>
            Precast Engineers™ · {COMPANY.regionLine}
          </div>

          <h1 className="font-display text-[2.75rem] sm:text-6xl md:text-[4.5rem] md:text-[5.2rem] font-bold uppercase tracking-tight leading-[0.93] drop-shadow-[0_0.25rem_1.5rem_rgba(0,24,51,0.55)]">
            Engineered{' '}
            <span className="inline-block bg-[#C90B17] text-white px-3 py-0.5 border border-white/25">
              Precast
            </span>
            <br />
            From Plant To Field
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/90 font-medium leading-relaxed max-w-2xl drop-shadow-[0_0.125rem_0.75rem_rgba(0,24,51,0.65)]">
            Industrial precast concrete engineering, <strong className="text-white">50-state PE-stamped shop drawings</strong>, automated steel formwork simulations, and DOT-ready infrastructure assemblies — engineered under one roof.
          </p>

          {/* Key capability chips */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-[0.625rem] sm:text-[0.6875rem] uppercase tracking-wider">
            {['ASTM C478 · C857 · C1227', 'AASHTO HL-93 & HS-20', 'Quote Only · Custom Engineered'].map(
              (chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#001833]/75 border border-white/25 text-white/95"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C90B17] shrink-0" />
                  {chip}
                </span>
              )
            )}
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenQuote(null)}
              className="group inline-flex items-center gap-2.5 h-13 px-7 bg-[#C90B17] hover:bg-white text-white hover:text-[#013366] font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer shadow-[0.375rem_0.375rem_0_rgba(1,51,102,0.55)]"
            >
              Request Quotation
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href="#mold-studio"
              className="inline-flex items-center gap-2 h-13 px-6 bg-[#013366]/85 hover:bg-white text-white hover:text-[#013366] border border-white/45 font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              Watch 3D Molds
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href="#flipbook"
              className="inline-flex items-center gap-2 h-13 px-6 bg-transparent hover:bg-white/15 text-white border border-white/40 font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              34-Page Catalog
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Telemetry Bar & Video Control */}
      <div className="relative z-10 border-t border-white/25 bg-[#001833]/85 backdrop-blur-[0.1875rem]">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 flex flex-wrap md:flex-nowrap items-stretch justify-between">
          <div className="grid grid-cols-2 sm:grid-cols-4 flex-1 divide-y sm:divide-y-0 divide-x divide-white/15">
            {[
              { val: '50+', lbl: 'States & Provinces' },
              { val: '24', lbl: 'Precast Unit Models' },
              { val: 'HL-93', lbl: 'Max Traffic Load' },
              { val: '3–5 Days', lbl: 'Shop Drawing Turnaround' },
            ].map((stat) => (
              <div key={stat.lbl} className="px-4 sm:px-6 py-4 flex items-center gap-3">
                <span className="w-1 h-8 bg-[#C90B17] shrink-0" />
                <div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-white leading-none">
                    {stat.val}
                  </div>
                  <div className="font-mono text-[0.5625rem] sm:text-[0.625rem] uppercase tracking-wider text-white/70 mt-1">
                    {stat.lbl}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-stretch w-full md:w-auto border-t md:border-t-0 md:border-l border-white/20">
            <a
              href="#mold-studio"
              className="flex-1 md:flex-none px-5 py-3 flex items-center justify-center gap-2 font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] text-white/85 hover:bg-[#013366] transition-colors"
            >
              <span>Scroll Down</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#C90B17] animate-bounce" />
            </a>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={paused ? 'Play background video' : 'Pause background video'}
              className="px-4 py-3 border-l border-white/20 bg-[#013366] hover:bg-[#C90B17] text-white font-mono text-[0.625rem] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{paused ? 'Play BG' : 'Pause BG'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
