import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Briefcase,
  Layers,
  Cpu,
  User,
  Award,
  Send,
  Menu,
  X,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: typeof Home;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Layers },
  { id: 'tech', label: 'Tech Stack', icon: Cpu },
  { id: 'about', label: 'About', icon: User },
  { id: 'credentials', label: 'Credentials', icon: Award },
  { id: 'contact', label: 'Contact', icon: Send },
];

interface DockProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function Dock({ activeSection, onNavigate }: DockProps) {
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  // Close mobile dock cleanly when user scrolls
  useEffect(() => {
    if (!mobileOpen) return;
    const handleScroll = () => setMobileOpen(false);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  const handleSelect = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Desktop & Tablet Bottom Floating macOS-Style Dock */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 hidden md:flex"
      >
        <div
          ref={dockRef}
          onMouseMove={(e) => setMouseX(e.clientX)}
          onMouseLeave={() => {
            setMouseX(null);
            setHoveredId(null);
          }}
          className="flex items-end gap-2.5 h-16 px-4 pb-2.5 rounded-full border border-white/[0.08] bg-[#0d0d11]/85 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
        >
          {NAV_ITEMS.map((item) => (
            <DockIcon
              key={item.id}
              item={item}
              mouseX={mouseX}
              isActive={activeSection === item.id}
              isHovered={hoveredId === item.id}
              onHover={() => setHoveredId(item.id)}
              onClick={() => handleSelect(item.id)}
            />
          ))}
        </div>
      </nav>

      {/* Mobile Bottom Floating Action Pill (improved: horizontal compact bar above FAB, auto-closes on scroll/select) */}
      <div className="fixed bottom-5 inset-x-0 z-50 flex flex-col items-center pointer-events-none md:hidden px-4">
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.92 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto mb-3 flex items-center justify-between gap-1 px-2.5 py-2 rounded-full border border-white/[0.12] bg-[#0d0d11]/95 backdrop-blur-xl shadow-[0_18px_40px_rgba(0,0,0,0.85)] max-w-full"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-label={item.label}
                    className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white/12 text-white'
                        : 'text-zinc-400 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.6} />
                    {isActive && (
                      <span className="absolute -bottom-0.5 h-1 w-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 shadow-[0_0_8px_rgba(34,211,238,0.65)]" />
                    )}
                  </button>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="pointer-events-auto flex h-13 w-13 items-center justify-center rounded-full border border-white/[0.14] bg-[#0d0d11]/92 text-white backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.8)] active:scale-95 transition-transform cursor-pointer"
        >
          {mobileOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
        </button>
      </div>
    </>
  );
}

interface DockIconProps {
  item: NavItem;
  mouseX: number | null;
  isActive: boolean;
  isHovered: boolean;
  onHover: () => void;
  onClick: () => void;
}

function DockIcon({ item, mouseX, isActive, isHovered, onHover, onClick }: DockIconProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const Icon = item.icon;

  let size = 42;
  if (mouseX !== null && ref.current) {
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const distance = Math.abs(mouseX - centerX);
    const maxDistance = 140;
    if (distance < maxDistance) {
      const ratio = 1 - distance / maxDistance;
      size = 42 + ratio * ratio * 22;
    }
  }

  const iconSize = Math.round(size * 0.48);

  return (
    <div className="relative flex flex-col items-center">
      <AnimatePresence>
        {isHovered && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.14 }}
            className="pointer-events-none absolute -top-11 whitespace-nowrap rounded-lg border border-white/10 bg-[#121215] px-2.5 py-1 text-[11px] font-medium tracking-wide text-zinc-200 shadow-xl"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>

      <button
        ref={ref}
        type="button"
        onClick={onClick}
        onMouseEnter={onHover}
        aria-label={item.label}
        style={{ width: `${size}px`, height: `${size}px` }}
        className={`group flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,color] duration-150 ease-out cursor-pointer ${
          isActive
            ? 'border-white/20 bg-white/[0.10] text-white'
            : 'border-white/[0.06] bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:bg-white/[0.10] hover:text-white'
        }`}
      >
        <Icon size={iconSize} strokeWidth={1.65} />
      </button>

      {/* Glowing active indicator pill */}
      <span
        className={`mt-1 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-300 ${
          isActive
            ? 'w-2.5 opacity-100 shadow-[0_0_8px_rgba(34,211,238,0.7)]'
            : 'w-0 opacity-0'
        }`}
      />
    </div>
  );
}
