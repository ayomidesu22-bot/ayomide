import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Compass, Eye, Sparkles, CheckCircle, FileText, ArrowRight, MousePointer, Shield } from 'lucide-react';

export const About: React.FC = () => {
  // Redesign Comparison Slider state
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging && e.buttons !== 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  return (
    <section id="about" className="relative py-28 bg-[#050505] text-white overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 glow-purple rounded-full blur-[140px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 glow-blue rounded-full blur-[150px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-widest mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>About Me</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl"
          >
            Architecting Digital Products <br />
            <span className="text-gradient">That Command Attention.</span>
          </motion.h2>
        </div>

        {/* Content Grid: Intro & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-24">
          {/* Left Column: Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-card p-8 sm:p-10 rounded-3xl border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-bl-full pointer-events-none" />

            <div className="flex items-center gap-4 mb-6">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-cyan-400/50 shadow-xl shadow-cyan-500/20 shrink-0 bg-neutral-900">
                <img
                  src="https://res.cloudinary.com/qlpaofpk/image/upload/v1783688660/ChatGPT_Image_May_11_2026_04_39_09_PM_g5p17y.png"
                  alt="Ayomide"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white">Ayomide</h3>
                <p className="text-sm text-cyan-400 font-medium">Senior UI/UX & Web Redesign Lead</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-neutral-400 font-mono">Based in Lagos, Nigeria</span>
                  <span className="text-neutral-600">•</span>
                  <span className="text-xs text-emerald-400 font-mono">Worldwide Remote</span>
                </div>
              </div>
            </div>

            <p className="text-neutral-300 text-base leading-relaxed mb-6">
              With over <strong className="text-white">5+ years of dedicated experience</strong> crafting high-stakes digital experiences, I bridge the gap between sophisticated aesthetics and hard conversion metrics.
            </p>
            <p className="text-neutral-400 text-sm leading-relaxed mb-8">
              My core specialty lies in <span className="text-cyan-300 font-semibold">Web Redesigns and Product UX Overhauls</span>. I don't just make websites look modern — I diagnose drop-off friction, streamline complex workflows, and construct design systems that allow tech platforms to scale gracefully.
            </p>

            {/* Experience Stats Badge Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <div>
                <div className="font-display font-bold text-2xl text-white">5+ Years</div>
                <div className="text-xs text-neutral-400 uppercase tracking-wider mt-0.5">Experience</div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-cyan-400">120+</div>
                <div className="text-xs text-neutral-400 uppercase tracking-wider mt-0.5">Projects</div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-purple-400">14</div>
                <div className="text-xs text-neutral-400 uppercase tracking-wider mt-0.5">Design Awards</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Philosophy & Process Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Design Philosophy Card */}
            <div className="glass-card p-8 rounded-3xl border border-white/10 relative">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4">
                <Eye className="w-5 h-5" />
              </div>
              <h4 className="font-display text-xl font-bold text-white mb-2">Design Philosophy</h4>
              <p className="text-sm text-neutral-300 leading-relaxed">
                "Form follows purpose, but elegance drives emotion. A great design shouldn't just look like art — it must guide the user effortlessly toward their goal without friction."
              </p>
            </div>

            {/* What Sets Me Apart Card */}
            <div className="glass-card p-8 rounded-3xl border border-white/10 relative">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
                <Compass className="w-5 h-5" />
              </div>
              <h4 className="font-display text-xl font-bold text-white mb-3">Redesign Framework</h4>
              <ul className="space-y-2.5 text-sm text-neutral-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Data-backed UX heuristic audits</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Apple-inspired dark luxury aesthetics</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Sub-second page loading speed standards</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Interactive Feature: Before & After Website Redesign Visual Comparison Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 sm:p-10 rounded-3xl border border-white/10 relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-cyan-400 font-bold mb-1">
                <Sparkles className="w-3.5 h-3.5" /> Interactive Website Redesign Showcase
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Website Design Transformation: Before vs. After
              </h3>
              <p className="text-sm text-neutral-400 mt-1">
                Drag the interactive slider below to see how an outdated, high-friction website was reimagined into a sleek, high-converting digital platform.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-neutral-900/80 px-4 py-2 rounded-xl border border-white/10 text-xs font-mono text-neutral-300 shrink-0">
              <MousePointer className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>Drag Slider Left / Right</span>
            </div>
          </div>

          {/* Comparison Browser Container */}
          <div
            className="relative w-full h-[420px] sm:h-[520px] rounded-2xl overflow-hidden select-none cursor-ew-resize border border-white/15 shadow-2xl bg-neutral-950"
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* AFTER WEBSITE DESIGN (Full Width Background Layer) */}
            <div className="absolute inset-0 bg-[#070913] flex flex-col text-white font-sans overflow-hidden">
              {/* Modern Browser Chrome Header */}
              <div className="h-10 bg-[#0e1322] border-b border-white/10 px-4 flex items-center justify-between text-xs text-neutral-400">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <div className="ml-3 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-cyan-300 flex items-center gap-1.5">
                    <span className="text-emerald-400">🔒</span> https://www.ayomidedesign.co/modern-redesign
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-3 font-mono text-[11px]">
                  <span className="text-emerald-400 font-bold">● 0.6s Load</span>
                  <span className="text-cyan-400 font-bold">+184% Conversions</span>
                </div>
              </div>

              {/* Modern Website Header / Nav */}
              <div className="px-6 py-3 border-b border-white/10 bg-[#0b0e1b]/90 backdrop-blur-md flex items-center justify-between">
                <div className="flex items-center gap-2 font-display font-bold text-sm tracking-tight text-white">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center text-white font-black text-xs">
                    A
                  </div>
                  <span>AETHER<span className="text-cyan-400">STUDIO</span></span>
                </div>
                <div className="hidden md:flex items-center gap-6 text-xs text-neutral-300 font-medium">
                  <span className="text-cyan-400 font-bold">Solutions</span>
                  <span className="hover:text-white">Features</span>
                  <span className="hover:text-white">Case Studies</span>
                  <span className="hover:text-white">Pricing</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-xs shadow-md shadow-cyan-500/20">
                    Start Free Trial
                  </span>
                </div>
              </div>

              {/* Modern Website Hero Content */}
              <div className="p-6 sm:p-10 flex-1 flex flex-col justify-between relative bg-gradient-to-br from-[#0c1024] via-[#070913] to-[#120822]">
                {/* Background glow accent */}
                <div className="absolute top-1/3 right-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-[11px] font-bold uppercase tracking-widest mb-4">
                    <span>⚡ AFTER: Ayomide Web Redesign</span>
                  </div>
                  <h4 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
                    Transforming Digital Ideas Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">High-Converting Platforms</span>
                  </h4>
                  <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed mb-5 max-w-lg">
                    Clean typography, intuitive navigation, responsive layout grid, and frictionless call-to-actions built for maximum user retention.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25">
                      Explore Live Demo →
                    </span>
                    <span className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white font-semibold text-xs hover:bg-white/10">
                      View Results Case Study
                    </span>
                  </div>
                </div>

                {/* Modern Website Grid Preview Cards */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs mt-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-cyan-400 font-mono font-bold text-sm">99.4%</div>
                    <div className="text-[10px] text-neutral-400 font-medium">User Satisfaction</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-indigo-300 font-mono font-bold text-sm">3.4x</div>
                    <div className="text-[10px] text-neutral-400 font-medium">Time on Site</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-purple-300 font-mono font-bold text-sm">-65%</div>
                    <div className="text-[10px] text-neutral-400 font-medium">Bounce Rate</div>
                  </div>
                </div>
              </div>
            </div>

            {/* BEFORE WEBSITE DESIGN (Clipped Foreground Layer - Dated / Cluttered Website) */}
            <div
              className="absolute inset-y-0 left-0 bg-[#e8e6df] text-neutral-900 flex flex-col font-serif overflow-hidden border-r-2 border-amber-500 shadow-2xl"
              style={{ width: `${sliderPos}%` }}
            >
              <div className="w-[800px] sm:w-[1100px] flex flex-col h-full bg-[#f4f1ea]">
                {/* Outdated Browser Chrome Header */}
                <div className="h-10 bg-[#d4d0c5] border-b border-neutral-400 px-4 flex items-center justify-between text-xs text-neutral-700 font-sans">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-500 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-500 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-500 inline-block" />
                    </div>
                    <div className="ml-3 px-3 py-1 rounded bg-white border border-neutral-400 text-[11px] font-mono text-neutral-600 flex items-center gap-1.5">
                      <span className="text-amber-600">⚠️</span> http://www.old-legacy-site.com/index.asp?ref=1029
                    </div>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[11px] text-neutral-600">
                    <span className="text-red-600 font-bold">● 5.2s Load Speed</span>
                    <span className="text-amber-800 font-bold">78% Bounce Rate</span>
                  </div>
                </div>

                {/* Dated Cluttered Navigation Header */}
                <div className="bg-gradient-to-r from-amber-200 via-neutral-300 to-amber-100 border-b border-neutral-400 px-6 py-2 text-xs font-sans">
                  <div className="bg-red-600 text-white text-[10px] font-bold text-center py-0.5 mb-1.5 uppercase tracking-wide">
                    ⚠️ NOTICE: SITE UNDER MAINTENANCE! CALL 1-800-555-0199 FOR SALES INQUIRIES ⚠️
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="font-bold text-neutral-900 text-sm font-serif italic">
                      Legacy Corp Website v2.1
                    </div>
                    <div className="text-[10px] text-neutral-700 space-x-2 font-sans underline">
                      <span>Home</span> | <span>About Us</span> | <span>Products</span> | <span>Downloads</span> | <span>FAQ</span> | <span>Contact</span>
                    </div>
                  </div>
                </div>

                {/* Dated Website Hero Content */}
                <div className="p-6 sm:p-10 flex-1 flex flex-col justify-between bg-[#fbf9f5] font-sans">
                  <div className="max-w-xl">
                    <div className="inline-block px-3 py-1 bg-amber-500 text-white text-[11px] font-bold uppercase tracking-widest mb-3 rounded">
                      ❌ BEFORE: Legacy Website (Outdated & Cluttered)
                    </div>
                    <h4 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-900 leading-tight mb-2 underline">
                      Welcome to Enterprise Global Financial Solutions System
                    </h4>
                    <p className="text-neutral-700 text-xs sm:text-sm leading-snug mb-4 font-serif">
                      Our company provides comprehensive enterprise-grade software solutions for businesses. Please select your department from the 4 sub-menus on the left column or download our 48-page PDF brochure below.
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <button className="px-3 py-1.5 bg-neutral-800 text-white font-bold rounded border border-black shadow">
                        CLICK HERE TO INQUIRE
                      </button>
                      <button className="px-3 py-1.5 bg-neutral-200 text-neutral-800 font-bold rounded border border-neutral-400">
                        Download PDF (14MB)
                      </button>
                    </div>
                  </div>

                  {/* Outdated Footer Disclaimer Bar */}
                  <div className="p-3 bg-neutral-200 border border-neutral-300 text-[10px] text-neutral-600 font-mono rounded mt-4">
                    Status: Non-Responsive Layout • Unoptimized Images • Poor Accessibility Score
                  </div>
                </div>
              </div>
            </div>

            {/* Slider Divider Bar */}
            <div
              className="absolute inset-y-0 w-1 bg-cyan-400 cursor-ew-resize z-20"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-cyan-400 text-neutral-950 flex items-center justify-center font-bold text-xs shadow-2xl border-2 border-white">
                ↔
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
