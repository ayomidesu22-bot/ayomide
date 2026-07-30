import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Sparkles, Trophy, TrendingUp, Zap, ChevronRight, ShieldCheck, CheckCircle2, Star, Calendar } from 'lucide-react';
import { PLATFORM_LINKS } from './PlatformIcons';

const heroImg = 'https://res.cloudinary.com/qlpaofpk/image/upload/v1783688660/ChatGPT_Image_May_11_2026_04_39_09_PM_g5p17y.png';

interface HeroProps {
  onExploreWork: () => void;
  onOpenCalendly?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onOpenCalendly }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Particle background animation logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes
    const particleCount = Math.min(Math.floor(width / 18), 70);
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 0.8,
      alpha: Math.random() * 0.5 + 0.2,
      color: Math.random() > 0.5 ? '#38bdf8' : '#a855f7',
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle background grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();

        // Connect close particles with thin gradient lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist / 130) * 0.15;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#050505]"
    >
      {/* Interactive Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0 opacity-80"
      />

      {/* Ambient Gradient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] glow-purple rounded-full blur-[140px] opacity-40 pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] glow-cyan rounded-full blur-[120px] opacity-30 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] glow-blue rounded-full blur-[130px] opacity-30 pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          {/* Left Column: Headline, Subheadline, CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-cyan-500/30 mb-6 shadow-xl shadow-cyan-500/10"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
              </span>
              <span className="text-xs font-semibold tracking-wider text-cyan-200 uppercase">
                Available for Q3/Q4 Projects & Redesigns
              </span>
              <span className="text-xs text-neutral-500">•</span>
              <span className="text-xs text-neutral-400 font-mono">100% Job Success</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl sm:text-6xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-6"
            >
              I Design Experiences <br className="hidden sm:block" />
              <span className="text-gradient drop-shadow-2xl">That Convert.</span>
            </motion.h1>

            {/* Supporting Role Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-neutral-300 font-medium max-w-2xl mb-8 tracking-wide leading-relaxed"
            >
              <span className="text-cyan-400 font-semibold">UI/UX Designer</span>
              <span className="text-neutral-500 mx-2 sm:mx-3">•</span>
              <span className="text-indigo-300 font-semibold">Website Designer</span>
              <span className="text-neutral-500 mx-2 sm:mx-3">•</span>
              <span className="text-purple-400 font-semibold">Web Redesign Specialist</span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto flex-wrap"
            >
              {/* Primary CTA: Book a Call */}
              {onOpenCalendly ? (
                <button
                  onClick={onOpenCalendly}
                  data-cursor="hover"
                  className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold text-sm tracking-wider uppercase shadow-2xl shadow-emerald-500/30 hover:shadow-teal-500/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2.5 border border-emerald-300/40 group cursor-pointer"
                >
                  <Calendar className="w-5 h-5 text-emerald-100 group-hover:scale-110 transition-transform" />
                  <span>Book a Call</span>
                </button>
              ) : (
                <a
                  href="https://calendly.com/ayomidesunday"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold text-sm tracking-wider uppercase shadow-2xl shadow-emerald-500/30 hover:shadow-teal-500/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2.5 border border-emerald-300/40 group"
                >
                  <Calendar className="w-5 h-5 text-emerald-100 group-hover:scale-110 transition-transform" />
                  <span>Book a Call</span>
                </a>
              )}

              {/* Secondary CTA: View My Work */}
              <a
                href="#projects"
                onClick={onExploreWork}
                data-cursor="hover"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white font-bold text-sm tracking-wider uppercase shadow-2xl shadow-indigo-500/30 hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 border border-cyan-300/40"
              >
                <Sparkles className="w-4 h-4 text-cyan-200" />
                <span>View My Work</span>
              </a>

              {/* Tertiary CTA: Let's Work Together */}
              <a
                href="#contact"
                data-cursor="hover"
                className="w-full sm:w-auto px-7 py-4 rounded-xl glass-card border border-white/20 text-white font-semibold text-sm tracking-wider uppercase hover:border-cyan-400 hover:bg-white/10 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Let's Work Together</span>
              </a>
            </motion.div>

            {/* Quick Freelance Platforms Badges */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
            >
              <span className="text-xs font-mono uppercase text-neutral-400 font-semibold mr-1">
                Direct Profiles:
              </span>
              {PLATFORM_LINKS.map((platform) => {
                const Icon = platform.icon;
                return (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 ${platform.hoverBorderClass} hover:bg-white/10 transition-all group`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${platform.colorClass}`} />
                    <span className="text-xs font-bold text-neutral-200 group-hover:text-white transition-colors">
                      {platform.name}
                    </span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Ayomide Portrait Picture beside Headline */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center relative mt-6 lg:mt-0"
          >
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Ambient Backlight Glow behind Picture */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/30 via-indigo-500/30 to-purple-500/30 rounded-3xl blur-2xl transform scale-105 -z-10" />

              {/* Main Image Frame Container */}
              <div className="relative rounded-3xl p-2.5 glass-card border border-white/20 shadow-2xl overflow-hidden group">
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-neutral-900">
                  <img
                    src={heroImg}
                    alt="Ayomide - Senior UI/UX Specialist & Web Redesign Expert"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top filter brightness-105 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Gradient Overlay for aesthetic polish */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/20 opacity-80" />

                  {/* Image Bottom Info Banner */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#050505]/80 backdrop-blur-md border border-white/15 flex items-center justify-between">
                    <div>
                      <div className="text-white font-bold text-sm tracking-tight flex items-center gap-1.5">
                        <span>Ayomide</span>
                        <CheckCircle2 className="w-4 h-4 text-blue-400 fill-blue-500/20" />
                      </div>
                      <div className="text-[11px] font-mono text-neutral-400">
                        Senior UI/UX Lead
                      </div>
                    </div>
                    <div className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-[10px] font-bold uppercase">
                      Active Now
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Top Rated Specialist */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -top-4 -left-4 sm:-left-6 px-4 py-2.5 rounded-2xl glass-card border border-cyan-400/40 shadow-xl backdrop-blur-xl hidden sm:flex items-center gap-2 text-xs font-mono text-white"
              >
                <div className="p-1.5 rounded-xl bg-cyan-500/20 text-cyan-300">
                  <Star className="w-4 h-4 fill-cyan-400 text-cyan-400" />
                </div>
                <div>
                  <div className="font-bold text-white">4.98 Rating</div>
                  <div className="text-[10px] text-neutral-400">50+ Client Reviews</div>
                </div>
              </motion.div>

              {/* Floating Badge 2: Conversion Boost */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -bottom-4 -right-4 sm:-right-6 px-4 py-2.5 rounded-2xl glass-card border border-purple-400/40 shadow-xl backdrop-blur-xl hidden sm:flex items-center gap-2 text-xs font-mono text-white"
              >
                <div className="p-1.5 rounded-xl bg-purple-500/20 text-purple-300">
                  <TrendingUp className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <div className="font-bold text-white">+184% Conversion</div>
                  <div className="text-[10px] text-neutral-400">Proven Redesign Lift</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Floating Social Proof Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full max-w-5xl mx-auto"
        >
          <div className="glass-card p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center group hover:border-cyan-500/40 transition-all">
            <div className="flex items-center gap-1.5 text-cyan-400 font-display font-bold text-2xl mb-0.5">
              <TrendingUp className="w-5 h-5" /> +184%
            </div>
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
              Avg Conversion Lift
            </span>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center group hover:border-indigo-500/40 transition-all">
            <div className="flex items-center gap-1.5 text-indigo-300 font-display font-bold text-2xl mb-0.5">
              <Trophy className="w-5 h-5 text-indigo-400" /> 14
            </div>
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
              Awwwards & Design Honors
            </span>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center group hover:border-purple-500/40 transition-all">
            <div className="flex items-center gap-1.5 text-purple-300 font-display font-bold text-2xl mb-0.5">
              <Zap className="w-5 h-5 text-purple-400" /> 120+
            </div>
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
              Projects Shipped
            </span>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center group hover:border-cyan-500/40 transition-all">
            <div className="flex items-center gap-1.5 text-emerald-400 font-display font-bold text-2xl mb-0.5">
              <ShieldCheck className="w-5 h-5" /> 100%
            </div>
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
              On-Time Guarantee
            </span>
          </div>
        </motion.div>

        {/* Scroll down indicator */}
        <div className="flex justify-center">
          <a
            href="#about"
            className="mt-12 inline-flex flex-col items-center gap-2 text-xs uppercase tracking-widest text-neutral-500 hover:text-cyan-400 transition-colors"
          >
            <span>Scroll To Explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              className="p-2 rounded-full glass-card border border-white/10"
            >
              <ArrowDown className="w-4 h-4 text-cyan-400" />
            </motion.div>
          </a>
        </div>
      </div>
    </section>
  );
};
