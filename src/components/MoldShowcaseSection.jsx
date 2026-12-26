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
      className="relative w-full pe-grid-dark text-white overflow-hidden scroll-mt-24 border-b border-white/15"
    >
      {/* Subtle diagonal red architectural stripe top-right */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[22.5rem] h-[22.5rem] opacity-15"
        style={{
          background:
            'repeating-linear-gradient(-45deg, #C90B17, #C90B17 0.125rem, transparent 0.125rem, transparent 1.125rem)',
        }}
      />

      {/* Giant outlined blueprint watermark marquee */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-[46%] -translate-y-1/2 overflow-hidden">
        <div className="hero-ghost-marquee inline-flex whitespace-nowrap">
          {[0, 1].map((dup) => (
            <span
              key={dup}
              className="font-display text-[17vw] leading-none font-bold uppercase tracking-tighter text-transparent pr-12"
              style={{ WebkitTextStroke: '1px rgba(255,255,255,0.08)' }}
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
            <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-white/10 border border-white/25 font-mono text-[0.625rem] sm:text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-white">
              <span className="relative flex w-2 h-2">
                <span className={`absolute inset-0 bg-[#C90B17] ${paused ? '' : 'animate-ping'}`} />
                <span className="relative w-2 h-2 bg-[#C90B17]" />
              </span>
              {paused ? 'Sequence Paused' : 'Live 3D Mold & Demolding Studio'}
            </div>

            <h2 className="font-display text-[2rem] sm:text-4xl md:text-[2.9rem] font-bold uppercase tracking-tight leading-[0.95]">
              Engineered{' '}
              <span className="inline-block bg-[#C90B17] text-white px-2.5 py-0.5 border border-white/20">
                Steel
              </span>
              <br />
              Molds &amp; Systems
            </h2>

            {/* 3-sequence quick mode switcher */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/15 pb-3">
              {HERO_MODES.map((m, idx) => {
                const isCurr = idx === activeIndex;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => selectSlide(idx)}
                    className={`relative pb-1.5 font-display text-base sm:text-xl font-bold uppercase tracking-wide transition-colors cursor-pointer ${
                      isCurr ? 'text-white' : 'text-white/40 hover:text-white/75'
                    }`}
                  >
                    {m.word}
                    {isCurr && (
                      <span className="absolute left-0 right-0 -bottom-[0.8125rem] h-[0.1875rem] bg-[#C90B17]" />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="text-sm sm:text-[0.9375rem] text-white/85 leading-relaxed">
              Watch our three precision precast formwork animations in real time — from hinged drywell demolding to clamshell ring molds and square catch basin core lifts.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenQuote(null)}
                className="group inline-flex items-center gap-2.5 h-10 px-5 bg-[#C90B17] hover:bg-white text-white hover:text-[#013366] font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                Request Mold Quote
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 h-10 px-4 bg-transparent hover:bg-white/10 text-white border border-white/40 font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                Inspect Unit Specs
              </a>
            </div>

            <div className="grid grid-cols-3 border border-white/20 bg-[#002247]/85">
              {[
                { val: '03', lbl: '3D Animations' },
                { val: '30 FPS', lbl: 'H.264 Motion' },
                { val: '50+', lbl: 'States & Prov.' },
              ].map((stat, i) => (
                <div
                  key={stat.lbl}
                  className={`px-3 py-2 ${i < 2 ? 'border-r border-white/15' : ''}`}
                >
                  <div className="font-display text-xl sm:text-2xl font-bold text-white leading-none">
                    {stat.val}
                  </div>
                  <div className="font-mono text-[0.625rem] uppercase tracking-wider text-white/65 mt-1">
                    {stat.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: 3D Steel Mold Animation Cinema Stage */}
          <div className="md:col-span-7">
            <div className="pe-brackets pe-brackets-light border-2 border-white/35 bg-[#001833] shadow-[0.875rem_0.875rem_0_rgba(201,11,23,0.5)]">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-[#001833] border-b border-white/15 font-mono text-[0.625rem] sm:text-[0.6875rem]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`w-2 h-2 bg-[#C90B17] shrink-0 ${paused ? '' : 'animate-pulse'}`} />
                  <span className="text-white font-bold uppercase tracking-wider truncate">
                    {active.code}
                  </span>
                  <span className="hidden md:inline px-1.5 py-0.5 bg-[#013366] text-white/85 text-[0.5625rem] uppercase">
                    {active.resolution}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-white/70 font-bold text-[0.625rem]">
                    {currentSec.toFixed(1)}s / {active.duration}
                  </span>
                  <div className="flex items-center border border-white/25">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous animation"
                      className="p-1.5 hover:bg-[#C90B17] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaused((p) => !p)}
                      aria-label={paused ? 'Play animation' : 'Pause animation'}
                      className="p-1.5 border-l border-white/25 hover:bg-[#C90B17] transition-colors cursor-pointer"
                    >
                      {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={handleReplay}
                      aria-label="Replay animation"
                      className="p-1.5 border-l border-white/25 hover:bg-[#C90B17] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next animation"
                      className="p-1.5 border-l border-white/25 hover:bg-[#C90B17] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="relative bg-white aspect-[16/10] sm:aspect-[16/9] max-h-[26rem] w-full flex items-center justify-center overflow-hidden">
                <div className="pointer-events-none absolute inset-3 border border-dashed border-[#013366]/15 z-10" />
                <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="font-mono text-[0.5625rem] font-bold uppercase tracking-widest text-white bg-[#013366] px-2 py-1">
                    {active.sheet}
                  </span>
                  <span className="hidden sm:inline font-mono text-[0.5625rem] font-bold uppercase tracking-widest text-[#013366] bg-[#F0F4F8] px-2 py-1 border border-[#013366]/20">
                    3D CAD MOTION
                  </span>
                </div>
                <div className="pointer-events-none absolute top-4 right-4 z-10 font-mono text-[0.5625rem] font-bold uppercase tracking-widest text-white bg-[#C90B17] px-2 py-1">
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
                  <span className="font-mono text-[0.625rem] font-bold uppercase text-[#013366] bg-[#F0F4F8]/95 px-2.5 py-1 border border-[#013366]/20">
                    MIX: {active.psi}
                  </span>
                  <span className="font-mono text-[0.625rem] font-bold uppercase text-white bg-[#013366] px-2.5 py-1">
                    {active.label}
                  </span>
                </div>

                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[0.25rem] bg-[#013366]/15 z-20">
                  <div
                    className="h-full bg-[#C90B17] transition-[width] duration-100 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="px-4 sm:px-5 py-2.5 bg-[#001833] border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-white/80 leading-relaxed max-w-lg">
                  {active.description}
                </p>
                <a
                  href="#flipbook"
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 h-9 px-3.5 bg-white text-[#013366] hover:bg-[#C90B17] hover:text-white font-mono text-[0.625rem] font-bold uppercase tracking-wider transition-colors"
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
      <div className="relative z-10 border-t border-white/20 bg-[#002247]">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 flex items-stretch">
          <div className="grid grid-cols-1 sm:grid-cols-3 flex-1">
            {HERO_MODES.map((m, idx) => {
              const Icon = MODE_ICONS[idx];
              const isCurr = idx === activeIndex;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => selectSlide(idx)}
                  className={`relative text-left px-4 sm:px-5 pt-2.5 pb-2.5 border-b sm:border-b-0 sm:border-r border-white/15 cursor-pointer transition-colors ${
                    isCurr ? 'bg-[#013366]' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display text-2xl sm:text-3xl font-bold leading-none ${
                        isCurr ? 'text-[#C90B17]' : 'text-white/35'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[0.5625rem] text-white/50 uppercase">
                        {m.duration}
                      </span>
                      <Icon className={`w-4 h-4 ${isCurr ? 'text-white' : 'text-white/40'}`} />
                    </div>
                  </div>
                  <div
                    className={`mt-2 font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] ${
                      isCurr ? 'text-[#C90B17]' : 'text-white/50'
                    }`}
                  >
                    {m.kicker.split('·')[1]}
                  </div>
                  <div
                    className={`font-display text-sm sm:text-base font-bold uppercase tracking-wide mt-0.5 ${
                      isCurr ? 'text-white' : 'text-white/65'
                    }`}
                  >
                    {m.label}
                  </div>
                  {isCurr && (
                    <span
                      style={{ width: `${progress}%` }}
                      className="block absolute bottom-0 left-0 h-[0.1875rem] bg-[#C90B17] transition-[width] duration-100 ease-linear"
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
            className="w-12 sm:w-14 shrink-0 flex flex-col items-center justify-center gap-1 border-l border-white/20 bg-[#001833] hover:bg-[#C90B17] text-white transition-colors cursor-pointer"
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
