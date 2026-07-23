import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { CaseStudyModal } from './CaseStudyModal';
import { ExternalLink, BookOpen, Sparkles, Filter, ArrowUpRight, ArrowRight, CheckCircle2 } from 'lucide-react';

interface FeaturedProjectsProps {
  limit?: number;
  isHomePage?: boolean;
  onNavigateProjects?: () => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({
  limit,
  isHomePage = false,
  onNavigateProjects,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCaseStudyProject, setActiveCaseStudyProject] = useState<Project | null>(null);

  const categories = ['All', 'Website Redesign', 'Website Design', 'Design System', 'UI/UX Design'];

  const filteredProjects = selectedCategory === 'All'
    ? FEATURED_PROJECTS
    : FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);

  const displayedProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  return (
    <section id="projects" className="relative py-28 bg-[#050505] text-white overflow-hidden">
      {/* Ambient Lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 glow-purple rounded-full blur-[160px] opacity-25 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 glow-cyan rounded-full blur-[160px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-widest mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Selected Portfolio</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl mb-4"
          >
            Featured Projects & <br />
            <span className="text-gradient">Redesign Case Studies.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 text-base max-w-2xl"
          >
            Explore recent digital products, high-converting web redesigns, and enterprise design systems.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-2 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              data-cursor="hover"
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white border-cyan-400/50 shadow-lg shadow-cyan-500/25 scale-105'
                  : 'glass-card border-white/10 text-neutral-400 hover:text-white hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card glass-card-hover rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between group relative"
              >
                {/* Image Container with Zoom & Glow Overlay */}
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 border-b border-white/10">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Dark Gradient Glow Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080f] via-black/30 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-300" />

                  {/* Category Pill Tag */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3.5 py-1.5 rounded-full glass-card border border-white/20 text-white text-[11px] font-bold uppercase tracking-widest shadow-xl">
                      {project.category}
                    </span>
                  </div>

                  {/* Top Right Year Tag */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-neutral-950/80 border border-white/10 text-cyan-300 text-xs font-mono">
                      {project.year}
                    </span>
                  </div>

                  {/* Hover Quick Action Buttons Overlay */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                      onClick={() => setActiveCaseStudyProject(project)}
                      data-cursor="hover"
                      className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-cyan-500/30 hover:scale-105 transition-transform"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Read Case Study</span>
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="hover"
                        className="p-3 rounded-xl glass-card border border-white/30 text-white hover:border-cyan-400 hover:text-cyan-300 transition-colors"
                        title="Open Live Preview"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Card Info Content */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                  <div>
                    {/* Client Name */}
                    <div className="text-xs font-mono text-cyan-400 mb-2 uppercase tracking-wider flex items-center gap-2">
                      <span>{project.client}</span>
                    </div>

                    {/* Project Title */}
                    <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors leading-snug">
                      {project.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                      {project.shortDescription}
                    </p>

                    {/* Quick Stats Pill Highlights */}
                    <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/10 mb-6 bg-white/[0.02] rounded-2xl px-4">
                      {project.stats.map((s, i) => (
                        <div key={i} className="text-center">
                          <div className="font-display font-bold text-base text-cyan-300">{s.value}</div>
                          <div className="text-[10px] text-neutral-400 uppercase tracking-tight">{s.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-neutral-900 border border-white/10 text-[11px] font-mono text-neutral-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <button
                      onClick={() => setActiveCaseStudyProject(project)}
                      data-cursor="hover"
                      className="text-xs font-semibold text-cyan-400 uppercase tracking-wider hover:text-white flex items-center gap-1.5 group/btn"
                    >
                      <span>Explore Full Case Study</span>
                      <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-neutral-400 hover:text-cyan-300 font-mono flex items-center gap-1"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View All Projects Button */}
        {(isHomePage || onNavigateProjects) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 flex justify-center"
          >
            <button
              onClick={onNavigateProjects}
              data-cursor="hover"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white font-bold text-xs uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-cyan-500/25 hover:scale-105 hover:shadow-cyan-500/40 transition-all duration-300 group"
            >
              <span>Explore All Projects & Case Studies ({FEATURED_PROJECTS.length})</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={activeCaseStudyProject}
        onClose={() => setActiveCaseStudyProject(null)}
      />
    </section>
  );
};
