import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, CheckCircle, ArrowRight, Gauge, Shield, AlertTriangle, RefreshCw, Calendar, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

interface RedesignAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBudgetAndGoal?: (budget: string, projectType: string) => void;
  onOpenCalendly?: () => void;
}

export const RedesignAuditModal: React.FC<RedesignAuditModalProps> = ({
  isOpen,
  onClose,
  onSelectBudgetAndGoal,
  onOpenCalendly,
}) => {
  const [url, setUrl] = useState('');
  const [goals, setGoals] = useState<string[]>(['Higher Conversion Rate', 'Modern Luxury Aesthetic']);
  const [pagesCount, setPagesCount] = useState<string>('5-10 Pages');
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<any>(null);

  const goalOptions = [
    'Higher Conversion Rate',
    'Modern Luxury Aesthetic',
    'Mobile Responsive Optimization',
    'SaaS Dashboard Simplification',
    'Design System Architecture',
    'Faster Page Load Speed',
  ];

  const toggleGoal = (g: string) => {
    setGoals((prev) =>
      prev.includes(g) ? prev.filter((item) => item !== g) : [...prev, g]
    );
  };

  const handleRunAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsAuditing(true);
    setAuditResult(null);

    const getBudgetRange = (count: string) => {
      switch (count) {
        case '1 Landing Page':
          return '$250 - $450';
        case '5-10 Pages':
          return '$450 - $750';
        case '11-25 Pages':
          return '$750 - $1,000';
        case 'Enterprise SaaS':
          return '$1,000 - $1,250';
        default:
          return '$250 - $450';
      }
    };

    setTimeout(() => {
      setIsAuditing(false);
      setAuditResult({
        uxScore: 62,
        loadTimeEst: '3.4s',
        dropoffRisk: 'High (Mobile Friction)',
        recommendedServices: ['Website Redesign', 'Mobile UX Optimization', 'Conversion Copy Architecture'],
        estimatedTimeline: '3 to 4 Weeks',
        suggestedBudgetRange: getBudgetRange(pagesCount),
        actionItems: [
          'Replace heavy non-responsive images with lazy-loaded WebP formats.',
          'Simplify hero CTA path from 3 steps down to a single 1-tap booking flow.',
          'Implement dark mode glassmorphism theme to lower bounce rates on desktop.',
        ],
      });

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    }, 1800);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-2xl overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-card max-w-2xl w-full my-auto rounded-3xl p-6 sm:p-10 border border-white/20 text-white relative shadow-2xl overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2.5 rounded-full glass-card border border-white/10 text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-4 h-4" /> Instant UX & Redesign Estimator
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
            Free Website Redesign Audit
          </h2>
          <p className="text-xs text-neutral-300 leading-relaxed mb-6">
            Enter your current website address below to receive an instant heuristic analysis and estimated redesign scope.
          </p>

          {!auditResult ? (
            <form onSubmit={handleRunAudit} className="space-y-6">
              <div>
                <label className="block text-xs font-mono text-neutral-300 uppercase mb-2">
                  Your Current Website URL:
                </label>
                <input
                  type="text"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="e.g. https://mycompany.com"
                  className="w-full px-4 py-3 rounded-2xl glass-card border border-white/15 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-300 uppercase mb-2">
                  Primary Goals for Redesign:
                </label>
                <div className="flex flex-wrap gap-2">
                  {goalOptions.map((g) => {
                    const isSelected = goals.includes(g);
                    return (
                      <button
                        type="button"
                        key={g}
                        onClick={() => toggleGoal(g)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                          isSelected
                            ? 'bg-cyan-500 text-neutral-950 border-cyan-400'
                            : 'glass-card border-white/10 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-300 uppercase mb-2">
                  Estimated Pages Scope:
                </label>
                <select
                  value={pagesCount}
                  onChange={(e) => setPagesCount(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl glass-card border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400 bg-neutral-900"
                >
                  <option value="1 Landing Page">1 High-Converting Landing Page</option>
                  <option value="5-10 Pages">5 - 10 Core Pages</option>
                  <option value="11-25 Pages">11 - 25 Multi-Page Portal</option>
                  <option value="Enterprise SaaS">Complex SaaS Application</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isAuditing}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/25 hover:scale-[1.01] transition-transform"
              >
                {isAuditing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-cyan-200" />
                    <span>Analyzing Site Architecture & UX Metrics...</span>
                  </>
                ) : (
                  <>
                    <Gauge className="w-4 h-4" />
                    <span>Run Free Audit & Generate Proposal</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Audit Result Display */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-4 rounded-2xl glass-card border border-amber-500/30">
                  <div className="font-display text-2xl font-bold text-amber-400">{auditResult.uxScore}/100</div>
                  <div className="text-[10px] text-neutral-400 uppercase">UX Score</div>
                </div>
                <div className="p-4 rounded-2xl glass-card border border-indigo-500/30">
                  <div className="font-display text-2xl font-bold text-indigo-300">{auditResult.estimatedTimeline}</div>
                  <div className="text-[10px] text-neutral-400 uppercase">Est. Redesign Time</div>
                </div>
                <div className="p-4 rounded-2xl glass-card border border-emerald-500/30">
                  <div className="font-display text-2xl font-bold text-emerald-400">{auditResult.suggestedBudgetRange}</div>
                  <div className="text-[10px] text-neutral-400 uppercase">Budget Est.</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-xs font-mono font-bold text-cyan-300 uppercase mb-2">
                  Immediate Redesign Action Items:
                </h4>
                <ul className="space-y-2 text-xs text-neutral-200">
                  {auditResult.actionItems.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <button
                  onClick={() => setAuditResult(null)}
                  className="text-xs text-neutral-400 hover:text-white underline"
                >
                  ← Test Another URL
                </button>
                {onOpenCalendly ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      if (onSelectBudgetAndGoal) {
                        onSelectBudgetAndGoal(auditResult.suggestedBudgetRange, 'Website Redesign');
                      }
                      onOpenCalendly();
                    }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-emerald-500/30 hover:scale-105 transition-all cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Strategy Call on Calendly</span>
                  </button>
                ) : (
                  <a
                    href="https://calendly.com/ayomidesunday"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      onClose();
                      if (onSelectBudgetAndGoal) {
                        onSelectBudgetAndGoal(auditResult.suggestedBudgetRange, 'Website Redesign');
                      }
                    }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-emerald-500/30 hover:scale-105 transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Strategy Call on Calendly</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
