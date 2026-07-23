import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles, TrendingUp } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="relative pt-16 pb-24 bg-[#050505] text-white overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] glow-purple rounded-full blur-[180px] opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Process Results & Testimonials</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl mb-4"
          >
            Trusted by Founders, CPOs, <br />
            <span className="text-gradient">& Creative Directors.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 text-base max-w-2xl"
          >
            Here is what product leaders say after experiencing our 7-step redesign methodology firsthand.
          </motion.p>
        </div>

        {/* Carousel Card Container */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.96, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.96, x: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-8 sm:p-12 rounded-3xl border border-white/15 relative shadow-2xl overflow-hidden"
            >
              {/* Background Quote Icon Accent */}
              <Quote className="w-24 h-24 text-cyan-500/10 absolute -top-4 -right-4 pointer-events-none" />

              {/* Impact Metric Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-bold uppercase mb-6">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Result: {current.impactMetric}</span>
              </div>

              {/* Star Rating */}
              <div className="flex items-center gap-1 text-amber-400 mb-6">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>

              {/* Review Quote Body */}
              <p className="font-display text-lg sm:text-2xl font-medium text-white leading-relaxed mb-8">
                "{current.content}"
              </p>

              {/* Client Profile Info */}
              <div className="flex items-center justify-between pt-6 border-t border-white/10 flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-cyan-400/50 shadow-lg"
                  />
                  <div>
                    <h4 className="font-display font-bold text-lg text-white">{current.name}</h4>
                    <p className="text-xs text-neutral-400 font-mono">
                      {current.role} at <strong className="text-cyan-300">{current.company}</strong>
                    </p>
                  </div>
                </div>

                <div className="text-xs font-mono text-neutral-400 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10">
                  Project: <span className="text-white font-sans">{current.projectType}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Nav Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === currentIndex ? 'w-8 bg-cyan-400' : 'w-2.5 bg-neutral-700 hover:bg-neutral-500'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prevTestimonial}
                data-cursor="hover"
                className="p-3 rounded-xl glass-card border border-white/15 text-white hover:border-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                data-cursor="hover"
                className="p-3 rounded-xl glass-card border border-white/15 text-white hover:border-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
