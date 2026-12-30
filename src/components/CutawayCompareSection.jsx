import { useCallback, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

const EXTERIOR_IMG = encodeURI('/new-data/WhatsApp Image 2026-12-29 at 4.41.51 PM (1).jpeg');
const CUTAWAY_IMG = encodeURI('/new-data/WhatsApp Image 2026-12-29 at 4.41.52 PM.jpeg');

const CALLOUTS = [
  { label: 'Access cover', dot: [53, 8], elbow: [34, 8], tailX: -10, align: 'left' },
  { label: 'Access steps', dot: [59, 36], elbow: [76, 42], tailX: 112, align: 'right' },
  { label: 'Pipe opening', dot: [61, 66], elbow: [34, 72], tailX: -10, align: 'left' },
];

function CutawayStage({ split, onChangeSplit, compact = false }) {
  const boxRef = useRef(null);
  const draggingRef = useRef(false);
  const mode = split >= 95 ? 'exterior' : split <= 5 ? 'cutaway' : 'split';
  const showCallouts = mode === 'cutaway';

  const updateFromClientX = useCallback(
    (clientX) => {
      if (!boxRef.current) return;
      const rect = boxRef.current.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      onChangeSplit(Math.max(0, Math.min(100, pct)));
    },
    [onChangeSplit]
  );

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div
      ref={boxRef}
      role="slider"
      tabIndex={0}
      aria-label="Compare exterior concrete and transparent cutaway views"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(split)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          onChangeSplit(Math.max(0, split - 5));
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          onChangeSplit(Math.min(100, split + 5));
        }
      }}
      className={`relative w-full h-full flex items-center justify-center bg-[#F1F5FA] overflow-hidden select-none touch-none ${
        mode === 'split' ? 'cursor-ew-resize' : 'cursor-default'
      } ${compact ? 'min-h-[21rem]' : 'aspect-[16/10] max-h-[70vh]'}`}
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(0,49,126,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,49,126,0.045) 1px, transparent 1px)',
        backgroundSize: '2.25rem 2.25rem',
      }}
    >
      {/* Centered Square Model Box so SVG Callouts stay locked pixel-perfect */}
      <div className={`relative aspect-square ${compact ? 'w-[17rem] sm:w-[19rem]' : 'h-full max-w-[30rem]'}`}>
        {/* RIGHT SIDE LAYER: Pure Transparent Cutaway (never rendered behind concrete!) */}
        {split < 100 && (
          <img
            src={CUTAWAY_IMG}
            alt="Manhole No. 4 transparent cutaway showing access steps"
            draggable={false}
            style={split > 0 ? { clipPath: `inset(0 0 0 ${split}%)` } : undefined}
            className="absolute inset-0 w-full h-full object-contain pe-render-clean pointer-events-none"
          />
        )}

        {/* LEFT SIDE LAYER: Pure Solid Concrete Exterior (mutually exclusive clip region!) */}
        {split > 0 && (
          <img
            src={EXTERIOR_IMG}
            alt="Manhole No. 4 solid concrete exterior"
            draggable={false}
            style={split < 100 ? { clipPath: `inset(0 ${100 - split}% 0 0)` } : undefined}
            className="absolute inset-0 w-full h-full object-contain pe-render-clean pointer-events-none"
          />
        )}

        {/* Crisp SVG Callouts when viewing Cutaway */}
        {showCallouts && (
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full overflow-visible"
          >
            {CALLOUTS.map((c) => {
              const isLeft = c.align === 'left';
              return (
                <g key={c.label}>
                  <polyline
                    points={`${c.dot[0]},${c.dot[1]} ${c.elbow[0]},${c.elbow[1]} ${c.tailX},${c.elbow[1]}`}
                    fill="none"
                    stroke="rgba(0,49,126,0.55)"
                    strokeWidth="0.38"
                  />
                  <circle
                    cx={c.dot[0]}
                    cy={c.dot[1]}
                    r="1.35"
                    fill="#006EF1"
                    stroke="#FFFFFF"
                    strokeWidth="0.55"
                  />
                  <text
                    x={isLeft ? c.tailX - 2 : c.tailX + 2}
                    y={c.elbow[1] + 0.9}
                    textAnchor={isLeft ? 'end' : 'start'}
                    fill="#00317e"
                    fontSize="3.4"
                    fontWeight="600"
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    {c.label}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Draggable Vertical Crimson Split Line (shown in Split view or while dragging) */}
      {mode === 'split' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-30 w-[2px] -translate-x-1/2 bg-[#006EF1]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#006EF1] text-white border-[2px] border-white shadow-[0_0.25rem_0.85rem_rgba(0,110,241,0.4)] flex items-center justify-center">
            <ChevronLeft className="w-3.5 h-3.5 stroke-[2.5] -mr-0.5" />
            <ChevronRight className="w-3.5 h-3.5 stroke-[2.5] -ml-0.5" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function CutawayCompareSection() {
  const [split, setSplit] = useState(50); // Default Split view
  const [enlarged, setEnlarged] = useState(false);

  const activeMode = split >= 95 ? 'exterior' : split <= 5 ? 'cutaway' : 'split';

  return (
    <section
      id="cutaway"
      aria-label="Inside the Tee Manhole — Exterior, Split & Cutaway"
      className="w-full font-sans bg-white border-b border-[#00317e]/10 py-7 sm:py-8 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem]">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch border border-[#00317e]/10 overflow-hidden">
          {/* LEFT: Light Blueprint Grid Cutaway / Interactive Drag Stage */}
          <div className="md:col-span-7 relative bg-[#F1F5FA]">
            <button
              type="button"
              onClick={() => setEnlarged(true)}
              aria-label="Enlarge Tee Manhole cutaway"
              className="absolute top-3.5 left-3.5 z-20 w-8 h-8 rounded-[0.15rem] bg-white/90 hover:bg-white border border-[#00317e]/12 text-[#00317e] hover:text-[#006EF1] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>

            <CutawayStage split={split} onChangeSplit={setSplit} compact />
          </div>

          {/* RIGHT: Solid Deep Navy Content Panel with White Active Segmented Toggle */}
          <div className="md:col-span-5 bg-[#002561] text-white px-7 sm:px-9 py-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#006EF1] shrink-0" />
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white/80">
                Product Cutaway
              </span>
            </div>

            <h2 className="mt-2 font-sans text-[1.95rem] sm:text-[2.25rem] font-bold uppercase tracking-[-0.025em] leading-[1.06] text-white">
              Inside the
              <br />
              Tee Manhole
            </h2>

            <p className="mt-4 text-[0.875rem] font-normal text-white/75 leading-[1.55] max-w-[20rem]">
              Follow the access steps from the top slab into the horizontal pipe.
            </p>

            {/* 3-Segment View Mode Toggle */}
            <div className="mt-6 grid grid-cols-3 border border-white/20 divide-x divide-white/20 max-w-[22rem]">
              {[
                { id: 'exterior', label: 'Exterior', target: 100 },
                { id: 'split', label: 'Split view', target: 50 },
                { id: 'cutaway', label: 'Cutaway', target: 0 },
              ].map((btn) => {
                const active = activeMode === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setSplit(btn.target)}
                    className={`h-9 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-[#002561]'
                        : 'bg-transparent text-white/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Interactive Lightbox */}
      {enlarged && (
        <div
          className="fixed inset-0 z-[190] bg-[#00173d]/80 backdrop-blur-[0.125rem] flex items-center justify-center p-4"
          onClick={() => setEnlarged(false)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-[0.375rem] border border-[#00317e]/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 bg-[#002561] text-white flex items-center justify-between gap-3">
              <span className="text-sm font-semibold">
                OH-MH4 · Inside the Tee Manhole
              </span>
              <button
                type="button"
                onClick={() => setEnlarged(false)}
                aria-label="Close enlarged cutaway"
                className="w-7 h-7 rounded-[0.2rem] bg-white/10 hover:bg-[#006EF1] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-[#F1F5FA]">
              <CutawayStage split={split} onChangeSplit={setSplit} />
            </div>
            <div className="px-5 py-3 bg-white border-t border-[#00317e]/10 flex items-center justify-center gap-2">
              {[
                { id: 'exterior', label: 'Exterior', target: 100 },
                { id: 'split', label: 'Split view', target: 50 },
                { id: 'cutaway', label: 'Cutaway', target: 0 },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setSplit(btn.target)}
                  className={`h-8 px-4 rounded-[0.2rem] border text-xs font-semibold cursor-pointer ${
                    activeMode === btn.id
                      ? 'bg-[#002561] border-[#002561] text-white'
                      : 'bg-white border-[#00317e]/15 text-[#00317e] hover:bg-[#F4F8FC]'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
