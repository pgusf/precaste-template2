import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Pause,
  Play,
  ShieldCheck,
  Zap,
} from 'lucide-react';

const VAULT_VIDEOS = [
  {
    id: 'e24-v1',
    code: 'E24',
    tag: 'Subterranean Infrastructure',
    name: 'E24 Precast Utility Vault',
    shortName: 'E24 Utility Vault',
    video: '/video/peg/e24-v1.mp4',
    poster: '/images/peg-posters/e24-v1.webp',
    duration: '26s',
    standard: 'ASTM C858',
    loadClass: 'HS-20 / HS-25',
    mixSpec: '5,000 PSI Wet-Cast',
    desc: 'Modular underground power & telecom junction chamber with knockout raceways, pulling irons, and gasketed lid seating.',
  },
  {
    id: 'h812-mh',
    code: 'H812-MH',
    tag: 'Heavy Highway Corridor',
    name: 'H812 MH Duct Bank Vault',
    shortName: 'H812 Duct Bank',
    video: '/video/peg/h812-mh.mp4',
    poster: '/images/peg-posters/h812-mh.webp',
    duration: '19s',
    standard: 'ASTM C858 / C857',
    loadClass: 'HL-93 Highway',
    mixSpec: '5,500 PSI Reinforced',
    desc: 'Heavy-duty multi-conduit duct bank vault engineered for arterial crossings, substation feeds, and fiber trunk corridors.',
  },
  {
    id: 'mh-72-drop',
    code: 'MH-72D',
    tag: 'Sanitary & Storm Stack',
    name: '72" Double Internal Drop Manhole',
    shortName: '72" Drop Manhole',
    video: '/video/peg/mh-72-drop.mp4',
    poster: '/images/peg-posters/mh-72-drop.webp',
    duration: '33s',
    standard: 'ASTM C478',
    loadClass: 'HS-20 Traffic',
    mixSpec: '5,000 PSI Sulfate-Res.',
    desc: 'Large-diameter reinforced sanitary manhole assembly featuring dual internal drop bowls, eccentric cone, and sealed joints.',
  },
  {
    id: 'st-2000-gal',
    code: 'ST-2000',
    tag: 'Watertight Containment',
    name: '2,000 Gal Precast Septic Tank',
    shortName: '2,000 Gal Septic',
    video: '/video/peg/st-2000-gal.mp4',
    poster: '/images/peg-posters/st-2000-gal.webp',
    duration: '14s',
    standard: 'ASTM C1227',
    loadClass: 'H-10 / HS-20 Opt.',
    mixSpec: '5,000 PSI Watertight',
    desc: 'Low-permeability dual-compartment septic and interceptor vessel with baffle wall, inspection risers, and vacuum-test seal.',
  },
  {
    id: 'trench-12ft-black-grate',
    code: 'TR-12B',
    tag: 'Linear Surface Drainage',
    name: "12' Interlocking Trench — Black Grate",
    shortName: "12' Trench Channel",
    video: '/video/peg/trench-12ft-black-grate.mp4',
    poster: '/images/peg-posters/trench-12ft-black-grate.webp',
    duration: '10s',
    standard: 'ASTM C1433',
    loadClass: 'HL-93 Commercial',
    mixSpec: '5,500 PSI Low-Slump',
    desc: 'Continuous 12-foot modular precast drainage channel fitted with heavy-duty cast-iron slotted grates for freight yards.',
  },
  {
    id: 'db-6-box',
    code: 'DB-6',
    tag: 'Flow Distribution',
    name: 'DB-6 Distribution Box',
    shortName: 'DB-6 Flow Box',
    video: '/video/peg/db-6-box.mp4',
    poster: '/images/peg-posters/db-6-box.webp',
    duration: '31s',
    standard: 'ASTM C1227 / C913',
    loadClass: 'H-10 Utility',
    mixSpec: '4,500–5,000 PSI',
    desc: 'Six-outlet equal-flow distribution chamber engineered for septic leach fields, stormwater splitters, and municipal sites.',
  },
];

const FEATURE_SPECS = [
  {
    title: 'Heavy Load Ratings',
    desc: 'Engineered to AASHTO H-20, HS-25, and HL-93 standards for highway corridors, industrial pads, and airport aprons.',
    Icon: ShieldCheck,
  },
  {
    title: 'Modular Cable & Pipe Raceways',
    desc: 'Integrated conduit knockouts, terminators, and pull-iron inserts for rapid fiber, power, and stormwater piping.',
    Icon: Zap,
  },
  {
    title: 'Watertight Seal Engineering',
    desc: 'Precision gasketed tongue-and-groove joints and butyl mastic grooves ensuring complete sub-grade moisture protection.',
    Icon: Droplets,
  },
];

