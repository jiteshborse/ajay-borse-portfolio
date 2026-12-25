import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, GraduationCap, Trophy, ExternalLink, Github, BookOpen, Linkedin, FileText } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  INTERESTS,
  PROFILE,
} from '../data/portfolio';

interface CredentialsShowcaseProps {
  onOpenResume: () => void;
}

export function CredentialsShowcase({ onOpenResume }: CredentialsShowcaseProps) {
  const [tab, setTab] = useState<'certifications' | 'education'>('certifications');

  const accent = tab === 'certifications' ? '#ffa116' : '#58a6ff';
  const marqueeText =
    tab === 'certifications'
      ? 'OPEN FOR ROLES • VERIFIED CREDENTIALS • '
      : 'MCA AT MIT-WPU • CLASS REPRESENTATIVE • ';

  const stats =
    tab === 'certifications'
      ? [
          { label: 'Certifications', value: '5', sub: 'Forage · Cisco · Simplilearn' },
          { label: 'Backend Tests', value: '62 / 62', sub: '100% Automated Pass Rate' },
          { label: 'StockMind Model', value: '~74%', sub: '10-Day Historical Dataset' },
        ]
      : [
          { label: 'MCA Grade', value: 'Grade A', sub: 'MIT World Peace University' },
          { label: 'BCA CGPA', value: '7.60', sub: 'North Maharashtra University' },
          { label: 'Shipped Projects', value: '3', sub: 'Full-Stack & AI Systems' },
        ];

  return (
    <section
      id="credentials"
      className="relative bg-[#080808] px-4 sm:px-6 md:px-10 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header + Tab Toggle */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
              Verified Track Record · 2022 – 2027
            </p>
            <h2 className="mt-2 font-instrument-serif text-4xl sm:text-5xl md:text-6xl text-white leading-none">
              Credentials{' '}
              <span className="italic" style={{ color: accent }}>
                &amp; Growth
              </span>
            </h2>
          </div>

          {/* Pill toggle + Resume button */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-full border border-white/[0.08] bg-zinc-950/70 p-1 backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setTab('certifications')}
                className={`rounded-full px-4 sm:px-5 py-2 text-xs font-medium transition-all cursor-pointer ${
                  tab === 'certifications'
                    ? 'bg-[#ffa116] text-black shadow-[0_0_20px_rgba(255,161,22,0.35)]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Certifications &amp; Honors
              </button>
              <button
                type="button"
                onClick={() => setTab('education')}
                className={`rounded-full px-4 sm:px-5 py-2 text-xs font-medium transition-all cursor-pointer ${
                  tab === 'education'
                    ? 'bg-[#58a6ff] text-black shadow-[0_0_20px_rgba(88,166,255,0.35)]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Education &amp; Profiles
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-zinc-200 backdrop-blur-xl transition-all hover:border-white/30 hover:bg-white/[0.1] hover:text-white cursor-pointer"
            >
              <FileText size={14} />
              <span>Resume PDF</span>
            </button>
          </div>
        </div>

        {/* Asymmetric 1fr / 340px grid matching the reference's #contribution layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 sm:gap-8">
          {/* Primary Left Panel */}
          <div className="rounded-2xl border border-white/[0.06] bg-zinc-950/50 p-5 sm:p-7 backdrop-blur-xl flex flex-col gap-6 overflow-hidden">
            {/* Profile strip + scrolling pill marquee */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl border text-black font-semibold"
                  style={{
                    backgroundColor: `${accent}20`,
                    borderColor: `${accent}45`,
                    color: accent,
                  }}
                >
                  {tab === 'certifications' ? <Award size={20} /> : <GraduationCap size={20} />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                  <p className="font-mono text-[11px] text-zinc-400">{PROFILE.location}</p>
                </div>
              </div>

              <div
                className="relative max-w-[240px] overflow-hidden rounded-full border px-3 py-1"
                style={{
                  borderColor: `${accent}35`,
                  backgroundColor: `${accent}10`,
                }}
              >
                <div
                  className="animate-marquee-fast whitespace-nowrap font-mono text-[9.5px] font-medium uppercase tracking-[0.18em]"
                  style={{ color: accent }}
                >
                  <span>{marqueeText}</span>
                  <span>{marqueeText}</span>
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {tab === 'certifications' ? (
                <motion.div
                  key="cert-tab"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="flex flex-col gap-6"
                >
                  {/* Certifications List */}
                  <div>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Job Simulations &amp; Certifications
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {CERTIFICATIONS.map((cert) => (
                        <div
                          key={cert.title}
                          className="group rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all hover:border-[#ffa116]/40 hover:bg-white/[0.04]"
                        >
                          <span className="inline-block rounded-full bg-[#ffa116]/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[#ffa116]">
                            {cert.tag}
                          </span>
                          <h3 className="mt-2 text-sm font-medium text-white leading-snug">
                            {cert.title}
                          </h3>
                          <p className="mt-1 font-mono text-[11px] text-zinc-400">{cert.issuer}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Achievements Row */}
                  <div>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Key Achievements
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ACHIEVEMENTS.map((ach) => (
                        <div
                          key={ach.title}
                          className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3.5 py-3"
                        >
                          <Trophy size={15} className="mt-0.5 shrink-0 text-[#ffa116]" />
                          <div>
                            <p className="text-[13px] font-medium text-zinc-100 leading-snug">
                              {ach.title}
                            </p>
                            <p className="font-mono text-[10px] text-zinc-500 mt-0.5">{ach.meta}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="edu-tab"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="flex flex-col gap-6"
                >
                  {/* Education Cards */}
                  <div className="flex flex-col gap-3.5">
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.degree}
                        className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 transition-colors hover:border-[#58a6ff]/35"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h3 className="text-base font-semibold text-white">{edu.degree}</h3>
                            <p className="text-sm text-[#58a6ff]/90">{edu.institution}</p>
                          </div>
                          <span className="rounded-full border border-[#58a6ff]/35 bg-[#58a6ff]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#58a6ff]">
                            {edu.score}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-[11px] text-zinc-500">{edu.duration}</p>
                        <ul className="mt-3 space-y-1.5 text-[13px] text-zinc-300">
                          {edu.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#58a6ff]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Areas of Interest + Verified Social Profiles */}
                  <div className="grid grid-cols-1 sm:grid-cols-[1.4fr_1fr] gap-4">
                    <div>
                      <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                        Areas of Interest
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {INTERESTS.map((interest) => (
                          <span
                            key={interest}
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                        Find Me On
                      </p>
                      {[
                        { label: 'GitHub', href: PROFILE.socials.github, icon: Github },
                        { label: 'LinkedIn', href: PROFILE.socials.linkedin, icon: Linkedin },
                        { label: 'Substack', href: PROFILE.socials.substack, icon: BookOpen },
                      ].map((s) => {
                        const Icon = s.icon;
                        return (
                          <a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-xs text-zinc-200 transition-colors hover:border-[#58a6ff]/45 hover:text-white"
                          >
                            <span className="inline-flex items-center gap-2">
                              <Icon size={14} /> {s.label}
                            </span>
                            <ExternalLink size={12} className="text-zinc-500" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: 3 Stacked Highlight Stat Cards */}
          <div className="flex flex-col gap-4 justify-between">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-1 flex-col justify-center rounded-2xl border border-white/[0.06] bg-zinc-950/50 p-6 backdrop-blur-xl transition-colors hover:border-white/[0.14]"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  {stat.label}
                </p>
                <p
                  className="mt-2 font-instrument-serif text-4xl sm:text-5xl leading-none"
                  style={{ color: accent }}
                >
                  {stat.value}
                </p>
                <p className="mt-2 text-xs text-zinc-400">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
