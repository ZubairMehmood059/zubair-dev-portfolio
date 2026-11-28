import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Save } from 'lucide-react';

export const AdminHeroAbout: React.FC = () => {
  const { hero, about, updateHero, updateAbout } = usePortfolio();
  const [heroForm, setHeroForm] = useState({ ...hero });
  const [aboutForm, setAboutForm] = useState({
    ...about,
    bioString: Array.isArray(about.biography) ? about.biography.join('\n\n') : (about.biography as any || ''),
    philosophyValues: Array.isArray(about.engineeringPhilosophy?.coreValues) ? about.engineeringPhilosophy.coreValues.join(', ') : ((about.engineeringPhilosophy?.coreValues as any) || ''),
  });

  useEffect(() => { setHeroForm({ ...hero }); }, [hero]);
  useEffect(() => {
    setAboutForm({
      ...about,
      bioString: Array.isArray(about.biography) ? about.biography.join('\n\n') : (about.biography as any || ''),
      philosophyValues: Array.isArray(about.engineeringPhilosophy?.coreValues) ? about.engineeringPhilosophy.coreValues.join(', ') : ((about.engineeringPhilosophy?.coreValues as any) || ''),
    });
  }, [about]);

  const handleSaveAll = () => {
    updateHero(heroForm);
    updateAbout({
      ...aboutForm,
      biography: aboutForm.bioString.split('\n\n').filter(Boolean),
      engineeringPhilosophy: { ...aboutForm.engineeringPhilosophy, coreValues: aboutForm.philosophyValues.split(',').map((v: string) => v.trim()).filter(Boolean) },
    } as any);
  };

  const input = "w-full px-3 py-2 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]";
  const label = "block text-sm text-[var(--text-secondary)] mb-1.5";

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-mono text-[var(--text-muted)]">Hero & profile</p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Profile editor</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Update hero content, social links, and about information.</p>
        </div>
        <button onClick={handleSaveAll} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium"><Save className="w-4 h-4" />Save changes</button>
      </div>

      <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <h3 className="text-base font-medium text-[var(--text-primary)]">Hero</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className={label}>Full name</label><input className={input} value={heroForm.name} onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value })} /></div>
          <div><label className={label}>Availability status</label><input className={input} value={heroForm.availabilityStatus} onChange={(e) => setHeroForm({ ...heroForm, availabilityStatus: e.target.value })} /></div>
          <div className="sm:col-span-2"><label className={label}>Professional title</label><input className={input} value={heroForm.title} onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })} /></div>
          <div className="sm:col-span-2"><label className={label}>Headline</label><input className={input} value={heroForm.headline} onChange={(e) => setHeroForm({ ...heroForm, headline: e.target.value })} /></div>
          <div className="sm:col-span-2"><label className={label}>Supporting bio</label><textarea rows={3} className={input} value={heroForm.supportingBio} onChange={(e) => setHeroForm({ ...heroForm, supportingBio: e.target.value })} /></div>
          <div className="sm:col-span-2"><label className={label}>Avatar image URL</label><input className={input + ' font-mono'} value={heroForm.avatarUrl} onChange={(e) => setHeroForm({ ...heroForm, avatarUrl: e.target.value })} /></div>
        </div>
        <div className="pt-4 border-t border-[var(--border-color)]">
          <h4 className="text-sm font-medium text-[var(--text-primary)] mb-3">Social links</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className={label}>Email</label><input className={input} value={heroForm.socials.email} onChange={(e) => setHeroForm({ ...heroForm, socials: { ...heroForm.socials, email: e.target.value } })} /></div>
            <div><label className={label}>Phone</label><input className={input} value={heroForm.socials.phone || ''} onChange={(e) => setHeroForm({ ...heroForm, socials: { ...heroForm.socials, phone: e.target.value } })} /></div>
            <div><label className={label}>GitHub</label><input className={input + ' font-mono'} value={heroForm.socials.github} onChange={(e) => setHeroForm({ ...heroForm, socials: { ...heroForm.socials, github: e.target.value } })} /></div>
            <div><label className={label}>LinkedIn</label><input className={input + ' font-mono'} value={heroForm.socials.linkedin} onChange={(e) => setHeroForm({ ...heroForm, socials: { ...heroForm.socials, linkedin: e.target.value } })} /></div>
          </div>
        </div>
      </div>

      <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <h3 className="text-base font-medium text-[var(--text-primary)]">About</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className={label}>Location</label><input className={input} value={aboutForm.location} onChange={(e) => setAboutForm({ ...aboutForm, location: e.target.value })} /></div>
          <div><label className={label}>Experience span</label><input className={input} value={aboutForm.experienceYears} onChange={(e) => setAboutForm({ ...aboutForm, experienceYears: e.target.value })} /></div>
          <div className="sm:col-span-2"><label className={label}>Biography paragraphs (separate with a blank line)</label><textarea rows={6} className={input} value={aboutForm.bioString} onChange={(e) => setAboutForm({ ...aboutForm, bioString: e.target.value })} /></div>
          <div className="sm:col-span-2"><label className={label}>Engineering philosophy</label><textarea rows={2} className={input} value={aboutForm.engineeringPhilosophy.description} onChange={(e) => setAboutForm({ ...aboutForm, engineeringPhilosophy: { ...aboutForm.engineeringPhilosophy, description: e.target.value } })} /></div>
          <div className="sm:col-span-2"><label className={label}>Core values (comma-separated)</label><input className={input} value={aboutForm.philosophyValues} onChange={(e) => setAboutForm({ ...aboutForm, philosophyValues: e.target.value })} /></div>
        </div>
        <div className="flex justify-end pt-2"><button onClick={handleSaveAll} className="px-4 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium">Save all</button></div>
      </div>
    </div>
  );
};
