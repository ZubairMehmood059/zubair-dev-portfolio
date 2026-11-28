import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Lock, AlertCircle, X, Eye, EyeOff } from 'lucide-react';
import { useModalBehavior } from '../../hooks/useModalBehavior';

interface AdminLoginModalProps { isOpen: boolean; onClose: () => void; }

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose }) => {
  const { adminLogin } = usePortfolio();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (attempts >= 5) { setError('Too many failed attempts. Temporary lockout active.'); return; }
    const success = adminLogin(password);
    if (success) {
      onClose();
      setPassword('');
      setAttempts(0);
    } else {
      setAttempts((prev) => prev + 1);
      setError(`Invalid password. ${Math.max(0, 4 - attempts)} attempts remaining.`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" onClick={onClose} role="dialog" aria-modal="true" aria-label="Admin login">
      <div className="relative w-full max-w-md bg-[var(--bg-primary)] shiny-card rounded-[12px] p-6 sm:p-7" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]" aria-label="Close"><X className="w-5 h-5" /></button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-secondary)]"><Lock className="w-4 h-4" /></div>
          <div>
            <h2 className="text-lg font-medium text-[var(--text-primary)]">Admin login</h2>
            <p className="text-sm text-[var(--text-muted)]">Enter your admin password to continue.</p>
          </div>
        </div>

        {error && <div className="mt-5 p-3 rounded-md border border-[var(--border-color)] bg-[var(--bg-card)] text-sm text-[var(--text-secondary)] flex items-center gap-2"><AlertCircle className="w-4 h-4" /><span>{error}</span></div>}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <label className="block">
            <span className="text-sm text-[var(--text-secondary)]">Password</span>
            <div className="relative mt-1.5">
              <input type={showPassword ? 'text' : 'password'} autoFocus value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2.5 pr-10 rounded-[8px] bg-[var(--bg-card)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]" placeholder="Enter password" />
              <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
            </div>
          </label>
          <button type="submit" className="w-full py-2.5 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium hover:brightness-95 transition-colors">Sign in</button>
        </form>
      </div>
    </div>
  );
};
