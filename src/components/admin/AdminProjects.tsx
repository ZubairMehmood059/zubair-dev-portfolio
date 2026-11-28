import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ProjectItem } from '../../types';
import { Plus, Trash2, Edit2, Star, Eye, EyeOff, X } from 'lucide-react';

export const AdminProjects: React.FC = () => {
  const { projects, updateProject, addProject, deleteProject, showToast } = usePortfolio();
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<Partial<ProjectItem>>({});

  const handleEdit = (project: ProjectItem) => { setIsCreating(false); setEditingProject(project); setFormData({ ...project }); };
  const handleCreateNew = () => {
    setIsCreating(true); setEditingProject(null);
    setFormData({ id: `proj-${Date.now()}`, slug: 'new-project', title: 'New Engineering Project', category: 'Full-Stack', tagline: 'Engineering description of the application.', imageUrl: '/images/netflix_preview.jpg', technologies: ['React', 'Python', 'Tailwind CSS'], githubUrl: 'https://github.com/ZubairMehmood059', liveUrl: '', isFeatured: false, isPublished: true, order: projects.length + 1, status: 'In Progress', caseStudy: { overview: 'Comprehensive system overview.', problem: 'Identified problem definition.', approach: 'Architectural methodology.', keyFeatures: ['Feature 1', 'Feature 2'], outcomes: ['Performance benchmark'] } });
  };
  const handleSave = () => {
    if (!formData.title || !formData.slug) { showToast('Project title and slug are required.', 'error'); return; }
    if (isCreating) { addProject(formData as ProjectItem); showToast('Project created successfully!'); setIsCreating(false); setFormData({}); }
    else if (editingProject) { updateProject(editingProject.id, formData); showToast('Project updated successfully!'); setEditingProject(null); setFormData({}); }
  };
  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to remove "${title}"?`)) { deleteProject(id); showToast(`Removed "${title}".`); if (editingProject?.id === id) setEditingProject(null); }
  };

  const input = "w-full px-3 py-2 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]";
  const label = "block text-sm text-[var(--text-secondary)] mb-1.5";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-mono text-[var(--text-muted)]">Projects</p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Project manager</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Create, edit, publish, and feature portfolio projects.</p>
        </div>
        <button onClick={handleCreateNew} className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium"><Plus className="w-4 h-4" />Add project</button>
      </div>

      {(editingProject || isCreating) && (
        <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
            <h3 className="text-base font-medium text-[var(--text-primary)]">{isCreating ? 'Create project' : `Edit ${editingProject?.title}`}</h3>
            <button onClick={() => { setEditingProject(null); setIsCreating(false); }} className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className={label}>Title</label><input className={input} value={formData.title || ''} onChange={(e) => setFormData({ ...formData, title: e.target.value })} /></div>
            <div><label className={label}>Slug</label><input className={input + ' font-mono'} value={formData.slug || ''} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} /></div>
            <div><label className={label}>Category</label><select className={input} value={formData.category || 'Full-Stack'} onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}><option value="Full-Stack">Full-Stack</option><option value="Frontend">Frontend</option><option value="Security & Systems">Security & Systems</option><option value="Utilities">Utilities</option></select></div>
            <div><label className={label}>Status</label><input className={input} value={formData.status || 'Completed'} onChange={(e) => setFormData({ ...formData, status: e.target.value })} /></div>
            <div className="sm:col-span-2"><label className={label}>Tagline</label><input className={input} value={formData.tagline || ''} onChange={(e) => setFormData({ ...formData, tagline: e.target.value })} /></div>
            <div className="sm:col-span-2"><label className={label}>Technologies (comma-separated)</label><input className={input + ' font-mono'} value={formData.technologies?.join(', ') || ''} onChange={(e) => setFormData({ ...formData, technologies: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })} /></div>
            <div><label className={label}>GitHub URL</label><input className={input} value={formData.githubUrl || ''} onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })} /></div>
            <div><label className={label}>Live URL</label><input className={input} value={formData.liveUrl || ''} onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })} /></div>
            <div className="sm:col-span-2"><label className={label}>Image URL</label><input className={input + ' font-mono'} value={formData.imageUrl || ''} onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })} /></div>
            <div className="sm:col-span-2 pt-2 border-t border-[var(--border-color)] space-y-4">
              <div className="text-sm font-medium text-[var(--text-primary)]">Case study</div>
              <div><label className={label}>Overview</label><textarea rows={2} className={input} value={formData.caseStudy?.overview || ''} onChange={(e) => setFormData({ ...formData, caseStudy: { ...(formData.caseStudy as any), overview: e.target.value } })} /></div>
              <div><label className={label}>Problem</label><textarea rows={2} className={input} value={formData.caseStudy?.problem || ''} onChange={(e) => setFormData({ ...formData, caseStudy: { ...(formData.caseStudy as any), problem: e.target.value } })} /></div>
              <div><label className={label}>Approach</label><textarea rows={2} className={input} value={formData.caseStudy?.approach || ''} onChange={(e) => setFormData({ ...formData, caseStudy: { ...(formData.caseStudy as any), approach: e.target.value } })} /></div>
            </div>
            <div className="sm:col-span-2 flex flex-wrap gap-5 pt-1 text-sm text-[var(--text-secondary)]">
              <label className="inline-flex items-center gap-2"><input type="checkbox" checked={formData.isFeatured || false} onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })} />Featured</label>
              <label className="inline-flex items-center gap-2"><input type="checkbox" checked={formData.isPublished ?? true} onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })} />Published</label>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-[var(--border-color)]">
            <button onClick={() => { setEditingProject(null); setIsCreating(false); }} className="px-4 py-2 rounded-md border border-[var(--border-color)] text-sm text-[var(--text-secondary)]">Cancel</button>
            <button onClick={handleSave} className="px-4 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium">Save project</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {projects.map((project) => (
          <div key={project.id} className="p-4 rounded-[12px] border border-[var(--border-color)] bg-[var(--bg-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <img src={project.imageUrl} alt={project.title} className="w-16 h-12 object-cover rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-[var(--text-primary)]">{project.title}</span>
                  {project.isFeatured && <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-[var(--border-color)] text-[var(--text-secondary)]">Featured</span>}
                  {!project.isPublished && <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-[var(--border-color)] text-[var(--text-muted)]">Draft</span>}
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-1 truncate">{project.category} · {project.technologies.slice(0, 3).join(', ')}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => updateProject(project.id, { isFeatured: !project.isFeatured })} className={`p-2 rounded-md border transition-colors ${project.isFeatured ? 'border-[var(--border-strong)] text-[var(--text-primary)] bg-[var(--bg-elevated)]' : 'border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`} title="Toggle featured"><Star className="w-4 h-4" /></button>
              <button onClick={() => updateProject(project.id, { isPublished: !project.isPublished })} className={`p-2 rounded-md border transition-colors ${project.isPublished ? 'border-[var(--border-strong)] text-[var(--text-primary)] bg-[var(--bg-elevated)]' : 'border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`} title="Toggle publish">{project.isPublished ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}</button>
              <button onClick={() => handleEdit(project)} className="p-2 rounded-md border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]" title="Edit"><Edit2 className="w-4 h-4" /></button>
              <button onClick={() => handleDelete(project.id, project.title)} className="p-2 rounded-md border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)]" title="Delete"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
