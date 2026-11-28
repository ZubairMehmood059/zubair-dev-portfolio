import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = usePortfolio();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-md pointer-events-none" aria-live="polite" aria-atomic="false">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-[10px] border border-[var(--border-color)] bg-[var(--bg-card)] text-sm text-[var(--text-primary)] shadow-lg"
          >
            {toast.type === 'error' ? <AlertCircle className="w-4 h-4 text-[var(--text-secondary)] shrink-0" /> : toast.type === 'info' ? <Info className="w-4 h-4 text-[var(--text-secondary)] shrink-0" /> : <CheckCircle2 className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />}
            <span className="flex-1">{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors" aria-label="Dismiss notification"><X className="w-4 h-4" /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};