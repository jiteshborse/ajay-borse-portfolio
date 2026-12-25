import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Linkedin,
  Github,
  BookOpen,
  X,
  FileText,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SparkleIcon } from './SparkleIcon';

interface HeroProps {
  onExploreWork: () => void;
  onOpenResume: () => void;
}

export function Hero({ onExploreWork, onOpenResume }: HeroProps) {
  const [connectOpen, setConnectOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  // Smooth spring-driven 3D mouse-tilt parallax for the portrait stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22, mass: 0.5 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%']);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%']);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(240px circle at ${x} ${y}, rgba(255,255,255,0.14), transparent 65%)`
  );

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = portraitWrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Atmospheric twilight botanical bokeh backdrop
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
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-5 sm:px-8 pt-14 pb-28 lg:py-20"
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

      {/* Foreground Split Editorial Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.85fr] lg:gap-12">
        {/* LEFT: Editorial Typography & CTAs */}
        <div className="order-2 lg:order-1 flex flex-col items-center text-center lg:items-start lg:text-left gap-6 sm:gap-7">
          {/* Announcement Pill with floating sparkles */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <SparkleIcon
              size={14}
              color="#facc15"
              className="pointer-events-none absolute -top-4 left-4 animate-sparkle-float"
            />
            <SparkleIcon
              size={11}
              color="#a78bfa"
              className="pointer-events-none absolute -right-4 -top-2 animate-sparkle-float"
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
            className="text-[40px] sm:text-6xl md:text-[70px] xl:text-[84px] leading-[0.96] tracking-tighter"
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
            transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-base sm:text-lg font-light leading-relaxed text-zinc-300"
          >
            Hello, I&apos;m <span className="font-normal text-white">{PROFILE.firstName}</span>{' '}
            <span className="animate-wave" role="img" aria-label="waving hand">
              👋
            </span>{' '}
            a Full-Stack Developer crafting scalable backends with Java, Spring Boot, Node.js &amp;
            Python — exploring AI/ML &amp; Generative AI.
          </motion.p>

          {/* Morphing Primary CTA ("Let's Connect") + Resume button */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[64px] flex-wrap items-center justify-center lg:justify-start gap-3 pt-1"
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
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:scale-110 hover:bg-white hover:text-black"
                  >
                    <Mail size={18} strokeWidth={1.7} />
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:scale-110 hover:bg-white hover:text-black"
                  >
                    <Linkedin size={18} strokeWidth={1.7} />
                  </a>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    title="GitHub"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:scale-110 hover:bg-white hover:text-black"
                  >
                    <Github size={18} strokeWidth={1.7} />
                  </a>
                  <a
                    href={PROFILE.socials.substack}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Substack"
                    title="Substack"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:scale-110 hover:bg-white hover:text-black"
                  >
                    <BookOpen size={18} strokeWidth={1.7} />
                  </a>

                  <span className="mx-0.5 h-6 w-px bg-white/15" aria-hidden="true" />

                  <button
                    type="button"
                    onClick={() => setConnectOpen(false)}
                    aria-label="Close connect links"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-zinc-300 transition-all duration-200 hover:scale-105 hover:bg-white/20 hover:text-white cursor-pointer"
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
              <FileText
                size={16}
                className="text-zinc-400 transition-colors group-hover:text-white"
              />
              <span>Resume</span>
            </button>
          </motion.div>
        </div>

        {/* RIGHT: Animated 3D Editorial Portrait Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 28, filter: 'blur(12px)' }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.95, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 flex items-center justify-center"
        >
          <div
            ref={portraitWrapRef}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            style={{ perspective: '1200px' }}
            className="relative w-full max-w-[240px] sm:max-w-[290px] lg:max-w-[355px] animate-portrait-float"
          >
            {/* Atmospheric pulsing aurora glow matching portrait's navy/indigo studio circle */}
            <div
              className="pointer-events-none absolute -inset-8 sm:-inset-12 rounded-full opacity-75 blur-3xl animate-pulse"
              style={{
                background:
                  'radial-gradient(circle at 50% 42%, rgba(79,70,229,0.52) 0%, rgba(34,211,238,0.18) 42%, transparent 72%)',
                animationDuration: '5.5s',
              }}
              aria-hidden="true"
            />

            {/* Outer slowly rotating orbital ring with beacon dots */}
            <div
              className="pointer-events-none absolute -inset-5 sm:-inset-7 rounded-full animate-slow-spin"
              aria-hidden="true"
            >
              <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
                <circle
                  cx="100"
                  cy="100"
                  r="95"
                  stroke="url(#orbitGrad)"
                  strokeWidth="0.7"
                  strokeDasharray="3 7"
                />
                <defs>
                  <linearGradient id="orbitGrad" x1="0" y1="0" x2="200" y2="200">
                    <stop offset="0%" stopColor="#818cf8" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity="0.55" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute left-1/2 -top-1 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.95)]" />
              <span className="absolute bottom-4 right-5 h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.95)]" />
            </div>

            {/* Subtle counter-rotating sparkle accents */}
            <SparkleIcon
              size={16}
              color="#67e8f9"
              className="pointer-events-none absolute -left-4 top-10 z-20 animate-sparkle-float"
            />
            <SparkleIcon
              size={12}
              color="#a78bfa"
              className="pointer-events-none absolute -right-3 bottom-16 z-20 animate-sparkle-float"
            />

            {/* 3D Tilt Interactive Portrait Card */}
            <motion.div
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="portrait-rim relative shadow-[0_32px_85px_rgba(0,0,0,0.8),0_0_60px_rgba(79,70,229,0.22)]"
            >
              <div className="relative aspect-[4/4.65] w-full overflow-hidden rounded-[28px] bg-[#0a0d1c]">
                <img
                  src="/images/ajay-portrait.jpg"
                  alt="Ajay Borse — Full-Stack Developer"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.035]"
                  loading="eager"
                />

                {/* Seamless bottom dark gradient vignette */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505]/90 via-[#050505]/35 to-transparent"
                  aria-hidden="true"
                />

                {/* Soft dynamic glass sheen following pointer */}
                <motion.div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: glareBackground,
                    opacity: 0.45,
                  }}
                  aria-hidden="true"
                />
              </div>
            </motion.div>

            {/* Floating Counter-Bob Glass Badge: Availability */}
            <div
              className="animate-badge-float-a absolute -bottom-3 -left-2 sm:-left-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0d0d14]/88 px-3.5 py-1.5 backdrop-blur-xl shadow-[0_12px_30px_rgba(0,0,0,0.65)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-100">
                Available for Work
              </span>
            </div>

            {/* Floating Counter-Bob Glass Badge: Stack / AI focus */}
            <div
              className="animate-badge-float-b hidden sm:inline-flex absolute -top-2 -right-5 z-20 items-center gap-1.5 rounded-full border border-indigo-400/25 bg-[#0d0d18]/88 px-3 py-1.5 backdrop-blur-xl shadow-[0_12px_30px_rgba(0,0,0,0.65)]"
            >
              <Sparkles size={12} className="text-indigo-300" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-indigo-100">
                Full-Stack · AI/ML
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Centered subtle scroll cue along lower Hero edge */}
      <motion.button
        type="button"
        onClick={onExploreWork}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.92 }}
        transition={{ duration: 0.8, delay: 0.65 }}
        className="relative z-10 mt-12 hidden sm:inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-400 transition-colors hover:text-white cursor-pointer"
      >
        <span>Scroll to explore</span>
        <span className="inline-block h-3.5 w-[1px] bg-gradient-to-b from-zinc-300 to-transparent" />
      </motion.button>
    </section>
  );
}
