import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data/portfolioData';
import { Service } from '../types';
import {
  Layout,
  Globe,
  RefreshCw,
  Zap,
  Smartphone,
  Cpu,
  Layers,
  Compass,
  Search,
  CheckCircle,
  ArrowRight,
  Sparkles,
  X,
  HelpCircle,
} from 'lucide-react';

interface ServicesProps {
  onSelectService: (service: Service) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [activeModalService, setActiveModalService] = useState<Service | null>(null);

  // Icon map
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-6 h-6 text-cyan-400" />;
      case 'Globe':
        return <Globe className="w-6 h-6 text-indigo-400" />;
      case 'RefreshCw':
        return <RefreshCw className="w-6 h-6 text-purple-400" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-cyan-400" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-indigo-400" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-purple-400" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-cyan-400" />;
      case 'Compass':
        return <Compass className="w-6 h-6 text-indigo-400" />;
      case 'Search':
        return <Search className="w-6 h-6 text-purple-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="services" className="relative py-28 bg-[#050505] text-white overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 right-0 w-96 h-96 glow-blue rounded-full blur-[160px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 glow-purple rounded-full blur-[160px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Core Capabilities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl mb-4"
          >
            Specialized Services Built <br />
            <span className="text-gradient">For High-Growth Brands.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 text-base max-w-2xl"
          >
            From complete web redesigns to complex SaaS design systems, every offering is engineered for visual elegance and measurable ROI.
          </motion.p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="glass-card glass-card-hover p-8 rounded-3xl border border-white/10 flex flex-col justify-between relative group cursor-pointer"
              onClick={() => setActiveModalService(service)}
            >
              {/* Corner Ambient Light Accent */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-indigo-500/10 via-cyan-500/5 to-transparent rounded-bl-full pointer-events-none group-hover:from-indigo-500/25 transition-all duration-300" />

              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl glass-card border border-white/15 flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-400/50 transition-all duration-300 shadow-xl shadow-cyan-500/10">
                    {getIcon(service.iconName)}
                  </div>
                  <div className="flex items-center gap-2">
                    {service.startingPrice && (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono font-bold">
                        From {service.startingPrice}
                      </span>
                    )}
                    <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                      0{index + 1}
                    </span>
                  </div>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-display text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs font-semibold text-indigo-300 mb-4 tracking-wide">
                  {service.tagline}
                </p>
                <p className="text-sm text-neutral-400 leading-relaxed mb-6 line-clamp-3">
                  {service.description}
                </p>

                {/* Deliverables Preview */}
                <div className="pt-4 border-t border-white/10 mb-6">
                  <div className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium mb-3">
                    Key Deliverables:
                  </div>
                  <ul className="space-y-2">
                    {service.deliverables.slice(0, 3).map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-neutral-300">
                        <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-cyan-400 group-hover:text-white transition-colors">
                <span>View Details & Specs</span>
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-cyan-500 group-hover:border-cyan-400 group-hover:text-neutral-950 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Detail Drawer Modal */}
      <AnimatePresence>
        {activeModalService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-10 border border-white/20 relative shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalService(null)}
                className="absolute top-6 right-6 p-2 rounded-full glass-card border border-white/10 text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl glass-card border border-cyan-400/40 flex items-center justify-center">
                  {getIcon(activeModalService.iconName)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {activeModalService.title}
                    </h3>
                    {activeModalService.startingPrice && (
                      <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-mono font-bold">
                        From {activeModalService.startingPrice}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest mt-1">
                    {activeModalService.tagline}
                  </p>
                </div>
              </div>

              <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                {activeModalService.description}
              </p>

              {/* Ideal For Badge */}
              <div className="mb-6 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-200 text-xs leading-relaxed">
                <strong className="text-white block mb-1 uppercase tracking-wider">Ideal For:</strong>
                {activeModalService.idealFor}
              </div>

              {/* Full Deliverables List */}
              <div className="mb-6">
                <h4 className="font-display text-lg font-bold text-white mb-3">Included Deliverables</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeModalService.deliverables.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-200">
                      <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools Used */}
              <div className="mb-8">
                <h4 className="font-display text-sm font-bold text-neutral-400 uppercase tracking-wider mb-2">
                  Tools & Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalService.tools.map((tool, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-neutral-900 border border-white/10 text-xs font-mono text-cyan-300">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal CTA */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => setActiveModalService(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-neutral-400 hover:text-white"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => {
                    setActiveModalService(null);
                    onSelectService(activeModalService);
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-indigo-500/30 hover:scale-105 transition-all"
                >
                  Request This Service
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
