import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { Sparkles, CheckCircle, Clock, Wrench, ChevronRight, Layers } from 'lucide-react';

export const DesignProcess: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<number>(1);

  const activeStepObj = PROCESS_STEPS.find((s) => s.number === selectedStep) || PROCESS_STEPS[0];

  return (
    <section id="process" className="relative pt-20 pb-16 bg-[#050505] text-white overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/2 right-0 w-96 h-96 glow-purple rounded-full blur-[170px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 glow-cyan rounded-full blur-[160px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-widest mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Proven Methodology</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl mb-4"
          >
            A 7-Step Design Framework <br />
            <span className="text-gradient">Engineered for Precision.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 text-base max-w-2xl"
          >
            Transparent, iterative, and structured. From initial discovery to post-launch optimization, every step guarantees clarity and performance.
          </motion.p>
        </div>

        {/* Timeline Stepper Controls (Horizontal / Grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-12">
          {PROCESS_STEPS.map((step) => {
            const isActive = step.number === selectedStep;
            return (
              <button
                key={step.number}
                onClick={() => setSelectedStep(step.number)}
                data-cursor="hover"
                className={`p-4 rounded-2xl border text-left transition-all duration-300 relative group flex flex-col justify-between ${
                  isActive
                    ? 'glass-card border-cyan-400 bg-cyan-500/10 shadow-xl shadow-cyan-500/20 scale-105 z-10'
                    : 'glass-card border-white/10 hover:border-white/25 text-neutral-400 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md ${
                      isActive ? 'bg-cyan-400 text-neutral-950' : 'bg-neutral-800 text-neutral-400'
                    }`}
                  >
                    0{step.number}
                  </span>
                  {isActive && <Sparkles className="w-3.5 h-3.5 text-cyan-400" />}
                </div>

                <div className={`font-display text-xs sm:text-sm font-bold ${isActive ? 'text-white' : 'text-neutral-300'}`}>
                  {step.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Card Showcase */}
        <motion.div
          key={activeStepObj.number}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card p-8 sm:p-12 rounded-3xl border border-white/15 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7">
            {/* Step Number & Duration Tag */}
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-mono font-bold uppercase">
                Step 0{activeStepObj.number} of 07
              </span>
              <span className="flex items-center gap-1.5 text-xs font-mono text-neutral-400">
                <Clock className="w-3.5 h-3.5 text-indigo-400" /> {activeStepObj.duration}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-4xl font-bold text-white mb-2">
              {activeStepObj.title}: <span className="text-cyan-300 font-normal">{activeStepObj.subtitle}</span>
            </h3>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-8">
              {activeStepObj.description}
            </p>

            {/* Deliverables Checklist */}
            <div className="mb-6">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 mb-3">
                Key Phase Deliverables
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeStepObj.deliverables.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-200">
                    <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Info Box: Tools Used */}
          <div className="lg:col-span-5 glass-card p-6 rounded-2xl border border-white/10 bg-neutral-900/60 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-2 text-indigo-300 font-display text-sm font-bold mb-4 uppercase tracking-wider">
                <Layers className="w-4 h-4" /> Tools & Platforms Used
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                {activeStepObj.tools.map((tool, i) => (
                  <span key={i} className="px-3.5 py-1.5 rounded-xl bg-neutral-950 border border-white/10 text-xs font-mono text-cyan-300">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Step Navigation Bar */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-semibold">
              <button
                disabled={selectedStep === 1}
                onClick={() => setSelectedStep((prev) => Math.max(1, prev - 1))}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none text-neutral-300 transition-colors"
              >
                ← Previous Step
              </button>
              <button
                disabled={selectedStep === 7}
                onClick={() => setSelectedStep((prev) => Math.min(7, prev + 1))}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 disabled:opacity-30 disabled:pointer-events-none text-white font-bold transition-all shadow-md"
              >
                Next Step →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
