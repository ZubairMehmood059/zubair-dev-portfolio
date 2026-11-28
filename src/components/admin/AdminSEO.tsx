import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Save } from 'lucide-react';

export const AdminSEO: React.FC = () => {
  const { seo, updateSEO } = usePortfolio();
  const getKeywordsString = (kw: unknown): string => Array.isArray(kw) ? kw.join(', ') : typeof kw === 'string' ? kw : '';
  const buildForm = () => ({
    title: seo?.metaTitle || seo?.title || '',
    description: seo?.metaDescription || seo?.description || '',
    keywordsString: getKeywordsString(seo?.keywords),
    ogTitle: seo?.ogTitle || seo?.metaTitle || seo?.title || '',
    ogDescription: seo?.ogDescription || seo?.metaDescription || seo?.description || '',
    ogImage: seo?.ogImageUrl || seo?.ogImage || '',
    author: seo?.author || 'Zubair Mehmood',
    canonicalUrl: seo?.canonicalUrl || 'https://zubair.dev',
    robotsIndexing: seo?.robotsIndexing ?? true,
  });
  const [form, setForm] = useState(buildForm);

  useEffect(() => { setForm(buildForm()); }, [seo]);

  const handleSave = () => {
    updateSEO({ metaTitle: form.title, title: form.title, metaDescription: form.description, description: form.description, keywords: form.keywordsString, ogTitle: form.ogTitle, ogDescription: form.ogDescription, ogImageUrl: form.ogImage, ogImage: form.ogImage, author: form.author, canonicalUrl: form.canonicalUrl, robotsIndexing: form.robotsIndexing });
  };

  const input = "w-full px-3 py-2 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]";
  const label = "block text-sm text-[var(--text-secondary)] mb-1.5";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-mono text-[var(--text-muted)]">SEO</p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">SEO and social metadata</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Configure search and social preview metadata.</p>
        </div>
        <button onClick={handleSave} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium"><Save className="w-4 h-4" />Save metadata</button>
      </div>

      <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-3">
        <h3 className="text-sm font-mono text-[var(--text-muted)]">Search preview</h3>
        <div className="p-4 rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)]">
          <div className="text-xs text-[var(--text-muted)] truncate">{form.canonicalUrl || 'https://zubair.dev'}</div>
          <div className="text-base text-[var(--text-primary)] mt-1 truncate">{form.title || 'Page title'}</div>
          <div className="text-sm text-[var(--text-secondary)] mt-1 line-clamp-2">{form.description || 'Meta description'}</div>
        </div>
      </div>

      <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div><label className={label}>Title tag</label><input className={input} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
        <div><label className={label}>Meta description</label><textarea rows={3} className={input} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <div><label className={label}>Keywords (comma-separated)</label><input className={input} value={form.keywordsString} onChange={(e) => setForm({ ...form, keywordsString: e.target.value })} /></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className={label}>OpenGraph title</label><input className={input} value={form.ogTitle} onChange={(e) => setForm({ ...form, ogTitle: e.target.value })} /></div>
          <div><label className={label}>OpenGraph image URL</label><input className={input + ' font-mono'} value={form.ogImage} onChange={(e) => setForm({ ...form, ogImage: e.target.value })} /></div>
        </div>
        <div><label className={label}>OpenGraph description</label><textarea rows={2} className={input} value={form.ogDescription} onChange={(e) => setForm({ ...form, ogDescription: e.target.value })} /></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className={label}>Author</label><input className={input} value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} /></div>
          <div><label className={label}>Canonical URL</label><input className={input + ' font-mono'} value={form.canonicalUrl} onChange={(e) => setForm({ ...form, canonicalUrl: e.target.value })} /></div>
        </div>
        <label className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)]">
          <input type="checkbox" checked={form.robotsIndexing} onChange={(e) => setForm({ ...form, robotsIndexing: e.target.checked })} className="accent-[var(--accent-primary)]" />
          Allow search engines to index this site
        </label>
        <div className="flex justify-end pt-2"><button onClick={handleSave} className="px-4 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium">Apply metadata</button></div>
      </div>
    </div>
  );
};
