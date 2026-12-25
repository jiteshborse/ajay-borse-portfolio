import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectDashboardPreview } from './ProjectPreviews';
import { SparkleIcon } from './SparkleIcon';

function ProjectCardVisual({
  project,
  isActive,
  compact = false,
}: {
  project: ProjectItem;
  isActive: boolean;
  compact?: boolean;
}) {
  const href = project.liveUrl ?? project.githubUrl;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-active={isActive ? 'true' : 'false'}
      style={
        {
          '--accent-color': project.accent,
          '--border-radius': compact ? '24px' : '32px',
          '--border-width': compact ? '4px' : '6px',
        } as React.CSSProperties
      }
      className="project-conic-border group block w-full shadow-[0_24px_70px_rgba(0,0,0,0.65)] hover:-translate-y-1"
    >
      <div
        className={`relative flex aspect-[1.35/1] w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${project.gradientBg} p-5 sm:p-7`}
        style={{ borderRadius: compact ? '20px' : '26px' }}
      >
        {/* Soft accent ambient corner glow */}
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl opacity-35 transition-opacity duration-500 group-hover:opacity-60"
          style={{ backgroundColor: project.accent }}
          aria-hidden="true"
        />

        {/* Card top bar */}
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              {project.number} · {project.duration}
            </p>
            <h4 className="mt-1 font-outfit text-lg sm:text-2xl font-semibold tracking-tight text-white leading-tight">
              {project.title}
            </h4>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-black">
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </span>
        </div>

        {/* Layered 3D perspective preview mockups */}
        <div
          className="relative mt-4 flex-1 min-h-0"
          style={{ perspective: '1500px' }}
        >
          {/* Recessed depth duplicate layer */}
          <div
            className="pointer-events-none absolute inset-0 translate-y-2 rounded-xl opacity-30 transition-transform duration-700 ease-out group-hover:-translate-y-1"
            style={{
              transform: 'translateZ(-50px) scale(0.94) rotateX(6deg)',
            }}
            aria-hidden="true"
          >
            <ProjectDashboardPreview type={project.previewType} />
          </div>

          {/* Primary sharp foreground dashboard */}
          <div className="relative h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] group-hover:-translate-y-1">
            <ProjectDashboardPreview type={project.previewType} />
          </div>
        </div>
      </div>
    </a>
  );
}

function ProjectDetails({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest"
            style={{
              borderColor: `${project.accent}55`,
              backgroundColor: project.accentSoft,
              color: '#ffffff',
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.accent }}
            />
            {project.subtitle}
          </span>
          <h3 className="mt-3 font-instrument-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] text-white">
            {project.title}
          </h3>
        </div>
      </div>

      <p className="text-sm sm:text-[15.5px] font-light leading-relaxed text-zinc-300">
        {project.description}
      </p>

      {/* 4 colored sparkle bullet highlights */}
      <ul className="space-y-3">
        {project.highlights.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300 leading-snug">
            <SparkleIcon
              size={14}
              color={project.accent}
              className="mt-0.5 shrink-0"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Tech badges */}
      <div className="flex flex-wrap gap-2 pt-1">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Action links */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            <ExternalLink size={14} />
            <span>Live Demo</span>
          </a>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.12]"
        >
          <Github size={14} />
          <span>View GitHub</span>
        </a>
      </div>
    </div>
  );
}

export function ProjectsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0.1,
      }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="projects"
      className="relative bg-[#080808] px-4 sm:px-6 md:px-10 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 md:mb-20 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-indigo-400">
            Selected Case Studies · 2026
          </p>
          <h2 className="mt-3 font-instrument-serif text-5xl sm:text-6xl md:text-7xl tracking-tight text-white">
            Curated <span className="italic text-indigo-300">works</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base font-light text-zinc-400">
            Real-world systems built across Java Spring Boot, Node.js, React, Django, and Machine
            Learning — engineered for clarity, security, and durability.
          </p>
        </motion.div>

        {/* DESKTOP (lg+) STICKY 3fr / 2fr SPLIT SHOWCASE */}
        <div className="hidden lg:grid grid-cols-[3fr_2fr] gap-16 xl:gap-24 items-start">
          {/* Left column: scrollable 3D cards */}
          <div className="flex flex-col gap-[22vh] pb-[14vh]">
            {PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                data-index={idx}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
              >
                <ProjectCardVisual project={project} isActive={activeIndex === idx} />
              </div>
            ))}
          </div>

          {/* Right column: sticky details */}
          <div className="sticky top-28">
            {/* Step indicator dots */}
            <div className="mb-6 flex items-center gap-2">
              {PROJECTS.map((p, idx) => (
                <span
                  key={p.id}
                  className="h-1 rounded-full transition-all duration-300"
                  style={{
                    width: idx === activeIndex ? '32px' : '10px',
                    backgroundColor: idx === activeIndex ? p.accent : 'rgba(255,255,255,0.16)',
                  }}
                />
              ))}
              <span className="ml-2 font-mono text-[11px] text-zinc-500">
                0{activeIndex + 1} / 0{PROJECTS.length}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectDetails project={activeProject} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* MOBILE & TABLET (< lg) STACKED CARDS */}
        <div className="flex flex-col gap-16 lg:hidden">
          {PROJECTS.map((project) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col gap-6"
            >
              <ProjectCardVisual project={project} isActive compact />
              <div className="px-1">
                <ProjectDetails project={project} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
