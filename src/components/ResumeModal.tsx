import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export const RESUME_URL = '/Ajay_Borse_Resume.pdf';
export const RESUME_FILENAME = 'Ajay_Borse_Resume.pdf';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Ajay Borse Resume Preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0b0b0f]/95 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                  <FileText size={17} />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-outfit text-sm sm:text-base font-semibold text-white">
                    {PROFILE.name} — Resume
                  </h3>
                  <p className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    Java Full Stack Developer · PDF · 1 Page
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.1] hover:text-white"
                >
                  <ExternalLink size={13} />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <a
                  href={RESUME_URL}
                  download={RESUME_FILENAME}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-black transition-transform hover:scale-[1.03]"
                >
                  <Download size={13} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="ml-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:bg-white/[0.12] hover:text-white cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="relative flex-1 bg-zinc-900">
              <iframe
                src={`${RESUME_URL}#view=FitH`}
                title="Ajay Borse Resume PDF"
                className="h-full w-full border-0 bg-white"
              />
            </div>

            {/* Bottom mobile helper strip */}
            <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] bg-[#09090c] px-4 py-2.5 sm:px-6 text-[11px] text-zinc-400">
              <span className="truncate font-mono text-[10px] uppercase tracking-wider">
                {RESUME_FILENAME}
              </span>
              <a
                href={RESUME_URL}
                download={RESUME_FILENAME}
                className="shrink-0 font-medium text-indigo-400 hover:text-indigo-300"
              >
                Having trouble viewing? Download PDF →
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
