import React from 'react';
import { motion } from 'motion/react';
import { STATISTICS } from '../data/portfolioData';
import { CheckCircle, Users, Award, Trophy, Sparkles } from 'lucide-react';

export const Statistics: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'CheckCircle':
        return <CheckCircle className="w-8 h-8 text-cyan-400" />;
      case 'Users':
        return <Users className="w-8 h-8 text-indigo-400" />;
      case 'Award':
        return <Award className="w-8 h-8 text-purple-400" />;
      case 'Trophy':
        return <Trophy className="w-8 h-8 text-amber-400" />;
      default:
        return <Sparkles className="w-8 h-8 text-cyan-400" />;
    }
  };

  return (
    <section id="stats" className="relative py-20 bg-[#050505] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATISTICS.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl border border-white/10 text-center flex flex-col items-center justify-center relative group hover:border-cyan-500/40 transition-all"
            >
              <div className="w-16 h-16 rounded-2xl glass-card border border-white/15 flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform">
                {getIcon(stat.icon)}
              </div>

              <div className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight mb-2">
                {stat.value}
                <span className="text-cyan-400">{stat.suffix}</span>
              </div>

              <h4 className="font-display font-bold text-base text-neutral-200 mb-1">
                {stat.label}
              </h4>
              <p className="text-xs text-neutral-400 max-w-[200px]">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
