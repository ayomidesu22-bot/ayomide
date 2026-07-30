import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader } from './components/Loader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar, PageId } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { FeaturedProjects } from './components/FeaturedProjects';
import { DesignProcess } from './components/DesignProcess';
import { Testimonials } from './components/Testimonials';
import { SkillsGrid } from './components/SkillsGrid';
import { Statistics } from './components/Statistics';
import { FAQ } from './components/FAQ';
import { ContactSection } from './components/ContactSection';
import { RedesignAuditModal } from './components/RedesignAuditModal';
import { CalendlyModal } from './components/CalendlyModal';
import { WhatsAppChatbot } from './components/WhatsAppChatbot';
import { Footer } from './components/Footer';
import { Service } from './types';
import { ArrowRight, ChevronRight, Sparkles, Layers } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [calendlyModalOpen, setCalendlyModalOpen] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState<string>('');
  const [selectedProjectType, setSelectedProjectType] = useState<string>('');
  const [viewMode, setViewMode] = useState<'standalone' | 'all'>('standalone');

  const [activePage, setActivePage] = useState<PageId>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (hash === 'faq' as any) return 'projects';
      if (hash === 'testimonials') return 'process';
      const validPages: PageId[] = ['home', 'about', 'services', 'projects', 'process', 'contact'];
      if (validPages.includes(hash)) return hash;
    }
    return 'home';
  });

  const handleNavigate = (page: PageId) => {
    const targetPage = page === 'testimonials' ? 'process' : page;
    setActivePage(targetPage);
    window.location.hash = targetPage;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (hash === 'faq' as any) {
        setActivePage('projects');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (hash === 'testimonials') {
        setActivePage('process');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const validPages: PageId[] = ['home', 'about', 'services', 'projects', 'process', 'contact'];
      if (validPages.includes(hash)) {
        setActivePage(hash);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectServiceFromCard = (service: Service) => {
    setSelectedProjectType(service.title);
    handleNavigate('contact');
  };

  const handleSelectBudgetFromAudit = (budget: string, projectType: string) => {
    setSelectedBudget(budget);
    setSelectedProjectType(projectType);
    handleNavigate('contact');
  };

  const pageSequence: { id: PageId; name: string }[] = [
    { id: 'home', name: 'Home' },
    { id: 'about', name: 'About' },
    { id: 'services', name: 'Services' },
    { id: 'projects', name: 'Projects & FAQ' },
    { id: 'process', name: 'Process & Reviews' },
    { id: 'contact', name: 'Contact' },
  ];

  const currentIdx = pageSequence.findIndex((p) => p.id === activePage);
  const nextPage = pageSequence[(currentIdx + 1) % pageSequence.length];

  return (
    <div className="min-h-screen bg-[#050505] text-white bg-noise selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Entrance Loader */}
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      {/* Custom Mouse Cursor */}
      <CustomCursor enabled={cursorEnabled} />

      {!isLoading && (
        <>
          <Navbar
            activePage={activePage}
            onNavigate={handleNavigate}
            onOpenAuditModal={() => setAuditModalOpen(true)}
            onOpenCalendly={() => setCalendlyModalOpen(true)}
          />

          <main id="main-content" className="pt-20">
            {viewMode === 'standalone' ? (
              /* Standalone Page View Architecture */
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePage}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="min-h-[80vh]"
                >
                  {/* Standalone Header & Breadcrumb Banner */}
                  {activePage !== 'home' && (
                    <div className="pt-8 pb-4 border-b border-white/10 bg-gradient-to-b from-blue-950/20 via-[#050505] to-[#050505]">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                          <button
                            onClick={() => handleNavigate('home')}
                            className="hover:text-white transition-colors"
                          >
                            AYOMIDE
                          </button>
                          <ChevronRight className="w-3 h-3 text-neutral-600" />
                          <span className="text-blue-400 uppercase tracking-widest font-bold">
                            {activePage} PAGE
                          </span>
                        </div>
                        <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-neutral-500">
                          <span>Page {currentIdx + 1} of 7</span>
                          <span className="text-neutral-700">•</span>
                          <span className="text-emerald-400">Standalone View</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Render Dedicated Page Component */}
                  {activePage === 'home' && (
                    <>
                      <Hero
                        onExploreWork={() => handleNavigate('projects')}
                        onOpenCalendly={() => setCalendlyModalOpen(true)}
                      />
                      <div className="border-t border-white/10">
                        <Statistics />
                      </div>
                      <div className="border-t border-white/10">
                        <FeaturedProjects
                          limit={4}
                          isHomePage={true}
                          onNavigateProjects={() => handleNavigate('projects')}
                        />
                      </div>
                      <div className="border-t border-white/10">
                        <Services onSelectService={handleSelectServiceFromCard} />
                      </div>
                    </>
                  )}

                  {activePage === 'about' && (
                    <>
                      <About />
                      <div className="border-t border-white/10">
                        <SkillsGrid />
                      </div>
                      <div className="border-t border-white/10">
                        <Statistics />
                      </div>
                    </>
                  )}

                  {activePage === 'services' && (
                    <Services onSelectService={handleSelectServiceFromCard} />
                  )}

                  {activePage === 'projects' && (
                    <>
                      <FeaturedProjects />
                      <div className="border-t border-white/10">
                        <FAQ />
                      </div>
                    </>
                  )}

                  {activePage === 'process' && (
                    <>
                      <DesignProcess />
                      <div className="border-t border-white/10">
                        <Testimonials />
                      </div>
                    </>
                  )}

                  {activePage === 'contact' && (
                    <ContactSection
                      preselectedBudget={selectedBudget}
                      preselectedProjectType={selectedProjectType}
                      onOpenCalendly={() => setCalendlyModalOpen(true)}
                    />
                  )}

                  {/* Bottom Next Page Navigation Banner */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 my-8 border-t border-white/10">
                    <div className="glass-card p-8 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                      <div>
                        <div className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-1">
                          Continue Reading
                        </div>
                        <div className="font-display font-bold text-2xl text-white">
                          Next Page: <span className="text-blue-400">{nextPage.name}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleNavigate(nextPage.id)}
                        className="px-6 py-3.5 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-white/90 shadow-xl transition-all flex items-center gap-2 group shrink-0"
                      >
                        <span>Go to {nextPage.name}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : (
              /* Continuous Single Page Scroll Architecture */
              <div className="space-y-0">
                <Hero
                  onExploreWork={() => handleNavigate('projects')}
                  onOpenCalendly={() => setCalendlyModalOpen(true)}
                />
                <About />
                <Services onSelectService={handleSelectServiceFromCard} />
                <FeaturedProjects
                  limit={4}
                  isHomePage={true}
                  onNavigateProjects={() => handleNavigate('projects')}
                />
                <DesignProcess />
                <Testimonials />
                <SkillsGrid />
                <Statistics />
                <FAQ />
                <ContactSection
                  preselectedBudget={selectedBudget}
                  preselectedProjectType={selectedProjectType}
                  onOpenCalendly={() => setCalendlyModalOpen(true)}
                />
              </div>
            )}
          </main>

          <Footer
            onNavigate={handleNavigate}
            onOpenCalendly={() => setCalendlyModalOpen(true)}
          />

          {/* Interactive Free UX Audit Modal */}
          <RedesignAuditModal
            isOpen={auditModalOpen}
            onClose={() => setAuditModalOpen(false)}
            onSelectBudgetAndGoal={handleSelectBudgetFromAudit}
            onOpenCalendly={() => setCalendlyModalOpen(true)}
          />

          {/* Interactive In-App Calendly Booking Modal */}
          <CalendlyModal
            isOpen={calendlyModalOpen}
            onClose={() => setCalendlyModalOpen(false)}
            calendlyUrl="https://calendly.com/ayomidesunday"
          />

          {/* Floating WhatsApp Chatbot */}
          <WhatsAppChatbot
            phoneNumber="2348106039398"
            onOpenCalendly={() => setCalendlyModalOpen(true)}
          />
        </>
      )}
    </div>
  );
}


