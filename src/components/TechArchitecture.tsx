import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TECH_COLUMNS, TECH_CONNECTIONS, TECH_NODES, EXTRA_TOOLS } from '../data/portfolio';
import { SparkleIcon } from './SparkleIcon';

gsap.registerPlugin(ScrollTrigger);

interface NodePosition {
  x: number;
  y: number;
}

function getColumnPosition(colKey: string, row: number): NodePosition {
  const col = TECH_COLUMNS.find((c) => c.key === colKey);
  const x = col ? col.x : 50;
  const rowsY = [34, 48, 62, 76];
  return { x, y: rowsY[row] ?? 50 };
}

export function TechArchitecture() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stage1TitleRef = useRef<HTMLDivElement>(null);
  const stage2TitleRef = useRef<HTMLDivElement>(null);
  const colLabelsRef = useRef<HTMLDivElement>(null);
  const wiresRef = useRef<SVGSVGElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Twinkling stars generated deterministically
  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        left: `${(i * 37.9 + 11) % 98}%`,
        top: `${(i * 53.3 + 7) % 94}%`,
        delay: `${(i * 0.4) % 4}s`,
        duration: `${2.5 + (i % 4) * 0.8}s`,
        size: i % 5 === 0 ? 3 : 2,
      })),
    []
  );

  // Compute SVG bezier paths between column positions
  const wirePaths = useMemo(() => {
    const posMap = new Map<string, NodePosition>();
    TECH_NODES.forEach((n) => {
      posMap.set(n.id, getColumnPosition(n.column, n.row));
    });

    return TECH_CONNECTIONS.map(([fromId, toId]) => {
      const a = posMap.get(fromId);
      const b = posMap.get(toId);
      if (!a || !b) return null;
      const midX = (a.x + b.x) / 2;
      const d = `M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`;
      return { id: `${fromId}-${toId}`, d };
    }).filter((item): item is { id: string; d: string } => item !== null);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !stageRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const nodes = nodeRefs.current.filter(Boolean) as HTMLDivElement[];

      // Initial Stage 1 orbit placement
      nodes.forEach((el, i) => {
        const node = TECH_NODES[i];
        gsap.set(el, {
          left: `${node.orbitX}%`,
          top: `${node.orbitY}%`,
          xPercent: -50,
          yPercent: -50,
          scale: 0.92,
          opacity: 0.92,
        });
      });

      gsap.set(stage2TitleRef.current, { opacity: 0, y: 20 });
      gsap.set(colLabelsRef.current, { opacity: 0, y: 12 });
      gsap.set(wiresRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=2200',
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
        },
      });

      // Stage 1 -> Stage 2: Crossfade title & snap orbiting nodes into 5 architecture columns
      tl.to(
        stage1TitleRef.current,
        { opacity: 0, y: -24, scale: 0.96, duration: 0.3 },
        0.15
      );
      tl.to(
        stage2TitleRef.current,
        { opacity: 1, y: 0, duration: 0.35 },
        0.3
      );

      nodes.forEach((el, i) => {
        const node = TECH_NODES[i];
        const target = getColumnPosition(node.column, node.row);
        tl.to(
          el,
          {
            left: `${target.x}%`,
            top: `${target.y}%`,
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: 'power2.inOut',
          },
          0.18 + (i % 5) * 0.02
        );
      });

      tl.to(colLabelsRef.current, { opacity: 1, y: 0, duration: 0.25 }, 0.5);
      tl.to(wiresRef.current, { opacity: 1, duration: 0.3 }, 0.55);

      // Hold the connected architecture graph clearly so users can read it
      tl.to({}, { duration: 0.55 });

      // Stage 3: Smooth inward vortex exit transition
      tl.to(wiresRef.current, { opacity: 0, duration: 0.22 }, 1.5);
      tl.to(colLabelsRef.current, { opacity: 0, duration: 0.2 }, 1.5);
      tl.to(stage2TitleRef.current, { opacity: 0, y: -16, duration: 0.22 }, 1.52);

      nodes.forEach((el) => {
        tl.to(
          el,
          {
            left: '50%',
            top: '50%',
            scale: 0.25,
            opacity: 0,
            duration: 0.35,
            ease: 'power2.in',
          },
          1.54
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="tech"
      ref={sectionRef}
      className="relative bg-[#050505] text-[#e2e2e2] overflow-x-clip"
    >
      {/* DESKTOP / TABLET (md+) GSAP ScrollTrigger Architecture Canvas (always mounted, CSS toggled so GSAP pin-spacer never fights React on resize!) */}
      <div className="hidden md:block">
        <div
          ref={stageRef}
          className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#050505]"
        >
          {/* Ambient radial glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 52%, rgba(212,175,55,0.06) 0%, rgba(5,5,5,0) 58%)',
            }}
            aria-hidden="true"
          />

          {/* Twinkling stars */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {stars.map((s, idx) => (
              <span
                key={idx}
                className="animate-twinkle absolute rounded-full bg-white/70"
                style={{
                  left: s.left,
                  top: s.top,
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                  animationDelay: s.delay,
                  animationDuration: s.duration,
                }}
              />
            ))}
          </div>

          {/* Stage 1 Title */}
          <div
            ref={stage1TitleRef}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center text-center px-6"
          >
            <div className="mb-3 flex items-center gap-3">
              <SparkleIcon size={16} className="animate-fluid-color" />
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-400">
                The Tools Behind
              </span>
              <SparkleIcon size={16} className="animate-fluid-color" />
            </div>
            <h2 className="animate-fluid-text font-instrument-serif italic text-6xl lg:text-7xl">
              the Craft
            </h2>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
              Scroll to assemble the architecture ↓
            </p>
          </div>

          {/* Stage 2 Architecture Title */}
          <div
            ref={stage2TitleRef}
            className="pointer-events-none absolute top-[11%] inset-x-0 z-20 flex flex-col items-center text-center px-6"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
              Connected Full-Stack Ecosystem
            </p>
            <h2 className="mt-1 font-instrument-serif text-4xl lg:text-5xl text-white">
              the <span className="italic text-[#d4af37]">Tech Stack</span> i use
            </h2>
          </div>

          {/* 5 Column Headers */}
          <div
            ref={colLabelsRef}
            className="pointer-events-none absolute top-[23.5%] inset-x-0 z-20"
          >
            {TECH_COLUMNS.map((col) => (
              <div
                key={col.key}
                style={{ left: `${col.x}%` }}
                className="absolute -translate-x-1/2 whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400"
              >
                {col.label}
              </div>
            ))}
          </div>

          {/* SVG Bezier Wires Layer (26 dashed base + animated #d4af37 gold pulse) */}
          <svg
            ref={wiresRef}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full z-10"
            aria-hidden="true"
          >
            {wirePaths.map((w, idx) => (
              <g key={w.id}>
                <path
                  d={w.d}
                  fill="none"
                  stroke="#4a4a52"
                  strokeWidth="0.22"
                  strokeDasharray="1.1 1.2"
                  opacity="0.48"
                />
                <path
                  d={w.d}
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="0.32"
                  strokeLinecap="round"
                  className="wire-pulse"
                  style={{ animationDelay: `${(idx * 0.27) % 3.6}s` }}
                  opacity="0.92"
                />
              </g>
            ))}
          </svg>

          {/* 20 Tech Nodes */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {TECH_NODES.map((node, i) => (
              <div
                key={node.id}
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                className="pointer-events-auto absolute flex items-center gap-2 rounded-xl border border-white/[0.11] bg-[#0e0e12]/90 px-3 py-2 backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.65)] transition-colors hover:border-[#d4af37]/60"
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold text-[#050505]"
                  style={{ backgroundColor: node.color }}
                >
                  {node.shortIcon}
                </span>
                <span className="whitespace-nowrap text-xs font-medium text-zinc-100">
                  {node.label}
                </span>
              </div>
            ))}
          </div>

          {/* Subtle bottom extra tools strip (cleared above floating dock) */}
          <div className="pointer-events-none absolute bottom-26 inset-x-0 z-20 flex flex-wrap items-center justify-center gap-2 px-6">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500 mr-1">
              Daily Tools:
            </span>
            {EXTRA_TOOLS.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* MOBILE (< 768px) Clean 2-Column Static Grid (zero overlap & zero label truncation!) */}
      <div className="relative flex flex-col gap-8 px-4 py-20 md:hidden">
          <div className="mx-auto max-w-md text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-400">
              The Tools Behind the Craft
            </p>
            <h2 className="mt-2 font-instrument-serif text-4xl text-white">
              the <span className="italic text-[#d4af37]">Tech Stack</span> i use
            </h2>
            <p className="mt-2.5 text-sm font-light text-zinc-400">
              Every experience begins with carefully chosen technology.
            </p>
          </div>

          <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-2.5">
            {TECH_NODES.map((node) => (
              <div
                key={node.id}
                className="flex min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.09] bg-[#0e0e12]/90 px-3 py-2.5"
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] font-bold text-[#050505]"
                  style={{ backgroundColor: node.color }}
                >
                  {node.shortIcon}
                </span>
                <span className="text-[12.5px] font-medium leading-tight text-zinc-100">
                  {node.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mx-auto flex w-full max-w-md flex-col items-center gap-2.5 pt-2">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-zinc-500">
              Daily Tools
            </span>
            <div className="flex flex-wrap justify-center gap-2">
              {EXTRA_TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono text-[10.5px] text-zinc-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
    </section>
  );
}
