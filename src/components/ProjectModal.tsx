import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { X, ExternalLink, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useModalBehavior } from '../hooks/useModalBehavior';

export const ProjectModal: React.FC = () => {
  const { selectedProject, setSelectedProject } = usePortfolio();
  const onClose = () => setSelectedProject(null);
  useModalBehavior(!!selectedProject, onClose);
  if (!selectedProject) return null;
  const { title, category, tagline, imageUrl, technologies, githubUrl, liveUrl, status, caseStudy } = selectedProject;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${title} case study`}>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.2 }} className="relative w-full max-w-4xl bg-[var(--bg-primary)] shiny-card rounded-[12px] shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
              <span>{category}</span><span>·</span><span>{status}</span>
            </div>
            <button onClick={onClose} className="p-2 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors" aria-label="Close modal"><X className="w-5 h-5" /></button>
          </div>

          <div className="p-5 sm:p-8 overflow-y-auto space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] tracking-tight">{title}</h2>
              <p className="mt-2 text-base text-[var(--text-secondary)] leading-relaxed">{tagline}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {technologies.map((tech, idx) => <span key={idx} className="px-2.5 py-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-card)] text-xs text-[var(--text-secondary)]">{tech}</span>)}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {githubUrl && <a href={githubUrl} target="_blank" rel="noreferrer noopener" className="shiny-cta shiny-cta--sm inline-flex items-center gap-2 no-underline"><span className="shiny-cta__content inline-flex items-center gap-2"><Github className="w-4 h-4" />Repository</span></a>}
                {liveUrl && <a href={liveUrl} target="_blank" rel="noreferrer noopener" className="shiny-cta shiny-cta--sm inline-flex items-center gap-2 no-underline"><span className="shiny-cta__content inline-flex items-center gap-2"><ExternalLink className="w-4 h-4" />Live demo</span></a>}
              </div>
            </div>

            <div className="border border-[var(--border-color)] rounded-[12px] overflow-hidden bg-[var(--bg-card)]">
              <img src={imageUrl} alt={`${title} preview`} referrerPolicy="no-referrer" className="w-full h-auto object-cover" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-mono text-[var(--text-muted)]">Overview</h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{caseStudy.overview}</p>
              </div>
              <div>
                <h3 className="text-sm font-mono text-[var(--text-muted)]">Problem</h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{caseStudy.problem}</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-mono text-[var(--text-muted)]">Approach</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{caseStudy.approach}</p>
            </div>

            <div>
              <h3 className="text-sm font-mono text-[var(--text-muted)]">Key features</h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {caseStudy.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="text-sm text-[var(--text-secondary)] leading-relaxed shiny-card rounded-[8px] bg-[var(--bg-card)] px-3 py-2">{feat}</li>
                ))}
              </ul>
            </div>

            {caseStudy.outcomes && caseStudy.outcomes.length > 0 && (
              <div>
                <h3 className="text-sm font-mono text-[var(--text-muted)]">Outcomes</h3>
                <ul className="mt-3 space-y-2">
                  {caseStudy.outcomes.map((outc, idx) => <li key={idx} className="text-sm text-[var(--text-secondary)] leading-relaxed">• {outc}</li>)}
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};