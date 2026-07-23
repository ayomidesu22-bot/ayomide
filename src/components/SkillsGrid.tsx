import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS } from '../data/portfolioData';
import { Sparkles, CheckCircle2, Cpu, Code, Layers, Search } from 'lucide-react';

export const SkillsGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Design', 'Prototyping', 'Development', 'Strategy'];

  const filteredSkills = selectedCategory === 'All'
    ? SKILLS
    : SKILLS.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="relative py-28 bg-[#050505] text-white overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute top-1/4 right-10 w-80 h-80 glow-cyan rounded-full blur-[150px] opacity-20 pointer-events-none" />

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
            <span>Technical Mastery</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl mb-4"
          >
            Tools, Technologies & <br />
            <span className="text-gradient">Design Systems Expertise.</span>
          </motion.h2>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              data-cursor="hover"
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-neutral-950 border-cyan-400 font-bold scale-105'
                  : 'glass-card border-white/10 text-neutral-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              className={`glass-card p-6 rounded-2xl border transition-all duration-300 ${
                skill.highlight
                  ? 'border-indigo-500/40 bg-indigo-950/20 shadow-lg shadow-indigo-500/10'
                  : 'border-white/10'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 font-bold font-mono text-sm">
                    {skill.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-white">{skill.name}</h4>
                    <span className="text-[10px] font-mono uppercase text-neutral-400">{skill.category}</span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
                  {skill.proficiency}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-neutral-900 rounded-full overflow-hidden p-0.5 border border-white/10 mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.proficiency}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 rounded-full"
                />
              </div>

              <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono">
                <span>Experience: {skill.experience}</span>
                <span>Expert Level</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
