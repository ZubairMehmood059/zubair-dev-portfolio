import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Check, RotateCcw } from 'lucide-react';
import { ThemeMode } from '../../types';

export const AdminThemes: React.FC = () => {
  const { theme, setThemePreset, updateThemeCustom, showToast } = usePortfolio();
  const presets: { id: ThemeMode; name: string; desc: string; colors: string[] }[] = [
    { id: 'midnight-cyan', name: 'Champagne Noir', desc: 'Dark graphite with warm champagne gold and muted bronze accents.', colors: ['#141416', '#D4B07A', '#A8895C'] },
    { id: 'graphite-indigo', name: 'Bronze Graphite', desc: 'Graphite base with muted bronze-gold accent.', colors: ['#141416', '#C9A86C', '#A8895C'] },
    { id: 'soft-arctic', name: 'Gilded Slate', desc: 'Cool dark base with warm gold accent.', colors: ['#111418', '#D1B07A', '#B89464'] },
    { id: 'emerald-matrix', name: 'Emerald Matrix', desc: 'Dark neutral base with muted green accent.', colors: ['#121513', '#88b39b', '#9dc0ad'] },
    { id: 'amber-solar', name: 'Amber Solar', desc: 'Warm dark base with muted amber accent.', colors: ['#161513', '#c9a46d', '#d4b487'] },
    { id: 'crimson-cyber', name: 'Crimson Cyber', desc: 'Dark neutral base with muted rose accent.', colors: ['#161314', '#c98995', '#d69ba5'] },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-mono text-[var(--text-muted)]">Theme</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Theme and appearance</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">Choose a preset or adjust accent and radius tokens.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {presets.map((p) => {
          const active = theme.preset === p.id;
          return (
            <button key={p.id} onClick={() => { setThemePreset(p.id); showToast(`Switched theme to ${p.name}`); }} className={`text-left p-5 rounded-[12px] border transition-colors ${active ? 'bg-[var(--bg-elevated)] border-[var(--border-strong)]' : 'bg-[var(--bg-card)] border-[var(--border-color)] hover:border-[var(--border-strong)]'}`}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-medium text-[var(--text-primary)]">{p.name}</h3>
                {active && <span className="w-5 h-5 rounded-full border border-[var(--border-strong)] text-[var(--text-primary)] flex items-center justify-center"><Check className="w-3 h-3" /></span>}
              </div>
              <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">{p.desc}</p>
              <div className="flex items-center gap-2 mt-4">{p.colors.map((c, idx) => <span key={idx} className="w-4 h-4 rounded-full border border-[var(--border-color)]" style={{ backgroundColor: c }} />)}</div>
            </button>
          );
        })}
      </div>

      <div className="shiny-card rounded-[12px] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <h3 className="text-base font-medium text-[var(--text-primary)]">Custom tokens</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="block">
            <span className="block text-sm text-[var(--text-secondary)] mb-1.5">Primary color</span>
            <div className="flex items-center gap-2">
              <input type="color" value={theme.customColors?.primary || theme.primaryColor || '#D4B07A'} onChange={(e) => updateThemeCustom({ customColors: { ...theme.customColors, primary: e.target.value } as any })} className="w-9 h-9 rounded border border-[var(--border-color)] bg-transparent" />
              <input type="text" value={theme.customColors?.primary || theme.primaryColor || '#D4B07A'} onChange={(e) => updateThemeCustom({ customColors: { ...theme.customColors, primary: e.target.value } as any })} className="flex-1 px-3 py-2 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] font-mono" />
            </div>
          </label>
          <label className="block">
            <span className="block text-sm text-[var(--text-secondary)] mb-1.5">Accent color</span>
            <div className="flex items-center gap-2">
              <input type="color" value={theme.customColors?.accent || theme.accentColor || '#A8895C'} onChange={(e) => updateThemeCustom({ customColors: { ...theme.customColors, accent: e.target.value } as any })} className="w-9 h-9 rounded border border-[var(--border-color)] bg-transparent" />
              <input type="text" value={theme.customColors?.accent || theme.accentColor || '#A8895C'} onChange={(e) => updateThemeCustom({ customColors: { ...theme.customColors, accent: e.target.value } as any })} className="flex-1 px-3 py-2 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] font-mono" />
            </div>
          </label>
          <label className="block">
            <span className="block text-sm text-[var(--text-secondary)] mb-1.5">Corner radius</span>
            <select value={theme.borderRadius || 'rounded-2xl'} onChange={(e) => updateThemeCustom({ borderRadius: e.target.value as any })} className="w-full px-3 py-2 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)]">
              <option value="rounded-lg">Compact (8px)</option>
              <option value="rounded-xl">Standard (10px)</option>
              <option value="rounded-2xl">Soft (12px)</option>
            </select>
          </label>
        </div>
        <div className="pt-2 flex justify-end">
          <button onClick={() => { setThemePreset('midnight-cyan'); showToast('Theme reset to defaults.'); }} className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><RotateCcw className="w-4 h-4" />Reset defaults</button>
        </div>
      </div>
    </div>
  );
};