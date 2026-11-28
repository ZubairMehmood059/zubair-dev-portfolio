import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export const AdminSecurity: React.FC = () => {
  const { changeAdminPassword, adminLogout, showToast } = usePortfolio();
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setSuccess('');
    if (newPass.length < 6) { setError('New password must be at least 6 characters.'); return; }
    if (newPass !== confirmPass) { setError('Confirmation password does not match.'); return; }
    const ok = changeAdminPassword(currentPass, newPass);
    if (ok) { setSuccess('Password updated successfully.'); showToast('Password updated.'); setCurrentPass(''); setNewPass(''); setConfirmPass(''); }
    else setError('Current password is incorrect.');
  };

  const input = "w-full px-3 py-2 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]";
  const label = "block text-sm text-[var(--text-secondary)] mb-1.5";

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-mono text-[var(--text-muted)]">Security</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Authentication and session</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">Update admin password and manage the active session.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
          <h3 className="text-base font-medium text-[var(--text-primary)]">Change password</h3>
          {error && <div className="p-3 rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] text-sm text-[var(--text-secondary)] flex items-center gap-2"><AlertCircle className="w-4 h-4" />{error}</div>}
          {success && <div className="p-3 rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] text-sm text-[var(--text-secondary)] flex items-center gap-2"><CheckCircle2 className="w-4 h-4" />{success}</div>}
          <form onSubmit={handleChangePassword} className="space-y-3">
            <div><label className={label}>Current password</label><input type="password" required value={currentPass} onChange={(e) => setCurrentPass(e.target.value)} className={input} /></div>
            <div><label className={label}>New password</label><input type="password" required value={newPass} onChange={(e) => setNewPass(e.target.value)} className={input} /></div>
            <div><label className={label}>Confirm new password</label><input type="password" required value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} className={input} /></div>
            <button type="submit" className="w-full px-4 py-2.5 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium">Update password</button>
          </form>
        </div>

        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
          <h3 className="text-base font-medium text-[var(--text-primary)]">Session status</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4 py-2 border-b border-[var(--border-color)]"><dt className="text-[var(--text-muted)]">Session</dt><dd className="text-[var(--text-primary)]">Active</dd></div>
            <div className="flex justify-between gap-4 py-2 border-b border-[var(--border-color)]"><dt className="text-[var(--text-muted)]">Auth storage</dt><dd className="text-[var(--text-secondary)]">sessionStorage</dd></div>
            <div className="flex justify-between gap-4 py-2 border-b border-[var(--border-color)]"><dt className="text-[var(--text-muted)]">Contact protection</dt><dd className="text-[var(--text-secondary)]">Honeypot, timing, rate limit, challenge</dd></div>
            <div className="flex justify-between gap-4 py-2"><dt className="text-[var(--text-muted)]">Data persistence</dt><dd className="text-[var(--text-secondary)]">localStorage</dd></div>
          </dl>
          <button onClick={adminLogout} className="w-full px-4 py-2.5 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Sign out and lock CMS</button>
        </div>
      </div>
    </div>
  );
};
