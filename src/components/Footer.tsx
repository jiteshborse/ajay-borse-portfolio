import { useState } from 'react';
import { ArrowRight, ArrowUp, Check, Copy, Mail, Phone, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

function AnimatedFooterLink({
  label,
  href,
  external = false,
  onClick,
  showArrow = false,
}: {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  showArrow?: boolean;
}) {
  const content = (
    <span className="relative inline-block overflow-hidden h-[1.35em] leading-[1.35em] align-middle">
      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full text-zinc-400">
        {label}
      </span>
      <span className="block absolute inset-x-0 top-full transition-transform duration-300 ease-out group-hover:-translate-y-full text-indigo-400">
        {label}
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="group inline-flex items-center gap-1.5 text-sm cursor-pointer"
      >
        {content}
        {showArrow && (
          <ArrowUp size={13} className="text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:text-indigo-400" />
        )}
      </button>
    );
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="group inline-block text-sm"
    >
      {content}
    </a>
  );
}

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenResume: () => void;
}

export function Footer({ onNavigate, onOpenResume }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#050505] px-3 sm:px-6 pt-12 pb-6"
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] sm:rounded-[2.5rem] border border-white/10 bg-[#080808] pt-20 sm:pt-24 shadow-[0_20px_60px_-15px_rgba(255,255,255,0.05)]">
        {/* Top subtle white glow */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-[520px] rounded-full bg-indigo-500/10 blur-[100px]"
          aria-hidden="true"
        />

        {/* Top CTA Block */}
        <div className="relative z-10 px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-indigo-400">
            From Concept to Creation
          </p>
          <h2 className="mt-4 font-instrument-serif text-5xl sm:text-7xl md:text-8xl tracking-tight text-white">
            Let&apos;s make it <span className="italic text-zinc-300">happen!</span>
          </h2>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group inline-flex items-center gap-3 rounded-full bg-white pl-6 pr-2 py-2 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
            >
              <span>Get In Touch</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowRight size={15} />
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.09] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-400" />
                  <span className="text-emerald-300">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={14} className="text-zinc-400" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Full-Width Scrolling Marquee Banner */}
        <div className="relative mt-16 sm:mt-20 border-y border-white/[0.07] bg-white/[0.015] py-4 overflow-hidden">
          <div className="animate-marquee whitespace-nowrap font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-zinc-400">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="mx-6 inline-flex items-center gap-6">
                <span>Open to Work</span>
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                <span>Available for Hire</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
            ))}
          </div>
        </div>

        {/* Brand & 3 Link Columns */}
        <div className="relative z-10 grid grid-cols-1 gap-12 px-6 sm:px-10 md:px-14 pt-16 pb-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hero');
              }}
              className="font-instrument-serif text-3xl text-white tracking-tight w-fit"
            >
              Ajay Borse<span className="text-indigo-400">.</span>
            </a>
            <p className="max-w-sm text-sm font-light leading-relaxed text-zinc-400">
              {PROFILE.aboutShort}
            </p>
            <div className="mt-1 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {PROFILE.availability}
            </div>
            <div className="mt-2 flex flex-col gap-1.5 font-mono text-[11px] text-zinc-500">
              <span className="inline-flex items-center gap-2">
                <MapPin size={12} className="text-zinc-500" /> {PROFILE.location}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-zinc-200"
              >
                <Mail size={12} className="text-zinc-500" /> {PROFILE.email}
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-zinc-200"
              >
                <Phone size={12} className="text-zinc-500" /> {PROFILE.phone}
              </a>
            </div>
          </div>

          {/* General */}
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              General
            </p>
            <ul className="flex flex-col gap-3">
              <li>
                <AnimatedFooterLink label="Email" href={`mailto:${PROFILE.email}`} />
              </li>
              <li>
                <AnimatedFooterLink label="LinkedIn" href={PROFILE.socials.linkedin} external />
              </li>
              <li>
                <AnimatedFooterLink label="GitHub" href={PROFILE.socials.github} external />
              </li>
              <li>
                <AnimatedFooterLink label="Substack" href={PROFILE.socials.substack} external />
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Explore
            </p>
            <ul className="flex flex-col gap-3">
              <li>
                <AnimatedFooterLink label="Experience" href="#experience" />
              </li>
              <li>
                <AnimatedFooterLink label="Case Studies" href="#projects" />
              </li>
              <li>
                <AnimatedFooterLink label="Tech Stack" href="#tech" />
              </li>
              <li>
                <AnimatedFooterLink label="About Me" href="#about" />
              </li>
            </ul>
          </div>

          {/* More */}
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              More
            </p>
            <ul className="flex flex-col gap-3">
              <li>
                <AnimatedFooterLink label="Resume PDF" onClick={onOpenResume} />
              </li>
              <li>
                <AnimatedFooterLink
                  label="StockMind AI"
                  href="https://stock-predictor-o486.vercel.app/login"
                  external
                />
              </li>
              <li>
                <AnimatedFooterLink
                  label="Dairy ERP Live"
                  href="https://dairy-erp-alpha.vercel.app/"
                  external
                />
              </li>
              <li>
                <AnimatedFooterLink label="Back to Top" onClick={() => onNavigate('hero')} showArrow />
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Giant Faint Watermark */}
        <div className="relative z-10 border-t border-white/[0.06] px-6 sm:px-10 md:px-14 pt-6 pb-28 sm:pb-32 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 text-center">
          <span>© 2026 {PROFILE.name.toUpperCase()}. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED TO INSPIRE • ENGINEERED TO SHIP</span>
        </div>

        {/* Faint Watermark */}
        <div
          className="pointer-events-none select-none overflow-hidden text-center -mt-20 sm:-mt-28 pb-1"
          aria-hidden="true"
        >
          <span className="block font-outfit font-bold text-[15vw] sm:text-[13vw] leading-[0.8] tracking-tighter text-white/[0.025] whitespace-nowrap">
            AJAY BORSE
          </span>
        </div>
      </div>
    </footer>
  );
}
