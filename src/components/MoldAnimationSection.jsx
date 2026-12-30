import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

const MOLD_VIDEO_URL = encodeURI('/new-data/WhatsApp Video 2026-12-29 at 4.55.35 PM.mp4');
const MOLD_POSTER_URL = encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.28.25 PM.jpeg');

const MOLD_STAGES = [
  { num: '01', label: 'Top ring release', desc: 'Lift clamping ring free' },
  { num: '02', label: 'Clamshell open', desc: 'Roll twin outer jackets back' },
  { num: '03', label: 'Core clearance', desc: 'Expose cured riser barrel' },
  { num: '04', label: 'Ready to re-pour', desc: 'Clean, latch & cast again' },
];

export default function MoldAnimationSection({ onOpenQuote }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    video.defaultMuted = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    const ensurePlaying = () => {
      if (document.hidden) return;
      if (video.paused || video.ended) {
        if (video.ended) video.currentTime = 0;
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    };

    const handleEnded = () => {
      video.currentTime = 0;
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };

    const handleCanPlay = () => ensurePlaying();
    const handleVisibility = () => {
      if (!document.hidden) ensurePlaying();
    };

    video.addEventListener('ended', handleEnded);
    video.addEventListener('canplay', handleCanPlay);
    document.addEventListener('visibilitychange', handleVisibility);

    let observer;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) ensurePlaying();
        },
        { threshold: 0.05 }
      );
      observer.observe(video);
    }

    ensurePlaying();

    return () => {
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('canplay', handleCanPlay);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <section
      id="mold-animation"
      aria-label="Manhole Riser Mold Animation"
      className="w-full font-sans bg-[#F4F7FB] border-b border-[#00317e]/10 py-8 sm:py-10 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">
          {/* RIGHT (desktop): Compact Mold Copy & 4 Sequence Stages */}
          <div className="md:col-span-6 md:order-2 space-y-3.5">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#006EF1] shrink-0" />
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#00317e]">
                Steel Formwork Animation
              </span>
            </div>

            <h2 className="text-[1.75rem] sm:text-[2.1rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#00317e]">
              Manhole Riser <span className="text-[#006EF1]">Mold</span>
            </h2>

            <p className="text-[0.875rem] font-normal text-[#4E6178] leading-[1.55] max-w-[26rem]">
              Annotated clamshell formwork sequence showing top ring removal, wheel-mounted jacket retraction, and clean concrete release.
            </p>

            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 pt-1 border-t border-[#00317e]/10">
              {MOLD_STAGES.map((stage) => (
                <div key={stage.num} className="pt-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[0.6875rem] font-semibold text-[#006EF1] tabular-nums">
                      {stage.num}
                    </span>
                    <span className="text-xs font-semibold text-[#00317e]">
                      {stage.label}
                    </span>
                  </div>
                  <div className="text-[0.6875rem] text-[#5B6E82] mt-0.5 pl-6">
                    {stage.desc}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onOpenQuote?.({
                    name: 'Manhole Riser Steel Mold',
                    code: 'MD-MH-RING',
                    categoryLabel: 'Steel Formwork & Molds',
                  })
                }
                className="h-9 px-5 rounded-[0.2rem] bg-[#006EF1] hover:bg-[#0054BC] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Request mold quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* LEFT (desktop): Clean Frameless Auto-Playing Video (compact width & height) */}
          <div className="md:col-span-6 md:order-1 flex justify-center">
            <div className="w-full max-w-[35rem] rounded-[0.25rem] border border-[#00317e]/10 bg-white overflow-hidden shadow-[0_0.5rem_1.5rem_rgba(0,49,126,0.06)]">
              <div className="bg-white aspect-[16/9] max-h-[20rem] w-full overflow-hidden">
                <video
                  ref={videoRef}
                  src={MOLD_VIDEO_URL}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  poster={MOLD_POSTER_URL}
                  onEnded={(e) => {
                    e.currentTarget.currentTime = 0;
                    e.currentTarget.play().catch(() => {});
                  }}
                  onPause={(e) => {
                    const el = e.currentTarget;
                    if (!document.hidden && el.readyState >= 2) {
                      window.setTimeout(() => {
                        if (!document.hidden && el.paused) {
                          el.play().catch(() => {});
                        }
                      }, 120);
                    }
                  }}
                  className="w-full h-full object-cover bg-white block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
