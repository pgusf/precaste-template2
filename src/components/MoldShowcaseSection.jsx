import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Box,
  ChevronLeft,
  ChevronRight,
  Cog,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { HERO_MODES } from '../data/siteContent';

const MODE_ICONS = [Box, Cog, BookOpen];

export default function MoldShowcaseSection({ onOpenQuote }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentSec, setCurrentSec] = useState(0);
  const videoRef = useRef(null);

  const active = HERO_MODES[activeIndex];

  const selectSlide = (idx) => {
    setActiveIndex(idx);
    setProgress(0);
    setCurrentSec(0);
  };

  const next = () => selectSlide((activeIndex + 1) % HERO_MODES.length);
  const prev = () => selectSlide((activeIndex - 1 + HERO_MODES.length) % HERO_MODES.length);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    setProgress(0);
    setCurrentSec(0);
    if (!paused) {
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      vid.pause();
    }
  }, [activeIndex]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (paused) {
      vid.pause();
    } else {
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  }, [paused]);

  const handleTimeUpdate = (e) => {
    const vid = e.currentTarget;
    if (!vid.duration || Number.isNaN(vid.duration)) return;
    setProgress(Math.min(100, (vid.currentTime / vid.duration) * 100));
    setCurrentSec(vid.currentTime);
  };

  const handleReplay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    setProgress(0);
    setCurrentSec(0);
    setPaused(false);
    const p = vid.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  };

  return (
    <section
      id="mold-studio"
      className="relative w-full pe-grid-dark text-white overflow-hidden scroll-mt-16 border-b border-white/10"
    >
      {/* Subtle watermark text */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-[46%] -translate-y-1/2 overflow-hidden opacity-60">
        <div className="hero-ghost-marquee inline-flex whitespace-nowrap">
          {[0, 1].map((dup) => (
            <span
              key={dup}
              className="font-display text-[17vw] leading-none font-bold uppercase tracking-tighter text-transparent pr-12"
              style={{ WebkitTextStroke: '1px rgba(255,255,255,0.045)' }}
            >
              MOLDED · STAMPED · DEMOLDED · CAST ·
            </span>
          ))}
        </div>
      </div>

      {/* Main asymmetric split (previous hero layout moved cleanly into Section 2!) */}
      <div className="relative z-10 max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-10 pb-6 md:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
          {/* LEFT: Commanding industrial copy */}
          <div className="md:col-span-5 space-y-3.5 sm:space-y-4">
            <div className="pe-eyebrow-dark">
              <span className="relative flex w-1.5 h-1.5">
                <span className={`absolute inset-0 bg-[#006EF1] rounded-full ${paused ? '' : 'animate-ping'}`} />
                <span className="relative w-1.5 h-1.5 bg-[#006EF1] rounded-full" />
              </span>
              {paused ? 'Sequence Paused' : 'Live 3D Mold & Demolding Studio'}
            </div>

            <h2 className="font-display text-[2rem] sm:text-4xl md:text-[2.9rem] font-bold uppercase tracking-tight leading-[0.95]">
              Engineered{' '}
              <span className="inline-block bg-[#006EF1] text-white px-2.5 py-0.5">
                Steel
              </span>
              <br />
              Molds &amp; Systems
            </h2>

            {/* 3-sequence quick mode switcher */}
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-white/[0.06] border border-white/10 rounded-[0.375rem]">
              {HERO_MODES.map((m, idx) => {
                const isCurr = idx === activeIndex;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => selectSlide(idx)}
                    className={`px-3 py-1.5 rounded-[0.25rem] font-mono text-[0.625rem] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isCurr
                        ? 'bg-[#006EF1] text-white shadow-sm'
                        : 'text-white/65 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {m.word}
                  </button>
                );
              })}
            </div>

            <p className="text-sm sm:text-[0.9375rem] text-white/85 leading-relaxed">
              Watch our three precision precast formwork animations in real time — from hinged drywell demolding to clamshell ring molds and square catch basin core lifts.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenQuote(null)}
                className="group inline-flex items-center gap-2 h-9 px-4 bg-[#006EF1] hover:bg-white text-white hover:text-[#00317e] rounded-[0.25rem] font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Request Mold Quote
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 h-9 px-4 bg-white/[0.06] hover:bg-white/15 border border-white/15 text-white rounded-[0.25rem] font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] transition-colors"
              >
                Inspect Unit Specs
              </a>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { val: '03', lbl: '3D Animations' },
                { val: '30 FPS', lbl: 'H.264 Motion' },
                { val: '50+', lbl: 'States & Prov.' },
              ].map((stat) => (
                <div
                  key={stat.lbl}
                  className="px-3 py-2 bg-white/[0.05] border border-white/10 rounded-[0.25rem]"
                >
                  <div className="font-display text-lg sm:text-xl font-bold text-white leading-none">
                    {stat.val}
                  </div>
                  <div className="font-mono text-[0.5625rem] uppercase tracking-wider text-white/65 mt-0.5">
                    {stat.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: 3D Steel Mold Animation Cinema Stage */}
          <div className="md:col-span-7">
            <div className="rounded-[0.375rem] border border-white/12 bg-[#00173d] shadow-[0_1rem_2.5rem_rgba(0,18,41,0.34)] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-[#00173d] border-b border-white/10 font-mono text-[0.625rem]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`w-2 h-2 bg-[#006EF1] shrink-0 ${paused ? '' : 'animate-pulse'}`} />
                  <span className="text-white font-bold uppercase tracking-wider truncate">
                    {active.code}
                  </span>
                  <span className="hidden md:inline px-1.5 py-0.5 bg-[#00317e] text-white/85 text-[0.5625rem] uppercase">
                    {active.resolution}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-white/70 font-bold text-[0.625rem]">
                    {currentSec.toFixed(1)}s / {active.duration}
                  </span>
                  <div className="flex items-center border border-white/12 rounded-[0.25rem] overflow-hidden">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous animation"
                      className="p-1.5 hover:bg-[#006EF1] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaused((p) => !p)}
                      aria-label={paused ? 'Play animation' : 'Pause animation'}
                      className="p-1.5 hover:bg-[#006EF1] transition-colors cursor-pointer"
                    >
                      {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={handleReplay}
                      aria-label="Replay animation"
                      className="p-1.5 hover:bg-[#006EF1] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next animation"
                      className="p-1.5 hover:bg-[#006EF1] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="relative bg-white aspect-[16/10] sm:aspect-[16/9] max-h-[20.5rem] w-full flex items-center justify-center overflow-hidden">
                <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="font-mono text-[0.5625rem] font-bold uppercase tracking-widest text-white bg-[#00317e] px-2 py-1">
                    {active.sheet}
                  </span>
                  <span className="hidden sm:inline font-mono text-[0.5625rem] font-bold uppercase tracking-widest text-[#00317e] bg-[#F0F4F8] px-2 py-1">
                    3D CAD MOTION
                  </span>
                </div>
                <div className="pointer-events-none absolute top-4 right-4 z-10 font-mono text-[0.5625rem] font-bold uppercase tracking-widest text-white bg-[#006EF1] px-2 py-1">
                  {active.load}
                </div>

                <video
                  key={active.video}
                  ref={videoRef}
                  src={active.video}
                  poster={active.poster}
                  autoPlay
                  muted
                  playsInline
                  preload="auto"
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={next}
                  onClick={() => setPaused((p) => !p)}
                  className="w-full h-full object-contain cursor-pointer"
                />

                <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                  <span className="font-mono text-[0.625rem] font-bold uppercase text-[#00317e] bg-[#F0F4F8]/95 px-2.5 py-1">
                    MIX: {active.psi}
                  </span>
                  <span className="font-mono text-[0.625rem] font-bold uppercase text-white bg-[#00317e] px-2.5 py-1">
                    {active.label}
                  </span>
                </div>

                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[0.125rem] bg-[#00317e]/15 z-20">
                  <div
                    className="h-full bg-[#006EF1] transition-[width] duration-100 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="px-3.5 py-2 bg-[#00173d] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <p className="text-[0.6875rem] text-white/80 leading-snug max-w-lg line-clamp-2">
                  {active.description}
                </p>
                <a
                  href="#flipbook"
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 h-8 px-3 rounded-[0.25rem] bg-white text-[#00317e] hover:bg-[#006EF1] hover:text-white font-mono text-[0.5625rem] font-bold uppercase tracking-wider transition-colors"
                >
                  Open Flipbook
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="hidden" aria-hidden="true">
              {HERO_MODES.map((m, i) =>
                i !== activeIndex ? <video key={m.id} src={m.video} preload="metadata" muted /> : null
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Video Interactive Playlist Bar */}
      <div className="relative z-10 bg-[#002054] border-t border-white/10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 flex items-stretch gap-2 py-2">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1">
            {HERO_MODES.map((m, idx) => {
              const Icon = MODE_ICONS[idx];
              const isCurr = idx === activeIndex;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => selectSlide(idx)}
                  className={`relative text-left px-3.5 py-2 rounded-[0.25rem] border cursor-pointer transition-all overflow-hidden ${
                    isCurr
                      ? 'bg-[#00317e] border-white/20'
                      : 'bg-white/[0.03] border-white/8 hover:bg-white/[0.07]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display text-lg sm:text-xl font-bold leading-none ${
 isCurr ? 'text-[#006EF1]' : 'text-white/35'
 }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[0.5625rem] text-white/50 uppercase">
                        {m.duration}
                      </span>
                      <Icon className={`w-3.5 h-3.5 ${isCurr ? 'text-white' : 'text-white/40'}`} />
                    </div>
                  </div>
                  <div
                    className={`mt-1 font-mono text-[0.5625rem] font-bold uppercase tracking-[0.18em] ${
 isCurr ? 'text-[#006EF1]' : 'text-white/50'
 }`}
                  >
                    {m.kicker.split('·')[1]}
                  </div>
                  <div
                    className={`font-display text-xs sm:text-sm font-bold uppercase tracking-wide ${
 isCurr ? 'text-white' : 'text-white/65'
 }`}
                  >
                    {m.label}
                  </div>
                  {isCurr && (
                    <span
                      style={{ width: `${progress}%` }}
                      className="block absolute bottom-0 left-0 h-[0.125rem] bg-[#006EF1] transition-[width] duration-100 ease-linear"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume animation' : 'Pause animation'}
            className="w-12 sm:w-14 shrink-0 rounded-[0.25rem] border border-white/12 flex flex-col items-center justify-center gap-1 bg-[#00173d] hover:bg-[#006EF1] hover:border-[#006EF1] text-white transition-colors cursor-pointer"
          >
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            <span className="font-mono text-[0.5625rem] uppercase tracking-wider">
              {paused ? 'Play' : 'Hold'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
