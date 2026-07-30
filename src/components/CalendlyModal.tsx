import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, ExternalLink, Loader2, Sparkles, ShieldCheck, Zap } from 'lucide-react';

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
  const [shouldRender, setShouldRender] = useState(false);

  // Pre-warm the iframe DOM node on initial app load or when opened
  useEffect(() => {
    // Mount the iframe in DOM immediately so it loads in background
    const timer = setTimeout(() => {
      setShouldRender(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      // Disable background scrolling when modal is active
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const host = typeof window !== 'undefined' ? window.location.host : '';
  const fastEmbedUrl = `${calendlyUrl}?embed_domain=${encodeURIComponent(
    host
  )}&embed_type=Inline&hide_landing_page_details=1&hide_gdpr_banner=1&background_color=0c0d12&text_color=ffffff&primary_color=10b981`;

  if (!shouldRender && !isOpen) return null;

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 transition-all duration-300 ${
        isOpen
          ? 'opacity-100 pointer-events-auto visible'
          : 'opacity-0 pointer-events-none invisible'
      }`}
    >
      {/* Backdrop Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md z-40 cursor-pointer"
      />

      {/* Modal Window Container */}
      <motion.div
        initial={false}
        animate={
          isOpen
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.95, y: 20 }
        }
        transition={{ type: 'spring', damping: 25, stiffness: 320 }}
        className="relative z-50 w-full max-w-4xl h-[88vh] max-h-[760px] bg-[#0c0d12] border border-white/15 rounded-3xl shadow-2xl shadow-cyan-500/10 flex flex-col overflow-hidden"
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
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-mono font-semibold uppercase tracking-wider flex items-center gap-1 hidden sm:inline-flex">
                  <Zap className="w-3 h-3 text-emerald-400 animate-pulse" />
                  <span>Instant Scheduler</span>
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
        <div className="relative flex-1 w-full bg-[#0c0d12] overflow-hidden">
          {iframeLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0c0d12] z-10 text-neutral-400">
              <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                Loading Calendly Scheduler...
              </span>
            </div>
          )}

          {shouldRender && (
            <iframe
              src={fastEmbedUrl}
              width="100%"
              height="100%"
              frameBorder="0"
              title="Select a Date & Time - Calendly"
              onLoad={() => setIframeLoading(false)}
              className="w-full h-full min-h-[500px] border-none bg-[#0c0d12]"
            />
          )}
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
  );
};
