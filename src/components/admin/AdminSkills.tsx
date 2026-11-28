import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SkillItem } from '../../types';
import { Plus, Trash2, Edit2, X } from 'lucide-react';

export const AdminSkills: React.FC = () => {
  const { skills, addSkill, updateSkill, deleteSkill, showToast } = usePortfolio();
  const [editingSkill, setEditingSkill] = useState<SkillItem | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<Partial<SkillItem>>({});

  const handleEdit = (skill: SkillItem) => { setIsCreating(false); setEditingSkill(skill); setFormData({ ...skill }); };
  const handleCreateNew = () => { setIsCreating(true); setEditingSkill(null); setFormData({ id: `skill-${Date.now()}`, name: '', category: 'Programming', proficiencyTier: 'Proficient', description: '', isPublished: true, order: skills.length + 1 }); };
  const handleSave = () => {
    if (!formData.name || !formData.description) { showToast('Skill name and description are required.', 'error'); return; }
    if (isCreating) { addSkill(formData as SkillItem); showToast('Skill added.'); setIsCreating(false); setFormData({}); }
    else if (editingSkill) { updateSkill(editingSkill.id, formData); showToast('Skill updated.'); setEditingSkill(null); setFormData({}); }
  };
  const handleDelete = (id: string, name: string) => { if (window.confirm(`Delete skill "${name}"?`)) { deleteSkill(id); showToast(`Deleted "${name}".`); if (editingSkill?.id === id) setEditingSkill(null); } };

  const input = "w-full px-3 py-2 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]";
  const label = "block text-sm text-[var(--text-secondary)] mb-1.5";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-mono text-[var(--text-muted)]">Skills</p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Skills manager</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Manage skills, categories, and proficiency tiers.</p>
        </div>
        <button onClick={handleCreateNew} className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium"><Plus className="w-4 h-4" />Add skill</button>
      </div>

      {(editingSkill || isCreating) && (
        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
            <h3 className="text-base font-medium text-[var(--text-primary)]">{isCreating ? 'Add skill' : `Edit ${editingSkill?.name}`}</h3>
            <button onClick={() => { setEditingSkill(null); setIsCreating(false); }} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label className={label}>Name</label><input className={input} value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></div>
            <div><label className={label}>Category</label><select className={input} value={formData.category || 'Programming'} onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}><option value="Programming">Programming</option><option value="Frontend">Frontend</option><option value="Backend / AI">Backend / AI</option><option value="Tools">Tools</option></select></div>
            <div><label className={label}>Proficiency</label><select className={input} value={formData.proficiencyTier || 'Proficient'} onChange={(e) => setFormData({ ...formData, proficiencyTier: e.target.value as any })}><option value="Advanced">Advanced</option><option value="Proficient">Proficient</option><option value="Core">Core</option><option value="Exploring">Exploring</option></select></div>
            <div className="sm:col-span-3"><label className={label}>Description</label><input className={input} value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} /></div>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-[var(--border-color)]">
            <button onClick={() => { setEditingSkill(null); setIsCreating(false); }} className="px-4 py-2 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)]">Cancel</button>
            <button onClick={handleSave} className="px-4 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium">Save skill</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {skills.map((skill) => (
          <div key={skill.id} className="p-4 rounded-[12px] border border-[var(--border-color)] bg-[var(--bg-card)] flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-medium text-[var(--text-primary)]">{skill.name}</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">{skill.category} · {skill.proficiencyTier}</div>
              <div className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">{skill.description}</div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button onClick={() => handleEdit(skill)} className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]" title="Edit"><Edit2 className="w-4 h-4" /></button>
              <button onClick={() => handleDelete(skill.id, skill.name)} className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]" title="Delete"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