export default function InfrastructureVaultShowcase({ onOpenQuote, liteMode = false }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState('video'); // 'video' | 'poster'
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);

  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  const active = VAULT_VIDEOS[activeIdx];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || liteMode || viewMode !== 'video') return;
    vid.currentTime = 0;
    setProgress(0);
    if (!paused && inView) {
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      vid.pause();
    }
  }, [activeIdx, paused, inView, liteMode, viewMode]);

  const selectClip = (idx) => {
    setActiveIdx(idx);
    setProgress(0);
  };

  const prevClip = () => selectClip((activeIdx - 1 + VAULT_VIDEOS.length) % VAULT_VIDEOS.length);
  const nextClip = () => selectClip((activeIdx + 1) % VAULT_VIDEOS.length);

  const handleTimeUpdate = (e) => {
    const vid = e.currentTarget;
    if (!vid.duration || Number.isNaN(vid.duration)) return;
    setProgress(Math.min(100, (vid.currentTime / vid.duration) * 100));
  };

  return (
    <section
      id="infrastructure-vaults"
      ref={sectionRef}
      aria-label="Precast Utility Vaults and 3D System Video Library"
      className="relative w-full bg-[#002247] text-white border-b border-white/10 py-9 sm:py-11 md:py-12 overflow-hidden scroll-mt-16"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 52% 65% at 78% 44%, rgba(255,255,255,0.06) 0%, transparent 72%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 3rem 3rem, 3rem 3rem',
      }}
    >
      <div className="relative z-10 max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 items-start">
          {/* LEFT COLUMN: Title + Spec Box + 2×3 Video Product Selector */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <div className="w-10 h-[0.1875rem] bg-[#C90B17] mb-3" />
              <div className="font-mono text-[0.5625rem] font-bold uppercase tracking-[0.2em] text-white/65">
                3D Product Video Library · 6 Systems
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[2.65rem] font-bold uppercase tracking-tight leading-[0.96] mt-1.5">
                Precast <span className="text-[#C90B17]">Utility Vaults.</span>
              </h2>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed mt-2.5 max-w-md">
                Engineered for underground power distribution, stormwater drainage, sanitary drops, and multi-service municipal networks — preview every unit in 3D motion.
              </p>
            </div>

            {/* Thin-lined vertical feature box echoing reference layout */}
            <div className="border border-white/12 border-l border-l-[#C90B17] bg-[#013366]/45 rounded-r-[0.375rem] divide-y divide-white/8">
              {FEATURE_SPECS.map(({ title, desc, Icon }) => (
                <div key={title} className="p-3.5 sm:px-4 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-[0.25rem] shrink-0 border border-white/15 bg-white/[0.06] flex items-center justify-center text-white">
                    <Icon className="w-4 h-4 text-[#C90B17]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-white">
                      {title}
                    </h3>
                    <p className="text-[0.6875rem] text-white/70 leading-snug mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact 2×3 Product Video Picker Cards */}
            <div>
              <div className="font-mono text-[0.5625rem] font-bold uppercase tracking-[0.18em] text-white/55 mb-2">
                Select Product Video
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {VAULT_VIDEOS.map((item, idx) => {
                  const isCurr = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectClip(idx)}
                      className={`group text-left rounded-[0.25rem] border overflow-hidden transition-all cursor-pointer ${
                        isCurr
                          ? 'bg-white border-[#C90B17] shadow-[0_0.5rem_1.25rem_rgba(201,11,23,0.22)]'
                          : 'bg-[#013366]/70 border-white/12 hover:border-white/35 hover:bg-[#013366]'
                      }`}
                    >
                      <div className="relative h-14 bg-white flex items-center justify-center p-1 overflow-hidden">
                        <img
                          src={item.poster}
                          alt={item.name}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                        />
                        <span
                          className={`absolute top-1 right-1 px-1 py-0.25 rounded-[0.125rem] font-mono text-[0.45rem] font-bold ${
                            isCurr ? 'bg-[#C90B17] text-white' : 'bg-[#013366]/85 text-white'
                          }`}
                        >
                          {item.duration}
                        </span>
                      </div>
                      <div className="px-2 py-1.5">
                        <div
                          className={`font-mono text-[0.5rem] font-bold uppercase tracking-wider ${
                            isCurr ? 'text-[#C90B17]' : 'text-white/55'
                          }`}
                        >
                          {item.code}
                        </div>
                        <div
                          className={`font-display text-[0.625rem] font-bold uppercase truncate leading-tight ${
                            isCurr ? 'text-[#013366]' : 'text-white'
                          }`}
                        >
                          {item.shortName}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Large White 3D Video Studio Card + Bold Navy Bottom Strip */}
          <div className="md:col-span-7 space-y-3">
            <div className="rounded-[0.375rem] border border-white/16 bg-white overflow-hidden shadow-[0_1.25rem_3rem_rgba(0,12,28,0.48)]">
              {/* Top Minimal Control Strip */}
              <div className="px-3.5 py-2 bg-[#F4F8FC] border-b border-[#013366]/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.5625rem]">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      paused || liteMode ? 'bg-[#013366]/40' : 'bg-[#C90B17] animate-pulse'
                    }`}
                  />
                  <span className="font-bold uppercase tracking-wider text-[#013366] truncate">
                    {active.code} · {active.name}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="inline-flex rounded-[0.1875rem] border border-[#013366]/12 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setViewMode('video')}
                      className={`px-2 py-1 font-bold uppercase cursor-pointer transition-colors ${
                        viewMode === 'video'
                          ? 'bg-[#C90B17] text-white'
                          : 'bg-white text-[#013366]/65 hover:text-[#013366]'
                      }`}
                    >
                      3D Video
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('poster')}
                      className={`px-2 py-1 font-bold uppercase cursor-pointer transition-colors ${
                        viewMode === 'poster'
                          ? 'bg-[#C90B17] text-white'
                          : 'bg-white text-[#013366]/65 hover:text-[#013366]'
                      }`}
                    >
                      Render
                    </button>
                  </div>

                  <div className="inline-flex rounded-[0.1875rem] border border-[#013366]/12 bg-white overflow-hidden divide-x divide-[#013366]/10 text-[#013366]">
                    <button
                      type="button"
                      onClick={prevClip}
                      aria-label="Previous product video"
                      className="p-1.5 hover:bg-[#013366] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaused((p) => !p)}
                      aria-label={paused ? 'Play video' : 'Pause video'}
                      className="p-1.5 hover:bg-[#C90B17] hover:text-white transition-colors cursor-pointer"
                    >
                      {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={nextClip}
                      aria-label="Next product video"
                      className="p-1.5 hover:bg-[#013366] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Clean White 3D Video Viewport */}
              <div className="relative bg-white aspect-[16/10] w-full flex items-center justify-center overflow-hidden">
                {viewMode === 'video' && !liteMode ? (
                  <video
                    key={active.video}
                    ref={videoRef}
                    src={active.video}
                    poster={active.poster}
                    muted
                    playsInline
                    preload="metadata"
                    onTimeUpdate={handleTimeUpdate}
                    onEnded={nextClip}
                    onClick={() => setPaused((p) => !p)}
                    className="w-full h-full object-contain cursor-pointer"
                  />
                ) : (
                  <img
                    src={active.poster}
                    alt={active.name}
                    className="max-h-[86%] max-w-[86%] object-contain"
                  />
                )}

                {/* Thin crimson playback hairline */}
                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[0.125rem] bg-[#013366]/10 z-10">
                  <div
                    className="h-full bg-[#C90B17] transition-[width] duration-150 ease-linear"
                    style={{ width: `${viewMode === 'video' && !liteMode ? progress : 100}%` }}
                  />
                </div>
              </div>

              {/* Bold Deep Navy Overlay Footer Bar (inspired by screenshot) */}
              <div className="bg-[#013366] text-white px-5 py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded-[0.1875rem] bg-[#C90B17] font-mono text-[0.5rem] font-bold uppercase tracking-[0.16em] text-white">
                    {active.tag}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight leading-tight mt-1.5 truncate">
                    {active.name}
                  </h3>
                  <p className="text-[0.6875rem] text-white/75 mt-1 line-clamp-1 max-w-xl">
                    {active.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote?.({
                      code: active.code,
                      name: active.name,
                      categoryLabel: active.tag,
                    })
                  }
                  aria-label={`Request quote for ${active.name}`}
                  className="shrink-0 w-10 h-10 rounded-[0.25rem] border border-white/25 bg-white/[0.08] hover:bg-[#C90B17] hover:border-[#C90B17] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowUpRight className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Compact 3-Cell Active Product Spec Strip */}
            <div className="grid grid-cols-3 rounded-[0.375rem] border border-white/12 bg-[#001833]/75 divide-x divide-white/10">
              {[
                { k: 'Design Standard', v: active.standard },
                { k: 'Load Rating', v: active.loadClass },
                { k: 'Concrete Spec', v: active.mixSpec },
              ].map((cell) => (
                <div key={cell.k} className="px-3.5 py-2.5">
                  <div className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-white/50 font-bold">
                    {cell.k}
                  </div>
                  <div className="font-mono text-[0.6875rem] font-bold text-white mt-0.5 truncate">
                    {cell.v}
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
