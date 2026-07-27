import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PageId } from './Navbar';
import { PLATFORM_LINKS } from './PlatformIcons';

interface FooterProps {
  onNavigate?: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects & FAQ' },
    { id: 'process', label: 'Process & Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="relative bg-[#030303] text-white border-t border-white/10 pt-16 pb-12 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/10">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <button
              onClick={() => onNavigate && onNavigate('home')}
              className="flex items-center gap-3 mb-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-black font-display font-bold text-xl">
                A
              </div>
              <span className="font-display font-bold text-xl text-white tracking-tight group-hover:text-blue-400 transition-colors">
                AYOMIDE
              </span>
            </button>
            <p className="text-xs text-neutral-400 max-w-sm mb-4">
              Award-winning UI/UX Designer & Web Redesign Specialist crafting high-converting luxury digital products.
            </p>

            {/* Freelance Platform Badge Links */}
            <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
              <span className="text-[11px] font-mono uppercase text-neutral-500 mr-1">Hire Me On:</span>
              {PLATFORM_LINKS.map((p) => {
                const Icon = p.icon;
                return (
                  <a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 ${p.hoverBorderClass} hover:bg-white/10 transition-all text-xs font-semibold text-neutral-300 hover:text-white`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${p.colorClass}`} />
                    <span>{p.name}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-widest font-mono text-neutral-400">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (onNavigate) {
                    onNavigate(item.id);
                  } else {
                    const el = document.getElementById(item.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            data-cursor="hover"
            className="p-3.5 rounded-2xl glass-card border border-white/15 text-neutral-300 hover:text-white hover:border-blue-400 transition-all flex items-center gap-2 text-xs font-mono"
            title="Back to Top"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-4 h-4 text-blue-400" />
          </button>
        </div>

        {/* Bottom copyright & Status */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            © {new Date().getFullYear()} Ayomide. All rights reserved. Designed & Engineered with precision.
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span className="text-neutral-400">Status: Accepting Q3/Q4 Client Projects</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

