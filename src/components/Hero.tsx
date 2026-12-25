import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Mail, Linkedin, Github, BookOpen, X, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SparkleIcon } from './SparkleIcon';

interface HeroProps {
  onExploreWork: () => void;
  onOpenResume: () => void;
}

export function Hero({ onExploreWork, onOpenResume }: HeroProps) {
  const [connectOpen, setConnectOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Atmospheric twilight botanical bokeh backdrop (mirrors the reference's soft dark floral ambient video)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    interface Orb {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      color: string;
      alpha: number;
      phase: number;
    }

    const palette = [
      '139, 92, 246', // muted violet
      '99, 102, 241', // deep indigo
      '217, 119, 6',  // warm amber
      '16, 185, 129', // deep emerald
      '219, 39, 119', // dusk rose
      '56, 189, 248', // soft cyan
    ];

    let orbs: Orb[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 22 : 42;
      orbs = Array.from({ length: count }, (_, i) => {
        // Concentrate softly near lower & outer edges like twilight wildflowers
        const isLower = i % 3 !== 0;
        return {
          x: Math.random() * width,
          y: isLower ? height * (0.42 + Math.random() * 0.58) : Math.random() * height * 0.7,
          r: 18 + Math.random() * (width < 768 ? 52 : 95),
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.12,
          color: palette[i % palette.length],
          alpha: 0.04 + Math.random() * 0.075,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const render = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'screen';

      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        if (orb.x < -orb.r) orb.x = width + orb.r;
        if (orb.x > width + orb.r) orb.x = -orb.r;
        if (orb.y < -orb.r) orb.y = height + orb.r;
        if (orb.y > height + orb.r) orb.y = -orb.r;

        const pulse = 0.8 + 0.25 * Math.sin(t * 0.00055 + orb.phase);
        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        grad.addColorStop(0, `rgba(${orb.color}, ${orb.alpha * pulse})`);
        grad.addColorStop(0.55, `rgba(${orb.color}, ${orb.alpha * pulse * 0.35})`);
        grad.addColorStop(1, 'rgba(5, 5, 5, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle floating firefly pollen motes
      for (let i = 0; i < 16; i++) {
        const px = ((i * 197.3 + t * 0.008) % (width + 40)) - 20;
        const py = height * 0.45 + Math.sin(t * 0.0007 + i * 1.9) * (height * 0.35);
        const a = 0.08 + 0.14 * Math.abs(Math.sin(t * 0.001 + i));
        ctx.fillStyle = `rgba(255, 240, 210, ${a})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.3 + (i % 2) * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    resize();
    animId = requestAnimationFrame(render);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 py-24 text-center"
    >
      {/* Dynamic Bokeh Ambient Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-95 animate-ambient-drift"
        aria-hidden="true"
      />

      {/* Deep radial vignette for high editorial contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 45%, transparent 0%, rgba(5,5,5,0.58) 58%, #050505 100%)',
        }}
        aria-hidden="true"
      />

      {/* Bottom seamless fade into #080808 */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080808] to-transparent"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-7 sm:gap-8 mt-4">
        {/* Announcement Pill with floating sparkles */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <SparkleIcon
            size={15}
            color="#facc15"
            className="pointer-events-none absolute -top-5 left-5 animate-sparkle-float"
          />
          <SparkleIcon
            size={11}
            color="#a78bfa"
            className="pointer-events-none absolute -right-4 -top-2 animate-sparkle-float"
          />
          <SparkleIcon
            size={10}
            color="#34d399"
            className="pointer-events-none absolute -bottom-2 -left-4 animate-sparkle-float"
          />

          <a
            href="https://stock-predictor-o486.vercel.app/login"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/[0.08]"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-widest text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
            <span className="text-xs sm:text-sm font-light text-zinc-200">
              Introducing StockMind AI
            </span>
            <span className="relative flex h-4 w-4 overflow-hidden text-zinc-400 transition-colors group-hover:text-white">
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-[150%]"
              />
              <ArrowRight
                size={14}
                className="absolute inset-0 -translate-x-[150%] transition-transform duration-300 group-hover:translate-x-0"
              />
            </span>
          </a>
        </motion.div>

        {/* Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-[44px] sm:text-6xl md:text-[82px] lg:text-[106px] leading-[0.95] tracking-tighter"
        >
          <span className="block font-outfit font-medium text-white">
            Built with{' '}
            <span className="bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
              obsession.
            </span>
          </span>
          <span className="mt-1 block font-instrument-serif italic font-light tracking-normal text-zinc-200">
            Shipped with precision.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-base sm:text-lg md:text-xl font-light leading-relaxed text-zinc-300"
        >
          Hello, I&apos;m <span className="font-normal text-white">{PROFILE.firstName}</span>{' '}
          <span className="animate-wave" role="img" aria-label="waving hand">
            👋
          </span>{' '}
          a Full-Stack Developer.
          <br className="hidden sm:block" /> Crafting scalable backends with Java, Node &amp; Python
          — exploring AI/ML &amp; Generative AI.
        </motion.p>

        {/* Morphing Primary CTA ("Let's Connect" -> circular action bar in-place) + Resume button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-[70px] flex-wrap items-center justify-center gap-3 mt-2"
        >
          <AnimatePresence mode="wait" initial={false}>
            {!connectOpen ? (
              <motion.button
                key="connect-pill"
                type="button"
                onClick={() => setConnectOpen(true)}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="group inline-flex items-center gap-3 rounded-[32px] border border-white/20 bg-white/[0.08] px-7 py-3.5 text-sm sm:text-base font-medium text-white backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-white/35 hover:bg-white/[0.14] hover:scale-[1.03] cursor-pointer"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.button>
            ) : (
              <motion.div
                key="connect-bar"
                initial={{ opacity: 0, scale: 0.88, width: 160 }}
                animate={{ opacity: 1, scale: 1, width: 'auto' }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-2 rounded-[32px] border border-white/20 bg-white/[0.10] p-1.5 backdrop-blur-xl shadow-2xl"
              >
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Ajay Borse"
                  title={PROFILE.email}
                  className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:scale-110 hover:bg-white hover:text-black"
                >
                  <Mail size={18} strokeWidth={1.7} />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:scale-110 hover:bg-white hover:text-black"
                >
                  <Linkedin size={18} strokeWidth={1.7} />
                </a>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:scale-110 hover:bg-white hover:text-black"
                >
                  <Github size={18} strokeWidth={1.7} />
                </a>
                <a
                  href={PROFILE.socials.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Substack"
                  title="Substack"
                  className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:scale-110 hover:bg-white hover:text-black"
                >
                  <BookOpen size={18} strokeWidth={1.7} />
                </a>

                <span className="mx-0.5 h-6 w-px bg-white/15" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => setConnectOpen(false)}
                  aria-label="Close connect links"
                  className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-zinc-300 transition-all duration-200 hover:scale-105 hover:bg-white/20 hover:text-white cursor-pointer"
                >
                  <X size={17} strokeWidth={1.8} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={onOpenResume}
            className="group inline-flex items-center gap-2 rounded-[32px] border border-white/12 bg-white/[0.03] px-5 py-3.5 text-sm sm:text-base font-light text-zinc-200 backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:bg-white/[0.09] hover:text-white hover:scale-[1.02] cursor-pointer"
          >
            <FileText size={16} className="text-zinc-400 transition-colors group-hover:text-white" />
            <span>Resume</span>
          </button>
        </motion.div>

        {/* Subtle scroll cue */}
        <motion.button
          type="button"
          onClick={onExploreWork}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.92 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-4 hidden sm:inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-400 transition-colors hover:text-white cursor-pointer"
        >
          <span>Scroll to explore</span>
          <span className="inline-block h-3.5 w-[1px] bg-gradient-to-b from-zinc-300 to-transparent" />
        </motion.button>
      </div>
    </section>
  );
}
