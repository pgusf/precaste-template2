import { useEffect, useState } from 'react';

const HOLD_MS = 2000;
const FADE_MS = 350;

export default function PageLoader() {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
      document.body.style.overflow = prevOverflow;
    }, HOLD_MS);

    const hideTimer = window.setTimeout(() => {
      setHidden(true);
    }, HOLD_MS + FADE_MS);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Precast Engineers"
      className={`fixed inset-0 z-[9999] bg-white flex items-center justify-center transition-opacity duration-300 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <img
        src="/loader/Precast-Loader.svg"
        alt="Loading Precast Engineers"
        width={320}
        height={324}
        decoding="sync"
        fetchPriority="high"
        className="w-[6.5rem] sm:w-[7.5rem] md:w-[8.5rem] h-auto select-none"
      />
    </div>
  );
}
