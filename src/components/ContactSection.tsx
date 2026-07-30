import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, Sparkles, CheckCircle, Clock, MapPin, Calendar, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PLATFORM_LINKS } from './PlatformIcons';

interface ContactSectionProps {
  preselectedBudget?: string;
  preselectedProjectType?: string;
  onOpenCalendly?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedBudget,
  preselectedProjectType,
  onOpenCalendly,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: preselectedProjectType || 'Website Redesign',
    budget: preselectedBudget || '$250 - $450',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const projectTypes = [
    'Website Redesign',
    'UI/UX Design',
    'Website Design',
    'SaaS Design',
    'Mobile App Design',
    'Landing Pages',
    'Design System',
    'UX Research',
  ];

  const budgetRanges = ['$250 - $450', '$450 - $750', '$750 - $1,000', '$1,000 - $1,250'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-28 bg-[#050505] text-white overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 glow-purple rounded-full blur-[180px] opacity-25 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 glow-cyan rounded-full blur-[180px] opacity-25 pointer-events-none" />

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
            <span>Initiate Collaboration</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl mb-4"
          >
            Let's Build Something <br />
            <span className="text-gradient">Extraordinary Together.</span>
          </motion.h2>

          <p className="text-neutral-400 text-base max-w-xl">
            Have a project in mind or need a complete website redesign? Fill out the form below or reach out directly.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Direct Channels Card */}
            <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-5">
              <h3 className="font-display text-xl font-bold text-white mb-2">Direct Contact</h3>

              {/* Calendly Booking Card */}
              {onOpenCalendly ? (
                <button
                  type="button"
                  onClick={onOpenCalendly}
                  data-cursor="hover"
                  className="w-full text-left flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-blue-600/30 via-indigo-600/20 to-purple-600/30 border border-blue-400/50 hover:border-blue-400 hover:bg-blue-600/40 transition-all shadow-lg shadow-blue-500/20 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-500/30 border border-blue-400/60 flex items-center justify-center text-blue-300 group-hover:scale-110 transition-transform shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] uppercase tracking-widest text-blue-300 font-mono flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <span>Schedule Video Call</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse inline-block" />
                      </span>
                      <Sparkles className="w-3.5 h-3.5 text-blue-400 group-hover:rotate-12 transition-transform" />
                    </div>
                    <div className="font-display font-bold text-white text-base group-hover:text-cyan-300 truncate">
                      Book a Call on Calendly
                    </div>
                    <div className="text-xs text-neutral-300 mt-0.5">
                      15-Min Strategy Session (In-App Scheduler)
                    </div>
                  </div>
                </button>
              ) : (
                <a
                  href="https://calendly.com/ayomidesunday"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-blue-600/30 via-indigo-600/20 to-purple-600/30 border border-blue-400/50 hover:border-blue-400 hover:bg-blue-600/40 transition-all shadow-lg shadow-blue-500/20 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-500/30 border border-blue-400/60 flex items-center justify-center text-blue-300 group-hover:scale-110 transition-transform shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] uppercase tracking-widest text-blue-300 font-mono flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <span>Schedule Video Call</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse inline-block" />
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-blue-400 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                    <div className="font-display font-bold text-white text-base group-hover:text-cyan-300 truncate">
                      Book a Call on Calendly
                    </div>
                    <div className="text-xs text-neutral-300 mt-0.5">
                      15-Min Strategy Session
                    </div>
                  </div>
                </a>
              )}

              <a
                href="mailto:ayomidesunday405@gmail.com"
                data-cursor="hover"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-neutral-400 font-mono">Email Me Directly</div>
                  <div className="font-display font-bold text-white text-sm group-hover:text-cyan-300">ayomidesunday405@gmail.com</div>
                </div>
              </a>

