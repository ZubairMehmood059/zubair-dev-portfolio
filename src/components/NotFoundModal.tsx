import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Layers, X } from 'lucide-react';
import { useModalBehavior } from '../hooks/useModalBehavior';

interface NotFoundModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotFoundModal: React.FC<NotFoundModalProps> = ({ isOpen, onClose }) => {
  useModalBehavior(isOpen, onClose);
  if (!isOpen) return null;

  const handleReturnHome = () => {
    window.location.hash = '#home';
    onClose();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60" onClick={onClose} role="dialog" aria-modal="true" aria-label="Page not found">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.2 }} className="relative w-full max-w-lg shiny-card rounded-[12px] bg-[var(--bg-primary)] overflow-hidden" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)]">
            <span className="text-sm font-mono text-[var(--text-muted)]">404</span>
            <button onClick={onClose} className="p-2 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]" aria-label="Close"><X className="w-4 h-4" /></button>
          </div>
          <div className="p-6 sm:p-7">
            <h2 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Page not found</h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">The page or section you requested doesn’t exist. You can return home or jump to a main section.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={handleReturnHome} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium"><Home className="w-4 h-4" /> Go home</button>
              <button onClick={() => { onClose(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><Layers className="w-4 h-4" /> Projects</button>
              <button onClick={() => { onClose(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Contact</button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
