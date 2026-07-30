import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, ExternalLink, Loader2, Sparkles, ShieldCheck } from 'lucide-react';

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
  calendlyUrl?: string;
}

export const CalendlyModal: React.FC<CalendlyModalProps> = ({
  isOpen,
  onClose,
  calendlyUrl = 'https://calendly.com/ayomidesunday',
}) => {
  const [iframeLoading, setIframeLoading] = useState(true);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-40"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-50 w-full max-w-4xl h-[88vh] max-h-[750px] bg-[#0c0d12] border border-white/15 rounded-3xl shadow-2xl shadow-cyan-500/10 flex flex-col overflow-hidden"
        >
          {/* Header Bar */}
          <div className="px-5 py-4 bg-neutral-900/90 border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500/20 via-teal-500/20 to-cyan-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-white text-base sm:text-lg">
                    Schedule 1-on-1 Call
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-[10px] font-mono font-semibold uppercase tracking-wider hidden sm:inline-block">
                    Live Scheduler
                  </span>
                </div>
                <p className="text-xs text-neutral-400 flex items-center gap-1.5 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Select a convenient date & time with Ayomide</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-neutral-300 hover:text-white transition-colors"
                title="Open in new tab"
              >
                <span>New Tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Embedded Calendly iFrame Container */}
          <div className="relative flex-1 w-full bg-white/5 overflow-hidden">
            {iframeLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0c0d12] z-10 text-neutral-400">
                <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  Loading Calendly Scheduler...
                </span>
              </div>
            )}

            <iframe
              src={`${calendlyUrl}?embed_domain=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.host : ''
              )}&embed_type=Inline`}
              width="100%"
              height="100%"
              frameBorder="0"
              title="Select a Date & Time - Calendly"
              onLoad={() => setIframeLoading(false)}
              className="w-full h-full min-h-[500px] border-none"
            />
          </div>

          {/* Footer Bar */}
          <div className="px-5 py-3 bg-neutral-900/90 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400 shrink-0 font-mono">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Free 15-30 Min Product & UX Strategy Session</span>
            </span>
            <button
              onClick={onClose}
              className="hover:text-white transition-colors underline underline-offset-2"
            >
              Close Window
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
