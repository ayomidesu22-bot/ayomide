import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Layers } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 3;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          id="site-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white select-none overflow-hidden"
        >
          {/* Ambient background glows */}
          <div className="absolute -top-32 -left-32 w-96 h-96 glow-purple rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 glow-blue rounded-full blur-3xl animate-pulse-glow" />

          {/* Logo & Counter */}
          <div className="relative z-10 flex flex-col items-center max-w-sm px-6 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center border border-indigo-500/30 shadow-lg shadow-indigo-500/20 mb-8"
            >
              <Sparkles className="w-8 h-8 text-cyan-400 animate-pulse" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-2"
            >
              Ayomide
            </motion.h1>

            <p className="text-xs uppercase tracking-[0.25em] text-indigo-300 font-medium mb-8">
              UI/UX & Web Redesign Specialist
            </p>

            {/* Progress Bar Container */}
            <div className="w-64 h-1.5 bg-neutral-900 rounded-full overflow-hidden p-0.5 border border-white/10 mb-4 relative">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            {/* Progress Percentage */}
            <div className="flex items-center justify-between w-64 text-xs font-mono text-neutral-400">
              <span className="flex items-center gap-1.5 text-neutral-500">
                <Layers className="w-3.5 h-3.5 text-cyan-400" /> Initializing Experience
              </span>
              <span className="text-cyan-300 font-bold">{Math.min(progress, 100)}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
