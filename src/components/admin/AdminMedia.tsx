import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Copy, CheckCircle2 } from 'lucide-react';

export const AdminMedia: React.FC = () => {
  const { hero, projects, updateHero, showToast } = usePortfolio();
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [newImageUrl, setNewImageUrl] = useState('');

  const mediaList = [
    { title: 'Profile portrait', url: hero.avatarUrl, type: 'Profile' },
    ...projects.map((p) => ({ title: `${p.title} preview`, url: p.imageUrl, type: 'Project' })),
  ];

  const handleCopy = (url: string) => { navigator.clipboard.writeText(url); setCopiedUrl(url); showToast('Asset path copied.'); setTimeout(() => setCopiedUrl(null), 2000); };
  const handleSetAvatar = (url: string) => { updateHero({ avatarUrl: url }); showToast('Profile avatar updated.'); };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-mono text-[var(--text-muted)]">Media</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Media library</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">View current assets and update the main portrait URL.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mediaList.map((item, idx) => (
          <div key={idx} className="shiny-card rounded-[12px] bg-[var(--bg-card)] overflow-hidden">
            <div className="aspect-video bg-[var(--bg-secondary)] border-b border-[var(--border-color)]"><img src={item.url} alt={item.title} className="w-full h-full object-cover" /></div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-2"><h3 className="text-sm font-medium text-[var(--text-primary)] truncate">{item.title}</h3><span className="text-[11px] font-mono text-[var(--text-muted)]">{item.type}</span></div>
              <p className="text-xs text-[var(--text-muted)] font-mono truncate mt-1">{item.url}</p>
              <div className="mt-3 pt-3 border-t border-[var(--border-color)] flex items-center justify-between text-sm">
                <button onClick={() => handleCopy(item.url)} className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">{copiedUrl === item.url ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}{copiedUrl === item.url ? 'Copied' : 'Copy path'}</button>
                {item.type !== 'Profile' && <button onClick={() => handleSetAvatar(item.url)} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Set avatar</button>}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-3">
        <h3 className="text-base font-medium text-[var(--text-primary)]">Update portrait URL</h3>
        <div className="flex flex-col sm:flex-row gap-2">
          <input type="text" placeholder="/images/zubair_portrait.jpg" value={newImageUrl} onChange={(e) => setNewImageUrl(e.target.value)} className="flex-1 px-3 py-2 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] font-mono focus:outline-none focus:border-[var(--border-strong)]" />
          <button onClick={() => { if (newImageUrl.trim()) { updateHero({ avatarUrl: newImageUrl.trim() }); showToast('Main avatar updated.'); setNewImageUrl(''); } }} className="px-4 py-2 rounded-md bg-[var(--accent-primary)] text-[var(--accent-text-contrast)] text-sm font-medium">Update</button>
        </div>
      </div>
    </div>
  );
};
