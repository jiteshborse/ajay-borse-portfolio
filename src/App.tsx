import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Hero } from './components/Hero';
import { ExperienceJournal } from './components/ExperienceJournal';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { TechArchitecture } from './components/TechArchitecture';
import { AboutEmber } from './components/AboutEmber';
import { CredentialsShowcase } from './components/CredentialsShowcase';
import { Footer } from './components/Footer';
import { Dock } from './components/Dock';
import { ResumeModal } from './components/ResumeModal';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero',
  'experience',
  'projects',
  'tech',
  'about',
  'credentials',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [resumeOpen, setResumeOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling via Lenis synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active section in floating dock
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-42% 0px -48% 0px',
        threshold: 0.01,
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-white selection:bg-neutral-800 selection:text-white">
      <main>
        <Hero
          onExploreWork={() => handleNavigate('experience')}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ExperienceJournal />
        <ProjectsShowcase />
        <TechArchitecture />
        <AboutEmber />
        <CredentialsShowcase onOpenResume={() => setResumeOpen(true)} />
      </main>
      <Footer onNavigate={handleNavigate} onOpenResume={() => setResumeOpen(true)} />
      <Dock activeSection={activeSection} onNavigate={handleNavigate} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
