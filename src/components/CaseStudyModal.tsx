import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { X, ExternalLink, TrendingUp, CheckCircle, Quote, Sparkles, Layers, ArrowRight } from 'lucide-react';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/85 backdrop-blur-2xl overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card max-w-4xl w-full my-auto rounded-3xl border border-white/20 p-6 sm:p-10 text-white relative shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        >
          {/* Top Sticky Header */}
          <div className="flex items-center justify-between pb-6 border-b border-white/10 shrink-0">
            <div>
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-widest">
                Case Study • {project.category}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
                {project.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full glass-card border border-white/15 text-neutral-400 hover:text-white hover:border-cyan-400 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Scrollable Case Study Body */}
          <div className="overflow-y-auto py-6 space-y-8 pr-2 custom-scrollbar">
            {/* Hero Image Preview */}
            <div className="relative rounded-2xl overflow-hidden border border-white/15 group shadow-2xl">
              <img
                src={project.heroImage}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-64 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs font-mono text-neutral-300">
                  Client: <strong className="text-white font-sans">{project.client}</strong> ({project.year})
                </div>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-cyan-500 text-neutral-950 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/30"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Impact Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.stats.map((stat, i) => (
                <div key={i} className="glass-card p-5 rounded-2xl border border-white/10 text-center">
                  <div className="font-display font-bold text-3xl text-gradient-cyan mb-1">{stat.value}</div>
                  <div className="text-xs uppercase tracking-wider text-neutral-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Overview & Challenge */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6 rounded-2xl border border-white/10">
                <h3 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" /> Executive Overview
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {project.caseStudy.overview}
                </p>
              </div>

              <div className="glass-card p-6 rounded-2xl border border-white/10">
                <h3 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-purple-400" /> The UX Challenge
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {project.caseStudy.challenge}
                </p>
              </div>
            </div>

            {/* Solution & Research Findings */}
            <div className="glass-card p-6 rounded-2xl border border-white/10">
              <h3 className="font-display text-xl font-bold text-white mb-3">Our UX Solution Strategy</h3>
              <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                {project.caseStudy.solution}
              </p>

              <h4 className="font-display text-sm font-bold text-cyan-300 uppercase tracking-wider mb-3">
                Key Research Findings & Insights
              </h4>
              <div className="space-y-2">
                {project.caseStudy.researchFindings.map((finding, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-neutral-200">
                    <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{finding}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features Implemented */}
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-3">Key Architectural Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.caseStudy.keyFeatures.map((feature, i) => (
                  <div key={i} className="p-4 rounded-2xl glass-card border border-indigo-500/20 text-xs text-neutral-200 leading-relaxed">
                    <span className="text-indigo-400 font-bold block mb-1">0{i + 1}. Feature</span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Measurable Results */}
            <div className="glass-card p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-950/30 to-purple-950/20">
              <h3 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" /> Quantifiable Business Impact
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.caseStudy.results.map((res, i) => (
                  <div key={i} className="p-4 rounded-xl bg-black/40 border border-white/10">
                    <div className="font-display text-2xl font-bold text-emerald-400 mb-1">{res.metric}</div>
                    <div className="text-xs text-neutral-300 leading-normal">{res.description}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Client Testimonial Quote (If Available) */}
            {project.caseStudy.testimonial && (
              <div className="glass-card p-6 rounded-2xl border border-cyan-500/30 bg-cyan-950/10 relative">
                <Quote className="w-8 h-8 text-cyan-500/30 absolute top-4 right-4" />
                <p className="text-sm italic text-neutral-200 leading-relaxed mb-4">
                  "{project.caseStudy.testimonial.quote}"
                </p>
                <div className="text-xs font-bold text-white">
                  {project.caseStudy.testimonial.author}
                  <span className="text-neutral-400 font-normal ml-2">— {project.caseStudy.testimonial.role}</span>
                </div>
              </div>
            )}

            {/* Tech Stack Pills */}
            <div>
              <h4 className="font-display text-xs font-bold text-neutral-400 uppercase tracking-widest mb-3">
                Technologies & Skillset Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-neutral-900 border border-white/10 text-xs font-mono text-cyan-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer CTA */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between shrink-0">
            <span className="text-xs text-neutral-400 font-mono hidden sm:inline">
              Need a similar redesign? Let's discuss your project.
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-neutral-400 hover:text-white"
              >
                Close Case Study
              </button>
              <a
                href="#contact"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-indigo-500/30 hover:scale-105 transition-all flex items-center gap-1.5"
              >
                <span>Request Redesign Like This</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
