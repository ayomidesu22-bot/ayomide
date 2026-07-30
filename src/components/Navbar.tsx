import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Menu, X, Calendar } from 'lucide-react';

export type PageId = 'home' | 'about' | 'services' | 'projects' | 'process' | 'testimonials' | 'contact';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenAuditModal: () => void;
  onOpenCalendly?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenAuditModal,
  onOpenCalendly,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects & FAQ' },
    { id: 'process', label: 'Process & Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (pageId: PageId, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[#050505]/90 backdrop-blur-2xl border-b border-white/10 shadow-2xl shadow-blue-950/20'
          : 'py-5 bg-gradient-to-b from-[#050505]/90 via-[#050505]/40 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Brand Logo & Name */}
          <button
            onClick={(e) => handleLinkClick('home', e)}
            className="flex items-center gap-3 text-left group shrink-0"
            data-cursor="hover"
          >
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-black font-display font-bold text-xl shadow-lg shadow-white/20 group-hover:scale-105 transition-transform">
              A
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg text-white tracking-tight leading-tight group-hover:text-blue-400 transition-colors">
                AYOMIDE
              </span>
              <span className="text-[10px] uppercase tracking-widest text-white/50 font-mono">
                UI/UX & Redesign
              </span>
            </div>
          </button>

          {/* Availability Status Badge */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 glass-card rounded-full border border-emerald-500/30 text-[11px] text-emerald-300 font-mono uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span>Available for Hire</span>
          </div>

          {/* Navigation Items (Standalone Pages) */}
          <nav className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full glass-card border border-white/10">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={(e) => handleLinkClick(link.id, e)}
                  data-cursor="hover"
                  className={`relative px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest rounded-full transition-all duration-200 ${
                    isActive
                      ? 'text-white font-bold bg-white/15 border border-white/20 shadow-md'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Book a Call Calendly CTA */}
            {onOpenCalendly ? (
              <button
                onClick={onOpenCalendly}
                data-cursor="hover"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all flex items-center gap-2 border border-emerald-300/30"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Call</span>
              </button>
            ) : (
              <a
                href="https://calendly.com/ayomidesunday"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all flex items-center gap-2 border border-emerald-300/30"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Call</span>
              </a>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl glass-card border border-white/10 text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-blue-400" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-white/10 bg-[#050505]/95 backdrop-blur-2xl overflow-hidden px-6 py-6"
          >
            <div className="flex flex-col gap-3">
              <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-1">
                Select Standalone Page
              </div>
              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((link) => {
                  const isActive = activePage === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={(e) => handleLinkClick(link.id, e)}
                      className={`p-3 rounded-xl text-left text-xs font-mono uppercase tracking-wider border transition-all ${
                        isActive
                          ? 'bg-blue-500/20 border-blue-400 text-blue-300 font-bold'
                          : 'glass-card border-white/10 text-neutral-300 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 flex flex-col gap-2.5 border-t border-white/10 mt-2">
                {onOpenCalendly ? (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCalendly();
                    }}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold text-center uppercase tracking-widest text-xs shadow-xl flex items-center justify-center gap-2 border border-emerald-300/30"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book a 1-on-1 Call</span>
                  </button>
                ) : (
                  <a
                    href="https://calendly.com/ayomidesunday"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold text-center uppercase tracking-widest text-xs shadow-xl flex items-center justify-center gap-2 border border-emerald-300/30"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book a 1-on-1 Call</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
