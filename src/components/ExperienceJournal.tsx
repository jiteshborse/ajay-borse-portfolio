import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Paperclip } from 'lucide-react';
import { JOURNAL_PAGES, type JournalEntry } from '../data/portfolio';

function JournalPageFace({
  entry,
  side = 'single',
}: {
  entry: JournalEntry;
  side?: 'left' | 'right' | 'single';
}) {
  return (
    <div
      className={`ruled-paper relative flex min-h-full h-full w-full flex-col justify-between overflow-x-hidden px-6 py-6 sm:px-8 sm:py-7 ${
        side === 'left'
          ? 'rounded-l-lg pr-8'
          : side === 'right'
            ? 'rounded-r-lg pl-9'
            : 'rounded-lg pl-9 pb-7'
      }`}
    >
      {/* Margin red vertical rule */}
      <div
        className="pointer-events-none absolute inset-y-0 left-5 sm:left-6 w-[1.5px] bg-rose-400/30"
        aria-hidden="true"
      />

      {/* Inner gutter shadow for open book spread */}
      {side === 'left' && (
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/[0.11] to-transparent"
          aria-hidden="true"
        />
      )}
      {side === 'right' && (
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/[0.11] to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Top metadata header */}
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-slate-400/30 pb-2.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">
            {entry.dateLabel}
          </span>
          <span className="rounded border border-slate-500/25 bg-slate-900/[0.06] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-slate-700">
            {entry.tag}
          </span>
        </div>

        <div className="mt-4">
          <h3 className="font-instrument-serif text-[28px] sm:text-[32px] leading-[1.08] text-[#172030]">
            {entry.title}
          </h3>
          <p className="mt-1 font-outfit text-sm font-medium text-indigo-900/80">
            {entry.subtitle}
          </p>

          {entry.highlight && (
            <div className="mt-3 inline-block bg-amber-200/65 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-900 -rotate-[0.5deg]">
              {entry.highlight}
            </div>
          )}
        </div>

        {/* Bullet notes */}
        <ul className="mt-4 space-y-2.5 text-[13px] sm:text-[13.5px] leading-[1.52] text-[#243044]">
          {entry.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1e3a5f]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Tech index card pinned with paperclip (PG. 06) */}
        {entry.techChipList && (
          <div className="relative mt-4 rounded-md border border-slate-400/40 bg-[#fffdf8] p-3.5 shadow-[0_6px_16px_rgba(15,23,42,0.09)] -rotate-[0.6deg]">
            <span
              className="absolute -top-3 right-4 text-slate-500 rotate-12"
              aria-hidden="true"
            >
              <Paperclip size={18} strokeWidth={2} />
            </span>
            <p className="mb-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Verified Toolbox
            </p>
            <div className="flex flex-wrap gap-1.5">
              {entry.techChipList.map((chip) => (
                <span
                  key={chip}
                  className="rounded border border-slate-300 bg-amber-50/70 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-800"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Sticky Note Callout with Masking Tape */}
        {entry.stickyNote && (
          <div
            className={`relative mt-4 ml-auto max-w-[200px] rounded-sm border border-amber-300/60 bg-[#fffdf8] p-3 shadow-[0_8px_18px_rgba(15,23,42,0.12)] ${entry.stickyNote.rotation}`}
          >
            <span
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-12 rounded-[1px] bg-[#e6dec8]/90 shadow-xs -rotate-1"
              aria-hidden="true"
            />
            <p className="font-mono text-xl font-bold leading-none text-[#991b1b]">
              {entry.stickyNote.metric}
            </p>
            <p className="mt-1 font-outfit text-[11px] leading-snug text-slate-700">
              {entry.stickyNote.label}
            </p>
          </div>
        )}
      </div>

      {/* Handwritten Annotation & Page Number */}
      <div className="mt-3 pt-2">
        <p className="font-handwriting text-[20px] sm:text-[22px] leading-tight text-[#1e3a5f]">
          “{entry.handwriting}”
        </p>
        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-400/25 pt-2 font-mono text-[9.5px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.14em] text-slate-500">
          <span className="uppercase">{entry.footerNote}</span>
          <span className="font-semibold text-slate-700 shrink-0">PG. {entry.pageNum}</span>
        </div>
      </div>

      {/* Subtle curled corner hint on right page */}
      {side === 'right' && (
        <div
          className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 bg-gradient-to-tl from-slate-900/15 via-white/80 to-transparent"
          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}

export function ExperienceJournal() {
  const [desktopSpread, setDesktopSpread] = useState(0); // 0, 1, 2 (total 3 spreads)
  const [mobilePage, setMobilePage] = useState(0); // 0..5 (total 6 pages)
  const [direction, setDirection] = useState(1);

  const totalSpreads = Math.ceil(JOURNAL_PAGES.length / 2);

  const goDesktop = (next: number) => {
    const clamped = Math.max(0, Math.min(totalSpreads - 1, next));
    if (clamped === desktopSpread) return;
    setDirection(clamped > desktopSpread ? 1 : -1);
    setDesktopSpread(clamped);
  };

  const goMobile = (next: number) => {
    const clamped = Math.max(0, Math.min(JOURNAL_PAGES.length - 1, next));
    if (clamped === mobilePage) return;
    setDirection(clamped > mobilePage ? 1 : -1);
    setMobilePage(clamped);
  };

  const leftEntry = JOURNAL_PAGES[desktopSpread * 2];
  const rightEntry = JOURNAL_PAGES[desktopSpread * 2 + 1];

  return (
    <section
      id="experience"
      className="relative bg-[#080808] py-24 md:py-32 px-4 sm:px-6 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-indigo-400">
            Field Journal · Aug 2026 – Dec 2026 &amp; Beyond
          </p>
          <h2 className="mt-3 font-instrument-serif text-5xl sm:text-6xl md:text-7xl tracking-tight text-white">
            Work <span className="italic text-zinc-300">Experience</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base font-light text-zinc-400">
            Flip through engineering logs from my internship at Kantex Technologies, campus
            leadership at MIT-WPU, and academic milestones.
          </p>
        </motion.div>

        {/* Leather Binder Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-5xl rounded-[22px] border border-[#342a24] bg-[#1c1714] p-3 sm:p-4 md:p-5 shadow-[0_35px_90px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,235,205,0.08)]"
        >
          {/* Decorative bronze side clasps (sm+) */}
          <span
            className="hidden sm:block absolute -left-1.5 top-20 h-9 w-2.5 rounded-l-md bg-gradient-to-b from-[#8b6f47] via-[#5c482e] to-[#3b2e1e] shadow-md"
            aria-hidden="true"
          />
          <span
            className="hidden sm:block absolute -left-1.5 bottom-20 h-9 w-2.5 rounded-l-md bg-gradient-to-b from-[#8b6f47] via-[#5c482e] to-[#3b2e1e] shadow-md"
            aria-hidden="true"
          />
          <span
            className="hidden sm:block absolute -right-1.5 top-20 h-9 w-2.5 rounded-r-md bg-gradient-to-b from-[#8b6f47] via-[#5c482e] to-[#3b2e1e] shadow-md"
            aria-hidden="true"
          />
          <span
            className="hidden sm:block absolute -right-1.5 bottom-20 h-9 w-2.5 rounded-r-md bg-gradient-to-b from-[#8b6f47] via-[#5c482e] to-[#3b2e1e] shadow-md"
            aria-hidden="true"
          />

          {/* Inner dashed amber leather stitching */}
          <div className="rounded-[18px] border border-dashed border-amber-200/[0.12] p-1.5 sm:p-2">
            {/* Paper Stack Rim */}
            <div className="relative rounded-xl bg-[#e7e1d4] p-[3px] sm:p-[5px] shadow-[inset_0_2px_6px_rgba(0,0,0,0.18)]">
              {/* DESKTOP / LG+ TWO-PAGE SPREAD */}
              <div
                className="relative hidden lg:block h-[560px] overflow-hidden rounded-lg"
                style={{ perspective: '2200px' }}
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={desktopSpread}
                    custom={direction}
                    initial={{
                      opacity: 0.4,
                      rotateY: direction > 0 ? -10 : 10,
                      x: direction > 0 ? 18 : -18,
                    }}
                    animate={{ opacity: 1, rotateY: 0, x: 0 }}
                    exit={{
                      opacity: 0.4,
                      rotateY: direction > 0 ? 10 : -10,
                      x: direction > 0 ? -18 : 18,
                    }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className="grid h-full w-full grid-cols-2 divide-x divide-slate-400/30"
                  >
                    <JournalPageFace entry={leftEntry} side="left" />
                    <JournalPageFace entry={rightEntry} side="right" />
                  </motion.div>
                </AnimatePresence>

                {/* Center metallic binding rings */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 flex flex-col justify-evenly py-12"
                  aria-hidden="true"
                >
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-3.5 w-11 rounded-full border border-zinc-500/70 bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-800 shadow-[0_3px_6px_rgba(0,0,0,0.35)]"
                    />
                  ))}
                </div>
              </div>

              {/* MOBILE / TABLET (< lg) SINGLE PAGE VIEW */}
              <div
                className="relative block lg:hidden min-h-[620px] sm:min-h-[560px] overflow-x-clip rounded-lg"
                style={{ perspective: '1800px' }}
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={mobilePage}
                    custom={direction}
                    initial={{ opacity: 0.35, x: direction > 0 ? 28 : -28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0.35, x: direction > 0 ? -28 : 28 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    <JournalPageFace entry={JOURNAL_PAGES[mobilePage]} side="single" />
                  </motion.div>
                </AnimatePresence>

                {/* Left-edge metallic rings */}
                <div
                  className="pointer-events-none absolute inset-y-0 -left-2 flex flex-col justify-evenly py-14"
                  aria-hidden="true"
                >
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-3 w-6 rounded-full border border-zinc-500/70 bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-800 shadow-md"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Binder Pagination Bar */}
            <div className="mt-4 flex items-center justify-between px-2">
              {/* Desktop Controls */}
              <div className="hidden lg:flex w-full items-center justify-between">
                <button
                  type="button"
                  onClick={() => goDesktop(desktopSpread - 1)}
                  disabled={desktopSpread === 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-100/15 bg-white/[0.04] px-4 py-2 font-mono text-xs uppercase tracking-widest text-amber-100/85 transition-all hover:bg-white/[0.10] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft size={14} />
                  <span>Prev Spread</span>
                </button>

                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    {Array.from({ length: totalSpreads }).map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => goDesktop(idx)}
                        aria-label={`Go to spread ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === desktopSpread
                            ? 'w-7 bg-amber-200/85'
                            : 'w-2 bg-amber-100/25 hover:bg-amber-100/45'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs tracking-widest text-amber-100/70">
                    0{desktopSpread + 1} / 0{totalSpreads}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => goDesktop(desktopSpread + 1)}
                  disabled={desktopSpread === totalSpreads - 1}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-100/15 bg-white/[0.04] px-4 py-2 font-mono text-xs uppercase tracking-widest text-amber-100/85 transition-all hover:bg-white/[0.10] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Next Spread</span>
                  <ChevronRight size={14} />
                </button>
              </div>

              {/* Mobile Controls */}
              <div className="flex lg:hidden w-full items-center justify-between">
                <button
                  type="button"
                  onClick={() => goMobile(mobilePage - 1)}
                  disabled={mobilePage === 0}
                  className="inline-flex items-center gap-1 rounded-full border border-amber-100/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-amber-100/85 transition-all hover:bg-white/[0.10] disabled:opacity-30 cursor-pointer"
                >
                  <ChevronLeft size={14} />
                  <span>Prev</span>
                </button>

                <span className="font-mono text-xs tracking-widest text-amber-100/75">
                  0{mobilePage + 1} / 0{JOURNAL_PAGES.length}
                </span>

                <button
                  type="button"
                  onClick={() => goMobile(mobilePage + 1)}
                  disabled={mobilePage === JOURNAL_PAGES.length - 1}
                  className="inline-flex items-center gap-1 rounded-full border border-amber-100/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-amber-100/85 transition-all hover:bg-white/[0.10] disabled:opacity-30 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
