import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ExperienceItem } from '../../types';
import { Edit2, X } from 'lucide-react';

export const AdminTimeline: React.FC = () => {
  const { experience, education, certifications, updateExperience, showToast } = usePortfolio();
  const [activeTab, setActiveTab] = useState<'experience' | 'education' | 'certs'>('experience');
  const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null);
  const [expForm, setExpForm] = useState<Partial<ExperienceItem>>({});

  const handleEditExp = (exp: ExperienceItem) => { setEditingExp(exp); setExpForm({ ...exp }); };
  const handleSaveExp = () => {
    if (!expForm.role || !expForm.company) { showToast('Role and company are required.', 'error'); return; }
    if (editingExp) { updateExperience(editingExp.id, expForm); showToast('Experience updated.'); setEditingExp(null); }
  };

  const input = "w-full px-3 py-2 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]";
  const label = "block text-sm text-[var(--text-secondary)] mb-1.5";
  const tabBtn = (id: typeof activeTab, name: string) => (
    <button onClick={() => setActiveTab(id)} className={`px-3 py-2 text-sm rounded-md border transition-colors ${activeTab === id ? 'bg-[var(--bg-elevated)] border-[var(--border-strong)] text-[var(--text-primary)]' : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>{name}</button>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-mono text-[var(--text-muted)]">Timeline</p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Experience, education, certifications</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Manage timeline content shown on the portfolio.</p>
        </div>
        <div className="flex gap-2">{tabBtn('experience', 'Experience')}{tabBtn('education', 'Education')}{tabBtn('certs', 'Certifications')}</div>
      </div>

      {activeTab === 'experience' && (
        <div className="space-y-4">
          {editingExp && (
            <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3"><h3 className="text-base font-medium text-[var(--text-primary)]">Edit experience</h3><button onClick={() => setEditingExp(null)} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"><X className="w-5 h-5" /></button></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className={label}>Role</label><input className={input} value={expForm.role || ''} onChange={(e) => setExpForm({ ...expForm, role: e.target.value })} /></div>
                <div><label className={label}>Company</label><input className={input} value={expForm.company || ''} onChange={(e) => setExpForm({ ...expForm, company: e.target.value })} /></div>
                <div><label className={label}>Period</label><input className={input} value={expForm.period || ''} onChange={(e) => setExpForm({ ...expForm, period: e.target.value })} /></div>
                <div><label className={label}>Location</label><input className={input} value={expForm.location || ''} onChange={(e) => setExpForm({ ...expForm, location: e.target.value })} /></div>
                <div className="sm:col-span-2"><label className={label}>Description</label><textarea rows={2} className={input} value={expForm.description || ''} onChange={(e) => setExpForm({ ...expForm, description: e.target.value })} /></div>
                <div className="sm:col-span-2"><label className={label}>Responsibilities (one per line)</label><textarea rows={4} className={input} value={expForm.responsibilities?.join('\n') || ''} onChange={(e) => setExpForm({ ...expForm, responsibilities: e.target.value.split('\n').filter(Boolean) })} /></div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-[var(--border-color)]"><button onClick={() => setEditingExp(null)} className="px-4 py-2 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)]">Cancel</button><button onClick={handleSaveExp} className="px-4 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium">Save</button></div>
            </div>
          )}
          {experience.map((exp) => (
            <div key={exp.id} className="p-4 rounded-[12px] border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-between gap-4">
              <div><div className="text-sm font-medium text-[var(--text-primary)]">{exp.role} · <span className="text-[var(--text-secondary)]">{exp.company}</span></div><div className="text-xs text-[var(--text-muted)] mt-1">{exp.period} · {exp.location}</div></div>
              <button onClick={() => handleEditExp(exp)} className="p-2 rounded-md border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]" title="Edit"><Edit2 className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'education' && (
        <div className="space-y-3">
          {education.map((edu) => (
            <div key={edu.id} className="p-4 rounded-[12px] border border-[var(--border-color)] bg-[var(--bg-card)]">
              <div className="text-sm font-medium text-[var(--text-primary)]">{edu.institution}</div>
              <div className="text-sm text-[var(--text-secondary)] mt-1">{edu.degree}</div>
              <div className="text-xs text-[var(--text-muted)] mt-1 font-mono">{edu.period}</div>
              {edu.details && <p className="text-sm text-[var(--text-secondary)] mt-2">{edu.details}</p>}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'certs' && (
        <div className="space-y-3">
          {certifications.map((cert) => (
            <div key={cert.id} className="p-4 rounded-[12px] border border-[var(--border-color)] bg-[var(--bg-card)]">
              <div className="text-sm font-medium text-[var(--text-primary)]">{cert.title}</div>
              <div className="text-sm text-[var(--text-secondary)] mt-1">{cert.issuer}</div>
              <div className="text-xs text-[var(--text-muted)] mt-1 font-mono">{cert.year}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
