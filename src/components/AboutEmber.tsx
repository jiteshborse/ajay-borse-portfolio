import { useMemo, useRef, useState } from 'react';
import { Flame } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function AboutEmber() {
  const sectionRef = useRef<HTMLElement>(null);
  const textContainerRef = useRef<HTMLParagraphElement>(null);
  const [torchActive, setTorchActive] = useState(false);
  const [fullReveal, setFullReveal] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0, localX: 0, localY: 0 });
  const [textCursor, setTextCursor] = useState<{ x: number; y: number } | null>(null);

  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        left: `${(i * 41.3 + 5) % 94}%`,
        top: `${35 + ((i * 29.7) % 60)}%`,
        delay: `${(i * 0.6) % 6}s`,
        duration: `${7 + (i % 5) * 1.6}s`,
        size: 2 + (i % 3),
      })),
    []
  );

  // Split narrative into words so characters glow smoothly while preserving clean line wrapping
  const words = useMemo(() => PROFILE.aboutNarrative.split(' '), []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: e.clientX,
      y: e.clientY,
      localX: e.clientX - rect.left,
      localY: e.clientY - rect.top,
    });

    if (textContainerRef.current) {
      const tRect = textContainerRef.current.getBoundingClientRect();
      setTextCursor({
        x: e.clientX - tRect.left,
        y: e.clientY - tRect.top,
      });
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setTorchActive(false);
        setTextCursor(null);
      }}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden border-t border-white/5 bg-[#080808] px-6 py-28 md:px-16 text-[#F2EEE6]"
    >
      {/* Floating warm gold dust particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {particles.map((p, idx) => (
          <span
            key={idx}
            className="animate-float-particle absolute rounded-full bg-[#C5A880]/25"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Interactive 500px orange/gold cursor spotlight */}
      {torchActive && (
        <div
          className="pointer-events-none absolute z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
          style={{
            left: `${cursor.localX}px`,
            top: `${cursor.localY}px`,
            background:
              'radial-gradient(circle, rgba(249,115,22,0.16) 0%, rgba(197,168,128,0.08) 38%, transparent 70%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Radial vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 50%, transparent 0%, rgba(8,8,8,0.75) 72%, rgba(8,8,8,0.96) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Torch / Ember Emblem inside minimalist laurel wreath */}
        <button
          type="button"
          onMouseEnter={() => setTorchActive(true)}
          onClick={() => {
            setTorchActive(true);
            setFullReveal((prev) => !prev);
          }}
          aria-label="Release the ember torch to illuminate About Me"
          className="group relative flex h-24 w-24 items-center justify-center rounded-full focus:outline-none cursor-pointer"
        >
          {/* Laurel arcs SVG */}
          <svg
            viewBox="0 0 100 100"
            className="h-24 w-24 text-[#C5A880]/45 transition-all duration-500 group-hover:text-[#C5A880]/85 group-hover:scale-105"
            fill="none"
          >
            <path
              d="M28 80 C12 64, 12 36, 28 20"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M72 80 C88 64, 88 36, 72 20"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 5" />
          </svg>

          {/* Animated glowing flame center */}
          <span
            className={`absolute flex flex-col items-center transition-all duration-500 ${
              torchActive && !fullReveal
                ? 'scale-125 text-amber-400 drop-shadow-[0_0_24px_rgba(249,115,22,0.85)]'
                : 'text-[#C5A880] group-hover:text-orange-400 group-hover:drop-shadow-[0_0_18px_rgba(249,115,22,0.7)]'
            }`}
          >
            <Flame size={28} strokeWidth={1.6} className="animate-flame fill-orange-500/25" />
            <span className="mt-0.5 h-4 w-[2px] rounded-full bg-gradient-to-b from-[#C5A880] to-transparent" />
          </span>
        </button>

        {/* Hint caption */}
        <p className="mt-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#C5A880]/65">
          {torchActive || fullReveal
            ? 'Move cursor across the narrative · Tap emblem to toggle full light'
            : 'Hover or tap the ember to release the fire'}
        </p>

        <h2 className="mt-8 font-instrument-serif italic text-3xl sm:text-4xl text-[#C5A880]/90">
          About Me
        </h2>

        {/* Spotlight-illuminated Instrument Serif narrative */}
        <div className="relative mt-6 max-w-4xl">
          {/* Base dimmed layer */}
          <p
            ref={textContainerRef}
            className={`font-instrument-serif text-[22px] sm:text-[32px] lg:text-[42px] leading-[1.34] tracking-[-0.01em] transition-colors duration-700 select-none ${
              fullReveal ? 'text-[#F2EEE6]' : 'text-[#F2EEE6]/22'
            }`}
          >
            {words.map((word, idx) => (
              <span key={idx}>{word} </span>
            ))}
          </p>

          {/* Bright mask-illuminated overlay revealed by cursor torch */}
          {!fullReveal && (
            <p
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 font-instrument-serif text-[22px] sm:text-[32px] lg:text-[42px] leading-[1.34] tracking-[-0.01em] text-[#F2EEE6] transition-opacity duration-300"
              style={{
                opacity: textCursor && torchActive ? 1 : 0,
                maskImage: textCursor
                  ? `radial-gradient(210px circle at ${textCursor.x}px ${textCursor.y}px, black 0%, rgba(0,0,0,0.85) 45%, transparent 100%)`
                  : undefined,
                WebkitMaskImage: textCursor
                  ? `radial-gradient(210px circle at ${textCursor.x}px ${textCursor.y}px, black 0%, rgba(0,0,0,0.85) 45%, transparent 100%)`
                  : undefined,
              }}
            >
              {words.map((word, idx) => (
                <span key={idx}>{word} </span>
              ))}
            </p>
          )}
        </div>

        {/* Accessible one-tap toggle pill */}
        <button
          type="button"
          onClick={() => {
            setTorchActive(true);
            setFullReveal((prev) => !prev);
          }}
          className="mt-10 rounded-full border border-[#C5A880]/25 bg-[#C5A880]/[0.06] px-5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C5A880] transition-all hover:border-[#C5A880]/55 hover:bg-[#C5A880]/[0.14] cursor-pointer"
        >
          {fullReveal ? 'Dim Spotlight' : 'Illuminate Full Story'}
        </button>

        {/* Quiet metadata strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
          <span>MCA · MIT-WPU, Pune</span>
          <span className="hidden sm:inline text-zinc-700">•</span>
          <span>{PROFILE.location}</span>
          <span className="hidden sm:inline text-zinc-700">•</span>
          <span>Class Representative (CR)</span>
        </div>
      </div>
    </section>
  );
}