              <a
                href="https://wa.me/2348106039398"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 hover:border-emerald-400 hover:bg-emerald-500/20 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.228-1.111z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-emerald-300 font-mono flex items-center gap-1.5">
                    <span>Chat on WhatsApp</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                  </div>
                  <div className="font-display font-bold text-white text-sm group-hover:text-emerald-300">+234 810 603 9398</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-400/30 flex items-center justify-center text-indigo-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-neutral-400 font-mono">Location & Hours</div>
                  <div className="font-display font-bold text-white text-sm">Lagos, Nigeria (WAT / UTC+1)</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-neutral-400 font-mono">Response Time</div>
                  <div className="font-display font-bold text-emerald-300 text-sm">Under 24 Hours Guaranteed</div>
                </div>
              </div>
            </div>

            {/* Hire & Connect Across Freelance Platforms */}
            <div className="glass-card p-8 rounded-3xl border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-display text-sm font-bold text-neutral-300 uppercase tracking-widest">
                  Hire Me On
                </h4>
                <span className="text-[10px] font-mono uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                  Verified Profiles
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {PLATFORM_LINKS.map((platform) => {
                  const Icon = platform.icon;
                  return (
                    <a
                      key={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="hover"
                      className={`flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10 ${platform.hoverBorderClass} hover:bg-white/10 transition-all group`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`p-1.5 rounded-lg ${platform.bgClass} ${platform.colorClass}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-neutral-200 group-hover:text-white transition-colors">
                          {platform.name}
                        </span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-card p-8 sm:p-10 rounded-3xl border border-white/10 relative"
          >
            {submitted ? (
              <div className="flex flex-col items-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center mb-6 shadow-2xl shadow-emerald-500/30">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="font-display text-3xl font-bold text-white mb-2">Message Received!</h3>
                <p className="text-neutral-300 text-sm max-w-md leading-relaxed mb-8">
                  Thank you for reaching out, <strong className="text-cyan-300">{formData.name}</strong>. I have received your project details and will review them shortly. Expect a response within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      company: '',
                      projectType: 'Website Redesign',
                      budget: '$250 - $450',
                      message: '',
                    });
                  }}
                  className="px-6 py-3 rounded-xl glass-card border border-white/20 text-xs font-bold uppercase tracking-wider text-white hover:border-cyan-400"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-mono text-neutral-300 uppercase mb-2">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Lin"
                      className="w-full px-4 py-3 rounded-2xl glass-card border border-white/15 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-mono text-neutral-300 uppercase mb-2">Work Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@company.com"
                      className="w-full px-4 py-3 rounded-2xl glass-card border border-white/15 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="block text-xs font-mono text-neutral-300 uppercase mb-2">Company / Organization</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Vanguard SaaS"
                    className="w-full px-4 py-3 rounded-2xl glass-card border border-white/15 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

                {/* Project Type Selection */}
                <div>
                  <label className="block text-xs font-mono text-neutral-300 uppercase mb-2">Project Type</label>
                  <div className="flex flex-wrap gap-2">
                    {projectTypes.map((type) => {
                      const isSelected = formData.projectType === type;
                      return (
                        <button
                          type="button"
                          key={type}
                          onClick={() => setFormData({ ...formData, projectType: type })}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                            isSelected
                              ? 'bg-cyan-500 text-neutral-950 border-cyan-400 font-bold'
                              : 'glass-card border-white/10 text-neutral-400 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Selection */}
                <div>
                  <label className="block text-xs font-mono text-neutral-300 uppercase mb-2">Estimated Budget Range</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {budgetRanges.map((b) => {
                      const isSelected = formData.budget === b;
                      return (
                        <button
                          type="button"
                          key={b}
                          onClick={() => setFormData({ ...formData, budget: b })}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold text-center border transition-all ${
                            isSelected
                              ? 'bg-indigo-600 text-white border-indigo-400 font-bold'
                              : 'glass-card border-white/10 text-neutral-400 hover:text-white'
                          }`}
                        >
                          {b}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono text-neutral-300 uppercase mb-2">Project Overview & Goals *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, current bottlenecks, or target launch timeline..."
                    className="w-full px-4 py-3 rounded-2xl glass-card border border-white/15 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-cursor="hover"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white font-bold text-xs uppercase tracking-wider shadow-2xl shadow-indigo-500/30 hover:shadow-cyan-500/50 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 border border-cyan-300/30"
                >
                  {isSubmitting ? (
                    <span>Sending Proposal Request...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Project Proposal Request</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
